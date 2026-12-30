import { apiDelete, apiGet, apiPatch, apiPost } from "../api.js";
import {
    closeModal,
    esc,
    fmtDateTime,
    fmtNum,
    fmtRp,
    ICONS,
    openConfirmModal,
    openModal,
    renderCustomSelect,
    renderCustomSwitch,
    renderPaginationBar,
    renderPillGroup,
    showToast,
    toLocalDateTimeInputValue,
    wireCustomSelects,
    wirePagination,
    wirePillGroup,
} from "../components.js";
import {
    buildWindowsBundleLedgerRows,
    computeGlobalInventory,
    computeLatestRestockRates,
    CURRENT_BRAZIL_RATES,
    DEC12_BRAZIL_BATCH_ENTRIES,
    formatFxCode,
    maskSourcingText,
} from "../eraCost.js";
import { TURKEY_INVENTORY_LEDGER } from "../historicInventory.js";

const AUTO_ORDER_TYPES = new Set(["HIVE_SALE", "REFUND_REVERSAL"]);

export const QUICK_LOG_MODES = [
    { id: "COIN_SALE", label: "Coin Sale" },
    { id: "FX_DEPOSIT", label: "GMA Deposit" },
    { id: "MINECOIN_BUY", label: "Buy Minecoins" },
    { id: "TOKEN_CONVERT", label: "Buy Tokens" },
    { id: "GIVEAWAY", label: "Giveaway" },
    { id: "OP_COST", label: "OP Cost" },
    { id: "PRIVE", label: "Prive" },
    { id: "BANK_ADJUST", label: "Cashback / Bank Adjust" },
    { id: "TOKEN_WRITE_OFF", label: "Token Write-Off" },
];

export const MINECOIN_PRESETS = [
    { id: "mc_1020", label: "49K / 1,020 MC", minecoins: 1020, idrCost: 49000, fxOut: 0, itemName: "1020 Minecoins" },
    { id: "mc_1720", label: "70K / 1,720 MC", minecoins: 1720, idrCost: 70000, fxOut: 0, itemName: "1720 Minecoins" },
    { id: "mc_320", label: "40K / 320 MC", minecoins: 320, idrCost: 40000, fxOut: 0, itemName: "320 Minecoins" },
    { id: "mc_brl_3500", label: "GMA 3,500 MC (GMA 49.99)", minecoins: 3500, idrCost: 0, fxOut: 49.99, itemName: "3500 Minecoins" },
    { id: "mc_brl_320", label: "GMA 320 MC (GMA 5.90)", minecoins: 320, idrCost: 0, fxOut: 5.9, itemName: "320 Minecoins" },
];

export const TOKEN_PRESETS = [
    { id: "tok_1", label: "1 tok / 160 MC", tokens: 1, minecoinsOut: 160, description: "1 gift token" },
    { id: "tok_costume_1", label: "1 costume tok / 310 MC", tokens: 1, minecoinsOut: 310, description: "1 costume gift token (310 MC)" },
    { id: "tok_5", label: "5 tok / 745 MC", tokens: 5, minecoinsOut: 745, description: "5 gift tokens" },
    { id: "tok_10", label: "10 tok / 1,340 MC", tokens: 10, minecoinsOut: 1340, description: "10 gift tokens" },
    { id: "tok_20", label: "20 tok / 2,635 MC", tokens: 20, minecoinsOut: 2635, description: "20 gift tokens" },
    { id: "tok_50", label: "50 tok / 5,990 MC", tokens: 50, minecoinsOut: 5990, description: "50 gift tokens" },
];

const MODE_ALIASES = {
    coin: "COIN_SALE",
    brl: "FX_DEPOSIT",
    buy_mc: "MINECOIN_BUY",
    buy_tok: "TOKEN_CONVERT",
    giveaway: "GIVEAWAY",
    op: "OP_COST",
    prive: "PRIVE",
    cashback: "BANK_ADJUST",
    writeoff: "TOKEN_WRITE_OFF",
};

const CHANNEL_OPTIONS = [
    { value: "QRIS", label: "QRIS (GoPay Merchant)" },
    { value: "BANK", label: "BANK (m-Banking)" },
];

export const BALANCE_CHANNELS = [
    { key: "BANK", label: "m-Banking (BANK)", hint: "Store bank card / m-banking saldo" },
    { key: "QRIS", label: "GoPay Merchant (QRIS)", hint: "Unsettled QRIS sales waiting payout" },
];

/**
 * Computes exact BANK_ADJUSTMENT payloads needed to sync dashboard channels to actual real-world balances.
 */
export function buildBalanceSyncPayloads(currentChannels = {}, targetChannels = {}, note = "") {
    const payloads = [];
    const cleanNote = String(note || "").trim();
    for (const ch of BALANCE_CHANNELS) {
        const rawTarget = targetChannels[ch.key];
        if (rawTarget === "" || rawTarget === null || rawTarget === undefined) continue;
        const cur = Math.round(Number(currentChannels?.[ch.key]) || 0);
        const target = Math.max(0, Math.round(Number(rawTarget) || 0));
        const diff = target - cur;
        if (diff === 0) continue;
        payloads.push({
            type: "BANK_ADJUSTMENT",
            description: cleanNote
                ? `${cleanNote} (${ch.label})`
                : `Balance Sync: ${ch.label} -> ${fmtRp(target)}`,
            accountName: null,
            paymentChannel: ch.key,
            cashIn: diff > 0 ? diff : 0,
            cashOut: diff < 0 ? Math.abs(diff) : 0,
        });
    }
    return payloads;
}

/**
 * Builds a paired settlement/transfer (e.g., GoPay Merchant QRIS payout -> m-Banking BANK) that keeps total cash unchanged.
 */
export function buildChannelTransferPayloads(amountIdr, fromChannel = "QRIS", toChannel = "BANK", note = "") {
    const amount = Math.round(Number(amountIdr) || 0);
    if (amount <= 0) {
        throw new Error("Transfer amount must be greater than Rp 0");
    }
    const from = String(fromChannel || "QRIS").toUpperCase();
    const to = String(toChannel || "BANK").toUpperCase();
    if (from === to) {
        throw new Error("Source and destination channels must be different");
    }
    const labelOf = (code) => BALANCE_CHANNELS.find((c) => c.key === code)?.label || code;
    const prefix = String(note || "").trim() || "Merchant Settlement";
    return [
        {
            type: "BANK_ADJUSTMENT",
            description: `${prefix} Out (${labelOf(from)} -> ${labelOf(to)})`,
            accountName: null,
            paymentChannel: from,
            cashIn: 0,
            cashOut: amount,
        },
        {
            type: "BANK_ADJUSTMENT",
            description: `${prefix} In (${labelOf(from)} -> ${labelOf(to)})`,
            accountName: null,
            paymentChannel: to,
            cashIn: amount,
            cashOut: 0,
        },
    ];
}

const ADJUST_KIND_OPTIONS = [
    { value: "CASHBACK_INTEREST", label: "Cashback / Interest (+)" },
    { value: "BANK_IN", label: "Bank Adjust (+)" },
    { value: "BANK_OUT", label: "Bank Adjust (-)" },
    { value: "CAPITAL_INJECTION", label: "Capital Injection (+)" },
];

const LEDGER_TYPE_FILTERS = [
    { value: "ALL", label: "All Entries" },
    { value: "TOKEN_WRITE_OFF", label: "Banned / Write-Off" },
    { value: "COIN_SALE", label: "Coin Sales" },
    { value: "FX_DEPOSIT,MINECOIN_BUY,TOKEN_CONVERT", label: "FX & Stock" },
    { value: "OP_COST,GIVEAWAY,PRIVE", label: "Expenses & Prive" },
];

const ENTRY_TYPE_BADGE = {
    HIVE_SALE: { label: "HIVE SALE", cls: "badge-accent" },
    COIN_SALE: { label: "COIN SALE", cls: "badge-success" },
    FX_DEPOSIT: { label: "FX DEPOSIT", cls: "badge-accent" },
    MINECOIN_BUY: { label: "BUY MC", cls: "badge-warning" },
    TOKEN_CONVERT: { label: "BUY TOK", cls: "badge-accent" },
    GIVEAWAY: { label: "GIVEAWAY", cls: "badge-warning" },
    OP_COST: { label: "OP COST", cls: "badge-danger" },
    PRIVE: { label: "PRIVE", cls: "badge-warning" },
    CAPITAL_INJECTION: { label: "CAPITAL IN", cls: "badge-success" },
    CASHBACK_INTEREST: { label: "CASHBACK", cls: "badge-success" },
    BANK_ADJUSTMENT: { label: "BANK ADJ", cls: "badge-muted" },
    TOKEN_WRITE_OFF: { label: "WRITE-OFF", cls: "badge-danger" },
    REFUND_REVERSAL: { label: "REFUND", cls: "badge-danger" },
};

function toInt(value) {
    const n = Math.round(Number(value) || 0);
    return n > 0 ? n : 0;
}

function toFloat(value) {
    const n = Number(value) || 0;
    return n > 0 ? Math.round(n * 100) / 100 : 0;
}

function fmtSigned(val, formatter) {
    if (!val) return "-";
    return `${val > 0 ? "+" : "-"}${formatter(Math.abs(val))}`;
}

export function normalizeQuickLogMode(rawMode) {
    if (!rawMode) return "COIN_SALE";
    if (QUICK_LOG_MODES.some((m) => m.id === rawMode)) return rawMode;
    return MODE_ALIASES[String(rawMode).toLowerCase()] || "COIN_SALE";
}

/**
 * Returns the default payment channel for a Quick Log mode.
 */
export function getDefaultQuickLogChannel(mode) {
    const normalized = normalizeQuickLogMode(mode);
    return normalized === "FX_DEPOSIT" || normalized === "PRIVE" || normalized === "BANK_ADJUST"
        ? "BANK"
        : "QRIS";
}

/**
 * Returns the default account selection for a Quick Log mode.
 */
export function getDefaultQuickLogAccount(mode, firstAccount) {
    const normalized = normalizeQuickLogMode(mode);
    if (normalized === "OP_COST" || normalized === "PRIVE" || normalized === "BANK_ADJUST") {
        return "__NONE__";
    }
    return firstAccount || "__NONE__";
}

function buildDynamicAccountOptions(accounts = [], wallets = [], mode = "filter") {
    const byTag = new Map();
    for (const acc of [...accounts, ...wallets]) {
        const tag = String(acc?.gamertag || "").trim();
        if (!tag || byTag.has(tag.toLowerCase())) continue;
        byTag.set(tag.toLowerCase(), {
            gamertag: tag,
            status: String(acc?.status || "ACTIVE").toUpperCase(),
        });
    }

    const sorted = Array.from(byTag.values()).sort((a, b) => {
        const archA = a.status === "RETIRED" || a.status === "BANNED" ? 1 : 0;
        const archB = b.status === "RETIRED" || b.status === "BANNED" ? 1 : 0;
        if (archA !== archB) return archA - archB;
        return a.gamertag.localeCompare(b.gamertag);
    });

    const opts =
        mode === "filter"
            ? [{ value: "ALL", label: "Account: All Accounts" }]
            : [{ value: "__NONE__", label: "General / Bank (No Account)" }];

    for (const item of sorted) {
        const isArchived = item.status === "RETIRED" || item.status === "BANNED";
        opts.push({
            value: item.gamertag,
            label:
                mode === "filter"
                    ? `Account: ${item.gamertag}${isArchived ? ` (${item.status})` : ""}`
                    : `${item.gamertag}${isArchived ? ` (${item.status})` : ""}`,
        });
    }
    return opts;
}

function resolveOptionalOccurredAt(backdate) {
    const raw = String(backdate || "").trim();
    if (!raw) return undefined;
    let isoCandidate = raw;
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
        isoCandidate = `${raw}T12:00:00+07:00`;
    } else if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(raw)) {
        isoCandidate = raw.replace(/\s+/, "T");
    }
    const parsed = new Date(isoCandidate);
    if (Number.isNaN(parsed.getTime())) {
        throw new Error("Invalid date/time selected");
    }
    return parsed.toISOString();
}

function cleanAccountName(accountName) {
    const clean = String(accountName || "").trim();
    if (!clean || clean === "__NONE__" || clean === "ALL" || clean === "-") {
        return null;
    }
    return clean;
}

/**
 * Builds the exact JSON payload expected by POST /api/admin/ledger for any Quick Log mode.
 */
export function buildQuickLogPayload(mode, values = {}) {
    const normalizedMode = normalizeQuickLogMode(mode);
    const occurredAt = resolveOptionalOccurredAt(values.backdate);
    const accountName = cleanAccountName(values.accountName);
    const channel = values.paymentChannel ? String(values.paymentChannel).toUpperCase() : null;
    const base = occurredAt ? { occurredAt } : {};

    switch (normalizedMode) {
        case "COIN_SALE": {
            const itemName = String(values.itemName || "").trim() || "Minecoins";
            const buyer = String(values.buyer || "").trim() || null;
            const recipient = String(values.recipient || "").trim() || buyer;
            const cashIn = toInt(values.cashIn);
            const cashOut = toInt(values.cashOut);
            const minecoinsIn = toInt(values.minecoinsIn);
            const minecoinsOut = toInt(values.minecoinsOut);
            const explicitCost = toInt(values.capitalCostIdr);
            const desc = String(values.description || "").trim() || `${itemName}${buyer ? ` -> ${buyer}` : ""}`;
            return {
                ...base,
                type: "COIN_SALE",
                description: desc,
                buyer,
                recipient,
                itemName,
                accountName,
                paymentChannel: channel || "QRIS",
                cashIn,
                cashOut,
                minecoinsIn,
                minecoinsOut,
                ...(cashOut === 0 && explicitCost > 0 ? { capitalCostIdr: explicitCost } : {}),
            };
        }

        case "FX_DEPOSIT": {
            const fxIn = toFloat(values.fxIn);
            const cashOut = toInt(values.cashOut);
            const desc = String(values.description || "").trim() || `DEPOSIT GMA (GMA ${fxIn})`;
            return {
                ...base,
                type: "FX_DEPOSIT",
                description: desc,
                accountName,
                paymentChannel: channel || "BANK",
                fxCurrency: "BRL",
                fxIn,
                cashOut,
            };
        }

        case "MINECOIN_BUY": {
            const minecoinsIn = toInt(values.minecoinsIn);
            const fxOut = toFloat(values.fxOut);
            const cashOut = toInt(values.cashOut);
            const desc = String(values.description || "").trim() || `Buy ${fmtNum(minecoinsIn)} Minecoins`;
            return {
                ...base,
                type: "MINECOIN_BUY",
                description: desc,
                accountName,
                minecoinsIn,
                cashOut,
                fxCurrency: fxOut > 0 ? "BRL" : null,
                fxOut,
            };
        }

        case "TOKEN_CONVERT": {
            const tokensIn = toInt(values.tokensIn);
            const minecoinsOut = toInt(values.minecoinsOut);
            const desc = String(values.description || "").trim() || `${tokensIn} gift tokens`;
            return {
                ...base,
                type: "TOKEN_CONVERT",
                description: desc,
                accountName,
                tokensIn,
                minecoinsOut,
            };
        }

        case "GIVEAWAY": {
            const tokensOut = toInt(values.tokensOut);
            const cashOut = toInt(values.cashOut);
            const capitalCostIdr = toInt(values.capitalCostIdr);
            const recipient = String(values.recipient || "").trim() || null;
            const desc = String(values.description || "").trim() || "Giveaway / Promo";
            return {
                ...base,
                type: "GIVEAWAY",
                description: desc,
                accountName,
                recipient,
                tokensOut,
                cashOut,
                ...(capitalCostIdr > 0 ? { capitalCostIdr } : {}),
            };
        }

        case "OP_COST": {
            const cashOut = toInt(values.cashOut);
            const minecoinsOut = toInt(values.minecoinsOut);
            const desc = String(values.description || "").trim() || "OP Cost";
            return {
                ...base,
                type: "OP_COST",
                description: desc,
                accountName,
                paymentChannel: channel,
                cashOut,
                minecoinsOut,
            };
        }

        case "PRIVE": {
            const cashOut = toInt(values.cashOut);
            const desc = String(values.description || "").trim() || "Prive Withdrawal";
            return {
                ...base,
                type: "PRIVE",
                description: desc,
                accountName,
                paymentChannel: channel || "BANK",
                cashOut,
            };
        }

        case "BANK_ADJUST": {
            const adjustKind = values.adjustKind || "CASHBACK_INTEREST";
            const amount = toInt(values.amount);
            const isOut = adjustKind === "BANK_OUT";
            const type =
                adjustKind === "CAPITAL_INJECTION"
                    ? "CAPITAL_INJECTION"
                    : adjustKind === "BANK_IN" || adjustKind === "BANK_OUT"
                    ? "BANK_ADJUSTMENT"
                    : "CASHBACK_INTEREST";
            const defaultDesc =
                type === "CAPITAL_INJECTION"
                    ? "Capital Injection"
                    : type === "BANK_ADJUSTMENT"
                    ? isOut
                        ? "Bank Adjustment (-)"
                        : "Bank Adjustment (+)"
                    : "Cashback / Bank Interest";
            return {
                ...base,
                type,
                description: String(values.description || "").trim() || defaultDesc,
                accountName,
                paymentChannel: channel || "BANK",
                cashIn: isOut ? 0 : amount,
                cashOut: isOut ? amount : 0,
            };
        }

        case "TOKEN_WRITE_OFF": {
            const tokensOut = toInt(values.tokensOut);
            const capitalCostIdr = toInt(values.capitalCostIdr);
            const desc = String(values.description || "").trim() || "Token Write-Off";
            return {
                ...base,
                type: "TOKEN_WRITE_OFF",
                description: desc,
                accountName,
                tokensOut,
                ...(capitalCostIdr > 0 ? { capitalCostIdr } : {}),
            };
        }
    }
}

function renderPresetChips(presets, actionAttr) {
    return `
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${presets
            .map(
                (p) =>
                    `<button type="button" data-${actionAttr}="${esc(p.id)}" class="btn btn-sm btn-secondary btn-pill mono">${esc(p.label)}</button>`
            )
            .join("")}
      </div>
    `;
}

/**
 * Pure HTML builder for the Quick Log modal supporting all 9 ledger entry modes, 1-tap presets, and optional backdate.
 */
export function renderQuickLogModalHtml(draft) {
    const mode = normalizeQuickLogMode(draft.mode);
    const accountOpts = buildDynamicAccountOptions(draft.accounts || [], draft.wallets || [], "picker");
    const defaultAccount = draft.accountName || accountOpts.find((o) => o.value !== "__NONE__")?.value || "__NONE__";
    const channel = draft.paymentChannel || getDefaultQuickLogChannel(mode);
    const tokenRate = Number(draft.rates?.tokenRateIdr) || CURRENT_BRAZIL_RATES.tokenRateIdr;

    let bodyHtml = "";
    if (mode === "COIN_SALE") {
        bodyHtml = `
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Pack Presets</span>
            ${renderPresetChips(MINECOIN_PRESETS, "mc-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer Gamertag</span>
              <input id="ql-buyer" type="text" class="field-input" value="${esc(draft.buyer ?? "")}" placeholder="e.g. Steve123" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoin Pack / Item</span>
              <input id="ql-item" type="text" class="field-input" value="${esc(draft.itemName ?? "1020 Minecoins")}" required />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gross Revenue (Rp)</span>
              <input id="ql-cash-in" type="number" min="0" class="field-input mono" value="${esc(draft.cashIn ?? 80000)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out / COGS (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${esc(draft.cashOut ?? 49000)}" />
            </label>
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC In</span>
              <input id="ql-mc-in" type="number" min="0" class="field-input mono" value="${esc(draft.minecoinsIn ?? 1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>MC Out</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${esc(draft.minecoinsOut ?? 1020)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Pool COGS Override (Rp)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${esc(draft.capitalCostIdr ?? "")}" placeholder="If from pool" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${renderCustomSelect({ id: "ql-channel", options: CHANNEL_OPTIONS, value: channel, action: "ql-set-channel" })}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (if from pool)</span>
              ${renderCustomSelect({ id: "ql-account", options: accountOpts, value: defaultAccount, action: "ql-set-account" })}
            </div>
          </div>
        `;
    } else if (mode === "FX_DEPOSIT") {
        bodyHtml = `
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>GMA Deposited</span>
              <input id="ql-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${esc(draft.fxIn ?? 130)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${esc(draft.cashOut ?? 330893)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${esc(draft.description ?? "DEPOSIT GMA")}" required />
          </label>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${renderCustomSelect({ id: "ql-account", options: accountOpts, value: defaultAccount, action: "ql-set-account" })}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Paid Via</span>
              ${renderCustomSelect({ id: "ql-channel", options: CHANNEL_OPTIONS, value: channel, action: "ql-set-channel" })}
            </div>
          </div>
        `;
    } else if (mode === "MINECOIN_BUY") {
        bodyHtml = `
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Minecoin Purchase Presets</span>
            ${renderPresetChips(MINECOIN_PRESETS, "mc-preset")}
          </div>
          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="ql-mc-in" type="number" min="1" class="field-input mono" value="${esc(draft.minecoinsIn ?? 1020)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${esc(draft.cashOut ?? 49000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>GMA Spent</span>
              <input id="ql-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${esc(draft.fxOut ?? 0)}" />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${esc(draft.description ?? "Buy 1,020 Minecoins")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${renderCustomSelect({ id: "ql-account", options: accountOpts, value: defaultAccount, action: "ql-set-account" })}
          </div>
        `;
    } else if (mode === "TOKEN_CONVERT") {
        bodyHtml = `
          <div style="display:flex;flex-direction:column;gap:6px;">
            <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">1-Tap Token Pack Presets</span>
            ${renderPresetChips(TOKEN_PRESETS, "tok-preset")}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Gift Tokens In</span>
              <input id="ql-tok-in" type="number" min="1" class="field-input mono" value="${esc(draft.tokensIn ?? 50)}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Spent</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${esc(draft.minecoinsOut ?? 5990)}" required />
            </label>
          </div>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${esc(draft.description ?? "50 gift tokens")}" required />
          </label>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Target Account</span>
            ${renderCustomSelect({ id: "ql-account", options: accountOpts, value: defaultAccount, action: "ql-set-account" })}
          </div>
        `;
    } else if (mode === "GIVEAWAY") {
        bodyHtml = `
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${esc(draft.description ?? "Giveaway / Promo")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="ql-recipient" type="text" class="field-input" value="${esc(draft.recipient ?? "")}" placeholder="e.g. Steve123" />
            </label>
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="ql-tok-out" type="number" min="0" class="field-input mono" value="${esc(draft.tokensOut ?? 5)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp, optional)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${esc(draft.cashOut ?? 0)}" />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Account</span>
            ${renderCustomSelect({ id: "ql-account", options: accountOpts, value: defaultAccount, action: "ql-set-account" })}
          </div>
          <div class="recessed" style="padding:8px 10px;font-size:11.5px;color:var(--text-muted);">
            Token burn auto-costs at current weighted rate (Rp ${esc(fmtNum(Math.round(tokenRate)))} / tok).
          </div>
        `;
    } else if (mode === "OP_COST") {
        bodyHtml = `
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="ql-desc" type="text" class="field-input" value="${esc(draft.description ?? "OP: Proxy Renewal")}" required />
          </label>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="0" class="field-input mono" value="${esc(draft.cashOut ?? 65000)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out (optional)</span>
              <input id="ql-mc-out" type="number" min="0" class="field-input mono" value="${esc(draft.minecoinsOut ?? 0)}" />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${renderCustomSelect({ id: "ql-channel", options: CHANNEL_OPTIONS, value: channel, action: "ql-set-channel" })}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account (optional)</span>
              ${renderCustomSelect({ id: "ql-account", options: accountOpts, value: draft.accountName || "__NONE__", action: "ql-set-account" })}
            </div>
          </div>
        `;
    } else if (mode === "PRIVE") {
        bodyHtml = `
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${esc(draft.description ?? "Prive Withdrawal")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="ql-cash-out" type="number" min="1" class="field-input mono" value="${esc(draft.cashOut ?? 100000)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Channel Withdrawn From</span>
            ${renderCustomSelect({ id: "ql-channel", options: CHANNEL_OPTIONS, value: channel, action: "ql-set-channel" })}
          </div>
        `;
    } else if (mode === "BANK_ADJUST") {
        const adjustKind = draft.adjustKind || "CASHBACK_INTEREST";
        bodyHtml = `
          <div style="display:flex;flex-direction:column;gap:5px;">
            <span style="font-size:12px;font-weight:700;">Reconciliation Type</span>
            ${renderPillGroup({ options: ADJUST_KIND_OPTIONS, value: adjustKind, action: "ql-adjust-kind" })}
          </div>
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${esc(draft.description ?? "Cashback / Bank Interest")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Amount (Rp)</span>
              <input id="ql-amount" type="number" min="1" class="field-input mono" value="${esc(draft.amount ?? 2500)}" required />
            </label>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <span style="font-size:12px;font-weight:700;">Bank / Wallet Channel</span>
            ${renderCustomSelect({ id: "ql-channel", options: CHANNEL_OPTIONS, value: channel, action: "ql-set-channel" })}
          </div>
        `;
    } else if (mode === "TOKEN_WRITE_OFF") {
        bodyHtml = `
          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Description</span>
              <input id="ql-desc" type="text" class="field-input" value="${esc(draft.description ?? "Token Write-Off")}" required />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Written Off</span>
              <input id="ql-tok-out" type="number" min="1" class="field-input mono" value="${esc(draft.tokensOut ?? 1)}" required />
            </label>
          </div>
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${renderCustomSelect({ id: "ql-account", options: accountOpts, value: defaultAccount, action: "ql-set-account" })}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS Override (Rp, optional)</span>
              <input id="ql-cap-cost" type="number" min="0" class="field-input mono" value="${esc(draft.capitalCostIdr ?? "")}" placeholder="Auto at weighted rate" />
            </label>
          </div>
        `;
    }

    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Quick Log Ledger Entry</h3>
            <div style="font-size:11.5px;color:var(--text-muted);">Double-entry journal synced directly to Zwush Vault</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${QUICK_LOG_MODES.map(
              (m) =>
                  `<button type="button" data-ql-mode="${esc(m.id)}" class="btn btn-sm btn-pill ${mode === m.id ? "btn-primary" : "btn-secondary"}">${esc(m.label)}</button>`
          ).join("")}
        </div>

        <form id="ql-form" style="display:flex;flex-direction:column;gap:12px;">
          ${bodyHtml}
          <div style="display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <label for="ql-backdate" style="font-size:12px;font-weight:700;">Date &amp; Time (optional — defaults to now)</label>
              <button type="button" id="ql-set-now" class="btn btn-sm btn-ghost">Set Now</button>
            </div>
            <input id="ql-backdate" type="datetime-local" class="field-input mono" value="${esc(draft.backdate ?? "")}" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
            <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
            <button type="submit" id="ql-submit" class="btn btn-primary">Save Ledger Entry</button>
          </div>
        </form>
      </div>
    `;
}

function applyMinecoinPresetToPanel(panel, mode, preset) {
    const setVal = (sel, v) => {
        const el = panel.querySelector(sel);
        if (el) el.value = String(v);
    };
    if (mode === "COIN_SALE") {
        setVal("#ql-item", preset.itemName);
        setVal("#ql-cash-out", preset.idrCost);
        if (preset.fxOut > 0) {
            setVal("#ql-mc-in", 0);
            setVal("#ql-mc-out", preset.minecoins);
        } else {
            setVal("#ql-mc-in", preset.minecoins);
            setVal("#ql-mc-out", preset.minecoins);
            setVal("#ql-cap-cost", "");
        }
    } else if (mode === "MINECOIN_BUY") {
        setVal("#ql-mc-in", preset.minecoins);
        setVal("#ql-cash-out", preset.idrCost);
        setVal("#ql-fx-out", preset.fxOut);
        setVal("#ql-desc", preset.fxOut > 0 ? `Buy ${fmtNum(preset.minecoins)} Minecoins (GMA)` : `Buy ${fmtNum(preset.minecoins)} Minecoins`);
    }
}

function applyTokenPresetToPanel(panel, preset) {
    const setVal = (sel, v) => {
        const el = panel.querySelector(sel);
        if (el) el.value = String(v);
    };
    setVal("#ql-tok-in", preset.tokens);
    setVal("#ql-mc-out", preset.minecoinsOut);
    setVal("#ql-desc", preset.description);
}

/**
 * Opens the interactive Quick Log modal from Home, Finance, or Ledger views.
 */
export function openQuickLogModal(ctx, defaultMode = "COIN_SALE") {
    const { state } = ctx;
    const initialMode = normalizeQuickLogMode(defaultMode);
    const accountOpts = buildDynamicAccountOptions(state.accounts || [], state.financeSummary?.accountWallets || [], "picker");
    const firstAcc = accountOpts.find((o) => o.value !== "__NONE__")?.value || "__NONE__";

    const draft = {
        mode: initialMode,
        accounts: state.accounts || [],
        wallets: state.financeSummary?.accountWallets || [],
        accountName: getDefaultQuickLogAccount(initialMode, firstAcc),
        paymentChannel: getDefaultQuickLogChannel(initialMode),
        adjustKind: "CASHBACK_INTEREST",
        backdate: "",
        rates: state.ledgerRates || state.financeSummary?.weightedRates || null,
    };

    const mountBody = () => {
        const html = renderQuickLogModalHtml(draft);
        openModal(html, (panel) => {
            const cleanupSelects = wireCustomSelects(panel, (act, val) => {
                if (act === "ql-set-account") draft.accountName = val;
                if (act === "ql-set-channel") draft.paymentChannel = val;
            });

            wirePillGroup(panel, "ql-adjust-kind", (val) => {
                draft.adjustKind = val;
                const descEl = panel.querySelector("#ql-desc");
                if (descEl) {
                    const labels = {
                        CASHBACK_INTEREST: "Cashback / Bank Interest",
                        BANK_IN: "Bank Adjustment (+)",
                        BANK_OUT: "Bank Adjustment (-)",
                        CAPITAL_INJECTION: "Capital Injection",
                    };
                    descEl.value = labels[val] || descEl.value;
                }
            });

            panel.querySelector("#ql-set-now")?.addEventListener("click", () => {
                const nowLocal = toLocalDateTimeInputValue(new Date().toISOString());
                const inp = panel.querySelector("#ql-backdate");
                if (inp) inp.value = nowLocal;
                draft.backdate = nowLocal;
            });

            panel.querySelectorAll("[data-ql-mode]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    draft.mode = normalizeQuickLogMode(btn.getAttribute("data-ql-mode"));
                    draft.backdate = panel.querySelector("#ql-backdate")?.value || "";
                    draft.paymentChannel = getDefaultQuickLogChannel(draft.mode);
                    draft.accountName = getDefaultQuickLogAccount(draft.mode, firstAcc);
                    mountBody();
                });
            });

            panel.querySelectorAll("[data-mc-preset]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const preset = MINECOIN_PRESETS.find((p) => p.id === btn.getAttribute("data-mc-preset"));
                    if (!preset) return;
                    applyMinecoinPresetToPanel(panel, draft.mode, preset);
                    if (draft.mode === "COIN_SALE" && preset.fxOut > 0) {
                        const rate = Number(draft.rates?.minecoinRateIdr) || CURRENT_BRAZIL_RATES.minecoinRateIdr;
                        const capEl = panel.querySelector("#ql-cap-cost");
                        if (capEl) capEl.value = String(Math.round(preset.minecoins * rate));
                    }
                    showToast(`Applied ${preset.label}`, "info");
                });
            });

            panel.querySelectorAll("[data-tok-preset]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    const preset = TOKEN_PRESETS.find((p) => p.id === btn.getAttribute("data-tok-preset"));
                    if (!preset) return;
                    applyTokenPresetToPanel(panel, preset);
                    showToast(`Applied ${preset.label}`, "info");
                });
            });

            const form = panel.querySelector("#ql-form");
            const submitBtn = panel.querySelector("#ql-submit");
            form?.addEventListener("submit", async (e) => {
                e.preventDefault();
                const val = (id) => panel.querySelector(id)?.value ?? "";
                let payload;
                try {
                    payload = buildQuickLogPayload(draft.mode, {
                        accountName: draft.accountName,
                        paymentChannel: draft.paymentChannel,
                        adjustKind: draft.adjustKind,
                        backdate: val("#ql-backdate"),
                        buyer: val("#ql-buyer"),
                        itemName: val("#ql-item"),
                        description: val("#ql-desc"),
                        recipient: val("#ql-recipient"),
                        cashIn: val("#ql-cash-in"),
                        cashOut: val("#ql-cash-out"),
                        fxIn: val("#ql-fx-in"),
                        fxOut: val("#ql-fx-out"),
                        minecoinsIn: val("#ql-mc-in"),
                        minecoinsOut: val("#ql-mc-out"),
                        tokensIn: val("#ql-tok-in"),
                        tokensOut: val("#ql-tok-out"),
                        capitalCostIdr: val("#ql-cap-cost"),
                        amount: val("#ql-amount"),
                    });
                } catch (err) {
                    showToast(err?.message || "Invalid input", "error");
                    return;
                }

                if (payload.type === "GIVEAWAY" && payload.tokensOut <= 0 && payload.cashOut <= 0) {
                    showToast("Enter tokens out or cash out for giveaway", "error");
                    return;
                }
                if (payload.type === "OP_COST" && payload.cashOut <= 0 && payload.minecoinsOut <= 0) {
                    showToast("Enter cash out or minecoins out for OP cost", "error");
                    return;
                }

                submitBtn.disabled = true;
                try {
                    const res = await apiPost("/api/admin/ledger", payload);
                    closeModal();
                    const entryId = res?.entry?.orderId || res?.entry?.type || "Entry";
                    showToast(`Saved ${entryId}`, "success");
                    if (typeof ctx.refreshDashboardData === "function") {
                        await ctx.refreshDashboardData({ quiet: true });
                    }
                } catch (err) {
                    showToast(err?.message || "Failed saving ledger entry", "error");
                    submitBtn.disabled = false;
                }
            });

            return cleanupSelects;
        });
    };

    mountBody();
}

const ALL_LEDGER_TYPE_OPTIONS = [
    { value: "HIVE_SALE", label: "Hive Sale (Auto)" },
    { value: "REFUND_REVERSAL", label: "Refund Reversal (Auto)" },
    { value: "COIN_SALE", label: "Coin Sale" },
    { value: "FX_DEPOSIT", label: "GMA / FX Deposit" },
    { value: "MINECOIN_BUY", label: "Buy Minecoins" },
    { value: "TOKEN_CONVERT", label: "Buy Tokens" },
    { value: "GIVEAWAY", label: "Giveaway" },
    { value: "OP_COST", label: "OP Cost" },
    { value: "PRIVE", label: "Prive Withdrawal" },
    { value: "CAPITAL_INJECTION", label: "Capital Injection" },
    { value: "CASHBACK_INTEREST", label: "Cashback / Interest" },
    { value: "BANK_ADJUSTMENT", label: "Bank Adjustment" },
    { value: "TOKEN_WRITE_OFF", label: "Token Write-Off" },
];

const EDIT_CHANNEL_OPTIONS = [
    { value: "__NONE__", label: "None / Unassigned" },
    { value: "QRIS", label: "QRIS (GoPay Merchant)" },
    { value: "BANK", label: "BANK (m-Banking)" },
    { value: "DANA", label: "DANA (Historic)" },
    { value: "GOPAY", label: "GoPay Wallet (Historic)" },
];

const FX_CURRENCY_OPTIONS = [
    { value: "__NONE__", label: "None" },
    { value: "BRL", label: "GMA (Active)" },
    { value: "TRY", label: "ALP (Historic)" },
];

function cleanNullableText(value) {
    const clean = String(value ?? "").trim();
    if (!clean || clean === "__NONE__") {
        return null;
    }
    return clean;
}

/**
 * Builds the exact JSON payload expected by PATCH /api/admin/ledger/:id.
 */
export function buildEditLedgerPayload(values = {}) {
    const description = String(values.description ?? "").trim();
    if (!description) {
        throw new Error("Description is required");
    }

    const occurredAt = resolveOptionalOccurredAt(values.occurredAt);
    const rawType = String(values.type ?? "").trim().toUpperCase();
    const rawChannel = String(values.paymentChannel ?? "").trim().toUpperCase();
    const rawFxCurrency = String(values.fxCurrency ?? "").trim().toUpperCase();

    return {
        ...(occurredAt ? { occurredAt } : {}),
        ...(rawType ? { type: rawType } : {}),
        description,
        orderId: cleanNullableText(values.orderId),
        accountName: cleanAccountName(values.accountName),
        paymentChannel: !rawChannel || rawChannel === "__NONE__" ? null : rawChannel,
        cashIn: toInt(values.cashIn),
        cashOut: toInt(values.cashOut),
        fxCurrency: !rawFxCurrency || rawFxCurrency === "__NONE__" ? null : rawFxCurrency,
        fxIn: toFloat(values.fxIn),
        fxOut: toFloat(values.fxOut),
        minecoinsIn: toInt(values.minecoinsIn),
        minecoinsOut: toInt(values.minecoinsOut),
        tokensIn: toInt(values.tokensIn),
        tokensOut: toInt(values.tokensOut),
        capitalCostIdr: toInt(values.capitalCostIdr),
        buyer: cleanNullableText(values.buyer),
        recipient: cleanNullableText(values.recipient),
        itemName: cleanNullableText(values.itemName),
    };
}

/**
 * Pure HTML builder for the Edit Ledger Entry modal supporting both auto-synced and manual entries.
 */
export function renderEditLedgerModalHtml(draft = {}) {
    const accountOpts = buildDynamicAccountOptions(draft.accounts || [], draft.wallets || [], "picker");
    const currentAccount = cleanAccountName(draft.accountName);
    if (currentAccount && !accountOpts.some((o) => o.value === currentAccount)) {
        accountOpts.push({ value: currentAccount, label: currentAccount });
    }
    const selectedAccount = currentAccount || "__NONE__";
    const selectedChannel = draft.paymentChannel ? String(draft.paymentChannel).toUpperCase() : "__NONE__";
    const selectedFx = draft.fxCurrency ? String(draft.fxCurrency).toUpperCase() : "__NONE__";
    const occurredAtLocal =
        draft.occurredAtLocal !== undefined
            ? draft.occurredAtLocal
            : toLocalDateTimeInputValue(draft.occurredAt);
    const isAutoOrder = AUTO_ORDER_TYPES.has(draft.type) && Boolean(draft.orderId);

    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Edit Ledger Entry</h3>
            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">${esc(draft.orderId || draft.id || "")}</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>

        ${
            isAutoOrder
                ? `<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                     <strong>Auto-synced order entry</strong> &mdash; changes update cash/assets and sync linked order COGS &amp; account without altering or deleting the order itself.
                   </div>`
                : ""
        }

        <form id="el-form" style="display:flex;flex-direction:column;gap:12px;">
          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Entry Type</span>
              ${renderCustomSelect({ id: "el-type", options: ALL_LEDGER_TYPE_OPTIONS, value: draft.type || "OP_COST", action: "el-set-type" })}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                <label for="el-occurred-at" style="font-size:12px;font-weight:700;">Date &amp; Time</label>
                <button type="button" id="el-set-now" class="btn btn-sm btn-ghost">Now</button>
              </div>
              <input id="el-occurred-at" type="datetime-local" class="field-input mono" value="${esc(occurredAtLocal)}" />
            </div>
          </div>

          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
            <span>Description</span>
            <input id="el-desc" type="text" class="field-input" value="${esc(draft.description ?? "")}" required />
          </label>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash In (Rp)</span>
              <input id="el-cash-in" type="number" min="0" class="field-input mono" value="${esc(draft.cashIn ?? 0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Cash Out (Rp)</span>
              <input id="el-cash-out" type="number" min="0" class="field-input mono" value="${esc(draft.cashOut ?? 0)}" />
            </label>
          </div>

          <div class="grid-3">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">FX Currency</span>
              ${renderCustomSelect({ id: "el-fx-currency", options: FX_CURRENCY_OPTIONS, value: selectedFx, action: "el-set-fx-currency" })}
            </div>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX In</span>
              <input id="el-fx-in" type="number" step="0.01" min="0" class="field-input mono" value="${esc(draft.fxIn ?? 0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>FX Out</span>
              <input id="el-fx-out" type="number" step="0.01" min="0" class="field-input mono" value="${esc(draft.fxOut ?? 0)}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins In</span>
              <input id="el-mc-in" type="number" min="0" class="field-input mono" value="${esc(draft.minecoinsIn ?? 0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Minecoins Out</span>
              <input id="el-mc-out" type="number" min="0" class="field-input mono" value="${esc(draft.minecoinsOut ?? 0)}" />
            </label>
          </div>

          <div class="grid-3">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens In</span>
              <input id="el-tok-in" type="number" min="0" class="field-input mono" value="${esc(draft.tokensIn ?? 0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Tokens Out</span>
              <input id="el-tok-out" type="number" min="0" class="field-input mono" value="${esc(draft.tokensOut ?? 0)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>COGS / Capital (Rp)</span>
              <input id="el-cap-cost" type="number" min="0" class="field-input mono" value="${esc(draft.capitalCostIdr ?? 0)}" />
            </label>
          </div>

          <div class="grid-2">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Account</span>
              ${renderCustomSelect({ id: "el-account", options: accountOpts, value: selectedAccount, action: "el-set-account" })}
            </div>
            <div style="display:flex;flex-direction:column;gap:4px;">
              <span style="font-size:12px;font-weight:700;">Payment Channel</span>
              ${renderCustomSelect({ id: "el-channel", options: EDIT_CHANNEL_OPTIONS, value: selectedChannel, action: "el-set-channel" })}
            </div>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Order ID (optional)</span>
              <input id="el-order-id" type="text" class="field-input mono" value="${esc(draft.orderId ?? "")}" placeholder="e.g. ORD-..." />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Item Name (optional)</span>
              <input id="el-item" type="text" class="field-input" value="${esc(draft.itemName ?? "")}" />
            </label>
          </div>

          <div class="grid-2">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Buyer (optional)</span>
              <input id="el-buyer" type="text" class="field-input" value="${esc(draft.buyer ?? "")}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
              <span>Recipient (optional)</span>
              <input id="el-recipient" type="text" class="field-input" value="${esc(draft.recipient ?? "")}" />
            </label>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:6px;">
            <button type="button" id="el-delete" class="btn btn-danger">Delete</button>
            <div style="display:flex;gap:8px;">
              <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
              <button type="submit" id="el-submit" class="btn btn-primary">Save Changes</button>
            </div>
          </div>
        </form>
      </div>
    `;
}

function confirmDeleteLedgerEntry(ctx, entry, fallbackReload) {
    const isAutoOrder = AUTO_ORDER_TYPES.has(entry.type) && Boolean(entry.orderId);
    const displayDesc = maskSourcingText(entry.description);
    openConfirmModal({
        title: isAutoOrder ? "Delete Auto-Synced Ledger Entry?" : "Delete Ledger Entry?",
        message: isAutoOrder
            ? `Removes "${displayDesc}" (${fmtDateTime(entry.occurredAt)}) from the ledger and recalculates cash/asset balances. The underlying order in the Orders tab stays intact.`
            : `Removes "${displayDesc}" (${fmtDateTime(entry.occurredAt)}) from the ledger and recalculates cash/asset balances.`,
        confirmLabel: "Delete Entry",
        confirmTone: "btn-danger",
        onConfirm: async () => {
            await apiDelete(`/api/admin/ledger/${encodeURIComponent(entry.id)}`);
            showToast("Ledger entry deleted", "info");
            if (typeof ctx.refreshDashboardData === "function") {
                await ctx.refreshDashboardData({ quiet: true });
            } else if (typeof fallbackReload === "function") {
                await fallbackReload();
            }
        },
    });
}

/**
 * Opens the interactive Edit modal for any live ledger entry (auto-synced or manual).
 */
export function openEditLedgerModal(ctx, entry, { onDeletedOrSaved } = {}) {
    if (!entry) return;
    const { state } = ctx;
    const draft = {
        ...entry,
        accounts: state.accounts || [],
        wallets: state.financeSummary?.accountWallets || [],
        type: entry.type || "OP_COST",
        accountName: entry.accountName || "__NONE__",
        paymentChannel: entry.paymentChannel || "__NONE__",
        fxCurrency: entry.fxCurrency || "__NONE__",
        occurredAtLocal: toLocalDateTimeInputValue(entry.occurredAt),
    };

    const html = renderEditLedgerModalHtml(draft);
    openModal(html, (panel) => {
        const cleanupSelects = wireCustomSelects(panel, (act, val) => {
            if (act === "el-set-type") draft.type = val;
            if (act === "el-set-account") draft.accountName = val;
            if (act === "el-set-channel") draft.paymentChannel = val;
            if (act === "el-set-fx-currency") draft.fxCurrency = val;
        });

        panel.querySelector("#el-set-now")?.addEventListener("click", () => {
            const nowLocal = toLocalDateTimeInputValue(new Date().toISOString());
            const inp = panel.querySelector("#el-occurred-at");
            if (inp) inp.value = nowLocal;
            draft.occurredAtLocal = nowLocal;
        });

        panel.querySelector("#el-delete")?.addEventListener("click", () => {
            closeModal();
            confirmDeleteLedgerEntry(ctx, entry, onDeletedOrSaved);
        });

        const form = panel.querySelector("#el-form");
        const submitBtn = panel.querySelector("#el-submit");
        form?.addEventListener("submit", async (e) => {
            e.preventDefault();
            const val = (id) => panel.querySelector(id)?.value ?? "";
            let payload;
            try {
                payload = buildEditLedgerPayload({
                    occurredAt: val("#el-occurred-at"),
                    type: draft.type,
                    description: val("#el-desc"),
                    orderId: val("#el-order-id"),
                    accountName: draft.accountName,
                    paymentChannel: draft.paymentChannel,
                    cashIn: val("#el-cash-in"),
                    cashOut: val("#el-cash-out"),
                    fxCurrency: draft.fxCurrency,
                    fxIn: val("#el-fx-in"),
                    fxOut: val("#el-fx-out"),
                    minecoinsIn: val("#el-mc-in"),
                    minecoinsOut: val("#el-mc-out"),
                    tokensIn: val("#el-tok-in"),
                    tokensOut: val("#el-tok-out"),
                    capitalCostIdr: val("#el-cap-cost"),
                    buyer: val("#el-buyer"),
                    recipient: val("#el-recipient"),
                    itemName: val("#el-item"),
                });
            } catch (err) {
                showToast(err?.message || "Invalid input", "error");
                return;
            }

            if (submitBtn) submitBtn.disabled = true;
            try {
                await apiPatch(`/api/admin/ledger/${encodeURIComponent(entry.id)}`, payload);
                closeModal();
                showToast("Ledger entry updated", "success");
                if (typeof ctx.refreshDashboardData === "function") {
                    await ctx.refreshDashboardData({ quiet: true });
                } else if (typeof onDeletedOrSaved === "function") {
                    await onDeletedOrSaved();
                }
            } catch (err) {
                showToast(err?.message || "Failed updating ledger entry", "error");
                if (submitBtn) submitBtn.disabled = false;
            }
        });

        return cleanupSelects;
    });
}

/**
 * Renders the Sync Real Balances (m-Banking & GoPay Merchant) & Settlement modal HTML.
 */
export function renderBalanceSyncModalHtml({ tab = "sync", channels = {}, fromChannel = "QRIS", toChannel = "BANK" } = {}) {
    const safeChannels = {
        BANK: Math.round(Number(channels?.BANK) || 0),
        QRIS: Math.round(Number(channels?.QRIS) || 0),
    };
    const currentTotal = safeChannels.BANK + safeChannels.QRIS;

    const bodyHtml =
        tab === "transfer"
            ? `
              <form id="bs-transfer-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Record a payout from <strong>GoPay Merchant (QRIS)</strong> into your <strong>m-Banking (BANK)</strong>. Total store cash stays identical while each channel stays matched.
                </div>
                <div class="grid-2">
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">From Channel</span>
                    ${renderCustomSelect({ id: "bs-from", options: CHANNEL_OPTIONS, value: fromChannel, action: "bs-set-from" })}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:4px;">
                    <span style="font-size:12px;font-weight:700;">To Channel</span>
                    ${renderCustomSelect({ id: "bs-to", options: CHANNEL_OPTIONS, value: toChannel, action: "bs-set-to" })}
                  </div>
                </div>
                <div class="grid-2">
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Settled Amount (Rp)</span>
                    <input id="bs-transfer-amount" type="number" min="1" class="field-input mono" value="${safeChannels[fromChannel] > 0 ? safeChannels[fromChannel] : ""}" placeholder="e.g. 250000" required />
                  </label>
                  <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                    <span>Note (optional)</span>
                    <input id="bs-transfer-note" type="text" class="field-input" value="GoPay Merchant Payout" />
                  </label>
                </div>
                <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px;">
                  <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
                  <button type="submit" id="bs-transfer-submit" class="btn btn-primary">Record Payout Transfer</button>
                </div>
              </form>
            `
            : `
              <form id="bs-sync-form" style="display:flex;flex-direction:column;gap:12px;">
                <div class="recessed" style="padding:10px 12px;font-size:12px;color:var(--text-secondary);">
                  Enter the exact real balances currently shown in your <strong>m-Banking</strong> and <strong>GoPay Merchant</strong>. Zwush Vault automatically logs only the difference so future QRIS sales, GMA restocks, and Prive stay 100% in sync.
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${BALANCE_CHANNELS.map(
                      (ch) => `
                        <div class="recessed" style="padding:10px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                          <div style="min-width:160px;">
                            <div style="font-size:12.5px;font-weight:800;">${esc(ch.label)}</div>
                            <div class="mono" style="font-size:11.5px;color:var(--text-muted);">Current: ${fmtRp(safeChannels[ch.key])} &middot; ${esc(ch.hint)}</div>
                          </div>
                          <input
                            id="bs-ch-${esc(ch.key)}"
                            data-bs-channel="${esc(ch.key)}"
                            type="number"
                            min="0"
                            class="field-input mono"
                            style="width:170px;text-align:right;font-weight:800;"
                            value="${safeChannels[ch.key]}"
                            aria-label="${esc(ch.label)} actual balance"
                          />
                        </div>
                      `
                  ).join("")}
                </div>
                <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;">
                  <span>Reconciliation Note (optional)</span>
                  <input id="bs-sync-note" type="text" class="field-input" placeholder="e.g. Opening balance sync with m-Banking & GoPay Merchant" />
                </label>
                <div id="bs-sync-preview" class="recessed" style="padding:10px 12px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
                  <span>Current Total: <strong class="mono">${fmtRp(currentTotal)}</strong></span>
                  <span>New Total: <strong id="bs-new-total" class="mono" style="color:var(--success);">${fmtRp(currentTotal)}</strong></span>
                </div>
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding-top:4px;">
                  <button type="button" id="bs-open-cashback" class="btn btn-sm btn-ghost">Cashback / Capital Injection &rarr;</button>
                  <div style="display:flex;gap:8px;">
                    <button type="button" data-modal-close class="btn btn-secondary">Cancel</button>
                    <button type="submit" id="bs-sync-submit" class="btn btn-primary">Apply Balance Sync</button>
                  </div>
                </div>
              </form>
            `;

    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h3 style="margin:0;font-size:16px;font-weight:900;">Bank &amp; GoPay Merchant Sync</h3>
            <div style="font-size:11.5px;color:var(--text-muted);">Match dashboard cash to your real m-Banking &amp; GoPay Merchant</div>
          </div>
          <button type="button" data-modal-close class="btn btn-sm btn-secondary">&times;</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" data-bs-tab="sync" class="btn btn-sm btn-pill ${tab === "sync" ? "btn-primary" : "btn-secondary"}">Sync Real Balances</button>
          <button type="button" data-bs-tab="transfer" class="btn btn-sm btn-pill ${tab === "transfer" ? "btn-primary" : "btn-secondary"}">Settle GoPay &rarr; m-Banking</button>
        </div>
        ${bodyHtml}
      </div>
    `;
}

/**
 * Opens the interactive Bank & GoPay Merchant Balance Sync / Settlement modal.
 */
export function openBalanceSyncModal(ctx, initialTab = "sync") {
    const channels = ctx.state.financeSummary?.channels || { BANK: 0, QRIS: 0, DANA: 0, GOPAY: 0 };
    const draft = {
        tab: initialTab === "transfer" ? "transfer" : "sync",
        fromChannel: "QRIS",
        toChannel: "BANK",
    };

    const mount = () => {
        const html = renderBalanceSyncModalHtml({
            tab: draft.tab,
            channels,
            fromChannel: draft.fromChannel,
            toChannel: draft.toChannel,
        });

        openModal(html, (panel) => {
            const cleanupSelects = wireCustomSelects(panel, (act, val) => {
                if (act === "bs-set-from") draft.fromChannel = val;
                if (act === "bs-set-to") draft.toChannel = val;
            });

            panel.querySelectorAll("[data-bs-tab]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    draft.tab = btn.getAttribute("data-bs-tab") || "sync";
                    mount();
                });
            });

            panel.querySelector("#bs-open-cashback")?.addEventListener("click", () => {
                closeModal();
                openQuickLogModal(ctx, "BANK_ADJUST");
            });

            const updateTotalPreview = () => {
                let total = 0;
                panel.querySelectorAll("[data-bs-channel]").forEach((inp) => {
                    total += Math.max(0, Math.round(Number(inp.value) || 0));
                });
                const el = panel.querySelector("#bs-new-total");
                if (el) el.textContent = fmtRp(total);
            };
            panel.querySelectorAll("[data-bs-channel]").forEach((inp) => {
                inp.addEventListener("input", updateTotalPreview);
            });

            const syncForm = panel.querySelector("#bs-sync-form");
            syncForm?.addEventListener("submit", async (e) => {
                e.preventDefault();
                const targets = {};
                panel.querySelectorAll("[data-bs-channel]").forEach((inp) => {
                    targets[inp.getAttribute("data-bs-channel")] = inp.value;
                });
                const note = panel.querySelector("#bs-sync-note")?.value || "";
                const payloads = buildBalanceSyncPayloads(channels, targets, note);
                if (payloads.length === 0) {
                    showToast("All balances already match", "info");
                    closeModal();
                    return;
                }
                const submitBtn = panel.querySelector("#bs-sync-submit");
                if (submitBtn) submitBtn.disabled = true;
                try {
                    for (const p of payloads) {
                        await apiPost("/api/admin/ledger", p);
                    }
                    closeModal();
                    showToast(`Synced ${payloads.length} channel balance(s)`, "success");
                    if (typeof ctx.refreshDashboardData === "function") {
                        await ctx.refreshDashboardData({ quiet: true });
                    }
                } catch (err) {
                    showToast(err?.message || "Failed syncing balances", "error");
                    if (submitBtn) submitBtn.disabled = false;
                }
            });

            const transferForm = panel.querySelector("#bs-transfer-form");
            transferForm?.addEventListener("submit", async (e) => {
                e.preventDefault();
                const amt = panel.querySelector("#bs-transfer-amount")?.value;
                const note = panel.querySelector("#bs-transfer-note")?.value || "";
                let payloads;
                try {
                    payloads = buildChannelTransferPayloads(amt, draft.fromChannel, draft.toChannel, note);
                } catch (err) {
                    showToast(err?.message || "Invalid transfer input", "error");
                    return;
                }
                const submitBtn = panel.querySelector("#bs-transfer-submit");
                if (submitBtn) submitBtn.disabled = true;
                try {
                    for (const p of payloads) {
                        await apiPost("/api/admin/ledger", p);
                    }
                    closeModal();
                    showToast(`Recorded ${fmtRp(Number(amt))} transfer`, "success");
                    if (typeof ctx.refreshDashboardData === "function") {
                        await ctx.refreshDashboardData({ quiet: true });
                    }
                } catch (err) {
                    showToast(err?.message || "Failed recording transfer", "error");
                    if (submitBtn) submitBtn.disabled = false;
                }
            });

            return cleanupSelects;
        });
    };

    mount();
}

/**
 * Fetches paginated ledger entries and weighted rates from /api/admin/ledger.
 */
export async function loadLedgerData(ctx, options = {}) {
    const { state } = ctx;
    const params = new URLSearchParams();
    if (state.ledgerAccountFilter && state.ledgerAccountFilter !== "ALL") {
        params.set("account", state.ledgerAccountFilter);
    }
    if (state.ledgerTypeFilter && state.ledgerTypeFilter !== "ALL") {
        params.set("type", state.ledgerTypeFilter);
    }
    params.set("showTryHistory", state.ledgerShowTryHistory ? "true" : "false");
    if (state.ledgerSearch && state.ledgerSearch.trim()) {
        params.set("search", state.ledgerSearch.trim());
    }
    params.set("page", String(state.ledgerPage || 1));
    params.set("limit", "10");

    const res = await apiGet(`/api/admin/ledger?${params.toString()}`, options);
    state.ledgerEntries = Array.isArray(res.entries) ? res.entries : [];
    state.ledgerPagination = res.pagination || { page: 1, limit: 10, total: 0, totalPages: 1 };
    if (res.rates) {
        state.ledgerRates = res.rates;
    }
    return res;
}

function renderLedgerRowsHtml(entries, { readOnly = false } = {}) {
    if (!entries || entries.length === 0) {
        return `
          <tr>
            <td colspan="7" style="padding:26px;text-align:center;color:var(--text-muted);">
              No ledger entries match the current filters.
            </td>
          </tr>
        `;
    }

    return entries
        .map((entry) => {
            const cashDiff = (Number(entry.cashIn) || 0) - (Number(entry.cashOut) || 0);
            const fxDiff = Math.round(((Number(entry.fxIn) || 0) - (Number(entry.fxOut) || 0)) * 100) / 100;
            const mcDiff = (Number(entry.minecoinsIn) || 0) - (Number(entry.minecoinsOut) || 0);
            const tokDiff = (Number(entry.tokensIn) || 0) - (Number(entry.tokensOut) || 0);

            const isTry = entry.fxCurrency === "TRY" && fxDiff !== 0;
            const isBrl = entry.fxCurrency === "BRL" && fxDiff !== 0;
            const typeMeta = ENTRY_TYPE_BADGE[entry.type] || { label: entry.type, cls: "badge-muted" };
            const isAutoOrder = !readOnly && AUTO_ORDER_TYPES.has(entry.type) && Boolean(entry.orderId);

            return `
              <tr>
                <td style="font-family:var(--font-sans);min-width:220px;">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge ${typeMeta.cls}">${esc(typeMeta.label)}</span>
                    ${isAutoOrder ? `<span class="badge badge-muted">Auto</span>` : ""}
                    ${entry.orderId ? `<strong class="mono" style="font-size:12px;">${esc(entry.orderId)}</strong>` : ""}
                    ${isTry ? `<span class="badge badge-muted">ALP &middot; Hist</span>` : ""}
                    ${isBrl ? `<span class="badge badge-success">GMA</span>` : ""}
                  </div>
                  <div style="font-weight:700;margin-top:3px;">${esc(maskSourcingText(entry.description))}</div>
                  <div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${esc(fmtDateTime(entry.occurredAt))}
                    ${entry.recipient ? ` &middot; &rarr; ${esc(entry.recipient)}` : ""}
                  </div>
                </td>
                <td class="num-right mono" style="font-weight:800;color:${cashDiff > 0 ? "var(--success)" : cashDiff < 0 ? "var(--danger)" : "var(--text-muted)"};">
                  ${esc(fmtSigned(cashDiff, fmtRp))}
                </td>
                <td class="num-right mono" style="color:${isBrl ? "var(--success)" : "var(--text-muted)"};">
                  ${fxDiff === 0 ? "-" : `${fxDiff > 0 ? "+" : "-"}${esc(fmtNum(Math.abs(fxDiff)))} ${esc(formatFxCode(entry.fxCurrency || ""))}`}
                </td>
                <td class="num-right mono" style="color:${mcDiff > 0 ? "var(--accent-text)" : mcDiff < 0 ? "var(--warning)" : "var(--text-muted)"};">
                  ${esc(fmtSigned(mcDiff, fmtNum))}
                </td>
                <td class="num-right mono" style="font-weight:800;color:${tokDiff > 0 ? "var(--success)" : tokDiff < 0 ? "var(--danger)" : "var(--text-muted)"};">
                  ${esc(fmtSigned(tokDiff, fmtNum))}
                </td>
                <td>
                  <div class="mono" style="font-size:12px;">${esc(entry.accountName || "-")}</div>
                  ${entry.paymentChannel ? `<div style="font-size:11px;color:var(--text-muted);">${esc(entry.paymentChannel)}</div>` : ""}
                </td>
                <td class="num-right">
                  ${
                      readOnly
                          ? `<span style="font-size:11px;color:var(--text-muted);">Historic</span>`
                          : `<div style="display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;">
                               <button type="button" data-ledger-edit="${esc(entry.id)}" class="btn btn-sm btn-secondary" title="Edit ledger entry">Edit</button>
                               <button type="button" data-ledger-del="${esc(entry.id)}" class="btn btn-sm btn-danger" title="Delete ledger entry">Del</button>
                             </div>`
                  }
                </td>
              </tr>
            `;
        })
        .join("");
}

function filterAndPaginateHistoricRows(rows, state) {
    const query = (state.ledgerSearch || "").trim().toLowerCase();
    const typeFilter = state.ledgerTypeFilter || "ALL";
    const allowedTypes = typeFilter === "ALL" ? null : new Set(typeFilter.split(","));
    const filtered = rows.filter((entry) => {
        if (allowedTypes && !allowedTypes.has(entry.type)) return false;
        if (query) {
            const hay = [
                entry.description,
                maskSourcingText(entry.description),
                entry.orderId,
                entry.accountName,
                entry.recipient,
                entry.type,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();
            if (!hay.includes(query)) return false;
        }
        return true;
    });
    const limit = 10;
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const page = Math.min(totalPages, Math.max(1, Number(state.ledgerPage) || 1));
    const start = (page - 1) * limit;
    return {
        entries: filtered.slice(start, start + limit),
        pagination: { page, limit, total, totalPages },
    };
}

/**
 * Renders the Inventory & Cash Ledger view with Global Combined Inventory, Method tabs (Gamma Live / Beta / Alpha Excel 178), and Quick Log.
 */
export function renderLedgerView(ctx) {
    const { state } = ctx;
    const accountsOpts = buildDynamicAccountOptions(
        state.accounts || [],
        state.financeSummary?.accountWallets || [],
        "filter"
    );
    const rawRates = state.ledgerRates || state.financeSummary?.weightedRates;
    const liveEntries = state.ledgerEntries || [];
    const rates = computeLatestRestockRates(liveEntries, rawRates);
    const globalInv = computeGlobalInventory(state.financeSummary, state.accounts, liveEntries);

    const methodTab = state.ledgerMethodTab || "BRAZIL";
    const winRows = buildWindowsBundleLedgerRows(state.orders || []);
    const methodOptions = [
        { value: "BRAZIL", label: `Gamma Method (Live · ${fmtNum(state.ledgerPagination?.total ?? liveEntries.length)})` },
        { value: "WINDOWS", label: `Beta Method (${fmtNum(winRows.length)})` },
        { value: "TURKEY", label: `Alpha Method Excel (${fmtNum(TURKEY_INVENTORY_LEDGER.length)})` },
    ];

    let entries = liveEntries;
    let pagination = state.ledgerPagination || { page: 1, limit: 10, total: 0, totalPages: 1 };
    const isHistoric = methodTab === "WINDOWS" || methodTab === "TURKEY";
    if (methodTab === "WINDOWS") {
        const res = filterAndPaginateHistoricRows(winRows, state);
        entries = res.entries;
        pagination = res.pagination;
    } else if (methodTab === "TURKEY") {
        const res = filterAndPaginateHistoricRows(TURKEY_INVENTORY_LEDGER, state);
        entries = res.entries;
        pagination = res.pagination;
    }

    return `
      <div id="ledger-view-root" style="display:flex;flex-direction:column;gap:16px;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:18px;font-weight:900;">Inventory &amp; Cash Ledger</h2>
            <div style="font-size:12.5px;color:var(--text-muted);">Live Gamma Method ledger + Historic Beta &amp; Alpha Method archive inventory</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="btn-sync-bank-ledger" class="btn btn-sm btn-secondary btn-pill" style="border-color:var(--accent);color:var(--accent-text);">
              Sync Bank &amp; GoPay
            </button>
            <button type="button" id="btn-seed-dec12-brazil" class="btn btn-sm btn-secondary btn-pill">
              Log Dec 12 Gamma Batch
            </button>
            <button type="button" id="btn-refresh-ledger" class="btn btn-sm btn-secondary btn-pill">
              ${ICONS.refresh}<span>${state.ledgerLoading ? "Syncing..." : "Refresh"}</span>
            </button>
            <button type="button" id="btn-open-quicklog" class="btn btn-sm btn-primary btn-pill">
              ${ICONS.plus}<span>Quick Log</span>
            </button>
          </div>
        </div>

        <div class="surface" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <strong style="font-size:14px;">Global Combined Inventory (${fmtNum(globalInv.activeAccountsCount)} Active Accounts)</strong>
            <span class="badge badge-accent mono">Total Value: ${fmtRp(globalInv.totalValueIdr)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">GMA Active</div>
              <strong class="mono" style="font-size:14.5px;color:var(--success);">GMA ${esc(Number(globalInv.totalBrl).toLocaleString("id-ID", { maximumFractionDigits: 2 }))}</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${fmtRp(globalInv.brlIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Minecoins</div>
              <strong class="mono" style="font-size:14.5px;color:var(--warning);">${fmtNum(globalInv.totalMinecoins)} MC</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${fmtRp(globalInv.minecoinsIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${fmtNum(globalInv.totalTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${fmtRp(globalInv.tokensIdr)}</div>
            </div>
            <div class="recessed" style="padding:9px 12px;">
              <div style="font-size:11.5px;color:var(--text-muted);">Costume Gift Tokens</div>
              <strong class="mono" style="font-size:14.5px;color:var(--accent-text);">${fmtNum(globalInv.totalCostumeTokens)} tok</strong>
              <div class="mono" style="font-size:11px;color:var(--text-muted);">${fmtRp(globalInv.costumeTokensIdr)} &middot; 310 MC/tok</div>
            </div>
          </div>
        </div>

        ${
            rates
                ? `<div class="grid-4">
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest GMA</span>
                       <strong class="mono" style="color:var(--success);">${fmtRp(rates.brlRateIdr)}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Latest MC</span>
                       <strong class="mono">Rp ${esc(Number(rates.minecoinRateIdr || 0).toLocaleString("id-ID", { maximumFractionDigits: 2 }))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Gift Token</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${esc(Number(rates.tokenRateIdr || 0).toLocaleString("id-ID", { maximumFractionDigits: 2 }))}</strong>
                     </div>
                     <div class="recessed" style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;gap:6px;">
                       <span style="font-size:12px;color:var(--text-muted);">Costume (310 MC)</span>
                       <strong class="mono" style="color:var(--accent-text);">Rp ${esc(Number(rates.costumeTokenRateIdr || 0).toLocaleString("id-ID", { maximumFractionDigits: 2 }))}</strong>
                     </div>
                   </div>`
                : ""
        }

        <div class="surface" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-method">
            ${renderPillGroup({
                options: methodOptions,
                value: methodTab,
                action: "ledger-method-tab",
            })}
          </div>

          ${
              methodTab === "TURKEY"
                  ? `<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Alpha Method Historic Log</strong> — 178 rows from <span class="mono">zwush store.xlsx</span> Inventory (May 26 – Jul 22, 2026 &middot; <span class="mono">zwush</span> &amp; <span class="mono">hsuwz</span>). Read-only historic archive; does not alter live Gamma cash or stock.
                     </div>`
                  : methodTab === "WINDOWS"
                  ? `<div class="recessed" style="padding:9px 12px;font-size:12px;color:var(--text-secondary);">
                       <strong>Beta Method Historic Log</strong> — Nov 13 – Dec 11, 2026 (Direct Bank Card Rp: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-tok account = Rp 5.950/tok). Read-only historic record.
                     </div>`
                  : `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                       <div style="width:min(240px,100%);">
                         ${renderCustomSelect({
                             id: "ledger-account",
                             options: accountsOpts,
                             value: state.ledgerAccountFilter || "ALL",
                             action: "set-ledger-account",
                         })}
                       </div>
                       <div style="display:flex;align-items:center;gap:10px;">
                         <span style="font-size:12.5px;font-weight:700;">Show ALP History</span>
                         ${renderCustomSwitch({
                             id: "switch-try-history",
                             checked: Boolean(state.ledgerShowTryHistory),
                             label: "Show ALP History",
                         })}
                       </div>
                     </div>`
          }

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
            <div style="overflow-x:auto;" class="no-scrollbar" data-scroll-preserve="ledger-type">
              ${renderPillGroup({
                  options: LEDGER_TYPE_FILTERS,
                  value: state.ledgerTypeFilter || "ALL",
                  action: "ledger-type",
              })}
            </div>
            <input
              id="ledger-search-input"
              type="search"
              value="${esc(state.ledgerSearch || "")}"
              placeholder="Search description, Order ID, buyer, account..."
              class="field-input"
              style="flex:1;min-width:200px;max-width:320px;"
            />
          </div>

          <div data-anim-panel="ledger-list">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date &amp; Activity</th>
                  <th class="num-right">Cash +/-</th>
                  <th class="num-right">FX (GMA/ALP)</th>
                  <th class="num-right">Minecoins</th>
                  <th class="num-right">Tokens</th>
                  <th>Acct</th>
                  <th class="num-right">Action</th>
                </tr>
              </thead>
              <tbody>
                ${renderLedgerRowsHtml(entries, { readOnly: isHistoric })}
              </tbody>
            </table>
          </div>

          ${renderPaginationBar({
              page: pagination.page,
              totalPages: pagination.totalPages,
              total: pagination.total,
              pageSize: pagination.limit || 10,
              action: "ledger-page",
              label: "entries",
              prevId: "btn-ledger-prev",
              nextId: "btn-ledger-next",
          })}
          </div>
        </div>
      </div>
    `;
}

/**
 * Binds interactive events for the Ledger view after render and returns a cleanup callback.
 */
export function bindLedgerView(rootEl, ctx) {
    const viewRoot = rootEl.querySelector("#ledger-view-root");
    if (!viewRoot) return () => {};

    let searchTimer = null;

    const reloadLedger = async () => {
        const activeEl = typeof document !== "undefined" ? document.activeElement : null;
        const keepSearchFocus = activeEl?.id === "ledger-search-input";
        const selStart = keepSearchFocus ? activeEl.selectionStart : null;
        const selEnd = keepSearchFocus ? activeEl.selectionEnd : null;

        ctx.state.ledgerLoading = true;
        try {
            await loadLedgerData(ctx);
        } catch (err) {
            showToast(err?.message || "Failed loading ledger", "error");
        } finally {
            ctx.state.ledgerLoading = false;
            ctx.render();
            if (keepSearchFocus) {
                const nextInput = rootEl.querySelector("#ledger-search-input");
                if (nextInput) {
                    nextInput.focus();
                    if (selStart !== null && selEnd !== null) {
                        nextInput.setSelectionRange(selStart, selEnd);
                    }
                }
            }
        }
    };

    const cleanupSelects = wireCustomSelects(viewRoot, (action, val) => {
        if (action === "set-ledger-account") {
            ctx.state.ledgerAccountFilter = val;
            ctx.state.ledgerPage = 1;
            ctx.markPanelChange?.("ledger-list");
            void reloadLedger();
        }
    });

    viewRoot.querySelector("#btn-open-quicklog")?.addEventListener("click", () => {
        openQuickLogModal(ctx, "COIN_SALE");
    });

    viewRoot.querySelector("#btn-sync-bank-ledger")?.addEventListener("click", () => {
        openBalanceSyncModal(ctx, "sync");
    });

    viewRoot.querySelector("#btn-seed-dec12-brazil")?.addEventListener("click", () => {
        openConfirmModal({
            title: "Log Dec 12 Gamma Batch (zwushstore)?",
            message:
                "Posts 5 verified Dec 12 entries to your ledger: 130 GMA (Rp 330.893), 2x 3,500 MC (GMA 49.99 each), 1x 320 MC (GMA 5.90), and 50 Gift Tokens (5,990 MC). Leaves GMA 24.12 & 1,330 MC remaining on zwushstore.",
            confirmLabel: "Post 5 Entries",
            confirmTone: "btn-primary",
            onConfirm: async () => {
                for (const entry of DEC12_BRAZIL_BATCH_ENTRIES) {
                    await apiPost("/api/admin/ledger", entry);
                }
                showToast("Logged Dec 12 Gamma batch (5 entries)", "success");
                if (typeof ctx.refreshDashboardData === "function") {
                    await ctx.refreshDashboardData({ quiet: true });
                } else {
                    await reloadLedger();
                }
            },
        });
    });

    viewRoot.querySelector("#btn-refresh-ledger")?.addEventListener("click", () => {
        void reloadLedger();
    });

    viewRoot.querySelector("#switch-try-history")?.addEventListener("click", () => {
        ctx.state.ledgerShowTryHistory = !ctx.state.ledgerShowTryHistory;
        ctx.state.ledgerPage = 1;
        ctx.markPanelChange?.("ledger-list");
        void reloadLedger();
    });

    wirePillGroup(viewRoot, "ledger-method-tab", (val) => {
        ctx.state.ledgerMethodTab = val || "BRAZIL";
        ctx.state.ledgerPage = 1;
        ctx.markPanelChange?.("ledger-list");
        ctx.render();
    });

    wirePillGroup(viewRoot, "ledger-type", (val) => {
        ctx.state.ledgerTypeFilter = val;
        ctx.state.ledgerPage = 1;
        ctx.markPanelChange?.("ledger-list");
        if ((ctx.state.ledgerMethodTab || "BRAZIL") === "BRAZIL") {
            void reloadLedger();
        } else {
            ctx.render();
        }
    });

    const searchInput = viewRoot.querySelector("#ledger-search-input");
    searchInput?.addEventListener("input", (e) => {
        ctx.state.ledgerSearch = e.target.value;
        ctx.state.ledgerPage = 1;
        if ((ctx.state.ledgerMethodTab || "BRAZIL") !== "BRAZIL") {
            const selStart = e.target.selectionStart;
            const selEnd = e.target.selectionEnd;
            ctx.render();
            const nextInput = rootEl.querySelector("#ledger-search-input");
            if (nextInput) {
                nextInput.focus();
                if (selStart !== null && selEnd !== null) nextInput.setSelectionRange(selStart, selEnd);
            }
            return;
        }
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            void reloadLedger();
        }, 280);
    });

    wirePagination(viewRoot, "ledger-page", (nextPage) => {
        if (nextPage === (ctx.state.ledgerPage || 1)) return;
        ctx.state.ledgerPage = nextPage;
        ctx.markPanelChange?.("ledger-list");
        if ((ctx.state.ledgerMethodTab || "BRAZIL") === "BRAZIL") {
            void reloadLedger();
        } else {
            ctx.render();
        }
    });

    viewRoot.querySelectorAll("[data-ledger-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-ledger-edit");
            const entry = (ctx.state.ledgerEntries || []).find((e) => e.id === id);
            if (!entry) return;
            openEditLedgerModal(ctx, entry, { onDeletedOrSaved: reloadLedger });
        });
    });

    viewRoot.querySelectorAll("[data-ledger-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-ledger-del");
            const entry = (ctx.state.ledgerEntries || []).find((e) => e.id === id);
            if (!entry) return;
            confirmDeleteLedgerEntry(ctx, entry, reloadLedger);
        });
    });

    return () => {
        clearTimeout(searchTimer);
        cleanupSelects();
    };
}
