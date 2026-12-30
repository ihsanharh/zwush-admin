/**
 * Escapes HTML special characters to prevent XSS in template rendering.
 */
export function esc(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

/**
 * Formats a number as Indonesian Rupiah (e.g. Rp 79.124).
 */
export function fmtRp(n) {
    const val = Math.round(Number(n) || 0);
    return (val < 0 ? "-Rp " : "Rp ") + Math.abs(val).toLocaleString("id-ID");
}

/**
 * Formats an integer or decimal with id-ID grouping.
 */
export function fmtNum(n) {
    return Number(n || 0).toLocaleString("id-ID");
}

/**
 * Formats an ISO timestamp into a concise local display string.
 */
export function fmtDateTime(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
}

/**
 * Formats an ISO timestamp for an <input type="datetime-local"> in local time.
 */
export function toLocalDateTimeInputValue(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/**
 * Formats an ISO timestamp as a short relative duration (e.g. "2m ago").
 */
export function fmtRelativeTime(iso) {
    if (!iso) return "Never";
    const ts = new Date(iso).getTime();
    if (Number.isNaN(ts)) return String(iso);
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 60) return "just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return `${Math.floor(diffHr / 24)}d ago`;
}

export const ICONS = {
    home: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`,
    orders: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>`,
    live: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z"/></svg>`,
    finance: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
    ledger: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
    store: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    bell: `<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>`,
    lock: `<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>`,
    sun: `<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`,
    moon: `<svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>`,
    refresh: `<svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`,
    plus: `<svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>`,
    menu: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    close: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>`,
};

/**
 * Renders the Zwush Vault brand icon adapting automatically to dark/light themes.
 */
export function brandMark(size = 32) {
    return `<span class="zw-brand-adaptive" style="width:${size}px;height:${size}px;border-radius:10px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;overflow:hidden;"><img class="zw-brand-on-dark" src="/assets/logo-dark-96.png?v=20261230" alt="Zwush Vault" width="${size}" height="${size}" style="width:100%;height:100%;object-fit:contain;" /><img class="zw-brand-on-light" src="/assets/logo-light-96.png?v=20261230" alt="Zwush Vault" width="${size}" height="${size}" style="width:100%;height:100%;object-fit:contain;" /></span>`;
}

const STATUS_BADGE_MAP = {
    SUCCESS: { label: "SUCCESS", cls: "badge-success" },
    ACTIVE: { label: "ACTIVE", cls: "badge-success" },
    PROCESSING: { label: "PROCESSING", cls: "badge-accent" },
    QUEUED: { label: "QUEUED", cls: "badge-accent" },
    GIFTING: { label: "GIFTING", cls: "badge-accent" },
    PENDING_PAYMENT: { label: "PENDING", cls: "badge-warning" },
    DRAINED: { label: "DRAINED", cls: "badge-warning" },
    AUTH_EXPIRED: { label: "AUTH EXPIRED", cls: "badge-danger" },
    FAILED: { label: "FAILED", cls: "badge-danger" },
    INSUFFICIENT_TOKENS: { label: "NO TOKENS", cls: "badge-danger" },
    REFUND_REQUESTED: { label: "REFUND REQ", cls: "badge-danger" },
    BANNED: { label: "BANNED", cls: "badge-danger" },
    DISABLED: { label: "DISABLED", cls: "badge-muted" },
    RETIRED: { label: "RETIRED", cls: "badge-muted" },
    CANCELLED: { label: "CANCELLED", cls: "badge-muted" },
    EXPIRED: { label: "EXPIRED", cls: "badge-muted" },
    EXCHANGED: { label: "EXCHANGED", cls: "badge-muted" },
    REFUNDED: { label: "REFUNDED", cls: "badge-muted" },
};

/**
 * Renders a semantic status badge for an order or GiftAccount status.
 */
export function statusBadge(status) {
    const key = String(status || "").toUpperCase();
    const m = STATUS_BADGE_MAP[key] || { label: key || "UNKNOWN", cls: "badge-muted" };
    return `<span class="badge ${m.cls}">${esc(m.label)}</span>`;
}

/**
 * Renders a custom accessible .zw-popover listbox control (no native select element).
 */
export function renderCustomSelect(configOrId, optionsArg, valueArg, actionArg, openSelectIdArg = null) {
    const cfg =
        typeof configOrId === "object" && configOrId !== null
            ? configOrId
            : {
                  id: configOrId,
                  options: optionsArg || [],
                  value: valueArg,
                  action: actionArg,
                  openSelectId: openSelectIdArg,
              };

    const { id, options = [], value, action = "", placeholder = "Select...", openSelectId = null } = cfg;
    const current = options.find((o) => String(o.value) === String(value)) || options[0] || null;
    const isOpen = openSelectId === id;

    return `
      <div class="zw-select" data-zw-select="${esc(id)}">
        <button type="button" class="zw-select-trigger" data-zw-trigger="${esc(id)}" aria-haspopup="listbox" aria-expanded="${isOpen ? "true" : "false"}">
          <span class="truncate" data-zw-label>${esc(current ? current.label : placeholder)}</span>
          <svg class="zw-select-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
          </svg>
        </button>
        <div role="listbox" class="zw-popover ${isOpen ? "is-open" : ""} zwush-popover">
          ${options
              .map((o) => {
                  const selected = String(o.value) === String(value);
                  return `
                    <button
                      type="button"
                      role="option"
                      aria-selected="${selected ? "true" : "false"}"
                      class="zw-option ${selected ? "is-selected" : ""}"
                      data-zw-action="${esc(action)}"
                      data-zw-val="${esc(o.value)}"
                    >
                      <span class="truncate">${esc(o.label)}</span>
                      ${
                          selected
                              ? `<svg style="width:15px;height:15px;flex-shrink:0;" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd" /></svg>`
                              : ""
                      }
                    </button>
                  `;
              })
              .join("")}
        </div>
      </div>
    `;
}

/**
 * Renders a custom animated role="switch" toggle control (never uses native checkbox).
 */
export function renderCustomSwitch(configOrId, checkedArg, labelArg = "") {
    const cfg =
        typeof configOrId === "object" && configOrId !== null
            ? configOrId
            : { id: configOrId, checked: checkedArg, label: labelArg };

    const { id = "", checked = false, label = "", action = "", disabled = false, extraAttr = "" } = cfg;
    const isChecked = Boolean(checked);

    return `
      <button
        type="button"
        ${id ? `id="${esc(id)}"` : ""}
        role="switch"
        aria-checked="${isChecked ? "true" : "false"}"
        aria-label="${esc(label)}"
        class="zw-switch"
        ${action ? `data-zw-switch="${esc(action)}"` : ""}
        ${disabled ? "disabled" : ""}
        ${extraAttr}
      >
        <span class="zw-switch-thumb"></span>
      </button>
    `;
}

/**
 * Renders a group of segmented pill buttons for filter/option selection.
 */
export function renderPillGroup(configOrOptions, valueArg, actionArg) {
    const cfg = Array.isArray(configOrOptions)
        ? { options: configOrOptions, value: valueArg, action: actionArg }
        : configOrOptions || {};

    const { options = [], value, action = "pill", size = "sm", className = "" } = cfg;
    const sizeCls = size === "sm" ? "btn-sm" : "";

    return `
      <div class="zw-pill-group ${esc(className)}" role="group">
        ${options
            .map((opt) => {
                const active = String(opt.value) === String(value);
                return `
                  <button
                    type="button"
                    aria-pressed="${active ? "true" : "false"}"
                    class="btn ${sizeCls} btn-pill ${active ? "btn-primary" : "btn-secondary"}"
                    data-pill-action="${esc(action)}"
                    data-pill-val="${esc(opt.value)}"
                  >
                    ${esc(opt.label)}
                  </button>
                `;
            })
            .join("")}
      </div>
    `;
}

/**
 * Wires interactive pill group toggling inside container and invokes onChange(val).
 */
export function wirePillGroup(container, action, onChange) {
    if (!container) return;
    const selector = `[data-pill-action="${action}"]`;
    container.querySelectorAll(selector).forEach((btn) => {
        btn.addEventListener("click", () => {
            const val = btn.getAttribute("data-pill-val");
            container.querySelectorAll(selector).forEach((b) => {
                const selected = b === btn;
                b.classList.toggle("btn-primary", selected);
                b.classList.toggle("btn-secondary", !selected);
                b.setAttribute("aria-pressed", selected ? "true" : "false");
            });
            if (typeof onChange === "function") {
                onChange(val, btn);
            }
        });
    });
}

/**
 * Slices an array into a 1-indexed page window (default 10 items per page).
 */
export function paginateItems(items, rawPage = 1, pageSize = 10) {
    const arr = Array.isArray(items) ? items : [];
    const size = Math.max(1, Number(pageSize) || 10);
    const total = arr.length;
    const totalPages = Math.max(1, Math.ceil(total / size));
    const page = Math.min(totalPages, Math.max(1, Math.floor(Number(rawPage) || 1)));
    const startIdx = (page - 1) * size;
    const endIdx = Math.min(total, startIdx + size);
    return {
        items: arr.slice(startIdx, endIdx),
        page,
        pageSize: size,
        total,
        totalPages,
        startIdx,
        endIdx,
    };
}

function buildPageTokens(page, totalPages) {
    if (totalPages <= 5) {
        return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const tokens = [1];
    const start = Math.max(2, Math.min(page - 1, totalPages - 3));
    const end = Math.min(totalPages - 1, Math.max(page + 1, 4));
    if (start > 2) tokens.push("...");
    for (let p = start; p <= end; p += 1) tokens.push(p);
    if (end < totalPages - 1) tokens.push("...");
    tokens.push(totalPages);
    return tokens;
}

/**
 * Renders a consistent, mobile-friendly pagination bar with smart page numbers + Prev/Next controls.
 */
export function renderPaginationBar({
    page = 1,
    totalPages = 1,
    total = 0,
    pageSize = 10,
    action = "page",
    label = "items",
    prevId = "",
    nextId = "",
    hideIfSingle = false,
} = {}) {
    const safeTotal = Math.max(0, Number(total) || 0);
    const safePages = Math.max(1, Number(totalPages) || 1);
    const safePage = Math.min(safePages, Math.max(1, Math.floor(Number(page) || 1)));
    const safeSize = Math.max(1, Number(pageSize) || 10);

    if (hideIfSingle && safePages <= 1) return "";

    const from = safeTotal === 0 ? 0 : (safePage - 1) * safeSize + 1;
    const to = safeTotal === 0 ? 0 : Math.min(safeTotal, safePage * safeSize);
    const tokens = buildPageTokens(safePage, safePages);

    return `
      <nav class="zw-pagination" aria-label="${esc(label)} pagination">
        <span class="zw-pagination-meta mono">
          ${safeTotal === 0 ? `0 ${esc(label)}` : `Showing ${fmtNum(from)}&ndash;${fmtNum(to)} of ${fmtNum(safeTotal)} ${esc(label)}`}
        </span>
        <div class="zw-pagination-controls">
          <button
            type="button"
            ${prevId ? `id="${esc(prevId)}"` : ""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${esc(action)}"
            data-page="${Math.max(1, safePage - 1)}"
            ${safePage <= 1 ? "disabled" : ""}
            aria-label="Previous page"
          >&lsaquo; Prev</button>
          ${tokens
              .map((tok) =>
                  tok === "..."
                      ? `<span class="zw-page-ellipsis" aria-hidden="true">&hellip;</span>`
                      : `<button
                           type="button"
                           class="zw-page-btn mono ${tok === safePage ? "is-active" : ""}"
                           data-page-action="${esc(action)}"
                           data-page="${tok}"
                           ${tok === safePage ? `aria-current="page"` : ""}
                         >${tok}</button>`
              )
              .join("")}
          <button
            type="button"
            ${nextId ? `id="${esc(nextId)}"` : ""}
            class="zw-page-btn zw-page-nav"
            data-page-action="${esc(action)}"
            data-page="${Math.min(safePages, safePage + 1)}"
            ${safePage >= safePages ? "disabled" : ""}
            aria-label="Next page"
          >Next &rsaquo;</button>
        </div>
      </nav>
    `;
}

/**
 * Wires click handlers for pagination buttons matching data-page-action inside container.
 */
export function wirePagination(container, action, onPageChange) {
    if (!container || typeof onPageChange !== "function") return;
    container.querySelectorAll(`[data-page-action="${action}"]`).forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.disabled) return;
            const nextPage = Math.max(1, Number(btn.getAttribute("data-page")) || 1);
            onPageChange(nextPage, btn);
        });
    });
}

/**
 * Wires interactive open/close/select behavior for custom .zw-select controls inside container.
 */
export function wireCustomSelects(container, onSelect) {
    if (!container) return () => {};

    const closeAll = (exceptId = null) => {
        container.querySelectorAll("[data-zw-select]").forEach((box) => {
            const isTarget = exceptId && box.getAttribute("data-zw-select") === exceptId;
            if (isTarget) return;
            box.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded", "false");
            box.querySelector(".zw-popover")?.classList.remove("is-open");
        });
    };

    const handleClick = (e) => {
        const trigger = e.target.closest("[data-zw-trigger]");
        if (trigger && container.contains(trigger)) {
            e.stopPropagation();
            const id = trigger.getAttribute("data-zw-trigger");
            const box = trigger.closest("[data-zw-select]");
            const pop = box?.querySelector(".zw-popover");
            const nextOpen = !pop?.classList.contains("is-open");
            closeAll(nextOpen ? id : null);
            trigger.setAttribute("aria-expanded", nextOpen ? "true" : "false");
            pop?.classList.toggle("is-open", nextOpen);
            return;
        }

        const option = e.target.closest("[data-zw-action]");
        if (option && container.contains(option)) {
            const action = option.getAttribute("data-zw-action");
            const val = option.getAttribute("data-zw-val");
            const box = option.closest("[data-zw-select]");
            if (box) {
                const labelSpan = box.querySelector("[data-zw-label]");
                const optText = option.querySelector("span")?.textContent || val;
                if (labelSpan) labelSpan.textContent = optText;
                box.querySelectorAll(".zw-option").forEach((el) => {
                    const isSelf = el === option;
                    el.classList.toggle("is-selected", isSelf);
                    el.setAttribute("aria-selected", isSelf ? "true" : "false");
                });
                box.querySelector(".zw-select-trigger")?.setAttribute("aria-expanded", "false");
                box.querySelector(".zw-popover")?.classList.remove("is-open");
            }
            if (typeof onSelect === "function") {
                onSelect(action, val, option);
            }
            return;
        }

        if (!e.target.closest("[data-zw-select]")) {
            closeAll();
        }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
}

let activeModalCleanup = null;
let activeModalOnBack = null;
let modalHistoryHandlers = { onModalOpen: null, onModalClose: null };

/**
 * Registers history push/pop hooks so Android/browser Back closes open modals cleanly.
 */
export function setModalHistoryHandlers(handlers = {}) {
    modalHistoryHandlers = {
        onModalOpen: typeof handlers.onModalOpen === "function" ? handlers.onModalOpen : null,
        onModalClose: typeof handlers.onModalClose === "function" ? handlers.onModalClose : null,
    };
}

/**
 * Returns true if a modal or mobile bottom sheet is currently open.
 */
export function isModalOpen() {
    if (typeof document === "undefined") return false;
    const root = document.getElementById("modal-root");
    return Boolean(root && root.classList.contains("is-open"));
}

/**
 * Handles a browser/Android Back press while a modal is open: steps back to a parent modal
 * if registered via onBack, otherwise closes the active modal.
 */
export function handleModalBackStep() {
    if (!isModalOpen()) return false;
    const backFn = activeModalOnBack;
    if (typeof backFn === "function") {
        activeModalOnBack = null;
        backFn();
        return true;
    }
    closeModal({ fromPopstate: true });
    return true;
}

/**
 * Closes the active modal / bottom sheet and unlocks page scroll.
 */
export function closeModal({ fromPopstate = false } = {}) {
    if (typeof document === "undefined") return;
    const wasOpen = isModalOpen();
    activeModalOnBack = null;
    if (activeModalCleanup) {
        activeModalCleanup();
        activeModalCleanup = null;
    }
    const root = document.getElementById("modal-root");
    if (root) {
        root.classList.remove("is-open");
        root.innerHTML = "";
    }
    document.documentElement.classList.remove("modal-locked");
    document.body.classList.remove("modal-locked");
    if (wasOpen && !fromPopstate) {
        modalHistoryHandlers.onModalClose?.();
    }
}

/**
 * Opens a responsive modal (bottom sheet on mobile <640px, centered dialog on >=640px).
 */
export function openModal(contentHtml, onMount, { skipHistory = false, pushEvenIfOpen = false, onBack = null } = {}) {
    if (typeof document === "undefined") return;
    const wasAlreadyOpen = isModalOpen();
    closeModal({ fromPopstate: true });

    const root = document.getElementById("modal-root");
    if (!root) return;

    root.innerHTML = `<div class="modal-panel">${contentHtml}</div>`;
    root.classList.add("is-open");
    document.documentElement.classList.add("modal-locked");
    document.body.classList.add("modal-locked");
    activeModalOnBack = typeof onBack === "function" ? onBack : null;

    if ((!wasAlreadyOpen || pushEvenIfOpen) && !skipHistory) {
        modalHistoryHandlers.onModalOpen?.();
    }

    const panel = root.querySelector(".modal-panel");

    const handleRootClick = (e) => {
        if (e.target === root || e.target.closest("[data-modal-close]")) {
            closeModal();
        }
    };
    const handleKeyDown = (e) => {
        if (e.key === "Escape") {
            closeModal();
        }
    };

    root.addEventListener("click", handleRootClick);
    document.addEventListener("keydown", handleKeyDown);

    const unmountExtra = typeof onMount === "function" ? onMount(panel, closeModal) : null;
    activeModalCleanup = () => {
        root.removeEventListener("click", handleRootClick);
        document.removeEventListener("keydown", handleKeyDown);
        if (typeof unmountExtra === "function") {
            unmountExtra();
        }
    };
}

/**
 * Opens a clean confirmation modal with an optional note input.
 */
export function openConfirmModal({
    title,
    message,
    confirmLabel = "Confirm",
    confirmTone = "btn-primary",
    noteLabel = "",
    notePlaceholder = "",
    noteRequired = false,
    defaultNote = "",
    showSilentToggle = false,
    defaultSilent = false,
    onConfirm,
}) {
    let silent = Boolean(defaultSilent);

    const html = `
      <form id="zw-confirm-form" style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <h3 style="margin:0;font-size:16px;font-weight:900;">${esc(title)}</h3>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        ${message ? `<p style="margin:0;font-size:13px;color:var(--text-secondary);">${esc(message)}</p>` : ""}
        ${
            noteLabel
                ? `<label style="display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:700;">
                     <span>${esc(noteLabel)}</span>
                     <input id="zw-confirm-note" type="text" class="field-input" value="${esc(defaultNote)}" placeholder="${esc(notePlaceholder)}" ${noteRequired ? "required" : ""} />
                   </label>`
                : ""
        }
        ${
            showSilentToggle
                ? `<div class="recessed" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;">
                     <div>
                       <div style="font-size:12.5px;font-weight:700;">Silent Mode</div>
                       <div style="font-size:11.5px;color:var(--text-muted);">Skip sending buyer WhatsApp notification</div>
                     </div>
                     ${renderCustomSwitch({ id: "zw-confirm-silent", checked: silent, label: "Silent Mode" })}
                   </div>`
                : ""
        }
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:4px;">
          <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
          <button type="submit" id="zw-confirm-submit" class="btn ${esc(confirmTone)}">${esc(confirmLabel)}</button>
        </div>
      </form>
    `;

    openModal(html, (panel) => {
        const silentBtn = panel.querySelector("#zw-confirm-silent");
        if (silentBtn) {
            silentBtn.addEventListener("click", () => {
                silent = !silent;
                silentBtn.setAttribute("aria-checked", silent ? "true" : "false");
            });
        }

        const form = panel.querySelector("#zw-confirm-form");
        const submitBtn = panel.querySelector("#zw-confirm-submit");
        form?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const noteInput = panel.querySelector("#zw-confirm-note");
            const note = noteInput ? noteInput.value.trim() : "";
            submitBtn.disabled = true;
            try {
                await onConfirm({ note, silent });
                closeModal();
            } catch (err) {
                showToast(err?.message || "Action failed", "error");
                submitBtn.disabled = false;
            }
        });
    });
}

/**
 * Displays a transient toast notification in the bottom corner stack.
 */
export function showToast(message, kind = "info") {
    if (typeof document === "undefined") return;
    const root = document.getElementById("toast-root");
    if (!root) return;

    const dot =
        kind === "success"
            ? "var(--success)"
            : kind === "error"
            ? "var(--danger)"
            : kind === "warning"
            ? "var(--warning)"
            : "var(--accent)";

    const el = document.createElement("div");
    el.className = "surface";
    el.style.cssText =
        "pointer-events:auto;padding:10px 14px;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;border-color:var(--border-strong);transition:opacity 180ms ease;";
    el.innerHTML = `<span style="width:8px;height:8px;border-radius:99px;background:${dot};flex-shrink:0;"></span><span>${esc(message)}</span>`;
    root.appendChild(el);

    setTimeout(() => {
        el.style.opacity = "0";
        setTimeout(() => el.remove(), 200);
    }, 3200);
}
