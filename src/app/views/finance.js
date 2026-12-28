import { apiGet } from "../api.js";
import {
    esc,
    fmtDateTime,
    fmtNum,
    fmtRp,
    ICONS,
    renderCustomSelect,
    renderPillGroup,
    showToast,
    wireCustomSelects,
    wirePillGroup,
} from "../components.js";
import {
    computeOrderCost,
    ERA_DEFS,
    EXCEL_INVENTORY_ARCHIVE,
    isStaleTurkeyFallbackRate,
    reconcileFinanceSummaryWithOrders,
} from "../eraCost.js";
import { bindLedgerView, loadLedgerData, openQuickLogModal, renderLedgerView } from "./ledger.js";
import {
    bindVaultSharedControls,
    renderBankBalanceHeroCard,
    renderCalculatorsSection,
    renderMonthlyMatrixCard,
    renderWalletsAndValuationSection,
} from "./vaultSections.js";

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
          <svg viewBox="0 0 ${w} ${h}" style="width:100%;min-width:${Math.min(w, 560)}px;height:auto;display:block;">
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
                    const netFill = net < 0 ? "var(--danger)" : "var(--success)";
                    return `
                      <g data-chart-idx="${i}" style="cursor:pointer;">
                        <rect data-chart-bg="${i}" x="${cx - hitW / 2}" y="10" width="${hitW}" height="${ch + 10}" rx="8" fill="${isSel ? "var(--accent-soft)" : "transparent"}"/>
                        <rect x="${cx - barW - 1.5}" y="${14 + ch - rh}" width="${barW}" height="${rh}" rx="3" fill="var(--accent)" opacity="${rev > 0 ? 0.92 : 0.24}"/>
                        <rect x="${cx + 1.5}" y="${14 + ch - nh}" width="${barW}" height="${nh}" rx="3" fill="${netFill}" opacity="${net !== 0 ? 0.92 : 0.24}"/>
                        <text x="${cx}" y="${h - 8}" text-anchor="middle" fill="${isSel ? "var(--accent-text)" : "var(--text-muted)"}" font-size="${safeBuckets.length > 20 ? "9.5" : "11"}" font-weight="700">${esc(b.label)}</text>
                      </g>
                    `;
                })
                .join("")}
          </svg>
        </div>
        <div id="chart-readout-bar" class="recessed" style="margin-top:8px;padding:9px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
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
    params.set("limit", "25");

    const res = await apiGet(`/api/admin/finance/transactions?${params.toString()}`, options);
    state.txItems = Array.isArray(res.items) ? res.items : [];
    state.txPagination = res.pagination || { page: 1, limit: 25, total: 0, totalPages: 1 };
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
              <h3 style="margin:0;font-size:15.5px;font-weight:900;">Sales Performance</h3>
              <button type="button" data-toggle-brazil-era class="btn btn-sm btn-pill ${brazilOnly ? "btn-primary" : "btn-ghost"}" style="min-height:26px;padding:2px 10px;font-size:11.5px;border:1px solid var(--border-strong);">
                ${brazilOnly ? "Brazil Method Only (Dec 12+) · Show All" : "All Methods · Filter Brazil Method Only"}
              </button>
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${esc(perf.label)} &middot; Revenue vs Net Profit</div>
          </div>
          <div class="recessed no-scrollbar" style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:9999px;overflow-x:auto;max-width:100%;">
            ${RANGE_OPTIONS.map((opt) => {
                const active = range === opt.key;
                return `<button type="button" data-set-range="${opt.key}" aria-pressed="${active ? "true" : "false"}" class="btn btn-sm btn-pill ${active ? "btn-primary" : "btn-ghost"}" style="min-height:30px;padding:4px 12px;">${opt.label}</button>`;
            }).join("")}
          </div>
        </div>

        <div class="grid-5">
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Gross Revenue</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:3px;">${fmtRp(perf.grossRevenue)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">COGS / Capital</div>
            <div class="mono" style="font-size:16px;font-weight:800;margin-top:3px;">${fmtRp(perf.capitalCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Cost</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--danger);margin-top:3px;">${fmtRp(perf.opCost)}</div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Net Profit</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:${perf.netProfit >= 0 ? "var(--success)" : "var(--danger)"};margin-top:3px;">
              ${fmtRp(perf.netProfit)} <span style="font-size:12px;">(${perf.marginPercent}%)</span>
            </div>
          </div>
          <div class="recessed" style="padding:11px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Sales &amp; AOV</div>
            <div class="mono" style="font-size:16px;font-weight:800;color:var(--accent-text);margin-top:3px;">
              ${fmtNum(perf.salesCount)} <span style="font-size:12px;color:var(--text-muted);">(${fmtRp(perf.aov)})</span>
            </div>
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

function renderEraBreakdownSection(summary) {
    const rawEras = summary?.eraBreakdown?.eras || [
        { ...ERA_DEFS.ERA1, salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0 },
        { ...ERA_DEFS.ERA2, salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0 },
        { ...ERA_DEFS.ERA3, salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0 },
    ];
    // Show Current Brazil Era first, followed by Historic Era 2 and Era 1
    const eras = [rawEras[2], rawEras[1], rawEras[0]].filter(Boolean);
    const allTime = summary?.eraBreakdown?.allTime;
    const hasEraData = Boolean(allTime?.salesCount > 0);

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Brazil Method (Current) &amp; Historic Procurement Methods</h3>
            <div style="font-size:12px;color:var(--text-muted);">Brazil Method (BRL · QRIS) is active &middot; Windows Bundle &amp; Turkey Method are historic records</div>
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
                    <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:6px;${e.archived ? "opacity:0.84;" : "border-color:var(--success);"}">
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
        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);">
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
            color: "var(--accent-text)",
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
      <div class="surface" style="padding:16px;">
        <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Investment &amp; Efficiency Ratios</h3>
        <div class="grid-6">
          ${cards
              .map(
                  (r) => `
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:12px;color:var(--text-muted);">${esc(r.label)}</div>
                      <div class="mono" style="font-size:15px;font-weight:900;color:${r.color};margin-top:3px;">${esc(r.val)}</div>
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
                  <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;">
                        <span class="badge ${c.code === "HIVE" ? "badge-accent" : "badge-success"}">${esc(c.code)}</span>
                        <strong style="font-size:14px;">${esc(c.label)}</strong>
                      </div>
                      <span class="badge badge-muted mono">${fmtNum(c.salesCount)} sales &middot; ${c.revenueSharePercent}% share</span>
                    </div>
                    <div class="mono" style="font-size:21px;font-weight:900;">${fmtRp(c.grossRevenue)}</div>
                    <div class="mono" style="display:flex;justify-content:space-between;font-size:12px;padding-top:6px;border-top:1px solid var(--border);">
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

function renderExpensesSection(summary) {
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

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">OP Costs, Giveaways &amp; Write-Offs</h3>
            <div style="font-size:12px;color:var(--text-muted);">Operational expenses, promotional token burn, Prive &amp; banned account write-offs</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary">+ Log OP</button>
            <button type="button" data-open-quicklog="GIVEAWAY" class="btn btn-sm btn-secondary">+ Giveaway</button>
            <button type="button" data-open-quicklog="PRIVE" class="btn btn-sm btn-secondary">+ Prive</button>
          </div>
        </div>

        <div class="grid-3">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">OP Costs (Range)</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--danger);margin-top:2px;">${fmtRp(op.opCostIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Giveaway / Promo Burn</div>
            <div class="mono" style="font-size:15px;font-weight:900;color:var(--warning);margin-top:2px;">
              ${fmtNum(op.giveawayTokensBurned)} tok <span style="font-size:12px;color:var(--text-muted);">(${fmtRp(op.giveawayIdr)})</span>
            </div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:12px;color:var(--text-muted);">Token Write-Offs &middot; Prive Total</div>
            <div class="mono" style="font-size:14px;font-weight:800;margin-top:2px;">
              <span style="color:var(--danger);">${fmtNum(op.tokenWriteOffTokens)} tok (${op.tokenWriteOffCount})</span>
              &middot; <span style="color:var(--accent-text);">${fmtRp(summary?.totalWithdrawn || 0)}</span>
            </div>
          </div>
        </div>

        ${
            !op.items || op.items.length === 0
                ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No OP costs or giveaway burns recorded in this range.</div>`
                : `<div style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;">
                    ${op.items
                        .map(
                            (e) => `
                              <div class="recessed" style="padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12.5px;">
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
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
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

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:8px;border-top:1px solid var(--border);font-size:12px;">
          <span class="mono" style="color:var(--text-muted);">
            Page ${pagination.page} of ${pagination.totalPages} &middot; ${fmtNum(pagination.total)} transactions
          </span>
          <div style="display:flex;gap:8px;">
            <button type="button" id="btn-tx-prev" class="btn btn-sm btn-secondary" ${pagination.page <= 1 ? "disabled" : ""}>Prev</button>
            <button type="button" id="btn-tx-next" class="btn btn-sm btn-secondary" ${pagination.page >= pagination.totalPages ? "disabled" : ""}>Next</button>
          </div>
        </div>
      </div>
    `;
}

/**
 * Renders the unified Finance & Treasury view (Keuangan & Kas):
 * - Always displays live Bank / Cash Balance, m-Banking, GoPay QRIS, Net Worth & Quick Actions at the top.
 * - Clean 3-pill sub-tabs: Ringkasan & P&L (overview), Buku Kas & Stok (ledger + wallets), Kalkulator (price & prive).
 */
export function renderFinanceView(ctx) {
    const { state } = ctx;
    const summary = getEffectiveFinanceSummary(state);
    const subTab =
        state.financeSubTab === "ledger"
            ? "ledger"
            : state.financeSubTab === "calculators"
            ? "calculators"
            : "overview";

    const subTabs = [
        { key: "overview", label: "Ringkasan & P&L" },
        { key: "ledger", label: "Buku Kas & Stok" },
        { key: "calculators", label: "Kalkulator" },
    ];

    let bodyHtml = "";
    if (subTab === "ledger") {
        bodyHtml = `
          ${renderWalletsAndValuationSection(state, summary)}
          ${renderLedgerView(ctx)}
        `;
    } else if (subTab === "calculators") {
        bodyHtml = `
          ${renderCalculatorsSection(state, summary)}
          ${renderMonthlyMatrixCard(summary)}
        `;
    } else {
        bodyHtml = `
          ${renderSalesPerformanceCard(ctx)}
          ${renderEraBreakdownSection(summary)}
          ${renderRatiosSection(summary)}
          ${renderCategoriesSection(summary)}
          ${renderExpensesSection(summary)}
          ${renderMonthlyMatrixCard(summary)}
          ${renderTransactionsTable(state, summary)}
        `;
    }

    return `
      <div id="finance-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!summary ? `<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>` : ""}
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Keuangan &amp; Kas</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Saldo bank, GoPay QRIS, laba bersih, buku kas, stok aset &amp; kalkulator dalam satu tempat</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-finance" class="btn btn-sm btn-secondary btn-pill">
              ${ICONS.refresh}<span>${state.financeLoading ? "Menyinkronkan..." : "Muat Ulang"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${ICONS.plus}<span>Catat Koin</span>
            </button>
          </div>
        </div>

        <div class="vault-subnav no-scrollbar" role="tablist" aria-label="Bagian Keuangan">
          ${subTabs
              .map(
                  (t) => `
                    <button
                      type="button"
                      role="tab"
                      aria-selected="${subTab === t.key ? "true" : "false"}"
                      data-finance-subtab="${t.key}"
                      class="btn btn-sm ${subTab === t.key ? "btn-primary" : "btn-ghost"}"
                      style="min-height:32px;padding:0 13px;border-radius:10px;"
                    >${esc(t.label)}</button>
                  `
              )
              .join("")}
        </div>

        ${renderBankBalanceHeroCard(state, summary, { showFullFinanceBtn: false })}

        ${bodyHtml}
      </div>
    `;
}

/**
 * Binds interactive events for the Finance view after render and returns a cleanup callback.
 */
export function bindFinanceView(rootEl, ctx) {
    const viewRoot = rootEl.querySelector("#finance-view-root");
    if (!viewRoot) return () => {};

    let searchTimer = null;

    const reloadTx = async () => {
        const activeEl = typeof document !== "undefined" ? document.activeElement : null;
        const keepSearchFocus = activeEl?.id === "tx-search-input";
        const selStart = keepSearchFocus ? activeEl.selectionStart : null;
        const selEnd = keepSearchFocus ? activeEl.selectionEnd : null;

        ctx.state.txLoading = true;
        try {
            await loadFinanceTransactions(ctx);
        } catch (err) {
            showToast(err?.message || "Gagal memuat transaksi", "error");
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
            const next = btn.getAttribute("data-finance-subtab") || "overview";
            if (ctx.state.financeSubTab !== next) {
                ctx.state.financeSubTab = next;
                ctx.render();
                if (next === "ledger" && (!ctx.state.ledgerEntries || ctx.state.ledgerEntries.length === 0)) {
                    try {
                        await loadLedgerData(ctx);
                        ctx.render();
                    } catch {
                        // ignore silent refresh error
                    }
                }
            }
        });
    });

    const cleanupShared = bindVaultSharedControls(viewRoot, ctx, getEffectiveFinanceSummary);
    const cleanupLedger = ctx.state.financeSubTab === "ledger" ? bindLedgerView(viewRoot, ctx) : () => {};

    bindSalesPerformanceCard(viewRoot, ctx, () => loadFinanceTransactions(ctx));

    const cleanupSelects = wireCustomSelects(viewRoot, (action, val) => {
        if (action === "set-tx-method") {
            ctx.state.txMethodFilter = val;
            ctx.state.txPage = 1;
            void reloadTx();
        }
    });

    wirePillGroup(viewRoot, "tx-category", (val) => {
        ctx.state.txCategoryFilter = val;
        ctx.state.txPage = 1;
        void reloadTx();
    });

    viewRoot.querySelector("#btn-refresh-finance")?.addEventListener("click", async () => {
        ctx.state.financeLoading = true;
        try {
            await Promise.all([loadFinanceSummary(ctx), loadFinanceTransactions(ctx), loadLedgerData(ctx)]);
            showToast("Data keuangan disinkronkan", "success");
        } catch (err) {
            showToast(err?.message || "Gagal menyinkronkan keuangan", "error");
        } finally {
            ctx.state.financeLoading = false;
            ctx.render();
        }
    });

    viewRoot.querySelector("#tx-search-input")?.addEventListener("input", (e) => {
        ctx.state.txSearch = e.target.value;
        ctx.state.txPage = 1;
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            void reloadTx();
        }, 280);
    });

    viewRoot.querySelector("#btn-tx-prev")?.addEventListener("click", () => {
        if ((ctx.state.txPage || 1) > 1) {
            ctx.state.txPage -= 1;
            void reloadTx();
        }
    });

    viewRoot.querySelector("#btn-tx-next")?.addEventListener("click", () => {
        const totalPages = ctx.state.txPagination?.totalPages || 1;
        if ((ctx.state.txPage || 1) < totalPages) {
            ctx.state.txPage = (ctx.state.txPage || 1) + 1;
            void reloadTx();
        }
    });

    return () => {
        clearTimeout(searchTimer);
        cleanupSelects();
        cleanupShared();
        cleanupLedger();
    };
}
