import { esc, fmtDateTime, fmtNum, fmtRp, ICONS, showToast, statusBadge } from "../components.js";
import {
    bindSalesPerformanceCard,
    getEffectiveFinanceSummary,
    loadFinanceSummary,
    renderSalesPerformanceCard,
} from "./finance.js";
import { countOrdersNeedingAction } from "./orders.js";
import {
    bindVaultSharedControls,
    computePriceBreakdown,
    renderBankBalanceHeroCard,
} from "./vaultSections.js";

export { computePriceBreakdown };

function renderOperationalPulseStrip(state, actionCount) {
    const online = state.presence?.totalOnline || 0;
    const checkoutCount = (state.presence?.byStage?.checkout || 0) + (state.presence?.byStage?.qris || 0);
    const totalTokens = state.accountsSummary?.totalTokens ?? 0;
    const costumeTokens = state.accountsSummary?.totalCostumeTokens ?? 0;
    const activeEvent = String(state.storefrontTheme?.event || "default");
    const themeLabels = {
        default: "Normal Charcoal",
        natal: "Natal (Salju)",
        summer: "Summer",
        halloween: "Halloween",
    };
    const themeLabel = themeLabels[activeEvent] || activeEvent;
    const discountPct = Number(state.globalDiscount) || 0;

    return `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <button type="button" data-nav="live" class="surface" style="padding:13px 14px;text-align:left;">
          <div style="font-size:11px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">PENGUNJUNG LIVE</div>
          <div class="mono" style="font-size:22px;font-weight:900;margin-top:3px;color:${online > 0 ? "var(--success)" : "var(--text-primary)"};">${fmtNum(online)} online</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${fmtNum(checkoutCount)} di checkout / QRIS</div>
        </button>

        <button type="button" data-nav="orders" class="surface" style="padding:13px 14px;text-align:left;${actionCount > 0 ? "border-color:var(--warning);" : ""}">
          <div style="font-size:11px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">BUTUH TINDAKAN</div>
          <div class="mono" style="font-size:22px;font-weight:900;margin-top:3px;color:${actionCount > 0 ? "var(--warning)" : "var(--success)"};">${fmtNum(actionCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${actionCount > 0 ? "Gagal / Refund / Antre" : "Semua pesanan aman"}</div>
        </button>

        <button type="button" data-nav="store" data-nav-sub="catalog" class="surface" style="padding:13px 14px;text-align:left;">
          <div style="font-size:11px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">STOK TOKEN GIFT</div>
          <div class="mono" style="font-size:22px;font-weight:900;margin-top:3px;color:var(--accent-text);">${fmtNum(totalTokens)} tok</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${costumeTokens > 0 ? `${fmtNum(costumeTokens)} costume tok` : "Pool akun aktif"}</div>
        </button>

        <button type="button" data-nav="store" data-nav-sub="promos" class="surface" style="padding:13px 14px;text-align:left;">
          <div style="font-size:11px;font-weight:800;color:var(--text-muted);letter-spacing:0.04em;">STATUS TOKO</div>
          <div style="font-size:15px;font-weight:900;margin-top:6px;color:${state.maintenance?.active ? "var(--danger)" : "var(--text-primary)"};" class="truncate">${state.maintenance?.active ? "Maintenance" : esc(themeLabel)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Diskon ${fmtNum(discountPct)}%${state.hiveEventSale?.enabled ? " &middot; Event Sale" : ""}</div>
        </button>
      </div>
    `;
}

function renderRecentOrdersPreview(state) {
    const orders = (state.orders || []).slice(0, 5);
    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Pesanan Terbaru</h3>
            <div style="font-size:12px;color:var(--text-muted);">5 pesanan terakhir di toko &middot; ketuk untuk buka di tab Pesanan</div>
          </div>
          <button type="button" data-nav="orders" class="btn btn-sm btn-ghost">Semua Pesanan &rarr;</button>
        </div>
        ${
            orders.length === 0
                ? `<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">Belum ada pesanan masuk.</div>`
                : `<div style="display:grid;gap:8px;">
                    ${orders
                        .map(
                            (o) => `
                              <button
                                type="button"
                                data-open-home-order="${esc(o.id)}"
                                class="recessed"
                                style="width:100%;padding:11px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;flex-wrap:wrap;"
                              >
                                <div style="min-width:0;">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${esc(o.itemName || "-")}</span>
                                    ${statusBadge(o.status)}
                                  </div>
                                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                    ${esc(o.gamertag || "-")} &middot; ${esc(o.id)} &middot; ${esc(fmtDateTime(o.createdAt))}
                                  </div>
                                </div>
                                <div class="mono" style="font-size:13.5px;font-weight:900;color:var(--text-primary);flex-shrink:0;">
                                  ${fmtRp(o.totalNominal || 0)}
                                </div>
                              </button>
                            `
                        )
                        .join("")}
                  </div>`
        }
      </div>
    `;
}

/**
 * Renders the clean daily command Home view (Beranda) in Indonesian matching zwush.store.
 * Detailed wallets, ledger, and calculators live neatly inside Finance (Keuangan).
 */
export function renderHomeView(ctx) {
    const { state } = ctx;
    const summary = getEffectiveFinanceSummary(state);
    const actionCount = countOrdersNeedingAction(state.orders || []);

    return `
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:16px;">
        ${!summary ? `<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>` : ""}
        ${
            actionCount > 0
                ? `<div class="surface" style="padding:12px 14px;background:var(--warning-soft);border-color:var(--border-strong);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                     <div style="display:flex;align-items:center;gap:8px;color:var(--warning);font-size:12.5px;font-weight:700;">
                       ${ICONS.bell}
                       <span>${actionCount} pesanan butuh tindakan (Gagal, Minta Refund, atau Menunggu)</span>
                     </div>
                     <button type="button" data-nav="orders" class="btn btn-sm btn-primary btn-pill">Buka Pesanan</button>
                   </div>`
                : ""
        }

        ${renderBankBalanceHeroCard(state, summary, { showFullFinanceBtn: true, refreshBtnId: "btn-refresh-home" })}
        ${renderOperationalPulseStrip(state, actionCount)}
        ${renderSalesPerformanceCard(ctx)}
        ${renderRecentOrdersPreview(state)}
      </div>
    `;
}

/**
 * Binds interactive events for the Home view after render and returns a cleanup callback.
 */
export function bindHomeView(rootEl, ctx) {
    const viewRoot = rootEl.querySelector("#home-view-root");
    if (!viewRoot) return () => {};

    bindSalesPerformanceCard(viewRoot, ctx);
    const cleanupShared = bindVaultSharedControls(viewRoot, ctx, getEffectiveFinanceSummary);

    viewRoot.querySelector("#btn-refresh-home")?.addEventListener("click", async () => {
        ctx.state.financeLoading = true;
        try {
            await loadFinanceSummary(ctx);
            showToast("Ringkasan kas diperbarui", "success");
        } catch (err) {
            showToast(err?.message || "Gagal memperbarui ringkasan", "error");
        } finally {
            ctx.state.financeLoading = false;
            ctx.render();
        }
    });

    viewRoot.querySelectorAll("[data-open-home-order]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-open-home-order");
            if (id) {
                ctx.state.selectedOrderId = id;
                ctx.state.activeTab = "orders";
                ctx.render();
            }
        });
    });

    return () => {
        cleanupShared();
    };
}
