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
    renderCustomSelect,
    renderCustomSwitch,
    renderPillGroup,
    showToast,
    statusBadge,
    toLocalDateTimeInputValue,
    wireCustomSelects,
    wirePillGroup,
} from "../components.js";
import { getTheme, setTheme } from "../theme.js";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
export const STOREFRONT_BASE_URL = "https://zwush.store";

const LINK_GEN_MODES = [
    { value: "ITEM", label: "Item Glow" },
    { value: "FEATURED", label: "Featured" },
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
    } else if (mode === "FEATURED") {
        params.set("featured", "1");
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

    if (config?.openCheckout && (mode === "ITEM" || mode === "FEATURED")) {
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

function readImageFileAsBase64(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject(new Error("No file selected"));
            return;
        }
        if (!ALLOWED_MIME_TYPES.has(file.type)) {
            reject(new Error("Image must be JPEG, PNG, or WebP"));
            return;
        }
        if (file.size > MAX_UPLOAD_BYTES) {
            reject(new Error("Image exceeds 5 MB limit"));
            return;
        }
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
 * Loads Store & Settings data (accounts, maintenance, discount, vouchers, banners, featured, catalog, push).
 */
export async function loadStoreData(ctx) {
    const [accRes, maintRes, discRes, vouchRes, banRes, featRes, catRes, vapidRes, subsRes, localEndpoint] =
        await Promise.allSettled([
            apiGet("/api/accounts?includeArchived=true"),
            apiGet("/api/admin/maintenance"),
            apiGet("/api/vouchers/status"),
            apiGet("/api/vouchers"),
            apiGet("/api/banners/admin"),
            apiGet("/api/featured"),
            apiGet("/api/catalog"),
            apiGet("/api/admin/push/vapid-public-key"),
            apiGet("/api/admin/push/subscriptions"),
            detectLocalPushEndpoint(),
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
    if (featRes.status === "fulfilled") {
        state.featured = featRes.value.featured || null;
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
}

function renderAccountsCard(state) {
    const showArchived = Boolean(state.showArchivedAccounts);
    const visibleAccounts = state.accounts.filter((a) =>
        showArchived ? true : a.status !== "RETIRED" && a.status !== "BANNED"
    );
    const totalTokens = state.accountsSummary?.totalTokens ?? 0;
    const archivedCount = state.accountsSummary?.archivedCount ?? 0;

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Minecraft Gift Accounts</h3>
            <div style="font-size:12px;color:var(--text-muted);">
              Active pool: <strong class="mono" style="color:var(--accent-text);">${fmtNum(totalTokens)} tok</strong>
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
            visibleAccounts.length === 0
                ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">
                     No gift accounts match this filter. Click <strong>+ Add MS Account</strong> to link one via Microsoft Device Code.
                   </div>`
                : `<div style="display:flex;flex-direction:column;gap:8px;">
                    ${visibleAccounts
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
                                      ${a.costumeTokens > 0 ? ` &middot; ${fmtNum(a.costumeTokens)} costume tok` : ""}
                                    </div>
                                    ${
                                        a.statusNote
                                            ? `<div style="font-size:11.5px;color:var(--text-secondary);margin-top:3px;">Note: ${esc(a.statusNote)}</div>`
                                            : ""
                                    }
                                  </div>
                                  <strong class="mono" style="font-size:16px;color:var(--accent-text);flex-shrink:0;">${fmtNum(a.tokenBalance)} tok</strong>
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
    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Promo Vouchers</h3>
            <div style="font-size:12px;color:var(--text-muted);">${state.vouchers.length} configured voucher(s)</div>
          </div>
          <button type="button" id="btn-new-voucher" class="btn btn-sm btn-primary">+ New Voucher</button>
        </div>

        ${
            state.vouchers.length === 0
                ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);">No vouchers created yet.</div>`
                : `<div style="display:flex;flex-direction:column;gap:8px;">
                    ${state.vouchers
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
                   </div>`
        }
      </div>
    `;
}

function renderBannersAndFeaturedCard(state) {
    const feat = state.featured || {};

    return `
      <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:800;">Banners &amp; Featured Bundle</h3>
            <div style="font-size:12px;color:var(--text-muted);">${state.banners.length} promo banner(s)</div>
          </div>
          <button type="button" id="btn-new-banner" class="btn btn-sm btn-primary">+ New Banner</button>
        </div>

        <!-- Featured Bundle Box -->
        <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong style="font-size:13px;">Featured Promo Bundle</strong>
                ${
                    feat.configured
                        ? `<span class="badge ${feat.available && feat.enabled ? "badge-success" : "badge-warning"}">${feat.enabled ? (feat.available ? "LIVE" : esc(feat.unavailableReason || "UNAVAILABLE")) : "DISABLED"}</span>`
                        : `<span class="badge badge-muted">NOT SET</span>`
                }
              </div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                ${feat.itemName ? `${esc(feat.itemName)} — ${esc(feat.customMessage || "")}` : "Configure a featured item & promo banner for storefront/bot."}
              </div>
            </div>
            ${
                feat.configured
                    ? renderCustomSwitch({
                          id: "switch-featured-enabled",
                          checked: Boolean(feat.enabled),
                          label: "Toggle Featured Bundle",
                      })
                    : ""
            }
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            ${
                feat.hasImage
                    ? `<img src="/api/featured/image?v=${encodeURIComponent(feat.updatedAt || "")}" alt="Featured bundle" style="width:96px;height:52px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" />`
                    : `<span style="font-size:11.5px;color:var(--text-muted);">No image uploaded</span>`
            }
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" data-copy-store-url="${esc(buildStorefrontShareUrl({ targetMode: "FEATURED" }))}" class="btn btn-sm btn-secondary">Copy Link</button>
              <button type="button" id="btn-edit-featured" class="btn btn-sm btn-secondary">Configure Featured</button>
            </div>
          </div>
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
    const feat = state.featured || {};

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
    } else if (mode === "FEATURED") {
        modeFieldsHtml = `
          <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
            Redirects visitors to your active <strong>Featured Bundle</strong>
            ${feat.configured && feat.itemName ? ` (<span class="mono">${esc(feat.itemName)}</span>)` : ""}
            and glows it in the catalog (falls back to promo banner / top popular item if Featured is disabled).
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
            <div style="font-size:12px;color:var(--text-muted);">Build shareable zwush.store deep-links with spotlight glow, featured redirect &amp; voucher autofill</div>
          </div>
          <button type="button" id="btn-lg-reset" class="btn btn-sm btn-ghost">Reset</button>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar">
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
            mode === "ITEM" || mode === "FEATURED"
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

/**
 * Renders the Store & Settings management view.
 */
export function renderStoreView(ctx) {
    const { state } = ctx;
    return `
      <div id="store-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Store &amp; Settings</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">GiftAccounts, maintenance, discounts, vouchers, banners, PIN &amp; Web Push</div>
          </div>
          <button type="button" id="btn-refresh-store" class="btn btn-sm btn-secondary btn-pill">
            ${ICONS.refresh}<span>Refresh All</span>
          </button>
        </div>

        <div class="grid-2">
          ${renderAccountsCard(state)}
          ${renderStoreControlsCard(state)}
        </div>

        <div class="grid-2">
          ${renderVouchersCard(state)}
          ${renderBannersAndFeaturedCard(state)}
        </div>

        ${renderLinkGeneratorCard(state)}

        ${renderSecurityAndPushCards(state)}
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
        { value: "ITEM", label: "Open Store Item" },
        { value: "CATEGORY", label: "Filter Category" },
        { value: "VOUCHER", label: "Apply Voucher" },
        { value: "URL", label: "External HTTPS URL" },
    ];
    const catalogOpts = (ctx.state.catalogItems || []).map((it) => ({
        value: it.name,
        label: `${it.name} (${it.tokenCost} tok)`,
    }));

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
            <input id="b-cta" type="text" class="field-input" maxlength="50" value="${esc(existingBanner?.ctaLabel || "")}" placeholder="Shop Now" />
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
            <input id="b-action-val" type="text" class="field-input" maxlength="300" value="${esc(existingBanner?.actionValue || "")}" placeholder="Item name / URL / voucher" />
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
        const actionValInput = panel.querySelector("#b-action-val");
        const uploadBox = panel.querySelector("#b-img-upload-box");
        const urlBox = panel.querySelector("#b-img-url-box");

        const cleanupSelects = wireCustomSelects(panel, (act, val) => {
            if (act === "set-banner-act") {
                actionType = val;
                if (itemPickerWrap) {
                    itemPickerWrap.style.display = actionType === "ITEM" ? "block" : "none";
                }
            } else if (act === "pick-banner-item" && actionValInput) {
                actionValInput.value = val;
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
            const payload = {
                title: panel.querySelector("#b-title").value.trim(),
                subtitle: panel.querySelector("#b-subtitle").value.trim() || null,
                badge: panel.querySelector("#b-badge").value.trim() || null,
                ctaLabel: panel.querySelector("#b-cta").value.trim() || null,
                actionType,
                actionValue: actionType === "NONE" ? null : actionValInput.value.trim() || null,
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

function openFeaturedModal(ctx) {
    const feat = ctx.state.featured || {};
    const catalogOpts = (ctx.state.catalogItems || []).map((it) => ({
        value: it.name,
        label: `${it.name} (${it.tokenCost} tok)`,
    }));
    let selectedItem = feat.itemName || catalogOpts[0]?.value || "";
    let enabled = feat.configured ? Boolean(feat.enabled) : true;
    let uploadedImage = null;

    const html = `
      <form id="featured-modal-form" style="display:flex;flex-direction:column;gap:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">Configure Featured Bundle</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:5px;">
          <span style="font-size:12px;font-weight:700;">Featured Item Name</span>
          ${
              catalogOpts.length > 0
                  ? renderCustomSelect({
                        id: "f-item-select",
                        options: catalogOpts,
                        value: selectedItem,
                        action: "pick-featured-item",
                        placeholder: "Choose catalog item...",
                    })
                  : ""
          }
          <input id="f-item-input" type="text" class="field-input" value="${esc(selectedItem)}" maxlength="200" required placeholder="Exact active catalog item name" />
        </div>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Message</span>
          <textarea id="f-message" class="field-input" maxlength="1000" required placeholder="Featured bundle description...">${esc(feat.customMessage || "")}</textarea>
        </label>

        <label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
          <span>Promo Image ${feat.hasImage ? "(optional to replace current)" : "(required on first setup)"}</span>
          <input id="f-img-file" type="file" accept="image/jpeg,image/png,image/webp" class="field-input" />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span style="font-size:12.5px;font-weight:700;">Featured Bundle Enabled</span>
          ${renderCustomSwitch({ id: "f-enabled-switch", checked: enabled, label: "Featured Bundle Enabled" })}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="f-submit" class="btn btn-primary">Save Featured</button>
        </div>
      </form>
    `;

    openModal(html, (panel) => {
        const itemInput = panel.querySelector("#f-item-input");
        const cleanupSelects = wireCustomSelects(panel, (act, val) => {
            if (act === "pick-featured-item") {
                selectedItem = val;
                if (itemInput) itemInput.value = val;
            }
        });

        panel.querySelector("#f-img-file")?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) {
                uploadedImage = null;
                return;
            }
            try {
                uploadedImage = await readImageFileAsBase64(file);
                showToast("Featured image ready", "info");
            } catch (err) {
                uploadedImage = null;
                e.target.value = "";
                showToast(err?.message || "Invalid image", "error");
            }
        });

        panel.querySelector("#f-enabled-switch")?.addEventListener("click", (e) => {
            enabled = !enabled;
            e.currentTarget.setAttribute("aria-checked", enabled ? "true" : "false");
        });

        panel.querySelector("#featured-modal-form")?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const itemName = itemInput.value.trim();
            const customMessage = panel.querySelector("#f-message").value.trim();
            if (!itemName || !customMessage) {
                showToast("Item name and promo message are required", "error");
                return;
            }

            const payload = { itemName, customMessage, enabled };
            if (uploadedImage) {
                payload.imageBase64 = uploadedImage.imageBase64;
                payload.imageMimetype = uploadedImage.imageMimetype;
            }

            const submitBtn = panel.querySelector("#f-submit");
            submitBtn.disabled = true;
            try {
                await apiPut("/api/featured", payload);
                closeModal();
                showToast("Featured bundle updated", "success");
                await loadStoreData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed saving featured bundle", "error");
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

    viewRoot.querySelector("#btn-edit-featured")?.addEventListener("click", () => openFeaturedModal(ctx));

    viewRoot.querySelector("#switch-featured-enabled")?.addEventListener("click", async () => {
        const nextEnabled = !ctx.state.featured?.enabled;
        try {
            await apiPatch("/api/featured/toggle", { enabled: nextEnabled });
            showToast(`Featured bundle ${nextEnabled ? "enabled" : "disabled"}`, "success");
            await loadStoreData(ctx);
            ctx.render();
        } catch (err) {
            showToast(err?.message || "Failed toggling featured bundle", "error");
        }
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

    return () => {
        cleanupSelects();
    };
}
