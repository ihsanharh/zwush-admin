import {
    closeModal,
    esc,
    fmtDateTime,
    fmtNum,
    fmtRelativeTime,
    fmtRp,
    ICONS,
    openModal,
    paginateItems,
    renderPaginationBar,
    showToast,
    statusBadge,
} from "../components.js";
import {
    bindSalesPerformanceCard,
    computePriceBreakdown,
    getEffectiveFinanceSummary,
    loadFinanceSummary,
    renderSalesPerformanceCard,
} from "./finance.js";
import { computeGlobalInventory } from "../eraCost.js";
import { openBalanceSyncModal, openQuickLogModal } from "./ledger.js";
import { countOrdersNeedingAction } from "./orders.js";
import { loadPresenceData, loadVisitorProfiles, loadVisitorStats } from "./live.js";

export { computePriceBreakdown };

function computeOrderBusinessStats(orders = []) {
    const list = Array.isArray(orders) ? orders : [];
    const total = list.length;
    if (total === 0) {
        return {
            total: 0,
            successCount: 0,
            failedOrRefunded: 0,
            successRate: 0,
            refundFailRate: 0,
            giftedCount: 0,
            giftedRate: 0,
            repeatRate: 0,
            topProducts: [],
            allProducts: [],
            topBuyers: [],
            allOrderBuyers: [],
            avgDailyTokens: 0,
        };
    }

    let successCount = 0;
    let settledCount = 0;
    let failedOrRefunded = 0;
    let giftedCount = 0;
    let totalTokensLast30d = 0;
    const nowMs = Date.now();
    const thirtyDaysAgoMs = nowMs - 30 * 24 * 60 * 60 * 1000;

    const productMap = new Map();
    const buyerMap = new Map();

    for (const o of list) {
        const st = String(o?.status || "").toUpperCase();
        const isSuccess = st === "SUCCESS";
        const isFailOrRef = ["FAILED", "INSUFFICIENT_TOKENS", "REFUNDED", "REFUND_REQUESTED"].includes(st);
        const isExcluded = ["CANCELLED", "EXPIRED", "REFUNDED"].includes(st);

        if (isSuccess) successCount += 1;
        if (isFailOrRef) failedOrRefunded += 1;
        if (isSuccess || isFailOrRef) settledCount += 1;

        const recipient = String(o?.gamertag || "").trim();
        const buyerTag = String(o?.buyerGamertag || "").trim();
        const isGifted = Boolean(buyerTag && recipient && buyerTag.toLowerCase() !== recipient.toLowerCase());
        if (isGifted && !isExcluded) giftedCount += 1;

        const createdTs = new Date(o?.createdAt || 0).getTime() || 0;
        const nominal = Number(o?.totalNominal) || 0;
        const tokCost = Number(o?.tokenCost) || 0;

        if (isSuccess && createdTs >= thirtyDaysAgoMs && tokCost > 0) {
            totalTokensLast30d += tokCost;
        }

        if (!isExcluded && nominal > 0) {
            const itemKey = String(o?.itemName || "Unknown Item").trim();
            const cur = productMap.get(itemKey) || {
                itemName: itemKey,
                qty: 0,
                revenue: 0,
                lastAt: o?.createdAt || null,
                orders: [],
            };
            cur.qty += 1;
            cur.revenue += nominal;
            cur.orders.push(o);
            if (createdTs > (new Date(cur.lastAt || 0).getTime() || 0)) {
                cur.lastAt = o?.createdAt || cur.lastAt;
            }
            productMap.set(itemKey, cur);
        }

        if (isSuccess) {
            const actorKey = (buyerTag || recipient || String(o?.platformUserId || "Guest")).trim();
            const lowerKey = actorKey.toLowerCase();
            const b = buyerMap.get(lowerKey) || {
                gamertag: actorKey,
                selfCount: 0,
                giftCount: 0,
                totalSpend: 0,
                lastAt: o?.createdAt || null,
                recipients: new Set(),
                orders: [],
            };
            if (isGifted) {
                b.giftCount += 1;
                if (recipient) b.recipients.add(recipient);
            } else {
                b.selfCount += 1;
            }
            b.totalSpend += nominal;
            b.orders.push(o);
            if (createdTs > (new Date(b.lastAt || 0).getTime() || 0)) {
                b.lastAt = o?.createdAt || b.lastAt;
            }
            buyerMap.set(lowerKey, b);
        }
    }

    const totalProductRev = Array.from(productMap.values()).reduce((s, p) => s + p.revenue, 0);
    const allProducts = Array.from(productMap.values())
        .sort((a, b) => b.revenue - a.revenue || b.qty - a.qty)
        .map((p) => ({
            ...p,
            avgPrice: p.qty > 0 ? Math.round(p.revenue / p.qty) : 0,
            share: totalProductRev > 0 ? Math.max(4, Math.round((p.revenue / totalProductRev) * 100)) : 0,
            orders: [...p.orders].sort(
                (a, b) => (new Date(b.createdAt || 0).getTime() || 0) - (new Date(a.createdAt || 0).getTime() || 0)
            ),
        }));
    const topProducts = allProducts.slice(0, 5);

    const allOrderBuyers = Array.from(buyerMap.values())
        .map((b) => ({
            ...b,
            recipients: Array.from(b.recipients),
            orders: [...b.orders].sort(
                (a, b2) => (new Date(b2.createdAt || 0).getTime() || 0) - (new Date(a.createdAt || 0).getTime() || 0)
            ),
        }))
        .sort((a, b) => b.totalSpend - a.totalSpend || b.selfCount + b.giftCount - (a.selfCount + a.giftCount));
    const repeatBuyersCount = allOrderBuyers.filter((b) => b.selfCount + b.giftCount >= 2).length;
    const topBuyers = allOrderBuyers.slice(0, 5);

    const activeOrdersCount = list.filter(
        (o) => !["CANCELLED", "EXPIRED", "REFUNDED"].includes(String(o?.status || "").toUpperCase())
    ).length;

    return {
        total,
        successCount,
        failedOrRefunded,
        successRate: settledCount > 0 ? Math.round((successCount / settledCount) * 1000) / 10 : 0,
        refundFailRate: settledCount > 0 ? Math.round((failedOrRefunded / settledCount) * 1000) / 10 : 0,
        giftedCount,
        giftedRate: activeOrdersCount > 0 ? Math.round((giftedCount / activeOrdersCount) * 1000) / 10 : 0,
        repeatRate: allOrderBuyers.length > 0 ? Math.round((repeatBuyersCount / allOrderBuyers.length) * 1000) / 10 : 0,
        topProducts,
        allProducts,
        topBuyers,
        allOrderBuyers,
        avgDailyTokens: totalTokensLast30d / 30,
    };
}

function resolveVisitorMetricForRange(visitorStats, financeRange, salesCount) {
    const windows = visitorStats?.windows || {};
    const rangeMap = {
        day: { key: "24h", label: "24H Unique", val: Number(visitorStats?.todayWibUnique ?? windows["24h"]) || 0 },
        week: { key: "7d", label: "7D Unique", val: Number(windows["7d"]) || 0 },
        month: { key: "30d", label: "30D Unique", val: Number(windows["30d"]) || 0 },
        year: { key: "1y", label: "1Y Unique", val: Number(windows["1y"]) || 0 },
        all: { key: "all", label: "All-Time Unique", val: Number(windows.all) || 0 },
    };
    const picked = rangeMap[financeRange] || rangeMap.all;
    const unique = picked.val;
    const cvr = unique > 0 && salesCount > 0 ? Math.min(100, Math.round((salesCount / unique) * 1000) / 10) : 0;
    return {
        label: picked.label,
        unique,
        cvr,
        returnRate: Number(visitorStats?.returnRatePercent) || 0,
    };
}

function buildAllBuyersList(state, allOrderBuyers = []) {
    const merged = new Map();

    for (const b of allOrderBuyers) {
        const key = String(b.gamertag || "").trim().toLowerCase();
        if (!key) continue;
        merged.set(key, {
            gamertag: b.gamertag,
            online: false,
            selfCount: Number(b.selfCount) || 0,
            giftCount: Number(b.giftCount) || 0,
            totalSpend: Number(b.totalSpend) || 0,
            visits: 0,
            lastAt: b.lastAt || null,
            recipients: Array.isArray(b.recipients) ? b.recipients : [],
            orders: Array.isArray(b.orders) ? b.orders : [],
        });
    }

    const knownProfiles = (state.visitorProfiles?.profiles || []).filter(
        (p) => (p?.isKnown || p?.isPermanent) && p?.gamertag
    );
    for (const p of knownProfiles) {
        const key = String(p.gamertag || "").trim().toLowerCase();
        if (!key) continue;
        const existing = merged.get(key);
        const profileSelfCount = Number(p.selfOrderCount) || 0;
        const profileGiftCount = Number(p.giftOrderCount ?? p.giftedOrderCount) || 0;
        const profileSpend =
            (Number(p.selfSpendIdr ?? p.selfTotalNominal) || 0) +
            (Number(p.giftSpendIdr ?? p.giftedTotalNominal) || 0);
        const profileRecipients = Array.isArray(p.giftedRecipients) ? p.giftedRecipients : [];

        if (existing) {
            existing.online = Boolean(p.isOnline);
            existing.visits = Math.max(existing.visits, Number(p.visitCount) || 0);
            existing.selfCount = Math.max(existing.selfCount, profileSelfCount);
            existing.giftCount = Math.max(existing.giftCount, profileGiftCount);
            existing.totalSpend = Math.max(existing.totalSpend, profileSpend);
            const recSet = new Set([...existing.recipients, ...profileRecipients]);
            existing.recipients = Array.from(recSet);
            if (p.lastSeenAt) {
                const pTs = new Date(p.lastSeenAt).getTime() || 0;
                const eTs = new Date(existing.lastAt || 0).getTime() || 0;
                if (pTs > eTs) existing.lastAt = p.lastSeenAt;
            }
        } else {
            merged.set(key, {
                gamertag: p.gamertag,
                online: Boolean(p.isOnline),
                selfCount: profileSelfCount,
                giftCount: profileGiftCount,
                totalSpend: profileSpend,
                visits: Number(p.visitCount) || 0,
                lastAt: p.lastSeenAt || null,
                recipients: profileRecipients,
                orders: [],
            });
        }
    }

    return Array.from(merged.values()).sort(
        (a, b) =>
            b.totalSpend - a.totalSpend ||
            b.selfCount + b.giftCount - (a.selfCount + a.giftCount) ||
            b.visits - a.visits
    );
}

function compactPeriodBadgeLabel(rawLabel, financeRange, brazilOnly) {
    if (brazilOnly) return "Gamma Era";
    const map = {
        day: "Today",
        week: "7 Days",
        month: "30 Days",
        year: "1 Year",
        all: "All Time",
    };
    return map[financeRange] || String(rawLabel || "All Time").split("(")[0].trim();
}

function openProductDetailModal(product, ctx, { onBackToList = null } = {}) {
    if (!product) return;
    let page = 1;

    const renderBody = () => {
        const paged = paginateItems(product.orders || [], page, 10);
        page = paged.page;
        return `
          <div id="home-product-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${onBackToList ? `<button type="button" id="btn-prod-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Products</button>` : ""}
                  <span class="badge badge-accent mono">${product.share}% share</span>
                </div>
                <h3 style="margin:6px 0 0;font-size:17px;font-weight:900;word-break:break-word;">${esc(product.itemName)}</h3>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Units Sold</div>
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${fmtNum(product.qty)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Revenue</div>
                <div class="mono" style="font-size:15px;font-weight:900;color:var(--accent-text);margin-top:2px;">${fmtRp(product.revenue)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Avg Price</div>
                <div class="mono" style="font-size:15px;font-weight:900;margin-top:2px;">${fmtRp(product.avgPrice)}</div>
              </div>
            </div>

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Orders (${fmtNum(paged.total)})</div>
              ${
                  paged.total === 0
                      ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No matching order rows loaded.</div>`
                      : paged.items
                            .map(
                                (o) => `
                                  <button type="button" data-jump-order="${esc(o.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="mono" style="font-size:12.5px;">${esc(o.gamertag || "-")}</strong>
                                        ${statusBadge(o.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${esc(o.id)} &middot; ${esc(fmtDateTime(o.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${fmtRp(o.totalNominal)}</strong>
                                  </button>
                                `
                            )
                            .join("")
              }
              ${renderPaginationBar({
                  page: paged.page,
                  totalPages: paged.totalPages,
                  total: paged.total,
                  pageSize: 10,
                  action: "prod-detail-page",
                  label: "orders",
                  hideIfSingle: true,
              })}
            </div>
          </div>
        `;
    };

    const mount = (panel, { animateList = false } = {}) => {
        panel.innerHTML = renderBody();
        if (animateList) panel.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");
        panel.querySelector("#btn-prod-back")?.addEventListener("click", () => {
            if (typeof window !== "undefined" && window.history?.state?.overlay === "modal" && onBackToList) {
                window.history.back();
            } else {
                onBackToList?.();
            }
        });
        panel.querySelectorAll("[data-jump-order]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const oid = btn.getAttribute("data-jump-order");
                closeModal({ fromPopstate: true });
                ctx.navigateTo?.("orders", { orderId: oid });
            });
        });
        panel.querySelectorAll("[data-page-action='prod-detail-page']").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (btn.disabled) return;
                page = Math.max(1, Number(btn.getAttribute("data-page")) || 1);
                mount(panel, { animateList: true });
            });
        });
    };

    openModal(renderBody(), mount, {
        pushEvenIfOpen: Boolean(onBackToList),
        onBack: onBackToList ? () => onBackToList({ skipHistory: true }) : null,
    });
}

function openAllProductsModal(allProducts, ctx, { skipHistory = false } = {}) {
    let search = "";
    let sortBy = "revenue";
    let page = 1;

    const renderBody = () => {
        const q = search.trim().toLowerCase();
        const filtered = (allProducts || [])
            .filter((p) => !q || String(p.itemName || "").toLowerCase().includes(q))
            .sort((a, b) =>
                sortBy === "qty" ? b.qty - a.qty || b.revenue - a.revenue : b.revenue - a.revenue || b.qty - a.qty
            );
        const paged = paginateItems(filtered, page, 10);
        page = paged.page;

        return `
          <div id="home-all-products" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Selling Products</h3>
                <div style="font-size:12px;color:var(--text-muted);">${fmtNum(allProducts.length)} unique items &middot; Tap any item for order breakdown</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-products-search"
                type="search"
                class="field-input"
                value="${esc(search)}"
                placeholder="Search item name..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-prod-sort="revenue" class="btn btn-sm btn-pill ${sortBy === "revenue" ? "btn-primary" : "btn-secondary"}">Revenue</button>
                <button type="button" data-prod-sort="qty" class="btn btn-sm btn-pill ${sortBy === "qty" ? "btn-primary" : "btn-secondary"}">Units</button>
              </div>
            </div>

            ${
                paged.total === 0
                    ? `<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No products match "${esc(search)}".</div>`
                    : `<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${paged.items
                             .map(
                                 (item, idx) => `
                                   <button type="button" data-pick-product="${esc(item.itemName)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;">
                                       <div class="truncate" style="min-width:0;font-size:13px;">
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;">#${paged.startIdx + idx + 1}</span>
                                         <strong style="margin-left:4px;">${esc(item.itemName)}</strong>
                                       </div>
                                       <span class="mono" style="font-weight:800;font-size:13px;color:var(--accent-text);flex-shrink:0;">${fmtRp(item.revenue)}</span>
                                     </div>
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:11.5px;color:var(--text-muted);">
                                       <span class="mono">${fmtNum(item.qty)} sold &middot; Avg ${fmtRp(item.avgPrice)}</span>
                                       <span class="mono">${item.share}% share &rarr;</span>
                                     </div>
                                     <div style="width:100%;height:5px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${item.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `
                             )
                             .join("")}
                         </div>
                         ${renderPaginationBar({
                             page: paged.page,
                             totalPages: paged.totalPages,
                             total: paged.total,
                             pageSize: 10,
                             action: "all-products-page",
                             label: "products",
                             hideIfSingle: true,
                         })}
                       </div>`
            }
          </div>
        `;
    };

    const mount = (panel, keepFocus = false, selPos = null, animateList = false) => {
        panel.innerHTML = renderBody();
        if (animateList && !keepFocus) panel.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");
        const searchEl = panel.querySelector("#modal-products-search");
        if (keepFocus && searchEl) {
            searchEl.focus();
            if (selPos !== null) searchEl.setSelectionRange(selPos, selPos);
        }
        searchEl?.addEventListener("input", (e) => {
            search = e.target.value || "";
            page = 1;
            mount(panel, true, e.target.selectionStart, false);
        });
        panel.querySelectorAll("[data-prod-sort]").forEach((btn) => {
            btn.addEventListener("click", () => {
                sortBy = btn.getAttribute("data-prod-sort") || "revenue";
                page = 1;
                mount(panel, false, null, true);
            });
        });
        panel.querySelectorAll("[data-pick-product]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const name = btn.getAttribute("data-pick-product");
                const found = (allProducts || []).find((p) => p.itemName === name);
                if (found) {
                    openProductDetailModal(found, ctx, {
                        onBackToList: (opts) => openAllProductsModal(allProducts, ctx, opts),
                    });
                }
            });
        });
        panel.querySelectorAll("[data-page-action='all-products-page']").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (btn.disabled) return;
                page = Math.max(1, Number(btn.getAttribute("data-page")) || 1);
                mount(panel, false, null, true);
            });
        });
    };

    openModal(renderBody(), mount, { skipHistory });
}

function openBuyerDetailModal(buyer, ctx, { onBackToList = null } = {}) {
    if (!buyer) return;
    let page = 1;
    const totalOrders = (Number(buyer.selfCount) || 0) + (Number(buyer.giftCount) || 0);
    const matchingOrders =
        buyer.orders && buyer.orders.length > 0
            ? buyer.orders
            : (ctx.state.orders || []).filter((o) => {
                  const g = String(buyer.gamertag || "").toLowerCase();
                  return (
                      String(o?.buyerGamertag || "").toLowerCase() === g ||
                      String(o?.gamertag || "").toLowerCase() === g
                  );
              });

    const renderBody = () => {
        const paged = paginateItems(matchingOrders, page, 10);
        page = paged.page;
        return `
          <div id="home-buyer-detail" style="display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  ${onBackToList ? `<button type="button" id="btn-buyer-back" class="btn btn-sm btn-ghost btn-pill" style="padding:2px 8px;min-height:26px;">&lsaquo; All Buyers</button>` : ""}
                  ${buyer.online ? `<span class="badge badge-success">ONLINE NOW</span>` : ""}
                  ${buyer.visits > 0 ? `<span class="badge badge-neutral mono">${fmtNum(buyer.visits)} visits</span>` : ""}
                </div>
                <h3 class="mono" style="margin:6px 0 0;font-size:18px;font-weight:900;word-break:break-word;">${esc(buyer.gamertag)}</h3>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                  Last activity: ${esc(fmtRelativeTime(buyer.lastAt))}${buyer.lastAt ? ` (${esc(fmtDateTime(buyer.lastAt))})` : ""}
                </div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Total Spend</div>
                <div class="mono" style="font-size:14.5px;font-weight:900;color:var(--accent-text);margin-top:2px;">${fmtRp(buyer.totalSpend)}</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">Self Orders</div>
                <div class="mono" style="font-size:16px;font-weight:900;margin-top:2px;">${fmtNum(buyer.selfCount)}x</div>
              </div>
              <div class="recessed" style="padding:10px 12px;">
                <div style="font-size:11px;color:var(--text-muted);">For Others</div>
                <div class="mono" style="font-size:16px;font-weight:900;color:var(--purple);margin-top:2px;">${fmtNum(buyer.giftCount)}x</div>
              </div>
            </div>

            ${
                buyer.recipients && buyer.recipients.length > 0
                    ? `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
                         <span style="color:var(--text-muted);font-weight:700;">Bought for:</span>
                         ${buyer.recipients.map((r) => `<span class="badge badge-purple mono">${esc(r)}</span>`).join("")}
                       </div>`
                    : ""
            }

            <div data-modal-list style="display:flex;flex-direction:column;gap:8px;">
              <div style="font-size:12px;font-weight:800;color:var(--text-secondary);">Order History (${fmtNum(Math.max(totalOrders, paged.total))})</div>
              ${
                  paged.total === 0
                      ? `<div class="recessed" style="padding:14px;font-size:12.5px;color:var(--text-muted);text-align:center;">No loaded order rows for this buyer yet.</div>`
                      : paged.items
                            .map((o) => {
                                const isGift = Boolean(
                                    o.buyerGamertag &&
                                        o.gamertag &&
                                        String(o.buyerGamertag).toLowerCase() !== String(o.gamertag).toLowerCase()
                                );
                                return `
                                  <button type="button" data-jump-order="${esc(o.id)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                    <div style="min-width:0;">
                                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <strong class="truncate" style="font-size:13px;">${esc(o.itemName)}</strong>
                                        ${isGift ? `<span class="badge badge-purple">FOR &rarr; ${esc(o.gamertag)}</span>` : ""}
                                        ${statusBadge(o.status)}
                                      </div>
                                      <div class="mono truncate" style="font-size:11px;color:var(--text-muted);margin-top:2px;">
                                        ${esc(o.id)} &middot; ${esc(fmtDateTime(o.createdAt))}
                                      </div>
                                    </div>
                                    <strong class="mono" style="font-size:13px;flex-shrink:0;">${fmtRp(o.totalNominal)}</strong>
                                  </button>
                                `;
                            })
                            .join("")
              }
              ${renderPaginationBar({
                  page: paged.page,
                  totalPages: paged.totalPages,
                  total: paged.total,
                  pageSize: 10,
                  action: "buyer-detail-page",
                  label: "orders",
                  hideIfSingle: true,
              })}
            </div>
          </div>
        `;
    };

    const mount = (panel, { animateList = false } = {}) => {
        panel.innerHTML = renderBody();
        if (animateList) panel.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");
        panel.querySelector("#btn-buyer-back")?.addEventListener("click", () => {
            if (typeof window !== "undefined" && window.history?.state?.overlay === "modal" && onBackToList) {
                window.history.back();
            } else {
                onBackToList?.();
            }
        });
        panel.querySelectorAll("[data-jump-order]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const oid = btn.getAttribute("data-jump-order");
                closeModal({ fromPopstate: true });
                ctx.navigateTo?.("orders", { orderId: oid });
            });
        });
        panel.querySelectorAll("[data-page-action='buyer-detail-page']").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (btn.disabled) return;
                page = Math.max(1, Number(btn.getAttribute("data-page")) || 1);
                mount(panel, { animateList: true });
            });
        });
    };

    openModal(renderBody(), mount, {
        pushEvenIfOpen: Boolean(onBackToList),
        onBack: onBackToList ? () => onBackToList({ skipHistory: true }) : null,
    });
}

function openAllBuyersModal(allBuyers, ctx, { skipHistory = false } = {}) {
    let search = "";
    let filter = "ALL";
    let sortBy = "spend";
    let page = 1;

    const renderBody = () => {
        const q = search.trim().toLowerCase();
        const filtered = (allBuyers || [])
            .filter((b) => {
                if (filter === "REPEAT" && b.selfCount + b.giftCount < 2) return false;
                if (filter === "GIFTED" && b.giftCount <= 0) return false;
                if (q && !String(b.gamertag || "").toLowerCase().includes(q)) return false;
                return true;
            })
            .sort((a, b) =>
                sortBy === "orders"
                    ? b.selfCount + b.giftCount - (a.selfCount + a.giftCount) || b.totalSpend - a.totalSpend
                    : b.totalSpend - a.totalSpend || b.selfCount + b.giftCount - (a.selfCount + a.giftCount)
            );
        const paged = paginateItems(filtered, page, 10);
        page = paged.page;

        return `
          <div id="home-all-buyers" style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <h3 style="margin:0;font-size:16.5px;font-weight:900;">All Buyers &amp; LTV Directory</h3>
                <div style="font-size:12px;color:var(--text-muted);">${fmtNum(allBuyers.length)} total buyers &middot; Tap any buyer to view full history</div>
              </div>
              <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
            </div>

            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <input
                id="modal-buyers-search"
                type="search"
                class="field-input"
                value="${esc(search)}"
                placeholder="Search buyer gamertag..."
                style="flex:1;min-width:180px;"
              />
              <div style="display:inline-flex;gap:4px;">
                <button type="button" data-buyer-sort="spend" class="btn btn-sm btn-pill ${sortBy === "spend" ? "btn-primary" : "btn-secondary"}">Spend</button>
                <button type="button" data-buyer-sort="orders" class="btn btn-sm btn-pill ${sortBy === "orders" ? "btn-primary" : "btn-secondary"}">Orders</button>
              </div>
            </div>

            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" data-buyer-filter="ALL" class="btn btn-sm btn-pill ${filter === "ALL" ? "btn-primary" : "btn-secondary"}">All (${fmtNum(allBuyers.length)})</button>
              <button type="button" data-buyer-filter="REPEAT" class="btn btn-sm btn-pill ${filter === "REPEAT" ? "btn-primary" : "btn-secondary"}">Repeat 2+ (${fmtNum(allBuyers.filter((b) => b.selfCount + b.giftCount >= 2).length)})</button>
              <button type="button" data-buyer-filter="GIFTED" class="btn btn-sm btn-pill ${filter === "GIFTED" ? "btn-primary" : "btn-secondary"}">For Others (${fmtNum(allBuyers.filter((b) => b.giftCount > 0).length)})</button>
            </div>

            ${
                paged.total === 0
                    ? `<div data-modal-list class="recessed" style="padding:18px;text-align:center;font-size:12.5px;color:var(--text-muted);">No buyers match this filter.</div>`
                    : `<div data-modal-list style="display:flex;flex-direction:column;gap:10px;">
                         <div style="display:flex;flex-direction:column;gap:8px;">
                         ${paged.items
                             .map(
                                 (b, idx) => `
                                   <button type="button" data-pick-buyer="${esc(b.gamertag)}" class="recessed" style="width:100%;padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <span class="mono" style="font-size:11px;color:var(--text-muted);">#${paged.startIdx + idx + 1}</span>
                                         ${b.online ? `<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>` : ""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${esc(b.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${fmtNum(b.selfCount)}x &middot; For Others ${fmtNum(b.giftCount)}x${b.visits > 0 ? ` &middot; ${fmtNum(b.visits)} visits` : ""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13px;color:var(--accent-text);">${fmtRp(b.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${esc(fmtRelativeTime(b.lastAt))}</div>
                                     </div>
                                   </button>
                                 `
                             )
                             .join("")}
                         </div>
                         ${renderPaginationBar({
                             page: paged.page,
                             totalPages: paged.totalPages,
                             total: paged.total,
                             pageSize: 10,
                             action: "all-buyers-page",
                             label: "buyers",
                             hideIfSingle: true,
                         })}
                       </div>`
            }
          </div>
        `;
    };

    const mount = (panel, keepFocus = false, selPos = null, animateList = false) => {
        panel.innerHTML = renderBody();
        if (animateList && !keepFocus) panel.querySelector("[data-modal-list]")?.classList.add("zw-panel-enter");
        const searchEl = panel.querySelector("#modal-buyers-search");
        if (keepFocus && searchEl) {
            searchEl.focus();
            if (selPos !== null) searchEl.setSelectionRange(selPos, selPos);
        }
        searchEl?.addEventListener("input", (e) => {
            search = e.target.value || "";
            page = 1;
            mount(panel, true, e.target.selectionStart, false);
        });
        panel.querySelectorAll("[data-buyer-filter]").forEach((btn) => {
            btn.addEventListener("click", () => {
                filter = btn.getAttribute("data-buyer-filter") || "ALL";
                page = 1;
                mount(panel, false, null, true);
            });
        });
        panel.querySelectorAll("[data-buyer-sort]").forEach((btn) => {
            btn.addEventListener("click", () => {
                sortBy = btn.getAttribute("data-buyer-sort") || "spend";
                page = 1;
                mount(panel, false, null, true);
            });
        });
        panel.querySelectorAll("[data-pick-buyer]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const tag = btn.getAttribute("data-pick-buyer");
                const found = (allBuyers || []).find((b) => b.gamertag === tag);
                if (found) {
                    openBuyerDetailModal(found, ctx, {
                        onBackToList: (opts) => openAllBuyersModal(allBuyers, ctx, opts),
                    });
                }
            });
        });
        panel.querySelectorAll("[data-page-action='all-buyers-page']").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (btn.disabled) return;
                page = Math.max(1, Number(btn.getAttribute("data-page")) || 1);
                mount(panel, false, null, true);
            });
        });
    };

    openModal(renderBody(), mount, { skipHistory });
}

/**
 * Renders the Zwush Vault Business Overview (Home) — executive KPIs, operational alerts,
 * revenue/profit performance, top products, recent orders, and repeat buyer intelligence.
 * Dedicated Bank/Treasury balances, Wallets, Ledger, and Calculators live cleanly in Finance.
 */
export function renderHomeView(ctx) {
    const { state } = ctx;
    const summary = getEffectiveFinanceSummary(state);
    const perf = summary?.performance || {
        label: "All Time",
        grossRevenue: 0,
        capitalCost: 0,
        opCost: 0,
        grossProfit: 0,
        netProfit: 0,
        marginPercent: 0,
        salesCount: 0,
        aov: 0,
    };

    const actionCount = countOrdersNeedingAction(state.orders || []);
    const qrisBalance = Number(summary?.channels?.QRIS) || 0;
    const globalInv = computeGlobalInventory(summary, state.accounts, state.ledgerEntries);
    const orderStats = computeOrderBusinessStats(state.orders || []);
    const totalOnline = Number(state.presence?.totalOnline) || 0;
    const inCheckoutNow =
        (Number(state.presence?.byStage?.checkout) || 0) + (Number(state.presence?.byStage?.qris) || 0);
    const visitorMetric = resolveVisitorMetricForRange(
        state.visitorStats,
        state.financeRange || "all",
        Number(perf.salesCount) || 0
    );

    const runwayDays =
        orderStats.avgDailyTokens > 0 && globalInv.totalTokens > 0
            ? Math.round(globalInv.totalTokens / orderStats.avgDailyTokens)
            : null;
    const costumeSuffix = globalInv.totalCostumeTokens > 0 ? ` + ${fmtNum(globalInv.totalCostumeTokens)} cos` : "";
    const runwayText =
        globalInv.totalAllTokens <= 0
            ? "0 tok"
            : runwayDays !== null
            ? `~${runwayDays}d runway (${fmtNum(globalInv.totalTokens)} tok${costumeSuffix})`
            : `${fmtNum(globalInv.totalTokens)} tok${costumeSuffix} ready`;

    const recentOrders = [...(state.orders || [])]
        .sort((a, b) => (new Date(b.createdAt || 0).getTime() || 0) - (new Date(a.createdAt || 0).getTime() || 0))
        .slice(0, 5);

    const allBuyers = buildAllBuyersList(state, orderStats.allOrderBuyers);
    const topBuyers = allBuyers.slice(0, 5);
    const categories = (summary?.categories || []).filter((c) => c.code === "HIVE" || c.code === "COIN");
    const hiveEvent = state.hiveEventSale || null;
    const periodBadge = compactPeriodBadgeLabel(perf.label, state.financeRange || "all", Boolean(state.brazilEraOnly));

    return `
      <div id="home-view-root" style="display:flex;flex-direction:column;gap:18px;">
        ${!summary ? `<div class="zwush-progress-track"><div class="zwush-progress-bar"></div></div>` : ""}

        <!-- Executive Header -->
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Business Overview</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">
              ${esc(perf.label)} &middot; ${state.maintenance?.active ? "Maintenance Mode" : "Storefront Live"} &middot;
              <span class="mono" style="color:var(--accent-text);font-weight:700;">${fmtNum(totalOnline)} online</span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
            <button type="button" id="btn-refresh-home" class="btn btn-sm btn-secondary btn-pill">
              ${ICONS.refresh}<span>${state.financeLoading ? "Syncing..." : "Refresh"}</span>
            </button>
            <button type="button" data-open-quicklog="COIN_SALE" class="btn btn-sm btn-primary btn-pill">
              ${ICONS.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <!-- Operational Alerts Strip -->
        <div class="no-scrollbar" data-scroll-preserve="home-alerts" style="display:flex;align-items:center;gap:8px;overflow-x:auto;padding-bottom:2px;">
          ${
              actionCount > 0
                  ? `<button type="button" data-nav="orders" data-nav-order-filter="NEEDS_ACTION" class="badge badge-warning" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--warning);flex-shrink:0;"></span>
                       <span>${fmtNum(actionCount)} Order(s) Need Action</span>
                     </button>`
                  : `<button type="button" data-nav="orders" class="badge badge-success" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>
                       <span>All Orders Clear</span>
                     </button>`
          }
          ${
              qrisBalance > 0
                  ? `<button type="button" data-open-balance-sync="transfer" class="badge badge-accent mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       GoPay QRIS ${fmtRp(qrisBalance)} ready to settle
                     </button>`
                  : `<button type="button" data-nav="finance" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Treasury: ${fmtRp(summary?.bankBalance || 0)}
                     </button>`
          }
          <button type="button" data-nav-finance-subtab="wallets" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            Stock: ${esc(runwayText)}
          </button>
          <button type="button" data-nav="live" class="badge badge-info" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
            <span class="${totalOnline > 0 ? "live-pulse-dot" : ""}" style="width:7px;height:7px;border-radius:99px;background:var(--info);flex-shrink:0;"></span>
            <span>${fmtNum(totalOnline)} Live${inCheckoutNow > 0 ? ` · ${inCheckoutNow} Checkout` : ""}</span>
          </button>
          ${
              hiveEvent?.enabled
                  ? `<button type="button" data-nav-store-subtab="promos" class="badge badge-purple" style="padding:7px 13px;font-size:12px;flex-shrink:0;">
                       Event: ${esc(hiveEvent.eventName || "Hive Sale")} (-${Number(hiveEvent.discountPercent) || 0}%)
                     </button>`
                  : ""
          }
        </div>

        <!-- Core Business KPI Strip -->
        <div class="grid-4">
          <div class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Gross Revenue</span>
              <span class="badge badge-muted" style="font-size:10.5px;">${esc(periodBadge)}</span>
            </div>
            <div class="mono kpi-val">${fmtRp(perf.grossRevenue)}</div>
            <div class="mono kpi-sub">AOV <strong style="color:var(--text-secondary);">${fmtRp(perf.aov)}</strong></div>
          </div>

          <button type="button" data-nav="finance" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Net Profit</span>
              <span class="badge ${perf.netProfit >= 0 ? "badge-success" : "badge-danger"} mono" style="font-size:10.5px;">${perf.marginPercent}%</span>
            </div>
            <div class="mono kpi-val" style="color:${perf.netProfit >= 0 ? "var(--success)" : "var(--danger)"};">${fmtRp(perf.netProfit)}</div>
            <div class="mono kpi-sub">COGS ${fmtRp(perf.capitalCost)}</div>
          </button>

          <button type="button" data-nav="orders" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Completed Sales</span>
              <span class="badge badge-info mono" style="font-size:10.5px;">${orderStats.successRate}% ok</span>
            </div>
            <div class="mono kpi-val">${fmtNum(perf.salesCount)}</div>
            <div class="mono kpi-sub">Repeat ${orderStats.repeatRate}% &middot; For Others ${orderStats.giftedRate}%</div>
          </button>

          <button type="button" data-nav="live" class="surface kpi-card">
            <div class="kpi-head">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${esc(visitorMetric.label)}</span>
              <span class="badge badge-purple mono" style="font-size:10.5px;">${visitorMetric.cvr}% CVR</span>
            </div>
            <div class="mono kpi-val">${fmtNum(visitorMetric.unique)}</div>
            <div class="mono kpi-sub">${visitorMetric.returnRate}% returning &middot; ${fmtNum(totalOnline)} live</div>
          </button>
        </div>

        <!-- Business Intelligence Row: Sales Performance + Top Products & Mix -->
        <div class="grid-split">
          <div style="display:flex;flex-direction:column;gap:14px;min-width:0;">
            ${renderSalesPerformanceCard(ctx)}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Selling Products</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap any item or view all (${fmtNum(orderStats.allProducts.length)})</div>
              </div>
              <button type="button" id="btn-home-all-products" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${fmtNum(orderStats.allProducts.length)}) &rarr;</button>
            </div>

            ${
                orderStats.topProducts.length === 0
                    ? `<div class="recessed" style="padding:16px;font-size:12.5px;color:var(--text-muted);text-align:center;">No completed orders yet to rank products.</div>`
                    : `<div style="display:flex;flex-direction:column;gap:8px;">
                         ${orderStats.topProducts
                             .map(
                                 (item) => `
                                   <button type="button" data-home-product="${esc(item.itemName)}" class="recessed" style="width:100%;padding:10px 12px;display:flex;flex-direction:column;gap:6px;text-align:left;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font-size:12.5px;">
                                       <div class="truncate" style="min-width:0;">
                                         <strong>${esc(item.itemName)}</strong>
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;"> &middot; ${fmtNum(item.qty)}x</span>
                                       </div>
                                       <span class="mono" style="font-weight:800;flex-shrink:0;">${fmtRp(item.revenue)}</span>
                                     </div>
                                     <div style="width:100%;height:6px;border-radius:999px;background:var(--bg-surface);overflow:hidden;">
                                       <div style="width:${item.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </button>
                                 `
                             )
                             .join("")}
                       </div>`
            }

            ${
                categories.length > 0
                    ? `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--border);">
                         ${categories
                             .map(
                                 (c) => `
                                   <div class="recessed" style="padding:10px 12px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11.5px;color:var(--text-muted);">
                                       <span class="truncate">${esc(c.label)}</span>
                                       <strong class="mono">${c.revenueSharePercent}%</strong>
                                     </div>
                                     <div class="mono" style="font-size:14px;font-weight:800;margin-top:3px;">${fmtRp(c.grossRevenue)}</div>
                                   </div>
                                 `
                             )
                             .join("")}
                       </div>`
                    : ""
            }
          </div>
        </div>

        <!-- Operations & Customer Intelligence Row -->
        <div class="grid-split">
          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Recent Orders</h2>
                <div style="font-size:12px;color:var(--text-muted);">
                  Fulfillment <strong class="mono" style="color:var(--success);">${orderStats.successRate}%</strong> &middot;
                  Refund/Fail <strong class="mono" style="color:var(--danger);">${orderStats.refundFailRate}%</strong>
                </div>
              </div>
              <button type="button" data-nav="orders" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">Open Queue &rarr;</button>
            </div>

            ${
                recentOrders.length === 0
                    ? `<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No orders loaded yet.</div>`
                    : `<div style="display:flex;flex-direction:column;gap:8px;">
                         ${recentOrders
                             .map((o) => {
                                 const isGifted = Boolean(
                                     o.buyerGamertag &&
                                         o.gamertag &&
                                         String(o.buyerGamertag).toLowerCase() !== String(o.gamertag).toLowerCase()
                                 );
                                 return `
                                   <button type="button" data-nav-order-id="${esc(o.id)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                         <strong class="truncate" style="font-size:13.5px;">${esc(o.itemName)}</strong>
                                         ${isGifted ? `<span class="badge badge-purple" style="font-size:10px;padding:1px 7px;">FOR OTHER</span>` : ""}
                                       </div>
                                       <div class="mono truncate" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         ${esc(o.gamertag)} &middot; ${esc(o.id)} &middot; ${esc(fmtRelativeTime(o.createdAt))}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                                       <strong class="mono" style="font-size:13.5px;">${fmtRp(o.totalNominal)}</strong>
                                       ${statusBadge(o.status)}
                                     </div>
                                   </button>
                                 `;
                             })
                             .join("")}
                       </div>`
            }
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div style="min-width:0;">
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Repeat Buyers</h2>
                <div style="font-size:12px;color:var(--text-muted);">Tap a buyer or view all (${fmtNum(allBuyers.length)})</div>
              </div>
              <button type="button" id="btn-home-all-buyers" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">All (${fmtNum(allBuyers.length)}) &rarr;</button>
            </div>

            ${
                topBuyers.length === 0
                    ? `<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No buyer profiles recorded yet.</div>`
                    : `<div style="display:flex;flex-direction:column;gap:8px;">
                         ${topBuyers
                             .map(
                                 (b) => `
                                   <button type="button" data-home-buyer="${esc(b.gamertag)}" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;">
                                         ${b.online ? `<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>` : ""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${esc(b.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${fmtNum(b.selfCount)}x &middot; For Others ${fmtNum(b.giftCount)}x${b.visits > 0 ? ` &middot; ${fmtNum(b.visits)} visits` : ""}
                                       </div>
                                     </div>
                                     <div style="text-align:right;flex-shrink:0;">
                                       <strong class="mono" style="font-size:13.5px;color:var(--accent-text);">${fmtRp(b.totalSpend)}</strong>
                                       <div class="mono" style="font-size:11px;color:var(--text-muted);margin-top:2px;">${esc(fmtRelativeTime(b.lastAt))}</div>
                                     </div>
                                   </button>
                                 `
                             )
                             .join("")}
                       </div>`
            }
          </div>
        </div>
      </div>
    `;
}

/**
 * Binds interactive events for the Home Business Overview view and returns a cleanup callback.
 */
export function bindHomeView(rootEl, ctx) {
    const viewRoot = rootEl.querySelector("#home-view-root");
    if (!viewRoot) return () => {};

    bindSalesPerformanceCard(viewRoot, ctx);

    const getStatsAndBuyers = () => {
        const orderStats = computeOrderBusinessStats(ctx.state.orders || []);
        const allBuyers = buildAllBuyersList(ctx.state, orderStats.allOrderBuyers);
        return { orderStats, allBuyers };
    };

    viewRoot.querySelector("#btn-home-all-products")?.addEventListener("click", () => {
        const { orderStats } = getStatsAndBuyers();
        openAllProductsModal(orderStats.allProducts, ctx);
    });

    viewRoot.querySelectorAll("[data-home-product]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-home-product");
            const { orderStats } = getStatsAndBuyers();
            const found = orderStats.allProducts.find((p) => p.itemName === name);
            if (found) {
                openProductDetailModal(found, ctx, {
                    onBackToList: () => openAllProductsModal(orderStats.allProducts, ctx),
                });
            }
        });
    });

    viewRoot.querySelector("#btn-home-all-buyers")?.addEventListener("click", () => {
        const { allBuyers } = getStatsAndBuyers();
        openAllBuyersModal(allBuyers, ctx);
    });

    viewRoot.querySelectorAll("[data-home-buyer]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const tag = btn.getAttribute("data-home-buyer");
            const { allBuyers } = getStatsAndBuyers();
            const found = allBuyers.find((b) => b.gamertag === tag);
            if (found) {
                openBuyerDetailModal(found, ctx, {
                    onBackToList: () => openAllBuyersModal(allBuyers, ctx),
                });
            }
        });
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

    viewRoot.querySelector("#btn-refresh-home")?.addEventListener("click", async () => {
        ctx.state.financeLoading = true;
        try {
            await Promise.allSettled([
                loadFinanceSummary(ctx),
                loadPresenceData(ctx),
                loadVisitorStats(ctx),
                loadVisitorProfiles(ctx),
            ]);
            showToast("Business overview synced", "success");
        } catch (err) {
            showToast(err?.message || "Failed syncing business overview", "error");
        } finally {
            ctx.state.financeLoading = false;
            ctx.render();
        }
    });

    return () => {};
}
