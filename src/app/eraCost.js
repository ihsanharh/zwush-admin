/**
 * Zwush Store 3-Era Historical Cost Basis & Margin Reconciliation.
 *
 * Era 1 (May 26 – Nov 12, 2026 WIB): Turkey regional pricing.
 *   - Flow: Store Bank (Rp) -> TRY -> Minecoins -> Gift Tokens.
 *   - 93 manual Excel orders (HIVE-0001..HIVE-0077) use exact recorded CAPITAL COST.
 *   - Remaining Era 1 orders use verified Excel Dashboard rate (Rp 1.773,05 / token).
 * Era 2 (Nov 13 – Dec 11, 2026 WIB): Minecraft Windows Bundle multi-account era.
 *   - Flow: Direct Bank Card (Rp) -> Rp 49.000 (1.020 MC) + Rp 70.000 (1.720 MC) = Rp 119.000 once per account.
 *   - Max 20 Gift Tokens purchasable per account => Rp 5.950 / token.
 * Era 3 (Dec 12, 2026 WIB onwards): Brazil BRL era (zwushstore account).
 *   - Flow: Store Bank (Rp) -> BRL -> Minecoins -> Gift Tokens.
 *   - 130 BRL purchased for Rp 330.893 => Rp 2.545,33 / BRL.
 *   - 2 x 3.500 MC @ R$ 49,99 + 1 x 320 MC @ R$ 5,90 = 7.320 MC for 105,88 BRL => Rp 36,82 / MC.
 *   - 50 Gift Tokens = 5.990 MC => Rp 4.410,67 / token (or live ledger rate once logged).
 */

export const EXCEL_HIVE_COSTS = Object.freeze({
    "HIVE-0001": 12500,
    "HIVE-0002": 30000,
    "HIVE-0003": 7500,
    "HIVE-0004": 27500,
    "HIVE-0005": 10000,
    "HIVE-0006": 27500,
    "HIVE-0007": 27500,
    "HIVE-0008": 27500,
    "HIVE-0009": 55000,
    "HIVE-0010": 27500,
    "HIVE-0011": 10000,
    "HIVE-0012": 55000,
    "HIVE-0013": 27500,
    "HIVE-0014": 27500,
    "HIVE-0015-1": 5000,
    "HIVE-0015-2": 5000,
    "HIVE-0015-3": 5000,
    "HIVE-0016": 17500,
    "HIVE-0017-1": 12500,
    "HIVE-0017-2": 7500,
    "HIVE-0018": 20000,
    "HIVE-0019": 7500,
    "HIVE-0020": 7500,
    "HIVE-0021": 27500,
    "HIVE-0022": 20820,
    "HIVE-0023": 3418,
    "HIVE-0024": 18799,
    "HIVE-0025-1": 6836,
    "HIVE-0025-2": 3418,
    "HIVE-0026-1": 20508,
    "HIVE-0026-2": 5127,
    "HIVE-0027": 14236,
    "HIVE-0028": 10338,
    "HIVE-0029-1": 10236,
    "HIVE-0029-2": 20472,
    "HIVE-0030-1": 10236,
    "HIVE-0030-2": 10236,
    "HIVE-0031": 10236,
    "HIVE-0032": 22524,
    "HIVE-0033": 20647,
    "HIVE-0034": 11262,
    "HIVE-0035": 11262,
    "HIVE-0036-1": 3753,
    "HIVE-0036-2": 5629,
    "HIVE-0037": 11258,
    "HIVE-0038": 3753,
    "HIVE-0039-1": 11258,
    "HIVE-0039-2": 11258,
    "HIVE-0040": 7505,
    "HIVE-0041-1": 3753,
    "HIVE-0041-2": 3753,
    "HIVE-0041-3": 3753,
    "HIVE-0042": 22515,
    "HIVE-0043": 20639,
    "HIVE-0044": 20639,
    "HIVE-0045": 11258,
    "HIVE-0046": 20639,
    "HIVE-0047-1": 11258,
    "HIVE-0047-2": 11258,
    "HIVE-0048-1": 9918,
    "HIVE-0048-2": 9918,
    "HIVE-0049": 9918,
    "HIVE-0050": 9918,
    "HIVE-0051": 4959,
    "HIVE-0052": 3306,
    "HIVE-0053": 18183,
    "HIVE-0054": 9918,
    "HIVE-0055": 5369,
    "HIVE-0056": 9918,
    "HIVE-0057": 9818,
    "HIVE-0058": 19638,
    "HIVE-0059": 21423,
    "HIVE-0060": 10712,
    "HIVE-0061-1": 10712,
    "HIVE-0061-2": 10712,
    "HIVE-0062": 21423,
    "HIVE-0063": 12497,
    "HIVE-0064": 19638,
    "HIVE-0065": 19638,
    "HIVE-0066": 21033,
    "HIVE-0067": 8764,
    "HIVE-0068": 8764,
    "HIVE-0069": 12412,
    "HIVE-0070-1": 5320,
    "HIVE-0070-2": 3547,
    "HIVE-0071": 3547,
    "HIVE-0072": 7093,
    "HIVE-0073": 19504,
    "HIVE-0074-1": 12412,
    "HIVE-0074-2": 12412,
    "HIVE-0075": 19504,
    "HIVE-0076": 12412,
    "HIVE-0077": 14185,
});

export const ERA1_TURKEY_TOKEN_RATE_IDR = 1773.05;
export const ERA2_BUNDLE_TOKEN_RATE_IDR = 5950;
export const ERA3_BRAZIL_TOKEN_RATE_IDR = 4410.67;
export const COSTUME_TOKEN_MINECOINS = 310;

export const CURRENT_BRAZIL_RATES = Object.freeze({
    brlRateIdr: 2545.33,
    tryRateIdr: 407.82,
    minecoinRateIdr: 36.82,
    tokenRateIdr: ERA3_BRAZIL_TOKEN_RATE_IDR,
    costumeTokenRateIdr: Math.round(COSTUME_TOKEN_MINECOINS * 36.82 * 100) / 100,
});

export const ERA2_START_MS = Date.parse("2026-11-13T00:00:00+07:00");
export const ERA3_START_MS = Date.parse("2026-12-12T00:00:00+07:00");

/**
 * Maps internal FX currency codes ("BRL", "TRY") to discreet dashboard codenames ("GMA", "ALP").
 * Backend API payloads continue using the original DB codes ("BRL" / "TRY") transparently.
 */
export function formatFxCode(rawCode) {
    const up = String(rawCode || "").trim().toUpperCase();
    if (up === "BRL") return "GMA";
    if (up === "TRY") return "ALP";
    return up;
}

/**
 * Masks any raw regional method or currency names in ledger/historic descriptions for dashboard display
 * (Turkey -> Alpha, Windows Bundle -> Beta Method, Brazil -> Gamma, TRY -> ALP, BRL / R$ -> GMA).
 */
export function maskSourcingText(text) {
    const raw = String(text ?? "");
    if (!raw) return "";
    return raw
        .replace(/Windows\s+Bundle/gi, "Beta Method")
        .replace(/Turkey\s+Method/gi, "Alpha Method")
        .replace(/Brazil\s+Method/gi, "Gamma Method")
        .replace(/\bBrazil\b/gi, "Gamma")
        .replace(/\bTurkey\b/gi, "Alpha")
        .replace(/\bR\$\s*/g, "GMA ")
        .replace(/\bBRL\b/g, "GMA")
        .replace(/\bTRY\b/g, "ALP");
}

export const ERA_DEFS = Object.freeze({
    ERA1: Object.freeze({
        id: "ERA1",
        shortLabel: "Alpha Method",
        label: "Alpha Method (Bank Rp → ALP → MC → Tok)",
        periodLabel: "May 26 – Nov 12, 2026",
        badgeCls: "badge-muted",
        archived: true,
        paymentNote: "Historic Record",
        unitTokenCostIdr: ERA1_TURKEY_TOKEN_RATE_IDR,
        costRule: "Bank (Rp) → ALP → MC → Tokens · 93 Excel exact + Rp 1.773/tok",
    }),
    ERA2: Object.freeze({
        id: "ERA2",
        shortLabel: "Beta Method",
        label: "Beta Method (Bank Card Rp Direct)",
        periodLabel: "Nov 13 – Dec 11, 2026",
        badgeCls: "badge-muted",
        archived: true,
        paymentNote: "Historic Record · QRIS",
        unitTokenCostIdr: ERA2_BUNDLE_TOKEN_RATE_IDR,
        costRule: "Bank Card (Rp) direct → 49K + 70K ÷ 20 max tok = Rp 5.950/tok",
    }),
    ERA3: Object.freeze({
        id: "ERA3",
        shortLabel: "Gamma Method",
        label: "Gamma Method (Bank Rp → GMA → MC → Tok)",
        periodLabel: "Dec 12, 2026 – Present",
        badgeCls: "badge-success",
        archived: false,
        paymentNote: "Current Active Method · QRIS Only",
        unitTokenCostIdr: ERA3_BRAZIL_TOKEN_RATE_IDR,
        costRule: "Bank (Rp) → GMA → MC → Tokens · 130 GMA = Rp 330.893 (Rp 4.411/tok)",
    }),
});

/**
 * Verified read-only summary from zwush store.xlsx `Inventory` tab (178 rows, May 26 – Jul 22, 2026).
 * Preserved strictly as Alpha historical archive reference.
 */
export const EXCEL_INVENTORY_ARCHIVE = Object.freeze({
    rowsCount: 178,
    startDate: "2026-05-26",
    endDate: "2026-07-22",
    cashInIdr: 4417147,
    cashOutIdr: 2588788,
    closingCashIdr: 1828359,
    priveIdr: 225202,
    opCostIdr: 105097,
    capitalInIdr: 25000,
    cashbackIdr: 1704,
});

export const DEFAULT_TOKEN_PRICING = Object.freeze({
    baseTokenPriceIdr: 20000, // 1 Hive Gift Token = 160 Minecoins = Rp 20.000 official value
    discountPercent: 35, // Default Zwush Store discount (35% => Rp 13.000 / token)
});

/**
 * Exact Dec 12, 2026 Gamma restock batch for explicit 1-click user logging into LedgerEntry.
 * Never auto-submitted; user must confirm in Ledger view.
 */
export const DEC12_BRAZIL_BATCH_ENTRIES = Object.freeze([
    Object.freeze({
        occurredAt: "2026-12-12T03:00:00.000Z",
        type: "FX_DEPOSIT",
        description: "DEPOSIT GMA (130 GMA @ Rp 2.545,33/GMA)",
        accountName: "zwushstore",
        paymentChannel: "BANK",
        fxCurrency: "BRL",
        fxIn: 130,
        cashOut: 330893,
    }),
    Object.freeze({
        occurredAt: "2026-12-12T03:05:00.000Z",
        type: "MINECOIN_BUY",
        description: "Buy 3,500 Minecoins (Gamma #1 · GMA 49.99)",
        accountName: "zwushstore",
        minecoinsIn: 3500,
        cashOut: 0,
        fxCurrency: "BRL",
        fxOut: 49.99,
    }),
    Object.freeze({
        occurredAt: "2026-12-12T03:10:00.000Z",
        type: "MINECOIN_BUY",
        description: "Buy 3,500 Minecoins (Gamma #2 · GMA 49.99)",
        accountName: "zwushstore",
        minecoinsIn: 3500,
        cashOut: 0,
        fxCurrency: "BRL",
        fxOut: 49.99,
    }),
    Object.freeze({
        occurredAt: "2026-12-12T03:15:00.000Z",
        type: "MINECOIN_BUY",
        description: "Buy 320 Minecoins (Gamma · GMA 5.90)",
        accountName: "zwushstore",
        minecoinsIn: 320,
        cashOut: 0,
        fxCurrency: "BRL",
        fxOut: 5.9,
    }),
    Object.freeze({
        occurredAt: "2026-12-12T03:20:00.000Z",
        type: "TOKEN_CONVERT",
        description: "50 gift tokens (5,990 MC · zwushstore)",
        accountName: "zwushstore",
        tokensIn: 50,
        minecoinsOut: 5990,
    }),
]);

const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

/**
 * Parses ISO strings, Date instances, or Unix epoch timestamps (ms or s) into epoch milliseconds.
 */
export function parseTimestampMs(raw) {
    if (raw === null || raw === undefined || raw === "") return Number.NaN;
    if (raw instanceof Date) return raw.getTime();
    if (typeof raw === "number") {
        if (!Number.isFinite(raw)) return Number.NaN;
        return raw < 1e11 ? raw * 1000 : raw;
    }
    const str = String(raw).trim();
    if (!str) return Number.NaN;
    if (/^\d+(?:\.\d+)?$/.test(str)) {
        const num = Number(str);
        return Number.isFinite(num) ? (num < 1e11 ? num * 1000 : num) : Number.NaN;
    }
    return Date.parse(str);
}

function toWibParts(ms) {
    const d = new Date(ms + WIB_OFFSET_MS);
    const year = d.getUTCFullYear();
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    const hour = String(d.getUTCHours()).padStart(2, "0");
    return {
        year,
        month,
        day,
        hour,
        ym: `${year}-${month}`,
        ymd: `${year}-${month}-${day}`,
    };
}

function roundPct(numerator, denominator) {
    if (!denominator || denominator <= 0) return 0;
    return Math.round((numerator / denominator) * 1000) / 10;
}

/**
 * Returns true when weightedRates is missing, zero, or still showing the stale Turkey/3120 fallback.
 */
export function isStaleTurkeyFallbackRate(rates) {
    if (!rates || typeof rates !== "object") return true;
    const tok = Number(rates.tokenRateIdr) || 0;
    const brl = Number(rates.brlRateIdr) || 0;
    if (tok <= 0) return true;
    const looksStaleTurkey = Math.abs(tok - ERA1_TURKEY_TOKEN_RATE_IDR) < 0.05;
    const looksStaleBrl = brl <= 0 || Math.abs(brl - 3120) < 0.05;
    return looksStaleTurkey && looksStaleBrl;
}

function isCostumeTokenConvertRow(entry) {
    if (!entry) return false;
    if (String(entry.description || "").toLowerCase().includes("costume")) return true;
    const tokIn = Number(entry.tokensIn) || 0;
    const mcOut = Number(entry.minecoinsOut) || 0;
    return tokIn > 0 && mcOut / tokIn >= 250;
}

/**
 * Resolves live Brazil/current weighted rates, falling back to verified Dec 12 Brazil rates when unseeded.
 */
export function resolveEffectiveRates(weightedRates) {
    if (!weightedRates || isStaleTurkeyFallbackRate(weightedRates)) {
        return {
            ...CURRENT_BRAZIL_RATES,
            tryRateIdr:
                weightedRates?.tryRateIdr !== undefined && weightedRates?.tryRateIdr !== null
                    ? Number(weightedRates.tryRateIdr)
                    : CURRENT_BRAZIL_RATES.tryRateIdr,
        };
    }
    const minecoinRateIdr = Number(weightedRates.minecoinRateIdr) || CURRENT_BRAZIL_RATES.minecoinRateIdr;
    return {
        brlRateIdr: Number(weightedRates.brlRateIdr) || CURRENT_BRAZIL_RATES.brlRateIdr,
        tryRateIdr:
            weightedRates.tryRateIdr !== undefined && weightedRates.tryRateIdr !== null
                ? Number(weightedRates.tryRateIdr)
                : CURRENT_BRAZIL_RATES.tryRateIdr,
        minecoinRateIdr,
        tokenRateIdr: Number(weightedRates.tokenRateIdr) || CURRENT_BRAZIL_RATES.tokenRateIdr,
        costumeTokenRateIdr:
            Number(weightedRates.costumeTokenRateIdr) ||
            Math.round(COSTUME_TOKEN_MINECOINS * minecoinRateIdr * 100) / 100,
    };
}

/**
 * Computes BRL, Minecoin, regular Gift Token, and Costume Gift Token (310 MC) IDR rates strictly from the LATEST restock batch in ledgerEntries
 * (instead of diluting current cost with older restocks). Falls back to server rates or Dec 12 Brazil rates.
 */
export function computeLatestRestockRates(ledgerEntries = [], fallbackRates = null) {
    const base = resolveEffectiveRates(fallbackRates);
    const list = Array.isArray(ledgerEntries) ? ledgerEntries : [];
    if (list.length === 0) {
        return { ...base, basis: "latest_default" };
    }

    const withTs = list
        .map((e) => ({ ...e, _ts: parseTimestampMs(e?.occurredAt) }))
        .filter((e) => Number.isFinite(e._ts))
        .sort((a, b) => b._ts - a._ts);

    // 1. Latest BRL FX_DEPOSIT
    const latestBrlDeposit = withTs.find(
        (e) =>
            e.type === "FX_DEPOSIT" &&
            String(e.fxCurrency || "").toUpperCase() === "BRL" &&
            Number(e.fxIn) > 0 &&
            (Number(e.cashOut) > 0 || Number(e.capitalCostIdr) > 0)
    );
    const brlRateIdr = latestBrlDeposit
        ? Math.round((((Number(latestBrlDeposit.cashOut) || Number(latestBrlDeposit.capitalCostIdr)) / Number(latestBrlDeposit.fxIn)) * 100)) / 100
        : base.brlRateIdr;

    // 2. Latest MINECOIN_BUY batch (group all MINECOIN_BUY within 24h of the latest one so multi-pack restocks like 2x3500 + 320 combine cleanly)
    const latestMcBuy = withTs.find((e) => e.type === "MINECOIN_BUY" && Number(e.minecoinsIn) > 0);
    let minecoinRateIdr = base.minecoinRateIdr;
    if (latestMcBuy) {
        const batchWindowMs = 24 * 60 * 60 * 1000;
        const batchBuys = withTs.filter(
            (e) =>
                e.type === "MINECOIN_BUY" &&
                Number(e.minecoinsIn) > 0 &&
                latestMcBuy._ts - e._ts <= batchWindowMs &&
                latestMcBuy._ts - e._ts >= 0
        );
        let batchCostIdr = 0;
        let batchMc = 0;
        for (const b of batchBuys) {
            const cur = String(b.fxCurrency || "").toUpperCase();
            const cost =
                cur === "BRL" && Number(b.fxOut) > 0
                    ? Number(b.fxOut) * brlRateIdr
                    : Number(b.cashOut) > 0
                    ? Number(b.cashOut)
                    : Number(b.capitalCostIdr) || 0;
            if (cost > 0) {
                batchCostIdr += cost;
                batchMc += Number(b.minecoinsIn);
            }
        }
        if (batchMc > 0 && batchCostIdr > 0) {
            minecoinRateIdr = Math.round((batchCostIdr / batchMc) * 100) / 100;
        }
    }

    // 3. Latest regular TOKEN_CONVERT entry using latest minecoinRateIdr (exclude 310-MC costume conversions)
    const latestTokConvert = withTs.find(
        (e) =>
            e.type === "TOKEN_CONVERT" &&
            Number(e.tokensIn) > 0 &&
            Number(e.minecoinsOut) > 0 &&
            !isCostumeTokenConvertRow(e)
    );
    const tokenRateIdr = latestTokConvert
        ? Math.round(((Number(latestTokConvert.minecoinsOut) * minecoinRateIdr) / Number(latestTokConvert.tokensIn)) * 100) / 100
        : Math.round(((5990 * minecoinRateIdr) / 50) * 100) / 100;

    // 4. Costume Gift Token rate (310 MC per token, or latest costume TOKEN_CONVERT)
    const latestCostumeConvert = withTs.find(
        (e) =>
            e.type === "TOKEN_CONVERT" &&
            Number(e.tokensIn) > 0 &&
            Number(e.minecoinsOut) > 0 &&
            isCostumeTokenConvertRow(e)
    );
    const costumeTokenRateIdr = latestCostumeConvert
        ? Math.round(((Number(latestCostumeConvert.minecoinsOut) * minecoinRateIdr) / Number(latestCostumeConvert.tokensIn)) * 100) / 100
        : Math.round(COSTUME_TOKEN_MINECOINS * minecoinRateIdr * 100) / 100;

    return {
        brlRateIdr,
        tryRateIdr: base.tryRateIdr,
        minecoinRateIdr,
        tokenRateIdr,
        costumeTokenRateIdr,
        basis: latestBrlDeposit || latestMcBuy || latestTokConvert || latestCostumeConvert ? "latest_restock" : "latest_default",
    };
}

/**
 * Classifies an order into Era 1 (Turkey), Era 2 (Windows Bundle), or Era 3 (Brazil BRL).
 */
export function classifyOrderEra(order) {
    if (!order) return ERA_DEFS.ERA3;
    const id = String(order.id || "").trim();
    if (order.platform === "manual_excel" || Object.prototype.hasOwnProperty.call(EXCEL_HIVE_COSTS, id)) {
        return ERA_DEFS.ERA1;
    }
    const ts = parseTimestampMs(order.createdAt);
    if (!Number.isFinite(ts)) return ERA_DEFS.ERA3;
    if (ts < ERA2_START_MS) return ERA_DEFS.ERA1;
    if (ts < ERA3_START_MS) return ERA_DEFS.ERA2;
    return ERA_DEFS.ERA3;
}

/**
 * Computes exact historical COGS, profit, and margin for a single order using the 3-era cost basis.
 */
export function computeOrderCost(order, liveBrazilTokenRateIdr = null) {
    const era = classifyOrderEra(order);
    const id = String(order?.id || "").trim();
    const tokens = Math.max(0, Number(order?.tokenCost) || 0);
    const revenueIdr = Math.max(0, Math.round(Number(order?.totalNominal) || 0));

    let cogsIdr = 0;
    let source = "era3_brazil";
    let sourceLabel = "Gamma Method";

    if (Object.prototype.hasOwnProperty.call(EXCEL_HIVE_COSTS, id)) {
        cogsIdr = EXCEL_HIVE_COSTS[id];
        source = "excel";
        sourceLabel = "Excel exact";
    } else if (era.id === "ERA1") {
        cogsIdr = Math.round(tokens * ERA1_TURKEY_TOKEN_RATE_IDR);
        source = "era1_turkey";
        sourceLabel = "Alpha ALP rate";
    } else if (era.id === "ERA2") {
        cogsIdr = Math.round(tokens * ERA2_BUNDLE_TOKEN_RATE_IDR);
        source = "era2_bundle";
        sourceLabel = "Rp 5.950/tok";
    } else {
        const liveRate = Number(liveBrazilTokenRateIdr);
        const hasLiveBrazil =
            Number.isFinite(liveRate) && liveRate > 0 && Math.abs(liveRate - ERA1_TURKEY_TOKEN_RATE_IDR) >= 0.05;
        const unitRate = hasLiveBrazil ? liveRate : ERA3_BRAZIL_TOKEN_RATE_IDR;
        cogsIdr = Math.round(tokens * unitRate);
        source = hasLiveBrazil ? "live_ledger" : "era3_brazil";
        sourceLabel = hasLiveBrazil ? "Live ledger" : "Rp 4.411/tok";
    }

    const profitIdr = revenueIdr - cogsIdr;
    const marginPercent = roundPct(profitIdr, revenueIdr);

    return {
        era,
        tokens,
        revenueIdr,
        cogsIdr,
        profitIdr,
        marginPercent,
        source,
        sourceLabel,
    };
}

/**
 * Aggregates fulfilled (SUCCESS) orders into per-era and all-time COGS, profit, and margin breakdowns.
 */
export function buildEraBreakdown(orders = [], liveBrazilTokenRateIdr = null) {
    const acc = {
        ERA1: { ...ERA_DEFS.ERA1, salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0 },
        ERA2: { ...ERA_DEFS.ERA2, salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0 },
        ERA3: { ...ERA_DEFS.ERA3, salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0, marginPercent: 0 },
    };

    for (const order of Array.isArray(orders) ? orders : []) {
        if (order?.status !== "SUCCESS") continue;
        const cost = computeOrderCost(order, liveBrazilTokenRateIdr);
        const bucket = acc[cost.era.id];
        if (!bucket) continue;
        bucket.salesCount += 1;
        bucket.tokensSold += cost.tokens;
        bucket.grossRevenue += cost.revenueIdr;
        bucket.capitalCost += cost.cogsIdr;
        bucket.grossProfit += cost.profitIdr;
    }

    const eras = [acc.ERA1, acc.ERA2, acc.ERA3].map((b) => ({
        ...b,
        marginPercent: roundPct(b.grossProfit, b.grossRevenue),
    }));

    const sumBuckets = (list) => {
        const totals = list.reduce(
            (sum, b) => ({
                salesCount: sum.salesCount + b.salesCount,
                tokensSold: sum.tokensSold + b.tokensSold,
                grossRevenue: sum.grossRevenue + b.grossRevenue,
                capitalCost: sum.capitalCost + b.capitalCost,
                grossProfit: sum.grossProfit + b.grossProfit,
            }),
            { salesCount: 0, tokensSold: 0, grossRevenue: 0, capitalCost: 0, grossProfit: 0 }
        );
        return {
            ...totals,
            marginPercent: roundPct(totals.grossProfit, totals.grossRevenue),
        };
    };

    const activeTotal = sumBuckets([eras[2]]);
    const archiveTotal = sumBuckets([eras[0], eras[1]]);
    const allTime = sumBuckets(eras);

    return {
        eras,
        activeTotal,
        archiveTotal,
        allTime,
    };
}

function filterOrdersByRange(successOrders, range, nowMs) {
    const nowWib = toWibParts(nowMs);
    if (range === "all") return successOrders;
    if (range === "year") {
        return successOrders.filter((o) => {
            const ts = parseTimestampMs(o.createdAt);
            return Number.isFinite(ts) && toWibParts(ts).year === nowWib.year;
        });
    }
    if (range === "month") {
        return successOrders.filter((o) => {
            const ts = parseTimestampMs(o.createdAt);
            return Number.isFinite(ts) && toWibParts(ts).ym === nowWib.ym;
        });
    }
    if (range === "week") {
        const weekStartMs = Date.parse(`${nowWib.ymd}T00:00:00+07:00`) - 6 * 24 * 60 * 60 * 1000;
        return successOrders.filter((o) => {
            const ts = parseTimestampMs(o.createdAt);
            return Number.isFinite(ts) && ts >= weekStartMs;
        });
    }
    if (range === "day") {
        return successOrders.filter((o) => {
            const ts = parseTimestampMs(o.createdAt);
            return Number.isFinite(ts) && toWibParts(ts).ymd === nowWib.ymd;
        });
    }
    return successOrders;
}

function buildRangeLabel(range, nowMs, brazilEraOnly = false) {
    const p = toWibParts(nowMs);
    const scope = brazilEraOnly ? "Gamma Method Only (Dec 12+)" : "All Time (All Methods)";
    if (range === "day") return `Today (${p.ymd})`;
    if (range === "week") return "Last 7 Days";
    if (range === "month") return `Month (${p.ym})`;
    if (range === "year") return `Year (${p.year}) · ${scope}`;
    return scope;
}

/**
 * Aggregates global combined inventory across all active GiftAccounts (GMA, Minecoins, Gift Tokens, Costume Tokens, and total IDR value).
 */
export function computeGlobalInventory(summary, accounts = [], ledgerEntries = []) {
    const wallets = Array.isArray(summary?.accountWallets) ? summary.accountWallets : [];
    const activeAccounts =
        wallets.length > 0
            ? wallets.filter((w) => w.status !== "RETIRED" && w.status !== "BANNED")
            : (Array.isArray(accounts) ? accounts : []).filter((a) => a.status !== "RETIRED" && a.status !== "BANNED");

    const rates =
        Array.isArray(ledgerEntries) && ledgerEntries.length > 0
            ? computeLatestRestockRates(ledgerEntries, summary?.weightedRates)
            : resolveEffectiveRates(summary?.weightedRates);

    const av = summary?.assetValuation;
    const totalBrl =
        av && Number.isFinite(Number(av.brlCount))
            ? Math.round(Number(av.brlCount) * 100) / 100
            : Math.round(activeAccounts.reduce((s, w) => s + (Number(w.brl) || 0), 0) * 100) / 100;
    const totalMinecoins =
        av && Number.isFinite(Number(av.minecoinsCount))
            ? Math.round(Number(av.minecoinsCount))
            : Math.round(activeAccounts.reduce((s, w) => s + (Number(w.minecoins) || 0), 0));
    const totalTokens =
        av && Number.isFinite(Number(av.tokensCount))
            ? Math.round(Number(av.tokensCount))
            : Math.round(activeAccounts.reduce((s, w) => s + (Number(w.tokens ?? w.tokenBalance) || 0), 0));
    const totalCostumeTokens =
        av && Number.isFinite(Number(av.costumeTokensCount))
            ? Math.round(Number(av.costumeTokensCount))
            : Math.round(activeAccounts.reduce((s, w) => s + (Number(w.costumeTokens) || 0), 0));

    const brlIdr = Math.round(totalBrl * rates.brlRateIdr);
    const minecoinsIdr = Math.round(totalMinecoins * rates.minecoinRateIdr);
    const tokensIdr = Math.round(totalTokens * rates.tokenRateIdr);
    const costumeTokensIdr = Math.round(totalCostumeTokens * rates.costumeTokenRateIdr);
    const totalAllTokens = totalTokens + totalCostumeTokens;
    const totalAllTokensIdr = tokensIdr + costumeTokensIdr;

    return {
        activeAccountsCount: activeAccounts.length,
        totalBrl,
        brlIdr,
        totalMinecoins,
        minecoinsIdr,
        totalTokens,
        tokensIdr,
        totalCostumeTokens,
        costumeTokensIdr,
        totalAllTokens,
        totalAllTokensIdr,
        totalValueIdr: brlIdr + minecoinsIdr + tokensIdr + costumeTokensIdr,
        rates,
    };
}

/**
 * Builds historic Beta Method (Nov 13 – Dec 11) ledger entries derived from fulfilled orders
 * (Bank Card Rp direct: 49K/1,020 MC + 70K/1,720 MC = Rp 119.000 per 20-token account = Rp 5.950/tok).
 */
export function buildWindowsBundleLedgerRows(orders = []) {
    const winOrders = (Array.isArray(orders) ? orders : [])
        .filter((o) => o?.status === "SUCCESS" && classifyOrderEra(o).id === "ERA2")
        .sort((a, b) => (parseTimestampMs(b.createdAt) || 0) - (parseTimestampMs(a.createdAt) || 0));

    const totalTokens = winOrders.reduce((s, o) => s + Math.max(0, Number(o.tokenCost) || 0), 0);
    const estAccounts = Math.ceil(totalTokens / 20);
    const rows = winOrders.map((o) => {
        const tok = Math.max(0, Number(o.tokenCost) || 0);
        const cogs = Math.round(tok * ERA2_BUNDLE_TOKEN_RATE_IDR);
        return {
            id: `win-${o.id}`,
            occurredAt: o.createdAt,
            type: "HIVE_SALE",
            description: `${o.itemName || "Hive Gift"} (${tok} tok · COGS Rp ${cogs.toLocaleString("id-ID")})`,
            orderId: o.id,
            recipient: o.gamertag || null,
            accountName: o.fulfilledAccountGamertag || "Beta Acct",
            paymentChannel: "QRIS",
            cashIn: Math.max(0, Math.round(Number(o.totalNominal) || 0)),
            cashOut: cogs,
            fxCurrency: null,
            fxIn: 0,
            fxOut: 0,
            minecoinsIn: 0,
            minecoinsOut: 0,
            tokensIn: 0,
            tokensOut: tok,
        };
    });

    if (estAccounts > 0) {
        rows.push({
            id: "win-summary-bundles",
            occurredAt: "2026-11-13T03:00:00.000Z",
            type: "MINECOIN_BUY",
            description: `Beta Method Restocks (~${estAccounts} accounts × Rp 119.000: 49K/1,020 MC + 70K/1,720 MC -> max 20 tok/acct)`,
            orderId: null,
            recipient: null,
            accountName: `${estAccounts} Beta Accounts`,
            paymentChannel: "BANK",
            cashIn: 0,
            cashOut: estAccounts * 119000,
            fxCurrency: null,
            fxIn: 0,
            fxOut: 0,
            minecoinsIn: estAccounts * 2740,
            minecoinsOut: estAccounts * 2635,
            tokensIn: estAccounts * 20,
            tokensOut: 0,
        });
    }

    return rows;
}

/**
 * Reconciles /api/admin/finance/summary with the 3-era historical cost basis across fulfilled orders.
 *
 * Defaults to All Time (`brazilEraOnly: false`) so all-time sales show the full Rp 12.5M+ figure,
 * with `brazilEraOnly: true` to focus strictly on the current Brazil Era (Dec 12+).
 * Uses latest-restock rates when `ledgerEntries` are provided.
 * When `orders` has zero fulfilled (SUCCESS) orders, returns `summary` untouched.
 */
export function reconcileFinanceSummaryWithOrders(summary, orders = [], range = "all", optionsOrNowMs = {}) {
    const opts =
        typeof optionsOrNowMs === "number"
            ? { nowMs: optionsOrNowMs, brazilEraOnly: false, ledgerEntries: [] }
            : {
                  nowMs: optionsOrNowMs?.nowMs ?? Date.now(),
                  brazilEraOnly: Boolean(optionsOrNowMs?.brazilEraOnly),
                  ledgerEntries: Array.isArray(optionsOrNowMs?.ledgerEntries) ? optionsOrNowMs.ledgerEntries : [],
              };
    const { nowMs, brazilEraOnly, ledgerEntries } = opts;

    const allSuccessOrders = (Array.isArray(orders) ? orders : []).filter((o) => o?.status === "SUCCESS");
    if (allSuccessOrders.length === 0) {
        return summary;
    }

    const base = summary && typeof summary === "object" ? summary : {};
    const liveRates =
        ledgerEntries.length > 0
            ? computeLatestRestockRates(ledgerEntries, base.weightedRates)
            : resolveEffectiveRates(base.weightedRates);
    const liveBrazilRate =
        ledgerEntries.length > 0 || !isStaleTurkeyFallbackRate(base.weightedRates) ? liveRates.tokenRateIdr : null;

    const eraBreakdown = buildEraBreakdown(allSuccessOrders, liveBrazilRate);

    // Safety guard: if `orders` is still a partial subset (e.g. only 50 recent rows while server summary already has full 256+ seeded orders),
    // preserve the complete server All-Time performance/matrix/categories while still updating latest-restock rates & Brazil-only filter!
    const serverHiveCat = Array.isArray(base.categories) ? base.categories.find((c) => c.code === "HIVE") : null;
    const serverHiveCount = Number(serverHiveCat?.salesCount) || 0;
    const isPartialOrderSubset =
        !brazilEraOnly &&
        serverHiveCount > allSuccessOrders.length &&
        Number(base.performance?.capitalCost) > 0;
    if (isPartialOrderSubset) {
        return {
            ...base,
            weightedRates: liveRates,
            eraBreakdown,
            brazilEraOnly,
            eraReconciled: true,
        };
    }

    const scopedSuccessOrders = brazilEraOnly
        ? allSuccessOrders.filter((o) => classifyOrderEra(o).id === "ERA3")
        : allSuccessOrders;
    const rangeOrders = filterOrdersByRange(scopedSuccessOrders, range, nowMs);

    // Aggregate HIVE orders in the active range
    let hiveRevenue = 0;
    let hiveCogs = 0;
    let hiveSales = 0;
    const rangeBuckets = new Map();

    for (const o of rangeOrders) {
        const c = computeOrderCost(o, liveBrazilRate);
        hiveRevenue += c.revenueIdr;
        hiveCogs += c.cogsIdr;
        hiveSales += 1;

        const ts = parseTimestampMs(o.createdAt);
        if (!Number.isFinite(ts)) continue;
        const wp = toWibParts(ts);
        const key = range === "day" ? `${wp.hour}:00` : range === "week" || range === "month" ? wp.ymd.slice(5) : wp.ym;
        const prev = rangeBuckets.get(key) || { label: key, revenue: 0, netProfit: 0, sales: 0 };
        prev.revenue += c.revenueIdr;
        prev.netProfit += c.profitIdr;
        prev.sales += 1;
        rangeBuckets.set(key, prev);
    }

    // Preserve any COIN sales and OP cost reported by the server
    const serverCats = Array.isArray(base.categories) ? base.categories : [];
    const coinCat = serverCats.find((c) => c.code === "COIN") || {
        code: "COIN",
        label: "Minecoin",
        salesCount: 0,
        grossRevenue: 0,
        capitalCost: 0,
        grossProfit: 0,
        marginPercent: 0,
        revenueSharePercent: 0,
    };

    const coinRev = Number(coinCat.grossRevenue) || 0;
    const coinCost = Number(coinCat.capitalCost) || 0;
    const coinSales = Number(coinCat.salesCount) || 0;

    const opCost = Number(base.performance?.opCost ?? base.opExpenses?.totalIdr) || 0;

    // Range performance (COIN only added when range === "all")
    const includeCoinInRange = range === "all";
    const totalRevenue = hiveRevenue + (includeCoinInRange ? coinRev : 0);
    const totalCogs = hiveCogs + (includeCoinInRange ? coinCost : 0);
    const totalSales = hiveSales + (includeCoinInRange ? coinSales : 0);
    const grossProfit = totalRevenue - totalCogs;
    const netProfit = grossProfit - opCost;
    const aov = totalSales > 0 ? Math.round(totalRevenue / totalSales) : 0;

    // Monthly matrix across scoped fulfilled HIVE orders (preserving per-month OP cost from server if any)
    const serverMonthlyOp = new Map();
    for (const row of Array.isArray(base.monthlyMatrix) ? base.monthlyMatrix : []) {
        if (row?.month) {
            serverMonthlyOp.set(row.month, Number(row.opCost) || 0);
        }
    }

    const monthlyMap = new Map();
    for (const o of scopedSuccessOrders) {
        const ts = parseTimestampMs(o.createdAt);
        if (!Number.isFinite(ts)) continue;
        const ym = toWibParts(ts).ym;
        const c = computeOrderCost(o, liveBrazilRate);
        const cur = monthlyMap.get(ym) || {
            month: ym,
            grossRevenue: 0,
            capitalCost: 0,
            opCost: serverMonthlyOp.get(ym) || 0,
            grossProfit: 0,
            netProfit: 0,
            sales: 0,
            marginPercent: 0,
        };
        cur.grossRevenue += c.revenueIdr;
        cur.capitalCost += c.cogsIdr;
        cur.grossProfit += c.profitIdr;
        cur.sales += 1;
        monthlyMap.set(ym, cur);
    }

    const monthlyMatrix = Array.from(monthlyMap.values())
        .sort((a, b) => b.month.localeCompare(a.month))
        .map((m) => {
            const net = m.grossProfit - m.opCost;
            return {
                ...m,
                netProfit: net,
                marginPercent: roundPct(net, m.grossRevenue),
            };
        });

    const chartBuckets = Array.from(rangeBuckets.values()).sort((a, b) => a.label.localeCompare(b.label));

    // Scoped HIVE vs COIN categories (All Time by default, or Brazil Era only when toggled)
    const scopedTotals = brazilEraOnly ? eraBreakdown.activeTotal : eraBreakdown.allTime;
    const scopedHiveRev = scopedTotals.grossRevenue;
    const scopedHiveCost = scopedTotals.capitalCost;
    const scopedHiveProfit = scopedTotals.grossProfit;
    const combinedRev = scopedHiveRev + coinRev;
    const combinedCost = scopedHiveCost + coinCost;
    const combinedSales = scopedTotals.salesCount + coinSales;
    const combinedGross = combinedRev - combinedCost;
    const allTimeOpCost = Number(base.opExpenses?.totalIdr ?? opCost) || 0;
    const combinedNet = combinedGross - allTimeOpCost;

    const categories = [
        {
            code: "HIVE",
            label: "Hive Gifting",
            salesCount: scopedTotals.salesCount,
            grossRevenue: scopedHiveRev,
            capitalCost: scopedHiveCost,
            grossProfit: scopedHiveProfit,
            marginPercent: roundPct(scopedHiveProfit, scopedHiveRev),
            revenueSharePercent: roundPct(scopedHiveRev, combinedRev),
        },
        {
            ...coinCat,
            revenueSharePercent: roundPct(coinRev, combinedRev),
        },
    ];

    // Recompute token & costume token asset valuation if server had 0 valuation while holding active tokens
    const baseAv = base.assetValuation || {
        minecoinsCount: 0,
        minecoinsIdr: 0,
        tokensCount: 0,
        tokensIdr: 0,
        costumeTokensCount: 0,
        costumeTokensIdr: 0,
        brlCount: 0,
        brlIdr: 0,
        totalIdr: 0,
    };
    const walletCostumeSum = (Array.isArray(base.accountWallets) ? base.accountWallets : [])
        .filter((w) => w.status !== "RETIRED" && w.status !== "BANNED")
        .reduce((s, w) => s + (Number(w.costumeTokens) || 0), 0);
    const costumeTokensCount = Number.isFinite(Number(baseAv.costumeTokensCount))
        ? Math.max(0, Math.round(Number(baseAv.costumeTokensCount)))
        : Math.max(0, Math.round(walletCostumeSum));
    const tokensIdr =
        baseAv.tokensIdr > 0 && !isStaleTurkeyFallbackRate(base.weightedRates)
            ? baseAv.tokensIdr
            : Math.round((Number(baseAv.tokensCount) || 0) * liveRates.tokenRateIdr);
    const costumeTokensIdr =
        baseAv.costumeTokensIdr > 0 && !isStaleTurkeyFallbackRate(base.weightedRates)
            ? baseAv.costumeTokensIdr
            : Math.round(costumeTokensCount * liveRates.costumeTokenRateIdr);
    const minecoinsIdr =
        baseAv.minecoinsIdr > 0 && !isStaleTurkeyFallbackRate(base.weightedRates)
            ? baseAv.minecoinsIdr
            : Math.round((Number(baseAv.minecoinsCount) || 0) * liveRates.minecoinRateIdr);
    const brlIdr =
        baseAv.brlIdr > 0 && !isStaleTurkeyFallbackRate(base.weightedRates)
            ? baseAv.brlIdr
            : Math.round((Number(baseAv.brlCount) || 0) * liveRates.brlRateIdr);
    const assetValuation = {
        ...baseAv,
        tokensIdr,
        costumeTokensCount,
        costumeTokensIdr,
        minecoinsIdr,
        brlIdr,
        totalIdr: tokensIdr + costumeTokensIdr + minecoinsIdr + brlIdr,
    };

    const bankBalance = Number(base.bankBalance) || 0;
    const netWorth = bankBalance + assetValuation.totalIdr;

    return {
        ...base,
        weightedRates: liveRates,
        assetValuation,
        netWorth,
        performance: {
            range,
            label: buildRangeLabel(range, nowMs, brazilEraOnly),
            grossRevenue: totalRevenue,
            capitalCost: totalCogs,
            opCost,
            grossProfit,
            netProfit,
            marginPercent: roundPct(netProfit, totalRevenue),
            salesCount: totalSales,
            aov,
        },
        chartBuckets: chartBuckets.length > 0 ? chartBuckets : base.chartBuckets || [],
        monthlyMatrix,
        categories,
        ratios: {
            ...(base.ratios || { roi: 0, capitalMultiplier: 0, cashLiquidityRatio: 0 }),
            aov: combinedSales > 0 ? Math.round(combinedRev / combinedSales) : 0,
            grossMargin: roundPct(combinedGross, combinedRev),
            netMargin: roundPct(combinedNet, combinedRev),
            cashLiquidityRatio: netWorth > 0 ? roundPct(bankBalance, netWorth) : base.ratios?.cashLiquidityRatio || 0,
        },
        eraBreakdown,
        brazilEraOnly,
        eraReconciled: true,
    };
}
