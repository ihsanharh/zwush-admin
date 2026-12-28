import { apiGet, apiPost, setUnauthorizedHandler } from "./api.js";
import { brandMark, closeModal, esc, fmtNum, ICONS, showToast } from "./components.js";
import { getTheme, initTheme, toggleTheme } from "./theme.js";
import { bindHomeView, renderHomeView } from "./views/home.js";
import {
    bindFinanceView,
    loadFinanceSummary,
    loadFinanceTransactions,
    renderFinanceView,
} from "./views/finance.js";
import { bindLedgerView, loadLedgerData, renderLedgerView } from "./views/ledger.js";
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

    // Navigation & section sub-tabs
    mobileMenuOpen: false,
    financeSubTab: "overview",
    storeSubTab: "catalog",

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
        itemNames: [],
        itemDisplayPrices: {},
        updatedAt: null,
    },
    hiveSaleSearch: "",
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
    txPagination: { page: 1, limit: 25, total: 0, totalPages: 1 },
    txLoading: false,
    ledgerEntries: [],
    ledgerPagination: { page: 1, limit: 25, total: 0, totalPages: 1 },
    ledgerRates: null,
    ledgerAccountFilter: "ALL",
    ledgerTypeFilter: "ALL",
    ledgerMethodTab: "BRAZIL",
    ledgerShowTryHistory: false,
    ledgerSearch: "",
    ledgerPage: 1,
    ledgerLoading: false,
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
        let sub = null;
        if (path.startsWith("/orders")) tab = "orders";
        else if (path.startsWith("/live") || path.startsWith("/visitors")) tab = "live";
        else if (path.startsWith("/finance")) tab = "finance";
        else if (path.startsWith("/ledger") || path.startsWith("/inventory")) {
            tab = "finance";
            sub = "ledger";
        } else if (path.startsWith("/store") || path.startsWith("/settings")) tab = "store";
        return { tab, orderId, sub };
    } catch {
        return { tab: "home", orderId: null, sub: null };
    }
}

function syncUrlToTab(tab) {
    if (typeof window === "undefined" || !window.history?.replaceState) return;
    const targetPath = tab === "home" ? "/" : `/${tab}`;
    if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, "", targetPath);
    }
}

async function refreshDashboardData({ quiet = false } = {}) {
    if (!state.authenticated) return;
    if (syncInFlight) return syncInFlight;

    syncInFlight = (async () => {
        try {
            const tasks = [loadOrdersData(ctx)];
            if (state.activeTab === "live" || state.activeTab === "home") {
                tasks.push(loadPresenceData(ctx));
            }
            if (state.activeTab === "live") {
                tasks.push(loadVisitorStats(ctx));
                if (state.liveSubTab === "profiles") {
                    tasks.push(loadVisitorProfiles(ctx));
                }
            }
            if (state.activeTab === "store" || state.activeTab === "home" || state.accounts.length === 0) {
                tasks.push(loadStoreData(ctx));
            }
            if (state.activeTab === "home" || state.activeTab === "finance") {
                tasks.push(loadFinanceSummary(ctx));
            }
            if (state.activeTab === "finance") {
                tasks.push(loadFinanceTransactions(ctx));
            }
            if (state.activeTab === "finance" || state.activeTab === "ledger" || state.ledgerEntries.length === 0) {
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
            if (state.authenticated && !(quiet && (isEditingInput || modalOpen))) {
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

let lastScrollY = 0;
let topbarHidden = false;
let scrollRaf = 0;

function setTopbarHidden(hidden) {
    topbarHidden = Boolean(hidden);
    if (typeof document === "undefined") return;
    const wrap = document.getElementById("vault-topbar-wrap");
    if (wrap) {
        wrap.classList.toggle("is-nav-hidden", topbarHidden);
    }
}

function bindAutoHideTopbar() {
    if (typeof window === "undefined") return;
    lastScrollY = window.scrollY || 0;
    window.addEventListener(
        "scroll",
        () => {
            if (scrollRaf) return;
            scrollRaf = window.requestAnimationFrame(() => {
                scrollRaf = 0;
                const y = Math.max(0, window.scrollY || 0);
                const delta = y - lastScrollY;
                if (y <= 44) {
                    if (topbarHidden) setTopbarHidden(false);
                } else if (delta > 8 && y > 64) {
                    if (!topbarHidden) setTopbarHidden(true);
                    if (state.mobileMenuOpen) {
                        state.mobileMenuOpen = false;
                        const menuEl = document.getElementById("vault-float-menu");
                        if (menuEl) menuEl.remove();
                    }
                } else if (delta < -6) {
                    if (topbarHidden) setTopbarHidden(false);
                }
                lastScrollY = y;
            });
        },
        { passive: true }
    );
}

function renderMobileFloatMenuHtml({ liveOnlineBadge, totalTokens, isLight }) {
    if (!state.mobileMenuOpen) return "";
    const links = [
        {
            go: "live:live",
            label: "Live Sekarang",
            meta: `${fmtNum(liveOnlineBadge)} online`,
            active: state.activeTab === "live" && state.liveSubTab === "live",
            color: "var(--success)",
        },
        {
            go: "live:stats",
            label: "Statistik Traffic",
            meta: "1J – Semua",
            active: state.activeTab === "live" && state.liveSubTab === "stats",
            color: "var(--accent-text)",
        },
        {
            go: "live:profiles",
            label: "Terakhir Dilihat",
            meta: "Gamertag",
            active: state.activeTab === "live" && state.liveSubTab === "profiles",
            color: "var(--warning)",
        },
        {
            go: "finance:ledger",
            label: "Buku Kas & Stok",
            meta: "Ledger",
            active: state.activeTab === "finance" && state.financeSubTab === "ledger",
            color: "var(--accent-text)",
        },
        {
            go: "store:catalog",
            label: "Katalog & Akun",
            meta: `${fmtNum(totalTokens)} tok`,
            active: state.activeTab === "store" && state.storeSubTab === "catalog",
            color: "var(--success)",
        },
        {
            go: "store:promos",
            label: "Tema & Promo",
            meta: "Banner / Event",
            active: state.activeTab === "store" && state.storeSubTab === "promos",
            color: "var(--warning)",
        },
        {
            go: "store:system",
            label: "Log & Sistem",
            meta: "Server Live",
            active: state.activeTab === "store" && state.storeSubTab === "system",
            color: "var(--text-secondary)",
        },
        {
            go: "finance:calculators",
            label: "Kalkulator",
            meta: "Harga / Prive",
            active: state.activeTab === "finance" && state.financeSubTab === "calculators",
            color: "var(--warning)",
        },
    ];

    return `
      <div id="vault-float-menu" class="vault-float-menu mobile-only" role="menu" aria-label="Menu Tambahan">
        <div class="vault-float-menu-grid">
          ${links
              .map(
                  (item) => `
                    <button
                      type="button"
                      data-menu-go="${item.go}"
                      class="vault-float-menu-item ${item.active ? "is-active" : ""}"
                    >
                      <span class="truncate" style="font-size:12px;font-weight:800;color:${item.color};">${esc(item.label)}</span>
                      <span class="mono" style="font-size:10.5px;color:var(--text-muted);flex-shrink:0;">${esc(item.meta)}</span>
                    </button>
                  `
              )
              .join("")}
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;padding-top:9px;border-top:1px solid var(--border);font-size:11.5px;">
          <button type="button" id="btn-float-theme-toggle" class="btn btn-sm btn-secondary" style="flex:1;min-height:32px;">
            ${isLight ? ICONS.moon : ICONS.sun}
            <span>${isLight ? "Mode Gelap" : "Mode Terang"}</span>
          </button>
          <button type="button" id="btn-float-lock-session" class="btn btn-sm btn-danger" style="min-height:32px;">
            ${ICONS.lock}
            <span>Kunci</span>
          </button>
        </div>
      </div>
    `;
}

function renderShell(root) {
    const actionBadge = countOrdersNeedingAction(state.orders);
    const liveOnlineBadge = state.presence?.totalOnline || 0;
    const totalTokens = state.accountsSummary?.totalTokens ?? 0;
    const isLight = getTheme() === "light";

    const desktopNavItems = [
        { key: "home", label: "Beranda", icon: ICONS.home },
        { key: "orders", label: "Pesanan", icon: ICONS.orders, badge: actionBadge, badgeTone: "danger" },
        { key: "finance", label: "Keuangan", icon: ICONS.finance },
        { key: "live", label: "Live", icon: ICONS.live, badge: liveOnlineBadge, badgeTone: "success" },
        { key: "store", label: "Toko", icon: ICONS.store },
    ];

    const inMoreSection =
        state.activeTab === "live" ||
        state.activeTab === "store" ||
        (state.activeTab === "finance" && state.financeSubTab !== "overview");

    const mobileDockItems = [
        { key: "home", label: "Beranda", icon: ICONS.home },
        { key: "orders", label: "Pesanan", icon: ICONS.orders, badge: actionBadge, badgeTone: "danger" },
        { key: "finance", label: "Keuangan", icon: ICONS.finance },
        {
            key: "menu",
            label: state.mobileMenuOpen ? "Tutup" : "Menu",
            icon: state.mobileMenuOpen ? ICONS.close : ICONS.menu,
            badge: state.mobileMenuOpen ? 0 : liveOnlineBadge,
            badgeTone: "success",
        },
    ];

    const viewHtml =
        state.activeTab === "home"
            ? renderHomeView(ctx)
            : state.activeTab === "orders"
            ? renderOrdersView(ctx)
            : state.activeTab === "live"
            ? renderLiveView(ctx)
            : state.activeTab === "finance" || state.activeTab === "ledger"
            ? renderFinanceView(ctx)
            : renderStoreView(ctx);

    root.innerHTML = `
      <div class="vault-shell-bg">
        ${renderPushBannerHtml()}
        <div id="vault-topbar-wrap" class="vault-topbar-wrap ${topbarHidden ? "is-nav-hidden" : ""}">
          <header class="vault-topbar">
            <button type="button" data-nav="home" style="display:flex;align-items:center;gap:10px;min-width:0;text-align:left;">
              ${brandMark(32)}
              <div style="min-width:0;">
                <div style="font-size:13.5px;font-weight:900;line-height:1.1;">Zwush Vault</div>
                <div class="mono truncate" style="font-size:11.5px;color:var(--accent-text);">
                  ${fmtNum(totalTokens)} tok &middot; ${state.maintenance?.active ? "MAINTENANCE" : "AKTIF"}
                </div>
              </div>
            </button>

            <nav class="desktop-only" style="align-items:center;gap:4px;" aria-label="Navigasi desktop">
              ${desktopNavItems
                  .map((n) => {
                      const active =
                          state.activeTab === n.key || (n.key === "finance" && state.activeTab === "ledger");
                      const badgeCls = n.badgeTone === "success" ? "badge-success" : "badge-danger";
                      return `
                        <button type="button" data-nav="${n.key}" class="btn btn-sm btn-pill ${active ? "btn-primary" : "btn-ghost"}">
                          ${n.icon}<span>${n.label}</span>
                          ${n.badge ? `<span class="badge ${badgeCls}" style="padding:1px 6px;">${n.badge}</span>` : ""}
                        </button>
                      `;
                  })
                  .join("")}
            </nav>

            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" data-nav="live" class="mobile-only badge badge-success mono" style="padding:5px 9px;font-size:11px;display:inline-flex;align-items:center;gap:5px;">
                <span style="width:6px;height:6px;border-radius:99px;background:var(--success);display:inline-block;"></span>
                <span>${fmtNum(liveOnlineBadge)} live</span>
              </button>
              <button type="button" id="btn-theme-toggle" class="btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;" title="Ganti tema" aria-label="Ganti tema">
                ${isLight ? ICONS.moon : ICONS.sun}
              </button>
              <button type="button" id="btn-lock-session" class="desktop-only btn btn-sm btn-secondary btn-pill" style="width:36px;padding:0;align-items:center;justify-content:center;" title="Kunci Vault" aria-label="Kunci Vault">
                ${ICONS.lock}
              </button>
            </div>
          </header>
        </div>

        <main class="vault-main">${viewHtml}</main>

        <div id="mobile-float-stack" class="mobile-only">
          ${renderMobileFloatMenuHtml({ liveOnlineBadge, totalTokens, isLight })}

          <nav class="vault-floating-dock mobile-only" aria-label="Navigasi utama">
            ${mobileDockItems
                .map((n) => {
                    const active =
                        n.key === "menu"
                            ? state.mobileMenuOpen || inMoreSection
                            : !state.mobileMenuOpen &&
                              (state.activeTab === n.key || (n.key === "finance" && state.activeTab === "ledger"));
                    const badgeBg = n.badgeTone === "success" ? "var(--cta-bg)" : "var(--danger)";
                    return `
                      <button
                        type="button"
                        ${n.key === "menu" ? 'id="btn-mobile-float-menu"' : `data-nav="${n.key}"`}
                        style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:7px 2px;border-radius:14px;font-size:11px;font-weight:800;position:relative;${active ? "background:var(--accent-soft);color:var(--accent-text);" : "color:var(--text-muted);"}"
                        ${n.key === "menu" ? `aria-expanded="${state.mobileMenuOpen ? "true" : "false"}"` : ""}
                      >
                        ${n.icon}<span>${n.label}</span>
                        ${
                            n.badge
                                ? `<span class="mono" style="position:absolute;top:2px;right:10px;background:${badgeBg};color:#FFF;border-radius:99px;padding:0 5px;font-size:10px;font-weight:800;">${n.badge}</span>`
                                : ""
                        }
                      </button>
                    `;
                })
                .join("")}
          </nav>
        </div>
      </div>
    `;

    if (state.activeTab === "home") {
        activeViewCleanup = bindHomeView(root, ctx);
    } else if (state.activeTab === "orders") {
        activeViewCleanup = bindOrdersView(root, ctx);
    } else if (state.activeTab === "live") {
        activeViewCleanup = bindLiveView(root, ctx);
    } else if (state.activeTab === "finance" || state.activeTab === "ledger") {
        activeViewCleanup = bindFinanceView(root, ctx);
    } else if (state.activeTab === "store") {
        activeViewCleanup = bindStoreView(root, ctx);
    }
}

function render() {
    const root = document.getElementById("app-root");
    if (!root) return;

    if (activeViewCleanup) {
        activeViewCleanup();
        activeViewCleanup = null;
    }

    if (state.checkingAuth) {
        root.innerHTML = renderLoadingView();
        return;
    }

    if (!state.authenticated) {
        root.innerHTML = renderPinLockView();
        return;
    }

    renderShell(root);
}

const ctx = {
    state,
    render,
    lockVault,
    refreshDashboardData,
};

function navigateTo(tab, orderId = null, subTab = null) {
    state.mobileMenuOpen = false;
    if (tab === "ledger") {
        state.activeTab = "finance";
        state.financeSubTab = "ledger";
    } else {
        state.activeTab = tab;
        if (tab === "finance" && subTab) state.financeSubTab = subTab;
        if (tab === "live" && subTab) state.liveSubTab = subTab;
        if (tab === "store" && subTab) state.storeSubTab = subTab;
    }
    if (orderId) {
        state.selectedOrderId = orderId;
    }
    setTopbarHidden(false);
    syncUrlToTab(state.activeTab);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (state.authenticated) {
        void refreshDashboardData({ quiet: true });
    }
}

function bindGlobalEvents() {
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
                const { tab, orderId, sub } = resolveRouteFromUrl(banner.url);
                navigateTo(tab, orderId || banner.orderId || null, sub);
            } else if (banner?.orderId) {
                navigateTo("orders", banner.orderId);
            } else {
                navigateTo("orders");
            }
            return;
        }

        if (target.closest("#btn-theme-toggle") || target.closest("#btn-float-theme-toggle")) {
            toggleTheme();
            render();
            return;
        }

        if (target.closest("#btn-lock-session") || target.closest("#btn-float-lock-session")) {
            state.mobileMenuOpen = false;
            void lockVault();
            return;
        }

        if (target.closest("#btn-mobile-float-menu") && state.authenticated) {
            state.mobileMenuOpen = !state.mobileMenuOpen;
            render();
            return;
        }

        const menuGoBtn = target.closest("[data-menu-go]");
        if (menuGoBtn && state.authenticated) {
            const raw = menuGoBtn.getAttribute("data-menu-go") || "";
            const [nextTab, nextSub] = raw.split(":");
            if (nextTab) navigateTo(nextTab, null, nextSub || null);
            return;
        }

        const navBtn = target.closest("[data-nav]");
        if (navBtn && state.authenticated) {
            const nextTab = navBtn.getAttribute("data-nav");
            const nextSub = navBtn.getAttribute("data-nav-sub") || null;
            if (nextTab) navigateTo(nextTab, null, nextSub);
            return;
        }

        // Click outside the detached floating menu closes it cleanly without blocking page interaction
        if (state.mobileMenuOpen && !target.closest("#mobile-float-stack")) {
            state.mobileMenuOpen = false;
            render();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && state.authenticated && state.mobileMenuOpen) {
            state.mobileMenuOpen = false;
            render();
            return;
        }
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
                const { tab, orderId, sub } = resolveRouteFromUrl(event.data.url);
                navigateTo(tab, orderId, sub);
            }
        });
    }

    if (typeof BroadcastChannel !== "undefined") {
        try {
            const channel = new BroadcastChannel("zwush-admin");
            channel.addEventListener("message", (event) => {
                if (event.data?.type === "ZWUSH_PUSH_EVENT") {
                    state.pushBanner = {
                        title: event.data.title || "Notifikasi Zwush Vault",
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
    if (initialRoute.sub && initialRoute.tab === "finance") {
        state.financeSubTab = initialRoute.sub;
    }
    if (initialRoute.orderId) {
        state.selectedOrderId = initialRoute.orderId;
    }

    setUnauthorizedHandler(() => {
        closeModal();
        if (state.authenticated) {
            state.authenticated = false;
            state.mobileMenuOpen = false;
            state.pinDigits = "";
            state.pinError = "Sesi berakhir atau terkunci. Masukkan PIN untuk lanjut.";
            render();
        }
    });

    bindGlobalEvents();
    bindAutoHideTopbar();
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
