import {
    esc,
    fmtNum,
    fmtRelativeTime,
    fmtRp,
    ICONS,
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
            topBuyers: [],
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
            const cur = productMap.get(itemKey) || { itemName: itemKey, qty: 0, revenue: 0 };
            cur.qty += 1;
            cur.revenue += nominal;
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
            };
            if (isGifted) b.giftCount += 1;
            else b.selfCount += 1;
            b.totalSpend += nominal;
            if (createdTs > (new Date(b.lastAt || 0).getTime() || 0)) {
                b.lastAt = o?.createdAt || b.lastAt;
            }
            buyerMap.set(lowerKey, b);
        }
    }

    const totalProductRev = Array.from(productMap.values()).reduce((s, p) => s + p.revenue, 0);
    const topProducts = Array.from(productMap.values())
        .sort((a, b) => b.revenue - a.revenue || b.qty - a.qty)
        .slice(0, 5)
        .map((p) => ({
            ...p,
            share: totalProductRev > 0 ? Math.max(4, Math.round((p.revenue / totalProductRev) * 100)) : 0,
        }));

    const allBuyers = Array.from(buyerMap.values());
    const repeatBuyersCount = allBuyers.filter((b) => b.selfCount + b.giftCount >= 2).length;
    const topBuyers = allBuyers
        .sort((a, b) => b.totalSpend - a.totalSpend || b.selfCount + b.giftCount - (a.selfCount + a.giftCount))
        .slice(0, 5);

    const activeOrdersCount = list.filter((o) => !["CANCELLED", "EXPIRED", "REFUNDED"].includes(String(o?.status || "").toUpperCase())).length;

    return {
        total,
        successCount,
        failedOrRefunded,
        successRate: settledCount > 0 ? Math.round((successCount / settledCount) * 1000) / 10 : 0,
        refundFailRate: settledCount > 0 ? Math.round((failedOrRefunded / settledCount) * 1000) / 10 : 0,
        giftedCount,
        giftedRate: activeOrdersCount > 0 ? Math.round((giftedCount / activeOrdersCount) * 1000) / 10 : 0,
        repeatRate: allBuyers.length > 0 ? Math.round((repeatBuyersCount / allBuyers.length) * 1000) / 10 : 0,
        topProducts,
        topBuyers,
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

function buildTopBuyersList(state, orderFallbackBuyers) {
    const knownProfiles = (state.visitorProfiles?.profiles || []).filter((p) => p?.isKnown && p?.gamertag);
    if (knownProfiles.length > 0) {
        return knownProfiles
            .map((p) => ({
                gamertag: p.gamertag,
                online: Boolean(p.isOnline),
                selfCount: Number(p.selfOrderCount) || 0,
                giftCount: Number(p.giftedOrderCount) || 0,
                totalSpend: (Number(p.selfTotalNominal) || 0) + (Number(p.giftedTotalNominal) || 0),
                visits: Number(p.visitCount) || 0,
                lastAt: p.lastSeenAt || null,
            }))
            .sort((a, b) => b.totalSpend - a.totalSpend || b.visits - a.visits)
            .slice(0, 5);
    }
    return orderFallbackBuyers.map((b) => ({
        ...b,
        online: false,
        visits: 0,
    }));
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
    const runwayText =
        globalInv.totalTokens <= 0
            ? "0 tok"
            : runwayDays !== null
            ? `~${runwayDays}d runway (${fmtNum(globalInv.totalTokens)} tok)`
            : `${fmtNum(globalInv.totalTokens)} tok ready`;

    const recentOrders = [...(state.orders || [])]
        .sort((a, b) => (new Date(b.createdAt || 0).getTime() || 0) - (new Date(a.createdAt || 0).getTime() || 0))
        .slice(0, 5);

    const topBuyers = buildTopBuyersList(state, orderStats.topBuyers);
    const categories = (summary?.categories || []).filter((c) => c.code === "HIVE" || c.code === "COIN");
    const hiveEvent = state.hiveEventSale || null;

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
                  ? `<button type="button" data-nav="orders" data-nav-order-filter="NEEDS_ACTION" class="badge badge-warning" style="padding:7px 13px;font-size:12px;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--warning);"></span>
                       <span>${fmtNum(actionCount)} Order(s) Need Action</span>
                     </button>`
                  : `<button type="button" data-nav="orders" class="badge badge-success" style="padding:7px 13px;font-size:12px;">
                       <span style="width:7px;height:7px;border-radius:99px;background:var(--success);"></span>
                       <span>All Orders Clear</span>
                     </button>`
          }
          ${
              qrisBalance > 0
                  ? `<button type="button" data-open-balance-sync="transfer" class="badge badge-accent mono" style="padding:7px 13px;font-size:12px;">
                       GoPay QRIS ${fmtRp(qrisBalance)} ready to settle
                     </button>`
                  : `<button type="button" data-nav="finance" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;">
                       Treasury: ${fmtRp(summary?.bankBalance || 0)}
                     </button>`
          }
          <button type="button" data-nav-finance-subtab="wallets" class="badge badge-muted mono" style="padding:7px 13px;font-size:12px;">
            Stock: ${esc(runwayText)}
          </button>
          <button type="button" data-nav="live" class="badge badge-info" style="padding:7px 13px;font-size:12px;">
            <span class="${totalOnline > 0 ? "live-pulse-dot" : ""}" style="width:7px;height:7px;border-radius:99px;background:var(--info);"></span>
            <span>${fmtNum(totalOnline)} Live${inCheckoutNow > 0 ? ` · ${inCheckoutNow} Checkout` : ""}</span>
          </button>
          ${
              hiveEvent?.enabled
                  ? `<button type="button" data-nav-store-subtab="promos" class="badge badge-purple" style="padding:7px 13px;font-size:12px;">
                       Event: ${esc(hiveEvent.eventName || "Hive Sale")} (-${Number(hiveEvent.discountPercent) || 0}%)
                     </button>`
                  : ""
          }
        </div>

        <!-- Core Business KPI Strip -->
        <div class="grid-4">
          <div class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Gross Revenue</span>
              <span class="badge badge-muted" style="font-size:10.5px;">${esc(perf.label)}</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;">${fmtRp(perf.grossRevenue)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">AOV <strong style="color:var(--text-secondary);">${fmtRp(perf.aov)}</strong></div>
          </div>

          <button type="button" data-nav="finance" class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;text-align:left;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Net Profit</span>
              <span class="badge ${perf.netProfit >= 0 ? "badge-success" : "badge-danger"} mono" style="font-size:10.5px;">${perf.marginPercent}%</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;color:${perf.netProfit >= 0 ? "var(--success)" : "var(--danger)"};">${fmtRp(perf.netProfit)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">COGS ${fmtRp(perf.capitalCost)}</div>
          </button>

          <button type="button" data-nav="orders" class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;text-align:left;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">Completed Sales</span>
              <span class="badge badge-info mono" style="font-size:10.5px;">${orderStats.successRate}% ok</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;">${fmtNum(perf.salesCount)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Repeat ${orderStats.repeatRate}% &middot; Gifted ${orderStats.giftedRate}%</div>
          </button>

          <button type="button" data-nav="live" class="surface" style="padding:16px 18px;display:flex;flex-direction:column;gap:6px;text-align:left;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;">
              <span style="font-size:12px;font-weight:600;color:var(--text-muted);">${esc(visitorMetric.label)}</span>
              <span class="badge badge-purple mono" style="font-size:10.5px;">${visitorMetric.cvr}% CVR</span>
            </div>
            <div class="mono" style="font-size:21px;font-weight:900;letter-spacing:-0.02em;">${fmtNum(visitorMetric.unique)}</div>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${visitorMetric.returnRate}% returning &middot; ${fmtNum(totalOnline)} live</div>
          </button>
        </div>

        <!-- Business Intelligence Row: Sales Performance + Top Products & Mix -->
        <div class="grid-split">
          <div style="display:flex;flex-direction:column;gap:14px;">
            ${renderSalesPerformanceCard(ctx)}
          </div>

          <div class="surface" style="padding:18px;display:flex;flex-direction:column;gap:14px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <div>
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Selling Products</h2>
                <div style="font-size:12px;color:var(--text-muted);">Ranked by revenue from loaded orders</div>
              </div>
              <button type="button" data-nav="finance" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">P&amp;L &rarr;</button>
            </div>

            ${
                orderStats.topProducts.length === 0
                    ? `<div class="recessed" style="padding:16px;font-size:12.5px;color:var(--text-muted);text-align:center;">No completed orders yet to rank products.</div>`
                    : `<div style="display:flex;flex-direction:column;gap:11px;">
                         ${orderStats.topProducts
                             .map(
                                 (item) => `
                                   <div style="display:flex;flex-direction:column;gap:5px;">
                                     <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;">
                                       <div class="truncate">
                                         <strong>${esc(item.itemName)}</strong>
                                         <span class="mono" style="color:var(--text-muted);font-size:11.5px;"> &middot; ${fmtNum(item.qty)}x</span>
                                       </div>
                                       <span class="mono" style="font-weight:800;flex-shrink:0;">${fmtRp(item.revenue)}</span>
                                     </div>
                                     <div style="width:100%;height:7px;border-radius:999px;background:var(--bg-recessed);overflow:hidden;">
                                       <div style="width:${item.share}%;height:100%;border-radius:999px;background:var(--accent);"></div>
                                     </div>
                                   </div>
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
                                       <span>${esc(c.label)}</span>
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
              <div>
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
                                         ${isGifted ? `<span class="badge badge-purple" style="font-size:10px;padding:1px 7px;">GIFT</span>` : ""}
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
              <div>
                <h2 style="margin:0;font-size:15.5px;font-weight:900;">Top Repeat Buyers</h2>
                <div style="font-size:12px;color:var(--text-muted);">Self vs gifted purchases &amp; LTV</div>
              </div>
              <button type="button" data-nav-live-subtab="profiles" class="btn btn-sm btn-ghost btn-pill" style="color:var(--info);">Last Seen &rarr;</button>
            </div>

            ${
                topBuyers.length === 0
                    ? `<div class="recessed" style="padding:18px;text-align:center;color:var(--text-muted);font-size:12.5px;">No buyer profiles recorded yet.</div>`
                    : `<div style="display:flex;flex-direction:column;gap:8px;">
                         ${topBuyers
                             .map(
                                 (b) => `
                                   <button type="button" data-nav-live-subtab="profiles" class="recessed" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;text-align:left;">
                                     <div style="min-width:0;">
                                       <div style="display:flex;align-items:center;gap:6px;">
                                         ${b.online ? `<span class="live-pulse-dot" style="width:7px;height:7px;border-radius:99px;background:var(--success);flex-shrink:0;"></span>` : ""}
                                         <strong class="mono truncate" style="font-size:13.5px;">${esc(b.gamertag)}</strong>
                                       </div>
                                       <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                                         Self ${fmtNum(b.selfCount)}x &middot; Gifted ${fmtNum(b.giftCount)}x${b.visits > 0 ? ` &middot; ${fmtNum(b.visits)} visits` : ""}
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
