import { describe, it, expect } from "bun:test";

const SAMPLE_SUMMARY = {
    bankBalance: 1828359,
    channels: { QRIS: 1184359, DANA: 428000, GOPAY: 216000, BANK: 0 },
    capitalInjected: 500000,
    totalWithdrawn: 225202,
    cashbackInterest: 1704,
    weightedRates: {
        brlRateIdr: 3120,
        tryRateIdr: 407.82,
        minecoinRateIdr: 14.8,
        tokenRateIdr: 1773.05,
    },
    accountWallets: [
        {
            id: "acc-dyn-1",
            gamertag: "VaultBotDyn77",
            status: "ACTIVE",
            brl: 45.5,
            tryHist: 120,
            minecoins: 2450,
            tokens: 55,
            costumeTokens: 3,
        },
    ],
    assetValuation: {
        minecoinsCount: 2450,
        minecoinsIdr: 36260,
        tokensCount: 55,
        tokensIdr: 97518,
        brlCount: 45.5,
        brlIdr: 141960,
        totalIdr: 275738,
    },
    netWorth: 2104097,
    ratios: {
        roi: 420.5,
        capitalMultiplier: 4.66,
        cashLiquidityRatio: 86.89,
        aov: 48500,
        grossMargin: 66.4,
        netMargin: 63.8,
    },
    performance: {
        range: "all",
        label: "All Time",
        grossRevenue: 4733410,
        capitalCost: 1591837,
        opCost: 121747,
        grossProfit: 3141573,
        netProfit: 3019826,
        marginPercent: 63.8,
        salesCount: 102,
        aov: 46406,
    },
    chartBuckets: [
        { label: "2026-11", revenue: 1850847, netProfit: 1271552, sales: 37 },
        { label: "2026-12", revenue: 459000, netProfit: 319064, sales: 11 },
    ],
    monthlyMatrix: [
        {
            month: "2026-12",
            grossRevenue: 459000,
            capitalCost: 139936,
            opCost: 0,
            grossProfit: 319064,
            netProfit: 319064,
            sales: 11,
            marginPercent: 69.51,
        },
    ],
    categories: [
        {
            code: "HIVE",
            label: "Hive Gifting",
            salesCount: 93,
            grossRevenue: 3882310,
            capitalCost: 1310435,
            grossProfit: 2571875,
            marginPercent: 66.25,
            revenueSharePercent: 82.02,
        },
        {
            code: "COIN",
            label: "Minecoin",
            salesCount: 9,
            grossRevenue: 851100,
            capitalCost: 281402,
            grossProfit: 569698,
            marginPercent: 66.94,
            revenueSharePercent: 17.98,
        },
    ],
    opExpenses: {
        totalIdr: 121747,
        opCostIdr: 105097,
        giveawayIdr: 16650,
        giveawayTokensBurned: 9,
        tokenWriteOffCount: 1,
        tokenWriteOffTokens: 4,
        tokenWriteOffIdr: 7092,
        items: [
            {
                id: "exp-1",
                occurredAt: "2026-12-10T10:00:00.000Z",
                type: "OP_COST",
                description: "Proxy Renewal",
                accountName: "VaultBotDyn77",
                paymentChannel: "BANK",
                cashOut: 105097,
                tokensOut: 0,
                capitalCostIdr: 0,
                costIdr: 105097,
                recipient: null,
            },
        ],
    },
};

function makeState(overrides = {}) {
    return {
        orders: [
            {
                id: "ORD-ACT1",
                status: "FAILED",
                gamertag: "Player1",
                itemName: "Hive+ Rank",
                totalNominal: 79000,
                createdAt: "2026-12-14T08:00:00.000Z",
            },
        ],
        accounts: [
            {
                id: "acc-dyn-1",
                gamertag: "VaultBotDyn77",
                status: "ACTIVE",
                tokenBalance: 55,
                costumeTokens: 3,
                lastSyncedAt: "2026-12-14T09:00:00.000Z",
            },
            {
                id: "acc-ban-1",
                gamertag: "BannedBotOld",
                status: "BANNED",
                tokenBalance: 0,
                costumeTokens: 0,
                lastSyncedAt: "2026-12-01T09:00:00.000Z",
            },
        ],
        maintenance: { active: false, reason: null },
        financeRange: "all",
        financeSummary: SAMPLE_SUMMARY,
        financeLoading: false,
        activeChartIdx: 1,
        calcTokenQty: 5,
        priveMonth: "2026-12",
        txCategoryFilter: "ALL",
        txMethodFilter: "ALL",
        txSearch: "",
        txPage: 1,
        txItems: [
            {
                id: "COIN-ABCDEF12",
                orderId: "COIN-ABCDEF12",
                category: "COIN",
                occurredAt: "2026-12-13T14:00:00.000Z",
                buyer: "uuchi2246",
                recipient: "uuchi2246",
                itemName: "1020 Minecoins",
                accountName: "VaultBotDyn77",
                paymentChannel: "QRIS",
                grossRevenue: 80100,
                capitalCostIdr: 49000,
                profitIdr: 31100,
                tokenCost: 0,
                minecoinsOut: 1020,
                ledgerEntryId: "led-coin-1",
            },
        ],
        txPagination: { page: 1, limit: 25, total: 1, totalPages: 1 },
        ledgerEntries: [
            {
                id: "led-hive-1",
                occurredAt: "2026-12-13T12:00:00.000Z",
                type: "HIVE_SALE",
                description: "Hive+ Rank -> Steve (ORD-123)",
                orderId: "ORD-123",
                accountName: "VaultBotDyn77",
                paymentChannel: "QRIS",
                cashIn: 79124,
                cashOut: 0,
                fxCurrency: null,
                fxIn: 0,
                fxOut: 0,
                minecoinsIn: 0,
                minecoinsOut: 0,
                tokensIn: 0,
                tokensOut: 11,
            },
            {
                id: "led-manual-1",
                occurredAt: "2026-12-12T10:00:00.000Z",
                type: "TOKEN_WRITE_OFF",
                description: "Banned account write-off",
                orderId: null,
                accountName: "BannedBotOld",
                paymentChannel: null,
                cashIn: 0,
                cashOut: 0,
                fxCurrency: null,
                fxIn: 0,
                fxOut: 0,
                minecoinsIn: 0,
                minecoinsOut: 0,
                tokensIn: 0,
                tokensOut: 4,
            },
        ],
        ledgerPagination: { page: 1, limit: 25, total: 2, totalPages: 1 },
        ledgerRates: SAMPLE_SUMMARY.weightedRates,
        ledgerAccountFilter: "ALL",
        ledgerTypeFilter: "ALL",
        ledgerShowTryHistory: false,
        ledgerSearch: "",
        ledgerPage: 1,
        ...overrides,
    };
}

describe("Home Business Overview view (src/app/views/home.js)", () => {
    it("renders executive KPIs, operational alerts, performance switcher + SVG chart, top products, recent orders, and top repeat buyers with zero duplicated bank cards", async () => {
        const { renderHomeView } = await import("../src/app/views/home.js");
        const html = renderHomeView({
            state: makeState({
                presence: { totalOnline: 4, byStage: { checkout: 1, qris: 1 } },
                visitorStats: { todayWibUnique: 42, returnRatePercent: 52, windows: { all: 1200, "24h": 42 } },
            }),
        });

        expect(html).toContain("Business Overview");
        expect(html).toContain("Gross Revenue");
        expect(html).toContain("Net Profit");
        expect(html).toContain("Completed Sales");
        expect(html).toContain("4.733.410");
        expect(html).toContain("Top Selling Products");
        expect(html).toContain('id="btn-home-all-products"');
        expect(html).toContain('data-home-product="Hive+ Rank"');
        expect(html).toContain("Recent Orders");
        expect(html).toContain("Top Repeat Buyers");
        expect(html).toContain('id="btn-home-all-buyers"');
        expect(html).toContain("kpi-card");
        expect(html).toContain("ORD-ACT1");

        // Shared 10-per-page pagination helpers
        const { paginateItems, renderPaginationBar } = await import("../src/app/components.js");
        const paged = paginateItems(Array.from({ length: 34 }, (_, i) => i + 1), 2, 10);
        expect(paged.items).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
        expect(paged.totalPages).toBe(4);
        const barHtml = renderPaginationBar({
            page: paged.page,
            totalPages: paged.totalPages,
            total: paged.total,
            pageSize: 10,
            action: "test-page",
            label: "items",
        });
        expect(barHtml).toContain("Showing 11&ndash;20 of 34 items");
        expect(barHtml).toContain('data-page-action="test-page"');
        expect(renderPaginationBar({ page: 1, totalPages: 1, total: 5, hideIfSingle: true })).toBe("");

        // Sales Performance switcher & SVG chart
        expect(html).toContain('data-set-range="day"');
        expect(html).toContain('data-set-range="week"');
        expect(html).toContain('data-set-range="month"');
        expect(html).toContain('data-set-range="year"');
        expect(html).toContain('data-set-range="all"');
        expect(html).toContain("<svg");
        expect(html).toContain('data-chart-idx="0"');

        // Zero duplicated bank/calculator cards on Home (those live exclusively in Finance)
        expect(html).not.toContain("m-Banking (Primary)");
        expect(html).not.toContain("Price Calculator");

        // Strictly zero native controls
        expect(html).not.toMatch(/<select\b/i);
        expect(html).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);
    });
});

describe("Finance & Treasury view (src/app/views/finance.js)", () => {
    it("loads summary and transactions with exact query params and renders Treasury bank cards + all 4 sub-tabs (P&L/Matrix, Wallets, Ledger, Calculators)", async () => {
        const { loadFinanceSummary, loadFinanceTransactions, renderFinanceView } = await import(
            "../src/app/views/finance.js"
        );

        const requestedUrls: string[] = [];
        const fakeFetcher = async (url: string) => {
            requestedUrls.push(url);
            if (url.includes("/api/admin/finance/summary")) {
                return new Response(JSON.stringify({ success: true, summary: SAMPLE_SUMMARY }), {
                    status: 200,
                    headers: { "Content-Type": "application/json" },
                });
            }
            return new Response(
                JSON.stringify({
                    success: true,
                    items: makeState().txItems,
                    pagination: { page: 1, limit: 25, total: 1, totalPages: 1 },
                }),
                { status: 200, headers: { "Content-Type": "application/json" } }
            );
        };

        const ctx = {
            state: makeState({
                financeRange: "month",
                txCategoryFilter: "COIN",
                txMethodFilter: "DANA",
                txSearch: "uuchi",
                txPage: 2,
            }),
        };

        await loadFinanceSummary(ctx, { fetcher: fakeFetcher as typeof fetch });
        await loadFinanceTransactions(ctx, { fetcher: fakeFetcher as typeof fetch });

        expect(requestedUrls[0]).toBe("/api/admin/finance/summary?range=month");
        expect(requestedUrls[1]).toContain("/api/admin/finance/transactions?");
        expect(requestedUrls[1]).toContain("range=month");
        expect(requestedUrls[1]).toContain("category=COIN");
        expect(requestedUrls[1]).toContain("method=DANA");
        expect(requestedUrls[1]).toContain("search=uuchi");
        expect(requestedUrls[1]).toContain("page=2");

        // Sub-tab 1: P&L, Ratios, Matrix, OP & Tx Log + Treasury Bank Cards
        const pnlHtml = renderFinanceView({ state: makeState({ financeSubTab: "pnl" }) });
        expect(pnlHtml).toContain("Finance &amp; Treasury");
        expect(pnlHtml).toContain("Bank / Cash Balance");
        expect(pnlHtml).toContain("Business Net Worth");
        expect(pnlHtml).toContain("m-Banking (Primary)");
        expect(pnlHtml).toContain("GoPay Merchant");
        expect(pnlHtml).toContain("Inventory Valuation");
        expect(pnlHtml).toContain("1.828.359");
        expect(pnlHtml).toContain("2.104.097");
        expect(pnlHtml).toContain("275.738");
        expect(pnlHtml).toContain("1.704");
        expect(pnlHtml).toContain("Reconcile Bank");
        expect(pnlHtml).toContain("Investment &amp; Efficiency Ratios");
        expect(pnlHtml).toContain("420.5%");
        expect(pnlHtml).toContain("4.66x");
        expect(pnlHtml).toContain("Hive Gifting");
        expect(pnlHtml).toContain("Minecoin");
        expect(pnlHtml).toContain("Monthly Performance Matrix");
        expect(pnlHtml).toContain("2026-12");
        expect(pnlHtml).toContain("Proxy Renewal");
        expect(pnlHtml).toContain("9 tok");
        expect(pnlHtml).toContain("COIN-ABCDEF12");
        expect(pnlHtml).toContain('data-zw-select="tx-method"');
        expect(pnlHtml).toContain('data-pill-action="tx-category"');
        expect(pnlHtml).not.toMatch(/referral/i);
        expect(pnlHtml).not.toContain('data-pill-val="NAME"');
        expect(pnlHtml).not.toContain("Xbox Name");
        expect(pnlHtml).not.toMatch(/<select\b/i);
        expect(pnlHtml).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);

        // Sub-tab 2: Wallets & Stock
        const walletsHtml = renderFinanceView({ state: makeState({ financeSubTab: "wallets" }) });
        expect(walletsHtml).toContain("Global Inventory (All Active Accounts Combined)");
        expect(walletsHtml).toContain("VaultBotDyn77");
        expect(walletsHtml).toContain("45,5");
        expect(walletsHtml).toContain("2.450");
        expect(walletsHtml).toContain("Asset Valuation &amp; Latest Restock Rates");

        // Sub-tab 3: Embedded Cash Ledger
        const ledgerHtml = renderFinanceView({ state: makeState({ financeSubTab: "ledger" }) });
        expect(ledgerHtml).toContain('data-zw-select="ledger-account"');
        expect(ledgerHtml).toContain("Show ALP History");

        // Sub-tab 4: Price & Prive Calculators
        const calcHtml = renderFinanceView({ state: makeState({ financeSubTab: "calc" }) });
        expect(calcHtml).toContain("Price Calculator");
        expect(calcHtml).toContain('data-qty-step="-1"');
        expect(calcHtml).toContain('data-qty-step="1"');
        expect(calcHtml).toContain("Prive Calculator");
        expect(calcHtml).toContain('data-zw-select="prive-month"');
        expect(calcHtml).not.toMatch(/<select\b/i);
        expect(calcHtml).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);
    });
});

describe("Inventory & Cash Ledger view & Quick Log (src/app/views/ledger.js)", () => {
    it("loads ledger with account/type/showTryHistory/search params, renders dynamic filter controls, and renders edit/delete for both auto and manual rows", async () => {
        const { loadLedgerData, renderLedgerView } = await import("../src/app/views/ledger.js");

        const requestedUrls: string[] = [];
        const fakeFetcher = async (url: string) => {
            requestedUrls.push(url);
            return new Response(
                JSON.stringify({
                    success: true,
                    entries: makeState().ledgerEntries,
                    pagination: { page: 1, limit: 25, total: 2, totalPages: 1 },
                    rates: SAMPLE_SUMMARY.weightedRates,
                }),
                { status: 200, headers: { "Content-Type": "application/json" } }
            );
        };

        const ctx = {
            state: makeState({
                ledgerAccountFilter: "VaultBotDyn77",
                ledgerTypeFilter: "TOKEN_WRITE_OFF",
                ledgerShowTryHistory: true,
                ledgerSearch: "banned",
                ledgerPage: 1,
            }),
        };
        await loadLedgerData(ctx, { fetcher: fakeFetcher as typeof fetch });

        expect(requestedUrls[0]).toContain("/api/admin/ledger?");
        expect(requestedUrls[0]).toContain("account=VaultBotDyn77");
        expect(requestedUrls[0]).toContain("type=TOKEN_WRITE_OFF");
        expect(requestedUrls[0]).toContain("showTryHistory=true");
        expect(requestedUrls[0]).toContain("search=banned");

        const html = renderLedgerView({ state: makeState() });
        expect(html).toContain('data-zw-select="ledger-account"');
        expect(html).toContain("VaultBotDyn77");
        expect(html).toContain("Show ALP History");
        expect(html).toContain('role="switch"');
        expect(html).toContain("Banned / Write-Off");
        expect(html).toContain('data-pill-val="TOKEN_WRITE_OFF"');
        // Both auto HIVE_SALE and manual entries render Edit and Delete controls in live Ledger tab
        expect(html).toContain('data-ledger-edit="led-manual-1"');
        expect(html).toContain('data-ledger-del="led-manual-1"');
        expect(html).toContain('data-ledger-edit="led-hive-1"');
        expect(html).toContain('data-ledger-del="led-hive-1"');
        expect(html).not.toMatch(/<select\b/i);
        expect(html).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);
    });

    it("supports all 9 Quick Log modes, 1-tap presets, and optional backdate ISO payload construction", async () => {
        const {
            QUICK_LOG_MODES,
            MINECOIN_PRESETS,
            TOKEN_PRESETS,
            buildEditLedgerPayload,
            buildQuickLogPayload,
            getDefaultQuickLogAccount,
            getDefaultQuickLogChannel,
            renderEditLedgerModalHtml,
            renderQuickLogModalHtml,
        } = await import("../src/app/views/ledger.js");

        expect(QUICK_LOG_MODES.map((m: any) => m.label)).toEqual([
            "Coin Sale",
            "GMA Deposit",
            "Buy Minecoins",
            "Buy Tokens",
            "Giveaway",
            "OP Cost",
            "Prive",
            "Cashback / Bank Adjust",
            "Token Write-Off",
        ]);

        expect(MINECOIN_PRESETS.map((p: any) => p.label)).toEqual([
            "49K / 1,020 MC",
            "70K / 1,720 MC",
            "40K / 320 MC",
            "GMA 3,500 MC (GMA 49.99)",
            "GMA 320 MC (GMA 5.90)",
        ]);

        expect(TOKEN_PRESETS.map((p: any) => p.label)).toEqual([
            "1 tok / 160 MC",
            "1 costume tok / 310 MC",
            "5 tok / 745 MC",
            "10 tok / 1,340 MC",
            "20 tok / 2,635 MC",
            "50 tok / 5,990 MC",
        ]);

        const tokModalHtml = renderQuickLogModalHtml({
            mode: "TOKEN_CONVERT",
            accounts: makeState().accounts,
            accountName: "VaultBotDyn77",
            paymentChannel: "QRIS",
            adjustKind: "CASHBACK_INTEREST",
            backdate: "2026-12-10",
            rates: SAMPLE_SUMMARY.weightedRates,
        });
        expect(tokModalHtml).toContain("1 tok / 160 MC");
        expect(tokModalHtml).toContain("5 tok / 745 MC");
        expect(tokModalHtml).toContain("10 tok / 1,340 MC");
        expect(tokModalHtml).toContain("20 tok / 2,635 MC");
        expect(tokModalHtml).toContain("50 tok / 5,990 MC");
        expect(tokModalHtml).toContain('type="datetime-local"');
        expect(tokModalHtml).toContain('id="ql-set-now"');
        expect(tokModalHtml).toContain("VaultBotDyn77");
        expect(tokModalHtml).not.toMatch(/<select\b/i);
        expect(tokModalHtml).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);

        for (const mcMode of ["COIN_SALE", "MINECOIN_BUY"]) {
            const mcModalHtml = renderQuickLogModalHtml({
                mode: mcMode,
                accounts: makeState().accounts,
                accountName: "VaultBotDyn77",
                paymentChannel: "QRIS",
                adjustKind: "CASHBACK_INTEREST",
                backdate: "",
                rates: SAMPLE_SUMMARY.weightedRates,
            });
            expect(mcModalHtml).toContain("49K / 1,020 MC");
            expect(mcModalHtml).toContain("70K / 1,720 MC");
            expect(mcModalHtml).toContain("40K / 320 MC");
            expect(mcModalHtml).toContain("GMA 3,500 MC (GMA 49.99)");
            expect(mcModalHtml).toContain("GMA 320 MC (GMA 5.90)");
        }

        const coinPayload = buildQuickLogPayload("COIN_SALE", {
            buyer: "uuchi2246",
            itemName: "1020 Minecoins",
            cashIn: 80100,
            cashOut: 49000,
            minecoinsIn: 1020,
            minecoinsOut: 1020,
            paymentChannel: "QRIS",
            accountName: "__NONE__",
            backdate: "",
        });
        expect(coinPayload.type).toBe("COIN_SALE");
        expect(coinPayload.accountName).toBeNull();
        expect(coinPayload.cashIn).toBe(80100);
        expect(coinPayload.cashOut).toBe(49000);

        const brlPayload = buildQuickLogPayload("FX_DEPOSIT", {
            fxIn: 50.5,
            cashOut: 157560,
            accountName: "VaultBotDyn77",
            paymentChannel: "BANK",
            description: "DEPOSIT BRL",
        });
        expect(brlPayload.type).toBe("FX_DEPOSIT");
        expect(brlPayload.fxCurrency).toBe("BRL");
        expect(brlPayload.fxIn).toBe(50.5);

        const mcBuyPayload = buildQuickLogPayload("MINECOIN_BUY", {
            minecoinsIn: 3500,
            fxOut: 49.99,
            cashOut: 0,
            accountName: "VaultBotDyn77",
            description: "Buy 3,500 Minecoins (BRL)",
        });
        expect(mcBuyPayload.type).toBe("MINECOIN_BUY");
        expect(mcBuyPayload.fxCurrency).toBe("BRL");
        expect(mcBuyPayload.fxOut).toBe(49.99);

        const bankOutPayload = buildQuickLogPayload("BANK_ADJUST", {
            adjustKind: "BANK_OUT",
            amount: 5000,
            description: "Bank Fee",
            paymentChannel: "BANK",
        });
        expect(bankOutPayload.type).toBe("BANK_ADJUSTMENT");
        expect(bankOutPayload.cashOut).toBe(5000);
        expect(bankOutPayload.cashIn).toBe(0);

        const payloadWithBackdate = buildQuickLogPayload("TOKEN_CONVERT", {
            description: "50 gift tokens",
            accountName: "VaultBotDyn77",
            tokensIn: 50,
            minecoinsOut: 5990,
            backdate: "2026-12-10",
        });
        expect(payloadWithBackdate.type).toBe("TOKEN_CONVERT");
        expect(payloadWithBackdate.tokensIn).toBe(50);
        expect(payloadWithBackdate.minecoinsOut).toBe(5990);
        expect(payloadWithBackdate.accountName).toBe("VaultBotDyn77");
        expect(payloadWithBackdate.occurredAt).toBe(new Date("2026-12-10T12:00:00+07:00").toISOString());

        const payloadWithDateTime = buildQuickLogPayload("TOKEN_CONVERT", {
            description: "50 gift tokens",
            accountName: "VaultBotDyn77",
            tokensIn: 50,
            minecoinsOut: 5990,
            backdate: "2026-12-10T15:45",
        });
        expect(payloadWithDateTime.type).toBe("TOKEN_CONVERT");
        expect(payloadWithDateTime.occurredAt).toBe(new Date("2026-12-10T15:45").toISOString());

        const payloadWithoutBackdate = buildQuickLogPayload("TOKEN_WRITE_OFF", {
            description: "Account banned",
            accountName: "BannedBotOld",
            tokensOut: 4,
            backdate: "",
        });
        expect(payloadWithoutBackdate.type).toBe("TOKEN_WRITE_OFF");
        expect(payloadWithoutBackdate.tokensOut).toBe(4);
        expect(payloadWithoutBackdate.occurredAt).toBeUndefined();

        expect(getDefaultQuickLogChannel("FX_DEPOSIT")).toBe("BANK");
        expect(getDefaultQuickLogChannel("PRIVE")).toBe("BANK");
        expect(getDefaultQuickLogChannel("BANK_ADJUST")).toBe("BANK");
        expect(getDefaultQuickLogChannel("COIN_SALE")).toBe("QRIS");
        expect(getDefaultQuickLogAccount("OP_COST", "VaultBotDyn77")).toBe("__NONE__");
        expect(getDefaultQuickLogAccount("PRIVE", "VaultBotDyn77")).toBe("__NONE__");
        expect(getDefaultQuickLogAccount("BANK_ADJUST", "VaultBotDyn77")).toBe("__NONE__");
        expect(getDefaultQuickLogAccount("COIN_SALE", "VaultBotDyn77")).toBe("VaultBotDyn77");

        expect(tokModalHtml).not.toContain('class="modal-panel"');

        const opModalWithWallets = renderQuickLogModalHtml({
            mode: "OP_COST",
            accounts: [],
            wallets: [{ gamertag: "WalletFallback99", status: "ACTIVE" }],
            accountName: "WalletFallback99",
            paymentChannel: "QRIS",
            rates: SAMPLE_SUMMARY.weightedRates,
        });
        expect(opModalWithWallets).toContain("WalletFallback99");
        expect(opModalWithWallets).not.toContain('class="modal-panel"');
        expect(opModalWithWallets).toContain('aria-selected="true"\n                      class="zw-option is-selected"\n                      data-zw-action="ql-set-account"\n                      data-zw-val="WalletFallback99"');
    });

    it("renders Edit Ledger modal for auto and manual entries, preserves historic accounts, and builds PATCH payloads", async () => {
        const { buildEditLedgerPayload, renderEditLedgerModalHtml } = await import("../src/app/views/ledger.js");

        const autoEntry = makeState().ledgerEntries[0];
        const autoEditHtml = renderEditLedgerModalHtml({
            ...autoEntry,
            accountName: "RetiredBotHistoric",
            accounts: makeState().accounts,
            wallets: SAMPLE_SUMMARY.accountWallets,
        });

        expect(autoEditHtml).toContain("Edit Ledger Entry");
        expect(autoEditHtml).toContain("Auto-synced order entry");
        expect(autoEditHtml).toContain('id="el-occurred-at" type="datetime-local"');
        expect(autoEditHtml).toContain('id="el-delete"');
        expect(autoEditHtml).toContain("RetiredBotHistoric");
        expect(autoEditHtml).toContain('data-zw-action="el-set-type"');
        expect(autoEditHtml).toContain('data-zw-action="el-set-account"');
        expect(autoEditHtml).toContain('data-zw-action="el-set-channel"');
        expect(autoEditHtml).toContain('data-zw-action="el-set-fx-currency"');
        expect(autoEditHtml).not.toMatch(/<select\b/i);
        expect(autoEditHtml).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);

        const manualEntry = makeState().ledgerEntries[1];
        const manualEditHtml = renderEditLedgerModalHtml({
            ...manualEntry,
            accounts: makeState().accounts,
            wallets: SAMPLE_SUMMARY.accountWallets,
        });
        expect(manualEditHtml).toContain("Banned account write-off");
        expect(manualEditHtml).not.toContain("Auto-synced order entry");
        expect(manualEditHtml).not.toMatch(/<select\b/i);

        const patchPayload = buildEditLedgerPayload({
            occurredAt: "2026-12-13T09:20",
            type: "HIVE_SALE",
            description: "Hive+ Rank -> Steve (edited)",
            orderId: "ORD-123",
            accountName: "__NONE__",
            paymentChannel: "BANK",
            cashIn: "80000",
            cashOut: "0",
            fxCurrency: "__NONE__",
            fxIn: "0",
            fxOut: "0",
            minecoinsIn: "0",
            minecoinsOut: "0",
            tokensIn: "0",
            tokensOut: "11",
            capitalCostIdr: "21500",
            buyer: "",
            recipient: "Steve",
            itemName: "Hive+ Rank",
        });

        expect(patchPayload).toEqual({
            occurredAt: new Date("2026-12-13T09:20").toISOString(),
            type: "HIVE_SALE",
            description: "Hive+ Rank -> Steve (edited)",
            orderId: "ORD-123",
            accountName: null,
            paymentChannel: "BANK",
            cashIn: 80000,
            cashOut: 0,
            fxCurrency: null,
            fxIn: 0,
            fxOut: 0,
            minecoinsIn: 0,
            minecoinsOut: 0,
            tokensIn: 0,
            tokensOut: 11,
            capitalCostIdr: 21500,
            buyer: null,
            recipient: "Steve",
            itemName: "Hive+ Rank",
        });
    });
});
