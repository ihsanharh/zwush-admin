import { esc, fmtNum, statusBadge } from "../components.js";

/**
 * Renders the Home summary stub (full financial hero & charts arrive in Task 10).
 */
export function renderHomeView(ctx) {
    const { state } = ctx;
    const activeAccounts = state.accounts.filter((a) => a.status === "ACTIVE");
    const totalTokens = activeAccounts.reduce((sum, a) => sum + (Number(a.tokenBalance) || 0), 0);
    const totalCostume = state.accounts.reduce(
        (sum, a) =>
            a.status === "ACTIVE" || (a.status === "DRAINED" && (Number(a.costumeTokens) || 0) > 0)
                ? sum + (Number(a.costumeTokens) || 0)
                : sum,
        0
    );
    const actionCount = state.orders.filter((o) =>
        ["FAILED", "INSUFFICIENT_TOKENS", "PENDING_PAYMENT", "REFUND_REQUESTED"].includes(o.status) ||
        (Boolean(o.refundRequestedAt) && o.status !== "REFUNDED" && o.status !== "SUCCESS")
    ).length;

    return `
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface hero-vault-glow" style="padding:20px;border-color:var(--border-strong);display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Zwush Vault Operations</div>
              <h2 style="margin:4px 0 0;font-size:22px;font-weight:900;">Live Store Overview</h2>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" data-nav="orders" class="btn btn-primary btn-pill">Orders (${actionCount} Action)</button>
              <button type="button" data-nav="store" class="btn btn-secondary btn-pill">Store &amp; Settings</button>
            </div>
          </div>

          <div class="grid-3">
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:12px;color:var(--text-muted);">Active Gift Token Pool</div>
              <div class="mono" style="font-size:22px;font-weight:900;color:var(--accent-text);margin-top:3px;">${fmtNum(totalTokens)} tok</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${activeAccounts.length} active account(s) &middot; ${fmtNum(totalCostume)} costume</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:12px;color:var(--text-muted);">Orders Needing Action</div>
              <div class="mono" style="font-size:22px;font-weight:900;color:${actionCount > 0 ? "var(--warning)" : "var(--success)"};margin-top:3px;">${actionCount}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Out of ${state.orders.length} recent orders</div>
            </div>
            <div class="recessed" style="padding:12px 14px;">
              <div style="font-size:12px;color:var(--text-muted);">Store Maintenance</div>
              <div style="margin-top:6px;">
                ${state.maintenance?.active ? `<span class="badge badge-danger">ACTIVE</span>` : `<span class="badge badge-success">ONLINE</span>`}
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">${esc(state.maintenance?.reason || "Storefront checkout accepting orders")}</div>
            </div>
          </div>
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <h3 style="margin:0;font-size:15px;font-weight:800;">Gift Account Wallets</h3>
            <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Manage Accounts</button>
          </div>
          ${
              state.accounts.length === 0
                  ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No GiftAccounts found yet. Add an account in Store &amp; Settings.</div>`
                  : `<div class="grid-2">
                      ${state.accounts
                          .filter((a) => a.status !== "RETIRED" && a.status !== "BANNED")
                          .map(
                              (a) => `
                                <div class="recessed" style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div>
                                    <div style="display:flex;align-items:center;gap:8px;">
                                      <strong class="mono">${esc(a.gamertag)}</strong>
                                      ${statusBadge(a.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">${fmtNum(a.costumeTokens)} costume tokens</div>
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);">${fmtNum(a.tokenBalance)} tok</strong>
                                </div>
                              `
                          )
                          .join("")}
                     </div>`
          }
        </div>
      </div>
    `;
}
