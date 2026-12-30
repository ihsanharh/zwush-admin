import { apiDelete, apiGet, apiPatch, apiPost, apiPut } from "../api.js";
import {
    closeModal,
    esc,
    fmtDateTime,
    fmtNum,
    fmtRelativeTime,
    fmtRp,
    ICONS,
    openConfirmModal,
    openModal,
    paginateItems,
    renderCustomSelect,
    renderCustomSwitch,
    renderPaginationBar,
    renderPillGroup,
    showToast,
    statusBadge,
    toLocalDateTimeInputValue,
    wireCustomSelects,
    wirePagination,
    wirePillGroup,
} from "../components.js";
import { getTheme, setTheme } from "../theme.js";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
export const STOREFRONT_BASE_URL = "https://zwush.store";

const LINK_GEN_MODES = [
    { value: "ITEM", label: "Item Glow" },
    { value: "EVENT_SALE", label: "Event Diskon" },
    { value: "BANNER", label: "Promo Banner" },
    { value: "CATEGORY", label: "Category / Search" },
    { value: "VOUCHER_ONLY", label: "Voucher Only" },
];

const LINK_GEN_SORT_OPTIONS = [
    { value: "", label: "Default (Popular)" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "discount-desc", label: "Biggest Discount" },
    { value: "name-asc", label: "Name: A – Z" },
    { value: "name-desc", label: "Name: Z – A" },
];

function sanitizeVoucherCode(raw) {
    return String(raw || "")
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9_-]/g, "")
        .slice(0, 32);
}

/**
 * Builds a shareable zwush.store URL with deep-link query parameters matching zwush-web.
 */
export function buildStorefrontShareUrl(config = {}, baseUrl = STOREFRONT_BASE_URL) {
    const cleanBase = String(baseUrl || STOREFRONT_BASE_URL).trim().replace(/\/+$/, "") || STOREFRONT_BASE_URL;
    const mode = String(config?.targetMode || "ITEM").toUpperCase();
    const params = new URLSearchParams();

    if (mode === "ITEM") {
        const itemName = String(config?.itemName || "").trim();
        if (itemName) {
            params.set("item", itemName);
        }
    } else if (mode === "EVENT_SALE") {
        params.set("event", "sale");
    } else if (mode === "BANNER") {
        const bannerVal = String(config?.bannerId || "1").trim() || "1";
        params.set("banner", bannerVal);
    } else if (mode === "CATEGORY") {
        const cat = String(config?.category || "").trim();
        const q = String(config?.searchQuery || "").trim();
        const sort = String(config?.sort || "").trim();
        if (cat && cat !== "all") {
            params.set("category", cat);
        }
        if (q) {
            params.set("q", q);
        }
        if (sort) {
            params.set("sort", sort);
        }
    }

    const cleanVoucher = sanitizeVoucherCode(config?.voucherCode);
    if (cleanVoucher) {
        params.set("voucher", cleanVoucher);
    }

    if (config?.openCheckout && mode === "ITEM") {
        params.set("checkout", "1");
    }

    const qs = params.toString();
    return qs ? `${cleanBase}/?${qs}` : `${cleanBase}/`;
}

function createDefaultLinkGenState(state = {}) {
    const catalog = Array.isArray(state.catalogItems) ? state.catalogItems : [];
    const banners = Array.isArray(state.banners) ? state.banners : [];
    const firstEnabledBanner = banners.find((b) => b?.enabled) || banners[0] || null;
    return {
        targetMode: "ITEM",
        itemName: catalog[0]?.name || "",
        itemSearch: "",
        bannerId: firstEnabledBanner?.id || "",
        category: "",
        searchQuery: "",
        sort: "",
        voucherCode: "",
        openCheckout: false,
    };
}

function getLinkGenState(state) {
    const defaults = createDefaultLinkGenState(state);
    if (!state.linkGen || typeof state.linkGen !== "object") {
        state.linkGen = defaults;
    }
    const lg = state.linkGen;
    if (!lg.itemName && !lg._itemEdited && defaults.itemName) {
        lg.itemName = defaults.itemName;
    }
    if (!lg.bannerId && defaults.bannerId) {
        lg.bannerId = defaults.bannerId;
    }
    return lg;
}

async function copyTextSafe(text, successMsg = "Copied to clipboard") {
    try {
        await navigator.clipboard.writeText(text);
        showToast(successMsg, "success");
    } catch {
        showToast("Copy failed; select URL manually", "warning");
    }
}

function urlBase64ToUint8Array(base64String) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
        outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
}

function arrayBufferToBase64Url(buf) {
    if (!buf) return "";
    const bytes = new Uint8Array(buf);
    let binary = "";
    for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function readFileRawAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = String(reader.result || "");
            const commaIdx = dataUrl.indexOf(",");
            const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
            resolve({ imageBase64: base64, imageMimetype: file.type, previewUrl: dataUrl });
        };
        reader.onerror = () => reject(new Error("Failed reading image file"));
        reader.readAsDataURL(file);
    });
}

async function readImageFileAsBase64(file, options = {}) {
    if (!file) {
        throw new Error("No file selected");
    }
    if (!ALLOWED_MIME_TYPES.has(file.type)) {
        throw new Error("Image must be JPEG, PNG, or WebP");
    }
    if (file.size > MAX_UPLOAD_BYTES) {
        throw new Error("Image exceeds 5 MB limit");
    }

    const maxDim = Math.max(320, Number(options.maxDimension) || 1280);
    const quality = Number(options.quality) || 0.84;

    if (typeof document !== "undefined" && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
        let objectUrl = "";
        try {
            objectUrl = URL.createObjectURL(file);
            const img = await new Promise((resolve, reject) => {
                const el = new Image();
                el.onload = () => resolve(el);
                el.onerror = () => reject(new Error("Image decode failed"));
                el.src = objectUrl;
            });

            const origW = img.naturalWidth || img.width || 0;
            const origH = img.naturalHeight || img.height || 0;
            if (origW > 0 && origH > 0) {
                const scale = Math.min(1, maxDim / Math.max(origW, origH));
                const targetW = Math.max(1, Math.round(origW * scale));
                const targetH = Math.max(1, Math.round(origH * scale));
                const resized = scale < 1;

                const canvas = document.createElement("canvas");
                canvas.width = targetW;
                canvas.height = targetH;
                const ctx = canvas.getContext("2d");
                if (ctx) {
                    ctx.imageSmoothingEnabled = true;
                    ctx.imageSmoothingQuality = "high";
                    ctx.drawImage(img, 0, 0, targetW, targetH);

                    const webpUrl = canvas.toDataURL("image/webp", quality);
                    if (webpUrl.startsWith("data:image/webp;base64,")) {
                        const webpBase64 = webpUrl.slice("data:image/webp;base64,".length);
                        const approxWebpBytes = Math.floor((webpBase64.length * 3) / 4);
                        if ((resized || approxWebpBytes < file.size * 0.95) && approxWebpBytes <= MAX_UPLOAD_BYTES) {
                            return {
                                imageBase64: webpBase64,
                                imageMimetype: "image/webp",
                                previewUrl: webpUrl,
                            };
                        }
                    }
                }
            }
        } catch {
            // Fall through to raw FileReader upload
        } finally {
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        }
    }

    return readFileRawAsDataUrl(file);
}

function guessDeviceLabel() {
    if (typeof navigator === "undefined") return "Admin Browser";
    const ua = navigator.userAgent || "";
    if (/Android/i.test(ua)) return "Android PWA";
    if (/iPhone|iPad/i.test(ua)) return "iOS Device";
    if (/Linux/i.test(ua)) return "Linux Desktop";
    if (/Windows/i.test(ua)) return "Windows Desktop";
    if (/Mac/i.test(ua)) return "Mac Desktop";
    return "Admin Browser";
}

async function detectLocalPushEndpoint() {
    if (typeof window === "undefined" || !("serviceWorker" in navigator) || !("PushManager" in window)) {
        return null;
    }
    try {
        const reg = await navigator.serviceWorker.getRegistration();
        if (!reg) return null;
        const sub = await reg.pushManager.getSubscription();
        return sub ? sub.endpoint : null;
    } catch {
        return null;
    }
}

/**
 * Loads Store & Settings data (accounts, maintenance, discount, vouchers, banners, catalog, push, theme).
 */
export async function loadStoreData(ctx) {
    const [
        accRes,
        maintRes,
        discRes,
        vouchRes,
        banRes,
        catRes,
        vapidRes,
        subsRes,
        localEndpoint,
        themeRes,
        mcRes,
        hiveAdminRes,
        hiveSaleRes,
    ] = await Promise.allSettled([
        apiGet("/api/accounts?includeArchived=true"),
        apiGet("/api/admin/maintenance"),
        apiGet("/api/vouchers/status"),
        apiGet("/api/vouchers"),
        apiGet("/api/banners/admin"),
        apiGet("/api/catalog"),
        apiGet("/api/admin/push/vapid-public-key"),
        apiGet("/api/admin/push/subscriptions"),
        detectLocalPushEndpoint(),
        apiGet("/api/admin/theme"),
        apiGet("/api/admin/catalog/minecoins"),
        apiGet("/api/admin/catalog/hive"),
        apiGet("/api/admin/hive-sale"),
    ]);

    const { state } = ctx;
    if (accRes.status === "fulfilled") {
        state.accounts = Array.isArray(accRes.value.accounts) ? accRes.value.accounts : [];
        state.accountsSummary = {
            totalTokens: Number(accRes.value.totalTokens) || 0,
            totalCostumeTokens: Number(accRes.value.totalCostumeTokens) || 0,
            archivedCount: Number(accRes.value.archivedCount) || 0,
        };
    }
    if (maintRes.status === "fulfilled") {
        state.maintenance = maintRes.value.maintenance || { active: false, reason: null };
    }
    if (discRes.status === "fulfilled") {
        state.globalDiscount = Number(discRes.value.discountPercent) || 0;
    }
    if (vouchRes.status === "fulfilled") {
        state.vouchers = Array.isArray(vouchRes.value.vouchers) ? vouchRes.value.vouchers : [];
    }
    if (banRes.status === "fulfilled") {
        state.banners = Array.isArray(banRes.value.banners) ? banRes.value.banners : [];
    }
    if (catRes.status === "fulfilled") {
        state.catalogItems = Array.isArray(catRes.value.items) ? catRes.value.items : [];
    }
    if (vapidRes.status === "fulfilled") {
        state.vapid = {
            publicKey: vapidRes.value.publicKey || "",
            configured: Boolean(vapidRes.value.configured),
        };
    }
    if (subsRes.status === "fulfilled") {
        state.pushSubscriptions = Array.isArray(subsRes.value.subscriptions) ? subsRes.value.subscriptions : [];
    }
    if (localEndpoint.status === "fulfilled") {
        state.localPushEndpoint = localEndpoint.value;
    }
    if (themeRes.status === "fulfilled") {
        state.storefrontTheme = themeRes.value.theme || { event: "default", fxEnabled: true, updatedAt: null };
    }
    if (mcRes.status === "fulfilled") {
        state.minecoinProducts = Array.isArray(mcRes.value.products) ? mcRes.value.products : [];
        state.minecoinsError = null;
    } else {
        state.minecoinsError = mcRes.reason?.message || "Failed loading Minecoins catalog";
    }
    if (hiveAdminRes.status === "fulfilled") {
        state.adminHiveItems = Array.isArray(hiveAdminRes.value.items) ? hiveAdminRes.value.items : [];
        state.adminHiveSummary = hiveAdminRes.value.summary || null;
        state.adminHiveError = null;
    } else {
        state.adminHiveError = hiveAdminRes.reason?.message || "Failed loading Hive catalog";
    }
    if (hiveSaleRes.status === "fulfilled" && hiveSaleRes.value?.hiveSale && !state.hiveEventSaleDirty) {
        state.hiveEventSale = hiveSaleRes.value.hiveSale;
    }
}

function renderAccountsCard(state) {
    const showArchived = Boolean(state.showArchivedAccounts);
    const visibleAccounts = state.accounts.filter((a) =>
        showArchived ? true : a.status !== "RETIRED" && a.status !== "BANNED"
    );
    const accPaged = paginateItems(visibleAccounts, state.accountsPage || 1, 10);
    state.accountsPage = accPaged.page;
    const totalTokens = state.accountsSummary?.totalTokens ?? 0;
    const totalCostumeTokens =
        state.accountsSummary?.totalCostumeTokens ??
        (state.accounts || [])
            .filter((a) => a.status !== "RETIRED" && a.status !== "BANNED")
            .reduce((s, a) => s + (Number(a.costumeTokens) || 0), 0);
    const archivedCount = state.accountsSummary?.archivedCount ?? 0;

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${fmtNum(totalTokens)} tok</strong>
              ${totalCostumeTokens > 0 ? `&middot; <strong class="mono" style="color:var(--accent-text);">${fmtNum(totalCostumeTokens)} costume tok</strong>` : ""}
              &middot; ${archivedCount} archived
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-refresh-accounts" class="btn btn-sm btn-secondary" ${state.accountsRefreshing ? "disabled" : ""}>
              ${state.accountsRefreshing ? "Syncing..." : "Refresh All"}
            </button>
            <button type="button" id="btn-add-account" class="btn btn-sm btn-primary">+ Add MS Account</button>
          </div>
        </div>

        <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Show Archived (Retired / Banned)</span>
          ${renderCustomSwitch({ id: "switch-show-archived", checked: showArchived, label: "Show Archived Accounts" })}
        </div>

        ${
            accPaged.total === 0
                ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`
                : `<div data-anim-panel="accounts-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${accPaged.items
                        .map((a) => {
                            const isArchived = a.status === "RETIRED" || a.status === "BANNED";
                            return `
                              <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;${isArchived ? "opacity:0.78;" : ""}">
                                <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:14px;">${esc(a.gamertag)}</strong>
                                      ${statusBadge(a.status)}
                                    </div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:3px;">
                                      Synced ${esc(fmtRelativeTime(a.lastSyncedAt))}
                                    </div>
                                    ${
                                        a.statusNote
                                            ? `<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${esc(a.statusNote)}</div>`
                                            : ""
                                    }
                                  </div>
                                  <div style="text-align:right;flex-shrink:0;">
                                    <strong class="mono" style="font-size:16px;color:var(--accent-text);">${fmtNum(a.tokenBalance)} tok</strong>
                                    ${
                                        a.costumeTokens > 0
                                            ? `<div class="mono" style="font-size:12px;font-weight:700;color:var(--accent-text);margin-top:2px;">+${fmtNum(a.costumeTokens)} costume tok</div>`
                                            : ""
                                    }
                                  </div>
                                </div>
                                ${
                                    !isArchived
                                        ? `<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:6px;border-top:1px solid var(--border);">
                                             <button type="button" data-acc-act="refresh" data-acc-id="${esc(a.id)}" class="btn btn-sm btn-secondary">Refresh</button>
                                             <button type="button" data-acc-act="toggle" data-acc-id="${esc(a.id)}" class="btn btn-sm btn-secondary">${a.status === "DISABLED" ? "Enable" : "Disable"}</button>
                                             <button type="button" data-acc-act="retire" data-acc-id="${esc(a.id)}" class="btn btn-sm btn-warning">Archive</button>
                                             <button type="button" data-acc-act="ban" data-acc-id="${esc(a.id)}" class="btn btn-sm btn-danger">Ban</button>
                                           </div>`
                                        : `<div style="font-size:11.5px;color:var(--text-muted);">Archived ${esc(fmtDateTime(a.retiredAt))}</div>`
                                }
                              </div>
                            `;
                        })
                        .join("")}
                     </div>
                     ${renderPaginationBar({
                         page: accPaged.page,
                         totalPages: accPaged.totalPages,
                         total: accPaged.total,
                         pageSize: 10,
                         action: "accounts-page",
                         label: "accounts",
                         hideIfSingle: true,
                     })}
                   </div>`
        }
      </div>
    `;
}

function renderStoreControlsCard(state) {
    const maint = state.maintenance || { active: false, reason: null };
    const discounts = [0, 5, 10, 15, 20, 25, 30];
    const discountOpts = discounts.map((p) => ({ value: String(p), label: `${p}%` }));

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <h3 style="margin:0;font-size:15px;font-weight:800;">Store Controls &amp; Global Discount</h3>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Maintenance Mode</div>
              <div style="font-size:12px;color:var(--text-muted);">
                ${maint.active ? `Active (${esc(maint.source || "manual")})` : "Checkout live on zwush.store"}
              </div>
            </div>
            ${renderCustomSwitch({ id: "switch-maintenance", checked: Boolean(maint.active), label: "Maintenance Mode" })}
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input
              id="input-maint-reason"
              type="text"
              class="field-input"
              maxlength="240"
              value="${esc(maint.reason || "")}"
              placeholder="Optional maintenance reason shown to buyers..."
            />
            <button type="button" id="btn-save-maint-reason" class="btn btn-sm btn-secondary">Save</button>
          </div>
          ${
              maint.nextScheduledSyncAt
                  ? `<div style="font-size:11.5px;color:var(--text-muted);">Next daily catalog sync: ${esc(fmtDateTime(maint.nextScheduledSyncAt))} (${esc(maint.timezone || "UTC+7")})</div>`
                  : ""
          }
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;">Global Store Discount</span>
            <strong class="mono" style="color:var(--accent-text);">${Number(state.globalDiscount) || 0}%</strong>
          </div>
          ${renderPillGroup({
              options: discountOpts,
              value: String(state.globalDiscount || 0),
              action: "set-discount",
          })}
          <form id="form-custom-discount" style="display:flex;gap:8px;align-items:center;">
            <input id="input-custom-discount" type="number" min="0" max="90" value="${Number(state.globalDiscount) || 0}" class="field-input mono" style="max-width:120px;" />
            <button type="submit" class="btn btn-sm btn-secondary">Apply % (0–90)</button>
          </form>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" id="btn-sync-catalog" class="btn btn-secondary" style="flex:1;">Sync Hive Catalog</button>
          <button type="button" id="btn-sync-marketplace" class="btn btn-secondary" style="flex:1;">Sync Marketplace Images</button>
        </div>
      </div>
    `;
}

function renderVouchersCard(state) {
    const vPaged = paginateItems(state.vouchers || [], state.vouchersPage || 1, 10);
    state.vouchersPage = vPaged.page;
    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${vPaged.total} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${
            vPaged.total === 0
                ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>`
                : `<div data-anim-panel="vouchers-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${vPaged.items
                        .map((v) => {
                            const valLabel =
                                v.discountType === "PERCENT" ? `${v.discountValue}%` : fmtRp(v.discountValue);
                            const quota = v.maxUses ? `${v.usedCount}/${v.maxUses}` : `${v.usedCount}/∞`;
                            return `
                              <div class="recessed" style="padding:11px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                      <strong class="mono" style="font-size:13.5px;">${esc(v.code)}</strong>
                                      <span class="badge badge-accent mono">${esc(valLabel)}</span>
                                      <span class="badge ${v.active ? "badge-success" : "badge-muted"}">${v.active ? "ACTIVE" : "INACTIVE"}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
                                      Uses: ${esc(quota)}
                                      ${v.expiresAt ? ` &middot; Expires ${esc(fmtDateTime(v.expiresAt))}` : " &middot; No expiry"}
                                    </div>
                                  </div>
                                  ${renderCustomSwitch({
                                      checked: Boolean(v.active),
                                      label: `Toggle voucher ${v.code}`,
                                      action: "toggle-voucher",
                                      extraAttr: `data-voucher-code="${esc(v.code)}"`,
                                  })}
                                </div>
                                <div style="display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap;">
                                  <button type="button" data-copy-store-url="${esc(buildStorefrontShareUrl({ targetMode: "VOUCHER_ONLY", voucherCode: v.code }))}" class="btn btn-sm btn-secondary">Copy Link</button>
                                  <button type="button" data-voucher-edit="${esc(v.code)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-voucher-del="${esc(v.code)}" class="btn btn-sm btn-danger">Delete</button>
                                </div>
                              </div>
                            `;
                        })
                        .join("")}
                     </div>
                     ${renderPaginationBar({
                         page: vPaged.page,
                         totalPages: vPaged.totalPages,
                         total: vPaged.total,
                         pageSize: 10,
                         action: "vouchers-page",
                         label: "vouchers",
                         hideIfSingle: true,
                     })}
                   </div>`
        }
      </div>
    `;
}

function renderBannersCard(state) {
    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Banners</h3>
            <div style="font-size:12px;color:var(--text-muted);">${state.banners.length} promo banner(s) on storefront carousel</div>
          </div>
          <button type="button" id="btn-new-banner" class="btn btn-sm btn-primary">+ New Banner</button>
        </div>

        <!-- Banners List -->
        ${
            state.banners.length === 0
                ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No carousel banners configured yet.</div>`
                : `<div style="display:flex;flex-direction:column;gap:8px;">
                    ${state.banners
                        .map(
                            (b) => `
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${
                                      b.resolvedImageUrl
                                          ? `<img src="${esc(b.resolvedImageUrl)}" alt="${esc(b.title)}" style="width:68px;height:42px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`
                                          : ""
                                  }
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong class="truncate" style="font-size:13px;max-width:180px;">${esc(b.title)}</strong>
                                      ${b.badge ? `<span class="badge badge-accent">${esc(b.badge)}</span>` : ""}
                                      <span class="badge badge-muted mono">#${b.sortOrder}</span>
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);" class="truncate">
                                      ${esc(b.actionType)}${b.actionValue ? `: ${esc(b.actionValue)}` : ""}
                                    </div>
                                  </div>
                                </div>
                                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                                  ${renderCustomSwitch({
                                      checked: Boolean(b.enabled),
                                      label: `Toggle banner ${b.title}`,
                                      action: "toggle-banner",
                                      extraAttr: `data-banner-id="${esc(b.id)}"`,
                                  })}
                                  <button type="button" data-copy-store-url="${esc(buildStorefrontShareUrl({ targetMode: "BANNER", bannerId: b.id }))}" class="btn btn-sm btn-secondary">Link</button>
                                  <button type="button" data-banner-edit="${esc(b.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                  <button type="button" data-banner-del="${esc(b.id)}" class="btn btn-sm btn-danger">&times;</button>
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

function renderLinkGeneratorCard(state) {
    const lg = getLinkGenState(state);
    const mode = LINK_GEN_MODES.some((m) => m.value === lg.targetMode) ? lg.targetMode : "ITEM";
    const catalog = Array.isArray(state.catalogItems) ? state.catalogItems : [];
    const banners = Array.isArray(state.banners) ? state.banners : [];
    const vouchers = Array.isArray(state.vouchers) ? state.vouchers : [];

    const itemQuery = String(lg.itemSearch || "").trim().toLowerCase();
    const filteredCatalog = itemQuery
        ? catalog.filter((it) => String(it?.name || "").toLowerCase().includes(itemQuery))
        : catalog;
    const itemOpts =
        filteredCatalog.length > 0
            ? filteredCatalog.slice(0, 60).map((it) => ({
                  value: it.name,
                  label: `${it.name} (${it.tokenCost} tok)`,
              }))
            : [{ value: "", label: catalog.length === 0 ? "Catalog not loaded yet" : "No matching catalog items" }];

    const bannerOpts = [
        { value: "1", label: "First Active Banner (1)" },
        ...banners.map((b) => ({
            value: b.id,
            label: `#${b.sortOrder} · ${b.title}${b.enabled ? "" : " (DISABLED)"}`,
        })),
    ];

    const categorySet = new Set();
    for (const it of catalog) {
        const catVal = String(it?.categoryId || it?.category || "").trim().toLowerCase();
        if (catVal) categorySet.add(catVal);
    }
    const categoryOpts = [
        { value: "", label: "All Categories" },
        ...Array.from(categorySet)
            .sort()
            .map((cat) => ({ value: cat, label: cat.charAt(0).toUpperCase() + cat.slice(1) })),
    ];

    const sortedVouchers = [...vouchers].sort((a, b) => Number(Boolean(b?.active)) - Number(Boolean(a?.active)));
    const voucherOpts = [
        { value: "", label: "No voucher" },
        ...sortedVouchers.map((v) => {
            const valLabel = v.discountType === "PERCENT" ? `${v.discountValue}%` : fmtRp(v.discountValue);
            return {
                value: v.code,
                label: `${v.code} (${valLabel})${v.active ? "" : " · INACTIVE"}`,
            };
        }),
    ];
    const cleanVoucher = sanitizeVoucherCode(lg.voucherCode);
    if (cleanVoucher && !voucherOpts.some((o) => o.value === cleanVoucher)) {
        voucherOpts.push({ value: cleanVoucher, label: `${cleanVoucher} (Custom)` });
    }

    const generatedUrl = buildStorefrontShareUrl(lg);

    let modeFieldsHtml = "";
    if (mode === "ITEM") {
        modeFieldsHtml = `
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Filter Catalog Items</span>
              <input id="lg-item-search" type="search" class="field-input" value="${esc(lg.itemSearch || "")}" placeholder="Search item name..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Pick Catalog Item</span>
              ${renderCustomSelect({
                  id: "lg-item-select",
                  options: itemOpts,
                  value: lg.itemName || itemOpts[0]?.value || "",
                  action: "lg-set-item",
                  placeholder: "Choose catalog item...",
              })}
            </div>
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Target Item Query (?item=)</span>
            <input id="lg-item-input" type="text" class="field-input" value="${esc(lg.itemName || "")}" placeholder="Exact item name, #01, or slug (e.g. Hive+ Rank)" />
          </label>
        `;
    } else if (mode === "EVENT_SALE") {
        const activeSale = state.hiveSale && state.hiveSale.active ? state.hiveSale : null;
        modeFieldsHtml = `
          <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);line-height:1.5;">
            Langsung arahkan pengunjung ke <strong>Etalase Diskon Event (Double Discount)</strong> di <strong>zwush.store</strong> dengan efek spotlight glow${
                activeSale?.name ? ` (Event aktif: <strong>${esc(activeSale.name)}</strong>)` : ""
            }. Jika event diskon sedang tidak aktif, otomatis diarahkan ke katalog. Bisa digabung dengan kode voucher global di bawah.
          </div>
        `;
    } else if (mode === "BANNER") {
        modeFieldsHtml = `
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Target Promo Banner Slide</span>
            ${renderCustomSelect({
                id: "lg-banner-select",
                options: bannerOpts,
                value: lg.bannerId || "1",
                action: "lg-set-banner",
            })}
          </div>
        `;
    } else if (mode === "CATEGORY") {
        modeFieldsHtml = `
          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Category</span>
              ${renderCustomSelect({
                  id: "lg-category-select",
                  options: categoryOpts,
                  value: lg.category || "",
                  action: "lg-set-category",
              })}
            </div>
            <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
              <span>Search Filter (?q=)</span>
              <input id="lg-search-input" type="search" class="field-input" value="${esc(lg.searchQuery || "")}" placeholder="Optional keyword..." />
            </label>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <span style="font-size:12px;font-weight:700;">Sort Order</span>
              ${renderCustomSelect({
                  id: "lg-sort-select",
                  options: LINK_GEN_SORT_OPTIONS,
                  value: lg.sort || "",
                  action: "lg-set-sort",
              })}
            </div>
          </div>
        `;
    } else {
        modeFieldsHtml = `
          <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
            Shows a floating voucher notice banner at the top of <strong>zwush.store</strong> and auto-applies the promo code as soon as the buyer picks any item.
          </div>
        `;
    }

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Link Generator</h3>
            <div style="font-size:12px;color:var(--text-muted);">Build shareable zwush.store deep-links with spotlight glow, promo banner &amp; voucher autofill</div>
          </div>
          <button type="button" id="btn-lg-reset" class="btn btn-sm btn-ghost">Reset</button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-linkgen-mode">
          ${renderPillGroup({
              options: LINK_GEN_MODES,
              value: mode,
              action: "lg-mode",
          })}
        </div>

        ${modeFieldsHtml}

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Autofill Promo Voucher</span>
            ${renderCustomSelect({
                id: "lg-voucher-select",
                options: voucherOpts,
                value: cleanVoucher,
                action: "lg-set-voucher",
            })}
          </div>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Or Custom Voucher Code (?voucher=)</span>
            <input id="lg-voucher-input" type="text" class="field-input mono" maxlength="32" value="${esc(lg.voucherCode || "")}" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
          </label>
        </div>

        ${
            mode === "ITEM"
                ? `<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Auto-Open Checkout Modal</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Adds &amp;checkout=1 to open QRIS checkout right after spotlighting</div>
                     </div>
                     ${renderCustomSwitch({
                         id: "lg-switch-checkout",
                         checked: Boolean(lg.openCheckout),
                         label: "Auto-Open Checkout Modal",
                     })}
                   </div>`
                : ""
        }

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Shareable Storefront URL</div>
          <div id="lg-url-preview" class="mono" style="font-size:12.5px;font-weight:700;color:var(--accent-text);word-break:break-all;user-select:all;">${esc(generatedUrl)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" id="btn-lg-copy" class="btn btn-sm btn-primary">Copy Link</button>
            <a id="btn-lg-open" href="${esc(generatedUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Open Preview &rarr;</a>
          </div>
        </div>
      </div>
    `;
}

function renderSecurityAndPushCards(state) {
    const theme = getTheme();
    const vapid = state.vapid || { configured: false, publicKey: "" };
    const pushSupported =
        typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window;
    const isThisDeviceSubscribed = Boolean(state.localPushEndpoint);

    return `
      <div class="grid-2">
        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;">Admin Security &amp; Theme</h3>
              <div style="font-size:12px;color:var(--text-muted);">4–8 digit PIN session (30-day sliding cookie)</div>
            </div>
            <button type="button" id="btn-logout-vault" class="btn btn-sm btn-danger">Lock Vault</button>
          </div>

          <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div>
              <div style="font-size:13px;font-weight:700;">Light Theme</div>
              <div style="font-size:11.5px;color:var(--text-muted);">Matches zwush-web dark/light tokens</div>
            </div>
            ${renderCustomSwitch({ id: "switch-store-theme", checked: theme === "light", label: "Light Theme" })}
          </div>

          <form id="form-change-pin" style="display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12.5px;font-weight:700;">Change Admin PIN</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;">
              <input id="pin-current" type="password" inputmode="numeric" minlength="4" maxlength="8" placeholder="Current PIN" class="field-input mono" required />
              <input id="pin-next" type="password" inputmode="numeric" minlength="4" maxlength="8" placeholder="New PIN (4–8)" class="field-input mono" required />
              <input id="pin-confirm" type="password" inputmode="numeric" minlength="4" maxlength="8" placeholder="Confirm PIN" class="field-input mono" required />
            </div>
            <button type="submit" id="btn-change-pin" class="btn btn-primary">Update Admin PIN</button>
          </form>
        </div>

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <h3 style="margin:0;font-size:15px;font-weight:800;">Native Web Push (VAPID)</h3>
              <div style="font-size:12px;color:var(--text-muted);">
                ${
                    !vapid.configured
                        ? "Server VAPID keys not configured"
                        : !pushSupported
                        ? "Browser PushManager unavailable"
                        : isThisDeviceSubscribed
                        ? "This device is subscribed to push alerts"
                        : "Enable push alerts for paid, failed & refund orders"
                }
              </div>
            </div>
            ${renderCustomSwitch({
                id: "switch-push-device",
                checked: isThisDeviceSubscribed,
                label: "Toggle Push Alerts on This Device",
                disabled: !vapid.configured || !pushSupported || Boolean(state.pushBusy),
            })}
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${
                state.pushSubscriptions.length === 0
                    ? `<div class="recessed" style="padding:11px 12px;font-size:12px;color:var(--text-muted);">No subscribed devices registered yet.</div>`
                    : state.pushSubscriptions
                          .map((sub) => {
                              const isCurrent = state.localPushEndpoint && sub.endpoint === state.localPushEndpoint;
                              return `
                                <div class="recessed" style="padding:9px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong>${esc(sub.deviceLabel)}</strong>
                                      ${isCurrent ? `<span class="badge badge-success">This Device</span>` : ""}
                                    </div>
                                    <div class="truncate" style="color:var(--text-muted);max-width:240px;">
                                      Last push: ${esc(sub.lastUsedAt ? fmtRelativeTime(sub.lastUsedAt) : fmtRelativeTime(sub.createdAt))}
                                    </div>
                                  </div>
                                  <button type="button" data-push-del="${esc(sub.id)}" class="btn btn-sm btn-danger">Remove</button>
                                </div>
                              `;
                          })
                          .join("")
            }
          </div>

          <button type="button" id="btn-send-test-push" class="btn btn-secondary" ${!vapid.configured ? "disabled" : ""}>
            Send Test Push Notification
          </button>
        </div>
      </div>
    `;
}

const STOREFRONT_SEASONAL_THEMES = [
    {
        value: "default",
        label: "Default",
        icon: "🐝",
        desc: "Dark Charcoal + Hive Gold",
        swatch: "linear-gradient(90deg, #1A1D24 0%, #FECD35 55%, #16A34A 100%)",
    },
    {
        value: "christmas",
        label: "Natal",
        icon: "❄",
        desc: "Salju, Fairy Lights & Pohon Natal",
        swatch: "linear-gradient(90deg, #DC2626 0%, #FECD35 35%, #16A34A 68%, #38BDF8 100%)",
    },
    {
        value: "summer",
        label: "Summer",
        icon: "☀",
        desc: "Matahari Voxel, Palem & Tropis",
        swatch: "linear-gradient(90deg, #F59E0B 0%, #FDE047 50%, #06B6D4 100%)",
    },
    {
        value: "halloween",
        label: "Halloween",
        icon: "🎃",
        desc: "Labu, Bulan, Kelelawar & Jaring",
        swatch: "linear-gradient(90deg, #9333EA 0%, #F97316 50%, #FECD35 100%)",
    },
];

function availabilityBadgeHtml(status) {
    const normalized = String(status || "AVAILABLE").toUpperCase();
    if (normalized === "AVAILABLE") return `<span class="badge badge-success">AVAILABLE</span>`;
    if (normalized === "EXPIRED") return `<span class="badge badge-warning">EXPIRED</span>`;
    if (normalized === "SOLD_OUT") return `<span class="badge badge-danger">SOLD OUT</span>`;
    return `<span class="badge badge-muted">HIDDEN</span>`;
}

function renderStorefrontThemeCard(state) {
    const cfg = state.storefrontTheme || { event: "default", fxEnabled: true, updatedAt: null };
    const activeEvent = String(cfg.event || "default").toLowerCase();
    const fxEnabled = cfg.fxEnabled !== false;

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Storefront Seasonal Theme (zwush.store)</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Controls live seasonal decorations &amp; particle effects for all visitors via <span class="mono">/api/theme/config</span>
            </div>
          </div>
          <span class="badge badge-accent mono">${esc(activeEvent.toUpperCase())}</span>
        </div>

        <div class="theme-grid">
          ${STOREFRONT_SEASONAL_THEMES.map((t) => {
              const selected = activeEvent === t.value;
              return `
                <button
                  type="button"
                  data-sf-theme-event="${esc(t.value)}"
                  class="theme-option-card ${selected ? "is-selected" : ""}"
                  aria-pressed="${selected ? "true" : "false"}"
                >
                  <span class="theme-swatch-bar" style="background:${t.swatch};"></span>
                  <div style="display:flex;align-items:center;gap:6px;width:100%;justify-content:space-between;">
                    <strong style="font-size:13px;">${t.icon} ${esc(t.label)}</strong>
                    ${selected ? `<span class="badge badge-success" style="padding:1px 6px;font-size:10px;">LIVE</span>` : ""}
                  </div>
                  <div style="font-size:11px;color:var(--text-muted);line-height:1.35;">${esc(t.desc)}</div>
                </button>
              `;
          }).join("")}
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:13px;font-weight:700;">Seasonal Particle FX (Adaptive 1GB RAM)</div>
            <div style="font-size:11.5px;color:var(--text-muted);">
              ${fxEnabled ? "Enabled — automatically scales down on low-RAM phones" : "Disabled — static seasonal decor only"}
            </div>
          </div>
          ${renderCustomSwitch({
              id: "switch-sf-theme-fx",
              checked: fxEnabled,
              label: "Enable Storefront Particle Effects",
          })}
        </div>
      </div>
    `;
}

function renderMinecoinsManagerCard(state) {
    const products = Array.isArray(state.minecoinProducts) ? state.minecoinProducts : [];
    const activeCount = products.filter((p) => p.active && p.availabilityStatus === "AVAILABLE").length;

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Custom Minecoins Catalog</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              ${products.length} product(s) configured &middot; ${activeCount} live on <span class="mono">Top Up Minecoins</span>
            </div>
          </div>
          <button type="button" id="btn-new-minecoin" class="btn btn-sm btn-primary">+ New Minecoins</button>
        </div>

        ${
            state.minecoinsError
                ? `<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${esc(state.minecoinsError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`
                : products.length === 0
                ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No custom Minecoins products yet. Buyers see <strong>"Belum tersedia"</strong> until you add at least one product here.
                   </div>`
                : `<div style="display:flex;flex-direction:column;gap:8px;">
                    ${products
                        .map((p) => {
                            const hasDiscount = p.originalPrice > p.rupiahPrice && p.originalPrice > 0;
                            return `
                              <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
                                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                                  <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                    ${
                                        p.resolvedImageUrl
                                            ? `<img src="${esc(p.resolvedImageUrl)}" alt="${esc(p.name)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`
                                            : `<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">🪙</div>`
                                    }
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong style="font-size:13px;">${esc(p.name)}</strong>
                                        ${p.badge ? `<span class="badge badge-accent">${esc(p.badge)}</span>` : ""}
                                        ${availabilityBadgeHtml(p.availabilityStatus)}
                                        <span class="badge badge-muted mono">#${p.sortOrder}</span>
                                      </div>
                                      <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                        <span class="mono">${fmtNum(p.minecoinAmount)} MC</span> &middot;
                                        <strong class="mono" style="color:var(--success);">${fmtRp(p.rupiahPrice)}</strong>
                                        ${hasDiscount ? `<span class="mono" style="text-decoration:line-through;opacity:0.7;margin-left:4px;">${fmtRp(p.originalPrice)}</span>` : ""}
                                      </div>
                                    </div>
                                  </div>
                                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                                    ${renderCustomSwitch({
                                        checked: Boolean(p.active && p.availabilityStatus === "AVAILABLE"),
                                        label: `Toggle Minecoins ${p.name}`,
                                        action: "toggle-minecoin",
                                        extraAttr: `data-mc-id="${esc(p.id)}"`,
                                    })}
                                    <button type="button" data-mc-edit="${esc(p.id)}" class="btn btn-sm btn-secondary">Edit</button>
                                    <button type="button" data-mc-del="${esc(p.id)}" class="btn btn-sm btn-danger">&times;</button>
                                  </div>
                                </div>
                              </div>
                            `;
                        })
                        .join("")}
                   </div>`
        }
      </div>
    `;
}

function renderHiveCatalogArchiveCard(state) {
    const allItems = Array.isArray(state.adminHiveItems) ? state.adminHiveItems : [];
    const summary = state.adminHiveSummary || {
        total: allItems.length,
        active: allItems.filter((i) => i.active && i.availabilityStatus === "AVAILABLE").length,
        expired: allItems.filter((i) => i.availabilityStatus === "EXPIRED").length,
        soldOut: allItems.filter((i) => i.availabilityStatus === "SOLD_OUT").length,
        hidden: allItems.filter((i) => i.availabilityStatus === "HIDDEN").length,
        customized: allItems.filter((i) => i.hasCustomImage || i.customName || i.customCategory || i.customNote).length,
    };

    const filter = state.hiveCatalogFilter || "ALL";
    const query = String(state.hiveCatalogSearch || "").trim().toLowerCase();
    const limit = Number(state.hiveCatalogLimit) || 24;

    const filtered = allItems.filter((item) => {
        if (filter === "AVAILABLE" && !(item.active && item.availabilityStatus === "AVAILABLE")) return false;
        if (filter === "EXPIRED" && item.availabilityStatus !== "EXPIRED") return false;
        if (filter === "SOLD_OUT" && item.availabilityStatus !== "SOLD_OUT") return false;
        if (filter === "HIDDEN" && item.availabilityStatus !== "HIDDEN") return false;
        if (filter === "CUSTOMIZED" && !(item.hasCustomImage || item.customName || item.customCategory || item.customNote)) {
            return false;
        }
        if (query) {
            const hay = `${item.name} ${item.displayName || ""} ${item.category} ${item.effectiveCategory || ""} ${item.customNote || ""}`.toLowerCase();
            if (!hay.includes(query)) return false;
        }
        return true;
    });

    const paged = paginateItems(filtered, state.hiveCatalogPage || 1, 10);
    state.hiveCatalogPage = paged.page;
    const visible = paged.items;
    const filterOpts = [
        { value: "ALL", label: `All (${summary.total})` },
        { value: "AVAILABLE", label: `Live (${summary.active})` },
        { value: "EXPIRED", label: `Expired (${summary.expired})` },
        { value: "SOLD_OUT", label: `Sold Out (${summary.soldOut})` },
        { value: "HIDDEN", label: `Hidden (${summary.hidden})` },
        { value: "CUSTOMIZED", label: `Customized (${summary.customized})` },
    ];

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Hive Catalog Archive &amp; Item Customizer</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Removed Hive items stay archived as <strong>EXPIRED</strong> (hidden on storefront, kept for documentation). Customize images, names, or status safely across syncs.
            </div>
          </div>
          <span class="badge badge-muted mono">${filtered.length} matching</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input
            id="input-hive-catalog-search"
            type="search"
            class="field-input"
            value="${esc(state.hiveCatalogSearch || "")}"
            placeholder="Search Hive item name, category, or note..."
            style="flex:1;min-width:200px;"
          />
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-archive-status">
          ${renderPillGroup({
              options: filterOpts,
              value: filter,
              action: "hive-cat-filter",
          })}
        </div>

        ${
            state.adminHiveError
                ? `<div style="padding:11px 12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">
                     ${esc(state.adminHiveError)} — pastikan container <span class="mono">zwush-core</span> di VPS sudah ter-update.
                   </div>`
                : visible.length === 0
                ? `<div data-anim-panel="hive-archive-list" class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No Hive items match this filter.
                   </div>`
                : `<div data-anim-panel="hive-archive-list" style="display:flex;flex-direction:column;gap:10px;">
                     <div style="display:flex;flex-direction:column;gap:8px;">
                    ${visible
                        .map((item) => {
                            const hasOverride = Boolean(item.hasCustomImage || item.customName || item.customCategory || item.customNote);
                            return `
                              <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;${!item.active ? "opacity:0.84;" : ""}">
                                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                                  ${
                                      item.resolvedImageUrl
                                          ? `<img src="${esc(item.resolvedImageUrl)}" alt="${esc(item.displayName)}" style="width:52px;height:38px;object-fit:cover;border-radius:8px;border:1px solid var(--border);flex-shrink:0;" />`
                                          : `<div style="width:52px;height:38px;border-radius:8px;border:1px solid var(--border);background:var(--bg-elevated);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;">🐝</div>`
                                  }
                                  <div style="min-width:0;">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                      <strong style="font-size:13px;">${esc(item.displayName)}</strong>
                                      ${availabilityBadgeHtml(item.availabilityStatus)}
                                      ${hasOverride ? `<span class="badge badge-accent">CUSTOM</span>` : ""}
                                    </div>
                                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                      ${item.customName ? `<span class="mono">Hive: ${esc(item.name)}</span> &middot; ` : ""}
                                      <span>${esc(item.effectiveCategory)}</span> &middot;
                                      <span class="mono">${fmtNum(item.tokenCost)} tok</span> &middot;
                                      <span class="mono">${fmtRp(item.rupiahPrice)}</span>
                                      ${item.soldCount > 0 ? ` &middot; ${fmtNum(item.soldCount)} sold` : ""}
                                    </div>
                                    ${
                                        item.deactivatedAt && item.availabilityStatus === "EXPIRED"
                                            ? `<div style="font-size:11px;color:var(--warning);margin-top:2px;">Archived ${esc(fmtDateTime(item.deactivatedAt))}</div>`
                                            : ""
                                    }
                                    ${
                                        item.customNote
                                            ? `<div style="font-size:11px;color:var(--text-secondary);margin-top:2px;">Note: ${esc(item.customNote)}</div>`
                                            : ""
                                    }
                                  </div>
                                </div>
                                <button type="button" data-hive-item-edit="${esc(item.id)}" class="btn btn-sm btn-secondary" style="flex-shrink:0;">Customize</button>
                              </div>
                            `;
                        })
                        .join("")}
                     </div>
                     ${renderPaginationBar({
                         page: paged.page,
                         totalPages: paged.totalPages,
                         total: paged.total,
                         pageSize: 10,
                         action: "hive-cat-page",
                         label: "items",
                         hideIfSingle: true,
                     })}
                   </div>`
        }
      </div>
    `;
}

function formatLogUptime(sec) {
    const total = Math.max(0, Math.floor(Number(sec) || 0));
    const d = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m ${total % 60}s`;
}

function formatLogLineHtml(entry) {
    const lvl = String(entry.level || "info").toLowerCase();
    const color =
        lvl === "error"
            ? "#f87171"
            : lvl === "warn"
            ? "#fbbf24"
            : "#94a3b8";
    const badgeBg =
        lvl === "error"
            ? "rgba(239,68,68,0.16)"
            : lvl === "warn"
            ? "rgba(245,158,11,0.16)"
            : "rgba(56,189,248,0.12)";
    const badgeColor =
        lvl === "error"
            ? "#fca5a5"
            : lvl === "warn"
            ? "#fcd34d"
            : "#7dd3fc";
    let timeStr = "";
    try {
        const dt = new Date(entry.timestamp);
        timeStr = dt.toLocaleTimeString("en-GB", { hour12: false });
    } catch {
        timeStr = String(entry.timestamp || "").slice(11, 19);
    }
    return `<div style="display:flex;gap:8px;align-items:flex-start;padding:2px 0;border-bottom:1px solid rgba(255,255,255,0.04);line-height:1.45;">
      <span style="color:#64748b;flex-shrink:0;user-select:none;">${esc(timeStr)}</span>
      <span style="padding:0 5px;border-radius:4px;background:${badgeBg};color:${badgeColor};font-weight:700;font-size:10px;text-transform:uppercase;flex-shrink:0;margin-top:1px;">${esc(lvl)}</span>
      <span style="color:${lvl === "info" ? "#e2e8f0" : color};white-space:pre-wrap;word-break:break-word;flex:1;">${esc(entry.message || "")}</span>
    </div>`;
}

function renderServerLogsCard(state) {
    const logs = Array.isArray(state.serverLogs) ? state.serverLogs : [];
    const level = state.serverLogsLevel || "all";
    const query = (state.serverLogsQuery || "").trim().toLowerCase();
    const live = Boolean(state.serverLogsLive);
    const meta = state.serverLogsMeta || null;

    const filtered = logs.filter((entry) => {
        if (level !== "all" && String(entry.level || "info").toLowerCase() !== level) return false;
        if (query && !String(entry.message || "").toLowerCase().includes(query)) return false;
        return true;
    });

    const levelOptions = [
        { value: "all", label: `All (${logs.length})` },
        { value: "info", label: "Info" },
        { value: "warn", label: "Warn" },
        { value: "error", label: "Error" },
    ];

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">Live Server Logs (zwush-core)</h3>
              <span id="logs-live-badge" class="badge ${live ? "badge-success" : "badge-muted"}">${live ? "LIVE · 2.5s" : "PAUSED"}</span>
            </div>
            <div id="logs-meta-line" style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              ${
                  meta
                      ? `Uptime ${esc(formatLogUptime(meta.uptimeSec))} · RAM ${esc(String(meta.memoryMb ?? "-"))} MB · ${esc(String(meta.totalBuffered ?? logs.length))} lines buffered (secrets redacted)`
                      : "Authenticated live container stdout/stderr stream — no SSH needed"
              }
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" id="btn-logs-toggle-live" class="btn btn-sm ${live ? "btn-danger" : "btn-primary"}">${live ? "Pause Live" : "Start Live"}</button>
            <button type="button" id="btn-logs-refresh" class="btn btn-sm btn-secondary">Refresh</button>
            <button type="button" id="btn-logs-copy" class="btn btn-sm btn-secondary">Copy</button>
            <button type="button" id="btn-logs-clear" class="btn btn-sm btn-ghost">Clear</button>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
          <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="store-logs-level">
            ${renderPillGroup({
                options: levelOptions,
                value: level,
                action: "logs-level",
            })}
          </div>
          <input
            id="input-logs-search"
            type="search"
            class="field-input mono"
            value="${esc(state.serverLogsQuery || "")}"
            placeholder="Filter logs (e.g. gibot, error, order)..."
            style="flex:1;min-width:190px;max-width:340px;"
          />
        </div>

        ${
            state.serverLogsError
                ? `<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12px;font-weight:600;">${esc(state.serverLogsError)}</div>`
                : ""
        }

        <div
          id="server-logs-terminal"
          class="mono"
          style="background:#0d1016;border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:11.5px;max-height:360px;min-height:150px;overflow-y:auto;color:#e2e8f0;"
        >
          ${
              filtered.length === 0
                  ? `<div style="color:#64748b;padding:24px 8px;text-align:center;">${
                        state.serverLogsLoading
                            ? "Loading server logs..."
                            : logs.length === 0
                            ? 'Click "Start Live" or "Refresh" to load live zwush-core logs.'
                            : "No log lines match your filter."
                    }</div>`
                  : filtered.map(formatLogLineHtml).join("")
          }
        </div>
      </div>
    `;
}

function isoToUtcParts(iso) {
    if (!iso) return { date: "", time: "" };
    const d = new Date(iso);
    if (!Number.isFinite(d.getTime())) return { date: "", time: "" };
    const pad = (n) => String(n).padStart(2, "0");
    return {
        date: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`,
        time: `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`,
    };
}

function utcPartsToIso(dateStr, timeStr) {
    const cleanDate = String(dateStr || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) return null;
    const cleanTime = /^\d{2}:\d{2}$/.test(String(timeStr || "").trim())
        ? String(timeStr).trim()
        : "23:59";
    const [y, m, d] = cleanDate.split("-").map(Number);
    const [hh, mm] = cleanTime.split(":").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, hh, mm, 59, 0));
    return Number.isFinite(dt.getTime()) ? dt.toISOString() : null;
}

function addDaysUtcEndIso(daysFromNow) {
    const now = new Date();
    const dt = new Date(
        Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + daysFromNow, 23, 59, 59, 0)
    );
    return dt.toISOString();
}

function formatUtcWibPreview(iso) {
    if (!iso) return "Tidak ada timer (manual)";
    const d = new Date(iso);
    if (!Number.isFinite(d.getTime())) return "Format tanggal tidak valid";
    const utcFmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "UTC",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(d);
    const wibFmt = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(d);
    const expired = d.getTime() <= Date.now();
    return `${utcFmt} UTC · ${wibFmt} WIB${expired ? " (Sudah lewat)" : ""}`;
}

function renderHiveEventSaleCard(state) {
    const hs = state.hiveEventSale || {
        enabled: false,
        eventName: "Hive Event Sale",
        discountPercent: 33,
        endsAt: null,
        itemNames: [],
        itemDisplayPrices: {},
        seasonalItems: [],
        updatedAt: null,
    };
    const selectedNames = Array.isArray(hs.itemNames) ? hs.itemNames : [];
    const displayPrices = hs.itemDisplayPrices && typeof hs.itemDisplayPrices === "object" ? hs.itemDisplayPrices : {};
    const selectedSet = new Set(selectedNames.map((n) => String(n).toLowerCase()));
    const seasonalItems = Array.isArray(hs.seasonalItems) ? hs.seasonalItems : [];
    const seasonalSet = new Set(seasonalItems.map((s) => String(s?.itemName || "").toLowerCase()));

    const activeItems = (Array.isArray(state.adminHiveItems) && state.adminHiveItems.length > 0
        ? state.adminHiveItems.filter((it) => it.active)
        : Array.isArray(state.catalogItems)
        ? state.catalogItems
        : []);
    const itemByLower = new Map(activeItems.map((it) => [String(it.name || "").toLowerCase(), it]));
    const searchQ = String(state.hiveSaleSearch || "").trim().toLowerCase();
    const filteredItems = searchQ
        ? activeItems.filter((it) => String(it.name || "").toLowerCase().includes(searchQ))
        : activeItems;
    const seasonalSearchQ = String(state.hiveSeasonalSearch || "").trim().toLowerCase();
    const filteredSeasonalCandidates = seasonalSearchQ
        ? activeItems.filter((it) => String(it.name || "").toLowerCase().includes(seasonalSearchQ))
        : activeItems;

    const eventPresets = ["Hive Christmas Sale", "Block Friday Sale", "Hive Summer Sale", "Hive Halloween Sale"];
    const pctPresets = [20, 25, 33, 50];
    const seasonalLabelPresets = ["Seasonal", "Limited"];
    const salePct = Math.max(0, Math.min(80, Math.round(Number(hs.discountPercent) || 0)));
    const saleEndParts = isoToUtcParts(hs.endsAt);
    const hb = {
        enabled: false,
        badge: "EVENT PROMO",
        title: "",
        subtitle: "",
        ctaLabel: "Lihat Promo ↓",
        actionType: "EVENT_SALE",
        actionValue: "",
        countdownMode: "EVENT_SALE",
        customEndsAt: null,
        accent: "urgent",
        ...(hs.heroBanner && typeof hs.heroBanner === "object" ? hs.heroBanner : {}),
    };
    const hbCustomEndParts = isoToUtcParts(hb.customEndsAt);

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3 style="margin:0;font-size:15px;font-weight:800;">The Hive Event Discount &amp; Seasonal Items</h3>
              <span class="badge ${hs.enabled && selectedNames.length > 0 ? "badge-warning" : "badge-muted"}">
                ${hs.enabled && selectedNames.length > 0 ? `SALE LIVE · -${salePct}% (${selectedNames.length} item)` : "SALE OFF"}
              </span>
              ${
                  seasonalItems.length > 0
                      ? `<span class="badge badge-info">SEASONAL · ${seasonalItems.length} item</span>`
                      : ""
              }
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
              Satu menu untuk atur Diskon Event (auto-off &amp; auto-sync saat habis) dan Item Seasonal/Limited (penghapusan ikut auto-sync).
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            ${renderCustomSwitch({
                id: "switch-hive-sale-showcase",
                checked: hs.showShowcase !== false,
                label: "Etalase Promo",
            })}
            ${renderCustomSwitch({
                id: "switch-hive-sale-enabled",
                checked: Boolean(hs.enabled),
                label: "Enable Hive Event Sale",
            })}
          </div>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Nama Event / Promo The Hive</span>
              <input id="input-hive-sale-name" type="text" class="field-input" maxlength="80" value="${esc(hs.eventName || "Hive Event Sale")}" placeholder="e.g. Hive Christmas Sale" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${eventPresets
                  .map(
                      (p) =>
                          `<button type="button" data-hive-sale-preset-name="${esc(p)}" class="btn btn-sm btn-ghost" style="font-size:11px;padding:4px 8px;">${esc(p)}</button>`
                  )
                  .join("")}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Default Diskon Event The Hive (%)</span>
              <input id="input-hive-sale-pct" type="number" min="0" max="80" class="field-input mono" value="${salePct}" />
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${pctPresets
                  .map(
                      (pct) =>
                          `<button type="button" data-hive-sale-preset-pct="${pct}" class="btn btn-sm ${salePct === pct ? "btn-primary" : "btn-secondary"}" style="font-size:11px;padding:4px 10px;">-${pct}%</button>`
                  )
                  .join("")}
            </div>
          </div>
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:12.5px;">⏱ Waktu Berakhir Diskon Event (Countdown &amp; Auto-Sync)</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" id="btn-hive-sale-end-utc2359" class="btn btn-sm btn-secondary" style="font-size:11px;">Set 23:59 UTC (Hive)</button>
              <button type="button" data-hive-sale-end-days="3" class="btn btn-sm btn-ghost" style="font-size:11px;">+3 Hari</button>
              <button type="button" data-hive-sale-end-days="7" class="btn btn-sm btn-ghost" style="font-size:11px;">+7 Hari</button>
              ${
                  hs.endsAt
                      ? `<button type="button" id="btn-hive-sale-end-clear" class="btn btn-sm btn-ghost" style="font-size:11px;color:var(--danger);">Hapus Timer</button>`
                      : ""
              }
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <input id="input-hive-sale-end-date" type="date" class="field-input mono" style="width:165px;font-size:12px;" value="${esc(saleEndParts.date)}" />
            <input id="input-hive-sale-end-time" type="time" class="field-input mono" style="width:115px;font-size:12px;" value="${esc(saleEndParts.time || (saleEndParts.date ? "23:59" : ""))}" />
            <span class="badge badge-muted mono" style="font-size:10.5px;">UTC</span>
            <span id="hive-sale-end-preview" class="mono" style="font-size:11.5px;color:var(--text-muted);">${esc(formatUtcWibPreview(hs.endsAt))}</span>
          </div>
          <div style="font-size:11px;color:var(--text-muted);">
            The Hive selalu memakai 23:59 UTC (06:59 WIB hari berikutnya). Saat habis, promo otomatis nonaktif &amp; katalog otomatis di-sync (+2 menit) agar harga token langsung kembali normal.
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Teks Subjudul Etalase Promo (Opsional)</span>
            <input
              id="input-hive-sale-subtitle"
              type="text"
              class="field-input"
              maxlength="180"
              value="${esc(hs.showcaseSubtitle || "")}"
              placeholder="Kosongkan untuk teks default: Diskon dobel! The Hive turun {pct}%, di Zwush makin murah lagi."
            />
          </label>
          <div style="font-size:11px;color:var(--text-muted);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;">
            <span>Gunakan <code class="mono">{pct}</code> untuk otomatis isi angka diskon event. Kosongkan jika ingin pakai teks otomatis 5 bahasa.</span>
            ${
                hs.showcaseSubtitle
                    ? `<button type="button" id="btn-hive-sale-reset-subtitle" class="btn btn-sm btn-ghost" style="font-size:11px;padding:2px 8px;">Reset ke Default</button>`
                    : ""
            }
          </div>
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:12.5px;">Item Diskon Event &amp; Custom Harga Normal Display (${selectedNames.length} item)</strong>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <button type="button" id="btn-hive-sale-select-ranks" class="btn btn-sm btn-secondary" style="font-size:11px;">+ Semua Rank</button>
              <button type="button" id="btn-hive-sale-clear-items" class="btn btn-sm btn-ghost" style="font-size:11px;">Hapus Pilihan</button>
            </div>
          </div>

          ${
              selectedNames.length > 0
                  ? `<div style="display:flex;flex-direction:column;gap:8px;">
                       ${selectedNames
                           .map((name) => {
                               const matched = itemByLower.get(String(name).toLowerCase()) || null;
                               const syncedTok = matched?.tokenCost ?? null;
                               const syncedOfficial = Number(matched?.originalPrice) || 0;
                               const realSellPrice = Number(matched?.rupiahPrice) || 0;
                               const autoNormalIdr =
                                   syncedOfficial > 0 && salePct > 0 && salePct < 80
                                       ? Math.round((syncedOfficial / (1 - salePct / 100)) / 1000) * 1000
                                       : syncedOfficial;
                               const customVal =
                                   displayPrices[name] ??
                                   displayPrices[
                                       Object.keys(displayPrices).find((k) => k.toLowerCase() === name.toLowerCase()) || ""
                                   ] ??
                                   "";
                               return `
                                 <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="min-width:160px;flex:1;">
                                     <div style="font-size:12.5px;font-weight:800;">⚡ ${esc(name)}</div>
                                     <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                       ${syncedTok !== null ? `Synced: ${syncedTok} tok · ` : ""}${realSellPrice > 0 ? `Real Zwush: ${fmtRp(realSellPrice)}` : "Real price from backend"}
                                     </div>
                                   </div>
                                   <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                     <label style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text-muted);">
                                       <span>Harga Normal (Rp):</span>
                                       <input
                                         type="number"
                                         min="0"
                                         step="1000"
                                         data-hive-sale-item-price="${esc(name)}"
                                         class="field-input mono"
                                         style="width:130px;padding:5px 8px;font-size:12px;"
                                         value="${customVal !== "" && Number(customVal) > 0 ? Number(customVal) : ""}"
                                         placeholder="${autoNormalIdr > 0 ? `Auto ${autoNormalIdr}` : "Auto"}"
                                       />
                                     </label>
                                     <button type="button" data-hive-sale-toggle-item="${esc(name)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                   </div>
                                 </div>
                               `;
                           })
                           .join("")}
                     </div>`
                  : `<div style="font-size:12px;color:var(--text-muted);">Belum ada item diskon event dipilih. Klik "+ Semua Rank" atau pilih dari daftar di bawah.</div>`
          }

          <input
            id="input-hive-sale-search"
            type="search"
            class="field-input"
            value="${esc(state.hiveSaleSearch || "")}"
            placeholder="Cari item Hive untuk diskon event (misal: Rank, Pet, Bundle)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow-y:auto;padding-top:2px;">
            ${
                filteredItems.length === 0
                    ? `<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>`
                    : filteredItems
                          .slice(0, 60)
                          .map((it) => {
                              const isPicked = selectedSet.has(String(it.name || "").toLowerCase());
                              return `<button type="button" data-hive-sale-toggle-item="${esc(it.name)}" class="btn btn-sm ${isPicked ? "btn-primary" : "btn-secondary"}" style="font-size:11px;padding:4px 9px;">${isPicked ? "✓ " : "+ "}${esc(it.displayName || it.name)}</button>`;
                          })
                          .join("")
            }
          </div>
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;border:1px solid rgba(56,189,248,0.22);">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <strong style="font-size:12.5px;">✦ Seasonal / Limited Items (${seasonalItems.length} item)</strong>
              <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                Tandai item terbatas (misal Bundle of Hope, December Daily Pass). Saat countdown habis, item tetap aman &amp; baru dihapus otomatis oleh auto-sync (+5m &amp; +1j) jika The Hive sudah menariknya.
              </div>
            </div>
            ${
                seasonalItems.length > 0
                    ? `<button type="button" id="btn-hive-seasonal-clear" class="btn btn-sm btn-ghost" style="font-size:11px;">Hapus Semua</button>`
                    : ""
            }
          </div>

          ${
              seasonalItems.length > 0
                  ? `<div style="display:flex;flex-direction:column;gap:8px;">
                       ${seasonalItems
                           .map((entry) => {
                               const parts = isoToUtcParts(entry.endsAt);
                               const matched = itemByLower.get(String(entry.itemName || "").toLowerCase()) || null;
                               return `
                                 <div style="display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:10px;background:var(--bg-elevated);border:1px solid var(--border);">
                                   <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
                                     <div style="min-width:150px;flex:1;">
                                       <div style="font-size:12.5px;font-weight:800;">✦ ${esc(entry.itemName)}</div>
                                       <div style="font-size:11px;color:var(--text-muted);" class="mono">
                                         ${matched ? `${matched.tokenCost} tok · Aktif di katalog` : "Tidak aktif / belum di katalog"}
                                       </div>
                                     </div>
                                     <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                       <input
                                         type="text"
                                         maxlength="40"
                                         data-seasonal-label="${esc(entry.itemName)}"
                                         class="field-input"
                                         style="width:115px;padding:4px 8px;font-size:11.5px;"
                                         value="${esc(entry.label || "Seasonal")}"
                                         placeholder="Seasonal"
                                       />
                                       ${seasonalLabelPresets
                                           .map(
                                               (lbl) =>
                                                   `<button type="button" data-seasonal-preset-label="${esc(entry.itemName)}" data-preset-val="${esc(lbl)}" class="btn btn-sm ${entry.label === lbl ? "btn-primary" : "btn-ghost"}" style="font-size:10.5px;padding:3px 7px;">${esc(lbl)}</button>`
                                           )
                                           .join("")}
                                       <button type="button" data-seasonal-toggle-item="${esc(entry.itemName)}" class="btn btn-sm btn-ghost" style="padding:4px 8px;color:var(--danger);">&times;</button>
                                     </div>
                                   </div>
                                   <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                                     <input type="date" data-seasonal-end-date="${esc(entry.itemName)}" class="field-input mono" style="width:155px;padding:4px 8px;font-size:11.5px;" value="${esc(parts.date)}" />
                                     <input type="time" data-seasonal-end-time="${esc(entry.itemName)}" class="field-input mono" style="width:105px;padding:4px 8px;font-size:11.5px;" value="${esc(parts.time || (parts.date ? "23:59" : ""))}" />
                                     <span class="badge badge-muted mono" style="font-size:10px;">UTC</span>
                                     <button type="button" data-seasonal-utc2359="${esc(entry.itemName)}" class="btn btn-sm btn-secondary" style="font-size:10.5px;padding:3px 8px;">23:59 UTC</button>
                                     ${
                                         hs.endsAt
                                             ? `<button type="button" data-seasonal-copy-event-end="${esc(entry.itemName)}" class="btn btn-sm btn-ghost" style="font-size:10.5px;padding:3px 8px;">Ikut Event</button>`
                                             : ""
                                     }
                                     ${
                                         entry.endsAt
                                             ? `<button type="button" data-seasonal-clear-end="${esc(entry.itemName)}" class="btn btn-sm btn-ghost" style="font-size:10.5px;padding:3px 7px;color:var(--danger);">× Timer</button>`
                                             : ""
                                     }
                                   </div>
                                   <div class="mono" data-seasonal-preview="${esc(entry.itemName)}" style="font-size:11px;color:var(--text-muted);">
                                     ${esc(formatUtcWibPreview(entry.endsAt))}
                                   </div>
                                 </div>
                               `;
                           })
                           .join("")}
                     </div>`
                  : `<div style="font-size:12px;color:var(--text-muted);">Belum ada item seasonal ditandai. Cari item di bawah untuk menandai sebagai Seasonal / Limited.</div>`
          }

          <input
            id="input-hive-seasonal-search"
            type="search"
            class="field-input"
            value="${esc(state.hiveSeasonalSearch || "")}"
            placeholder="Cari item seasonal (misal: Bundle of Hope, Daily Pass, Winterfest)..."
          />

          <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow-y:auto;padding-top:2px;">
            ${
                filteredSeasonalCandidates.length === 0
                    ? `<span style="font-size:12px;color:var(--text-muted);">Tidak ada item yang cocok.</span>`
                    : filteredSeasonalCandidates
                          .slice(0, 60)
                          .map((it) => {
                              const isPicked = seasonalSet.has(String(it.name || "").toLowerCase());
                              return `<button type="button" data-seasonal-toggle-item="${esc(it.name)}" class="btn btn-sm ${isPicked ? "btn-primary" : "btn-secondary"}" style="font-size:11px;padding:4px 9px;">${isPicked ? "✦ " : "+ "}${esc(it.displayName || it.name)}</button>`;
                          })
                          .join("")
            }
          </div>
        </div>

        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;border:1px solid rgba(244,63,94,0.28);">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div>
              <strong style="font-size:12.5px;">📣 Banner Atas Hero (Custom Announcement)</strong>
              <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                Atur teks, badge, timer, warna aksen, dan tujuan klik (bisa ke Diskon Dobel, Item Limited, Item tertentu, atau Kategori).
              </div>
            </div>
            ${renderCustomSwitch({
                id: "switch-hero-banner-enabled",
                checked: Boolean(hb.enabled),
                label: "Tampilkan",
            })}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" data-hero-banner-preset="sale" class="btn btn-sm btn-secondary" style="font-size:11px;padding:4px 9px;">⚡ Isi Cepat: Diskon Dobel</button>
            <button type="button" data-hero-banner-preset="limited" class="btn btn-sm btn-secondary" style="font-size:11px;padding:4px 9px;">✦ Isi Cepat: Item Limited</button>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;">
              <span>Badge Kecil (opsional)</span>
              <input id="input-hero-banner-badge" type="text" class="field-input" maxlength="32" value="${esc(hb.badge || "")}" placeholder="e.g. DISKON DOBEL / LIMITED / LUNAR EVENT" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;">
              <span>Teks Tombol CTA</span>
              <input id="input-hero-banner-cta" type="text" class="field-input" maxlength="48" value="${esc(hb.ctaLabel || "")}" placeholder="e.g. Lihat Item Promo ↓" />
            </label>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;">
            <span>Judul Banner</span>
            <input id="input-hero-banner-title" type="text" class="field-input" maxlength="120" value="${esc(hb.title || "")}" placeholder="e.g. Hive Christmas Sale -33% + Diskon Zwush!" />
          </label>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:11.5px;font-weight:700;">
            <span>Subjudul / Keterangan (opsional)</span>
            <input id="input-hero-banner-subtitle" type="text" class="field-input" maxlength="200" value="${esc(hb.subtitle || "")}" placeholder="e.g. Promo terbatas! Amankan sebelum event berakhir." />
          </label>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;">Saat Tombol Diklik, Scroll Ke:</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${[
                  { id: "EVENT_SALE", label: "⚡ Etalase Diskon Dobel" },
                  { id: "LIMITED", label: "✦ Daftar Item Limited" },
                  { id: "ITEM", label: "🎯 Item Tertentu" },
                  { id: "CATEGORY", label: "📂 Kategori Tertentu" },
              ]
                  .map(
                      (opt) =>
                          `<button type="button" data-hero-banner-action="${opt.id}" class="btn btn-sm ${hb.actionType === opt.id ? "btn-primary" : "btn-secondary"}" style="font-size:11px;padding:4px 9px;">${opt.label}</button>`
                  )
                  .join("")}
            </div>
            ${
                hb.actionType === "ITEM" || hb.actionType === "CATEGORY"
                    ? `<input id="input-hero-banner-action-val" type="text" class="field-input" maxlength="140" value="${esc(hb.actionValue || "")}" placeholder="${hb.actionType === "ITEM" ? "Nama persis item (misal: Bundle of Hope 2026)" : "ID kategori (rank, bundle, pet, mount, costume, hat, backbling, lainnya)"}" />`
                    : ""
            }
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;">Sumber Countdown Timer</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${[
                  { id: "EVENT_SALE", label: "Ikut Event Sale" },
                  { id: "NEAREST_LIMITED", label: "Ikut Item Terbatas Terdekat" },
                  { id: "CUSTOM", label: "Custom Tanggal/Jam UTC" },
                  { id: "NONE", label: "Tanpa Timer" },
              ]
                  .map(
                      (opt) =>
                          `<button type="button" data-hero-banner-cdmode="${opt.id}" class="btn btn-sm ${hb.countdownMode === opt.id ? "btn-primary" : "btn-secondary"}" style="font-size:11px;padding:4px 9px;">${opt.label}</button>`
                  )
                  .join("")}
            </div>
            ${
                hb.countdownMode === "CUSTOM"
                    ? `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                         <input id="input-hero-banner-end-date" type="date" class="field-input mono" style="width:155px;padding:4px 8px;font-size:11.5px;" value="${esc(hbCustomEndParts.date)}" />
                         <input id="input-hero-banner-end-time" type="time" class="field-input mono" style="width:105px;padding:4px 8px;font-size:11.5px;" value="${esc(hbCustomEndParts.time || (hbCustomEndParts.date ? "23:59" : ""))}" />
                         <span class="badge badge-muted mono" style="font-size:10px;">UTC</span>
                         <span id="hero-banner-end-preview" class="mono" style="font-size:11px;color:var(--text-muted);">${esc(formatUtcWibPreview(hb.customEndsAt))}</span>
                       </div>`
                    : ""
            }
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;">Warna Aksen Banner</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${[
                  { id: "urgent", label: "🔴 Urgent Merah" },
                  { id: "sale", label: "🟡 Promo Emas" },
                  { id: "theme", label: "🎨 Ikut Tema Aktif" },
              ]
                  .map(
                      (opt) =>
                          `<button type="button" data-hero-banner-accent="${opt.id}" class="btn btn-sm ${hb.accent === opt.id ? "btn-primary" : "btn-secondary"}" style="font-size:11px;padding:4px 9px;">${opt.label}</button>`
                  )
                  .join("")}
            </div>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--text-muted);">
            Banner yang mengarah ke Etalase Promo atau item di atas otomatis menampilkan countdown di zwush.store.
          </span>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${
                state.hiveEventSaleDirty
                    ? `<span class="badge badge-warning" style="font-size:10.5px;">Belum disimpan</span>
                       <button type="button" id="btn-discard-hive-sale" class="btn btn-sm btn-ghost">Batal</button>`
                    : ""
            }
            <button type="button" id="btn-save-hive-sale" class="btn btn-sm btn-primary">Simpan Event &amp; Seasonal</button>
          </div>
        </div>
      </div>
    `;
}

const STORE_SUBTABS = [
    { key: "catalog", label: "Catalog & Accounts" },
    { key: "promos", label: "Theme & Promos" },
    { key: "controls", label: "Store Controls" },
    { key: "system", label: "Logs & Security" },
];

/**
 * Renders the Store & Settings management view organized into 4 focused sub-tabs.
 */
export function renderStoreView(ctx) {
    const { state } = ctx;
    const subTab = state.storeSubTab || "catalog";

    const sectionHtml =
        subTab === "promos"
            ? `
              ${renderStorefrontThemeCard(state)}
              ${renderHiveEventSaleCard(state)}
              <div class="grid-2">
                ${renderVouchersCard(state)}
                ${renderBannersCard(state)}
              </div>
              ${renderLinkGeneratorCard(state)}
            `
            : subTab === "controls"
            ? renderStoreControlsCard(state)
            : subTab === "system"
            ? `
              ${renderServerLogsCard(state)}
              ${renderSecurityAndPushCards(state)}
            `
            : `
              ${renderAccountsCard(state)}
              ${renderMinecoinsManagerCard(state)}
              ${renderHiveCatalogArchiveCard(state)}
            `;

    return `
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:18px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Store &amp; Settings</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Catalog, gift accounts, seasonal themes, promos, live Docker logs &amp; security</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${ICONS.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="subtab-strip no-scrollbar" data-scroll-preserve="store-subtabs" role="tablist" aria-label="Store sections">
          ${STORE_SUBTABS.map((t) => {
              const active = subTab === t.key;
              return `<button type="button" role="tab" aria-selected="${active ? "true" : "false"}" data-store-subtab="${t.key}" class="subtab-pill ${active ? "is-active" : ""}">${esc(t.label)}</button>`;
          }).join("")}
        </div>

        <div class="zw-subtab-panel" data-anim-panel="subtab">
          ${sectionHtml}
        </div>
      </div>
    `;
}

function openAddAccountModal(ctx) {
    openModal(
        `
        <div id="ms-login-box" style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Add Microsoft Gift Account</h3>
            <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
          </div>
          <div id="ms-login-status" style="display:flex;flex-direction:column;gap:10px;">
            <div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>
            <div style="font-size:13px;color:var(--text-secondary);">Starting headless gibot device-code flow (up to 20s)...</div>
          </div>
        </div>
        `,
        async (panel) => {
            const statusBox = panel.querySelector("#ms-login-status");
            try {
                const res = await apiPost("/api/accounts/login", {});
                if (!panel.isConnected) return;

                const verifyUrl = res.fullUrl || res.verificationUri || "https://www.microsoft.com/link";
                const proxiedUrl = typeof res.loginBrowserUrl === "string" && res.loginBrowserUrl ? res.loginBrowserUrl : "";
                statusBox.innerHTML = `
                  ${
                    proxiedUrl
                      ? `<div class="recessed" style="padding:14px;display:flex;flex-direction:column;gap:10px;border:1px solid var(--accent-border);">
                          <div style="font-size:12px;color:var(--accent-text);font-weight:800;letter-spacing:0.04em;">PROXIED VPS BROWSER (RECOMMENDED)</div>
                          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.45;">
                            Opens a remote browser on your VPS routed through the same residential proxy so your personal phone/PC IP is never exposed to Microsoft.
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;">
                            <a href="${esc(proxiedUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="flex:1;text-align:center;">Open Proxied Login Browser &rarr;</a>
                            <button type="button" id="btn-copy-proxied-url" class="btn btn-secondary">Copy Proxied Link</button>
                          </div>
                        </div>`
                      : ""
                  }
                  <div class="recessed" style="padding:14px;text-align:center;display:flex;flex-direction:column;gap:10px;">
                    <div style="font-size:12px;color:var(--text-muted);font-weight:700;">DEVICE CODE</div>
                    <div class="mono" style="font-size:26px;font-weight:900;letter-spacing:0.14em;color:var(--accent-text);user-select:all;">${esc(res.userCode)}</div>
                    <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                      <button type="button" id="btn-copy-device-code" class="btn btn-sm btn-secondary">Copy Code</button>
                      <a href="${esc(verifyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm ${proxiedUrl ? "btn-secondary" : "btn-primary"}">${proxiedUrl ? "Direct Microsoft Link (Exposes Own IP)" : "Open Microsoft Link &rarr;"}</a>
                    </div>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">
                    Sign in with the Minecraft gift account. Once approved, click below to refresh the account list.
                  </div>
                  <div style="display:flex;justify-content:flex-end;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                    <button type="button" id="btn-check-ms-done" class="btn btn-success">Refresh Accounts</button>
                  </div>
                `;

                panel.querySelector("#btn-copy-proxied-url")?.addEventListener("click", async () => {
                    try {
                        await navigator.clipboard.writeText(proxiedUrl);
                        showToast("Proxied login link copied", "success");
                    } catch {
                        showToast("Copy failed; open link directly", "warning");
                    }
                });

                panel.querySelector("#btn-copy-device-code")?.addEventListener("click", async () => {
                    try {
                        await navigator.clipboard.writeText(res.userCode || "");
                        showToast("Device code copied", "success");
                    } catch {
                        showToast("Copy failed; select code manually", "warning");
                    }
                });

                panel.querySelector("#btn-check-ms-done")?.addEventListener("click", async () => {
                    await loadStoreData(ctx);
                    ctx.render();
                    closeModal();
                    showToast("Accounts refreshed", "success");
                });
            } catch (err) {
                if (!panel.isConnected) return;
                statusBox.innerHTML = `
                  <div style="padding:12px;border-radius:12px;background:var(--danger-soft);color:var(--danger);font-size:13px;font-weight:600;">
                    ${esc(err?.message || "Failed starting device-code login")}
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="button" data-modal-close class="btn btn-secondary">Close</button>
                  </div>
                `;
            }
        }
    );
}

function openVoucherModal(existingVoucher, ctx) {
    const isEdit = Boolean(existingVoucher);
    let discountType = existingVoucher?.discountType || "PERCENT";
    let active = existingVoucher ? Boolean(existingVoucher.active) : true;
    const expiryLocal = toLocalDateTimeInputValue(existingVoucher?.expiresAt);

    const html = `
      <form id="voucher-modal-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${isEdit ? `Edit Voucher ${esc(existingVoucher.code)}` : "Create New Voucher"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Voucher Code</span>
          <input id="v-code" type="text" class="field-input mono" value="${esc(existingVoucher?.code || "")}" ${isEdit ? "readonly" : "required"} minlength="3" maxlength="20" placeholder="e.g. ZWUSH10" style="text-transform:uppercase;" />
        </label>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Discount Type</span>
          <div id="v-type-pills">
            ${renderPillGroup({
                options: [
                    { value: "PERCENT", label: "Percentage (%)" },
                    { value: "FLAT", label: "Flat (Rp)" },
                ],
                value: discountType,
                action: "v-type",
            })}
          </div>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span id="v-val-label">${discountType === "PERCENT" ? "Percent (1–90)" : "Flat Amount (Rp >= 1000)"}</span>
            <input id="v-val" type="number" class="field-input mono" value="${esc(existingVoucher?.discountValue ?? 10)}" min="1" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
            <span>Max Uses (optional)</span>
            <input id="v-max" type="number" class="field-input mono" value="${existingVoucher?.maxUses ?? ""}" min="1" placeholder="Unlimited" />
          </label>
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Expires At (optional)</span>
          <input id="v-exp" type="datetime-local" class="field-input mono" value="${esc(expiryLocal)}" />
        </label>

        ${
            isEdit
                ? `<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <span style="font-size:12.5px;font-weight:700;">Voucher Active</span>
                     ${renderCustomSwitch({ id: "v-active-switch", checked: active, label: "Voucher Active" })}
                   </div>`
                : ""
        }

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="v-submit" class="btn btn-primary">${isEdit ? "Save Changes" : "Create Voucher"}</button>
        </div>
      </form>
    `;

    openModal(html, (panel) => {
        const valLabel = panel.querySelector("#v-val-label");
        wirePillGroup(panel, "v-type", (val) => {
            discountType = val;
            if (valLabel) {
                valLabel.textContent = discountType === "PERCENT" ? "Percent (1–90)" : "Flat Amount (Rp >= 1000)";
            }
        });

        panel.querySelector("#v-active-switch")?.addEventListener("click", (e) => {
            active = !active;
            e.currentTarget.setAttribute("aria-checked", active ? "true" : "false");
        });

        panel.querySelector("#voucher-modal-form")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const code = panel.querySelector("#v-code").value.trim().toUpperCase();
            const discountValue = Number(panel.querySelector("#v-val").value);
            const rawMax = panel.querySelector("#v-max").value.trim();
            const rawExp = panel.querySelector("#v-exp").value.trim();

            if (!/^[A-Za-z0-9_-]{3,20}$/.test(code)) {
                showToast("Code must be 3–20 alphanumeric, '-' or '_' chars", "error");
                return;
            }
            if (discountType === "PERCENT" && (discountValue < 1 || discountValue > 90)) {
                showToast("Percentage discount must be 1–90%", "error");
                return;
            }
            if (discountType === "FLAT" && discountValue < 1000) {
                showToast("Flat discount must be at least Rp 1.000", "error");
                return;
            }

            const payload = {
                discountType,
                discountValue,
                maxUses: rawMax ? Number(rawMax) : null,
                expiresAt: rawExp ? new Date(rawExp).toISOString() : null,
            };

            const submitBtn = panel.querySelector("#v-submit");
            submitBtn.disabled = true;
            try {
                if (isEdit) {
                    await apiPatch(`/api/vouchers/${encodeURIComponent(code)}`, { ...payload, active });
                    showToast(`Updated voucher ${code}`, "success");
                } else {
                    await apiPost("/api/vouchers", { code, ...payload });
                    showToast(`Created voucher ${code}`, "success");
                }
                closeModal();
                await loadStoreData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed saving voucher", "error");
                submitBtn.disabled = false;
            }
        });
    });
}

function openBannerModal(existingBanner, ctx) {
    const isEdit = Boolean(existingBanner);
    let actionType = existingBanner?.actionType || "NONE";
    let enabled = existingBanner ? Boolean(existingBanner.enabled) : true;
    let imageSourceMode = existingBanner?.imageUrl ? "url" : "upload";
    let uploadedImage = null;

    const actionOptions = [
        { value: "NONE", label: "None (Display only)" },
        { value: "EVENT_SALE", label: "Scroll ke Etalase Diskon Event" },
        { value: "ITEM", label: "Open Store Item" },
        { value: "CATEGORY", label: "Filter Category" },
        { value: "VOUCHER", label: "Apply Voucher Globally" },
        { value: "URL", label: "External HTTPS URL" },
    ];
    const catalogOpts = (ctx.state.catalogItems || []).map((it) => ({
        value: it.name,
        label: `${it.name} (${it.tokenCost} tok)`,
    }));
    const voucherOpts = [...(ctx.state.vouchers || [])]
        .sort((a, b) => Number(Boolean(b?.active)) - Number(Boolean(a?.active)))
        .map((v) => {
            const valLabel = v.discountType === "PERCENT" ? `${v.discountValue}%` : fmtRp(v.discountValue);
            return {
                value: v.code,
                label: `${v.code} (${valLabel})${v.active ? "" : " · INACTIVE"}`,
            };
        });
    const actionPlaceholder =
        actionType === "EVENT_SALE"
            ? "Otomatis scroll ke Etalase Diskon Event"
            : actionType === "VOUCHER"
            ? "Kode voucher global (misal: ZWUSH10)"
            : "Item name / URL / voucher";

    const html = `
      <form id="banner-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${isEdit ? "Edit Banner" : "Create Promo Banner"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Title (required)</span>
          <input id="b-title" type="text" class="field-input" maxlength="120" value="${esc(existingBanner?.title || "")}" required />
        </label>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Subtitle</span>
          <input id="b-subtitle" type="text" class="field-input" maxlength="300" value="${esc(existingBanner?.subtitle || "")}" />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge</span>
            <input id="b-badge" type="text" class="field-input" maxlength="40" value="${esc(existingBanner?.badge || "")}" placeholder="PROMO" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>CTA Label</span>
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${esc(existingBanner?.ctaLabel || "")}" placeholder="${actionType === "VOUCHER" ? "Aktifkan Voucher" : "Lihat Item Promo"}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="b-sort" type="number" min="0" max="1000" class="field-input mono" value="${existingBanner?.sortOrder ?? 0}" />
          </label>
        </div>

        <div class="grid-2">
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Type</span>
            ${renderCustomSelect({ id: "b-action-type", options: actionOptions, value: actionType, action: "set-banner-act" })}
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Action Target</span>
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${esc(existingBanner?.actionValue || "")}" placeholder="${actionPlaceholder}" ${actionType === "EVENT_SALE" || actionType === "NONE" ? "disabled" : ""} />
            ${
                catalogOpts.length > 0
                    ? `<div id="b-item-picker-wrap" style="display:${actionType === "ITEM" ? "block" : "none"};margin-top:4px;">
                         ${renderCustomSelect({
                             id: "b-item-picker",
                             options: catalogOpts,
                             value: existingBanner?.actionValue || catalogOpts[0]?.value,
                             action: "pick-banner-item",
                             placeholder: "Pick catalog item...",
                         })}
                       </div>`
                    : ""
            }
            ${
                voucherOpts.length > 0
                    ? `<div id="b-voucher-picker-wrap" style="display:${actionType === "VOUCHER" ? "block" : "none"};margin-top:4px;">
                         ${renderCustomSelect({
                             id: "b-voucher-picker",
                             options: voucherOpts,
                             value: sanitizeVoucherCode(existingBanner?.actionValue) || voucherOpts[0]?.value,
                             action: "pick-banner-voucher",
                             placeholder: "Pick global voucher...",
                         })}
                       </div>`
                    : ""
            }
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Banner Image ${isEdit ? "(leave blank to keep current)" : "(required)"}</span>
            ${renderPillGroup({
                options: [
                    { value: "upload", label: "Upload File" },
                    { value: "url", label: "HTTPS URL" },
                ],
                value: imageSourceMode,
                action: "b-img-mode",
            })}
          </div>
          <div id="b-img-upload-box" style="display:${imageSourceMode === "upload" ? "block" : "none"};">
            <input id="b-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="b-img-url-box" style="display:${imageSourceMode === "url" ? "block" : "none"};">
            <input id="b-img-url" type="url" class="field-input" maxlength="1000" value="${esc(existingBanner?.imageUrl || "")}" placeholder="https://..." />
          </div>
        </div>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Banner Enabled</span>
          ${renderCustomSwitch({ id: "b-enabled-switch", checked: enabled, label: "Banner Enabled" })}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="b-submit" class="btn btn-primary">${isEdit ? "Save Banner" : "Create Banner"}</button>
        </div>
      </form>
    `;

    openModal(html, (panel) => {
        const itemPickerWrap = panel.querySelector("#b-item-picker-wrap");
        const voucherPickerWrap = panel.querySelector("#b-voucher-picker-wrap");
        const ctaInput = panel.querySelector("#b-cta");
        const actionValInput = panel.querySelector("#b-action-val");
        const uploadBox = panel.querySelector("#b-img-upload-box");
        const urlBox = panel.querySelector("#b-img-url-box");

        const cleanupSelects = wireCustomSelects(panel, (act, val) => {
            if (act === "set-banner-act") {
                actionType = val;
                if (itemPickerWrap) {
                    itemPickerWrap.style.display = actionType === "ITEM" ? "block" : "none";
                }
                if (voucherPickerWrap) {
                    voucherPickerWrap.style.display = actionType === "VOUCHER" ? "block" : "none";
                }
                if (ctaInput) {
                    ctaInput.placeholder = actionType === "VOUCHER" ? "Aktifkan Voucher" : "Lihat Item Promo";
                }
                if (actionValInput) {
                    const noTargetNeeded = actionType === "NONE" || actionType === "EVENT_SALE";
                    actionValInput.disabled = noTargetNeeded;
                    actionValInput.placeholder =
                        actionType === "EVENT_SALE"
                            ? "Otomatis scroll ke Etalase Diskon Event"
                            : actionType === "VOUCHER"
                            ? "Kode voucher global (misal: ZWUSH10)"
                            : "Item name / URL / voucher";
                    if (noTargetNeeded) {
                        actionValInput.value = "";
                    } else if (actionType === "VOUCHER" && !actionValInput.value.trim() && voucherOpts[0]?.value) {
                        actionValInput.value = voucherOpts[0].value;
                    }
                }
            } else if (act === "pick-banner-item" && actionValInput) {
                actionValInput.value = val;
            } else if (act === "pick-banner-voucher" && actionValInput) {
                actionValInput.value = sanitizeVoucherCode(val);
            }
        });

        wirePillGroup(panel, "b-img-mode", (val) => {
            imageSourceMode = val;
            if (uploadBox) uploadBox.style.display = imageSourceMode === "upload" ? "block" : "none";
            if (urlBox) urlBox.style.display = imageSourceMode === "url" ? "block" : "none";
        });

        panel.querySelector("#b-img-file")?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) {
                uploadedImage = null;
                return;
            }
            try {
                uploadedImage = await readImageFileAsBase64(file);
                showToast(`Image ready (${Math.round(file.size / 1024)} KB)`, "info");
            } catch (err) {
                uploadedImage = null;
                e.target.value = "";
                showToast(err?.message || "Invalid image", "error");
            }
        });

        panel.querySelector("#b-enabled-switch")?.addEventListener("click", (e) => {
            enabled = !enabled;
            e.currentTarget.setAttribute("aria-checked", enabled ? "true" : "false");
        });

        panel.querySelector("#banner-modal-form")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const rawActionVal = actionValInput.value.trim();
            const cleanActionVal =
                actionType === "NONE" || actionType === "EVENT_SALE"
                    ? null
                    : actionType === "VOUCHER"
                    ? sanitizeVoucherCode(rawActionVal) || null
                    : rawActionVal || null;
            const payload = {
                title: panel.querySelector("#b-title").value.trim(),
                subtitle: panel.querySelector("#b-subtitle").value.trim() || null,
                badge: panel.querySelector("#b-badge").value.trim() || null,
                ctaLabel: panel.querySelector("#b-cta").value.trim() || null,
                actionType,
                actionValue: cleanActionVal,
                sortOrder: Number(panel.querySelector("#b-sort").value) || 0,
                enabled,
            };

            if (imageSourceMode === "upload") {
                if (uploadedImage) {
                    payload.imageBase64 = uploadedImage.imageBase64;
                    payload.imageMimetype = uploadedImage.imageMimetype;
                } else if (!isEdit) {
                    showToast("Please upload a banner image or switch to HTTPS URL", "error");
                    return;
                }
            } else {
                const imgUrl = panel.querySelector("#b-img-url").value.trim();
                if (imgUrl) {
                    payload.imageUrl = imgUrl;
                } else if (!isEdit) {
                    showToast("Please enter an https:// image URL", "error");
                    return;
                }
            }

            const submitBtn = panel.querySelector("#b-submit");
            submitBtn.disabled = true;
            try {
                if (isEdit) {
                    await apiPatch(`/api/banners/${encodeURIComponent(existingBanner.id)}`, payload);
                    showToast("Banner updated", "success");
                } else {
                    await apiPost("/api/banners", payload);
                    showToast("Banner created", "success");
                }
                closeModal();
                await loadStoreData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed saving banner", "error");
                submitBtn.disabled = false;
            }
        });

        return cleanupSelects;
    });
}

async function togglePushSubscription(ctx) {
    const { state } = ctx;
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
        showToast("Web Push is not supported in this browser", "error");
        return;
    }

    state.pushBusy = true;
    ctx.render();
    try {
        const reg = await navigator.serviceWorker.ready;
        const existingSub = await reg.pushManager.getSubscription();

        if (existingSub) {
            const endpoint = existingSub.endpoint;
            await existingSub.unsubscribe();
            const match = state.pushSubscriptions.find((s) => s.endpoint === endpoint);
            if (match) {
                await apiDelete(`/api/admin/push/subscriptions/${encodeURIComponent(match.id)}`);
            }
            state.localPushEndpoint = null;
            showToast("Web Push disabled on this device", "info");
        } else {
            const permission = await Notification.requestPermission();
            if (permission !== "granted") {
                showToast("Notification permission denied by browser", "warning");
                return;
            }
            const vapidKey = state.vapid?.publicKey;
            if (!vapidKey) {
                showToast("VAPID public key is not configured on backend", "error");
                return;
            }
            const subscription = await reg.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(vapidKey),
            });
            const p256dh = arrayBufferToBase64Url(subscription.getKey("p256dh"));
            const auth = arrayBufferToBase64Url(subscription.getKey("auth"));
            await apiPost("/api/admin/push/subscribe", {
                endpoint: subscription.endpoint,
                keys: { p256dh, auth },
                deviceLabel: guessDeviceLabel(),
                userAgent: navigator.userAgent,
            });
            state.localPushEndpoint = subscription.endpoint;
            showToast("Web Push enabled on this device", "success");
        }

        await loadStoreData(ctx);
    } catch (err) {
        showToast(err?.message || "Push subscription update failed", "error");
    } finally {
        state.pushBusy = false;
        ctx.render();
    }
}

async function handleAccountAction(id, action, ctx) {
    const acc = ctx.state.accounts.find((a) => a.id === id);
    if (!acc) return;

    if (action === "refresh") {
        try {
            await apiPost(`/api/accounts/${encodeURIComponent(id)}/refresh`, {});
            showToast(`Refreshed ${acc.gamertag}`, "success");
            await loadStoreData(ctx);
            ctx.render();
        } catch (err) {
            showToast(err?.message || `Failed refreshing ${acc.gamertag}`, "error");
        }
        return;
    }

    if (action === "toggle") {
        const nextStatus = acc.status === "DISABLED" ? "ACTIVE" : "DISABLED";
        try {
            await apiPatch(`/api/accounts/${encodeURIComponent(id)}`, { status: nextStatus });
            showToast(`${acc.gamertag} set to ${nextStatus}`, "success");
            await loadStoreData(ctx);
            ctx.render();
        } catch (err) {
            showToast(err?.message || "Failed updating account status", "error");
        }
        return;
    }

    if (action === "retire") {
        openConfirmModal({
            title: `Archive ${acc.gamertag} (RETIRED)?`,
            message: "Marks this account RETIRED and safely removes its auth file if unreferenced. Historical ledger rows remain intact.",
            confirmLabel: "Archive Account",
            confirmTone: "btn-warning",
            noteLabel: "Archive Note (optional)",
            notePlaceholder: "e.g. Drained & retired",
            onConfirm: async ({ note }) => {
                await apiPost(`/api/accounts/${encodeURIComponent(id)}/retire`, note ? { note } : {});
                showToast(`${acc.gamertag} archived (RETIRED)`, "info");
                await loadStoreData(ctx);
                ctx.render();
            },
        });
        return;
    }

    if (action === "ban") {
        openConfirmModal({
            title: `Ban ${acc.gamertag} (BANNED)?`,
            message: `Marks ${acc.gamertag} BANNED, zeros its token balance (${acc.tokenBalance} tok), removes its auth file, and creates a TOKEN_WRITE_OFF ledger entry.`,
            confirmLabel: "Confirm Ban & Write-Off",
            confirmTone: "btn-danger",
            noteLabel: "Ban Reason (optional)",
            notePlaceholder: "e.g. Microsoft account suspended",
            onConfirm: async ({ note }) => {
                await apiPost(`/api/accounts/${encodeURIComponent(id)}/ban`, note ? { note } : {});
                showToast(`${acc.gamertag} marked BANNED`, "info");
                await loadStoreData(ctx);
                ctx.render();
            },
        });
    }
}

/**
 * Binds interactive events for Store & Settings after render.
 */
export function bindStoreView(rootEl, ctx) {
    const viewRoot = rootEl.querySelector("#store-view-root");
    if (!viewRoot) return () => {};

    viewRoot.querySelectorAll("[data-store-subtab]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const next = btn.getAttribute("data-store-subtab") || "catalog";
            if (next === (ctx.state.storeSubTab || "catalog")) return;
            ctx.state.storeSubTab = next;
            ctx.pushHistoryState?.();
            ctx.render();
        });
    });

    const refreshLinkGenPreview = () => {
        const lg = getLinkGenState(ctx.state);
        const nextUrl = buildStorefrontShareUrl(lg);
        const previewEl = viewRoot.querySelector("#lg-url-preview");
        if (previewEl) previewEl.textContent = nextUrl;
        const openLink = viewRoot.querySelector("#btn-lg-open");
        if (openLink) openLink.setAttribute("href", nextUrl);
    };

    const cleanupSelects = wireCustomSelects(viewRoot, (action, val) => {
        const lg = getLinkGenState(ctx.state);
        if (action === "lg-set-item") {
            lg.itemName = val || "";
            lg._itemEdited = true;
            const itemInput = viewRoot.querySelector("#lg-item-input");
            if (itemInput) itemInput.value = lg.itemName;
            refreshLinkGenPreview();
        } else if (action === "lg-set-banner") {
            lg.bannerId = val || "1";
            refreshLinkGenPreview();
        } else if (action === "lg-set-category") {
            lg.category = val || "";
            refreshLinkGenPreview();
        } else if (action === "lg-set-sort") {
            lg.sort = val || "";
            refreshLinkGenPreview();
        } else if (action === "lg-set-voucher") {
            lg.voucherCode = val || "";
            const voucherInput = viewRoot.querySelector("#lg-voucher-input");
            if (voucherInput) voucherInput.value = lg.voucherCode;
            refreshLinkGenPreview();
        }
    });

    wirePillGroup(viewRoot, "lg-mode", (val) => {
        const lg = getLinkGenState(ctx.state);
        lg.targetMode = val || "ITEM";
        ctx.render();
    });

    viewRoot.querySelector("#lg-item-search")?.addEventListener("input", (e) => {
        const lg = getLinkGenState(ctx.state);
        const selStart = e.target.selectionStart;
        const selEnd = e.target.selectionEnd;
        lg.itemSearch = e.target.value;
        ctx.render();
        const nextInput = rootEl.querySelector("#lg-item-search");
        if (nextInput) {
            nextInput.focus();
            if (selStart !== null && selEnd !== null) {
                nextInput.setSelectionRange(selStart, selEnd);
            }
        }
    });

    viewRoot.querySelector("#lg-item-input")?.addEventListener("input", (e) => {
        const lg = getLinkGenState(ctx.state);
        lg.itemName = e.target.value;
        lg._itemEdited = true;
        refreshLinkGenPreview();
    });

    viewRoot.querySelector("#lg-search-input")?.addEventListener("input", (e) => {
        const lg = getLinkGenState(ctx.state);
        lg.searchQuery = e.target.value;
        refreshLinkGenPreview();
    });

    viewRoot.querySelector("#lg-voucher-input")?.addEventListener("input", (e) => {
        const lg = getLinkGenState(ctx.state);
        lg.voucherCode = e.target.value;
        refreshLinkGenPreview();
    });

    viewRoot.querySelector("#lg-switch-checkout")?.addEventListener("click", () => {
        const lg = getLinkGenState(ctx.state);
        lg.openCheckout = !lg.openCheckout;
        ctx.render();
    });

    viewRoot.querySelector("#btn-lg-copy")?.addEventListener("click", () => {
        const url = buildStorefrontShareUrl(getLinkGenState(ctx.state));
        void copyTextSafe(url, "Storefront link copied");
    });

    viewRoot.querySelector("#btn-lg-reset")?.addEventListener("click", () => {
        ctx.state.linkGen = createDefaultLinkGenState(ctx.state);
        ctx.render();
    });

    viewRoot.querySelectorAll("[data-copy-store-url]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const url = btn.getAttribute("data-copy-store-url");
            if (url) {
                void copyTextSafe(url, "Storefront link copied");
            }
        });
    });

    viewRoot.querySelector("#btn-refresh-store")?.addEventListener("click", async () => {
        try {
            await loadStoreData(ctx);
            ctx.render();
            showToast("Store settings synced", "success");
        } catch (err) {
            showToast(err?.message || "Refresh failed", "error");
        }
    });

    viewRoot.querySelector("#btn-refresh-accounts")?.addEventListener("click", async () => {
        ctx.state.accountsRefreshing = true;
        ctx.render();
        try {
            const res = await apiPost("/api/accounts/refresh-all?includeArchived=true", {});
            showToast(`Refreshed ${res.refreshed ?? 0} account(s)${res.failed ? ` (${res.failed} failed)` : ""}`, "success");
            await loadStoreData(ctx);
        } catch (err) {
            showToast(err?.message || "Account refresh failed", "error");
        } finally {
            ctx.state.accountsRefreshing = false;
            ctx.render();
        }
    });

    viewRoot.querySelector("#btn-add-account")?.addEventListener("click", () => {
        openAddAccountModal(ctx);
    });

    viewRoot.querySelector("#switch-show-archived")?.addEventListener("click", () => {
        ctx.state.showArchivedAccounts = !ctx.state.showArchivedAccounts;
        ctx.render();
    });

    viewRoot.querySelectorAll("[data-acc-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
            void handleAccountAction(btn.getAttribute("data-acc-id"), btn.getAttribute("data-acc-act"), ctx);
        });
    });

    viewRoot.querySelector("#switch-maintenance")?.addEventListener("click", async () => {
        const nextActive = !ctx.state.maintenance?.active;
        const reason = viewRoot.querySelector("#input-maint-reason")?.value.trim() || undefined;
        try {
            const res = await apiPost("/api/admin/maintenance", { active: nextActive, reason });
            ctx.state.maintenance = res.maintenance;
            ctx.render();
            showToast(`Maintenance mode ${nextActive ? "ON" : "OFF"}`, nextActive ? "warning" : "success");
        } catch (err) {
            showToast(err?.message || "Failed updating maintenance", "error");
        }
    });

    viewRoot.querySelector("#btn-save-maint-reason")?.addEventListener("click", async () => {
        const active = Boolean(ctx.state.maintenance?.active);
        const reason = viewRoot.querySelector("#input-maint-reason")?.value.trim() || "";
        try {
            const res = await apiPost("/api/admin/maintenance", { active, reason });
            ctx.state.maintenance = res.maintenance;
            ctx.render();
            showToast("Maintenance reason saved", "success");
        } catch (err) {
            showToast(err?.message || "Failed saving reason", "error");
        }
    });

    const applyDiscount = async (percent) => {
        const pct = Math.trunc(Number(percent));
        if (!Number.isFinite(pct) || pct < 0 || pct > 90) {
            showToast("Discount must be 0% to 90%", "error");
            return;
        }
        try {
            const res = await apiPost("/api/vouchers/discount", { percent: pct });
            ctx.state.globalDiscount = Number(res.discountPercent ?? pct);
            ctx.render();
            showToast(`Global discount set to ${ctx.state.globalDiscount}%`, "success");
        } catch (err) {
            showToast(err?.message || "Failed setting discount", "error");
        }
    };

    viewRoot.querySelectorAll("[data-pill-action='set-discount']").forEach((btn) => {
        btn.addEventListener("click", () => {
            void applyDiscount(btn.getAttribute("data-pill-val"));
        });
    });

    viewRoot.querySelector("#form-custom-discount")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = viewRoot.querySelector("#input-custom-discount")?.value;
        void applyDiscount(val);
    });

    viewRoot.querySelector("#btn-sync-catalog")?.addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        try {
            const res = await apiGet("/api/catalog/sync");
            showToast(res.message || "Catalog sync started", "success");
        } catch (err) {
            showToast(err?.message || "Catalog sync failed", "error");
        } finally {
            btn.disabled = false;
        }
    });

    viewRoot.querySelector("#btn-sync-marketplace")?.addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        try {
            await apiPost("/api/catalog/sync-marketplace", {});
            showToast("Marketplace images enriched", "success");
            await loadStoreData(ctx);
            ctx.render();
        } catch (err) {
            showToast(err?.message || "Marketplace sync failed", "error");
        } finally {
            btn.disabled = false;
        }
    });

    viewRoot.querySelector("#btn-new-voucher")?.addEventListener("click", () => openVoucherModal(null, ctx));

    viewRoot.querySelectorAll("[data-voucher-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const code = btn.getAttribute("data-voucher-edit");
            const v = ctx.state.vouchers.find((x) => x.code === code);
            if (v) openVoucherModal(v, ctx);
        });
    });

    viewRoot.querySelectorAll("[data-zw-switch='toggle-voucher']").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const code = btn.getAttribute("data-voucher-code");
            const v = ctx.state.vouchers.find((x) => x.code === code);
            if (!v) return;
            try {
                await apiPatch(`/api/vouchers/${encodeURIComponent(code)}`, { active: !v.active });
                showToast(`Voucher ${code} ${!v.active ? "activated" : "deactivated"}`, "success");
                await loadStoreData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed toggling voucher", "error");
            }
        });
    });

    viewRoot.querySelectorAll("[data-voucher-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const code = btn.getAttribute("data-voucher-del");
            openConfirmModal({
                title: `Delete Voucher ${code}?`,
                message: `Permanently deletes voucher ${code} and clears its reference from past orders.`,
                confirmLabel: "Delete Voucher",
                confirmTone: "btn-danger",
                onConfirm: async () => {
                    await apiDelete(`/api/vouchers/${encodeURIComponent(code)}`);
                    showToast(`Voucher ${code} deleted`, "info");
                    await loadStoreData(ctx);
                    ctx.render();
                },
            });
        });
    });

    viewRoot.querySelector("#btn-new-banner")?.addEventListener("click", () => openBannerModal(null, ctx));

    viewRoot.querySelectorAll("[data-banner-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-banner-edit");
            const b = ctx.state.banners.find((x) => x.id === id);
            if (b) openBannerModal(b, ctx);
        });
    });

    viewRoot.querySelectorAll("[data-zw-switch='toggle-banner']").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const id = btn.getAttribute("data-banner-id");
            const b = ctx.state.banners.find((x) => x.id === id);
            if (!b) return;
            try {
                await apiPatch(`/api/banners/${encodeURIComponent(id)}`, { enabled: !b.enabled });
                showToast(`Banner "${b.title}" ${!b.enabled ? "enabled" : "disabled"}`, "success");
                await loadStoreData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed updating banner", "error");
            }
        });
    });

    viewRoot.querySelectorAll("[data-banner-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-banner-del");
            const b = ctx.state.banners.find((x) => x.id === id);
            openConfirmModal({
                title: `Delete Banner "${b?.title || id}"?`,
                message: "Removes this banner and its stored image file from the carousel.",
                confirmLabel: "Delete Banner",
                confirmTone: "btn-danger",
                onConfirm: async () => {
                    await apiDelete(`/api/banners/${encodeURIComponent(id)}`);
                    showToast("Banner deleted", "info");
                    await loadStoreData(ctx);
                    ctx.render();
                },
            });
        });
    });

    viewRoot.querySelector("#switch-store-theme")?.addEventListener("click", () => {
        setTheme(getTheme() === "light" ? "dark" : "light");
        ctx.render();
    });

    viewRoot.querySelector("#btn-logout-vault")?.addEventListener("click", () => {
        void ctx.lockVault();
    });

    viewRoot.querySelector("#form-change-pin")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const currentPin = viewRoot.querySelector("#pin-current").value.trim();
        const newPin = viewRoot.querySelector("#pin-next").value.trim();
        const confirmPin = viewRoot.querySelector("#pin-confirm").value.trim();

        if (!/^\d{4,8}$/.test(currentPin) || !/^\d{4,8}$/.test(newPin)) {
            showToast("PIN must be 4 to 8 digits", "error");
            return;
        }
        if (newPin !== confirmPin) {
            showToast("New PIN and confirmation do not match", "error");
            return;
        }
        const btn = viewRoot.querySelector("#btn-change-pin");
        btn.disabled = true;
        try {
            await apiPost("/api/admin/auth/change-pin", { currentPin, newPin });
            showToast("Admin PIN updated (session renewed)", "success");
            viewRoot.querySelector("#form-change-pin").reset();
        } catch (err) {
            showToast(err?.message || "Failed changing PIN", "error");
        } finally {
            btn.disabled = false;
        }
    });

    viewRoot.querySelector("#switch-push-device")?.addEventListener("click", () => {
        void togglePushSubscription(ctx);
    });

    viewRoot.querySelectorAll("[data-push-del]").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const id = btn.getAttribute("data-push-del");
            try {
                await apiDelete(`/api/admin/push/subscriptions/${encodeURIComponent(id)}`);
                showToast("Removed push subscription", "info");
                await loadStoreData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed removing subscription", "error");
            }
        });
    });

    viewRoot.querySelector("#btn-send-test-push")?.addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        try {
            const res = await apiPost("/api/admin/push/test", {
                title: "Zwush Vault Admin Test",
                body: "Native Web Push alerts are working on your device.",
                url: "/store",
            });
            showToast(`Test push dispatched (${res.sent ?? 0} sent, ${res.failed ?? 0} failed)`, "success");
        } catch (err) {
            showToast(err?.message || "Failed sending test push", "error");
        } finally {
            btn.disabled = false;
        }
    });

    // Storefront Seasonal Theme Config
    viewRoot.querySelectorAll("[data-sf-theme-event]").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const event = btn.getAttribute("data-sf-theme-event") || "default";
            const fxEnabled = ctx.state.storefrontTheme?.fxEnabled !== false;
            try {
                const res = await apiPost("/api/admin/theme", { event, fxEnabled });
                ctx.state.storefrontTheme = res.theme || { event, fxEnabled };
                ctx.render();
                showToast(`Storefront theme set to ${event.toUpperCase()}`, "success");
            } catch (err) {
                showToast(err?.message || "Failed updating storefront theme", "error");
            }
        });
    });

    viewRoot.querySelector("#switch-sf-theme-fx")?.addEventListener("click", async () => {
        const event = ctx.state.storefrontTheme?.event || "default";
        const nextFx = !(ctx.state.storefrontTheme?.fxEnabled !== false);
        try {
            const res = await apiPost("/api/admin/theme", { event, fxEnabled: nextFx });
            ctx.state.storefrontTheme = res.theme || { event, fxEnabled: nextFx };
            ctx.render();
            showToast(`Storefront particle FX ${nextFx ? "enabled" : "disabled"}`, "success");
        } catch (err) {
            showToast(err?.message || "Failed updating particle FX setting", "error");
        }
    });

    // Custom Minecoins Products Manager
    viewRoot.querySelector("#btn-new-minecoin")?.addEventListener("click", () => openMinecoinModal(null, ctx));

    viewRoot.querySelectorAll("[data-mc-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-mc-edit");
            const prod = (ctx.state.minecoinProducts || []).find((x) => x.id === id);
            if (prod) openMinecoinModal(prod, ctx);
        });
    });

    viewRoot.querySelectorAll("[data-zw-switch='toggle-minecoin']").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const id = btn.getAttribute("data-mc-id");
            const prod = (ctx.state.minecoinProducts || []).find((x) => x.id === id);
            if (!prod) return;
            const nextLive = !(prod.active && prod.availabilityStatus === "AVAILABLE");
            try {
                await apiPatch(`/api/admin/catalog/minecoins/${encodeURIComponent(id)}`, {
                    active: nextLive,
                    availabilityStatus: nextLive ? "AVAILABLE" : "HIDDEN",
                });
                showToast(`Minecoins "${prod.name}" ${nextLive ? "published" : "hidden"}`, "success");
                await loadStoreData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed toggling Minecoins product", "error");
            }
        });
    });

    viewRoot.querySelectorAll("[data-mc-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-mc-del");
            const prod = (ctx.state.minecoinProducts || []).find((x) => x.id === id);
            openConfirmModal({
                title: `Delete Minecoins "${prod?.name || id}"?`,
                message: "Permanently deletes this custom Minecoins product and any uploaded image.",
                confirmLabel: "Delete Product",
                confirmTone: "btn-danger",
                onConfirm: async () => {
                    await apiDelete(`/api/admin/catalog/minecoins/${encodeURIComponent(id)}`);
                    showToast("Minecoins product deleted", "info");
                    await loadStoreData(ctx);
                    ctx.render();
                },
            });
        });
    });

    // Hive Catalog Archive & Item Customizer
    wirePillGroup(viewRoot, "hive-cat-filter", (val) => {
        ctx.state.hiveCatalogFilter = val || "ALL";
        ctx.state.hiveCatalogPage = 1;
        ctx.markPanelChange?.("hive-archive-list");
        ctx.render();
    });

    viewRoot.querySelector("#input-hive-catalog-search")?.addEventListener("input", (e) => {
        const selStart = e.target.selectionStart;
        const selEnd = e.target.selectionEnd;
        ctx.state.hiveCatalogSearch = e.target.value;
        ctx.state.hiveCatalogPage = 1;
        ctx.render();
        const nextInput = rootEl.querySelector("#input-hive-catalog-search");
        if (nextInput) {
            nextInput.focus();
            if (selStart !== null && selEnd !== null) {
                nextInput.setSelectionRange(selStart, selEnd);
            }
        }
    });

    wirePagination(viewRoot, "hive-cat-page", (nextPage) => {
        ctx.state.hiveCatalogPage = nextPage;
        ctx.markPanelChange?.("hive-archive-list");
        ctx.render();
    });

    wirePagination(viewRoot, "vouchers-page", (nextPage) => {
        ctx.state.vouchersPage = nextPage;
        ctx.markPanelChange?.("vouchers-list");
        ctx.render();
    });

    wirePagination(viewRoot, "accounts-page", (nextPage) => {
        ctx.state.accountsPage = nextPage;
        ctx.markPanelChange?.("accounts-list");
        ctx.render();
    });

    viewRoot.querySelectorAll("[data-hive-item-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-hive-item-edit");
            const item = (ctx.state.adminHiveItems || []).find((x) => x.id === id);
            if (item) openHiveItemModal(item, ctx);
        });
    });

    // Live Server Logs (zwush-core)
    let logsPollTimer = null;
    let logsDisposed = false;
    let logsInFlight = false;

    const renderLogsTerminalInPlace = () => {
        const term = viewRoot.querySelector("#server-logs-terminal");
        const metaEl = viewRoot.querySelector("#logs-meta-line");
        const logs = Array.isArray(ctx.state.serverLogs) ? ctx.state.serverLogs : [];
        const level = ctx.state.serverLogsLevel || "all";
        const q = (ctx.state.serverLogsQuery || "").trim().toLowerCase();
        const filtered = logs.filter((entry) => {
            if (level !== "all" && String(entry.level || "info").toLowerCase() !== level) return false;
            if (q && !String(entry.message || "").toLowerCase().includes(q)) return false;
            return true;
        });

        if (metaEl && ctx.state.serverLogsMeta) {
            const m = ctx.state.serverLogsMeta;
            metaEl.textContent = `Uptime ${formatLogUptime(m.uptimeSec)} · RAM ${m.memoryMb ?? "-"} MB · ${m.totalBuffered ?? logs.length} lines buffered (secrets redacted)`;
        }
        if (term) {
            const wasNearBottom = term.scrollHeight - term.scrollTop - term.clientHeight < 48;
            term.innerHTML =
                filtered.length === 0
                    ? `<div style="color:#64748b;padding:24px 8px;text-align:center;">${
                          logs.length === 0 ? "No log entries buffered yet." : "No log lines match your filter."
                      }</div>`
                    : filtered.map(formatLogLineHtml).join("");
            if (wasNearBottom) {
                term.scrollTop = term.scrollHeight;
            }
        }
    };

    const fetchServerLogs = async ({ incremental = false } = {}) => {
        if (logsDisposed || logsInFlight) return;
        logsInFlight = true;
        try {
            const currentLogs = Array.isArray(ctx.state.serverLogs) ? ctx.state.serverLogs : [];
            const lastId = incremental && currentLogs.length > 0 ? currentLogs[currentLogs.length - 1].id || 0 : 0;
            const qs = new URLSearchParams({ limit: "300" });
            if (lastId > 0) qs.set("after", String(lastId));
            const res = await apiGet(`/api/admin/logs?${qs.toString()}`);
            if (logsDisposed) return;

            const incoming = Array.isArray(res.logs) ? res.logs : [];
            if (incremental && lastId > 0) {
                if (incoming.length > 0) {
                    const merged = [...currentLogs, ...incoming];
                    ctx.state.serverLogs = merged.length > 600 ? merged.slice(merged.length - 600) : merged;
                }
            } else {
                ctx.state.serverLogs = incoming;
            }
            ctx.state.serverLogsMeta = {
                latestId: res.latestId || 0,
                totalBuffered: res.totalBuffered ?? ctx.state.serverLogs.length,
                uptimeSec: res.uptimeSec ?? 0,
                memoryMb: res.memoryMb ?? 0,
            };
            ctx.state.serverLogsError = null;
            ctx.state.serverLogsLoading = false;
            renderLogsTerminalInPlace();
        } catch (err) {
            if (!logsDisposed) {
                ctx.state.serverLogsLoading = false;
                ctx.state.serverLogsError = err?.message || "Failed loading live server logs";
                ctx.state.serverLogsLive = false;
                if (logsPollTimer) {
                    clearInterval(logsPollTimer);
                    logsPollTimer = null;
                }
                ctx.render();
            }
        } finally {
            logsInFlight = false;
        }
    };

    if (ctx.state.serverLogsLive) {
        void fetchServerLogs({ incremental: ctx.state.serverLogs.length > 0 });
        logsPollTimer = setInterval(() => {
            if (document.visibilityState === "visible") {
                void fetchServerLogs({ incremental: true });
            }
        }, 2500);
    }

    wirePillGroup(viewRoot, "logs-level", (val) => {
        ctx.state.serverLogsLevel = val || "all";
        ctx.render();
    });

    viewRoot.querySelector("#input-logs-search")?.addEventListener("input", (e) => {
        ctx.state.serverLogsQuery = e.target.value;
        renderLogsTerminalInPlace();
    });

    viewRoot.querySelector("#btn-logs-toggle-live")?.addEventListener("click", () => {
        ctx.state.serverLogsLive = !ctx.state.serverLogsLive;
        ctx.state.serverLogsError = null;
        if (ctx.state.serverLogsLive && ctx.state.serverLogs.length === 0) {
            ctx.state.serverLogsLoading = true;
        }
        ctx.render();
    });

    viewRoot.querySelector("#btn-logs-refresh")?.addEventListener("click", async () => {
        ctx.state.serverLogsLoading = true;
        ctx.state.serverLogsError = null;
        await fetchServerLogs({ incremental: false });
        if (!logsDisposed) ctx.render();
    });

    viewRoot.querySelector("#btn-logs-copy")?.addEventListener("click", async () => {
        const logs = Array.isArray(ctx.state.serverLogs) ? ctx.state.serverLogs : [];
        if (logs.length === 0) {
            showToast("No logs to copy", "info");
            return;
        }
        const text = logs
            .map((e) => `[${e.timestamp}] [${String(e.level || "info").toUpperCase()}] ${e.message}`)
            .join("\n");
        const ok = await copyText(text);
        showToast(ok ? `Copied ${logs.length} log line(s)` : "Clipboard blocked", ok ? "success" : "error");
    });

    viewRoot.querySelector("#btn-logs-clear")?.addEventListener("click", async () => {
        try {
            await apiPost("/api/admin/logs/clear", {});
            ctx.state.serverLogs = [];
            if (ctx.state.serverLogsMeta) {
                ctx.state.serverLogsMeta.totalBuffered = 0;
            }
            showToast("Server log buffer cleared", "info");
            ctx.render();
        } catch (err) {
            showToast(err?.message || "Failed clearing server logs", "error");
        }
    });

    // The Hive Event Sale & Seasonal Items
    const findElByAttr = (attr, value) => {
        const list = viewRoot.querySelectorAll(`[${attr}]`);
        for (const el of list) {
            if (el.getAttribute(attr) === value) return el;
        }
        return null;
    };

    const ensureHiveSaleDraft = () => {
        if (!ctx.state.hiveEventSale) {
            ctx.state.hiveEventSale = {
                enabled: false,
                showShowcase: true,
                eventName: "Hive Event Sale",
                discountPercent: 33,
                endsAt: null,
                itemNames: [],
                itemDisplayPrices: {},
                seasonalItems: [],
                updatedAt: null,
            };
        }
        if (ctx.state.hiveEventSale.showShowcase === undefined) {
            ctx.state.hiveEventSale.showShowcase = true;
        }
        if (ctx.state.hiveEventSale.endsAt === undefined) {
            ctx.state.hiveEventSale.endsAt = null;
        }
        if (!ctx.state.hiveEventSale.itemDisplayPrices || typeof ctx.state.hiveEventSale.itemDisplayPrices !== "object") {
            ctx.state.hiveEventSale.itemDisplayPrices = {};
        }
        if (!Array.isArray(ctx.state.hiveEventSale.seasonalItems)) {
            ctx.state.hiveEventSale.seasonalItems = [];
        }
        return ctx.state.hiveEventSale;
    };

    const markHiveSaleDirty = () => {
        ctx.state.hiveEventSaleDirty = true;
    };

    const syncEventSaleEndFromInputs = (markDirty = false) => {
        const draft = ensureHiveSaleDraft();
        const dateEl = viewRoot.querySelector("#input-hive-sale-end-date");
        const timeEl = viewRoot.querySelector("#input-hive-sale-end-time");
        const previewEl = viewRoot.querySelector("#hive-sale-end-preview");
        const dateVal = String(dateEl?.value || "").trim();
        let timeVal = String(timeEl?.value || "").trim();
        if (dateVal && !timeVal && timeEl) {
            timeVal = "23:59";
            timeEl.value = timeVal;
        }
        draft.endsAt = utcPartsToIso(dateVal, timeVal);
        if (markDirty) markHiveSaleDirty();
        if (previewEl) {
            previewEl.textContent = formatUtcWibPreview(draft.endsAt);
        }
    };

    viewRoot.querySelector("#switch-hive-sale-enabled")?.addEventListener("click", () => {
        const draft = ensureHiveSaleDraft();
        draft.enabled = !draft.enabled;
        markHiveSaleDirty();
        ctx.render();
    });

    viewRoot.querySelector("#switch-hive-sale-showcase")?.addEventListener("click", () => {
        const draft = ensureHiveSaleDraft();
        draft.showShowcase = !(draft.showShowcase !== false);
        markHiveSaleDirty();
        ctx.render();
    });

    viewRoot.querySelector("#input-hive-sale-name")?.addEventListener("input", (e) => {
        ensureHiveSaleDraft().eventName = e.target.value;
        markHiveSaleDirty();
    });

    viewRoot.querySelector("#input-hive-sale-subtitle")?.addEventListener("input", (e) => {
        ensureHiveSaleDraft().showcaseSubtitle = e.target.value;
        markHiveSaleDirty();
    });

    viewRoot.querySelector("#btn-hive-sale-reset-subtitle")?.addEventListener("click", () => {
        ensureHiveSaleDraft().showcaseSubtitle = "";
        markHiveSaleDirty();
        ctx.render();
    });

    viewRoot.querySelector("#input-hive-sale-pct")?.addEventListener("input", (e) => {
        const val = Math.max(0, Math.min(80, Math.round(Number(e.target.value) || 0)));
        ensureHiveSaleDraft().discountPercent = val;
        markHiveSaleDirty();
    });

    for (const evt of ["input", "change"]) {
        viewRoot.querySelector("#input-hive-sale-end-date")?.addEventListener(evt, () => syncEventSaleEndFromInputs(true));
        viewRoot.querySelector("#input-hive-sale-end-time")?.addEventListener(evt, () => syncEventSaleEndFromInputs(true));
    }

    viewRoot.querySelector("#btn-hive-sale-end-utc2359")?.addEventListener("click", () => {
        const draft = ensureHiveSaleDraft();
        const curDate = String(viewRoot.querySelector("#input-hive-sale-end-date")?.value || "").trim();
        if (curDate) {
            draft.endsAt = utcPartsToIso(curDate, "23:59");
        } else {
            draft.endsAt = addDaysUtcEndIso(1);
        }
        markHiveSaleDirty();
        ctx.render();
    });

    viewRoot.querySelectorAll("[data-hive-sale-end-days]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const days = Number(btn.getAttribute("data-hive-sale-end-days")) || 7;
            ensureHiveSaleDraft().endsAt = addDaysUtcEndIso(days);
            markHiveSaleDirty();
            ctx.render();
        });
    });

    viewRoot.querySelector("#btn-hive-sale-end-clear")?.addEventListener("click", () => {
        ensureHiveSaleDraft().endsAt = null;
        markHiveSaleDirty();
        ctx.render();
    });

    viewRoot.querySelectorAll("[data-hive-sale-preset-name]").forEach((btn) => {
        btn.addEventListener("click", () => {
            ensureHiveSaleDraft().eventName = btn.getAttribute("data-hive-sale-preset-name") || "Hive Event Sale";
            markHiveSaleDirty();
            ctx.render();
        });
    });

    viewRoot.querySelectorAll("[data-hive-sale-preset-pct]").forEach((btn) => {
        btn.addEventListener("click", () => {
            ensureHiveSaleDraft().discountPercent = Number(btn.getAttribute("data-hive-sale-preset-pct")) || 33;
            markHiveSaleDirty();
            ctx.render();
        });
    });

    viewRoot.querySelector("#input-hive-sale-search")?.addEventListener("input", (e) => {
        const selStart = e.target.selectionStart;
        const selEnd = e.target.selectionEnd;
        ctx.state.hiveSaleSearch = e.target.value;
        ctx.render();
        const nextInput = rootEl.querySelector("#input-hive-sale-search");
        if (nextInput) {
            nextInput.focus();
            if (selStart !== null && selEnd !== null) {
                nextInput.setSelectionRange(selStart, selEnd);
            }
        }
    });

    viewRoot.querySelectorAll("[data-hive-sale-item-price]").forEach((input) => {
        input.addEventListener("input", (e) => {
            const name = input.getAttribute("data-hive-sale-item-price") || "";
            if (!name) return;
            const draft = ensureHiveSaleDraft();
            const num = Math.round(Number(e.target.value) || 0);
            if (num >= 1000) {
                draft.itemDisplayPrices[name] = num;
            } else {
                delete draft.itemDisplayPrices[name];
            }
            markHiveSaleDirty();
        });
    });

    viewRoot.querySelector("#btn-hive-sale-select-ranks")?.addEventListener("click", () => {
        const draft = ensureHiveSaleDraft();
        const source =
            Array.isArray(ctx.state.adminHiveItems) && ctx.state.adminHiveItems.length > 0
                ? ctx.state.adminHiveItems.filter((it) => it.active)
                : ctx.state.catalogItems || [];
        const rankNames = source
            .filter((it) => /\b(rank|upgrade)\b/i.test(String(it.name || "")) || String(it.categoryId || "").toLowerCase() === "rank")
            .map((it) => it.name);
        const existing = new Set((draft.itemNames || []).map((n) => n.toLowerCase()));
        const merged = [...(draft.itemNames || [])];
        for (const r of rankNames) {
            if (!existing.has(r.toLowerCase())) {
                merged.push(r);
                existing.add(r.toLowerCase());
            }
        }
        draft.itemNames = merged;
        markHiveSaleDirty();
        ctx.render();
    });

    viewRoot.querySelector("#btn-hive-sale-clear-items")?.addEventListener("click", () => {
        const draft = ensureHiveSaleDraft();
        draft.itemNames = [];
        draft.itemDisplayPrices = {};
        markHiveSaleDirty();
        ctx.render();
    });

    viewRoot.querySelectorAll("[data-hive-sale-toggle-item]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-hive-sale-toggle-item") || "";
            if (!name) return;
            const draft = ensureHiveSaleDraft();
            const list = Array.isArray(draft.itemNames) ? [...draft.itemNames] : [];
            const idx = list.findIndex((x) => x.toLowerCase() === name.toLowerCase());
            if (idx >= 0) {
                list.splice(idx, 1);
                delete draft.itemDisplayPrices[name];
            } else {
                list.push(name);
            }
            draft.itemNames = list;
            markHiveSaleDirty();
            ctx.render();
        });
    });

    // Seasonal / Limited Items handlers (unified in same card)
    const findSeasonalEntry = (draft, name) =>
        (draft.seasonalItems || []).find((s) => String(s?.itemName || "").toLowerCase() === String(name).toLowerCase());

    const syncSeasonalEndForItem = (name, markDirty = false) => {
        const draft = ensureHiveSaleDraft();
        const entry = findSeasonalEntry(draft, name);
        if (!entry) return;
        const dateEl = findElByAttr("data-seasonal-end-date", name);
        const timeEl = findElByAttr("data-seasonal-end-time", name);
        const previewEl = findElByAttr("data-seasonal-preview", name);
        const dateVal = String(dateEl?.value || "").trim();
        let timeVal = String(timeEl?.value || "").trim();
        if (dateVal && !timeVal && timeEl) {
            timeVal = "23:59";
            timeEl.value = timeVal;
        }
        entry.endsAt = utcPartsToIso(dateVal, timeVal);
        if (markDirty) markHiveSaleDirty();
        if (previewEl) {
            previewEl.textContent = formatUtcWibPreview(entry.endsAt);
        }
    };

    viewRoot.querySelector("#input-hive-seasonal-search")?.addEventListener("input", (e) => {
        const selStart = e.target.selectionStart;
        const selEnd = e.target.selectionEnd;
        ctx.state.hiveSeasonalSearch = e.target.value;
        ctx.render();
        const nextInput = rootEl.querySelector("#input-hive-seasonal-search");
        if (nextInput) {
            nextInput.focus();
            if (selStart !== null && selEnd !== null) {
                nextInput.setSelectionRange(selStart, selEnd);
            }
        }
    });

    viewRoot.querySelector("#btn-hive-seasonal-clear")?.addEventListener("click", () => {
        ensureHiveSaleDraft().seasonalItems = [];
        markHiveSaleDirty();
        ctx.render();
    });

    viewRoot.querySelectorAll("[data-seasonal-toggle-item]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-seasonal-toggle-item") || "";
            if (!name) return;
            const draft = ensureHiveSaleDraft();
            const list = [...draft.seasonalItems];
            const idx = list.findIndex((s) => String(s?.itemName || "").toLowerCase() === name.toLowerCase());
            if (idx >= 0) {
                list.splice(idx, 1);
            } else {
                list.push({
                    itemName: name,
                    label: "Seasonal",
                    endsAt: draft.endsAt || null,
                });
            }
            draft.seasonalItems = list;
            markHiveSaleDirty();
            ctx.render();
        });
    });

    viewRoot.querySelectorAll("[data-seasonal-label]").forEach((inp) => {
        inp.addEventListener("input", (e) => {
            const name = inp.getAttribute("data-seasonal-label") || "";
            const entry = findSeasonalEntry(ensureHiveSaleDraft(), name);
            if (entry) {
                entry.label = e.target.value;
                markHiveSaleDirty();
            }
        });
    });

    viewRoot.querySelectorAll("[data-seasonal-preset-label]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-seasonal-preset-label") || "";
            const lbl = btn.getAttribute("data-preset-val") || "Seasonal";
            const entry = findSeasonalEntry(ensureHiveSaleDraft(), name);
            if (entry) {
                entry.label = lbl;
                markHiveSaleDirty();
                ctx.render();
            }
        });
    });

    viewRoot.querySelectorAll("[data-seasonal-end-date]").forEach((inp) => {
        for (const evt of ["input", "change"]) {
            inp.addEventListener(evt, () => {
                syncSeasonalEndForItem(inp.getAttribute("data-seasonal-end-date") || "", true);
            });
        }
    });

    viewRoot.querySelectorAll("[data-seasonal-end-time]").forEach((inp) => {
        for (const evt of ["input", "change"]) {
            inp.addEventListener(evt, () => {
                syncSeasonalEndForItem(inp.getAttribute("data-seasonal-end-time") || "", true);
            });
        }
    });

    viewRoot.querySelectorAll("[data-seasonal-utc2359]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-seasonal-utc2359") || "";
            const draft = ensureHiveSaleDraft();
            const entry = findSeasonalEntry(draft, name);
            if (!entry) return;
            const curDate = String(findElByAttr("data-seasonal-end-date", name)?.value || "").trim();
            entry.endsAt = curDate ? utcPartsToIso(curDate, "23:59") : addDaysUtcEndIso(1);
            markHiveSaleDirty();
            ctx.render();
        });
    });

    viewRoot.querySelectorAll("[data-seasonal-copy-event-end]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-seasonal-copy-event-end") || "";
            const draft = ensureHiveSaleDraft();
            const entry = findSeasonalEntry(draft, name);
            if (entry && draft.endsAt) {
                entry.endsAt = draft.endsAt;
                markHiveSaleDirty();
                ctx.render();
            }
        });
    });

    viewRoot.querySelectorAll("[data-seasonal-clear-end]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-seasonal-clear-end") || "";
            const entry = findSeasonalEntry(ensureHiveSaleDraft(), name);
            if (entry) {
                entry.endsAt = null;
                markHiveSaleDirty();
                ctx.render();
            }
        });
    });

    const ensureHeroBannerDraft = () => {
        const draft = ensureHiveSaleDraft();
        if (!draft.heroBanner || typeof draft.heroBanner !== "object") {
            draft.heroBanner = {
                enabled: false,
                badge: "EVENT PROMO",
                title: "",
                subtitle: "",
                ctaLabel: "Lihat Promo ↓",
                actionType: "EVENT_SALE",
                actionValue: "",
                countdownMode: "EVENT_SALE",
                customEndsAt: null,
                accent: "urgent",
            };
        }
        return draft.heroBanner;
    };

    const syncHeroBannerCustomEndFromInputs = (markDirty = false) => {
        const hbDraft = ensureHeroBannerDraft();
        const dateEl = viewRoot.querySelector("#input-hero-banner-end-date");
        const timeEl = viewRoot.querySelector("#input-hero-banner-end-time");
        const previewEl = viewRoot.querySelector("#hero-banner-end-preview");
        if (!dateEl) return;
        const dateVal = String(dateEl.value || "").trim();
        let timeVal = String(timeEl?.value || "").trim();
        if (dateVal && !timeVal && timeEl) {
            timeVal = "23:59";
            timeEl.value = timeVal;
        }
        hbDraft.customEndsAt = utcPartsToIso(dateVal, timeVal);
        if (markDirty) markHiveSaleDirty();
        if (previewEl) {
            previewEl.textContent = formatUtcWibPreview(hbDraft.customEndsAt);
        }
    };

    viewRoot.querySelector("#switch-hero-banner-enabled")?.addEventListener("click", () => {
        const hbDraft = ensureHeroBannerDraft();
        hbDraft.enabled = !hbDraft.enabled;
        markHiveSaleDirty();
        ctx.render();
    });

    viewRoot.querySelectorAll("[data-hero-banner-preset]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const preset = btn.getAttribute("data-hero-banner-preset");
            const draft = ensureHiveSaleDraft();
            const hbDraft = ensureHeroBannerDraft();
            if (preset === "sale") {
                const evName = (viewRoot.querySelector("#input-hive-sale-name")?.value || draft.eventName || "Hive Event Sale").trim();
                const pct = Math.max(0, Math.min(80, Math.round(Number(viewRoot.querySelector("#input-hive-sale-pct")?.value ?? draft.discountPercent) || 0)));
                hbDraft.enabled = true;
                hbDraft.badge = "DISKON DOBEL";
                hbDraft.title = pct > 0 ? `${evName} -${pct}% + Diskon Zwush!` : `${evName} Lagi Berjalan!`;
                hbDraft.subtitle = "Harga The Hive lagi turun, ditambah diskon Zwush makin murah lagi.";
                hbDraft.ctaLabel = "Lihat Item Promo ↓";
                hbDraft.actionType = "EVENT_SALE";
                hbDraft.actionValue = "";
                hbDraft.countdownMode = "EVENT_SALE";
                hbDraft.accent = "sale";
            } else if (preset === "limited") {
                const count = Array.isArray(draft.seasonalItems) ? draft.seasonalItems.length : 0;
                hbDraft.enabled = true;
                hbDraft.badge = "ITEM TERBATAS";
                hbDraft.title = count > 0 ? `${count} Item Limited & Seasonal Segera Berakhir!` : "Item Limited & Seasonal Tersedia!";
                hbDraft.subtitle = "Amankan sekarang sebelum ditarik dari toko The Hive.";
                hbDraft.ctaLabel = "Cek Item Limited ↓";
                hbDraft.actionType = "LIMITED";
                hbDraft.actionValue = "";
                hbDraft.countdownMode = "NEAREST_LIMITED";
                hbDraft.accent = "urgent";
            }
            markHiveSaleDirty();
            ctx.render();
        });
    });

    viewRoot.querySelector("#input-hero-banner-badge")?.addEventListener("input", (e) => {
        ensureHeroBannerDraft().badge = e.target.value;
        markHiveSaleDirty();
    });
    viewRoot.querySelector("#input-hero-banner-cta")?.addEventListener("input", (e) => {
        ensureHeroBannerDraft().ctaLabel = e.target.value;
        markHiveSaleDirty();
    });
    viewRoot.querySelector("#input-hero-banner-title")?.addEventListener("input", (e) => {
        ensureHeroBannerDraft().title = e.target.value;
        markHiveSaleDirty();
    });
    viewRoot.querySelector("#input-hero-banner-subtitle")?.addEventListener("input", (e) => {
        ensureHeroBannerDraft().subtitle = e.target.value;
        markHiveSaleDirty();
    });
    viewRoot.querySelector("#input-hero-banner-action-val")?.addEventListener("input", (e) => {
        ensureHeroBannerDraft().actionValue = e.target.value;
        markHiveSaleDirty();
    });

    viewRoot.querySelectorAll("[data-hero-banner-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
            ensureHeroBannerDraft().actionType = btn.getAttribute("data-hero-banner-action") || "EVENT_SALE";
            markHiveSaleDirty();
            ctx.render();
        });
    });
    viewRoot.querySelectorAll("[data-hero-banner-cdmode]").forEach((btn) => {
        btn.addEventListener("click", () => {
            ensureHeroBannerDraft().countdownMode = btn.getAttribute("data-hero-banner-cdmode") || "EVENT_SALE";
            markHiveSaleDirty();
            ctx.render();
        });
    });
    viewRoot.querySelectorAll("[data-hero-banner-accent]").forEach((btn) => {
        btn.addEventListener("click", () => {
            ensureHeroBannerDraft().accent = btn.getAttribute("data-hero-banner-accent") || "urgent";
            markHiveSaleDirty();
            ctx.render();
        });
    });
    for (const evt of ["input", "change"]) {
        viewRoot.querySelector("#input-hero-banner-end-date")?.addEventListener(evt, () => {
            syncHeroBannerCustomEndFromInputs(true);
        });
        viewRoot.querySelector("#input-hero-banner-end-time")?.addEventListener(evt, () => {
            syncHeroBannerCustomEndFromInputs(true);
        });
    }

    viewRoot.querySelector("#btn-discard-hive-sale")?.addEventListener("click", async () => {
        ctx.state.hiveEventSaleDirty = false;
        await loadStoreData(ctx);
        ctx.render();
        showToast("Perubahan dibatalkan", "info");
    });

    viewRoot.querySelector("#btn-save-hive-sale")?.addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        const draft = ensureHiveSaleDraft();
        syncEventSaleEndFromInputs(false);
        syncHeroBannerCustomEndFromInputs(false);
        const hbDraft = ensureHeroBannerDraft();
        const cleanHeroBanner = {
            enabled: Boolean(hbDraft.enabled),
            badge: String(viewRoot.querySelector("#input-hero-banner-badge")?.value ?? hbDraft.badge ?? "").trim().slice(0, 32),
            title: String(viewRoot.querySelector("#input-hero-banner-title")?.value ?? hbDraft.title ?? "").trim().slice(0, 120),
            subtitle: String(viewRoot.querySelector("#input-hero-banner-subtitle")?.value ?? hbDraft.subtitle ?? "").trim().slice(0, 200),
            ctaLabel: String(viewRoot.querySelector("#input-hero-banner-cta")?.value ?? hbDraft.ctaLabel ?? "").trim().slice(0, 48),
            actionType: hbDraft.actionType || "EVENT_SALE",
            actionValue: String(viewRoot.querySelector("#input-hero-banner-action-val")?.value ?? hbDraft.actionValue ?? "").trim().slice(0, 140),
            countdownMode: hbDraft.countdownMode || "EVENT_SALE",
            customEndsAt: hbDraft.customEndsAt || null,
            accent: hbDraft.accent || "urgent",
        };
        const eventName = (viewRoot.querySelector("#input-hive-sale-name")?.value || draft.eventName || "Hive Event Sale").trim();
        const showcaseSubtitle = String(viewRoot.querySelector("#input-hive-sale-subtitle")?.value ?? draft.showcaseSubtitle ?? "")
            .trim()
            .slice(0, 180);
        const discountPercent = Math.max(
            0,
            Math.min(80, Math.round(Number(viewRoot.querySelector("#input-hive-sale-pct")?.value ?? draft.discountPercent) || 0))
        );
        const cleanDisplayPrices = {};
        viewRoot.querySelectorAll("[data-hive-sale-item-price]").forEach((inp) => {
            const nm = inp.getAttribute("data-hive-sale-item-price") || "";
            const val = Math.round(Number(inp.value) || 0);
            if (nm && val >= 1000) {
                cleanDisplayPrices[nm] = val;
            }
        });
        const cleanSeasonalItems = (draft.seasonalItems || [])
            .map((entry) => {
                const nm = String(entry?.itemName || "").trim();
                if (!nm) return null;
                const labelInp = findElByAttr("data-seasonal-label", nm);
                const dateInp = findElByAttr("data-seasonal-end-date", nm);
                const timeInp = findElByAttr("data-seasonal-end-time", nm);
                const lbl = String(labelInp?.value ?? entry.label ?? "Seasonal").trim().slice(0, 40) || "Seasonal";
                const endsAt = dateInp
                    ? utcPartsToIso(dateInp.value, timeInp?.value || "23:59")
                    : entry.endsAt || null;
                return { itemName: nm, label: lbl, endsAt };
            })
            .filter(Boolean);
        btn.disabled = true;
        try {
            const res = await apiPost("/api/admin/hive-sale", {
                enabled: Boolean(draft.enabled),
                showShowcase: draft.showShowcase !== false,
                eventName: eventName || "Hive Event Sale",
                showcaseSubtitle,
                discountPercent,
                endsAt: draft.endsAt || null,
                itemNames: Array.isArray(draft.itemNames) ? draft.itemNames : [],
                itemDisplayPrices: cleanDisplayPrices,
                seasonalItems: cleanSeasonalItems,
                heroBanner: cleanHeroBanner,
            });
            ctx.state.hiveEventSaleDirty = false;
            ctx.state.hiveEventSale = res.hiveSale || {
                ...draft,
                showShowcase: draft.showShowcase !== false,
                eventName,
                showcaseSubtitle,
                discountPercent,
                endsAt: draft.endsAt || null,
                itemDisplayPrices: cleanDisplayPrices,
                seasonalItems: cleanSeasonalItems,
                heroBanner: cleanHeroBanner,
            };
            showToast(
                `Tersimpan · Sale ${ctx.state.hiveEventSale.enabled ? `LIVE (-${discountPercent}%)` : "OFF"} · ${cleanSeasonalItems.length} limited/seasonal`,
                "success"
            );
            await loadStoreData(ctx);
            ctx.render();
        } catch (err) {
            showToast(err?.message || "Gagal menyimpan Event & Seasonal", "error");
            btn.disabled = false;
        }
    });

    return () => {
        logsDisposed = true;
        if (logsPollTimer) {
            clearInterval(logsPollTimer);
            logsPollTimer = null;
        }
        cleanupSelects();
    };
}

function openMinecoinModal(existingProduct, ctx) {
    const isEdit = Boolean(existingProduct);
    let availabilityStatus = existingProduct?.availabilityStatus || "AVAILABLE";
    let imageSourceMode = existingProduct?.imageUrl ? "url" : "upload";
    let uploadedImage = null;
    let clearImage = false;

    const statusOptions = [
        { value: "AVAILABLE", label: "AVAILABLE (Live on Storefront)" },
        { value: "SOLD_OUT", label: "SOLD OUT (Hidden on Storefront)" },
        { value: "HIDDEN", label: "HIDDEN (Draft / Disabled)" },
    ];

    const html = `
      <form id="minecoin-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${isEdit ? "Edit Minecoins Product" : "Add Custom Minecoins Product"}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Product Name (required)</span>
          <input id="mc-name" type="text" class="field-input" maxlength="120" value="${esc(existingProduct?.name || "")}" placeholder="e.g. 1720 Minecoins Redeem Code" required />
        </label>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Minecoins Amount</span>
            <input id="mc-amount" type="number" min="1" max="1000000" class="field-input mono" value="${existingProduct?.minecoinAmount ?? 1720}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Zwush Price (Rp)</span>
            <input id="mc-price" type="number" min="1000" class="field-input mono" value="${existingProduct?.rupiahPrice ?? 125000}" required />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Official Retail (Rp)</span>
            <input id="mc-orig" type="number" min="0" class="field-input mono" value="${existingProduct?.originalPrice ?? 0}" placeholder="Optional" />
          </label>
        </div>

        <div class="grid-3">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Badge (optional)</span>
            <input id="mc-badge" type="text" class="field-input" maxlength="40" value="${esc(existingProduct?.badge || "")}" placeholder="POPULER" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Sort Order</span>
            <input id="mc-sort" type="number" min="0" max="10000" class="field-input mono" value="${existingProduct?.sortOrder ?? 0}" />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Status</span>
            ${renderCustomSelect({
                id: "mc-status-select",
                options: statusOptions,
                value: availabilityStatus,
                action: "mc-set-status",
            })}
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Short Description (optional)</span>
          <input id="mc-desc" type="text" class="field-input" maxlength="300" value="${esc(existingProduct?.description || "")}" placeholder="Kode redeem resmi Minecraft Bedrock..." />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Product Image (optional)</span>
            ${renderPillGroup({
                options: [
                    { value: "upload", label: "Upload File" },
                    { value: "url", label: "HTTPS URL" },
                ],
                value: imageSourceMode,
                action: "mc-img-mode",
            })}
          </div>
          <div id="mc-img-upload-box" style="display:${imageSourceMode === "upload" ? "flex" : "none"};flex-direction:column;gap:6px;">
            <input id="mc-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="mc-img-url-box" style="display:${imageSourceMode === "url" ? "block" : "none"};">
            <input id="mc-img-url" type="url" class="field-input" value="${esc(existingProduct?.imageUrl || "")}" placeholder="https://..." />
          </div>
          <div id="mc-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${
                existingProduct?.resolvedImageUrl
                    ? `<img src="${esc(existingProduct.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />
                       <button type="button" id="btn-mc-clear-img" class="btn btn-sm btn-danger">Remove Image</button>`
                    : `<span style="font-size:11.5px;color:var(--text-muted);">No image set (default Minecoins badge will be used).</span>`
            }
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="mc-submit" class="btn btn-primary">${isEdit ? "Save Product" : "Create Product"}</button>
        </div>
      </form>
    `;

    openModal(html, (panel) => {
        const cleanup = wireCustomSelects(panel, (action, val) => {
            if (action === "mc-set-status") availabilityStatus = val || "AVAILABLE";
        });

        wirePillGroup(panel, "mc-img-mode", (val) => {
            imageSourceMode = val;
            panel.querySelector("#mc-img-upload-box").style.display = val === "upload" ? "flex" : "none";
            panel.querySelector("#mc-img-url-box").style.display = val === "url" ? "block" : "none";
        });

        panel.querySelector("#btn-mc-clear-img")?.addEventListener("click", () => {
            clearImage = true;
            uploadedImage = null;
            const urlEl = panel.querySelector("#mc-img-url");
            if (urlEl) urlEl.value = "";
            panel.querySelector("#mc-img-preview").innerHTML = `<span style="font-size:11.5px;color:var(--warning);">Image will be removed on save.</span>`;
        });

        panel.querySelector("#mc-img-file")?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
                uploadedImage = await readImageFileAsBase64(file);
                clearImage = false;
                panel.querySelector("#mc-img-preview").innerHTML = `<img src="${uploadedImage.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`;
            } catch (err) {
                uploadedImage = null;
                showToast(err?.message || "Invalid image file", "error");
            }
        });

        panel.querySelector("#minecoin-modal-form")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const name = panel.querySelector("#mc-name").value.trim();
            const minecoinAmount = Math.trunc(Number(panel.querySelector("#mc-amount").value));
            const rupiahPrice = Math.trunc(Number(panel.querySelector("#mc-price").value));
            const originalPrice = Math.max(0, Math.trunc(Number(panel.querySelector("#mc-orig").value) || 0));
            const badge = panel.querySelector("#mc-badge").value.trim() || null;
            const sortOrder = Math.max(0, Math.trunc(Number(panel.querySelector("#mc-sort").value) || 0));
            const description = panel.querySelector("#mc-desc").value.trim() || null;

            if (!name || minecoinAmount < 1 || rupiahPrice < 1000) {
                showToast("Name, Minecoins amount (>= 1), and price (>= Rp 1.000) are required", "error");
                return;
            }

            const payload = {
                name,
                minecoinAmount,
                originalPrice,
                rupiahPrice,
                badge,
                description,
                sortOrder,
                availabilityStatus,
                active: availabilityStatus === "AVAILABLE",
            };

            if (clearImage) {
                payload.clearImage = true;
            } else if (imageSourceMode === "upload" && uploadedImage) {
                payload.imageBase64 = uploadedImage.imageBase64;
                payload.imageMimetype = uploadedImage.imageMimetype;
            } else if (imageSourceMode === "url") {
                const rawUrl = panel.querySelector("#mc-img-url").value.trim();
                if (rawUrl) payload.imageUrl = rawUrl;
            }

            const submitBtn = panel.querySelector("#mc-submit");
            submitBtn.disabled = true;
            try {
                if (isEdit) {
                    await apiPatch(`/api/admin/catalog/minecoins/${encodeURIComponent(existingProduct.id)}`, payload);
                    showToast(`Updated Minecoins "${name}"`, "success");
                } else {
                    await apiPost("/api/admin/catalog/minecoins", payload);
                    showToast(`Created Minecoins "${name}"`, "success");
                }
                cleanup();
                closeModal();
                await loadStoreData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed saving Minecoins product", "error");
                submitBtn.disabled = false;
            }
        });
    });
}

function openHiveItemModal(item, ctx) {
    let availabilityStatus = item.availabilityStatus || (item.active ? "AVAILABLE" : "EXPIRED");
    let imageSourceMode = item.customImageUrl ? "url" : "upload";
    let uploadedImage = null;
    let clearCustomImage = false;

    const statusOptions = [
        { value: "AVAILABLE", label: "AVAILABLE (Live on Storefront)" },
        { value: "EXPIRED", label: "EXPIRED (Archived / Hidden on Web)" },
        { value: "SOLD_OUT", label: "SOLD OUT (Hidden on Web)" },
        { value: "HIDDEN", label: "HIDDEN (Hidden on Web)" },
    ];

    const html = `
      <form id="hive-item-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div style="min-width:0;">
            <h3 style="margin:0;font-size:16px;font-weight:900;">Customize Hive Item</h3>
            <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);">Original Hive Key: ${esc(item.name)}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="grid-2">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Display Name (optional)</span>
            <input id="hi-custom-name" type="text" class="field-input" maxlength="120" value="${esc(item.customName || "")}" placeholder="${esc(item.name)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Custom Category (optional)</span>
            <input id="hi-custom-cat" type="text" class="field-input" maxlength="80" value="${esc(item.customCategory || "")}" placeholder="${esc(item.category)}" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <span style="font-size:12px;font-weight:700;">Availability &amp; Storefront Visibility</span>
          ${renderCustomSelect({
              id: "hi-status-select",
              options: statusOptions,
              value: availabilityStatus,
              action: "hi-set-status",
          })}
          <div style="font-size:11px;color:var(--text-muted);">
            EXPIRED, SOLD OUT, and HIDDEN items stay saved in DB for documentation and are hidden on zwush.store.
          </div>
        </div>

        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
          <span>Admin Documentation Note (internal only)</span>
          <textarea id="hi-note" class="field-input" maxlength="400" placeholder="e.g. Removed from Hive store Dec 2026 / Seasonal limited item...">${esc(item.customNote || "")}</textarea>
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:700;">Custom Image Override (preserved on sync)</span>
            ${renderPillGroup({
                options: [
                    { value: "upload", label: "Upload File" },
                    { value: "url", label: "HTTPS URL" },
                ],
                value: imageSourceMode,
                action: "hi-img-mode",
            })}
          </div>
          <div id="hi-img-upload-box" style="display:${imageSourceMode === "upload" ? "flex" : "none"};flex-direction:column;gap:6px;">
            <input id="hi-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
          </div>
          <div id="hi-img-url-box" style="display:${imageSourceMode === "url" ? "block" : "none"};">
            <input id="hi-img-url" type="url" class="field-input" value="${esc(item.customImageUrl || "")}" placeholder="https://..." />
          </div>
          <div id="hi-img-preview" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${
                item.resolvedImageUrl
                    ? `<img src="${esc(item.resolvedImageUrl)}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`
                    : `<span style="font-size:11.5px;color:var(--text-muted);">No image available.</span>`
            }
            ${
                item.hasCustomImage
                    ? `<button type="button" id="btn-hi-reset-img" class="btn btn-sm btn-warning">Reset to Synced Image</button>`
                    : ""
            }
          </div>
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="hi-submit" class="btn btn-primary">Save Customization</button>
        </div>
      </form>
    `;

    openModal(html, (panel) => {
        const cleanup = wireCustomSelects(panel, (action, val) => {
            if (action === "hi-set-status") availabilityStatus = val || "AVAILABLE";
        });

        wirePillGroup(panel, "hi-img-mode", (val) => {
            imageSourceMode = val;
            panel.querySelector("#hi-img-upload-box").style.display = val === "upload" ? "flex" : "none";
            panel.querySelector("#hi-img-url-box").style.display = val === "url" ? "block" : "none";
        });

        panel.querySelector("#btn-hi-reset-img")?.addEventListener("click", () => {
            clearCustomImage = true;
            uploadedImage = null;
            const urlEl = panel.querySelector("#hi-img-url");
            if (urlEl) urlEl.value = "";
            panel.querySelector("#hi-img-preview").innerHTML = `<span style="font-size:11.5px;color:var(--warning);">Will revert to synced Hive/Marketplace image on save.</span>`;
        });

        panel.querySelector("#hi-img-file")?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
                uploadedImage = await readImageFileAsBase64(file);
                clearCustomImage = false;
                panel.querySelector("#hi-img-preview").innerHTML = `<img src="${uploadedImage.previewUrl}" alt="Preview" style="max-height:64px;border-radius:8px;border:1px solid var(--border);" />`;
            } catch (err) {
                uploadedImage = null;
                showToast(err?.message || "Invalid image file", "error");
            }
        });

        panel.querySelector("#hive-item-modal-form")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const payload = {
                customName: panel.querySelector("#hi-custom-name").value.trim() || null,
                customCategory: panel.querySelector("#hi-custom-cat").value.trim() || null,
                customNote: panel.querySelector("#hi-note").value.trim() || null,
                availabilityStatus,
                active: availabilityStatus === "AVAILABLE",
            };

            if (clearCustomImage) {
                payload.clearCustomImage = true;
            } else if (imageSourceMode === "upload" && uploadedImage) {
                payload.imageBase64 = uploadedImage.imageBase64;
                payload.imageMimetype = uploadedImage.imageMimetype;
            } else if (imageSourceMode === "url") {
                const rawUrl = panel.querySelector("#hi-img-url").value.trim();
                if (rawUrl) payload.customImageUrl = rawUrl;
                else if (item.customImageUrl) payload.customImageUrl = null;
            }

            const submitBtn = panel.querySelector("#hi-submit");
            submitBtn.disabled = true;
            try {
                await apiPatch(`/api/admin/catalog/hive/${encodeURIComponent(item.id)}`, payload);
                showToast(`Saved customization for "${item.name}"`, "success");
                cleanup();
                closeModal();
                await loadStoreData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed saving Hive item customization", "error");
                submitBtn.disabled = false;
            }
        });
    });
}
