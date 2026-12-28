import { apiGet } from "../api.js";
import { esc, fmtNum, ICONS, showToast } from "../components.js";

function formatDurationShort(ms) {
    const sec = Math.max(0, Math.floor(Number(ms || 0) / 1000));
    if (sec < 60) return `${sec}s`;
    const mins = Math.floor(sec / 60);
    const remSec = sec % 60;
    if (mins < 60) return remSec > 0 ? `${mins}m ${remSec}s` : `${mins}m`;
    const hrs = Math.floor(mins / 60);
    return `${hrs}h ${mins % 60}m`;
}

function formatAgoShort(tsMs, nowMs) {
    const sec = Math.max(0, Math.floor((nowMs - Number(tsMs || nowMs)) / 1000));
    if (sec <= 2) return "just now";
    if (sec < 60) return `${sec}s ago`;
    return `${Math.floor(sec / 60)}m ago`;
}

function describeVisitorActivity(v) {
    const action = String(v.action || "").toLowerCase();
    const section = String(v.section || "").toLowerCase();
    const stage = String(v.stage || "browsing").toLowerCase();

    if (stage === "qris" || action === "paying_qris") {
        return {
            badge: "Paying QRIS",
            badgeCls: "badge-success",
            accent: "var(--success)",
            headline: v.itemName ? `Waiting QRIS payment: ${v.itemName}` : "Waiting for QRIS payment",
        };
    }
    if (stage === "checkout" || action === "opening_checkout") {
        return {
            badge: "In Checkout",
            badgeCls: "badge-warning",
            accent: "var(--warning)",
            headline: v.itemName ? `Checkout form: ${v.itemName}` : "Filling checkout form",
        };
    }
    if (stage === "done" || action === "order_completed") {
        return {
            badge: "Order Done",
            badgeCls: "badge-success",
            accent: "var(--success)",
            headline: v.itemName ? `Order completed: ${v.itemName}` : "Viewing completed receipt",
        };
    }
    if (stage === "history" || action === "viewing_history") {
        return {
            badge: "History",
            badgeCls: "badge-accent",
            accent: "var(--accent)",
            headline: "Checking order history",
        };
    }
    if (action === "searching" && v.detail) {
        return {
            badge: "Searching",
            badgeCls: "badge-accent",
            accent: "var(--accent)",
            headline: `Searching catalog: "${v.detail}"`,
        };
    }
    if (action === "filtering_category" && v.detail) {
        return {
            badge: "Catalog",
            badgeCls: "badge-accent",
            accent: "var(--accent)",
            headline: `Browsing category: ${v.detail}`,
        };
    }
    if (section === "catalog" || action === "viewing_catalog") {
        return {
            badge: "Catalog",
            badgeCls: "badge-accent",
            accent: "var(--accent)",
            headline: v.storeMode === "minecoins" ? "Browsing Minecoins catalog" : "Browsing Hive catalog",
        };
    }
    if (section === "compare" || action === "viewing_compare") {
        return {
            badge: "Compare",
            badgeCls: "badge-neutral",
            accent: "var(--text-secondary)",
            headline: "Comparing store prices",
        };
    }
    if (section === "promo" || action === "viewing_promo") {
        return {
            badge: "Promo",
            badgeCls: "badge-accent",
            accent: "var(--accent)",
            headline: "Viewing promo banner",
        };
    }
    if (section === "steps" || action === "viewing_steps") {
        return {
            badge: "Guide",
            badgeCls: "badge-neutral",
            accent: "var(--text-secondary)",
            headline: "Reading how to order",
        };
    }
    return {
        badge: "Hero",
        badgeCls: "badge-neutral",
        accent: "var(--text-secondary)",
        headline: v.storeMode === "minecoins" ? "Viewing Minecoins landing" : "Viewing storefront hero",
    };
}

export async function loadPresenceData(ctx) {
    const { state } = ctx;
    state.presenceLoading = true;
    try {
        const res = await apiGet("/api/admin/presence");
        if (res && res.success) {
            state.presence = {
                totalOnline: Number(res.totalOnline) || 0,
                byStage: res.byStage || { browsing: 0, checkout: 0, qris: 0, done: 0, history: 0 },
                byDevice: res.byDevice || { mobile: 0, desktop: 0 },
                byStoreMode: res.byStoreMode || { hive: 0, minecoins: 0 },
                visitors: Array.isArray(res.visitors) ? res.visitors : [],
                ttlSeconds: Number(res.ttlSeconds) || 45,
                serverTime: res.serverTime || new Date().toISOString(),
            };
            state.presenceError = null;
        }
    } catch (err) {
        state.presenceError = err?.message || "Failed loading live presence";
    } finally {
        state.presenceLoading = false;
    }
}

export function renderLiveView(ctx) {
    const { state } = ctx;
    const p = state.presence || {
        totalOnline: 0,
        byStage: { browsing: 0, checkout: 0, qris: 0, done: 0, history: 0 },
        byDevice: { mobile: 0, desktop: 0 },
        byStoreMode: { hive: 0, minecoins: 0 },
        visitors: [],
        ttlSeconds: 45,
        serverTime: null,
    };

    const filter = state.liveFilter || "ALL";
    const refreshMs = state.liveRefreshMs ?? 5000;
    const nowMs = p.serverTime ? new Date(p.serverTime).getTime() || Date.now() : Date.now();

    const filteredVisitors = p.visitors.filter((v) => {
        if (filter === "CHECKOUT") return v.stage === "checkout" || v.stage === "qris" || v.stage === "done";
        if (filter === "BROWSING") return v.stage === "browsing" || v.stage === "history";
        if (filter === "MOBILE") return v.device === "mobile";
        if (filter === "DESKTOP") return v.device === "desktop";
        return true;
    });

    const filterPills = [
        { key: "ALL", label: `All (${p.totalOnline})` },
        {
            key: "CHECKOUT",
            label: `Checkout / QRIS (${(p.byStage?.checkout || 0) + (p.byStage?.qris || 0) + (p.byStage?.done || 0)})`,
        },
        { key: "BROWSING", label: `Browsing (${(p.byStage?.browsing || 0) + (p.byStage?.history || 0)})` },
        { key: "MOBILE", label: `Mobile (${p.byDevice?.mobile || 0})` },
        { key: "DESKTOP", label: `Desktop (${p.byDevice?.desktop || 0})` },
    ];

    const refreshPills = [
        { ms: 5000, label: "5s" },
        { ms: 10000, label: "10s" },
        { ms: 0, label: "Paused" },
    ];

    const listHtml =
        filteredVisitors.length === 0
            ? `
              <div class="surface" style="padding:36px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">
                  ${p.totalOnline === 0 ? "No active visitors right now" : "No visitors match this filter"}
                </div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:420px;margin:0 auto;line-height:1.5;">
                  ${
                      p.totalOnline === 0
                          ? "Visitors appear here automatically within seconds of opening zwush.store and disappear as soon as they close the tab."
                          : "Switch back to All to see everyone currently active on zwush.store."
                  }
                </div>
              </div>
            `
            : `
              <div style="display:grid;gap:10px;">
                ${filteredVisitors
                    .map((v) => {
                        const info = describeVisitorActivity(v);
                        const shortId = String(v.sessionId || "").slice(-6).toUpperCase();
                        const titleLabel = v.gamertag ? v.gamertag : `Visitor #${shortId}`;
                        const onSite = formatDurationShort(nowMs - (v.firstSeenAt || nowMs));
                        const ago = formatAgoShort(v.lastSeenAt, nowMs);
                        const deviceLabel = v.device === "desktop" ? "Desktop" : "Mobile";
                        const modeLabel = v.storeMode === "minecoins" ? "Minecoins" : "The Hive";
                        const regionLabel = `${v.region || "ID"} • ${v.currency || "IDR"}`;
                        const countryBadge =
                            v.country && v.country !== v.region
                                ? `<span class="badge badge-neutral mono">${esc(v.country)}</span>`
                                : "";

                        return `
                          <div class="surface" style="padding:14px 16px;border-left:3px solid ${info.accent};display:flex;flex-direction:column;gap:8px;">
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;">
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                  <span style="font-size:14px;font-weight:800;color:var(--text-primary);">${esc(titleLabel)}</span>
                                  <span class="badge ${info.badgeCls}">${esc(info.badge)}</span>
                                  ${v.orderId ? `<span class="badge badge-neutral mono">#${esc(v.orderId)}</span>` : ""}
                                </div>
                                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;line-height:1.4;">
                                  ${esc(info.headline)}
                                </div>
                              </div>
                              <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-muted);flex-shrink:0;">
                                <div style="color:var(--text-secondary);font-weight:700;">${esc(ago)}</div>
                                <div>On site ${esc(onSite)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                              <span class="badge badge-neutral">${esc(modeLabel)}</span>
                              <span class="badge badge-neutral mono">${esc(regionLabel)}</span>
                              ${countryBadge}
                              <span class="badge badge-neutral">${esc(deviceLabel)}</span>
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">SID ${esc(shortId)}</span>
                            </div>
                          </div>
                        `;
                    })
                    .join("")}
              </div>
            `;

    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="surface" style="padding:16px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="width:9px;height:9px;border-radius:999px;background:${p.totalOnline > 0 ? "var(--success)" : "var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
              <h1 style="margin:0;font-size:17px;font-weight:900;letter-spacing:-0.01em;">Live Storefront Visitors</h1>
            </div>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">
              Real-time 15s heartbeats + instant action updates from zwush.store (auto-expires after ${p.ttlSeconds}s)
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <div style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
              ${refreshPills
                  .map(
                      (rp) => `
                        <button
                          type="button"
                          data-live-refresh="${rp.ms}"
                          class="btn btn-sm btn-pill ${refreshMs === rp.ms ? "btn-primary" : "btn-ghost"}"
                          style="height:28px;padding:0 10px;font-size:11.5px;"
                        >${rp.label}</button>
                      `
                  )
                  .join("")}
            </div>
            <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary" ${state.presenceLoading ? "disabled" : ""}>
              ${ICONS.refresh}<span>${state.presenceLoading ? "Syncing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        ${
            state.presenceError
                ? `<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${esc(state.presenceError)}</div>`
                : ""
        }

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
          <div class="surface" style="padding:14px;">
            <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
            <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${p.totalOnline > 0 ? "var(--success)" : "var(--text-primary)"};">${fmtNum(p.totalOnline)}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${fmtNum(p.byDevice?.mobile || 0)} mobile &middot; ${fmtNum(p.byDevice?.desktop || 0)} desktop</div>
          </div>
          <div class="surface" style="padding:14px;">
            <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">BROWSING</div>
            <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${fmtNum((p.byStage?.browsing || 0) + (p.byStage?.history || 0))}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${fmtNum(p.byStoreMode?.hive || 0)} Hive &middot; ${fmtNum(p.byStoreMode?.minecoins || 0)} Minecoins</div>
          </div>
          <div class="surface" style="padding:14px;">
            <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">IN CHECKOUT</div>
            <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(p.byStage?.checkout || 0) > 0 ? "var(--warning)" : "var(--text-primary)"};">${fmtNum(p.byStage?.checkout || 0)}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Form opened</div>
          </div>
          <div class="surface" style="padding:14px;">
            <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">PAYING QRIS</div>
            <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${(p.byStage?.qris || 0) > 0 ? "var(--success)" : "var(--text-primary)"};">${fmtNum(p.byStage?.qris || 0)}</div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${fmtNum(p.byStage?.done || 0)} just completed</div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${filterPills
              .map(
                  (fp) => `
                    <button
                      type="button"
                      data-live-filter="${fp.key}"
                      class="btn btn-sm btn-pill ${filter === fp.key ? "btn-primary" : "btn-secondary"}"
                    >${esc(fp.label)}</button>
                  `
              )
              .join("")}
        </div>

        ${listHtml}
      </div>
    `;
}

export function bindLiveView(root, ctx) {
    const { state, render } = ctx;

    const onClick = async (e) => {
        const filterBtn = e.target.closest("[data-live-filter]");
        if (filterBtn) {
            state.liveFilter = filterBtn.getAttribute("data-live-filter") || "ALL";
            render();
            return;
        }

        const refreshOpt = e.target.closest("[data-live-refresh]");
        if (refreshOpt) {
            state.liveRefreshMs = Number(refreshOpt.getAttribute("data-live-refresh")) || 0;
            render();
            return;
        }

        if (e.target.closest("#btn-live-refresh-now")) {
            await loadPresenceData(ctx);
            render();
            if (state.presenceError) {
                showToast(state.presenceError, "error");
            }
        }
    };

    root.addEventListener("click", onClick);

    let timer = null;
    const ms = state.liveRefreshMs ?? 5000;
    if (ms > 0) {
        timer = setInterval(async () => {
            if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
            if (!state.authenticated || state.activeTab !== "live") return;
            await loadPresenceData(ctx);
            if (state.authenticated && state.activeTab === "live") {
                render();
            }
        }, ms);
    }

    return () => {
        root.removeEventListener("click", onClick);
        if (timer) clearInterval(timer);
    };
}
