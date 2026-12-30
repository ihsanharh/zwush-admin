import { apiGet } from "../api.js";
import {
    closeModal,
    esc,
    fmtDateTime,
    fmtNum,
    fmtRp,
    ICONS,
    openModal,
    paginateItems,
    renderPaginationBar,
    showToast,
    statusBadge,
} from "../components.js";

const STATS_RANGES = [
    { key: "1h", label: "1H", fullLabel: "1 Hour", trendTitle: "Last 60 Minutes (10m steps)" },
    { key: "24h", label: "24H", fullLabel: "24 Hours", trendTitle: "Last 24 Hours (WIB)" },
    { key: "7d", label: "7D", fullLabel: "7 Days", trendTitle: "Last 7 Days (WIB)" },
    { key: "30d", label: "1M", fullLabel: "1 Month", trendTitle: "Last 30 Days (WIB)" },
    { key: "1y", label: "1Y", fullLabel: "1 Year", trendTitle: "Last 12 Months (WIB)" },
    { key: "all", label: "All", fullLabel: "All Time", trendTitle: "All Time (12-Month Trend)" },
];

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
    const mins = Math.floor(sec / 60);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
}

function formatShortDateWib(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "-";
    try {
        return d.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "2-digit",
            timeZone: "Asia/Jakarta",
        });
    } catch {
        return iso.slice(0, 10);
    }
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
                totalTabs: Number(res.totalTabs) || Number(res.totalOnline) || 0,
                byStage: res.byStage || { browsing: 0, checkout: 0, qris: 0, done: 0, history: 0 },
                byDevice: res.byDevice || { mobile: 0, desktop: 0 },
                byStoreMode: res.byStoreMode || { hive: 0, minecoins: 0 },
                visitors: Array.isArray(res.visitors) ? res.visitors : [],
                ttlSeconds: Number(res.ttlSeconds) || 120,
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

export async function loadVisitorStats(ctx, rangeOverride) {
    const { state } = ctx;
    const range = rangeOverride || state.visitorStatsRange || "24h";
    state.visitorStatsRange = range;
    state.visitorStatsLoading = true;
    try {
        const res = await apiGet(`/api/admin/presence/stats?range=${encodeURIComponent(range)}`);
        if (res && res.success) {
            state.visitorStats = {
                range: res.range || range,
                uniqueVisitors: Number(res.uniqueVisitors) || 0,
                newVisitors: Number(res.newVisitors) || 0,
                returningVisitors: Number(res.returningVisitors) || 0,
                frequentVisitors: Number(res.frequentVisitors) || 0,
                returnRatePercent: Number(res.returnRatePercent) || 0,
                todayWibUnique: Number(res.todayWibUnique) || 0,
                byDevice: res.byDevice || { mobile: 0, desktop: 0 },
                topRegions: Array.isArray(res.topRegions) ? res.topRegions : [],
                windows: res.windows || { "1h": 0, "24h": 0, "7d": 0, "30d": 0, "1y": 0, all: 0 },
                trend: Array.isArray(res.trend) ? res.trend : [],
                frequentList: Array.isArray(res.frequentList) ? res.frequentList : [],
                serverTime: res.serverTime || new Date().toISOString(),
            };
            state.visitorStatsError = null;
        }
    } catch (err) {
        state.visitorStatsError = err?.message || "Failed loading visitor analytics";
    } finally {
        state.visitorStatsLoading = false;
    }
}

export async function loadVisitorProfiles(ctx) {
    const { state } = ctx;
    const filter = state.visitorProfileFilter || "all";
    const search = state.visitorProfileSearch || "";
    state.visitorProfilesLoading = true;
    try {
        const qs = new URLSearchParams({ filter, limit: "500" });
        if (search.trim()) qs.set("search", search.trim());
        const res = await apiGet(`/api/admin/presence/profiles?${qs.toString()}`);
        if (res && res.success) {
            state.visitorProfiles = {
                knownCount: Number(res.knownCount) || 0,
                guestBuyerCount: Number(res.guestBuyerCount) || 0,
                guest24hCount: Number(res.guest24hCount) || 0,
                profiles: Array.isArray(res.profiles) ? res.profiles : [],
                serverTime: res.serverTime || new Date().toISOString(),
            };
            state.visitorProfilesError = null;
        }
    } catch (err) {
        state.visitorProfilesError = err?.message || "Failed loading Last Seen profiles";
    } finally {
        state.visitorProfilesLoading = false;
    }
}

function describeProfileType(prof) {
    const t = prof?.profileType || (prof?.isPermanent ? "saved" : "guest_24h");
    if (t === "inferred") {
        return {
            label: "Inferred",
            longLabel: "Inferred from Order",
            cls: "badge-accent",
            border: "var(--accent)",
        };
    }
    if (t === "order_history") {
        return {
            label: "Order History",
            longLabel: "From Order History",
            cls: "badge-info",
            border: "var(--info)",
        };
    }
    if (t === "guest_buyer") {
        return {
            label: "Guest Buyer",
            longLabel: "Permanent Guest Buyer",
            cls: "badge-purple",
            border: "var(--purple)",
        };
    }
    if (t === "saved" || prof?.isPermanent) {
        return {
            label: "Permanent",
            longLabel: "Permanent Gamertag",
            cls: "badge-success",
            border: "var(--success)",
        };
    }
    return {
        label: "24h Guest",
        longLabel: "24h Web Guest",
        cls: "badge-neutral",
        border: "var(--border-strong)",
    };
}

function formatProfileDevice(device) {
    if (device === "desktop") return "Desktop";
    if (device === "mobile") return "Mobile";
    if (device === "whatsapp") return "WhatsApp";
    return "Orders";
}

function renderOrderRows(orders, badgeMode) {
    if (!orders || orders.length === 0) {
        return `<div style="font-size:12px;color:var(--text-muted);padding:10px 0;">None recorded yet.</div>`;
    }
    const mode = badgeMode === true ? "recipient" : badgeMode || "none";
    return `
      <div style="display:grid;gap:7px;">
        ${orders
            .map(
                (o) => `
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                    <div style="min-width:0;display:flex;flex-direction:column;gap:4px;">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        <span style="font-size:13px;font-weight:800;color:var(--text-primary);">${esc(o.itemName)}</span>
                        ${statusBadge(o.status)}
                        ${
                            mode === "recipient"
                                ? `<span class="badge badge-warning mono">To: ${esc(o.gamertag)}</span>`
                                : mode === "sender" && o.buyerGamertag
                                ? `<span class="badge badge-purple mono">By: ${esc(o.buyerGamertag)}</span>`
                                : ""
                        }
                      </div>
                      <div class="mono" style="font-size:11px;color:var(--text-muted);">
                        ${esc(o.id)} &middot; ${esc(fmtDateTime(o.createdAt))}
                      </div>
                    </div>
                    <div class="mono" style="font-size:13px;font-weight:800;color:var(--text-primary);flex-shrink:0;">
                      ${fmtRp(o.totalNominal)}
                    </div>
                  </div>
                `
            )
            .join("")}
      </div>
    `;
}

async function openProfileDetailModal(profileKey) {
    openModal(`
      <div style="padding:20px;text-align:center;color:var(--text-secondary);font-size:13px;">
        Loading visitor profile &amp; purchase history...
      </div>
    `);

    try {
        const res = await apiGet(`/api/admin/presence/profiles/${encodeURIComponent(profileKey)}`);
        if (!res || !res.success || !res.profile) {
            closeModal();
            showToast("Visitor profile not found", "error");
            return;
        }
        const prof = res.profile;
        const selfOrders = Array.isArray(res.selfOrders) ? res.selfOrders : [];
        const giftedOrders = Array.isArray(res.giftedOrders) ? res.giftedOrders : [];
        const receivedGiftOrders = Array.isArray(res.receivedGiftOrders) ? res.receivedGiftOrders : [];
        const receivedGiftCount = Number(prof.receivedGiftOrderCount) || receivedGiftOrders.length;
        const receivedGiftPaid = Number(prof.receivedGiftPaidCount) || 0;
        const receivedGiftValue = Number(prof.receivedGiftValueIdr) || 0;
        const nowMs = res.serverTime ? new Date(res.serverTime).getTime() || Date.now() : Date.now();
        const shortId = String(prof.visitorIds?.[0] || prof.profileKey || "").slice(-6).toUpperCase();
        const displayName = prof.gamertag ? prof.gamertag : `Guest #${shortId}`;
        const lastSeenRel = formatAgoShort(new Date(prof.lastSeenAt).getTime(), nowMs);
        const typeMeta = describeProfileType(prof);
        const isAnonProfile = !prof.gamertag;
        const browserCount = prof.visitorIds?.length || 0;

        openModal(
            `
              <div style="padding:18px;display:flex;flex-direction:column;gap:14px;max-height:82vh;overflow-y:auto;">
                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h2 style="margin:0;font-size:17px;font-weight:900;">${esc(displayName)}</h2>
                      <span class="badge ${typeMeta.cls}">
                        ${esc(typeMeta.longLabel)}
                      </span>
                    </div>
                    <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px;">
                      Last seen ${esc(lastSeenRel)} (${esc(fmtDateTime(prof.lastSeenAt))})
                    </div>
                  </div>
                  <button type="button" data-modal-close class="btn btn-sm btn-ghost" aria-label="Close">Close</button>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;">
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">WEB VISITS</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;">${prof.visitCount > 0 ? `${fmtNum(prof.visitCount)}x` : "Orders only"}</div>
                    <div style="font-size:11px;color:var(--text-secondary);">First: ${esc(formatShortDateWib(prof.firstSeenAt))}</div>
                  </div>
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">${isAnonProfile ? "ORDERS PLACED" : "BOUGHT FOR SELF"}</div>
                    <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--success);">${fmtNum(prof.selfPaidCount)}/${fmtNum(prof.selfOrderCount)}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${fmtRp(prof.selfSpendIdr)}</div>
                  </div>
                  ${
                      !isAnonProfile
                          ? `
                            <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                              <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT FOR OTHERS</div>
                              <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:${prof.giftOrderCount > 0 ? "var(--warning)" : "var(--text-primary)"};">${fmtNum(prof.giftPaidCount)}/${fmtNum(prof.giftOrderCount)}</div>
                              <div class="mono" style="font-size:11px;color:var(--text-secondary);">${fmtRp(prof.giftSpendIdr)}</div>
                            </div>
                          `
                          : ""
                  }
                  ${
                      !isAnonProfile && receivedGiftCount > 0
                          ? `
                            <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                              <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">BOUGHT BY OTHERS</div>
                              <div class="mono" style="font-size:18px;font-weight:900;margin-top:2px;color:var(--purple);">${fmtNum(receivedGiftPaid)}/${fmtNum(receivedGiftCount)}</div>
                              <div class="mono" style="font-size:11px;color:var(--text-secondary);">${fmtRp(receivedGiftValue)}</div>
                            </div>
                          `
                          : ""
                  }
                  <div style="padding:10px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);">
                    <div style="font-size:10.5px;color:var(--text-muted);font-weight:700;">SOURCE / REGION</div>
                    <div style="font-size:14px;font-weight:800;margin-top:4px;">${esc(formatProfileDevice(prof.device))} &middot; ${esc(prof.country || prof.region || "ID")}</div>
                    <div class="mono" style="font-size:11px;color:var(--text-secondary);">${browserCount > 0 ? `${fmtNum(browserCount)} browser${browserCount > 1 ? "s" : ""}` : "Historical order"}</div>
                  </div>
                </div>

                ${
                    isAnonProfile
                        ? `
                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--purple);">Guest Orders (${fmtNum(selfOrders.length)})</span>
                              ${
                                  prof.orderedTargets?.length
                                      ? `<span class="badge badge-purple mono">Targets: ${esc(prof.orderedTargets.join(", "))}</span>`
                                      : ""
                              }
                            </div>
                            ${renderOrderRows(selfOrders, "recipient")}
                          </div>
                        `
                        : `
                          ${
                              receivedGiftOrders.length > 0
                                  ? `
                                    <div>
                                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                                        <span style="font-size:13px;font-weight:800;color:var(--purple);">Bought by Others (${fmtNum(receivedGiftOrders.length)})</span>
                                        ${
                                            prof.giftedBySenders?.length
                                                ? `<span class="badge badge-purple mono">By: ${esc(prof.giftedBySenders.join(", "))}</span>`
                                                : ""
                                        }
                                      </div>
                                      ${renderOrderRows(receivedGiftOrders, "sender")}
                                    </div>
                                  `
                                  : ""
                          }

                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                              <span style="font-size:13px;font-weight:800;color:var(--warning);">Purchased for Others (${fmtNum(giftedOrders.length)})</span>
                              ${
                                  prof.giftedRecipients?.length
                                      ? `<span class="badge badge-warning mono">${esc(prof.giftedRecipients.join(", "))}</span>`
                                      : ""
                              }
                            </div>
                            ${renderOrderRows(giftedOrders, "recipient")}
                          </div>

                          <div>
                            <div style="font-size:13px;font-weight:800;color:var(--success);margin-bottom:8px;">
                              Purchased for Self (${fmtNum(selfOrders.length)})
                            </div>
                            ${renderOrderRows(selfOrders, "none")}
                          </div>
                        `
                }
              </div>
            `
        );
    } catch (err) {
        closeModal();
        showToast(err?.message || "Failed loading profile details", "error");
    }
}

function renderLiveNowPanel(state, p) {
    const filter = state.liveFilter || "ALL";
    const nowMs = p.serverTime ? new Date(p.serverTime).getTime() || Date.now() : Date.now();

    const filteredVisitors = p.visitors.filter((v) => {
        const activeDevices = Array.isArray(v.devices) && v.devices.length > 0 ? v.devices : [v.device];
        if (filter === "CHECKOUT") return v.stage === "checkout" || v.stage === "qris" || v.stage === "done";
        if (filter === "BROWSING") return v.stage === "browsing" || v.stage === "history";
        if (filter === "MOBILE") return activeDevices.includes("mobile");
        if (filter === "DESKTOP") return activeDevices.includes("desktop");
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

    const nowPaged = paginateItems(filteredVisitors, state.liveNowPage || 1, 10);
    state.liveNowPage = nowPaged.page;

    const listHtml =
        nowPaged.total === 0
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
              <div data-anim-panel="live-now-list" style="display:grid;gap:10px;">
                ${nowPaged.items
                    .map((v) => {
                        const info = describeVisitorActivity(v);
                        const shortId = String(v.visitorId || v.sessionId || "").slice(-6).toUpperCase();
                        const profileGt = String(v.savedGamertag || "").trim();
                        const targetGt = String(v.gamertag || "").trim();
                        const titleLabel = profileGt || targetGt || `Visitor #${shortId}`;
                        const isGiftingTarget = Boolean(
                            profileGt && targetGt && profileGt.toLowerCase() !== targetGt.toLowerCase()
                        );
                        const onSite = formatDurationShort(nowMs - (v.firstSeenAt || nowMs));
                        const ago = formatAgoShort(v.lastSeenAt, nowMs);
                        const activeDevices = Array.isArray(v.devices) && v.devices.length > 0 ? v.devices : [v.device];
                        const isMultiDevice = activeDevices.includes("mobile") && activeDevices.includes("desktop");
                        const deviceLabel = isMultiDevice
                            ? "Mobile + Desktop"
                            : activeDevices[0] === "desktop"
                            ? "Desktop"
                            : "Mobile";
                        const tabCount = Math.max(1, Number(v.tabCount) || 1);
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
                                  ${isGiftingTarget ? `<span class="badge badge-purple mono">For: ${esc(targetGt)}</span>` : ""}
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
                              <span class="badge ${isMultiDevice ? "badge-accent" : "badge-neutral"}">${esc(deviceLabel)}</span>
                              ${tabCount > 1 ? `<span class="badge badge-neutral mono">${fmtNum(tabCount)} tabs</span>` : ""}
                              <span class="mono" style="color:var(--text-muted);margin-left:auto;font-size:11px;">ID ${esc(shortId)}</span>
                            </div>
                          </div>
                        `;
                    })
                    .join("")}
                ${renderPaginationBar({
                    page: nowPaged.page,
                    totalPages: nowPaged.totalPages,
                    total: nowPaged.total,
                    pageSize: 10,
                    action: "live-now-page",
                    label: "active visitors",
                    hideIfSingle: true,
                })}
              </div>
            `;

    const totalTabs = Number(p.totalTabs) || Number(p.totalOnline) || 0;
    const tabsSuffix = totalTabs > (Number(p.totalOnline) || 0) ? ` · ${fmtNum(totalTabs)} tabs` : "";

    return `
      ${
          state.presenceError
              ? `<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${esc(state.presenceError)}</div>`
              : ""
      }

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">ONLINE NOW</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${p.totalOnline > 0 ? "var(--success)" : "var(--text-primary)"};">${fmtNum(p.totalOnline)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${fmtNum(p.byDevice?.mobile || 0)} mobile &middot; ${fmtNum(p.byDevice?.desktop || 0)} desktop${tabsSuffix}</div>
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
    `;
}

function renderTrafficStatsPanel(state) {
    const activeRange = state.visitorStatsRange || "24h";
    const rangeMeta = STATS_RANGES.find((r) => r.key === activeRange) || STATS_RANGES[1];
    const s = state.visitorStats;

    if (!s && state.visitorStatsLoading) {
        return `
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading visitor traffic analytics...
          </div>
        `;
    }

    const stats = s || {
        range: activeRange,
        uniqueVisitors: 0,
        newVisitors: 0,
        returningVisitors: 0,
        frequentVisitors: 0,
        returnRatePercent: 0,
        todayWibUnique: 0,
        byDevice: { mobile: 0, desktop: 0 },
        topRegions: [],
        windows: { "1h": 0, "24h": 0, "7d": 0, "30d": 0, "1y": 0, all: 0 },
        trend: [],
        frequentList: [],
        serverTime: new Date().toISOString(),
    };

    const nowMs = stats.serverTime ? new Date(stats.serverTime).getTime() || Date.now() : Date.now();
    const trend = Array.isArray(stats.trend) ? stats.trend : [];
    const maxTrend = Math.max(1, ...trend.map((pt) => Number(pt.uniqueVisitors) || 0));
    const labelStep = trend.length > 20 ? 5 : trend.length > 12 ? 3 : trend.length > 8 ? 2 : 1;

    const deviceTotal = (stats.byDevice?.mobile || 0) + (stats.byDevice?.desktop || 0);
    const mobilePct = deviceTotal > 0 ? Math.round(((stats.byDevice?.mobile || 0) / deviceTotal) * 100) : 0;
    const desktopPct = deviceTotal > 0 ? 100 - mobilePct : 0;
    const oneTimeCount = Math.max(0, stats.uniqueVisitors - stats.returningVisitors);

    const trendBarsHtml =
        trend.length === 0
            ? `<div style="font-size:12.5px;color:var(--text-muted);padding:20px 0;text-align:center;">No traffic recorded for this window yet.</div>`
            : `
              <div style="display:flex;align-items:flex-end;gap:${trend.length > 20 ? "3px" : "6px"};height:132px;padding-top:16px;">
                ${trend
                    .map((pt, idx) => {
                        const val = Number(pt.uniqueVisitors) || 0;
                        const pct = val > 0 ? Math.max(8, Math.round((val / maxTrend) * 100)) : 3;
                        const showLabel = idx === 0 || idx === trend.length - 1 || idx % labelStep === 0;
                        const barBg = val > 0 ? "var(--accent)" : "var(--border-subtle)";
                        return `
                          <div
                            title="${esc(pt.label)}: ${val} unique visitor${val === 1 ? "" : "s"}"
                            style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:5px;"
                          >
                            ${
                                val > 0 && trend.length <= 12
                                    ? `<span class="mono" style="font-size:10px;color:var(--text-secondary);font-weight:700;line-height:1;">${val}</span>`
                                    : ""
                            }
                            <div style="width:100%;max-width:28px;height:${pct}%;border-radius:4px 4px 2px 2px;background:${barBg};opacity:${val > 0 ? "0.92" : "0.45"};transition:height .2s ease;"></div>
                            <span class="mono" style="font-size:9.5px;color:var(--text-muted);white-space:nowrap;height:12px;line-height:12px;">${showLabel ? esc(pt.label) : ""}</span>
                          </div>
                        `;
                    })
                    .join("")}
              </div>
            `;

    const freqPaged = paginateItems(stats.frequentList || [], state.liveFrequentPage || 1, 10);
    state.liveFrequentPage = freqPaged.page;

    const frequentHtml =
        freqPaged.total === 0
            ? `
              <div style="padding:22px 12px;text-align:center;color:var(--text-secondary);font-size:12.5px;line-height:1.5;">
                No returning visitors recorded in this period yet. A visitor is marked <strong>Returning (2+)</strong> when the same browser comes back after 5+ minutes, and <strong>Frequent (3+)</strong> after 3 or more separate visits.
              </div>
            `
            : `
              <div data-anim-panel="live-freq-list" style="display:grid;gap:8px;">
                ${freqPaged.items
                    .map((v) => {
                        const shortVid = String(v.visitorId || "").slice(-6).toUpperCase();
                        const label = v.gamertag ? v.gamertag : `Guest #${shortVid}`;
                        const isFrequent = Number(v.visitCount) >= 3;
                        const lastSeen = formatAgoShort(new Date(v.lastSeenAt).getTime(), nowMs);
                        const firstSeen = formatShortDateWib(v.firstSeenAt);
                        const reg = v.country || v.region || "ID";
                        const dev = v.device === "desktop" ? "Desktop" : "Mobile";
                        const key = v.profileKey || v.visitorId;

                        return `
                          <button
                            type="button"
                            data-open-profile="${esc(key)}"
                            style="width:100%;text-align:left;cursor:pointer;padding:11px 12px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"
                          >
                            <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span style="font-size:13.5px;font-weight:800;color:var(--text-primary);">${esc(label)}</span>
                                <span class="badge ${isFrequent ? "badge-warning" : "badge-accent"} mono">${isFrequent ? "Frequent" : "Returning"} &middot; ${fmtNum(v.visitCount)}x</span>
                                ${v.qrisCount > 0 ? `<span class="badge badge-success mono">${fmtNum(v.qrisCount)} QRIS</span>` : ""}
                                ${v.checkoutCount > 0 ? `<span class="badge badge-neutral mono">${fmtNum(v.checkoutCount)} checkout</span>` : ""}
                              </div>
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                                <span class="badge badge-neutral mono">${esc(reg)}</span>
                                <span class="badge badge-neutral">${esc(dev)}</span>
                                <span class="mono">First seen ${esc(firstSeen)}</span>
                              </div>
                            </div>
                            <div class="mono" style="text-align:right;font-size:11.5px;color:var(--text-secondary);font-weight:700;flex-shrink:0;">
                              <div>${esc(lastSeen)}</div>
                              <div style="font-size:10.5px;color:var(--accent-text);font-weight:600;">View profile &rarr;</div>
                            </div>
                          </button>
                        `;
                    })
                    .join("")}
                ${renderPaginationBar({
                    page: freqPaged.page,
                    totalPages: freqPaged.totalPages,
                    total: freqPaged.total,
                    pageSize: 10,
                    action: "live-frequent-page",
                    label: "visitors",
                    hideIfSingle: true,
                })}
              </div>
            `;

    return `
      ${
          state.visitorStatsError
              ? `<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${esc(state.visitorStatsError)}</div>`
              : ""
      }

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:var(--bg-elevated);border:1px solid var(--border-subtle);flex-wrap:wrap;">
          ${STATS_RANGES.map(
              (r) => `
                <button
                  type="button"
                  data-stats-range="${r.key}"
                  class="btn btn-sm btn-pill ${activeRange === r.key ? "btn-primary" : "btn-ghost"}"
                  style="height:28px;padding:0 11px;font-size:11.5px;"
                >${r.label}</button>
              `
          ).join("")}
        </div>
        <span class="badge badge-neutral mono" style="font-size:11px;">Today (WIB): ${fmtNum(stats.todayWibUnique)} unique</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:8px;">
        ${STATS_RANGES.map((r) => {
            const val = Number(stats.windows?.[r.key]) || 0;
            const isActive = activeRange === r.key;
            return `
              <button
                type="button"
                data-stats-range="${r.key}"
                class="surface"
                style="padding:10px 12px;text-align:left;cursor:pointer;border-color:${isActive ? "var(--accent)" : "var(--border-subtle)"};background:${isActive ? "var(--accent-soft)" : "var(--bg-surface)"};"
              >
                <div style="font-size:10.5px;font-weight:800;color:${isActive ? "var(--accent-text)" : "var(--text-muted)"};letter-spacing:0.03em;">${r.fullLabel.toUpperCase()}</div>
                <div class="mono" style="font-size:20px;font-weight:900;margin-top:3px;color:var(--text-primary);">${fmtNum(val)}</div>
              </button>
            `;
        }).join("")}
      </div>

      <div data-anim-panel="live-stats-body" style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">UNIQUE (${esc(rangeMeta.label)})</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--accent-text);">${fmtNum(stats.uniqueVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Today WIB: ${fmtNum(stats.todayWibUnique)}</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">RETURNING (2+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${stats.returningVisitors > 0 ? "var(--success)" : "var(--text-primary)"};">${fmtNum(stats.returningVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${stats.returnRatePercent}% return rate</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">FREQUENT (3+)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${stats.frequentVisitors > 0 ? "var(--warning)" : "var(--text-primary)"};">${fmtNum(stats.frequentVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Regular visitors</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">${activeRange === "all" ? "ONE-TIME (1x)" : "NEW VISITORS"}</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${fmtNum(activeRange === "all" ? oneTimeCount : stats.newVisitors)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">${mobilePct}% mobile &middot; ${desktopPct}% desktop</div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <div style="font-size:13.5px;font-weight:800;">${esc(rangeMeta.trendTitle)}</div>
          <span class="badge badge-neutral mono">Peak: ${fmtNum(trend.length ? Math.max(...trend.map((t) => t.uniqueVisitors || 0)) : 0)}</span>
        </div>
        ${trendBarsHtml}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">TOP REGIONS (${esc(rangeMeta.label)})</div>
          ${
              stats.topRegions.length === 0
                  ? `<div style="font-size:12px;color:var(--text-muted);">No region data yet.</div>`
                  : `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      ${stats.topRegions
                          .map((r) => `<span class="badge badge-neutral mono">${esc(r.region)} &middot; ${fmtNum(r.count)}</span>`)
                          .join("")}
                    </div>`
          }
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--text-secondary);margin-bottom:10px;">DEVICE SPLIT (${esc(rangeMeta.label)})</div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
            <span>Mobile <strong class="mono">${fmtNum(stats.byDevice?.mobile || 0)}</strong> (${mobilePct}%)</span>
            <span>Desktop <strong class="mono">${fmtNum(stats.byDevice?.desktop || 0)}</strong> (${desktopPct}%)</span>
          </div>
          <div style="height:8px;border-radius:999px;background:var(--bg-elevated);overflow:hidden;display:flex;">
            <div style="width:${mobilePct}%;background:var(--accent);"></div>
            <div style="width:${desktopPct}%;background:var(--success);"></div>
          </div>
        </div>
      </div>

      <div class="surface" style="padding:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <div style="font-size:14px;font-weight:800;">Top Returning &amp; Frequent Visitors</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Tap any visitor to view Last Seen &amp; Self vs For-Others purchases (${esc(rangeMeta.fullLabel)})</div>
          </div>
          <span class="badge badge-neutral mono">${fmtNum(stats.frequentList.length)} shown</span>
        </div>
        ${frequentHtml}
      </div>
      </div>
    `;
}

function renderLastSeenPanel(state) {
    const data = state.visitorProfiles;
    const filter = state.visitorProfileFilter || "all";
    const search = state.visitorProfileSearch || "";

    if (!data && state.visitorProfilesLoading) {
        return `
          <div class="surface" style="padding:36px 20px;text-align:center;color:var(--text-secondary);font-size:13px;">
            Loading Last Seen profiles...
          </div>
        `;
    }

    const info = data || { knownCount: 0, guestBuyerCount: 0, guest24hCount: 0, profiles: [], serverTime: new Date().toISOString() };
    const guestBuyerCount = Number(info.guestBuyerCount) || 0;
    const totalGuests = guestBuyerCount + (Number(info.guest24hCount) || 0);
    const nowMs = info.serverTime ? new Date(info.serverTime).getTime() || Date.now() : Date.now();
    const filterPills = [
        { key: "all", label: `All (${fmtNum((Number(info.knownCount) || 0) + totalGuests)})` },
        { key: "known", label: `Gamertags (${fmtNum(info.knownCount)})` },
        {
            key: "guests",
            label:
                guestBuyerCount > 0
                    ? `Guests (${fmtNum(totalGuests)} · ${fmtNum(guestBuyerCount)} buyers)`
                    : `Web Guests (${fmtNum(totalGuests)})`,
        },
    ];

    const profPaged = paginateItems(info.profiles || [], state.visitorProfilePage || 1, 10);
    state.visitorProfilePage = profPaged.page;

    const listHtml =
        profPaged.total === 0
            ? `
              <div data-anim-panel="live-profiles-list" class="surface" style="padding:32px 20px;text-align:center;">
                <div style="font-size:14px;font-weight:800;margin-bottom:6px;">No visitor profiles found</div>
                <div style="font-size:12.5px;color:var(--text-secondary);max-width:440px;margin:0 auto;line-height:1.5;">
                  Saved gamertags, inferred single-target buyers, historical orders, and multi-target guest buyers are kept permanently. Un-ordered web guests are kept for 24 hours.
                </div>
              </div>
            `
            : `
              <div data-anim-panel="live-profiles-list" style="display:grid;gap:10px;">
                ${profPaged.items
                    .map((prof) => {
                        const shortId = String(prof.visitorIds?.[0] || prof.profileKey || "").slice(-6).toUpperCase();
                        const title = prof.gamertag ? prof.gamertag : `Guest #${shortId}`;
                        const lastSeenRel = formatAgoShort(new Date(prof.lastSeenAt).getTime(), nowMs);
                        const lastSeenExact = fmtDateTime(prof.lastSeenAt);
                        const firstSeen = formatShortDateWib(prof.firstSeenAt);
                        const reg = prof.country || prof.region || "ID";
                        const dev = formatProfileDevice(prof.device);
                        const typeMeta = describeProfileType(prof);
                        const isAnonProfile = !prof.gamertag;
                        const visitCls =
                            prof.visitCount >= 3 ? "badge-warning" : prof.visitCount >= 2 ? "badge-accent" : "badge-neutral";

                        const recipientsPreview =
                            prof.giftedRecipients && prof.giftedRecipients.length > 0
                                ? prof.giftedRecipients.slice(0, 3).join(", ") +
                                  (prof.giftedRecipients.length > 3 ? ` +${prof.giftedRecipients.length - 3}` : "")
                                : "";

                        const sendersPreview =
                            prof.giftedBySenders && prof.giftedBySenders.length > 0
                                ? prof.giftedBySenders.slice(0, 3).join(", ") +
                                  (prof.giftedBySenders.length > 3 ? ` +${prof.giftedBySenders.length - 3}` : "")
                                : "";

                        const targetsPreview =
                            prof.orderedTargets && prof.orderedTargets.length > 0
                                ? prof.orderedTargets.slice(0, 3).join(", ") +
                                  (prof.orderedTargets.length > 3 ? ` +${prof.orderedTargets.length - 3}` : "")
                                : "";

                        return `
                          <button
                            type="button"
                            data-open-profile="${esc(prof.profileKey)}"
                            class="surface"
                            style="width:100%;text-align:left;cursor:pointer;padding:14px 16px;border-left:3px solid ${typeMeta.border};display:flex;flex-direction:column;gap:8px;"
                          >
                            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                              <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  <span style="font-size:14.5px;font-weight:900;color:var(--text-primary);">${esc(title)}</span>
                                  <span class="badge ${typeMeta.cls}">
                                    ${esc(typeMeta.label)}
                                  </span>
                                  ${
                                      prof.visitCount > 0
                                          ? `<span class="badge ${visitCls} mono">${fmtNum(prof.visitCount)}x visits</span>`
                                          : `<span class="badge badge-neutral">From orders</span>`
                                  }
                                </div>

                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                  ${
                                      isAnonProfile
                                          ? `
                                            ${
                                                prof.totalOrderCount > 0
                                                    ? `<span class="badge badge-success mono">Orders: ${fmtNum(prof.selfPaidCount)}/${fmtNum(prof.selfOrderCount)} (${fmtRp(prof.selfSpendIdr)})</span>`
                                                    : ""
                                            }
                                            ${
                                                targetsPreview
                                                    ? `<span class="badge badge-purple mono">For: ${esc(targetsPreview)}</span>`
                                                    : ""
                                            }
                                          `
                                          : `
                                            ${
                                                prof.selfOrderCount > 0
                                                    ? `<span class="badge badge-success mono">Self: ${fmtNum(prof.selfPaidCount)}/${fmtNum(prof.selfOrderCount)} (${fmtRp(prof.selfSpendIdr)})</span>`
                                                    : ""
                                            }
                                            ${
                                                prof.giftOrderCount > 0
                                                    ? `<span class="badge badge-warning mono">For Others: ${fmtNum(prof.giftOrderCount)} &rarr; ${esc(recipientsPreview)}</span>`
                                                    : ""
                                            }
                                            ${
                                                prof.receivedGiftOrderCount > 0
                                                    ? `<span class="badge badge-purple mono">Bought by: ${esc(sendersPreview || "Buyer")} (${fmtNum(prof.receivedGiftOrderCount)})</span>`
                                                    : ""
                                            }
                                          `
                                  }
                                  ${
                                      prof.totalOrderCount === 0 && !(prof.receivedGiftOrderCount > 0)
                                          ? `<span style="font-size:11.5px;color:var(--text-muted);">No orders yet</span>`
                                          : ""
                                  }
                                </div>
                              </div>

                              <div class="mono" style="text-align:right;font-size:11.5px;flex-shrink:0;">
                                <div style="color:var(--text-primary);font-weight:800;">Last seen ${esc(lastSeenRel)}</div>
                                <div style="color:var(--text-muted);font-size:10.5px;margin-top:2px;">${esc(lastSeenExact)}</div>
                              </div>
                            </div>

                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--text-muted);">
                              <span class="badge badge-neutral mono">${esc(reg)}</span>
                              <span class="badge badge-neutral">${esc(dev)}</span>
                              <span class="mono">First seen ${esc(firstSeen)}</span>
                              <span style="margin-left:auto;color:var(--accent-text);font-weight:700;">Tap for purchase details &rarr;</span>
                            </div>
                          </button>
                        `;
                    })
                    .join("")}
                ${renderPaginationBar({
                    page: profPaged.page,
                    totalPages: profPaged.totalPages,
                    total: profPaged.total,
                    pageSize: 10,
                    action: "live-profiles-page",
                    label: "profiles",
                    hideIfSingle: true,
                })}
              </div>
            `;

    return `
      ${
          state.visitorProfilesError
              ? `<div class="surface" style="padding:12px 14px;border-color:var(--danger);color:var(--danger);font-size:12.5px;font-weight:700;">${esc(state.visitorProfilesError)}</div>`
              : ""
      }

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GAMERTAGS (PERMANENT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:var(--success);">${fmtNum(info.knownCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Saved, inferred &amp; all order history</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">GUEST BUYERS (KEPT)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;color:${guestBuyerCount > 0 ? "var(--purple)" : "var(--text-primary)"};">${fmtNum(guestBuyerCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Multi-target anonymous buyers</div>
        </div>
        <div class="surface" style="padding:14px;">
          <div style="font-size:11.5px;color:var(--text-muted);font-weight:700;">WEB GUESTS (24H)</div>
          <div class="mono" style="font-size:26px;font-weight:900;margin-top:4px;">${fmtNum(info.guest24hCount)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px;">Browse-only cleared after 24h</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          ${filterPills
              .map(
                  (fp) => `
                    <button
                      type="button"
                      data-profile-filter="${fp.key}"
                      class="btn btn-sm btn-pill ${filter === fp.key ? "btn-primary" : "btn-secondary"}"
                    >${esc(fp.label)}</button>
                  `
              )
              .join("")}
        </div>
        <input
          type="search"
          id="last-seen-search"
          class="field-input"
          value="${esc(search)}"
          placeholder="Search gamertag, target, or guest ID..."
          style="flex:1;min-width:210px;max-width:340px;"
        />
      </div>

      ${listHtml}
    `;
}

export function renderLiveView(ctx) {
    const { state } = ctx;
    const p = state.presence || {
        totalOnline: 0,
        byStage: { browsing: 0, checkout: 0, qris: 0, done: 0, history: 0 },
        byDevice: { mobile: 0, desktop: 0 },
        byStoreMode: { hive: 0, minecoins: 0 },
        visitors: [],
        ttlSeconds: 120,
        serverTime: null,
    };

    const subTab =
        state.liveSubTab === "stats" ? "stats" : state.liveSubTab === "profiles" ? "profiles" : "live";
    const refreshMs = state.liveRefreshMs ?? 5000;
    const refreshPills = [
        { ms: 5000, label: "5s" },
        { ms: 10000, label: "10s" },
        { ms: 0, label: "Paused" },
    ];
    const busy =
        subTab === "stats"
            ? state.visitorStatsLoading
            : subTab === "profiles"
            ? state.visitorProfilesLoading
            : state.presenceLoading;

    const subtitle =
        subTab === "stats"
            ? "First-party unique visitors, WIB daily totals, and returning repeat visitor analytics"
            : subTab === "profiles"
            ? "Permanent Last Seen for Gamertag players (Self vs For-Others purchases) & 24h recent web guests"
            : `Real-time 60s heartbeats + instant action updates from zwush.store (auto-expires after ${p.ttlSeconds}s)`;

    return `
      <div style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="${p.totalOnline > 0 ? "live-pulse-dot" : ""}" style="width:9px;height:9px;border-radius:999px;background:${p.totalOnline > 0 ? "var(--success)" : "var(--text-muted)"};display:inline-block;flex-shrink:0;"></span>
              <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Live Storefront &amp; Traffic</h1>
            </div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${esc(subtitle)}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${
                subTab === "live"
                    ? `
                      <div class="surface" style="display:inline-flex;align-items:center;gap:3px;padding:3px;border-radius:999px;">
                        ${refreshPills
                            .map(
                                (rp) => `
                                  <button
                                    type="button"
                                    data-live-refresh="${rp.ms}"
                                    class="btn btn-sm btn-pill ${refreshMs === rp.ms ? "btn-primary" : "btn-ghost"}"
                                    style="min-height:28px;padding:3px 10px;font-size:11.5px;"
                                  >${rp.label}</button>
                                `
                            )
                            .join("")}
                      </div>
                    `
                    : ""
            }
            <button type="button" id="btn-live-refresh-now" class="btn btn-sm btn-secondary btn-pill" ${busy ? "disabled" : ""}>
              ${ICONS.refresh}<span>${busy ? "Syncing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="live-subtabs" role="tablist" aria-label="Live traffic sections">
          <button
            type="button"
            role="tab"
            aria-selected="${subTab === "live" ? "true" : "false"}"
            data-live-subtab="live"
            class="subtab-pill ${subTab === "live" ? "is-active" : ""}"
          >Live Now (${fmtNum(p.totalOnline)})</button>
          <button
            type="button"
            role="tab"
            aria-selected="${subTab === "stats" ? "true" : "false"}"
            data-live-subtab="stats"
            class="subtab-pill ${subTab === "stats" ? "is-active" : ""}"
          >Traffic &amp; Returning</button>
          <button
            type="button"
            role="tab"
            aria-selected="${subTab === "profiles" ? "true" : "false"}"
            data-live-subtab="profiles"
            class="subtab-pill ${subTab === "profiles" ? "is-active" : ""}"
          >Last Seen</button>
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
        ${
            subTab === "stats"
                ? renderTrafficStatsPanel(state)
                : subTab === "profiles"
                ? renderLastSeenPanel(state)
                : renderLiveNowPanel(state, p)
        }
        </div>
      </div>
    `;
}

export function bindLiveView(root, ctx) {
    const { state, render } = ctx;
    let searchDebounce = null;

    const onClick = async (e) => {
        const pageBtn = e.target.closest("[data-page-action]");
        if (pageBtn && !pageBtn.disabled) {
            const act = pageBtn.getAttribute("data-page-action");
            const nextPage = Math.max(1, Number(pageBtn.getAttribute("data-page")) || 1);
            if (act === "live-now-page") {
                state.liveNowPage = nextPage;
                ctx.markPanelChange?.("live-now-list");
                render();
                return;
            }
            if (act === "live-frequent-page") {
                state.liveFrequentPage = nextPage;
                ctx.markPanelChange?.("live-freq-list");
                render();
                return;
            }
            if (act === "live-profiles-page") {
                state.visitorProfilePage = nextPage;
                ctx.markPanelChange?.("live-profiles-list");
                render();
                return;
            }
        }

        const openProfileBtn = e.target.closest("[data-open-profile]");
        if (openProfileBtn) {
            const key = openProfileBtn.getAttribute("data-open-profile");
            if (key) void openProfileDetailModal(key);
            return;
        }

        const subTabBtn = e.target.closest("[data-live-subtab]");
        if (subTabBtn) {
            const raw = subTabBtn.getAttribute("data-live-subtab");
            const next = raw === "stats" ? "stats" : raw === "profiles" ? "profiles" : "live";
            if (state.liveSubTab !== next) {
                state.liveSubTab = next;
                ctx.pushHistoryState?.();
                render();
                if (next === "stats") {
                    await loadVisitorStats(ctx);
                } else if (next === "profiles") {
                    await loadVisitorProfiles(ctx);
                } else {
                    await loadPresenceData(ctx);
                }
                if (state.authenticated && state.activeTab === "live") render();
            }
            return;
        }

        const rangeBtn = e.target.closest("[data-stats-range]");
        if (rangeBtn) {
            const nextRange = rangeBtn.getAttribute("data-stats-range") || "24h";
            if (state.visitorStatsRange !== nextRange || !state.visitorStats) {
                state.visitorStatsRange = nextRange;
                state.liveFrequentPage = 1;
                render();
                await loadVisitorStats(ctx, nextRange);
                if (state.authenticated && state.activeTab === "live") {
                    ctx.markPanelChange?.("live-stats-body");
                    render();
                }
            }
            return;
        }

        const profFilterBtn = e.target.closest("[data-profile-filter]");
        if (profFilterBtn) {
            const nextFilter = profFilterBtn.getAttribute("data-profile-filter") || "all";
            if (state.visitorProfileFilter !== nextFilter) {
                state.visitorProfileFilter = nextFilter;
                state.visitorProfilePage = 1;
                render();
                await loadVisitorProfiles(ctx);
                if (state.authenticated && state.activeTab === "live") {
                    ctx.markPanelChange?.("live-profiles-list");
                    render();
                }
            }
            return;
        }

        const filterBtn = e.target.closest("[data-live-filter]");
        if (filterBtn) {
            state.liveFilter = filterBtn.getAttribute("data-live-filter") || "ALL";
            state.liveNowPage = 1;
            ctx.markPanelChange?.("live-now-list");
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
            if (state.liveSubTab === "stats") {
                await Promise.all([loadVisitorStats(ctx), loadPresenceData(ctx)]);
                render();
                if (state.visitorStatsError) showToast(state.visitorStatsError, "error");
            } else if (state.liveSubTab === "profiles") {
                await Promise.all([loadVisitorProfiles(ctx), loadPresenceData(ctx)]);
                render();
                if (state.visitorProfilesError) showToast(state.visitorProfilesError, "error");
            } else {
                await loadPresenceData(ctx);
                render();
                if (state.presenceError) showToast(state.presenceError, "error");
            }
        }
    };

    const onInput = (e) => {
        if (e.target && e.target.id === "last-seen-search") {
            state.visitorProfileSearch = e.target.value || "";
            state.visitorProfilePage = 1;
            if (searchDebounce) clearTimeout(searchDebounce);
            searchDebounce = setTimeout(async () => {
                await loadVisitorProfiles(ctx);
                if (state.authenticated && state.activeTab === "live" && state.liveSubTab === "profiles") {
                    render();
                    const el = document.getElementById("last-seen-search");
                    if (el) {
                        el.focus();
                        el.setSelectionRange(el.value.length, el.value.length);
                    }
                }
            }, 320);
        }
    };

    root.addEventListener("click", onClick);
    root.addEventListener("input", onInput);

    let timer = null;
    const ms = state.liveRefreshMs ?? 5000;
    if (ms > 0 && state.liveSubTab === "live") {
        timer = setInterval(async () => {
            if (typeof document !== "undefined" && document.visibilityState !== "visible") return;
            if (!state.authenticated || state.activeTab !== "live" || state.liveSubTab !== "live") return;
            await loadPresenceData(ctx);
            if (state.authenticated && state.activeTab === "live" && state.liveSubTab === "live") {
                render();
            }
        }, ms);
    }

    return () => {
        root.removeEventListener("click", onClick);
        root.removeEventListener("input", onInput);
        if (searchDebounce) clearTimeout(searchDebounce);
        if (timer) clearInterval(timer);
    };
}

