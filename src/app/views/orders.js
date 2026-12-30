import { apiGet, apiPost } from "../api.js";
import {
    esc,
    fmtDateTime,
    fmtNum,
    fmtRp,
    ICONS,
    openConfirmModal,
    openModal,
    closeModal,
    paginateItems,
    renderCustomSelect,
    renderCustomSwitch,
    renderPaginationBar,
    renderPillGroup,
    showToast,
    statusBadge,
    wireCustomSelects,
} from "../components.js";
import { computeLatestRestockRates, computeOrderCost, isStaleTurkeyFallbackRate } from "../eraCost.js";

const ORDERS_PER_PAGE = 10;

export function isOrderMarkedPrive(orderId, ledgerEntries = []) {
    if (!orderId || !Array.isArray(ledgerEntries)) return false;
    return ledgerEntries.some(
        (e) =>
            e?.type === "PRIVE" &&
            (e.orderId === orderId || String(e.description || "").includes(orderId))
    );
}

/**
 * Formats a Prive ledger description so custom notes always preserve the Order ID for detection.
 */
export function formatOrderPriveDescription(orderId, note, fallback) {
    const clean = String(note || "").trim();
    if (!clean) return fallback;
    if (!orderId || clean.includes(orderId)) return clean;
    return `${clean} (${orderId})`;
}

const GAMERTAG_REGEX = /^[A-Za-z0-9][A-Za-z0-9 _-]{2,15}$/;

export function hasRefundRequest(order) {
    if (!order) return false;
    return (
        order.status === "REFUND_REQUESTED" ||
        (Boolean(order.refundRequestedAt) && order.status !== "REFUNDED" && order.status !== "SUCCESS")
    );
}

export function isOrderNeedsAction(order) {
    if (!order) return false;
    return (
        ["FAILED", "INSUFFICIENT_TOKENS", "PENDING_PAYMENT", "REFUND_REQUESTED"].includes(order.status) ||
        hasRefundRequest(order)
    );
}

export function countOrdersNeedingAction(orders = []) {
    return orders.filter(isOrderNeedsAction).length;
}

const SORT_PRIORITY = {
    FAILED: 1,
    INSUFFICIENT_TOKENS: 1,
    REFUND_REQUESTED: 2,
    PENDING_PAYMENT: 3,
    QUEUED: 4,
    PROCESSING: 4,
    GIFTING: 4,
    SUCCESS: 5,
    EXCHANGED: 6,
    CANCELLED: 7,
    EXPIRED: 7,
    REFUNDED: 8,
};

function orderStatusBadges(order) {
    const badges = [statusBadge(order.status)];
    if (hasRefundRequest(order) && order.status !== "REFUND_REQUESTED") {
        badges.push(`<span class="badge badge-danger">REFUND REQ</span>`);
    }
    return badges.join("");
}

function getFilteredAndSortedOrders(state) {
    const filter = state.orderFilter || "ALL";
    const query = (state.orderSearch || "").trim().toLowerCase();
    const sort = state.orderSort || "NEEDS_FIRST";

    const filtered = state.orders.filter((o) => {
        if (filter === "NEEDS_ACTION") {
            if (!isOrderNeedsAction(o)) return false;
        } else if (filter === "PROCESSING") {
            if (!["QUEUED", "PROCESSING", "GIFTING"].includes(o.status)) return false;
        } else if (filter === "FAILED") {
            if (!["FAILED", "INSUFFICIENT_TOKENS"].includes(o.status)) return false;
        } else if (filter === "REFUND_REQUESTED") {
            if (!hasRefundRequest(o)) return false;
        } else if (filter !== "ALL" && o.status !== filter) {
            return false;
        }

        if (query) {
            const haystack = [o.id, o.gamertag, o.buyerGamertag, o.itemName, o.platformUserId, o.voucherCode]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();
            if (!haystack.includes(query)) return false;
        }
        return true;
    });

    return [...filtered].sort((a, b) => {
        const ta = new Date(a.createdAt || 0).getTime() || 0;
        const tb = new Date(b.createdAt || 0).getTime() || 0;
        if (sort === "HIGHEST") {
            return (Number(b.totalNominal) || 0) - (Number(a.totalNominal) || 0) || tb - ta;
        }
        if (sort === "NEEDS_FIRST") {
            const pa = hasRefundRequest(a) && a.status !== "REFUND_REQUESTED" ? 2 : SORT_PRIORITY[a.status] || 9;
            const pb = hasRefundRequest(b) && b.status !== "REFUND_REQUESTED" ? 2 : SORT_PRIORITY[b.status] || 9;
            return pa - pb || tb - ta;
        }
        return tb - ta;
    });
}

function renderOrderActionButtons(order, state = {}) {
    const out = [];
    const st = order.status;
    const alreadyPrive = isOrderMarkedPrive(order.id, state.ledgerEntries);

    if (st === "PENDING_PAYMENT") {
        out.push(`<button type="button" data-order-act="paid" data-order-id="${esc(order.id)}" class="btn btn-sm btn-success">Mark Paid</button>`);
        out.push(`<button type="button" data-order-act="paid_prive" data-order-id="${esc(order.id)}" class="btn btn-sm btn-primary">Mark Paid (Prive)</button>`);
        out.push(`<button type="button" data-order-act="cancel" data-order-id="${esc(order.id)}" class="btn btn-sm btn-secondary">Cancel</button>`);
    }

    if (["FAILED", "INSUFFICIENT_TOKENS", "QUEUED", "PROCESSING", "GIFTING"].includes(st)) {
        out.push(`<button type="button" data-order-act="retry" data-order-id="${esc(order.id)}" class="btn btn-sm btn-primary">Retry Gift</button>`);
        out.push(`<button type="button" data-order-act="fixtag" data-order-id="${esc(order.id)}" class="btn btn-sm btn-secondary">Edit Gamertag</button>`);
        out.push(`<button type="button" data-order-act="complete" data-order-id="${esc(order.id)}" class="btn btn-sm btn-secondary">Complete Manually</button>`);
    }

    if (
        (hasRefundRequest(order) || ["FAILED", "INSUFFICIENT_TOKENS", "CANCELLED"].includes(st)) &&
        !["REFUNDED", "SUCCESS", "PENDING_PAYMENT", "EXPIRED"].includes(st)
    ) {
        out.push(`<button type="button" data-order-act="refund" data-order-id="${esc(order.id)}" class="btn btn-sm btn-danger">Mark Refunded</button>`);
    }

    if (["FAILED", "INSUFFICIENT_TOKENS", "QUEUED", "PROCESSING", "GIFTING"].includes(st)) {
        out.push(`<button type="button" data-order-act="cancel" data-order-id="${esc(order.id)}" class="btn btn-sm btn-ghost">Cancel Order</button>`);
    }

    if (st === "SUCCESS") {
        out.push(`<span style="font-size:12px;color:var(--success);font-weight:700;">Fulfilled cleanly</span>`);
        if (alreadyPrive) {
            out.push(`<span class="badge badge-warning">PRIVE LOGGED</span>`);
        } else if (Number(order.totalNominal) > 0) {
            out.push(`<button type="button" data-order-act="mark_prive" data-order-id="${esc(order.id)}" class="btn btn-sm btn-secondary">Mark as Prive (Keep Bank Synced)</button>`);
        }
    }

    return out.join("");
}

function resolveLiveBrazilRate(state) {
    const entries = state?.ledgerEntries || [];
    const rates = state?.ledgerRates || state?.financeSummary?.weightedRates;
    if (entries.length > 0) {
        return computeLatestRestockRates(entries, rates).tokenRateIdr;
    }
    if (!rates || isStaleTurkeyFallbackRate(rates)) return null;
    return Number(rates.tokenRateIdr) || null;
}

function fmtDateTimeSec(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
    });
}

function fmtStepGap(startIso, endIso) {
    if (!startIso || !endIso) return "";
    const a = new Date(startIso).getTime();
    const b = new Date(endIso).getTime();
    if (!Number.isFinite(a) || !Number.isFinite(b) || b < a) return "";
    const sec = Math.round((b - a) / 1000);
    if (sec < 60) return `+${sec}s`;
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    if (mins < 60) return rem > 0 ? `+${mins}m ${rem}s` : `+${mins}m`;
    const hrs = Math.floor(mins / 60);
    return `+${hrs}h ${mins % 60}m`;
}

function hasOrderRecoveryHistory(order) {
    if (!order) return false;
    if (order.initialFailureReason) return true;
    const hist = Array.isArray(order.retryHistory) ? order.retryHistory : [];
    return hist.some((ev) =>
        ["FAILED", "ADMIN_RETRY", "BUYER_RETRY", "GAMERTAG_UPDATED", "MANUAL_COMPLETE"].includes(
            String(ev?.type || "").toUpperCase()
        )
    );
}

function describeTimelineEvent(ev) {
    const type = String(ev?.type || "").toUpperCase();
    const actor = ev?.actor ? ` · ${ev.actor}` : "";
    if (type === "PAID") return { label: `Paid${actor}`, color: "var(--info)" };
    if (type === "GIFTING_STARTED") return { label: "Gifting Started", color: "var(--accent-text)" };
    if (type === "FAILED") return { label: `Failed${actor}`, color: "var(--danger)" };
    if (type === "ADMIN_RETRY") return { label: "Admin Manual Retry", color: "var(--warning)" };
    if (type === "BUYER_RETRY") return { label: "Buyer Self-Retry", color: "var(--warning)" };
    if (type === "GAMERTAG_UPDATED") return { label: `Gamertag Updated${actor}`, color: "var(--purple)" };
    if (type === "MANUAL_COMPLETE") return { label: "Completed Manually (Admin)", color: "var(--success)" };
    if (type === "COMPLETED") return { label: "Gifting Completed", color: "var(--success)" };
    return { label: type || "Event", color: "var(--text-secondary)" };
}

function renderOrderLifecycleSection(order) {
    const paidAt = order.paidAt || order.payments?.[0]?.receivedAt || null;
    const giftingAt = order.giftingStartedAt || null;
    const completedAt = order.completedAt || null;
    const steps = [
        {
            label: "Created",
            ts: order.createdAt,
            gap: "",
            done: Boolean(order.createdAt),
            tone: "var(--text-primary)",
            extra: order.buyerGamertag && order.buyerGamertag.toLowerCase() !== String(order.gamertag || "").toLowerCase()
                ? `Buyer: ${order.buyerGamertag}`
                : "",
        },
        {
            label: "Paid At",
            ts: paidAt,
            gap: fmtStepGap(order.createdAt, paidAt),
            done: Boolean(paidAt),
            tone: "var(--info)",
            extra: "",
        },
        {
            label: "Gifting",
            ts: giftingAt,
            gap: fmtStepGap(paidAt || order.createdAt, giftingAt),
            done: Boolean(giftingAt),
            tone: "var(--accent-text)",
            extra: order.fulfilledAccountGamertag ? `Bot: ${order.fulfilledAccountGamertag}` : "",
        },
        {
            label:
                order.status === "REFUNDED"
                    ? "Refunded At"
                    : order.status === "CANCELLED"
                    ? "Cancelled At"
                    : "Completed At",
            ts:
                order.status === "REFUNDED"
                    ? order.refundedAt
                    : order.status === "CANCELLED"
                    ? order.cancelledAt
                    : completedAt,
            gap:
                completedAt && paidAt
                    ? `${fmtStepGap(paidAt, completedAt)} total`
                    : completedAt && giftingAt
                    ? fmtStepGap(giftingAt, completedAt)
                    : "",
            done: Boolean(completedAt || order.refundedAt || order.cancelledAt),
            tone:
                order.status === "REFUNDED" || order.status === "CANCELLED"
                    ? "var(--danger)"
                    : "var(--success)",
            extra: "",
        },
    ];

    return `
      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="font-weight:800;font-size:12px;color:var(--text-primary);">Order Lifecycle Timeline</div>
        <div style="display:flex;flex-direction:column;gap:7px;">
          ${steps
              .map(
                  (s) => `
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                        <span style="width:8px;height:8px;border-radius:99px;flex-shrink:0;background:${s.done ? s.tone : "var(--border-strong)"};"></span>
                        <span style="font-weight:700;color:${s.done ? "var(--text-primary)" : "var(--text-muted)"};">${esc(s.label)}</span>
                        ${s.extra ? `<span class="mono" style="font-size:11px;color:var(--text-muted);">(${esc(s.extra)})</span>` : ""}
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                        ${s.gap ? `<span class="badge badge-muted mono" style="font-size:10px;padding:1px 6px;">${esc(s.gap)}</span>` : ""}
                        <span class="mono" style="color:${s.done ? "var(--text-secondary)" : "var(--text-muted)"};">${s.ts ? esc(fmtDateTimeSec(s.ts)) : "Pending"}</span>
                      </div>
                    </div>
                  `
              )
              .join("")}
        </div>
      </div>
    `;
}

function renderFailureAndRetryHistorySection(order) {
    const history = Array.isArray(order.retryHistory) ? order.retryHistory : [];
    const hasInitial = Boolean(order.initialFailureReason);
    const hasNotableEvents = history.some((ev) =>
        ["FAILED", "ADMIN_RETRY", "BUYER_RETRY", "GAMERTAG_UPDATED", "MANUAL_COMPLETE"].includes(
            String(ev?.type || "").toUpperCase()
        )
    );
    if (!hasInitial && !hasNotableEvents) return "";

    const recovered = order.status === "SUCCESS";
    return `
      <div style="padding:12px;border-radius:14px;background:var(--warning-soft);border:1px solid rgba(251,191,36,0.3);display:flex;flex-direction:column;gap:8px;font-size:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <strong style="color:var(--warning);font-size:12.5px;">
            ${recovered ? "Initial Failure Preserved (Recovered After Retry)" : "Failure &amp; Retry Audit"}
          </strong>
          ${order.initialFailedAt ? `<span class="mono" style="font-size:11px;color:var(--text-secondary);">First failed: ${esc(fmtDateTimeSec(order.initialFailedAt))}</span>` : ""}
        </div>
        ${
            hasInitial
                ? `<div style="padding:8px 10px;border-radius:10px;background:var(--bg-surface);color:var(--text-primary);font-size:12px;">
                     <span style="color:var(--danger);font-weight:700;">Initial Failure:</span> ${esc(order.initialFailureReason)}
                   </div>`
                : ""
        }
        ${
            history.length > 0
                ? `<div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px solid rgba(251,191,36,0.2);">
                     ${history
                         .map((ev) => {
                             const meta = describeTimelineEvent(ev);
                             const gtChange =
                                 ev.fromGamertag && ev.toGamertag && ev.fromGamertag !== ev.toGamertag
                                     ? ` (${ev.fromGamertag} → ${ev.toGamertag})`
                                     : "";
                             const acct = ev.accountGamertag ? ` via ${ev.accountGamertag}` : "";
                             return `
                               <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                                 <div style="min-width:0;">
                                   <strong style="color:${meta.color};">${esc(meta.label)}${esc(gtChange)}${esc(acct)}</strong>
                                   ${ev.reason ? `<div style="color:var(--text-secondary);font-size:11.5px;margin-top:1px;">${esc(ev.reason)}</div>` : ""}
                                 </div>
                                 <span class="mono" style="font-size:11px;color:var(--text-muted);flex-shrink:0;">${esc(fmtDateTimeSec(ev.at))}</span>
                               </div>
                             `;
                         })
                         .join("")}
                   </div>`
                : ""
        }
      </div>
    `;
}

function renderOrderDetailCard(order, state) {
    if (!order) {
        return `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">Select an order to inspect details and run actions.</div>`;
    }

    const silent = Boolean(state.orderActionSilent);
    const cost = computeOrderCost(order, resolveLiveBrazilRate(state));
    const showRetriedBadge =
        hasOrderRecoveryHistory(order) && !["FAILED", "INSUFFICIENT_TOKENS"].includes(String(order.status || "").toUpperCase());

    return `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="min-width:0;">
          <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${esc(order.id)}</div>
          <h3 style="margin:2px 0 0;font-size:17px;font-weight:900;">${esc(order.itemName)}</h3>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;">
          ${showRetriedBadge ? `<span class="badge badge-warning">RETRIED</span>` : ""}
          <span class="badge ${cost.era.badgeCls}">${esc(cost.era.shortLabel)}</span>
          ${orderStatusBadges(order)}
        </div>
      </div>

      <div class="recessed" style="padding:12px;display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Gamertag</span>
          <strong class="mono">${esc(order.gamertag)}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span style="color:var(--text-muted);">Buyer (${esc(order.platform)})</span>
          <div style="display:flex;align-items:center;gap:6px;min-width:0;">
            <span class="mono truncate" style="max-width:170px;">${esc(order.buyerGamertag || order.platformUserId || "-")}</span>
            <button
              type="button"
              data-order-act="edit-buyer"
              data-order-id="${esc(order.id)}"
              class="btn btn-sm btn-secondary"
              style="padding:2px 8px;font-size:11px;min-height:24px;line-height:1.2;"
              title="Edit buyer gamertag (e.g. gift sender)"
            >Edit</button>
          </div>
        </div>
        ${
            order.buyerGamertag &&
            order.gamertag &&
            order.buyerGamertag.toLowerCase() !== order.gamertag.toLowerCase()
                ? `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                     <span style="color:var(--text-muted);">Gift Attribution</span>
                     <span class="badge badge-purple mono">Gift by ${esc(order.buyerGamertag)} &rarr; ${esc(order.gamertag)}</span>
                   </div>`
                : ""
        }
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Nominal (Code ${esc(order.uniqueCode)})</span>
          <strong class="mono">${fmtRp(order.totalNominal)}</strong>
        </div>
        ${
            order.voucherCode
                ? `<div style="display:flex;justify-content:space-between;gap:8px;">
                     <span style="color:var(--text-muted);">Voucher</span>
                     <span class="mono" style="color:var(--accent-text);">${esc(order.voucherCode)} (-${fmtRp(order.voucherDiscountNominal)})</span>
                   </div>`
                : ""
        }
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Token Cost</span>
          <span class="mono">${Number(order.tokenCost || 0)} tok</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid var(--border);">
          <span style="color:var(--text-muted);">COGS (${esc(cost.sourceLabel)})</span>
          <span class="mono">${fmtRp(cost.cogsIdr)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;gap:8px;">
          <span style="color:var(--text-muted);">Est. Profit &amp; Margin</span>
          <strong class="mono" style="color:${cost.profitIdr >= 0 ? "var(--success)" : "var(--danger)"};">${fmtRp(cost.profitIdr)} (${cost.marginPercent}%)</strong>
        </div>
      </div>

      ${renderOrderLifecycleSection(order)}
      ${renderFailureAndRetryHistorySection(order)}

      ${
          order.failureReason
              ? `<div style="padding:10px 12px;border-radius:10px;background:var(--danger-soft);color:var(--danger);font-size:12.5px;font-weight:600;">Current Failure: ${esc(order.failureReason)}</div>`
              : ""
      }
      ${
          order.refundRequestedReason
              ? `<div style="padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;font-weight:600;">Refund Requested (${esc(fmtDateTime(order.refundRequestedAt))}): ${esc(order.refundRequestedReason)}</div>`
              : ""
      }
      ${
          order.refundNote || order.cancelReason
              ? `<div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
                   ${order.refundNote ? `Refund Note: ${esc(order.refundNote)}` : `Cancel Reason: ${esc(order.cancelReason)}`}
                 </div>`
              : ""
      }

      <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:12.5px;font-weight:700;">Silent Notification</div>
          <div style="font-size:11.5px;color:var(--text-muted);">Suppress WhatsApp reply on retry/complete</div>
        </div>
        ${renderCustomSwitch({ id: "switch-order-silent", checked: silent, label: "Silent Mode", action: "toggle-order-silent" })}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid var(--border);align-items:center;">
        ${renderOrderActionButtons(order, state)}
      </div>
    `;
}

function renderOrdersSplitContent(state) {
    const filtered = getFilteredAndSortedOrders(state);
    const paged = paginateItems(filtered, state.orderPage || 1, ORDERS_PER_PAGE);
    state.orderPage = paged.page;
    const visibleOrders = paged.items;
    const selected =
        visibleOrders.find((o) => o.id === state.selectedOrderId) ||
        filtered.find((o) => o.id === state.selectedOrderId) ||
        visibleOrders[0] ||
        null;
    if (selected && state.selectedOrderId !== selected.id) {
        state.selectedOrderId = selected.id;
    }

    if (filtered.length === 0) {
        return `
          <div class="surface" style="padding:28px;text-align:center;color:var(--text-muted);">
            <div style="font-size:14px;font-weight:700;color:var(--text-primary);">No matching orders</div>
            <div style="font-size:12.5px;margin-top:4px;">Try clearing your search or selecting another status filter.</div>
          </div>
        `;
    }

    const liveBrazilRate = resolveLiveBrazilRate(state);

    return `
      <div class="grid-split">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:var(--text-muted);padding:0 2px;">
            <span class="mono">Showing ${fmtNum(paged.startIdx + 1)}&ndash;${fmtNum(paged.endIdx)} of ${fmtNum(filtered.length)} matching orders</span>
            <span class="mono">Page ${paged.page}/${paged.totalPages} &middot; Total: ${fmtNum((state.orders || []).length)}</span>
          </div>
          ${visibleOrders
              .map((o) => {
                  const isSel = selected && selected.id === o.id;
                  const cost = computeOrderCost(o, liveBrazilRate);
                  const wasRetried =
                      hasOrderRecoveryHistory(o) &&
                      !["FAILED", "INSUFFICIENT_TOKENS"].includes(String(o.status || "").toUpperCase());
                  const isGiftOrder = Boolean(
                      o.buyerGamertag &&
                          o.gamertag &&
                          String(o.buyerGamertag).toLowerCase() !== String(o.gamertag).toLowerCase()
                  );
                  return `
                    <div
                      class="surface"
                      style="padding:14px;cursor:pointer;${isSel ? "border-color:var(--accent);box-shadow:0 0 0 1px var(--accent);" : ""}"
                      data-select-order="${esc(o.id)}"
                    >
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                        <div style="min-width:0;">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                            <strong class="mono">${esc(o.id)}</strong>
                            ${orderStatusBadges(o)}
                            ${wasRetried ? `<span class="badge badge-warning">RETRIED</span>` : ""}
                            ${isGiftOrder ? `<span class="badge badge-purple mono">Gift by ${esc(o.buyerGamertag)}</span>` : ""}
                            <span class="badge ${cost.era.badgeCls}">${esc(cost.era.shortLabel)}</span>
                            <span class="badge badge-muted">${esc(o.platform)}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:800;margin-top:6px;">
                            ${esc(o.itemName)} &rarr; <span style="color:var(--accent-text);">${esc(o.gamertag)}</span>
                          </div>
                          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                            ${esc(fmtDateTime(o.createdAt))} &middot; ${esc(o.buyerGamertag || o.platformUserId || "-")}
                          </div>
                        </div>
                        <div style="text-align:right;flex-shrink:0;">
                          <div class="mono" style="font-size:14px;font-weight:800;">${fmtRp(o.totalNominal)}</div>
                          <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${Number(o.tokenCost || 0)} tok &middot; COGS ${fmtRp(cost.cogsIdr)}</div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:${cost.profitIdr >= 0 ? "var(--success)" : "var(--danger)"};">${cost.profitIdr >= 0 ? "+" : ""}${fmtRp(cost.profitIdr)} (${cost.marginPercent}%)</div>
                        </div>
                      </div>
                      ${
                          o.failureReason
                              ? `<div style="margin-top:8px;font-size:12px;color:var(--danger);font-weight:600;" class="truncate">${esc(o.failureReason)}</div>`
                              : wasRetried && o.initialFailureReason
                              ? `<div style="margin-top:8px;font-size:11.5px;color:var(--warning);font-weight:600;" class="truncate">Initial fail: ${esc(o.initialFailureReason)}</div>`
                              : ""
                      }
                      <div class="mobile-only" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;">
                        <button type="button" data-inspect-order="${esc(o.id)}" class="btn btn-sm btn-primary btn-pill">Inspect &amp; Act</button>
                      </div>
                    </div>
                  `;
              })
              .join("")}
          ${renderPaginationBar({
              page: paged.page,
              totalPages: paged.totalPages,
              total: paged.total,
              pageSize: ORDERS_PER_PAGE,
              action: "orders-page",
              label: "orders",
              hideIfSingle: true,
          })}
        </div>

        <div id="orders-desktop-inspector" class="surface desktop-only" style="padding:18px;flex-direction:column;gap:14px;position:sticky;top:82px;">
          ${renderOrderDetailCard(selected, state)}
        </div>
      </div>
    `;
}

function mapFinanceTxToOrder(tx) {
    const id = String(tx?.orderId || tx?.id || "").trim();
    const isExcel = id.startsWith("HIVE-");
    return {
        id,
        platform: isExcel ? "manual_excel" : "whatsapp",
        platformUserId: tx.buyer || "-",
        gamertag: tx.recipient || tx.buyer || "-",
        itemName: tx.itemName || "Hive Gift",
        tokenCost: Number(tx.tokenCost) || 0,
        uniqueCode: 0,
        totalNominal: Number(tx.grossRevenue) || 0,
        capitalCostIdr: Number(tx.capitalCostIdr) || 0,
        fulfilledAccountGamertag: tx.accountName || null,
        status: "SUCCESS",
        createdAt: tx.occurredAt,
    };
}

/**
 * Loads the 50 latest live queue orders from /api/orders?limit=50 (zwush-core hard-caps /api/orders at 50)
 * AND merges all historical fulfilled HIVE orders via paginated /api/admin/finance/transactions?category=HIVE&limit=200
 * so Orders Queue, Finance 3-Method Breakdown, and Windows Bundle Ledger always have 100% of all 262+ orders.
 */
export async function loadOrdersData(ctx, options = {}) {
    const [recentRes, txFirstRes] = await Promise.all([
        apiGet("/api/orders?limit=50", options),
        apiGet("/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200", options).catch(() => null),
    ]);

    const merged = [];
    const seen = new Set();

    for (const order of Array.isArray(recentRes?.orders) ? recentRes.orders : []) {
        if (!order?.id || seen.has(order.id)) continue;
        seen.add(order.id);
        merged.push(order);
    }

    if (txFirstRes && Array.isArray(txFirstRes.items)) {
        const txItems = [...txFirstRes.items];
        const totalPages = Math.min(20, Math.max(1, Number(txFirstRes.pagination?.totalPages) || 1));
        if (totalPages > 1) {
            const extraPages = [];
            for (let page = 2; page <= totalPages; page += 1) {
                extraPages.push(
                    apiGet(
                        `/api/admin/finance/transactions?range=all&category=HIVE&page=${page}&limit=200`,
                        options
                    ).catch(() => null)
                );
            }
            const rest = await Promise.all(extraPages);
            for (const res of rest) {
                if (Array.isArray(res?.items)) {
                    txItems.push(...res.items);
                }
            }
        }

        for (const tx of txItems) {
            const id = String(tx?.orderId || tx?.id || "").trim();
            if (!id || seen.has(id)) continue;
            seen.add(id);
            merged.push(mapFinanceTxToOrder(tx));
        }
    }

    ctx.state.orders = merged;
    return ctx.state.orders;
}

/**
 * Renders the Orders Master-Detail view (desktop split pane + mobile bottom-sheet inspector).
 */
export function renderOrdersView(ctx) {
    const { state } = ctx;
    const allOrders = Array.isArray(state.orders) ? state.orders : [];
    const actionCount = countOrdersNeedingAction(allOrders);
    const successOrders = allOrders.filter((o) => String(o.status || "").toUpperCase() === "SUCCESS");
    const settledCount = allOrders.filter((o) =>
        ["SUCCESS", "FAILED", "INSUFFICIENT_TOKENS", "REFUNDED", "REFUND_REQUESTED"].includes(
            String(o.status || "").toUpperCase()
        )
    ).length;
    const successRate = settledCount > 0 ? Math.round((successOrders.length / settledCount) * 1000) / 10 : 0;
    const avgOrderValue =
        successOrders.length > 0
            ? Math.round(successOrders.reduce((s, o) => s + (Number(o.totalNominal) || 0), 0) / successOrders.length)
            : 0;
    const giftedCount = allOrders.filter(
        (o) =>
            o.buyerGamertag &&
            o.gamertag &&
            String(o.buyerGamertag).toLowerCase() !== String(o.gamertag).toLowerCase() &&
            !["CANCELLED", "EXPIRED"].includes(String(o.status || "").toUpperCase())
    ).length;

    const filterOpts = [
        { value: "ALL", label: `All (${allOrders.length})` },
        { value: "NEEDS_ACTION", label: `Needs Action (${actionCount})` },
        { value: "PENDING_PAYMENT", label: "Pending" },
        { value: "PROCESSING", label: "Processing" },
        { value: "FAILED", label: "Failed" },
        { value: "REFUND_REQUESTED", label: "Refund Req" },
        { value: "SUCCESS", label: "Success" },
    ];
    const sortOpts = [
        { value: "NEEDS_FIRST", label: "Sort: Needs Action First" },
        { value: "NEWEST", label: "Sort: Newest First" },
        { value: "HIGHEST", label: "Sort: Highest Nominal" },
    ];

    return `
      <div id="orders-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:22px;font-weight:900;letter-spacing:-0.02em;">Orders Queue</h1>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Live fulfillment health, gamertag fixes, retries &amp; refunds</div>
          </div>
          <button type="button" id="btn-refresh-orders" class="btn btn-sm btn-secondary btn-pill">
            ${ICONS.refresh}<span>${state.ordersLoading ? "Syncing..." : "Refresh"}</span>
          </button>
        </div>

        <div class="grid-4">
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Success Rate</div>
            <div class="mono kpi-val" style="color:var(--success);">${successRate}%</div>
            <div class="mono kpi-sub">${fmtNum(successOrders.length)} fulfilled</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Needs Action</div>
            <div class="mono kpi-val" style="color:${actionCount > 0 ? "var(--warning)" : "var(--success)"};">${fmtNum(actionCount)}</div>
            <div class="kpi-sub">${actionCount > 0 ? "Failed / Pending / Refund" : "Queue healthy"}</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Avg Order Value</div>
            <div class="mono kpi-val">${fmtRp(avgOrderValue)}</div>
            <div class="kpi-sub">Across completed orders</div>
          </div>
          <div class="surface kpi-card">
            <div style="font-size:12px;color:var(--text-muted);">Gifted Orders</div>
            <div class="mono kpi-val" style="color:var(--purple);">${fmtNum(giftedCount)}</div>
            <div class="mono kpi-sub">Of ${fmtNum(allOrders.length)} loaded</div>
          </div>
        </div>

        <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="orders-filter">
          ${renderPillGroup({
              options: filterOpts,
              value: state.orderFilter || "ALL",
              action: "order-filter",
          })}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <input
            id="order-search-input"
            type="search"
            value="${esc(state.orderSearch || "")}"
            placeholder="Search Order ID, gamertag, item, buyer..."
            class="field-input"
            style="flex:1;min-width:210px;max-width:380px;"
          />
          <div style="width:min(230px,100%);">
            ${renderCustomSelect({
                id: "order-sort",
                options: sortOpts,
                value: state.orderSort || "NEEDS_FIRST",
                action: "set-order-sort",
            })}
          </div>
        </div>

        <div id="orders-results" data-anim-panel="orders-list">
          ${renderOrdersSplitContent(state)}
        </div>
      </div>
    `;
}

function openEditGamertagModal(order, ctx) {
    let silent = Boolean(ctx.state.orderActionSilent);

    const html = `
      <form id="edit-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${esc(order.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Gamertag &amp; Re-Enqueue</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);">
          Item: <strong>${esc(order.itemName)}</strong> &middot; Current: <strong class="mono">${esc(order.gamertag)}</strong>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>New Minecraft Bedrock Gamertag (3–16 chars)</span>
          <input
            id="edit-gamertag-input"
            type="text"
            class="field-input mono"
            value="${esc(order.gamertag)}"
            minlength="3"
            maxlength="16"
            required
            autocomplete="off"
          />
        </label>

        <div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
            <div style="font-size:11.5px;color:var(--text-muted);">Skip WhatsApp notification on re-enqueue</div>
          </div>
          ${renderCustomSwitch({ id: "switch-fixtag-silent", checked: silent, label: "Silent Mode" })}
        </div>

        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="btn-save-gamertag" class="btn btn-primary">Save &amp; Retry Gift</button>
        </div>
      </form>
    `;

    openModal(html, (panel) => {
        const input = panel.querySelector("#edit-gamertag-input");
        input?.focus();
        input?.select();

        const sw = panel.querySelector("#switch-fixtag-silent");
        sw?.addEventListener("click", () => {
            silent = !silent;
            sw.setAttribute("aria-checked", silent ? "true" : "false");
        });

        const form = panel.querySelector("#edit-gamertag-form");
        const submitBtn = panel.querySelector("#btn-save-gamertag");
        form?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const nextTag = (input?.value || "").trim();
            if (!GAMERTAG_REGEX.test(nextTag)) {
                showToast("Gamertag must be 3-16 chars starting with letter/digit (letters, digits, space, -, _).", "error");
                return;
            }
            submitBtn.disabled = true;
            try {
                await apiPost(`/api/orders/${encodeURIComponent(order.id)}/update-gamertag`, {
                    gamertag: nextTag,
                    silent,
                });
                closeModal();
                showToast(`Updated gamertag for ${order.id} to ${nextTag}`, "success");
                await loadOrdersData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed updating gamertag", "error");
                submitBtn.disabled = false;
            }
        });
    });
}

function openEditBuyerGamertagModal(order, ctx) {
    const html = `
      <form id="edit-buyer-gamertag-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="mono" style="font-size:12px;font-weight:800;color:var(--accent-text);">${esc(order.id)}</div>
            <h3 style="margin:2px 0 0;font-size:16px;font-weight:900;">Edit Buyer Gamertag</h3>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div class="recessed" style="padding:10px 12px;font-size:12.5px;color:var(--text-secondary);display:flex;flex-direction:column;gap:4px;">
          <div>Item: <strong>${esc(order.itemName)}</strong></div>
          <div>Recipient (Target): <strong class="mono">${esc(order.gamertag)}</strong></div>
          <div>Current Buyer: <strong class="mono">${esc(order.buyerGamertag || "(Guest / Self)")}</strong></div>
        </div>

        <label style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;font-weight:700;">
          <span>Buyer Gamertag (3&ndash;24 chars, or empty for Guest/Self)</span>
          <input
            id="edit-buyer-gamertag-input"
            type="text"
            class="field-input mono"
            value="${esc(order.buyerGamertag || "")}"
            maxlength="24"
            placeholder="e.g. Hattori or Pria Soloo2471"
            autocomplete="off"
          />
        </label>

        <div style="font-size:11.5px;color:var(--text-muted);line-height:1.45;">
          Set this to the player who paid for the order. If different from Recipient, it will appear as <strong>Purchased for Others</strong> on the buyer's Live profile, <strong>Received as Gift</strong> on the recipient's profile, and show a gift badge in storefront order history.
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" id="btn-clear-buyer-gamertag" class="btn btn-sm btn-ghost">Clear (Guest/Self)</button>
          <div style="display:flex;gap:8px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="btn-save-buyer-gamertag" class="btn btn-primary">Save Buyer</button>
          </div>
        </div>
      </form>
    `;

    openModal(html, (panel) => {
        const input = panel.querySelector("#edit-buyer-gamertag-input");
        const clearBtn = panel.querySelector("#btn-clear-buyer-gamertag");
        const form = panel.querySelector("#edit-buyer-gamertag-form");
        const submitBtn = panel.querySelector("#btn-save-buyer-gamertag");

        input?.focus();
        input?.select();

        clearBtn?.addEventListener("click", () => {
            if (input) {
                input.value = "";
                input.focus();
            }
        });

        form?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const nextBuyer = (input?.value || "").trim();
            if (nextBuyer.length > 0 && (nextBuyer.length < 3 || nextBuyer.length > 24)) {
                showToast("Buyer Gamertag must be 3-24 characters (or empty to clear).", "error");
                return;
            }
            submitBtn.disabled = true;
            try {
                const res = await apiPost(`/api/orders/${encodeURIComponent(order.id)}/buyer-gamertag`, {
                    buyerGamertag: nextBuyer || null,
                });
                closeModal();
                const label = nextBuyer || "Guest/Self";
                const repairNote = res?.visitorRepaired ? " (Live visitor profile repaired)" : "";
                showToast(`Updated buyer for ${order.id} -> ${label}${repairNote}`, "success");
                if (ctx.state) {
                    ctx.state.visitorProfiles = null;
                }
                await loadOrdersData(ctx);
                ctx.render();
            } catch (err) {
                showToast(err?.message || "Failed updating buyer gamertag", "error");
                submitBtn.disabled = false;
            }
        });
    });
}

function openMobileOrderModal(order, ctx) {
    const html = `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times; Close</button>
        </div>
        ${renderOrderDetailCard(order, ctx.state)}
      </div>
    `;

    openModal(html, (panel) => {
        panel.querySelector("[data-zw-switch='toggle-order-silent']")?.addEventListener("click", (e) => {
            ctx.state.orderActionSilent = !ctx.state.orderActionSilent;
            e.currentTarget.setAttribute("aria-checked", ctx.state.orderActionSilent ? "true" : "false");
        });

        panel.querySelectorAll("[data-order-act]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const act = btn.getAttribute("data-order-act");
                const id = btn.getAttribute("data-order-id");
                closeModal();
                void executeOrderAction(id, act, ctx);
            });
        });
    });
}

async function executeOrderAction(orderId, action, ctx) {
    const order = ctx.state.orders.find((o) => o.id === orderId);
    if (!order) return;
    const silent = Boolean(ctx.state.orderActionSilent);

    if (action === "fixtag") {
        openEditGamertagModal(order, ctx);
        return;
    }

    if (action === "edit-buyer") {
        openEditBuyerGamertagModal(order, ctx);
        return;
    }

    if (action === "retry") {
        try {
            await apiPost(`/api/orders/${encodeURIComponent(order.id)}/retry`, { silent });
            showToast(`Order ${order.id} re-enqueued for gifting`, "success");
            await loadOrdersData(ctx);
            ctx.render();
        } catch (err) {
            showToast(err?.message || "Retry failed", "error");
        }
        return;
    }

    if (action === "paid") {
        openConfirmModal({
            title: `Mark ${order.id} Paid?`,
            message: `This records manual payment for ${order.itemName} (${fmtRp(order.totalNominal)}) and queues gifting to ${order.gamertag}.`,
            confirmLabel: "Mark Paid & Queue",
            confirmTone: "btn-success",
            showSilentToggle: true,
            defaultSilent: silent,
            onConfirm: async ({ silent: modalSilent }) => {
                await apiPost(`/api/orders/${encodeURIComponent(order.id)}/paid`, { silent: modalSilent });
                showToast(`Order ${order.id} marked paid`, "success");
                if (typeof ctx.refreshDashboardData === "function") {
                    await ctx.refreshDashboardData({ quiet: true });
                } else {
                    await loadOrdersData(ctx);
                    ctx.render();
                }
            },
        });
        return;
    }

    if (action === "paid_prive") {
        openConfirmModal({
            title: `Mark ${order.id} Paid as Prive?`,
            message: `Marks ${order.id} (${fmtRp(order.totalNominal)}) as paid & queues gifting to ${order.gamertag}, AND immediately logs a matching Prive withdrawal so your store Bank / QRIS balance stays unchanged.`,
            confirmLabel: "Mark Paid (Prive)",
            confirmTone: "btn-primary",
            noteLabel: "Prive Note (optional)",
            notePlaceholder: `Prive (Skipped Payment · ${order.id})`,
            showSilentToggle: true,
            defaultSilent: silent,
            onConfirm: async ({ note, silent: modalSilent }) => {
                await apiPost(`/api/orders/${encodeURIComponent(order.id)}/paid`, { silent: modalSilent });
                const amount = Math.max(0, Math.round(Number(order.totalNominal) || 0));
                if (amount > 0) {
                    await apiPost("/api/admin/ledger", {
                        type: "PRIVE",
                        description: formatOrderPriveDescription(
                            order.id,
                            note,
                            `Prive (Skipped Payment · ${order.id})`
                        ),
                        accountName: null,
                        paymentChannel: "QRIS",
                        cashOut: amount,
                    });
                }
                showToast(`Order ${order.id} marked paid as Prive (bank unchanged)`, "success");
                if (typeof ctx.refreshDashboardData === "function") {
                    await ctx.refreshDashboardData({ quiet: true });
                } else {
                    await loadOrdersData(ctx);
                    ctx.render();
                }
            },
        });
        return;
    }

    if (action === "mark_prive") {
        openConfirmModal({
            title: `Mark ${order.id} as Prive?`,
            message: `Logs a Prive offset of ${fmtRp(order.totalNominal)} on QRIS so this order does not inflate your store bank balance while remaining recorded under Total Prive.`,
            confirmLabel: "Log as Prive",
            confirmTone: "btn-primary",
            noteLabel: "Prive Note (optional)",
            notePlaceholder: `Prive (Order ${order.id} · skipped payment)`,
            onConfirm: async ({ note }) => {
                const amount = Math.max(0, Math.round(Number(order.totalNominal) || 0));
                if (amount > 0) {
                    await apiPost("/api/admin/ledger", {
                        type: "PRIVE",
                        description: formatOrderPriveDescription(
                            order.id,
                            note,
                            `Prive (Order ${order.id} · skipped payment)`
                        ),
                        accountName: null,
                        paymentChannel: "QRIS",
                        cashOut: amount,
                    });
                }
                showToast(`Logged ${order.id} as Prive`, "success");
                if (typeof ctx.refreshDashboardData === "function") {
                    await ctx.refreshDashboardData({ quiet: true });
                } else {
                    ctx.render();
                }
            },
        });
        return;
    }

    if (action === "complete") {
        openConfirmModal({
            title: `Complete ${order.id} Manually?`,
            message: `Marks ${order.id} as SUCCESS without waiting for automated bot delivery.`,
            confirmLabel: "Mark SUCCESS",
            confirmTone: "btn-primary",
            showSilentToggle: true,
            defaultSilent: silent,
            onConfirm: async ({ silent: modalSilent }) => {
                await apiPost(`/api/orders/${encodeURIComponent(order.id)}/manual-complete`, { silent: modalSilent });
                showToast(`Order ${order.id} marked SUCCESS`, "success");
                await loadOrdersData(ctx);
                ctx.render();
            },
        });
        return;
    }

    if (action === "refund") {
        openConfirmModal({
            title: `Mark ${order.id} Refunded?`,
            message: `Marks ${order.id} (${fmtRp(order.totalNominal)}) as REFUNDED after you have returned the buyer's funds.`,
            confirmLabel: "Confirm Refunded",
            confirmTone: "btn-danger",
            noteLabel: "Refund Note (optional)",
            notePlaceholder: "e.g. Refunded via QRIS/Bank transfer",
            showSilentToggle: true,
            defaultSilent: silent,
            onConfirm: async ({ note, silent: modalSilent }) => {
                await apiPost(`/api/orders/${encodeURIComponent(order.id)}/refund`, {
                    note: note || undefined,
                    silent: modalSilent,
                });
                showToast(`Order ${order.id} marked REFUNDED`, "info");
                await loadOrdersData(ctx);
                ctx.render();
            },
        });
        return;
    }

    if (action === "cancel") {
        openConfirmModal({
            title: `Cancel ${order.id}?`,
            message: `Cancels order ${order.id} (${order.status}). Unpaid orders are deleted; paid orders stay recorded as CANCELLED.`,
            confirmLabel: "Cancel Order",
            confirmTone: "btn-danger",
            noteLabel: "Reason (optional)",
            notePlaceholder: "Cancelled by admin",
            showSilentToggle: true,
            defaultSilent: silent,
            onConfirm: async ({ note, silent: modalSilent }) => {
                await apiPost(`/api/orders/${encodeURIComponent(order.id)}/cancel`, {
                    reason: note || "Cancelled by admin",
                    force: true,
                    silent: modalSilent,
                });
                showToast(`Order ${order.id} cancelled`, "info");
                await loadOrdersData(ctx);
                ctx.render();
            },
        });
    }
}

/**
 * Binds interactive events for the Orders view after render.
 */
export function bindOrdersView(rootEl, ctx) {
    const viewRoot = rootEl.querySelector("#orders-view-root");
    if (!viewRoot) return () => {};

    const resultsEl = viewRoot.querySelector("#orders-results");
    const refreshResultsOnly = ({ animate = false } = {}) => {
        if (!resultsEl) return;
        resultsEl.innerHTML = renderOrdersSplitContent(ctx.state);
        if (animate) {
            resultsEl.classList.remove("zw-panel-enter");
            void resultsEl.offsetWidth;
            resultsEl.classList.add("zw-panel-enter");
        }
    };

    const cleanupSelects = wireCustomSelects(viewRoot, (action, val) => {
        if (action === "set-order-sort") {
            ctx.state.orderSort = val;
            ctx.state.orderPage = 1;
            refreshResultsOnly({ animate: true });
        }
    });

    const refreshBtn = viewRoot.querySelector("#btn-refresh-orders");
    refreshBtn?.addEventListener("click", async () => {
        ctx.state.ordersLoading = true;
        ctx.render();
        try {
            await loadOrdersData(ctx);
            showToast("Orders synced", "success");
        } catch (err) {
            showToast(err?.message || "Failed loading orders", "error");
        } finally {
            ctx.state.ordersLoading = false;
            ctx.render();
        }
    });

    viewRoot.querySelectorAll("[data-pill-action='order-filter']").forEach((btn) => {
        btn.addEventListener("click", () => {
            ctx.state.orderFilter = btn.getAttribute("data-pill-val");
            ctx.state.orderPage = 1;
            ctx.markPanelChange?.("orders-list");
            ctx.render();
        });
    });

    const searchInput = viewRoot.querySelector("#order-search-input");
    searchInput?.addEventListener("input", (e) => {
        ctx.state.orderSearch = e.target.value;
        ctx.state.orderPage = 1;
        refreshResultsOnly();
    });

    const handleResultsClick = (e) => {
        const pageBtn = e.target.closest("[data-page-action='orders-page']");
        if (pageBtn && !pageBtn.disabled) {
            const nextPage = Math.max(1, Number(pageBtn.getAttribute("data-page")) || 1);
            if (nextPage !== (ctx.state.orderPage || 1)) {
                ctx.state.orderPage = nextPage;
                refreshResultsOnly({ animate: true });
                resultsEl?.scrollIntoView?.({ behavior: "smooth", block: "nearest" });
            }
            return;
        }

        const inspectBtn = e.target.closest("[data-inspect-order]");
        if (inspectBtn) {
            const id = inspectBtn.getAttribute("data-inspect-order");
            ctx.state.selectedOrderId = id;
            const order = ctx.state.orders.find((o) => o.id === id);
            if (order) openMobileOrderModal(order, ctx);
            return;
        }

        const actBtn = e.target.closest("[data-order-act]");
        if (actBtn) {
            const act = actBtn.getAttribute("data-order-act");
            const id = actBtn.getAttribute("data-order-id");
            void executeOrderAction(id, act, ctx);
            return;
        }

        const silentSwitch = e.target.closest("[data-zw-switch='toggle-order-silent']");
        if (silentSwitch) {
            ctx.state.orderActionSilent = !ctx.state.orderActionSilent;
            silentSwitch.setAttribute("aria-checked", ctx.state.orderActionSilent ? "true" : "false");
            return;
        }

        const rowCard = e.target.closest("[data-select-order]");
        if (rowCard && !e.target.closest("button")) {
            ctx.state.selectedOrderId = rowCard.getAttribute("data-select-order");
            refreshResultsOnly();
        }
    };

    resultsEl?.addEventListener("click", handleResultsClick);

    return () => {
        cleanupSelects();
        resultsEl?.removeEventListener("click", handleResultsClick);
    };
}
