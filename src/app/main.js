import { apiGet, apiPost, setUnauthorizedHandler } from "./api.js";
import {
    brandMark,
    closeModal,
    esc,
    fmtNum,
    fmtRp,
    handleModalBackStep,
    ICONS,
    isModalOpen,
    setModalHistoryHandlers,
    showToast,
} from "./components.js";
import { getTheme, initTheme, toggleTheme } from "./theme.js";
import { bindHomeView, renderHomeView } from "./views/home.js";
import {
    bindFinanceView,
    getEffectiveFinanceSummary,
    loadFinanceSummary,
    loadFinanceTransactions,
    renderFinanceView,
} from "./views/finance.js";
import { loadLedgerData, openQuickLogModal } from "./views/ledger.js";
import { bindOrdersView, countOrdersNeedingAction, loadOrdersData, renderOrdersView } from "./views/orders.js";
import { bindStoreView, loadStoreData, renderStoreView } from "./views/store.js";
import {
    bindLiveView,
    loadPresenceData,
    loadVisitorProfiles,
    loadVisitorStats,
    renderLiveView,
} from "./views/live.js";

const POLL_INTERVAL_MS = 15_000;
const STALE_AFTER_MS = 10_000;

const state = {
    checkingAuth: true,
    authenticated: false,
    pinDigits: "",
    pinError: "",
    pinSubmitting: false,
    activeTab: "home",
    mobileMenuOpen: false,
    financeSubTab: "pnl",
    storeSubTab: "catalog",
    pushBanner: null,

    // Live Storefront Visitors & Traffic Analytics state
    presence: {
        totalOnline: 0,
        byStage: { browsing: 0, checkout: 0, qris: 0, done: 0, history: 0 },
        byDevice: { mobile: 0, desktop: 0 },
        byStoreMode: { hive: 0, minecoins: 0 },
        visitors: [],
        ttlSeconds: 120,
        serverTime: null,
    },
    presenceLoading: false,
    presenceError: null,
    liveSubTab: "live",
    liveFilter: "ALL",
    liveRefreshMs: 5000,
    visitorStats: null,
    visitorStatsRange: "24h",
    visitorStatsLoading: false,
    visitorStatsError: null,
    visitorProfiles: null,
    visitorProfileFilter: "all",
    visitorProfileSearch: "",
    visitorProfilesLoading: false,
    visitorProfilesError: null,

    // Shared operational state
    orders: [],
    ordersLoading: false,
    orderFilter: "ALL",
    orderSort: "NEEDS_FIRST",
    orderSearch: "",
    orderVisibleCount: 50,
    selectedOrderId: null,
    orderActionSilent: false,

    accounts: [],
    accountsSummary: { totalTokens: 0, totalCostumeTokens: 0, archivedCount: 0 },
    showArchivedAccounts: false,
    accountsRefreshing: false,

    maintenance: { active: false, reason: null },
    globalDiscount: 0,
    vouchers: [],
    banners: [],
    serverLogs: [],
    serverLogsMeta: null,
    serverLogsLevel: "all",
    serverLogsQuery: "",
    serverLogsLive: false,
    serverLogsLoading: false,
    serverLogsError: null,
    hiveEventSale: {
        enabled: false,
        eventName: "Hive Event Sale",
        discountPercent: 33,
        endsAt: null,
        itemNames: [],
        itemDisplayPrices: {},
        seasonalItems: [],
        updatedAt: null,
    },
    hiveEventSaleDirty: false,
    hiveSaleSearch: "",
    hiveSeasonalSearch: "",
    catalogItems: [],
    linkGen: {
        targetMode: "ITEM",
        itemName: "",
        itemSearch: "",
        bannerId: "",
        category: "",
        searchQuery: "",
        sort: "",
        voucherCode: "",
        openCheckout: false,
    },
    vapid: { publicKey: "", configured: false },
    pushSubscriptions: [],
    localPushEndpoint: null,
    pushBusy: false,

    // Finance & Ledger state
    financeRange: "all",
    financeSummary: null,
    financeLoading: false,
    brazilEraOnly: false,
    activeChartIdx: null,
    calcTokenQty: 5,
    calcBaseTokenPrice: 20000,
    calcDiscountPercent: 35,
    priveMonth: "",
    txCategoryFilter: "ALL",
    txMethodFilter: "ALL",
    txSearch: "",
    txPage: 1,
    txItems: [],
    txPagination: { page: 1, limit: 10, total: 0, totalPages: 1 },
    txLoading: false,
    opExpPage: 1,
    ledgerEntries: [],
    ledgerPagination: { page: 1, limit: 10, total: 0, totalPages: 1 },
    ledgerRates: null,
    ledgerAccountFilter: "ALL",
    ledgerTypeFilter: "ALL",
    ledgerMethodTab: "BRAZIL",
    ledgerShowTryHistory: false,
    ledgerSearch: "",
    ledgerPage: 1,
    ledgerLoading: false,
    orderPage: 1,
    liveNowPage: 1,
    liveFrequentPage: 1,
    visitorProfilePage: 1,
    hiveCatalogPage: 1,
    vouchersPage: 1,
    accountsPage: 1,
};

let activeViewCleanup = null;
let lastSyncAtMs = 0;
let syncInFlight = null;

function resolveRouteFromUrl(rawUrl) {
    try {
        const u = new URL(rawUrl, window.location.origin);
        const path = u.pathname.replace(/\/+$/, "") || "/";
        const orderId = u.searchParams.get("id");
        let tab = "home";
        let financeSubTab = null;
        if (path.startsWith("/orders")) tab = "orders";
        else if (path.startsWith("/live") || path.startsWith("/visitors")) tab = "live";
        else if (path.startsWith("/finance")) tab = "finance";
        else if (path.startsWith("/ledger") || path.startsWith("/inventory")) {
            tab = "finance";
            financeSubTab = "ledger";
        } else if (path.startsWith("/store") || path.startsWith("/settings")) tab = "store";
        return { tab, orderId, financeSubTab };
    } catch {
        return { tab: "home", orderId: null, financeSubTab: null };
    }
}

let ignoreNextPopstate = false;
let modalHistoryDepth = 0;

function tabToPath(tab) {
    return tab === "home" ? "/" : `/${tab}`;
}

function buildHistorySnapshot(overlay = null) {
    return {
        zwushVault: true,
        tab: state.activeTab || "home",
        financeSubTab: state.financeSubTab || "pnl",
        liveSubTab: state.liveSubTab || "live",
        storeSubTab: state.storeSubTab || "catalog",
        orderFilter: state.orderFilter || "ALL",
        selectedOrderId: state.selectedOrderId || null,
        overlay,
    };
}

function isSameNavSnapshot(a, b) {
    if (!a || !b || !a.zwushVault || !b.zwushVault) return false;
    return (
        a.tab === b.tab &&
        a.financeSubTab === b.financeSubTab &&
        a.liveSubTab === b.liveSubTab &&
        a.storeSubTab === b.storeSubTab &&
        a.orderFilter === b.orderFilter &&
        a.selectedOrderId === b.selectedOrderId &&
        a.overlay === b.overlay
    );
}

function pushHistoryState(overlay = null, { replace = false } = {}) {
    if (typeof window === "undefined" || !window.history?.pushState) return;
    const snap = buildHistorySnapshot(overlay);
    const targetPath = tabToPath(snap.tab);
    const cur = window.history.state;

    if (replace || (overlay === null && cur?.zwushVault && cur.overlay)) {
        if (overlay === null && cur?.overlay === "modal") {
            modalHistoryDepth = 0;
        }
        window.history.replaceState(snap, "", targetPath);
        return;
    }

    if (overlay === "modal" && cur?.zwushVault && cur.overlay === "menu") {
        modalHistoryDepth = 1;
        window.history.replaceState(snap, "", targetPath);
        return;
    }

    if (overlay === null && isSameNavSnapshot(cur, snap)) {
        return;
    }

    if (overlay === "modal") {
        modalHistoryDepth += 1;
    }
    window.history.pushState(snap, "", targetPath);
}

function popOverlayHistoryEntry(expectedOverlay) {
    if (typeof window === "undefined" || !window.history?.back) return;
    const cur = window.history.state;
    if (!cur?.zwushVault || cur.overlay !== expectedOverlay) {
        if (expectedOverlay === "modal") modalHistoryDepth = 0;
        return;
    }
    if (expectedOverlay === "modal") {
        const steps = Math.max(1, modalHistoryDepth);
        modalHistoryDepth = 0;
        ignoreNextPopstate = true;
        if (steps > 1 && typeof window.history.go === "function") {
            window.history.go(-steps);
        } else {
            window.history.back();
        }
        return;
    }
    ignoreNextPopstate = true;
    window.history.back();
}

async function refreshDashboardData({ quiet = false } = {}) {
    if (!state.authenticated) return;
    if (syncInFlight) return syncInFlight;

    syncInFlight = (async () => {
        try {
            const tasks = [loadOrdersData(ctx)];
            if (state.activeTab === "live" || state.activeTab === "home") {
                tasks.push(loadPresenceData(ctx));
                tasks.push(loadVisitorStats(ctx));
            }
            if (state.activeTab === "home" && !state.visitorProfiles) {
                tasks.push(loadVisitorProfiles(ctx));
            }
            if (state.activeTab === "live" && state.liveSubTab === "profiles") {
                tasks.push(loadVisitorProfiles(ctx));
            }
            if (state.activeTab === "store" || state.activeTab === "home" || state.accounts.length === 0) {
                tasks.push(loadStoreData(ctx));
            }
            if (state.activeTab === "home" || state.activeTab === "finance") {
                tasks.push(loadFinanceSummary(ctx));
            }
            if (state.activeTab === "finance") {
                tasks.push(loadFinanceTransactions(ctx));
                tasks.push(loadLedgerData(ctx));
            } else if (state.ledgerEntries.length === 0) {
                tasks.push(loadLedgerData(ctx));
            }
            await Promise.allSettled(tasks);
            lastSyncAtMs = Date.now();
            const activeEl = typeof document !== "undefined" ? document.activeElement : null;
            const isEditingInput =
                activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA");
            const modalOpen =
                typeof document !== "undefined" &&
                document.getElementById("modal-root")?.classList.contains("is-open");
            const isEditingEventDraft =
                state.activeTab === "store" &&
                (state.storeSubTab || "catalog") === "promos" &&
                Boolean(state.hiveEventSaleDirty);
            if (state.authenticated && !(quiet && (isEditingInput || modalOpen || isEditingEventDraft))) {
                render();
            }
        } catch (err) {
            if (!quiet) {
                showToast(err?.message || "Failed syncing data", "error");
            }
        } finally {
            syncInFlight = null;
        }
    })();

    return syncInFlight;
}

async function lockVault() {
    closeModal();
    try {
        await apiPost("/api/admin/auth/logout", {}, { skipAuthRedirect: true });
    } catch {
        // Ignore network errors when locking locally
    }
    state.authenticated = false;
    state.pinDigits = "";
    state.pinError = "";
    render();
    showToast("Vault locked", "info");
}

function renderPushBannerHtml() {
    if (!state.pushBanner) return "";
    return `
      <div style="max-width:560px;margin:10px auto 0;padding:0 14px;">
        <div class="elevated" style="padding:12px 14px;border-color:var(--accent);display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <div style="padding:8px;border-radius:10px;background:var(--accent);color:var(--accent-fg);flex-shrink:0;">${ICONS.bell}</div>
            <div style="min-width:0;">
              <div style="font-size:12.5px;font-weight:800;">${esc(state.pushBanner.title || "Zwush Vault Alert")}</div>
              <div class="truncate" style="font-size:12px;color:var(--text-secondary);">${esc(state.pushBanner.body || "")}</div>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            <button type="button" id="btn-push-banner-open" class="btn btn-sm btn-primary">Open</button>
            <button type="button" id="btn-push-banner-close" class="btn btn-sm btn-secondary">&times;</button>
          </div>
        </div>
      </div>
    `;
}

const PIN_BACKSPACE_ICON = `<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 6H9l-7 6 7 6h12a2 2 0 002-2V8a2 2 0 00-2-2zM17 10l-4 4m0-4l4 4"/></svg>`;

export function renderPinDotsHtml(len) {
    const count = Math.max(4, Math.min(8, Number(len) || 0));
    return Array.from({ length: count }, (_, idx) => {
        const filled = idx < len;
        const border = filled ? "var(--accent)" : "var(--border-strong)";
        const bg = filled ? "var(--accent)" : "transparent";
        return `<span style="width:12px;height:12px;flex-shrink:0;border-radius:99px;border:2px solid ${border};background:${bg};display:inline-block;transition:border-color 120ms ease,background-color 120ms ease;"></span>`;
    }).join("");
}

function renderPinErrorHtml(pinError) {
    if (!pinError) return "";
    return `<div style="padding:9px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:700;">${esc(pinError)}</div>`;
}

export function renderPinLockView() {
    const len = state.pinDigits.length;
    const canUnlock = len >= 4 && len <= 8 && !state.pinSubmitting;

    return `
      <div id="pin-lock-view" class="vault-shell-bg" style="display:flex;flex-direction:column;">
        ${renderPushBannerHtml()}
        <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));">
          <div class="surface hero-vault-glow" style="width:100%;max-width:360px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:16px;border-color:var(--border-strong);">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              ${brandMark(46)}
              <strong style="font-size:18px;font-weight:900;">Zwush Vault</strong>
              <span style="font-size:12.5px;color:var(--text-muted);">Enter your 4–8 digit admin PIN</span>
            </div>

            <div id="pin-dots" style="display:flex;justify-content:center;align-items:center;gap:10px;min-height:22px;">
              ${renderPinDotsHtml(len)}
            </div>

            <div id="pin-error-slot" style="${state.pinError ? "" : "display:none;"}">${renderPinErrorHtml(state.pinError)}</div>

            <div id="pin-keypad" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;">
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9, "Clear", 0, "Back"]
                  .map((k) => {
                      const disabledAttr = state.pinSubmitting ? "disabled" : "";
                      if (k === "Clear") {
                          return `<button type="button" data-pin-key="Clear" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;font-size:13px;" ${disabledAttr}>Clear</button>`;
                      }
                      if (k === "Back") {
                          return `<button type="button" data-pin-key="Back" class="btn btn-secondary" style="min-height:48px;min-width:0;padding:8px 6px;" aria-label="Backspace" ${disabledAttr}>${PIN_BACKSPACE_ICON}</button>`;
                      }
                      return `<button type="button" data-pin-key="${k}" class="btn btn-secondary mono" style="min-height:48px;min-width:0;padding:8px 6px;font-size:16px;" ${disabledAttr}>${k}</button>`;
                  })
                  .join("")}
            </div>

            <button type="button" id="btn-pin-submit" class="btn btn-primary" style="width:100%;min-height:44px;font-size:14px;" ${canUnlock ? "" : "disabled"}>
              ${state.pinSubmitting ? "Verifying..." : "Unlock Vault"}
            </button>
          </div>
        </div>
      </div>
    `;
}

function syncPinLockUi() {
    if (typeof document === "undefined") return;
    const view = document.getElementById("pin-lock-view");
    if (!view) {
        render();
        return;
    }

    const len = state.pinDigits.length;
    const canUnlock = len >= 4 && len <= 8 && !state.pinSubmitting;

    const dotsEl = view.querySelector("#pin-dots");
    if (dotsEl) {
        dotsEl.innerHTML = renderPinDotsHtml(len);
    }

    const errorSlot = view.querySelector("#pin-error-slot");
    if (errorSlot) {
        errorSlot.style.display = state.pinError ? "" : "none";
        errorSlot.innerHTML = renderPinErrorHtml(state.pinError);
    }

    view.querySelectorAll("[data-pin-key]").forEach((btn) => {
        btn.disabled = Boolean(state.pinSubmitting);
    });

    const submitBtn = view.querySelector("#btn-pin-submit");
    if (submitBtn) {
        submitBtn.disabled = !canUnlock;
        submitBtn.textContent = state.pinSubmitting ? "Verifying..." : "Unlock Vault";
    }
}

function renderLoadingView() {
    return `
      <div class="vault-shell-bg" style="display:flex;align-items:center;justify-content:center;padding:24px;">
        <div class="surface" style="width:100%;max-width:320px;padding:24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          ${brandMark(42)}
          <strong style="font-size:15px;font-weight:800;">Checking Zwush Vault Session...</strong>
          <div class="zwush-progress-track" style="width:100%;"><div class="zwush-progress-bar"></div></div>
        </div>
      </div>
    `;
}

async function submitPinLogin() {
    if (state.pinSubmitting) return;
    if (!/^\d{4,8}$/.test(state.pinDigits)) {
        state.pinError = "PIN must be 4 to 8 digits";
        syncPinLockUi();
        return;
    }

    state.pinSubmitting = true;
    state.pinError = "";
    syncPinLockUi();

    try {
        await apiPost("/api/admin/auth/login", { pin: state.pinDigits }, { skipAuthRedirect: true });
        state.authenticated = true;
        state.pinDigits = "";
        state.pinError = "";
        state.pinSubmitting = false;
        render();
        await refreshDashboardData({ quiet: true });
        render();
        showToast("Zwush Vault unlocked", "success");
    } catch (err) {
        state.pinSubmitting = false;
        state.pinDigits = "";
        state.pinError = err?.message || "Invalid PIN";
        syncPinLockUi();
    }
}

function formatCompactCash(amount) {
    const val = Number(amount) || 0;
    if (Math.abs(val) >= 1_000_000) {
        return `${val < 0 ? "-" : ""}Rp ${(Math.abs(val) / 1_000_000).toFixed(2)}M`;
    }
    if (Math.abs(val) >= 1_000) {
        return `${val < 0 ? "-" : ""}Rp ${Math.round(Math.abs(val) / 1_000)}k`;
    }
    return fmtRp(val);
}

const horizontalScrollCache = new Map();
let lastRenderedMainTab = "";
let lastRenderedSubTabKey = "";
let lastActiveDockKey = "";
let lastMobileMenuOpen = false;
let pendingAnimPanel = null;

function captureHorizontalScrolls(root) {
    if (!root) return;
    root.querySelectorAll("[data-scroll-preserve]").forEach((el) => {
        const key = el.getAttribute("data-scroll-preserve");
        if (key) {
            horizontalScrollCache.set(key, el.scrollLeft || 0);
        }
    });
}

function restoreHorizontalScrolls(root) {
    if (!root) return;
    root.querySelectorAll("[data-scroll-preserve]").forEach((el) => {
        const key = el.getAttribute("data-scroll-preserve");
        if (!key) return;
        const saved = horizontalScrollCache.get(key);
        if (typeof saved === "number" && saved > 0) {
            el.scrollLeft = saved;
        }
        const activeBtn = el.querySelector('.is-active, [aria-selected="true"], [aria-pressed="true"]');
        if (activeBtn && typeof el.getBoundingClientRect === "function" && typeof activeBtn.getBoundingClientRect === "function") {
            const boxRect = el.getBoundingClientRect();
            const btnRect = activeBtn.getBoundingClientRect();
            if (boxRect.width > 0 && btnRect.width > 0) {
                const clippedLeft = btnRect.left < boxRect.left + 8;
                const clippedRight = btnRect.right > boxRect.right - 8;
                if (clippedLeft || clippedRight) {
                    const targetLeft =
                        el.scrollLeft + (btnRect.left - boxRect.left) - (boxRect.width - btnRect.width) / 2;
                    el.scrollLeft = Math.max(0, targetLeft);
                    horizontalScrollCache.set(key, el.scrollLeft);
                }
            }
        }
    });
}

function renderShell(root) {
    const actionBadge = countOrdersNeedingAction(state.orders);
    const liveOnlineBadge = state.presence?.totalOnline || 0;
    const totalTokens = state.accountsSummary?.totalTokens ?? 0;
    const isLight = getTheme() === "light";
    const summary = getEffectiveFinanceSummary(state);
    const liquidCash = summary?.bankBalance || 0;

    const currentMainTab = state.activeTab;
    const currentSubTabKey = `${state.activeTab}:${state.financeSubTab}:${state.storeSubTab}:${state.liveSubTab}`;
    const inStore = state.activeTab === "store";
    const activeDockKey = state.mobileMenuOpen || inStore ? "menu" : state.activeTab;

    const didMainTabChange = Boolean(lastRenderedMainTab && lastRenderedMainTab !== currentMainTab);
    const didSubTabChange = Boolean(!didMainTabChange && lastRenderedSubTabKey && lastRenderedSubTabKey !== currentSubTabKey);
    const didDockChange = Boolean(lastActiveDockKey && lastActiveDockKey !== activeDockKey);
    const didMenuJustOpen = Boolean(!lastMobileMenuOpen && state.mobileMenuOpen);

    lastRenderedMainTab = currentMainTab;
    lastRenderedSubTabKey = currentSubTabKey;
    lastActiveDockKey = activeDockKey;
    lastMobileMenuOpen = Boolean(state.mobileMenuOpen);

    const desktopNavItems = [
        { key: "home", label: "Home", icon: ICONS.home },
        { key: "orders", label: "Orders", icon: ICONS.orders, badge: actionBadge, badgeTone: "warning" },
        { key: "finance", label: "Finance", icon: ICONS.finance },
        { key: "live", label: "Live", icon: ICONS.live, badge: liveOnlineBadge, badgeTone: "success", pulse: liveOnlineBadge > 0 },
        { key: "store", label: "Store", icon: ICONS.store },
    ];

    const mobileDockItems = [
        { key: "home", label: "Home", icon: ICONS.home },
        { key: "orders", label: "Orders", icon: ICONS.orders, badge: actionBadge },
        { key: "finance", label: "Finance", icon: ICONS.finance },
        { key: "live", label: "Live", icon: ICONS.live, pulse: liveOnlineBadge > 0 },
        { key: "menu", label: "Menu", icon: state.mobileMenuOpen ? ICONS.close : ICONS.menu },
    ];

    const viewHtml =
        state.activeTab === "home"
            ? renderHomeView(ctx)
            : state.activeTab === "orders"
            ? renderOrdersView(ctx)
            : state.activeTab === "live"
            ? renderLiveView(ctx)
            : state.activeTab === "finance"
            ? renderFinanceView(ctx)
            : renderStoreView(ctx);

    root.innerHTML = `
      <div class="vault-shell-bg">
        ${renderPushBannerHtml()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${brandMark(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.15;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11px;color:var(--text-muted);">
                  ${fmtNum(totalTokens)} tok &middot; <span style="color:${state.maintenance?.active ? "var(--danger)" : "var(--accent-text)"};font-weight:700;">${state.maintenance?.active ? "MAINTENANCE" : "LIVE"}</span>
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Desktop navigation">
              ${desktopNavItems
                  .map((n) => {
                      const active = state.activeTab === n.key;
                      return `
                        <button type="button" data-nav="${n.key}" class="btn btn-sm btn-pill ${active ? "btn-primary" : "btn-ghost"}" style="gap:6px;">
                          ${n.icon}<span>${n.label}</span>
                          ${
                              n.badge
                                  ? `<span class="mono" style="padding:1px 6px;border-radius:999px;font-size:10.5px;font-weight:800;${
                                        active
                                            ? "background:rgba(0,0,0,0.18);color:inherit;"
                                            : n.badgeTone === "success"
                                            ? "background:var(--success-soft);color:var(--success);"
                                            : "background:var(--warning-soft);color:var(--warning);"
                                    }">${n.badge}</span>`
                                  : n.pulse
                                  ? `<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:999px;background:${active ? "var(--accent-fg)" : "var(--success)"};"></span>`
                                  : ""
                          }
                        </button>
                      `;
                  })
                  .join("")}
            </nav>

            <div class="desktop-only" style="align-items:center;gap:6px;">
              <button type="button" data-global-quicklog class="btn btn-sm btn-pill" style="background:var(--accent-soft);color:var(--accent-text);">
                ${ICONS.plus}<span>Log</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Toggle theme" aria-label="Toggle theme">
                ${isLight ? ICONS.moon : ICONS.sun}
              </button>
              <button type="button" id="btn-lock-session" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;color:var(--danger);" title="Lock Vault" aria-label="Lock Vault">
                ${ICONS.lock}
              </button>
            </div>

            <div class="mobile-only" style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="finance" class="badge badge-accent mono" style="padding:5px 10px;font-size:11.5px;">
                ${esc(formatCompactCash(liquidCash))}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main${didMainTabChange ? " is-entering" : ""}">${viewHtml}</main>

        <div id="mobile-nav-root" class="mobile-only">
          ${
              state.mobileMenuOpen
                  ? `<div class="vault-mobile-menu${didMenuJustOpen ? " is-opening" : ""}" role="menu" aria-label="More options">
                       <button type="button" data-nav="store" class="vault-mobile-menu-item ${inStore ? "is-active" : ""}" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${ICONS.store}<span>Store &amp; Settings</span></span>
                         <span class="mono" style="font-size:11px;color:var(--text-muted);">${fmtNum(totalTokens)} tok</span>
                       </button>
                       <button type="button" data-global-quicklog class="vault-mobile-menu-item" style="color:var(--accent-text);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${ICONS.plus}<span>Quick Log Entry</span></span>
                         <span style="font-size:11px;color:var(--text-muted);">Cash / Stock</span>
                       </button>
                       <div style="height:1px;background:var(--border);margin:4px 6px;"></div>
                       <button type="button" id="btn-mobile-theme-toggle" class="vault-mobile-menu-item" style="color:var(--text-secondary);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${isLight ? ICONS.moon : ICONS.sun}<span>${isLight ? "Dark Mode" : "Light Mode"}</span></span>
                       </button>
                       <button type="button" id="btn-mobile-lock-session" class="vault-mobile-menu-item" style="color:var(--danger);" role="menuitem">
                         <span style="display:flex;align-items:center;gap:9px;">${ICONS.lock}<span>Lock Vault (PIN)</span></span>
                       </button>
                     </div>`
                  : ""
          }

          <nav class="vault-floating-dock" aria-label="Primary navigation">
            ${mobileDockItems
                .map((n) => {
                    const isMenu = n.key === "menu";
                    const active = isMenu ? state.mobileMenuOpen || inStore : !state.mobileMenuOpen && state.activeTab === n.key;
                    const popCls = active && didDockChange ? " is-popping" : "";
                    return `
                      <button
                        type="button"
                        class="vault-dock-btn${active ? " is-active" : ""}${popCls}"
                        ${isMenu ? `data-dock-menu="1" aria-expanded="${state.mobileMenuOpen ? "true" : "false"}"` : `data-nav="${n.key}"`}
                      >
                        <span class="vault-dock-icon" style="position:relative;display:inline-flex;line-height:1;">
                          ${n.icon}
                          ${
                              n.badge
                                  ? `<span style="position:absolute;top:-5px;right:-10px;min-width:15px;height:15px;padding:0 4px;border-radius:999px;background:var(--warning);color:#111;font-size:9.5px;font-weight:900;display:flex;align-items:center;justify-content:center;">${n.badge}</span>`
                                  : ""
                          }
                          ${
                              n.pulse
                                  ? `<span class="live-pulse-dot" style="position:absolute;top:-2px;right:-6px;width:7px;height:7px;border-radius:999px;background:${active ? "var(--accent-fg)" : "var(--success)"};"></span>`
                                  : ""
                          }
                        </span>
                        <span style="line-height:1;">${n.label}</span>
                      </button>
                    `;
                })
                .join("")}
          </nav>
        </div>
      </div>
    `;

    restoreHorizontalScrolls(root);

    // Animate ONLY the changing sub-tab body or specific list panel (never bounce headers/nav/cards)
    if (didSubTabChange) {
        root.querySelector('[data-anim-panel="subtab"]')?.classList.add("zw-panel-enter");
        pendingAnimPanel = null;
    } else if (pendingAnimPanel) {
        root.querySelector(`[data-anim-panel="${pendingAnimPanel}"]`)?.classList.add("zw-panel-enter");
        pendingAnimPanel = null;
    }

    if (state.activeTab === "home") {
        activeViewCleanup = bindHomeView(root, ctx);
    } else if (state.activeTab === "orders") {
        activeViewCleanup = bindOrdersView(root, ctx);
    } else if (state.activeTab === "live") {
        activeViewCleanup = bindLiveView(root, ctx);
    } else if (state.activeTab === "finance") {
        activeViewCleanup = bindFinanceView(root, ctx);
    } else if (state.activeTab === "store") {
        activeViewCleanup = bindStoreView(root, ctx);
    }
}

function render() {
    const root = document.getElementById("app-root");
    if (!root) return;

    captureHorizontalScrolls(root);

    if (activeViewCleanup) {
        activeViewCleanup();
        activeViewCleanup = null;
    }

    if (state.checkingAuth) {
        root.innerHTML = renderLoadingView();
        return;
    }

    if (!state.authenticated) {
        lastRenderedMainTab = "";
        lastRenderedSubTabKey = "";
        lastActiveDockKey = "";
        lastMobileMenuOpen = false;
        pendingAnimPanel = null;
        root.innerHTML = renderPinLockView();
        return;
    }

    renderShell(root);
}

function navigateTo(tab, optionsOrOrderId = null) {
    const opts =
        typeof optionsOrOrderId === "string"
            ? { orderId: optionsOrOrderId }
            : optionsOrOrderId && typeof optionsOrOrderId === "object"
            ? optionsOrOrderId
            : {};

    closeModal({ fromPopstate: true });
    const normalizedTab = tab === "ledger" ? "finance" : tab;
    state.activeTab = normalizedTab;
    state.mobileMenuOpen = false;
    if (tab === "ledger") {
        state.financeSubTab = "ledger";
    }
    if (opts.financeSubTab) {
        state.financeSubTab = opts.financeSubTab;
    }
    if (opts.storeSubTab) {
        state.storeSubTab = opts.storeSubTab;
    }
    if (opts.liveSubTab) {
        state.liveSubTab = opts.liveSubTab;
    }
    if (opts.orderFilter) {
        state.orderFilter = opts.orderFilter;
    }
    if (opts.orderId) {
        state.selectedOrderId = opts.orderId;
    }
    if (!opts.fromPopstate) {
        pushHistoryState(null, { replace: Boolean(opts.replace) });
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (state.authenticated) {
        void refreshDashboardData({ quiet: true });
    }
}

const ctx = {
    state,
    render,
    lockVault,
    navigateTo,
    pushHistoryState: () => pushHistoryState(null),
    markPanelChange: (panelKey) => {
        pendingAnimPanel = panelKey || null;
    },
    refreshDashboardData,
};

function bindGlobalEvents() {
    let lastScrollY = typeof window !== "undefined" ? window.scrollY || 0 : 0;

    if (typeof window !== "undefined") {
        window.addEventListener("popstate", (event) => {
            if (ignoreNextPopstate) {
                ignoreNextPopstate = false;
                return;
            }

            // 1. If any dialog / bottom sheet is open, Back steps back or closes it first
            if (isModalOpen()) {
                modalHistoryDepth = Math.max(0, modalHistoryDepth - 1);
                handleModalBackStep();
                if (!isModalOpen() && event.state?.zwushVault && event.state.overlay === "menu") {
                    state.mobileMenuOpen = true;
                    render();
                }
                return;
            }

            // 2. If the mobile floating Menu popover is open, Back closes it cleanly
            if (state.mobileMenuOpen) {
                state.mobileMenuOpen = false;
                render();
                return;
            }

            if (!state.authenticated) return;

            // 3. Restore previous tab / sub-tab / filter state from history stack
            const snap = event.state?.zwushVault ? event.state : null;
            if (snap) {
                state.activeTab = snap.tab || "home";
                state.financeSubTab = snap.financeSubTab || "pnl";
                state.liveSubTab = snap.liveSubTab || "live";
                state.storeSubTab = snap.storeSubTab || "catalog";
                state.orderFilter = snap.orderFilter || "ALL";
                state.selectedOrderId = snap.selectedOrderId || null;
                state.mobileMenuOpen = snap.overlay === "menu";
            } else {
                const route = resolveRouteFromUrl(window.location.href);
                state.activeTab = route.tab || "home";
                if (route.financeSubTab) state.financeSubTab = route.financeSubTab;
                if (route.orderId) state.selectedOrderId = route.orderId;
                state.mobileMenuOpen = false;
            }

            render();
            void refreshDashboardData({ quiet: true });
        });

        window.addEventListener(
            "scroll",
            () => {
                const topbar = document.getElementById("vault-topbar-wrap");
                if (!topbar) return;
                const y = window.scrollY || 0;
                const diff = y - lastScrollY;
                if (state.mobileMenuOpen || y <= 32 || diff < -4) {
                    topbar.classList.remove("is-hidden");
                } else if (diff > 6 && y > 64) {
                    topbar.classList.add("is-hidden");
                }
                lastScrollY = y;
            },
            { passive: true }
        );
    }

    document.addEventListener("click", (e) => {
        const target = e.target;

        const pinKeyBtn = target.closest("[data-pin-key]");
        if (pinKeyBtn && !state.authenticated) {
            if (state.pinSubmitting) return;
            const key = pinKeyBtn.getAttribute("data-pin-key");
            state.pinError = "";
            if (key === "Clear") {
                state.pinDigits = "";
            } else if (key === "Back") {
                state.pinDigits = state.pinDigits.slice(0, -1);
            } else if (/^\d$/.test(key) && state.pinDigits.length < 8) {
                state.pinDigits += key;
            }
            syncPinLockUi();
            return;
        }

        if (target.closest("#btn-pin-submit") && !state.authenticated) {
            void submitPinLogin();
            return;
        }

        if (target.closest("#btn-push-banner-close")) {
            state.pushBanner = null;
            render();
            return;
        }

        if (target.closest("#btn-push-banner-open")) {
            const banner = state.pushBanner;
            state.pushBanner = null;
            if (banner?.url) {
                const { tab, orderId, financeSubTab } = resolveRouteFromUrl(banner.url);
                navigateTo(tab, { orderId: orderId || banner.orderId || null, financeSubTab });
            } else if (banner?.orderId) {
                navigateTo("orders", { orderId: banner.orderId });
            } else {
                navigateTo("orders");
            }
            return;
        }

        if (target.closest("[data-dock-menu]") && state.authenticated) {
            const nextOpen = !state.mobileMenuOpen;
            state.mobileMenuOpen = nextOpen;
            if (nextOpen) {
                pushHistoryState("menu");
            } else {
                popOverlayHistoryEntry("menu");
            }
            render();
            return;
        }

        if (target.closest("[data-global-quicklog]") && state.authenticated) {
            state.mobileMenuOpen = false;
            render();
            openQuickLogModal(ctx, "COIN_SALE");
            return;
        }

        if (target.closest("#btn-theme-toggle") || target.closest("#btn-mobile-theme-toggle")) {
            const wasMenuOpen = state.mobileMenuOpen;
            state.mobileMenuOpen = false;
            if (wasMenuOpen) popOverlayHistoryEntry("menu");
            toggleTheme();
            render();
            return;
        }

        if (target.closest("#btn-lock-session") || target.closest("#btn-mobile-lock-session")) {
            const wasMenuOpen = state.mobileMenuOpen;
            state.mobileMenuOpen = false;
            if (wasMenuOpen) popOverlayHistoryEntry("menu");
            void lockVault();
            return;
        }

        const finSubBtn = target.closest("[data-nav-finance-subtab]");
        if (finSubBtn && state.authenticated) {
            navigateTo("finance", { financeSubTab: finSubBtn.getAttribute("data-nav-finance-subtab") });
            return;
        }

        const storeSubBtn = target.closest("[data-nav-store-subtab]");
        if (storeSubBtn && state.authenticated) {
            navigateTo("store", { storeSubTab: storeSubBtn.getAttribute("data-nav-store-subtab") });
            return;
        }

        const liveSubBtn = target.closest("[data-nav-live-subtab]");
        if (liveSubBtn && state.authenticated) {
            navigateTo("live", { liveSubTab: liveSubBtn.getAttribute("data-nav-live-subtab") });
            return;
        }

        const ordJumpBtn = target.closest("[data-nav-order-id]");
        if (ordJumpBtn && state.authenticated) {
            navigateTo("orders", { orderId: ordJumpBtn.getAttribute("data-nav-order-id") });
            return;
        }

        const navBtn = target.closest("[data-nav]");
        if (navBtn && state.authenticated) {
            const nextTab = navBtn.getAttribute("data-nav");
            const nextOrderFilter = navBtn.getAttribute("data-nav-order-filter") || null;
            if (nextTab) navigateTo(nextTab, { orderFilter: nextOrderFilter });
            return;
        }

        if (state.mobileMenuOpen && !target.closest("#mobile-nav-root")) {
            state.mobileMenuOpen = false;
            popOverlayHistoryEntry("menu");
            render();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (!state.checkingAuth && !state.authenticated) {
            if (e.ctrlKey || e.metaKey || e.altKey || state.pinSubmitting) return;
            if (/^\d$/.test(e.key) && state.pinDigits.length < 8) {
                state.pinDigits += e.key;
                state.pinError = "";
                syncPinLockUi();
            } else if (e.key === "Backspace") {
                e.preventDefault();
                state.pinDigits = state.pinDigits.slice(0, -1);
                syncPinLockUi();
            } else if (e.key === "Escape") {
                state.pinDigits = "";
                syncPinLockUi();
            } else if (e.key === "Enter" && state.pinDigits.length >= 4) {
                e.preventDefault();
                void submitPinLogin();
            }
        } else if (e.key === "Escape" && state.mobileMenuOpen) {
            state.mobileMenuOpen = false;
            popOverlayHistoryEntry("menu");
            render();
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (
            document.visibilityState === "visible" &&
            state.authenticated &&
            Date.now() - lastSyncAtMs > STALE_AFTER_MS
        ) {
            void refreshDashboardData({ quiet: true });
        }
    });
}

function registerServiceWorkerAndPushListeners() {
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js").catch(() => {
            // Ignore service worker registration failures in restricted contexts
        });

        navigator.serviceWorker.addEventListener("message", (event) => {
            if (event.data?.type === "ZWUSH_NAVIGATE" && event.data.url) {
                const { tab, orderId, financeSubTab } = resolveRouteFromUrl(event.data.url);
                navigateTo(tab, { orderId, financeSubTab });
            }
        });
    }

    if (typeof BroadcastChannel !== "undefined") {
        try {
            const channel = new BroadcastChannel("zwush-admin");
            channel.addEventListener("message", (event) => {
                if (event.data?.type === "ZWUSH_PUSH_EVENT") {
                    state.pushBanner = {
                        title: event.data.title || "Zwush Vault Notification",
                        body: event.data.body || "",
                        url: event.data.url || "/orders",
                        orderId: event.data.orderId || null,
                    };
                    if (state.authenticated) {
                        void refreshDashboardData({ quiet: true });
                    } else {
                        render();
                    }
                }
            });
        } catch {
            // Ignore BroadcastChannel errors
        }
    }
}

async function bootstrap() {
    initTheme();

    const initialRoute = resolveRouteFromUrl(window.location.href);
    state.activeTab = initialRoute.tab;
    if (initialRoute.financeSubTab) {
        state.financeSubTab = initialRoute.financeSubTab;
    }
    if (initialRoute.orderId) {
        state.selectedOrderId = initialRoute.orderId;
    }

    // Seed base SPA history entry and hook modal open/close to browser/Android Back button
    pushHistoryState(null, { replace: true });
    setModalHistoryHandlers({
        onModalOpen: () => pushHistoryState("modal"),
        onModalClose: () => popOverlayHistoryEntry("modal"),
    });

    setUnauthorizedHandler(() => {
        closeModal({ fromPopstate: true });
        if (state.authenticated) {
            state.authenticated = false;
            state.mobileMenuOpen = false;
            state.pinDigits = "";
            state.pinError = "Session expired or locked. Enter PIN to continue.";
            render();
        }
    });

    bindGlobalEvents();
    registerServiceWorkerAndPushListeners();
    render();

    try {
        const session = await apiGet("/api/admin/auth/session", { skipAuthRedirect: true });
        state.authenticated = Boolean(session?.authenticated);
    } catch {
        state.authenticated = false;
    } finally {
        state.checkingAuth = false;
    }

    render();

    if (state.authenticated) {
        await refreshDashboardData({ quiet: true });
        render();
    }

    setInterval(() => {
        if (document.visibilityState === "visible" && state.authenticated) {
            void refreshDashboardData({ quiet: true });
        }
    }, POLL_INTERVAL_MS);
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
    void bootstrap();
}
