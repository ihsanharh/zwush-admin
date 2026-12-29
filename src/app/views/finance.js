import { apiGet } from "../api.js";
import {
    esc,
    fmtDateTime,
    fmtNum,
    fmtRp,
    ICONS,
    paginateItems,
    renderCustomSelect,
    renderPaginationBar,
    renderPillGroup,
    showToast,
    statusBadge,
    wireCustomSelects,
    wirePagination,
    wirePillGroup,
} from "../components.js";
import {
    computeGlobalInventory,
    computeOrderCost,
    CURRENT_BRAZIL_RATES,
    DEFAULT_TOKEN_PRICING,
    ERA_DEFS,
    EXCEL_INVENTORY_ARCHIVE,
    isStaleTurkeyFallbackRate,
    reconcileFinanceSummaryWithOrders,
} from "../eraCost.js";
import {
    bindLedgerView,
    loadLedgerData,
    openBalanceSyncModal,
    openQuickLogModal,
    renderLedgerView,
} from "./ledger.js";

const DEFAULT_RATE_FALLBACK = CURRENT_BRAZIL_RATES;

function fmtRate(val) {
    return Number(val || 0).toLocaleString("id-ID", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });
}

/**
 * Computes unit pricing, special discount, capital cost, and net margin for the Price Calculator.
 */
export function computePriceBreakdown(qty, tokenRateIdr, baseTokenPriceIdr, discountPercent) {
    const cleanQty = Math.max(1, Math.min(500, Math.round(Number(qty) || 5)));
    const cleanBasePrice = Math.max(1000, Math.round(Number(baseTokenPriceIdr) || DEFAULT_TOKEN_PRICING.baseTokenPriceIdr));
    const rawDiscount =
        discountPercent === "" || discountPercent === null || discountPercent === undefined
            ? DEFAULT_TOKEN_PRICING.discountPercent
            : Number(discountPercent);
    const cleanDiscount = Number.isFinite(rawDiscount)
        ? Math.max(0, Math.min(90, Math.round(rawDiscount * 10) / 10))
        : DEFAULT_TOKEN_PRICING.discountPercent;
    const unitSellPrice = Math.round(cleanBasePrice * (1 - cleanDiscount / 100));
    const effectiveRate = Number(tokenRateIdr) || DEFAULT_RATE_FALLBACK.tokenRateIdr;
    const baseTotal = cleanQty * cleanBasePrice;
    const finalPrice = cleanQty * unitSellPrice;
    const specialPrice = Math.round(finalPrice * 0.9);
    const capitalCost = Math.round(cleanQty * effectiveRate);
    const estProfit = finalPrice - capitalCost;
    const estMargin = finalPrice > 0 ? Math.round((estProfit / finalPrice) * 100) : 0;
    return {
        cleanQty,
        cleanBasePrice,
        cleanDiscount,
        unitSellPrice,
        effectiveRate,
        baseTotal,
        finalPrice,
        specialPrice,
        capitalCost,
        estProfit,
        estMargin,
    };
}

function renderPriceBreakdownRows(calc) {
    return `
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Hive Base (${fmtRp(calc.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${fmtRp(calc.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Final Price (-${calc.cleanDiscount}%)</span><strong>${fmtRp(calc.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Special Price (-10% extra)</span><strong style="color:var(--accent-text);">${fmtRp(calc.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Capital Cost (Rp ${esc(fmtRate(calc.effectiveRate))}/tok)</span><span>${fmtRp(calc.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${calc.estProfit >= 0 ? "var(--success)" : "var(--danger)"};">${fmtRp(calc.estProfit)} (${calc.estMargin}%)</strong></div>
    `;
}

function computePriveSplit(monthlyMatrix, selectedMonth) {
    const row =
        (monthlyMatrix || []).find((m) => m.month === selectedMonth) ||
        (monthlyMatrix || [])[0] || { month: "No Data", netProfit: 0 };
    const net = Number(row.netProfit) || 0;
    const prive70 = net > 0 ? Math.round(net * 0.7) : 0;
    const retained30 = net - prive70;
    return { month: row.month, net, prive70, retained30 };
}

function renderPriveResultsHtml(split) {
    return `
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:3px;">${fmtRp(split.prive70)}</div>
      </div>
      <div class="recessed" style="padding:12px 14px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:16px;font-weight:900;color:var(--info);margin-top:3px;">${fmtRp(split.retained30)}</div>
      </div>
    `;
}

/**
 * Returns the active finance summary reconciled with the 3-era cost basis & latest-restock rates.
 * Defaults to All Time across all eras unless `state.brazilEraOnly` is enabled.
 */
export function getEffectiveFinanceSummary(state) {
    return reconcileFinanceSummaryWithOrders(
        state?.financeSummary || null,
        state?.orders || [],
        state?.financeRange || "all",
        {
            brazilEraOnly: Boolean(state?.brazilEraOnly),
            ledgerEntries: state?.ledgerEntries || [],
        }
    );
}

const RANGE_OPTIONS = [
    { key: "day", label: "Day" },
    { key: "week", label: "Week" },
    { key: "month", label: "Month" },
    { key: "year", label: "Year" },
    { key: "all", label: "All" },
];

const FINANCE_SUBTABS = [
    { key: "pnl", label: "P&L, Ratios & Matrix" },
    { key: "wallets", label: "Wallets & Stock" },
    { key: "ledger", label: "Cash Ledger" },
    { key: "calc", label: "Calculators" },
];

const TX_CATEGORY_OPTIONS = [
    { value: "ALL", label: "All" },
    { value: "HIVE", label: "HIVE" },
    { value: "COIN", label: "COIN" },
];

const TX_METHOD_OPTIONS = [
    { value: "ALL", label: "Method: All" },
    { value: "QRIS", label: "Method: QRIS" },
    { value: "DANA", label: "Method: DANA" },
    { value: "GOPAY", label: "Method: GOPAY" },
    { value: "BANK", label: "Method: BANK" },
];

function emptyPerformance(range = "all") {
    return {
        range,
        label: "Loading...",
        grossRevenue: 0,
        capitalCost: 0,
        opCost: 0,
        grossProfit: 0,
        netProfit: 0,
        marginPercent: 0,
        salesCount: 0,
        aov: 0,
    };
}

function formatAxisLabel(val) {
    if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`;
    if (val >= 1_000) return `${Math.round(val / 1_000)}k`;
    return String(Math.round(val));
}

function resolveActiveBar(buckets, activeIdx) {
    if (!buckets || buckets.length === 0) {
        return { label: "-", revenue: 0, netProfit: 0, sales: 0, idx: -1 };
    }
    if (activeIdx !== null && activeIdx !== undefined && buckets[activeIdx]) {
        return { ...buckets[activeIdx], idx: activeIdx };
    }
    let bestIdx = 0;
    for (let i = 1; i < buckets.length; i++) {
        if ((buckets[i].revenue || 0) >= (buckets[bestIdx].revenue || 0)) {
            bestIdx = i;
        }
    }
    return { ...buckets[bestIdx], idx: bestIdx };
}

function renderChartReadoutHtml(bar) {
    const rev = Number(bar.revenue) || 0;
    const net = Number(bar.netProfit) || 0;
    const margin = rev > 0 ? Math.round((net / rev) * 100) : 0;
    return `
      <span><strong>${esc(bar.label)}</strong> &middot; ${fmtNum(bar.sales)} sales (tap or hover any bar)</span>
      <span class="mono">
        Rev <strong>${fmtRp(rev)}</strong> &middot;
        <span style="color:${net >= 0 ? "var(--success)" : "var(--danger)"};">Net <strong>${fmtRp(net)}</strong> (${margin}%)</span>
      </span>
    `;
}

function renderAdaptiveChart(buckets, activeIdx) {
    const safeBuckets =
        Array.isArray(buckets) && buckets.length > 0
            ? buckets
            : [{ label: "-", revenue: 0, netProfit: 0, sales: 0 }];

    const maxRev = Math.max(100_000, ...safeBuckets.map((b) => Math.max(0, Number(b.revenue) || 0)));
    const stepW = safeBuckets.length > 14 ? 30 : 48;
    const w = Math.max(520, 62 + safeBuckets.length * stepW);
    const h = 198;
    const pl = 48;
    const pb = 30;
    const ch = h - pb - 16;
    const gw = (w - pl - 12) / safeBuckets.length;
    const barW = Math.max(6, Math.min(15, Math.floor(gw * 0.34)));
    const hitW = Math.max(24, Math.floor(gw * 0.92));

    const activeBar = resolveActiveBar(safeBuckets, activeIdx);

    return `
      <div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${w} ${h}" style="width:100%;min-width:${Math.min(w, 500)}px;height:auto;display:block;">
            <line x1="${pl}" y1="14" x2="${w - 10}" y2="14" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="${pl}" y1="${14 + ch / 2}" x2="${w - 10}" y2="${14 + ch / 2}" stroke="var(--border)" stroke-dasharray="3 3"/>
            <line x1="${pl}" y1="${14 + ch}" x2="${w - 10}" y2="${14 + ch}" stroke="var(--border-strong)"/>
            <text x="${pl - 6}" y="20" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${esc(formatAxisLabel(maxRev))}</text>
            <text x="${pl - 6}" y="${14 + ch / 2 + 4}" text-anchor="end" fill="var(--text-muted)" font-size="11.5">${esc(formatAxisLabel(maxRev / 2))}</text>
            <text x="${pl - 6}" y="${14 + ch + 4}" text-anchor="end" fill="var(--text-muted)" font-size="11.5">0</text>
            ${safeBuckets
                .map((b, i) => {
                    const cx = pl + gw * i + gw / 2;
                    const rev = Math.max(0, Number(b.revenue) || 0);
                    const net = Number(b.netProfit) || 0;
                    const rh = rev > 0 ? Math.max(6, Math.round((rev / maxRev) * ch)) : 3;
                    const nh = net > 0 ? Math.max(6, Math.round((net / maxRev) * ch)) : 3;
                    const isSel = activeBar.idx === i && activeIdx !== null && activeIdx !== undefined;
                    const netFill = net < 0 ? "var(--danger)" : "var(--accent)";
                    return `
                      <g data-chart-idx="${i}" style="cursor:pointer;">
                        <rect data-chart-bg="${i}" x="${cx - hitW / 2}" y="10" width="${hitW}" height="${ch + 10}" rx="8" fill="${isSel ? "var(--accent-soft)" : "transparent"}"/>
                        <rect x="${cx - barW - 1.5}" y="${14 + ch - rh}" width="${barW}" height="${rh}" rx="4" fill="var(--border-strong)" opacity="${rev > 0 ? 0.95 : 0.25}"/>
                        <rect x="${cx + 1.5}" y="${14 + ch - nh}" width="${barW}" height="${nh}" rx="4" fill="${netFill}" opacity="${net !== 0 ? 0.95 : 0.25}"/>
                        <text x="${cx}" y="${h - 8}" text-anchor="middle" fill="${isSel ? "var(--accent-text)" : "var(--text-muted)"}" font-size="${safeBuckets.length > 20 ? "9.5" : "11"}" font-weight="700">${esc(b.label)}</text>
                      </g>
                    `;
                })
                .join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          ${renderChartReadoutHtml(activeBar)}
        </div>
      </div>
    `;
}

/**
 * Loads /api/admin/finance/summary for the selected range into shared dashboard state.
 */
export async function loadFinanceSummary(ctx, options = {}) {
    const { state } = ctx;
    const range = state.financeRange || "all";
    const res = await apiGet(`/api/admin/finance/summary?range=${encodeURIComponent(range)}`, options);
    if (res.summary) {
        state.financeSummary = res.summary;
        state.ledgerRates = res.summary.weightedRates || state.ledgerRates;
        const matrix = res.summary.monthlyMatrix || [];
        if (matrix.length > 0 && (!state.priveMonth || !matrix.some((m) => m.month === state.priveMonth))) {
            state.priveMonth = matrix[0].month;
        }
    }
    return res;
}

/**
 * Loads paginated /api/admin/finance/transactions filtered by range, category, method, and search.
 */
export async function loadFinanceTransactions(ctx, options = {}) {
    const { state } = ctx;
    const params = new URLSearchParams();
    params.set("range", state.financeRange || "all");
    params.set("category", state.txCategoryFilter || "ALL");
    params.set("method", state.txMethodFilter || "ALL");
    if (state.txSearch && state.txSearch.trim()) {
        params.set("search", state.txSearch.trim());
    }
    params.set("page", String(state.txPage || 1));
    params.set("limit", "10");

    const res = await apiGet(`/api/admin/finance/transactions?${params.toString()}`, options);
    state.txItems = Array.isArray(res.items) ? res.items : [];
    state.txPagination = res.pagination || { page: 1, limit: 10, total: 0, totalPages: 1 };
    return res;
}

/**
 * Renders the shared Day | Week | Month | Year | All Sales Performance card & interactive SVG chart.
 */
export function renderSalesPerformanceCard(ctx) {
    const { state } = ctx;
    const range = state.financeRange || "all";
    const brazilOnly = Boolean(state.brazilEraOnly);
    const summary = getEffectiveFinanceSummary(state);
    const perf = summary?.performance || emptyPerformance(range);
    const buckets = summary?.chartBuckets || [];

    return `
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Revenue vs Net Profit</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${brazilOnly ? "btn-primary" : "btn-secondary"}" style="min-height:26px;padding:2px 10px;font-size:11px;">
                ${brazilOnly ? "Brazil Era Only · Show All" : "All Methods · Filter Brazil"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${esc(perf.label)} &middot; Grouped comparison</div>
          </div>
          <div class="recessed no-scrollbar" data-scroll-preserve="sales-perf-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${RANGE_OPTIONS.map((opt) => {
                const active = range === opt.key;
                return `<button type="button" data-set-range="${opt.key}" aria-pressed="${active ? "true" : "false"}" class="btn btn-sm btn-pill ${active ? "btn-primary" : "btn-ghost"}" style="min-height:28px;padding:3px 11px;">${opt.label}</button>`;
            }).join("")}
          </div>
        </div>

        ${renderAdaptiveChart(buckets, state.activeChartIdx)}
      </div>
    `;
}

/**
 * Binds shared range switcher and interactive bar chart readout inside viewRoot.
 */
export function bindSalesPerformanceCard(viewRoot, ctx, onRangeReload) {
    viewRoot.querySelector("[data-toggle-brazil-era]")?.addEventListener("click", () => {
        ctx.state.brazilEraOnly = !ctx.state.brazilEraOnly;
        ctx.state.activeChartIdx = null;
        ctx.render();
    });

    viewRoot.querySelectorAll("[data-set-range]").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const nextRange = btn.getAttribute("data-set-range");
            if (!nextRange || nextRange === ctx.state.financeRange) return;
            ctx.state.financeRange = nextRange;
            ctx.state.activeChartIdx = null;
            ctx.state.txPage = 1;
            ctx.state.financeLoading = true;
            try {
                const tasks = [loadFinanceSummary(ctx)];
                if (typeof onRangeReload === "function") {
                    tasks.push(onRangeReload());
                }
                await Promise.all(tasks);
            } catch (err) {
                showToast(err?.message || "Failed loading range data", "error");
            } finally {
                ctx.state.financeLoading = false;
                ctx.render();
            }
        });
    });

    const selectChartBar = (idx) => {
        const buckets = getEffectiveFinanceSummary(ctx.state)?.chartBuckets || [];
        if (!buckets[idx]) return;
        ctx.state.activeChartIdx = idx;
        const readout = viewRoot.querySelector("#chart-readout-bar");
        if (readout) {
            readout.innerHTML = renderChartReadoutHtml({ ...buckets[idx], idx });
        }
        viewRoot.querySelectorAll("[data-chart-bg]").forEach((rect) => {
            const rectIdx = Number(rect.getAttribute("data-chart-bg"));
            rect.setAttribute("fill", rectIdx === idx ? "var(--accent-soft)" : "transparent");
        });
    };

    viewRoot.querySelectorAll("[data-chart-idx]").forEach((group) => {
        const idx = Number(group.getAttribute("data-chart-idx"));
        group.addEventListener("click", () => selectChartBar(idx));
        group.addEventListener("mouseenter", () => selectChartBar(idx));
    });
}

function renderTreasuryCards(state, summary) {
    const channels = summary?.channels || { QRIS: 0, BANK: 0 };
    const bankAmt = Number(channels.BANK) || 0;
    const qrisAmt = Number(channels.QRIS) || 0;
    const liquidTotal = Number(summary?.bankBalance) || 0;
    const bankPct = liquidTotal > 0 ? Math.round((bankAmt / liquidTotal) * 100) : 0;
    const qrisPct = liquidTotal > 0 ? Math.round((qrisAmt / liquidTotal) * 100) : 0;
    const avTotal = Number(summary?.assetValuation?.totalIdr) || 0;
    const globalInv = computeGlobalInventory(summary, state.accounts, state.ledgerEntries);
    const needsOpeningSync = Boolean(summary) && Math.round(liquidTotal) === 0;

    return `
      <div class="grid-3">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">m-Banking (Primary)</span>
            <span class="badge badge-muted mono">BANK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${fmtRp(bankAmt)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${bankPct}% of liquid cash</span>
            <span class="mono" style="color:var(--success);">Cashback +${fmtRp(summary?.cashbackInterest || 0)}</span>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">GoPay Merchant</span>
            <span class="badge badge-accent mono">QRIS · Auto 07:05 WIB</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;">${fmtRp(qrisAmt)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-muted);">
            <span>${qrisPct}% of liquid cash</span>
            <button type="button" data-open-balance-sync="transfer" style="color:var(--accent-text);font-weight:700;">Manual Settle &rarr;</button>
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Inventory Valuation</span>
            <span class="badge badge-muted mono">STOCK</span>
          </div>
          <div class="mono" style="font-size:24px;font-weight:900;letter-spacing:-0.02em;color:var(--warning);">${fmtRp(avTotal || globalInv.totalValueIdr)}</div>
          <div class="mono truncate" style="font-size:12px;color:var(--text-muted);">
            ${fmtNum(globalInv.totalTokens)} tok${globalInv.totalCostumeTokens > 0 ? ` + ${fmtNum(globalInv.totalCostumeTokens)} cos` : ""} &middot; ${fmtNum(globalInv.totalMinecoins)} MC &middot; R$ ${esc(fmtRate(globalInv.totalBrl))}
          </div>
        </div>
      </div>

      ${
          needsOpeningSync
              ? `<div class="surface" style="padding:12px 16px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;">
                   <span style="color:var(--text-secondary);">
                     <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced yet.
                   </span>
                   <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                 </div>`
              : ""
      }
    `;
}

function renderEraBreakdownSection(summary) {
    const rawEras = summary?.eraBreakdown?.eras || [
        { ...ERA_DEFS.ERA1, salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0 },
        { ...ERA_DEFS.ERA2, salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0 },
        { ...ERA_DEFS.ERA3, salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0 },
    ];
    const eras = [rawEras[2], rawEras[1], rawEras[0]].filter(Boolean);
    const allTime = summary?.eraBreakdown?.allTime;
    const hasEraData = Boolean(allTime?.salesCount > 0);

    return `
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL &middot; QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
          </div>
          ${
              hasEraData && allTime
                  ? `<span class="badge badge-success mono">All Time: ${fmtNum(allTime.salesCount)} orders &middot; ${fmtRp(allTime.grossRevenue)} &middot; ${allTime.marginPercent}% margin</span>`
                  : `<span class="badge badge-muted">Synced when HIVE orders load</span>`
          }
        </div>
        <div class="grid-3">
          ${eras
              .map(
                  (e) => `
                    <div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:6px;${e.archived ? "opacity:0.84;" : "border:1px solid var(--accent-border);"}">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                        <span class="badge ${e.badgeCls}">${esc(e.shortLabel)}</span>
                        <span class="badge ${e.archived ? "badge-muted" : "badge-success"}" style="font-size:10.5px;">${e.archived ? "HISTORIC" : "CURRENT · QRIS"}</span>
                      </div>
                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${esc(e.periodLabel)}</div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">${esc(e.costRule)}</div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
                        <span style="color:var(--text-muted);">Sales / Tokens</span>
                        <strong class="mono">${fmtNum(e.salesCount)} &middot; ${fmtNum(e.tokensSold)} tok</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">Revenue</span>
                        <strong class="mono">${fmtRp(e.grossRevenue)}</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12px;">
                        <span style="color:var(--text-muted);">COGS</span>
                        <span class="mono">${fmtRp(e.capitalCost)}</span>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:12.5px;padding-top:5px;border-top:1px solid var(--border);">
                        <span style="font-weight:700;">Gross Profit</span>
                        <strong class="mono" style="color:${e.grossProfit >= 0 ? "var(--success)" : "var(--danger)"};">${fmtRp(e.grossProfit)} (${e.marginPercent}%)</strong>
                      </div>
                    </div>
                  `
              )
              .join("")}
        </div>
        <div class="recessed" style="padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
          <span>
            <strong style="color:var(--text-primary);">Excel Inventory Archive</strong> (${EXCEL_INVENTORY_ARCHIVE.rowsCount} rows &middot; ${EXCEL_INVENTORY_ARCHIVE.startDate} to ${EXCEL_INVENTORY_ARCHIVE.endDate}):
          </span>
          <span class="mono">
            Closing Cash <strong>${fmtRp(EXCEL_INVENTORY_ARCHIVE.closingCashIdr)}</strong> &middot;
            Prive ${fmtRp(EXCEL_INVENTORY_ARCHIVE.priveIdr)} &middot;
            OP ${fmtRp(EXCEL_INVENTORY_ARCHIVE.opCostIdr)} &middot;
            Cashback ${fmtRp(EXCEL_INVENTORY_ARCHIVE.cashbackIdr)}
          </span>
        </div>
      </div>
    `;
}

function renderRatiosSection(summary) {
    const ratios = summary?.ratios || {
        roi: 0,
        capitalMultiplier: 0,
        cashLiquidityRatio: 0,
        aov: 0,
        grossMargin: 0,
        netMargin: 0,
    };
    const capInjected = Number(summary?.capitalInjected) || 0;
    const cards = [
        {
            label: "ROI",
            val: capInjected > 0 ? `${ratios.roi}%` : "INFINITE",
            sub: capInjected > 0 ? `On ${fmtRp(capInjected)}` : "Rp 0 net capital",
            color: "var(--success)",
        },
        {
            label: "Capital Multiplier",
            val: capInjected > 0 ? `${ratios.capitalMultiplier}x` : "INFINITE",
            sub: capInjected > 0 ? "Worth + Prive / Cap" : "Zero injection",
            color: "var(--accent-text)",
        },
        {
            label: "Cash Liquidity",
            val: `${ratios.cashLiquidityRatio}%`,
            sub: "Bank / Net Worth",
            color: "var(--info)",
        },
        {
            label: "Avg Order Value",
            val: fmtRp(ratios.aov),
            sub: "All-time AOV",
            color: "var(--text-primary)",
        },
        {
            label: "Gross Margin",
            val: `${ratios.grossMargin}%`,
            sub: "Pre-OP profit",
            color: "var(--success)",
        },
        {
            label: "Net Margin",
            val: `${ratios.netMargin}%`,
            sub: "After OP & promo",
            color: ratios.netMargin >= 0 ? "var(--success)" : "var(--danger)",
        },
    ];

    return `
      <div class="surface" style="padding:18px;">
        <h3 style="margin:0 0 12px;font-size:15px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${cards
              .map(
                  (r) => `
                    <div class="recessed" style="padding:12px 14px;">
                      <div style="font-size:12px;color:var(--text-muted);">${esc(r.label)}</div>
                      <div class="mono" style="font-size:16px;font-weight:900;color:${r.color};margin-top:3px;">${esc(r.val)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${esc(r.sub)}</div>
                    </div>
                  `
              )
              .join("")}
        </div>
      </div>
    `;
}

function renderCategoriesSection(summary) {
    const categories = (summary?.categories || []).filter((c) => c.code === "HIVE" || c.code === "COIN");
    const displayCats =
        categories.length > 0
            ? categories
            : [
                  { code: "HIVE", label: "Hive Gifting", salesCount: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0, revenueSharePercent: 0 },
                  { code: "COIN", label: "Minecoin", salesCount: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0, revenueSharePercent: 0 },
              ];

    return `
      <div class="grid-2">
        ${displayCats
            .map(
                (c) => `
                  <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${c.code === "HIVE" ? "badge-accent" : "badge-info"}">${esc(c.code)}</span>
                        <strong style="font-size:14.5px;">${esc(c.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${fmtNum(c.salesCount)} sales &middot; ${c.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:22px;font-weight:900;">${fmtRp(c.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:8px;border-top:1px solid var(--border);">
                      <span style="color:var(--text-muted);">Cost ${fmtRp(c.capitalCost)}</span>
                      <strong style="color:var(--success);">+${fmtRp(c.grossProfit)} (${c.marginPercent}%)</strong>
                    </div>
                  </div>
                `
            )
            .join("")}
      </div>
    `;
}

function renderMonthlyMatrixCard(summary) {
    const matrix = summary?.monthlyMatrix || [];
    return `
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <h3 style="margin:0;font-size:15px;font-weight:800;">Monthly Performance Matrix</h3>
          <span style="font-size:12px;color:var(--text-muted);">Sales &middot; Revenue &middot; OP Cost &middot; Net Profit &middot; Margin</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th class="num-right">Revenue</th>
                <th class="num-right">OP Cost</th>
                <th class="num-right">Net Profit</th>
                <th class="num-right">Margin</th>
              </tr>
            </thead>
            <tbody class="mono">
              ${
                  matrix.length === 0
                      ? `<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">No monthly sales history yet.</td></tr>`
                      : matrix
                            .map(
                                (m) => `
                                  <tr>
                                    <td style="font-family:var(--font-sans);font-weight:700;">${esc(m.month)} (${fmtNum(m.sales)})</td>
                                    <td class="num-right">${fmtRp(m.grossRevenue)}</td>
                                    <td class="num-right" style="color:var(--danger);">${fmtRp(m.opCost)}</td>
                                    <td class="num-right" style="color:${m.netProfit >= 0 ? "var(--success)" : "var(--danger)"};font-weight:800;">${fmtRp(m.netProfit)}</td>
                                    <td class="num-right"><strong>${m.marginPercent}%</strong></td>
                                  </tr>
                                `
                            )
                            .join("")
              }
            </tbody>
          </table>
        </div>
      </div>
    `;
}

function renderExpensesSection(state, summary) {
    const op = summary?.opExpenses || {
        totalIdr: 0,
        opCostIdr: 0,
        giveawayIdr: 0,
        giveawayTokensBurned: 0,
        tokenWriteOffCount: 0,
        tokenWriteOffTokens: 0,
        tokenWriteOffIdr: 0,
        items: [],
    };
    const opPaged = paginateItems(op.items || [], state.opExpPage || 1, 10);
    state.opExpPage = opPaged.page;

    return `
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">OP Costs, Giveaways &amp; Write-Offs</h3>
            <div style="font-size:12px;color:var(--text-muted);">Operational expenses, promotional token burn, Prive &amp; banned account write-offs</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary btn-pill">+ Log OP</button>
            <button type="button" data-open-quicklog="GIVEAWAY" class="btn btn-sm btn-secondary btn-pill">+ Giveaway</button>
            <button type="button" data-open-quicklog="PRIVE" class="btn btn-sm btn-secondary btn-pill">+ Prive</button>
          </div>
        </div>

        <div class="grid-3">
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Costs (Range)</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--danger);margin-top:2px;">${fmtRp(op.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${fmtNum(op.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${fmtRp(op.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:12px 14px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:15px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${fmtNum(op.tokenWriteOffTokens)} tok (${op.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${fmtRp(summary?.totalWithdrawn || 0)}</span>
            </div>
          </div>
        </div>

        ${
            opPaged.total === 0
                ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>`
                : `<div data-anim-panel="op-exp-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:6px;">
                    ${opPaged.items
                        .map(
                            (e) => `
                              <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span class="badge ${e.type === "OP_COST" ? "badge-danger" : "badge-warning"}">${e.type === "OP_COST" ? "OP" : "GIVEAWAY"}</span>
                                    <strong class="truncate">${esc(e.description)}</strong>
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                    ${esc(fmtDateTime(e.occurredAt))}
                                    ${e.accountName ? ` &middot; ${esc(e.accountName)}` : ""}
                                    ${e.recipient ? ` &middot; &rarr; ${esc(e.recipient)}` : ""}
                                  </div>
                                </div>
                                <div class="mono" style="text-align:right;flex-shrink:0;">
                                  <strong style="color:var(--danger);">-${fmtRp(e.costIdr)}</strong>
                                  ${e.tokensOut > 0 ? `<div style="font-size:11px;color:var(--warning);">${fmtNum(e.tokensOut)} tok</div>` : ""}
                                </div>
                              </div>
                            `
                        )
                        .join("")}
                     </div>
                     ${renderPaginationBar({
                         page: opPaged.page,
                         totalPages: opPaged.totalPages,
                         total: opPaged.total,
                         pageSize: 10,
                         action: "op-exp-page",
                         label: "expenses",
                         hideIfSingle: true,
                     })}
                   </div>`
        }
      </div>
    `;
}

function renderTransactionsTable(state, summary) {
    const items = state.txItems || [];
    const pagination = state.txPagination || { page: 1, limit: 25, total: 0, totalPages: 1 };
    const liveRates = summary?.weightedRates;
    const liveBrazilRate =
        liveRates && !isStaleTurkeyFallbackRate(liveRates) ? Number(liveRates.tokenRateIdr) || null : null;

    return `
      <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <strong style="font-size:15px;">Sales Transaction Log</strong>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            ${renderPillGroup({
                options: TX_CATEGORY_OPTIONS,
                value: state.txCategoryFilter || "ALL",
                action: "tx-category",
            })}
            <div style="width:165px;">
              ${renderCustomSelect({
                  id: "tx-method",
                  options: TX_METHOD_OPTIONS,
                  value: state.txMethodFilter || "ALL",
                  action: "set-tx-method",
              })}
            </div>
          </div>
        </div>

        <input
          id="tx-search-input"
          type="search"
          value="${esc(state.txSearch || "")}"
          placeholder="Search Order ID, buyer, recipient, item, account..."
          class="field-input"
          style="max-width:380px;"
        />

        <div data-anim-panel="tx-list" style="display:flex;flex-direction:column;gap:12px;">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID &amp; Date</th>
                <th>Buyer / Recipient</th>
                <th>Item &amp; Account</th>
                <th>Method</th>
                <th class="num-right">Revenue</th>
                <th class="num-right">Cost</th>
                <th class="num-right">Net Profit</th>
              </tr>
            </thead>
            <tbody>
              ${
                  items.length === 0
                      ? `<tr><td colspan="7" style="padding:24px;text-align:center;color:var(--text-muted);">No matching transactions in this range.</td></tr>`
                      : items
                            .map((tx) => {
                                const useEraCost = tx.category === "HIVE";
                                const eraCost = useEraCost
                                    ? computeOrderCost(
                                          {
                                              id: tx.orderId,
                                              createdAt: tx.occurredAt,
                                              tokenCost: tx.tokenCost,
                                              totalNominal: tx.grossRevenue,
                                          },
                                          liveBrazilRate
                                      )
                                    : null;
                                const displayCost = eraCost ? eraCost.cogsIdr : tx.capitalCostIdr;
                                const displayProfit = eraCost ? eraCost.profitIdr : tx.profitIdr;
                                return `
                                  <tr>
                                    <td>
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono">${esc(tx.orderId)}</strong>
                                        <span class="badge ${tx.category === "HIVE" ? "badge-accent" : "badge-success"}">${esc(tx.category)}</span>
                                        ${eraCost ? `<span class="badge ${eraCost.era.badgeCls}">${esc(eraCost.era.shortLabel)}</span>` : ""}
                                      </div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${esc(fmtDateTime(tx.occurredAt))}</div>
                                    </td>
                                    <td>
                                      <strong>${esc(tx.buyer)}</strong>
                                      ${tx.recipient ? `<div class="mono" style="font-size:11.5px;color:var(--text-muted);">&rarr; ${esc(tx.recipient)}</div>` : ""}
                                    </td>
                                    <td>
                                      <div>${esc(tx.itemName)}</div>
                                      <div class="mono" style="font-size:11.5px;color:var(--text-muted);">
                                        ${tx.accountName ? esc(tx.accountName) : "-"}
                                        ${tx.tokenCost > 0 ? ` &middot; ${fmtNum(tx.tokenCost)} tok` : ""}
                                        ${tx.minecoinsOut > 0 ? ` &middot; ${fmtNum(tx.minecoinsOut)} MC` : ""}
                                      </div>
                                    </td>
                                    <td class="mono">${esc(tx.paymentChannel)}</td>
                                    <td class="num-right mono">${fmtRp(tx.grossRevenue)}</td>
                                    <td class="num-right mono" style="color:var(--text-muted);">${fmtRp(displayCost)}</td>
                                    <td class="num-right mono" style="color:${displayProfit >= 0 ? "var(--success)" : "var(--danger)"};font-weight:800;">${fmtRp(displayProfit)}</td>
                                  </tr>
                                `;
                            })
                            .join("")
              }
            </tbody>
          </table>
        </div>

        ${renderPaginationBar({
            page: pagination.page,
            totalPages: pagination.totalPages,
            total: pagination.total,
            pageSize: pagination.limit || 10,
            action: "tx-page",
            label: "transactions",
            prevId: "btn-tx-prev",
            nextId: "btn-tx-next",
        })}
        </div>
      </div>
    `;
}

function renderWalletsSubTab(state, summary) {
    const wallets =
        summary?.accountWallets ||
        (state.accounts || [])
            .filter((a) => a.status !== "RETIRED" && a.status !== "BANNED")
            .map((a) => ({
                id: a.id,
                gamertag: a.gamertag,
                status: a.status,
                brl: 0,
                tryHist: 0,
                minecoins: 0,
                tokens: a.tokenBalance || 0,
                costumeTokens: a.costumeTokens || 0,
            }));

    const wr = summary?.weightedRates || DEFAULT_RATE_FALLBACK;
    const globalInv = computeGlobalInventory(summary, state.accounts, state.ledgerEntries);
    const costumeRateIdr =
        Number(wr.costumeTokenRateIdr) ||
        Number(globalInv.rates?.costumeTokenRateIdr) ||
        Math.round(310 * (Number(wr.minecoinRateIdr) || DEFAULT_RATE_FALLBACK.minecoinRateIdr) * 100) / 100;
    const av = summary?.assetValuation || {
        minecoinsCount: globalInv.totalMinecoins,
        minecoinsIdr: globalInv.minecoinsIdr,
        tokensCount: globalInv.totalTokens,
        tokensIdr: globalInv.tokensIdr,
        costumeTokensCount: globalInv.totalCostumeTokens,
        costumeTokensIdr: globalInv.costumeTokensIdr,
        brlCount: globalInv.totalBrl,
        brlIdr: globalInv.brlIdr,
        totalIdr: globalInv.totalValueIdr,
    };
    const avCostumeCount = Number.isFinite(Number(av.costumeTokensCount))
        ? Number(av.costumeTokensCount)
        : globalInv.totalCostumeTokens;
    const avCostumeIdr = Number.isFinite(Number(av.costumeTokensIdr))
        ? Number(av.costumeTokensIdr)
        : Math.round(avCostumeCount * costumeRateIdr);
    const avTotalIdr =
        Number(av.minecoinsIdr || 0) +
        Number(av.tokensIdr || 0) +
        avCostumeIdr +
        Number(av.brlIdr || 0);

    return `
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <h3 style="margin:0;font-size:15.5px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
              <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${fmtNum(globalInv.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
            </div>
            <span class="badge badge-accent mono">Total Stock: ${fmtRp(globalInv.totalValueIdr)}</span>
          </div>
          <div class="grid-4">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${esc(fmtRate(globalInv.totalBrl))}</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${fmtRp(globalInv.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--warning);margin-top:2px;">${fmtNum(globalInv.totalMinecoins)} MC</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${fmtRp(globalInv.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${fmtNum(globalInv.totalTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${fmtRp(globalInv.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <div class="mono" style="font-size:17px;font-weight:900;color:var(--accent-text);margin-top:2px;">${fmtNum(globalInv.totalCostumeTokens)} tok</div>
              <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${fmtRp(globalInv.costumeTokensIdr)} &middot; 310 MC/tok</div>
            </div>
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
              <div style="display:flex;gap:6px;">
                <button type="button" data-open-quicklog="FX_DEPOSIT" class="btn btn-sm btn-secondary btn-pill">+ BRL</button>
                <button type="button" data-open-quicklog="TOKEN_CONVERT" class="btn btn-sm btn-secondary btn-pill">+ Tokens</button>
                <button type="button" data-nav-store-subtab="catalog" class="btn btn-sm btn-secondary btn-pill">Manage</button>
              </div>
            </div>
            ${
                wallets.length === 0
                    ? `<div class="surface" style="padding:18px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>`
                    : wallets
                          .map(
                              (w) => `
                                <div class="surface" style="padding:16px;">
                                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                    <div style="display:flex;align-items:center;gap:8px;">
                                      <strong class="mono" style="font-size:15px;">${esc(w.gamertag)}</strong>
                                      ${statusBadge(w.status)}
                                    </div>
                                    <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                      TRY Hist: ${fmtNum(w.tryHist)}
                                    </span>
                                  </div>
                                  <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">BRL Active</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${esc(fmtRate(w.brl))}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${fmtNum(w.minecoins)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${fmtNum(w.tokens)}</div>
                                    </div>
                                    <div class="recessed" style="padding:10px 12px;">
                                      <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens</div>
                                      <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${fmtNum(w.costumeTokens)}</div>
                                    </div>
                                  </div>
                                </div>
                              `
                          )
                          .join("")
            }
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;">Asset Valuation &amp; Latest Restock Rates</h3>
              <div style="font-size:12px;color:var(--text-muted);">Live inventory value calculated from your latest restock batch</div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${fmtNum(av.minecoinsCount)} &times; Rp ${esc(fmtRate(wr.minecoinRateIdr))})</span></span>
                <strong class="mono">${fmtRp(av.minecoinsIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${fmtNum(av.tokensCount)} &times; Rp ${esc(fmtRate(wr.tokenRateIdr))})</span></span>
                <strong class="mono" style="color:var(--accent-text);">${fmtRp(av.tokensIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>Costume Gift Tokens <span class="mono" style="color:var(--text-muted);">(${fmtNum(avCostumeCount)} &times; Rp ${esc(fmtRate(costumeRateIdr))} &middot; 310 MC)</span></span>
                <strong class="mono" style="color:var(--accent-text);">${fmtRp(avCostumeIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${esc(fmtRate(av.brlCount))} &times; Rp ${esc(fmtRate(wr.brlRateIdr))})</span></span>
                <strong class="mono" style="color:var(--success);">${fmtRp(av.brlIdr)}</strong>
              </div>
              <div class="recessed" style="padding:11px 14px;display:flex;justify-content:space-between;color:var(--text-muted);">
                <span>TRY Rate (Archived History)</span>
                <strong class="mono">${wr.tryRateIdr !== null && wr.tryRateIdr !== undefined ? `Rp ${esc(fmtRate(wr.tryRateIdr))}` : "Archived"}</strong>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border);">
              <span style="font-weight:700;">Total Live Asset Value</span>
              <strong class="mono" style="font-size:17px;color:var(--warning);">${fmtRp(avTotalIdr)}</strong>
            </div>
          </div>
        </div>
      </div>
    `;
}

function renderCalculatorsSubTab(state, summary) {
    const matrix = summary?.monthlyMatrix || [];
    const tokenRateIdr = summary?.weightedRates?.tokenRateIdr || DEFAULT_RATE_FALLBACK.tokenRateIdr;
    const calc = computePriceBreakdown(
        state.calcTokenQty,
        tokenRateIdr,
        state.calcBaseTokenPrice,
        state.calcDiscountPercent
    );
    const priveSplit = computePriveSplit(matrix, state.priveMonth);
    const monthOpts =
        matrix.length > 0
            ? matrix.map((m) => ({ value: m.month, label: `${m.month} · Net ${fmtRp(m.netProfit)}` }))
            : [{ value: "", label: "No monthly history yet" }];

    return `
      <div class="grid-2">
        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Price Calculator</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${fmtRp(calc.unitSellPrice)} / tok (-${calc.cleanDiscount}%)</span>
          </div>
          <div class="grid-2" style="gap:10px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Hive Base (Rp / 160 MC)</span>
              <input id="calc-base-price" type="number" min="1000" step="500" value="${calc.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Store Discount (%)</span>
              <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${calc.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
            </label>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:44px;padding:0;" aria-label="Decrease token quantity">-</button>
            <input id="calc-token-qty" type="number" min="1" max="500" value="${calc.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
            <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:44px;padding:0;" aria-label="Increase token quantity">+</button>
          </div>
          <div id="price-calc-results" class="recessed mono" style="padding:14px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            ${renderPriceBreakdownRows(calc)}
          </div>
        </div>

        <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Safe owner draw vs retained operating capital by month</div>
          </div>
          ${renderCustomSelect({
              id: "prive-month",
              options: monthOpts,
              value: priveSplit.month,
              action: "set-prive-month",
          })}
          <div id="prive-calc-results" class="grid-2" style="gap:10px;">
            ${renderPriveResultsHtml(priveSplit)}
          </div>
          <div class="recessed" style="padding:12px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
            <span style="color:var(--text-muted);">Total Prive Drawn (All Time)</span>
            <strong class="mono" style="color:var(--warning);">${fmtRp(summary?.totalWithdrawn || 0)}</strong>
          </div>
        </div>
      </div>
    `;
}

/**
 * Renders the unified Finance & Treasury view:
 * Wise Bank Cards (m-Banking, GoPay Merchant, Inventory Valuation) + 4 Sub-Tabs
 * (P&L/Ratios/Matrix, Wallets & Stock, Cash Ledger, Calculators).
 */
export function renderFinanceView(ctx) {
    const { state } = ctx;
    const summary = getEffectiveFinanceSummary(state);
    const subTab = state.financeSubTab || "pnl";
    const range = state.financeRange || "all";

    return `
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!summary ? `<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>` : ""}

        <!-- Treasury Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Finance &amp; Treasury</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">
              Bank / Cash Balance <strong class="mono" style="color:var(--text-primary);">${fmtRp(summary?.bankBalance || 0)}</strong> &middot;
              Business Net Worth <strong class="mono" style="color:var(--success);">${fmtRp(summary?.netWorth || 0)}</strong> &middot;
              Capital Injected <strong class="mono">${fmtRp(summary?.capitalInjected || 0)}</strong>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Reconcile Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay</button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-secondary btn-pill">${ICONS.plus}<span>Quick Log</span></button>
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${ICONS.refresh}<span>${state.financeLoading ? "Syncing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        <!-- Dedicated Wise Bank & Inventory Cards -->
        ${renderTreasuryCards(state, summary)}

        <!-- Finance Sub-Tabs -->
        <div class="subtab-strip no-scrollbar" data-scroll-preserve="finance-subtabs" role="tablist" aria-label="Finance sections">
          ${FINANCE_SUBTABS.map((t) => {
              const active = subTab === t.key;
              return `<button type="button" role="tab" aria-selected="${active ? "true" : "false"}" data-finance-subtab="${t.key}" class="subtab-pill ${active ? "is-active" : ""}">${esc(t.label)}</button>`;
          }).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${
            subTab === "pnl"
                ? `
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                    <div style="font-size:12.5px;color:var(--text-muted);">
                      Accounting range: <strong style="color:var(--text-primary);">${esc(summary?.performance?.label || range)}</strong>
                    </div>
                    <div class="surface no-scrollbar" data-scroll-preserve="finance-range" style="display:inline-flex;align-items:center;gap:3px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
                      ${RANGE_OPTIONS.map((opt) => {
                          const active = range === opt.key;
                          return `<button type="button" data-set-range="${opt.key}" aria-pressed="${active ? "true" : "false"}" class="btn btn-sm btn-pill ${active ? "btn-primary" : "btn-ghost"}" style="min-height:28px;padding:3px 11px;">${opt.label}</button>`;
                      }).join("")}
                    </div>
                  </div>
                  ${renderRatiosSection(summary)}
                  ${renderCategoriesSection(summary)}
                  ${renderEraBreakdownSection(summary)}
                  ${renderMonthlyMatrixCard(summary)}
                  ${renderExpensesSection(state, summary)}
                  ${renderTransactionsTable(state, summary)}
                `
                : subTab === "wallets"
                ? renderWalletsSubTab(state, summary)
                : subTab === "ledger"
                ? renderLedgerView(ctx)
                : renderCalculatorsSubTab(state, summary)
        }
        </div>
      </div>
    `;
}

/**
 * Binds interactive events for the unified Finance & Treasury view and returns a cleanup callback.
 */
export function bindFinanceView(rootEl, ctx) {
    const viewRoot = rootEl.querySelector("#finance-view-root");
    if (!viewRoot) return () => {};

    let searchTimer = null;
    let cleanupLedger = () => {};

    const reloadTx = async () => {
        const activeEl = typeof document !== "undefined" ? document.activeElement : null;
        const keepSearchFocus = activeEl?.id === "tx-search-input";
        const selStart = keepSearchFocus ? activeEl.selectionStart : null;
        const selEnd = keepSearchFocus ? activeEl.selectionEnd : null;

        ctx.state.txLoading = true;
        try {
            await loadFinanceTransactions(ctx);
        } catch (err) {
            showToast(err?.message || "Failed loading transactions", "error");
        } finally {
            ctx.state.txLoading = false;
            ctx.render();
            if (keepSearchFocus) {
                const nextInput = rootEl.querySelector("#tx-search-input");
                if (nextInput) {
                    nextInput.focus();
                    if (selStart !== null && selEnd !== null) {
                        nextInput.setSelectionRange(selStart, selEnd);
                    }
                }
            }
        }
    };

    viewRoot.querySelectorAll("[data-finance-subtab]").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const next = btn.getAttribute("data-finance-subtab") || "pnl";
            if (next === (ctx.state.financeSubTab || "pnl")) return;
            ctx.state.financeSubTab = next;
            ctx.pushHistoryState?.();
            ctx.render();
            if (next === "ledger" && (ctx.state.ledgerEntries || []).length === 0) {
                try {
                    await loadLedgerData(ctx);
                    ctx.render();
                } catch {
                    // Ignore quiet reload errors
                }
            }
        });
    });

    bindSalesPerformanceCard(viewRoot, ctx, () => loadFinanceTransactions(ctx));

    const cleanupSelects = wireCustomSelects(viewRoot, (action, val) => {
        if (action === "set-tx-method") {
            ctx.state.txMethodFilter = val;
            ctx.state.txPage = 1;
            ctx.markPanelChange?.("tx-list");
            void reloadTx();
        } else if (action === "set-prive-month") {
            ctx.state.priveMonth = val;
            const split = computePriveSplit(getEffectiveFinanceSummary(ctx.state)?.monthlyMatrix || [], val);
            const resultsEl = viewRoot.querySelector("#prive-calc-results");
            if (resultsEl) {
                resultsEl.innerHTML = renderPriveResultsHtml(split);
            }
        }
    });

    wirePillGroup(viewRoot, "tx-category", (val) => {
        ctx.state.txCategoryFilter = val;
        ctx.state.txPage = 1;
        ctx.markPanelChange?.("tx-list");
        void reloadTx();
    });

    viewRoot.querySelector("#btn-refresh-finance")?.addEventListener("click", async () => {
        ctx.state.financeLoading = true;
        try {
            await Promise.all([loadFinanceSummary(ctx), loadFinanceTransactions(ctx), loadLedgerData(ctx)]);
            showToast("Finance & Treasury synced", "success");
        } catch (err) {
            showToast(err?.message || "Failed syncing finance", "error");
        } finally {
            ctx.state.financeLoading = false;
            ctx.render();
        }
    });

    viewRoot.querySelectorAll("[data-open-quicklog]").forEach((btn) => {
        btn.addEventListener("click", () => {
            openQuickLogModal(ctx, btn.getAttribute("data-open-quicklog"));
        });
    });

    viewRoot.querySelectorAll("[data-open-balance-sync]").forEach((btn) => {
        btn.addEventListener("click", () => {
            openBalanceSyncModal(ctx, btn.getAttribute("data-open-balance-sync") || "sync");
        });
    });

    viewRoot.querySelector("#tx-search-input")?.addEventListener("input", (e) => {
        ctx.state.txSearch = e.target.value;
        ctx.state.txPage = 1;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            void reloadTx();
        }, 280);
    });

    wirePagination(viewRoot, "tx-page", (nextPage) => {
        if (nextPage === (ctx.state.txPage || 1)) return;
        ctx.state.txPage = nextPage;
        ctx.markPanelChange?.("tx-list");
        void reloadTx();
    });

    wirePagination(viewRoot, "op-exp-page", (nextPage) => {
        if (nextPage === (ctx.state.opExpPage || 1)) return;
        ctx.state.opExpPage = nextPage;
        ctx.markPanelChange?.("op-exp-list");
        ctx.render();
    });

    // Live Price Calculator bindings (when Calculators sub-tab is active)
    const updatePriceCalcDom = (nextQty, nextBasePrice, nextDiscount) => {
        const tokenRateIdr =
            getEffectiveFinanceSummary(ctx.state)?.weightedRates?.tokenRateIdr || DEFAULT_RATE_FALLBACK.tokenRateIdr;
        const calc = computePriceBreakdown(
            nextQty ?? ctx.state.calcTokenQty,
            tokenRateIdr,
            nextBasePrice ?? ctx.state.calcBaseTokenPrice,
            nextDiscount ?? ctx.state.calcDiscountPercent
        );
        ctx.state.calcTokenQty = calc.cleanQty;
        ctx.state.calcBaseTokenPrice = calc.cleanBasePrice;
        ctx.state.calcDiscountPercent = calc.cleanDiscount;

        const inputEl = viewRoot.querySelector("#calc-token-qty");
        if (inputEl && Number(inputEl.value) !== calc.cleanQty) {
            inputEl.value = String(calc.cleanQty);
        }
        const badgeEl = viewRoot.querySelector("#calc-rate-badge");
        if (badgeEl) {
            badgeEl.textContent = `${fmtRp(calc.unitSellPrice)} / tok (-${calc.cleanDiscount}%)`;
        }
        const resultsEl = viewRoot.querySelector("#price-calc-results");
        if (resultsEl) {
            resultsEl.innerHTML = renderPriceBreakdownRows(calc);
        }
    };

    viewRoot.querySelectorAll("[data-qty-step]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const step = Number(btn.getAttribute("data-qty-step")) || 0;
            updatePriceCalcDom((Number(ctx.state.calcTokenQty) || 5) + step);
        });
    });

    const qtyInput = viewRoot.querySelector("#calc-token-qty");
    qtyInput?.addEventListener("input", (e) => {
        const raw = Number(e.target.value);
        if (!Number.isFinite(raw) || raw < 1) return;
        updatePriceCalcDom(raw);
    });
    qtyInput?.addEventListener("blur", () => {
        updatePriceCalcDom(ctx.state.calcTokenQty);
    });

    viewRoot.querySelector("#calc-base-price")?.addEventListener("input", (e) => {
        const raw = Number(e.target.value);
        if (!Number.isFinite(raw) || raw < 1000) return;
        updatePriceCalcDom(ctx.state.calcTokenQty, raw, ctx.state.calcDiscountPercent);
    });

    viewRoot.querySelector("#calc-discount-pct")?.addEventListener("input", (e) => {
        const raw = Number(e.target.value);
        if (!Number.isFinite(raw) || raw < 0 || raw > 90) return;
        updatePriceCalcDom(ctx.state.calcTokenQty, ctx.state.calcBaseTokenPrice, raw);
    });

    // Embedded Ledger sub-tab bindings
    if ((ctx.state.financeSubTab || "pnl") === "ledger") {
        cleanupLedger = bindLedgerView(viewRoot, ctx) || (() => {});
    }

    return () => {
        clearTimeout(searchTimer);
        cleanupSelects();
        cleanupLedger();
    };
}
