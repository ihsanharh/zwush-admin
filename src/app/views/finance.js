/**
 * Renders the Finance view stub (full financial suite arrives in Task 10).
 */
export function renderFinanceView() {
    return `
      <div class="surface" style="padding:20px;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div>
            <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text);">Finance &amp; Analytics</div>
            <h2 style="margin:4px 0 0;font-size:19px;font-weight:900;">Revenue, Margins &amp; Ratios</h2>
          </div>
          <span class="badge badge-accent">Coming in Task 10</span>
        </div>
        <p style="margin:0;font-size:13px;color:var(--text-secondary);">
          Sales performance charts, BRL weighted valuation, monthly matrix, Prive calculator, and category breakdowns (HIVE &amp; COIN) will appear here once the finance ledger engine is wired.
        </p>
        <div style="display:flex;gap:8px;padding-top:4px;">
          <button type="button" data-nav="orders" class="btn btn-sm btn-primary">Go to Orders</button>
          <button type="button" data-nav="store" class="btn btn-sm btn-secondary">Store &amp; Settings</button>
        </div>
      </div>
    `;
}
