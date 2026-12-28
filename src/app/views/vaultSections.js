import {
    esc,
    fmtNum,
    fmtRp,
    ICONS,
    renderCustomSelect,
    statusBadge,
    wireCustomSelects,
} from "../components.js";
import { computeGlobalInventory, CURRENT_BRAZIL_RATES, DEFAULT_TOKEN_PRICING } from "../eraCost.js";
import { openBalanceSyncModal, openQuickLogModal } from "./ledger.js";

const DEFAULT_RATE_FALLBACK = CURRENT_BRAZIL_RATES;

export function fmtRate(val) {
    return Number(val || 0).toLocaleString("id-ID", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });
}

export function buildSparklineSvg(buckets = []) {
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
    const cleanBasePrice = Math.max(
        1000,
        Math.round(Number(baseTokenPriceIdr) || DEFAULT_TOKEN_PRICING.baseTokenPriceIdr)
    );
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

export function renderPriceBreakdownRows(calc) {
    return `
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Harga Normal Hive (${fmtRp(calc.cleanBasePrice)} / 160 MC)</span><span style="color:var(--text-muted);text-decoration:line-through;">${fmtRp(calc.baseTotal)}</span></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Harga Jual (-${calc.cleanDiscount}%)</span><strong>${fmtRp(calc.finalPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Harga Spesial (-10% ekstra)</span><strong style="color:var(--accent-text);">${fmtRp(calc.specialPrice)}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span style="color:var(--text-muted);font-family:var(--font-sans);">Modal Token (Rp ${esc(fmtRate(calc.effectiveRate))}/tok)</span><span>${fmtRp(calc.capitalCost)}</span></div>
      <div style="display:flex;justify-content:space-between;padding-top:7px;border-top:1px solid var(--border);"><span style="font-family:var(--font-sans);font-weight:700;">Estimasi Laba Bersih</span><strong style="color:${calc.estProfit >= 0 ? "var(--success)" : "var(--danger)"};">${fmtRp(calc.estProfit)} (${calc.estMargin}%)</strong></div>
    `;
}

export function computePriveSplit(monthlyMatrix, selectedMonth) {
    const row =
        (monthlyMatrix || []).find((m) => m.month === selectedMonth) ||
        (monthlyMatrix || [])[0] || { month: "Belum Ada Data", netProfit: 0 };
    const net = Number(row.netProfit) || 0;
    const prive70 = net > 0 ? Math.round(net * 0.7) : 0;
    const retained30 = net - prive70;
    return { month: row.month, net, prive70, retained30 };
}

export function renderPriveResultsHtml(split) {
    return `
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">70% Boleh Ditarik (Prive)</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--success);margin-top:2px;">${fmtRp(split.prive70)}</div>
      </div>
      <div class="recessed" style="padding:10px 12px;">
        <div style="font-size:12px;color:var(--text-muted);">30% Kas Ditahan</div>
        <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${fmtRp(split.retained30)}</div>
      </div>
    `;
}

export function renderBankBalanceHeroCard(state, summary, opts = {}) {
    const channels = summary?.channels || { QRIS: 0, BANK: 0 };
    const channelCards = [
        { name: "BANK", tag: "m-Banking", amount: channels.BANK || 0, color: "var(--text-primary)" },
        { name: "QRIS", tag: "GoPay Merchant", amount: channels.QRIS || 0, color: "var(--success)" },
        { name: "Modal Disetor", tag: "Ekuitas", amount: summary?.capitalInjected || 0, color: "var(--text-primary)" },
        { name: "Total Prive", tag: "Ditarik", amount: summary?.totalWithdrawn || 0, color: "var(--warning)" },
    ];
    const needsOpeningSync = Boolean(summary) && Math.round(Number(summary.bankBalance) || 0) === 0;
    const showFullFinanceBtn = Boolean(opts.showFullFinanceBtn);
    const refreshBtnId = opts.refreshBtnId || "";

    return `
      <div class="surface hero-vault-glow" style="padding:18px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;gap:20px;align-items:flex-end;">
            <div>
              <div style="font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Saldo Bank / Kas</div>
              <div class="mono" style="font-size:29px;font-weight:900;margin-top:2px;letter-spacing:-0.02em;">${fmtRp(summary?.bankBalance || 0)}</div>
            </div>
            <div>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Kekayaan Bersih</div>
              <div class="mono" style="font-size:20px;font-weight:900;color:var(--success);margin-top:2px;">${fmtRp(summary?.netWorth || 0)}</div>
            </div>
            <div>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Nilai Aset Stok</div>
              <div class="mono" style="font-size:17px;font-weight:800;color:var(--warning);margin-top:2px;">${fmtRp(summary?.assetValuation?.totalIdr || 0)}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
            ${buildSparklineSvg(summary?.chartBuckets)}
            <span class="mono" style="font-size:11.5px;color:var(--text-muted);">
              Cashback &amp; Bunga: <strong style="color:var(--success);">+${fmtRp(summary?.cashbackInterest || 0)}</strong>
            </span>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
          ${channelCards
              .map(
                  (c) => `
                    <div class="recessed" style="padding:10px 12px;">
                      <div style="font-size:11px;color:var(--text-muted);display:flex;justify-content:space-between;gap:6px;">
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
                       <strong>Saldo bank masih Rp 0</strong> karena saldo awal m-Banking &amp; GoPay Merchant belum disinkronkan. Atur sekali agar penjualan &amp; restok otomatis tercatat.
                     </span>
                     <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-primary btn-pill">Sinkronkan Saldo</button>
                   </div>`
                : ""
        }

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;border-top:1px solid var(--border);">
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">+ Jual Koin</button>
            <button type="button" data-open-quicklog="FX_DEPOSIT" class="btn btn-sm btn-secondary btn-pill">+ Deposit BRL</button>
            <button type="button" data-open-quicklog="TOKEN_CONVERT" class="btn btn-sm btn-secondary btn-pill">+ Beli Token</button>
            <button type="button" data-open-quicklog="OP_COST" class="btn btn-sm btn-secondary btn-pill">+ OP / Prive</button>
            <button type="button" data-open-balance-sync="sync" class="btn btn-sm btn-secondary btn-pill" style="border-color:var(--accent);color:var(--accent-text);">+ Rekonsiliasi Bank</button>
            <button type="button" data-open-balance-sync="transfer" class="btn btn-sm btn-secondary btn-pill">Settle GoPay &rarr; Bank</button>
          </div>
          ${
              refreshBtnId || showFullFinanceBtn
                  ? `<div style="display:flex;gap:8px;align-items:center;">
                       ${
                           refreshBtnId
                               ? `<button type="button" id="${esc(refreshBtnId)}" class="btn btn-sm btn-secondary btn-pill">
                                    ${ICONS.refresh}<span>${state.financeLoading ? "Menyinkronkan..." : "Muat Ulang"}</span>
                                  </button>`
                               : ""
                       }
                       ${
                           showFullFinanceBtn
                               ? `<button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill">Buka Keuangan &rarr;</button>`
                               : ""
                       }
                     </div>`
                  : ""
          }
        </div>
      </div>
    `;
}

export function renderWalletsAndValuationSection(state, summary) {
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
        tokensCount: 0,
        tokensIdr: 0,
        brlCount: 0,
        brlIdr: 0,
        totalIdr: 0,
    };
    const globalInv = computeGlobalInventory(wallets);

    return `
      <div class="grid-2">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;">Dompet Akun Gift</h3>
              <div style="font-size:12px;color:var(--text-muted);">Akun aktif disinkronkan dari pool Zwush Core</div>
            </div>
            <button type="button" data-nav="store" data-nav-sub="catalog" class="btn btn-sm btn-ghost">Kelola &rarr;</button>
          </div>

          <div class="recessed" style="padding:10px 12px;border-color:var(--accent-border);">
            <div style="font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;color:var(--accent-text);margin-bottom:6px;">
              Total Stok Gabungan Global (${fmtNum(globalInv.activeAccountCount)} akun)
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:8px;">
              <div>
                <div style="font-size:11px;color:var(--text-muted);">Gift Token</div>
                <div class="mono" style="font-size:14px;font-weight:900;color:var(--accent-text);">${fmtNum(globalInv.totalTokens)} tok</div>
              </div>
              <div>
                <div style="font-size:11px;color:var(--text-muted);">Costume</div>
                <div class="mono" style="font-size:14px;font-weight:900;">${fmtNum(globalInv.totalCostumeTokens)} tok</div>
              </div>
              <div>
                <div style="font-size:11px;color:var(--text-muted);">Minecoins</div>
                <div class="mono" style="font-size:14px;font-weight:900;">${fmtNum(globalInv.totalMinecoins)} MC</div>
              </div>
              <div>
                <div style="font-size:11px;color:var(--text-muted);">BRL</div>
                <div class="mono" style="font-size:14px;font-weight:900;color:var(--success);">R$ ${esc(fmtRate(globalInv.totalBrl))}</div>
              </div>
            </div>
          </div>

          ${
              wallets.length === 0
                  ? `<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:13px;">Belum ada akun gift aktif.</div>`
                  : wallets
                        .map(
                            (w) => `
                              <div class="recessed" style="padding:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                    <span style="font-weight:800;font-size:13.5px;">${esc(w.gamertag)}</span>
                                    ${statusBadge(w.status)}
                                  </div>
                                  <div class="mono" style="font-size:12px;color:var(--text-muted);margin-top:4px;">
                                    BRL: R$ ${esc(fmtRate(w.brl))} &middot; MC: ${fmtNum(w.minecoins)}
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-subtle);margin-top:2px;">
                                    ${w.costumeTokens > 0 ? `${fmtNum(w.costumeTokens)} costume &middot; ` : ""}TRY Hist: ${fmtNum(w.tryHist)}
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:12px;">
                                  <div style="text-align:right;">
                                    <div class="mono" style="font-size:18px;font-weight:900;color:var(--accent-text);">${fmtNum(w.tokens)}</div>
                                    <div style="font-size:11.5px;color:var(--text-muted);">Gift Token</div>
                                  </div>
                                </div>
                              </div>
                            `
                        )
                        .join("")
          }
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Valuasi Aset Live</h3>
            <div style="font-size:12px;color:var(--text-muted);">Nilai stok dihitung berdasarkan kurs restok terbaru</div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;gap:10px;align-items:center;">
              <span style="font-size:12.5px;">Minecoins <span class="mono" style="color:var(--text-muted);">(${fmtNum(av.minecoinsCount)} &times; Rp ${esc(fmtRate(wr.minecoinRateIdr))})</span></span>
              <strong class="mono">${fmtRp(av.minecoinsIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;gap:10px;align-items:center;">
              <span style="font-size:12.5px;">Gift Token <span class="mono" style="color:var(--text-muted);">(${fmtNum(av.tokensCount)} &times; Rp ${esc(fmtRate(wr.tokenRateIdr))})</span></span>
              <strong class="mono">${fmtRp(av.tokensIdr)}</strong>
            </div>
            <div class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;gap:10px;align-items:center;">
              <span style="font-size:12.5px;">Saldo BRL <span class="mono" style="color:var(--text-muted);">(R$ ${esc(fmtRate(av.brlCount))} &times; Rp ${esc(fmtRate(wr.brlRateIdr))})</span></span>
              <strong class="mono">${fmtRp(av.brlIdr)}</strong>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border);margin-top:auto;">
            <span style="font-weight:700;">Total Nilai Aset Live</span>
            <strong class="mono" style="font-size:17px;color:var(--warning);">${fmtRp(av.totalIdr)}</strong>
          </div>
        </div>
      </div>
    `;
}

export function renderMonthlyMatrixCard(summary) {
    const matrix = summary?.monthlyMatrix || [];
    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Matriks Performa Bulanan</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Bulan</th>
                <th class="num-right">Omzet</th>
                <th class="num-right">Biaya OP</th>
                <th class="num-right">Laba Bersih</th>
                <th class="num-right">Margin</th>
              </tr>
            </thead>
            <tbody class="mono">
              ${
                  matrix.length === 0
                      ? `<tr><td colspan="5" style="padding:20px;text-align:center;color:var(--text-muted);font-family:var(--font-sans);">Belum ada riwayat penjualan bulanan.</td></tr>`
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

export function renderCalculatorsSection(state, summary) {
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
            ? matrix.map((m) => ({ value: m.month, label: `${m.month} · Laba ${fmtRp(m.netProfit)}` }))
            : [{ value: "", label: "Belum ada data bulanan" }];

    return `
      <div class="grid-2">
        <div class="surface" style="padding:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
            <h3 style="margin:0;font-size:14.5px;font-weight:800;">Kalkulator Harga Token</h3>
            <span id="calc-rate-badge" class="badge badge-accent mono">${fmtRp(calc.unitSellPrice)} / tok (-${calc.cleanDiscount}%)</span>
          </div>
          <div class="grid-2" style="gap:8px;margin-bottom:10px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Harga Normal Hive (Rp / 160 MC)</span>
              <input id="calc-base-price" type="number" min="1000" step="500" value="${calc.cleanBasePrice}" class="field-input mono" style="font-weight:800;" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;color:var(--text-muted);">
              <span>Diskon Toko (%)</span>
              <input id="calc-discount-pct" type="number" min="0" max="90" step="1" value="${calc.cleanDiscount}" class="field-input mono" style="font-weight:800;" />
            </label>
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
            <button type="button" data-qty-step="-1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Kurangi jumlah token">-</button>
            <input id="calc-token-qty" type="number" min="1" max="500" value="${calc.cleanQty}" class="field-input mono" style="text-align:center;font-weight:900;font-size:15px;" />
            <button type="button" data-qty-step="1" class="btn btn-secondary" style="width:42px;padding:0;" aria-label="Tambah jumlah token">+</button>
          </div>
          <div id="price-calc-results" class="mono" style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;">
            ${renderPriceBreakdownRows(calc)}
          </div>
        </div>

        <div class="surface" style="padding:16px;">
          <h3 style="margin:0 0 10px;font-size:14.5px;font-weight:800;">Kalkulator Prive (70% / 30%)</h3>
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
    `;
}

export function bindVaultSharedControls(viewRoot, ctx, getSummaryFn) {
    const cleanupSelects = wireCustomSelects(viewRoot, (action, val) => {
        if (action === "set-prive-month") {
            ctx.state.priveMonth = val;
            const split = computePriveSplit(getSummaryFn(ctx.state)?.monthlyMatrix || [], val);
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

    const updatePriceCalcDom = (nextQty, nextBasePrice, nextDiscount) => {
        const tokenRateIdr = getSummaryFn(ctx.state)?.weightedRates?.tokenRateIdr || DEFAULT_RATE_FALLBACK.tokenRateIdr;
        const calc = computePriceBreakdown(
            nextQty ?? ctx.state.calcTokenQty,
            tokenRateIdr,
            nextBasePrice ?? ctx.state.calcBaseTokenPrice,
            nextDiscount ?? ctx.state.calcDiscountPercent
        );
        ctx.state.calcTokenQty = calc.cleanQty;
        ctx.state.calcBaseTokenPrice = calc.cleanBasePrice;
        ctx.state.calcDiscountPercent = calc.cleanDiscount;

        const qtyInput = viewRoot.querySelector("#calc-token-qty");
        if (qtyInput && Number(qtyInput.value) !== calc.cleanQty) {
            qtyInput.value = String(calc.cleanQty);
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

    return cleanupSelects;
}
