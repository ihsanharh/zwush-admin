import {
    esc,
    fmtNum,
    fmtRp,
    ICONS,
    renderCustomSelect,
    showToast,
    statusBadge,
    wireCustomSelects,
} from "../components.js";
import {
    bindSalesPerformanceCard,
    getEffectiveFinanceSummary,
    loadFinanceSummary,
    renderSalesPerformanceCard,
} from "./finance.js";
import { computeGlobalInventory, CURRENT_BRAZIL_RATES, DEFAULT_TOKEN_PRICING } from "../eraCost.js";
import { openBalanceSyncModal, openQuickLogModal } from "./ledger.js";
import { countOrdersNeedingAction } from "./orders.js";

const DEFAULT_RATE_FALLBACK = CURRENT_BRAZIL_RATES;

function fmtRate(val) {
    return Number(val || 0).toLocaleString("id-ID", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });
}

function buildSparklineSvg(buckets = []) {
    const vals = (Array.isArray(buckets) ? buckets : [])
        .slice(-12)
        .map((b) => Math.max(0, Number(b.revenue) || 0));

    if (vals.length < 2) {
        return `
          <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
            <line x1="8" y1="44" x2="252" y2="44" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-opacity="0.5"/>
            <circle cx="252" cy="44" r="4" fill="var(--success)"/>
          </svg>
        `;
    }

    const maxVal = Math.max(1, ...vals);
    const pts = vals.map((v, i) => {
        const x = 8 + (i / (vals.length - 1)) * 244;
        const y = 52 - (v / maxVal) * 40;
        return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
    });
    const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
    const areaPath = `${linePath} L252,58 L8,58 Z`;
    const last = pts[pts.length - 1];

    return `
      <svg viewBox="0 0 260 64" style="width:100%;max-width:260px;height:60px;display:block;">
        <defs>
          <linearGradient id="zwSparkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${areaPath}" fill="url(#zwSparkArea)"/>
        <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${last.x}" cy="${last.y}" r="4" fill="var(--success)"/>
      </svg>
    `;
}

export function computePriceBreakdown(qty, tokenRateIdr, baseTokenPriceIdr, discountPercent) {
    const cleanQty = Math.max(1, Math.min(500, Math.round(Number(qty) || 5)));
    const cleanBasePrice = Math.max(1000, Math.round(Number(baseTokenPriceIdr) || DEFAULT_TOKEN_PRICING.baseTokenPriceIdr));
    const rawDiscount = discountPercent === "" || discountPercent === null || discountPercent === undefined
        ? DEFAULT_TOKEN_PRICING.discountPercent
        : Number(discountPercent);
    const cleanDiscount = Number.isFinite(rawDiscount) ? Math.max(0, Math.min(90, Math.round(rawDiscount * 10) / 10)) : DEFAULT_TOKEN_PRICING.discountPercent;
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
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Est. Net Profit</span><strong style="color:${calc.estProfit >= 0 ? "var(--success)" : "var(--danger)"};">${fmtRp(calc.estProfit)} (${calc.estMargin}%)</strong></div>
    `;
}

function computePriveSplit(monthlyMatrix, selectedMonth) {
    const row =
        (monthlyMatrix || []).find((m) => m.month === selectedMonth) ||
        (monthlyMatrix || [])[0] ||
        { month: "No Data", netProfit: 0 };
    const net = Number(row.netProfit) || 0;
    const prive70 = net > 0 ? Math.round(net * 0.7) : 0;
    const retained30 = net - prive70;
    return { month: row.month, net, prive70, retained30 };
}

function renderPriveResultsHtml(split) {
    return `
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Withdrawable</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${fmtRp(split.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Retained Cash</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${fmtRp(split.retained30)}</div>
      </div>
    `;
}

function renderWalletsAndValuationSection(state, summary) {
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
    const av = summary?.assetValuation || {
        minecoinsCount: 0,
        minecoinsIdr: 0,
        tokensCount: wallets.reduce((s, w) => s + (Number(w.tokens) || 0), 0),
        tokensIdr: 0,
        brlCount: 0,
        brlIdr: 0,
        totalIdr: 0,
    };
    const globalInv = computeGlobalInventory(summary, state.accounts, state.ledgerEntries);

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Global Inventory (All Active Accounts Combined)</h3>
            <div style="font-size:12px;color:var(--text-muted);">Combined live stock across ${fmtNum(globalInv.activeAccountsCount)} active GiftAccounts &middot; valued at latest restock rates</div>
          </div>
          <span class="badge badge-accent mono">Total Stock: ${fmtRp(globalInv.totalValueIdr)}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total BRL Active</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--success);margin-top:2px;">R$ ${esc(fmtRate(globalInv.totalBrl))}</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${fmtRp(globalInv.brlIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Minecoins</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--warning);margin-top:2px;">${fmtNum(globalInv.totalMinecoins)} MC</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${fmtRp(globalInv.minecoinsIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Total Gift Tokens</div>
            <div class="mono" style="font-size:16px;font-weight:900;color:var(--accent-text);margin-top:2px;">${fmtNum(globalInv.totalTokens)} tok</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${fmtRp(globalInv.tokensIdr)}</div>
          </div>
          <div class="recessed" style="padding:10px 12px;">
            <div style="font-size:11.5px;color:var(--text-muted);">Costume Tokens &amp; Accounts</div>
            <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${fmtNum(globalInv.totalCostumeTokens)} costume</div>
            <div class="mono" style="font-size:11px;color:var(--text-muted);">${fmtNum(globalInv.activeAccountsCount)} active accounts</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${
              wallets.length === 0
                  ? `<div class="surface" style="padding:16px;font-size:12.5px;color:var(--text-muted);">No active GiftAccounts found. Link a Microsoft account in Store &amp; Settings.</div>`
                  : wallets
                        .map(
                            (w) => `
                              <div class="surface" style="padding:15px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                                  <div style="display:flex;align-items:center;gap:8px;">
                                    <strong class="mono" style="font-size:15px;">${esc(w.gamertag)}</strong>
                                    ${statusBadge(w.status)}
                                  </div>
                                  <span class="mono" style="font-size:12px;color:var(--text-muted);">
                                    ${w.costumeTokens > 0 ? `${fmtNum(w.costumeTokens)} costume &middot; ` : ""}TRY Hist: ${fmtNum(w.tryHist)}
                                  </span>
                                </div>
                                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">BRL Active</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--success);margin-top:2px;">R$ ${esc(fmtRate(w.brl))}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Minecoins</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--warning);margin-top:2px;">${fmtNum(w.minecoins)}</div>
                                  </div>
                                  <div class="recessed" style="padding:10px;">
                                    <div style="font-size:12px;color:var(--text-muted);">Gift Tokens</div>
                                    <div class="mono" style="font-size:15px;font-weight:800;color:var(--accent-text);margin-top:2px;">${fmtNum(w.tokens)}</div>
                                  </div>
                                </div>
                              </div>
                            `
                        )
                        .join("")
          }
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Asset Valuation &amp; Latest Restock Rates</h3>
            <div style="font-size:12px;color:var(--text-muted);">Live inventory value calculated from your latest restock batch</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Minecoins <span class="mono" style="color:var(--text-muted);">(${fmtNum(av.minecoinsCount)} &times; Rp ${esc(fmtRate(wr.minecoinRateIdr))})</span></span>
              <strong class="mono">${fmtRp(av.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>Gift Tokens <span class="mono" style="color:var(--text-muted);">(${fmtNum(av.tokensCount)} &times; Rp ${esc(fmtRate(wr.tokenRateIdr))})</span></span>
              <strong class="mono" style="color:var(--accent-text);">${fmtRp(av.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>BRL Active <span class="mono" style="color:var(--text-muted);">(R$ ${esc(fmtRate(av.brlCount))} &times; Rp ${esc(fmtRate(wr.brlRateIdr))})</span></span>
              <strong class="mono" style="color:var(--success);">${fmtRp(av.brlIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;color:var(--text-muted);">
              <span>TRY Rate (Archived History)</span>
              <strong class="mono">${wr.tryRateIdr !== null && wr.tryRateIdr !== undefined ? `Rp ${esc(fmtRate(wr.tryRateIdr))}` : "Archived"}</strong>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);">
            <span style="font-weight:700;">Total Live Asset Value</span>
            <strong class="mono" style="font-size:16px;color:var(--warning);">${fmtRp(av.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `;
}

function renderMatrixAndCalculatorsSection(state, summary) {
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
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
          <h3 style="margin:0;font-size:15px;font-weight:800;">Monthly Performance Matrix</h3>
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

        <div style="display:flex;flex-direction:column;gap:14px;">
          <div class="surface" style="padding:16px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:14.5px;font-weight:800;">Price Calculator</h3>
              <span id="calc-rate-badge" class="badge badge-accent mono">${fmtRp(calc.unitSellPrice)} / tok (-${calc.cleanDiscount}%)</span>
            </div>
            <div class="grid-2" style="gap:8px;margin-bottom:10px;">
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Hive Base (Rp / 160 MC)</span>
                <input id="calc-base-price" type="number" min="1000" step="500" value="${calc.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
                <span>Store Discount (%)</span>
                <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${calc.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
              </label>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Decrease token quantity">-</button>
              <input id="calc-token-qty" type="number" min="1" max="500" value="${calc.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
              <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Increase token quantity">+</button>
            </div>
            <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
              ${renderPriceBreakdownRows(calc)}
            </div>
          </div>

          <div class="surface" style="padding:16px;">
            <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Prive Calculator (70% / 30%)</h3>
            ${renderCustomSelect({
                id: "prive-month",
                options: monthOpts,
                value: priveSplit.month,
                action: "set-prive-month",
            })}
            <div id="prive-calc-results" class="grid-2" style="margin-top:10px;gap:8px;">
              ${renderPriveResultsHtml(priveSplit)}
            </div>
          </div>
        </div>
      </div>
    `;
}

/**
 * Renders the Zwush Vault Home dashboard with live Bank Balance, Net Worth, channels, performance chart, wallets, and calculators.
 */
export function renderHomeView(ctx) {
    const { state } = ctx;
    const summary = getEffectiveFinanceSummary(state);
    const actionCount = countOrdersNeedingAction(state.orders || []);
    const channels = summary?.channels || { QRIS: 0, DANA: 0, GOPAY: 0, BANK: 0 };

    const channelCards = [
        { name: "BANK", tag: "m-Banking", amount: channels.BANK || 0, color: "var(--text-primary)" },
        { name: "QRIS", tag: "GoPay Merchant", amount: channels.QRIS || 0, color: "var(--success)" },
        { name: "Capital Injected", tag: "Equity", amount: summary?.capitalInjected || 0, color: "var(--text-primary)" },
        { name: "Total Prive", tag: "Drawn", amount: summary?.totalWithdrawn || 0, color: "var(--warning)" },
    ];
    const needsOpeningSync = Boolean(summary) && Math.round(Number(summary.bankBalance) || 0) === 0;

    return `
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!summary ? `<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>` : ""}
        ${
            actionCount > 0
                ? `<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${ICONS.bell}
                       <span>${actionCount} order(s) need attention (Failed, Refund Req, or Pending)</span>
                     </div>
                     <button type="button" data-nav="orders" class="btn btn-sm btn-primary btn-pill">Open Orders</button>
                   </div>`
                : ""
        }

        <!-- HERO VAULT CARD -->
        <div class="surface hero-vault-glow" style="padding:20px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:16px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;">
            <div style="display:flex;flex-wrap:wrap;gap:22px;align-items:flex-end;">
              <div>
                <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Bank / Cash Balance</div>
                <div class="mono" style="font-size:30px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${fmtRp(summary?.bankBalance || 0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Business Net Worth</div>
                <div class="mono" style="font-size:21px;font-weight:900;color:var(--success);margin-top:2px;">${fmtRp(summary?.netWorth || 0)}</div>
              </div>
              <div>
                <div style="font-size:12px;font-weight:700;color:var(--text-muted);">Asset Value</div>
                <div class="mono" style="font-size:18px;font-weight:800;color:var(--warning);margin-top:2px;">${fmtRp(summary?.assetValuation?.totalIdr || 0)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
              ${buildSparklineSvg(summary?.chartBuckets)}
              <span class="mono" style="font-size:12px;color:var(--text-muted);">
                Cashback &amp; Interest: <strong style="color:var(--success);">+${fmtRp(summary?.cashbackInterest || 0)}</strong>
              </span>
            </div>
          </div>

          <!-- Bank Channel & Capital Breakdown Strip (QRIS + m-Banking only) -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
            ${channelCards
                .map(
                    (c) => `
                      <div class="recessed" style="padding:10px 12px;">
                        <div style="font-size:11.5px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
                          <span>${esc(c.name)}</span>
                          <span>${esc(c.tag)}</span>
                        </div>
                        <div class="mono" style="font-size:14px;font-weight:800;color:${c.color};margin-top:3px;">${fmtRp(c.amount)}</div>
                      </div>
                    `
                )
                .join("")}
          </div>

          ${
              needsOpeningSync
                  ? `<div class="recessed" style="padding:10px 12px;border-color:var(--accent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
                       <span style="color:var(--text-secondary);">
                         <strong>Bank balance is Rp 0</strong> because your real m-Banking &amp; GoPay Merchant opening balances aren't synced in the ledger yet. Set them once to auto-track future sales &amp; restocks.
                       </span>
                       <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sync Real Balances</button>
                     </div>`
                  : ""
          }

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;border-top:1px solid var(--border);">
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">+ Coin Sale</button>
              <button type="button" data-open-quicklog="FX_DEPOSIT" class="btn btn-sm btn-secondary btn-pill">+ Deposit BRL</button>
              <button type="button" data-open-quicklog="TOKEN_CONVERT" class="btn btn-sm btn-secondary btn-pill">+ Buy Tokens</button>
              <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary btn-pill">+ OP / Prive</button>
              <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-secondary btn-pill" style="border-color:var(--accent);color:var(--accent-text);">+ Reconcile Bank</button>
              <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay &rarr; Bank</button>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
                ${ICONS.refresh}<span>${state.financeLoading ? "Syncing..." : "Refresh"}</span>
              </button>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Full Finance &rarr;</button>
            </div>
          </div>
        </div>

        ${renderSalesPerformanceCard(ctx)}
        ${renderWalletsAndValuationSection(state, summary)}
        ${renderMatrixAndCalculatorsSection(state, summary)}
      </div>
    `;
}

/**
 * Binds interactive events for the Home Vault view after render and returns a cleanup callback.
 */
export function bindHomeView(rootEl, ctx) {
    const viewRoot = rootEl.querySelector("#home-view-root");
    if (!viewRoot) return () => {};

    bindSalesPerformanceCard(viewRoot, ctx);

    const cleanupSelects = wireCustomSelects(viewRoot, (action, val) => {
        if (action === "set-prive-month") {
            ctx.state.priveMonth = val;
            const split = computePriveSplit(getEffectiveFinanceSummary(ctx.state)?.monthlyMatrix || [], val);
            const resultsEl = viewRoot.querySelector("#prive-calc-results");
            if (resultsEl) {
                resultsEl.innerHTML = renderPriveResultsHtml(split);
            }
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

    viewRoot.querySelector("#btn-refresh-home")?.addEventListener("click", async () => {
        ctx.state.financeLoading = true;
        try {
            await loadFinanceSummary(ctx);
            showToast("Vault summary synced", "success");
        } catch (err) {
            showToast(err?.message || "Failed syncing vault summary", "error");
        } finally {
            ctx.state.financeLoading = false;
            ctx.render();
        }
    });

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

    const basePriceInput = viewRoot.querySelector("#calc-base-price");
    basePriceInput?.addEventListener("input", (e) => {
        const raw = Number(e.target.value);
        if (!Number.isFinite(raw) || raw < 1000) return;
        updatePriceCalcDom(ctx.state.calcTokenQty, raw, ctx.state.calcDiscountPercent);
    });

    const discountInput = viewRoot.querySelector("#calc-discount-pct");
    discountInput?.addEventListener("input", (e) => {
        const raw = Number(e.target.value);
        if (!Number.isFinite(raw) || raw < 0 || raw > 90) return;
        updatePriceCalcDom(ctx.state.calcTokenQty, ctx.state.calcBaseTokenPrice, raw);
    });

    return () => {
        cleanupSelects();
    };
}
