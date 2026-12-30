import { describe, it, expect } from "bun:test";
import {
    EXCEL_HIVE_COSTS,
    EXCEL_INVENTORY_ARCHIVE,
    ERA1_TURKEY_TOKEN_RATE_IDR,
    ERA2_BUNDLE_TOKEN_RATE_IDR,
    ERA3_BRAZIL_TOKEN_RATE_IDR,
    CURRENT_BRAZIL_RATES,
    DEC12_BRAZIL_BATCH_ENTRIES,
    buildWindowsBundleLedgerRows,
    computeGlobalInventory,
    computeLatestRestockRates,
    classifyOrderEra,
    computeOrderCost,
    buildEraBreakdown,
    reconcileFinanceSummaryWithOrders,
} from "../src/app/eraCost.js";
import { TURKEY_INVENTORY_LEDGER } from "../src/app/historicInventory.js";
import { formatOrderPriveDescription, isOrderMarkedPrive, loadOrdersData, renderOrdersView } from "../src/app/views/orders.js";
import { renderFinanceView } from "../src/app/views/finance.js";
import { computePriceBreakdown } from "../src/app/views/home.js";
import {
    buildBalanceSyncPayloads,
    buildChannelTransferPayloads,
    renderBalanceSyncModalHtml,
    renderLedgerView,
} from "../src/app/views/ledger.js";

describe("3-Era Historical Cost Basis (src/app/eraCost.js)", () => {
    it("embeds all 93 exact Excel HIVE capital costs summing to Rp 1.310.435", () => {
        const keys = Object.keys(EXCEL_HIVE_COSTS);
        expect(keys.length).toBe(93);
        const total = Object.values(EXCEL_HIVE_COSTS).reduce((sum, v) => sum + v, 0);
        expect(total).toBe(1310435);
        expect(EXCEL_HIVE_COSTS["HIVE-0001"]).toBe(12500);
        expect(EXCEL_HIVE_COSTS["HIVE-0077"]).toBe(14185);
    });

    it("computes accurate COGS, profit, and margin across Era 1, Era 2, and Era 3", () => {
        const excelOrder = {
            id: "HIVE-0001",
            platform: "manual_excel",
            status: "SUCCESS",
            tokenCost: 5,
            totalNominal: 33000,
            createdAt: "2026-05-26T14:24:00.000Z",
        };
        const c1 = computeOrderCost(excelOrder);
        expect(c1.era.id).toBe("ERA1");
        expect(c1.source).toBe("excel");
        expect(c1.cogsIdr).toBe(12500);
        expect(c1.profitIdr).toBe(20500);
        expect(c1.marginPercent).toBe(62.1);

        const era1FallbackOrder = {
            id: "ORD-ERA1-WA",
            platform: "whatsapp",
            status: "SUCCESS",
            tokenCost: 10,
            totalNominal: 70000,
            createdAt: "2026-11-12T16:59:00.000Z", // 23:59 WIB Nov 12 (still Era 1 Turkey)
        };
        const c1fb = computeOrderCost(era1FallbackOrder);
        expect(c1fb.era.id).toBe("ERA1");
        expect(c1fb.source).toBe("era1_turkey");
        expect(c1fb.cogsIdr).toBe(Math.round(10 * ERA1_TURKEY_TOKEN_RATE_IDR));

        const era2Order = {
            id: "ORD-ERA2-WA",
            platform: "whatsapp",
            status: "SUCCESS",
            tokenCost: 11,
            totalNominal: 110000,
            createdAt: "2026-11-13T00:00:00+07:00", // Nov 13 WIB start of Era 2 Windows Bundle
        };
        const c2 = computeOrderCost(era2Order);
        expect(c2.era.id).toBe("ERA2");
        expect(c2.source).toBe("era2_bundle");
        expect(c2.cogsIdr).toBe(11 * ERA2_BUNDLE_TOKEN_RATE_IDR); // 65,450
        expect(c2.profitIdr).toBe(110000 - 65450);

        const era3Order = {
            id: "ORD-ERA3-WEB",
            platform: "web",
            status: "SUCCESS",
            tokenCost: 11,
            totalNominal: 110000,
            createdAt: "2026-12-12T00:05:00+07:00",
        };
        const c3 = computeOrderCost(era3Order);
        expect(c3.era.id).toBe("ERA3");
        expect(c3.source).toBe("era3_brazil");
        expect(c3.cogsIdr).toBe(Math.round(11 * ERA3_BRAZIL_TOKEN_RATE_IDR)); // 48,517
        expect(c3.profitIdr).toBe(110000 - 48517);

        // Live ledger rate overrides Era 3 default when non-stale
        const c3Live = computeOrderCost(era3Order, 4600);
        expect(c3Live.source).toBe("live_ledger");
        expect(c3Live.cogsIdr).toBe(11 * 4600);

        // Numeric epoch-ms createdAt (e.g. raw SQLite timestamps) classifies identically
        const epochMsEra2 = {
            id: "ORD-EPOCH",
            platform: "whatsapp",
            status: "SUCCESS",
            tokenCost: 10,
            totalNominal: 95000,
            createdAt: Date.parse("2026-11-20T10:00:00+07:00"),
        };
        expect(classifyOrderEra(epochMsEra2).id).toBe("ERA2");
    });

    it("builds exact Dec 12 Brazil batch payloads matching 130 BRL, 7320 MC, and 50 Gift Tokens", () => {
        expect(DEC12_BRAZIL_BATCH_ENTRIES.length).toBe(5);
        const totalBrlIn = DEC12_BRAZIL_BATCH_ENTRIES.reduce((s, e: any) => s + (e.fxIn || 0), 0);
        const totalBrlOut = DEC12_BRAZIL_BATCH_ENTRIES.reduce((s, e: any) => s + (e.fxOut || 0), 0);
        const totalMcIn = DEC12_BRAZIL_BATCH_ENTRIES.reduce((s, e: any) => s + (e.minecoinsIn || 0), 0);
        const totalMcOut = DEC12_BRAZIL_BATCH_ENTRIES.reduce((s, e: any) => s + (e.minecoinsOut || 0), 0);
        const totalTokIn = DEC12_BRAZIL_BATCH_ENTRIES.reduce((s, e: any) => s + (e.tokensIn || 0), 0);

        expect(totalBrlIn).toBe(130);
        expect(Math.round(totalBrlOut * 100) / 100).toBe(105.88);
        expect(Math.round((totalBrlIn - totalBrlOut) * 100) / 100).toBe(24.12);
        expect(totalMcIn).toBe(7320);
        expect(totalMcOut).toBe(5990);
        expect(totalMcIn - totalMcOut).toBe(1330);
        expect(totalTokIn).toBe(50);
    });

    it("reconciles unseeded financeSummary using fulfilled orders while leaving zero-success summaries untouched", () => {
        const unseededSummary = {
            bankBalance: 500000,
            weightedRates: { brlRateIdr: 3120, tryRateIdr: 407.82, minecoinRateIdr: 14.8, tokenRateIdr: 1773.05 },
            assetValuation: { minecoinsCount: 0, minecoinsIdr: 0, tokensCount: 22, tokensIdr: 0, brlCount: 0, brlIdr: 0, totalIdr: 0 },
            performance: { range: "all", label: "All Time", grossRevenue: 0, capitalCost: 0, opCost: 0, grossProfit: 0, netProfit: 0, marginPercent: 0, salesCount: 0, aov: 0 },
            categories: [],
            monthlyMatrix: [],
            chartBuckets: [],
            opExpenses: { totalIdr: 0, opCostIdr: 0, giveawayIdr: 0, giveawayTokensBurned: 0, tokenWriteOffCount: 0, tokenWriteOffTokens: 0, tokenWriteOffIdr: 0, items: [] },
        };

        // No SUCCESS orders => untouched
        const untouched = reconcileFinanceSummaryWithOrders(unseededSummary, [{ id: "X", status: "FAILED" }], "all");
        expect(untouched).toBe(unseededSummary);

        const orders = [
            { id: "HIVE-0001", platform: "manual_excel", status: "SUCCESS", tokenCost: 5, totalNominal: 33000, createdAt: "2026-05-26T14:24:00.000Z" },
            { id: "ORD-E2", platform: "whatsapp", status: "SUCCESS", tokenCost: 20, totalNominal: 200000, createdAt: "2026-11-20T10:00:00+07:00" },
            { id: "ORD-E3", platform: "web", status: "SUCCESS", tokenCost: 10, totalNominal: 100000, createdAt: "2026-12-13T10:00:00+07:00" },
            { id: "ORD-CANCEL", platform: "web", status: "CANCELLED", tokenCost: 10, totalNominal: 100000, createdAt: "2026-12-13T11:00:00+07:00" },
        ];

        // Default All Time includes all 3 eras (full Rp 12.5M+ all-time view)
        const allReconciled = reconcileFinanceSummaryWithOrders(unseededSummary, orders, "all");
        expect(allReconciled.eraReconciled).toBe(true);
        expect(allReconciled.weightedRates.brlRateIdr).toBe(CURRENT_BRAZIL_RATES.brlRateIdr);
        expect(allReconciled.weightedRates.tokenRateIdr).toBe(CURRENT_BRAZIL_RATES.tokenRateIdr);
        expect(allReconciled.performance.salesCount).toBe(3);
        expect(allReconciled.performance.grossRevenue).toBe(333000);
        expect(allReconciled.performance.capitalCost).toBe(12500 + 20 * 5950 + Math.round(10 * ERA3_BRAZIL_TOKEN_RATE_IDR));
        expect(allReconciled.assetValuation.tokensIdr).toBe(Math.round(22 * CURRENT_BRAZIL_RATES.tokenRateIdr));
        expect(allReconciled.eraBreakdown.eras.map((e: any) => e.salesCount)).toEqual([1, 1, 1]);
        expect(allReconciled.eraBreakdown.activeTotal.salesCount).toBe(1);
        expect(allReconciled.eraBreakdown.archiveTotal.salesCount).toBe(2);

        // Filtering to Brazil Era Only isolates Era 3 (Dec 12+)
        const brazilOnly = reconcileFinanceSummaryWithOrders(unseededSummary, orders, "all", { brazilEraOnly: true });
        expect(brazilOnly.performance.salesCount).toBe(1);
        expect(brazilOnly.performance.grossRevenue).toBe(100000);
        expect(brazilOnly.performance.capitalCost).toBe(Math.round(10 * ERA3_BRAZIL_TOKEN_RATE_IDR));

        const finHtml = renderFinanceView({
            state: {
                orders,
                financeSummary: unseededSummary,
                financeRange: "all",
                brazilEraOnly: false,
                txItems: [],
                txPagination: { page: 1, limit: 25, total: 0, totalPages: 1 },
            },
        });
        expect(finHtml).toContain("Gamma Method (Current)");
        expect(finHtml).toContain("Alpha Method");
        expect(finHtml).toContain("Beta Method");
        expect(finHtml).toContain("Gamma Method");
        expect(finHtml).not.toMatch(/\b(Brazil|Turkey|Windows Bundle|BRL|TRY)\b|R\$/);
        expect(finHtml).toContain("Excel Inventory Archive");
        expect(finHtml).toContain("1.828.359");
        expect(EXCEL_INVENTORY_ARCHIVE.closingCashIdr).toBe(1828359);
    });

    it("aggregates global combined inventory across all active accounts and renders Alpha (178) & Beta historic ledger tabs", () => {
        expect(TURKEY_INVENTORY_LEDGER.length).toBe(178);

        const inv = computeGlobalInventory(
            {
                weightedRates: CURRENT_BRAZIL_RATES,
                assetValuation: { brlCount: 24.12, minecoinsCount: 1330, tokensCount: 35 },
                accountWallets: [
                    { gamertag: "zwushstore", status: "ACTIVE", brl: 24.12, minecoins: 1330, tokens: 22, costumeTokens: 0 },
                    { gamertag: "hsuwz", status: "ACTIVE", brl: 0, minecoins: 0, tokens: 0, costumeTokens: 1 },
                    { gamertag: "XzFr0sT", status: "ACTIVE", brl: 0, minecoins: 0, tokens: 4, costumeTokens: 0 },
                ],
            },
            [],
            []
        );
        expect(inv.activeAccountsCount).toBe(3);
        expect(inv.totalBrl).toBe(24.12);
        expect(inv.totalMinecoins).toBe(1330);
        expect(inv.totalTokens).toBe(35);
        expect(inv.totalCostumeTokens).toBe(1);
        expect(inv.costumeTokensIdr).toBe(Math.round(1 * CURRENT_BRAZIL_RATES.costumeTokenRateIdr));
        expect(inv.totalAllTokens).toBe(36);
        expect(inv.totalValueIdr).toBe(inv.brlIdr + inv.minecoinsIdr + inv.tokensIdr + inv.costumeTokensIdr);

        const winRows = buildWindowsBundleLedgerRows([
            { id: "ORD-W1", status: "SUCCESS", tokenCost: 11, totalNominal: 110000, itemName: "Hive+ Rank", gamertag: "Steve", createdAt: "2026-11-20T10:00:00+07:00" },
        ]);
        expect(winRows.length).toBe(2); // 1 order + 1 bundle restock summary

        const turkeyHtml = renderLedgerView({
            state: {
                ledgerMethodTab: "TURKEY",
                ledgerEntries: [],
                ledgerPage: 1,
                ledgerTypeFilter: "ALL",
                ledgerSearch: "",
                accounts: [],
                orders: [],
            },
        });
        expect(turkeyHtml).toContain("Global Combined Inventory");
        expect(turkeyHtml).toContain("Alpha Method Excel (178)");
        expect(turkeyHtml).toContain("Alpha Method Historic Log");
        expect(turkeyHtml).toContain("DEPOSIT ALP");
        expect(turkeyHtml).not.toContain("DEPOSIT TRY");
        expect(turkeyHtml).not.toMatch(/Turkey Method|Windows Bundle|Brazil Method|\b(BRL|TRY)\b|R\$/);
        expect(turkeyHtml).not.toMatch(/<select\b/i);
    });

    it("calculates BRL, Minecoin, and Token rates strictly from the latest restock batch (not older restocks)", () => {
        const entries = [
            // Older Dec 12 restock (Rp 2.545,33 / BRL)
            { occurredAt: "2026-12-12T03:00:00.000Z", type: "FX_DEPOSIT", fxCurrency: "BRL", fxIn: 130, cashOut: 330893 },
            { occurredAt: "2026-12-12T03:05:00.000Z", type: "MINECOIN_BUY", fxCurrency: "BRL", fxOut: 49.99, minecoinsIn: 3500 },
            { occurredAt: "2026-12-12T03:20:00.000Z", type: "TOKEN_CONVERT", tokensIn: 50, minecoinsOut: 5990 },
            // Newer Dec 20 restock (Rp 3.000 / BRL => 3500 MC @ R$ 50 = Rp 150.000 => Rp 42.86/MC => 50 tok = Rp 5.134,63/tok)
            { occurredAt: "2026-12-20T03:00:00.000Z", type: "FX_DEPOSIT", fxCurrency: "BRL", fxIn: 100, cashOut: 300000 },
            { occurredAt: "2026-12-20T03:05:00.000Z", type: "MINECOIN_BUY", fxCurrency: "BRL", fxOut: 50, minecoinsIn: 3500 },
            { occurredAt: "2026-12-20T03:10:00.000Z", type: "TOKEN_CONVERT", tokensIn: 50, minecoinsOut: 5990 },
            // Costume token convert (1 costume tok = 310 MC) should NOT skew regular tokenRateIdr
            { occurredAt: "2026-12-20T03:15:00.000Z", type: "TOKEN_CONVERT", description: "1 costume gift token (310 MC)", tokensIn: 1, minecoinsOut: 310 },
        ];
        const latest = computeLatestRestockRates(entries);
        expect(latest.basis).toBe("latest_restock");
        expect(latest.brlRateIdr).toBe(3000);
        expect(latest.minecoinRateIdr).toBe(42.86);
        expect(latest.tokenRateIdr).toBe(Math.round(((5990 * 42.86) / 50) * 100) / 100);
        expect(latest.costumeTokenRateIdr).toBe(Math.round(310 * 42.86 * 100) / 100);
    });

    it("computes dynamic Hive token pricing (Rp 20.000 base - 35% discount = Rp 13.000/tok)", () => {
        const calcDefault = computePriceBreakdown(5, ERA3_BRAZIL_TOKEN_RATE_IDR, 20000, 35);
        expect(calcDefault.unitSellPrice).toBe(13000);
        expect(calcDefault.baseTotal).toBe(100000);
        expect(calcDefault.finalPrice).toBe(65000);
        expect(calcDefault.specialPrice).toBe(58500);
        expect(calcDefault.capitalCost).toBe(Math.round(5 * ERA3_BRAZIL_TOKEN_RATE_IDR));
        expect(calcDefault.estProfit).toBe(65000 - Math.round(5 * ERA3_BRAZIL_TOKEN_RATE_IDR));

        const calcCustom = computePriceBreakdown(10, ERA3_BRAZIL_TOKEN_RATE_IDR, 20000, 25);
        expect(calcCustom.unitSellPrice).toBe(15000);
        expect(calcCustom.finalPrice).toBe(150000);
    });
});

describe("Orders full-history loader & pagination (src/app/views/orders.js)", () => {
    it("merges /api/orders?limit=50 with paginated /api/admin/finance/transactions?category=HIVE&limit=200 (working around /api/orders 50-row cap) and renders era margins + Load More", async () => {
        const requestedUrls: string[] = [];
        const fakeFetcher = async (url: string) => {
            requestedUrls.push(url);
            if (url.startsWith("/api/orders")) {
                return new Response(
                    JSON.stringify({
                        success: true,
                        orders: [
                            { id: "ORD-LIVE-1", status: "PENDING_PAYMENT", totalNominal: 79000, tokenCost: 11, createdAt: "2026-12-14T10:00:00Z" },
                            { id: "ORD-SHARED", status: "SUCCESS", totalNominal: 110000, tokenCost: 11, createdAt: "2026-12-13T10:00:00Z" },
                        ],
                    }),
                    { status: 200, headers: { "Content-Type": "application/json" } }
                );
            }
            const pageMatch = url.match(/page=(\d+)/);
            const page = pageMatch ? Number(pageMatch[1]) : 1;
            const items =
                page === 1
                    ? [
                          { orderId: "ORD-SHARED", grossRevenue: 110000, capitalCostIdr: 48517, tokenCost: 11, occurredAt: "2026-12-13T10:00:00Z", buyer: "Steve", recipient: "Steve", itemName: "Hive+" },
                          { orderId: "ORD-WIN-1", grossRevenue: 95000, capitalCostIdr: 59500, tokenCost: 10, occurredAt: "2026-11-20T10:00:00Z", buyer: "Alex", recipient: "Alex", itemName: "Mount" },
                      ]
                    : [
                          { orderId: "HIVE-0001", grossRevenue: 33000, capitalCostIdr: 12500, tokenCost: 5, occurredAt: "2026-05-26T14:24:00Z", buyer: "Rivan", recipient: "Alexela", itemName: "Pet" },
                      ];
            return new Response(
                JSON.stringify({
                    success: true,
                    items,
                    pagination: { page, limit: 200, total: 256, totalPages: 2 },
                }),
                { status: 200, headers: { "Content-Type": "application/json" } }
            );
        };

        const ctx = { state: { orders: [] as any[] } };
        const loaded = await loadOrdersData(ctx, { fetcher: fakeFetcher as typeof fetch });
        expect(requestedUrls).toEqual([
            "/api/orders?limit=50",
            "/api/admin/finance/transactions?range=all&category=HIVE&page=1&limit=200",
            "/api/admin/finance/transactions?range=all&category=HIVE&page=2&limit=200",
        ]);
        expect(loaded.map((o: any) => o.id)).toEqual(["ORD-LIVE-1", "ORD-SHARED", "ORD-WIN-1", "HIVE-0001"]);
        expect(loaded.find((o: any) => o.id === "HIVE-0001")?.platform).toBe("manual_excel");

        // 65 orders should paginate 10 per page (7 pages) with full All (65) count
        const manyOrders = Array.from({ length: 65 }, (_, i) => ({
            id: `ORD-${String(i + 1).padStart(4, "0")}`,
            platform: "whatsapp",
            platformUserId: "buyer",
            gamertag: `Player${i + 1}`,
            itemName: "Hive+ Rank",
            tokenCost: 11,
            uniqueCode: 100 + i,
            totalNominal: 110000,
            status: "SUCCESS",
            createdAt: i < 5 ? "2026-12-13T10:00:00+07:00" : "2026-11-20T10:00:00+07:00",
        }));

        const html = renderOrdersView({
            state: {
                orders: manyOrders,
                orderFilter: "ALL",
                orderSort: "NEWEST",
                orderSearch: "",
                orderPage: 1,
                selectedOrderId: "ORD-0001",
                orderActionSilent: false,
            },
        });

        expect(html).toContain("All (65)");
        expect(html).toContain("Showing 1&ndash;10 of 65 matching orders");
        expect(html).toContain("Page 1/7");
        expect(html).toContain('data-page-action="orders-page"');
        expect(html).toContain('data-page="7"');
        expect(html).toContain("Gamma Method");
        expect(html).not.toContain("Brazil Method");
        expect(html).toContain("Mark as Prive");
        expect(html).toContain("COGS");
        expect(classifyOrderEra(manyOrders[0]).id).toBe("ERA3");
        expect(classifyOrderEra(manyOrders[10]).id).toBe("ERA2");
        expect(isOrderMarkedPrive("ORD-0001", [{ type: "PRIVE", description: "Prive (Order ORD-0001)" }])).toBe(true);
        expect(isOrderMarkedPrive("ORD-0002", [{ type: "PRIVE", description: "Prive (Order ORD-0001)" }])).toBe(false);

        const customPriveDesc = formatOrderPriveDescription("ORD-9999", "Owner gift", "Fallback");
        expect(customPriveDesc).toBe("Owner gift (ORD-9999)");
        expect(isOrderMarkedPrive("ORD-9999", [{ type: "PRIVE", description: customPriveDesc }])).toBe(true);
        expect(formatOrderPriveDescription("ORD-9999", "Already ORD-9999 note", "Fallback")).toBe("Already ORD-9999 note");
        expect(formatOrderPriveDescription("ORD-9999", "   ", "Fallback (ORD-9999)")).toBe("Fallback (ORD-9999)");
    });
});

describe("Bank & GoPay Merchant Balance Sync and Settlement (src/app/views/ledger.js)", () => {
    it("computes exact delta adjustments for changed channels and paired GoPay -> m-Banking settlement entries", () => {
        const syncPayloads = buildBalanceSyncPayloads(
            { BANK: 0, QRIS: 150000, DANA: 50000, GOPAY: 0 },
            { BANK: 1250000, QRIS: 120000, DANA: 50000, GOPAY: 0 },
            "Opening sync"
        );
        expect(syncPayloads.length).toBe(2);
        expect(syncPayloads[0]).toMatchObject({
            type: "BANK_ADJUSTMENT",
            paymentChannel: "BANK",
            cashIn: 1250000,
            cashOut: 0,
        });
        expect(syncPayloads[1]).toMatchObject({
            type: "BANK_ADJUSTMENT",
            paymentChannel: "QRIS",
            cashIn: 0,
            cashOut: 30000,
        });

        const transferPayloads = buildChannelTransferPayloads(250000, "QRIS", "BANK", "GoPay Merchant Payout");
        expect(transferPayloads.length).toBe(2);
        expect(transferPayloads[0]).toMatchObject({ paymentChannel: "QRIS", cashIn: 0, cashOut: 250000 });
        expect(transferPayloads[1]).toMatchObject({ paymentChannel: "BANK", cashIn: 250000, cashOut: 0 });

        const syncHtml = renderBalanceSyncModalHtml({ tab: "sync", channels: { BANK: 0, QRIS: 0, DANA: 0, GOPAY: 0 } });
        expect(syncHtml).toContain("m-Banking (BANK)");
        expect(syncHtml).toContain("GoPay Merchant (QRIS)");
        expect(syncHtml).not.toContain('class="modal-panel"');
        expect(syncHtml).not.toMatch(/<select\b/i);

        const transferHtml = renderBalanceSyncModalHtml({ tab: "transfer", channels: { BANK: 500000, QRIS: 250000 } });
        expect(transferHtml).toContain("Record Payout Transfer");
        expect(transferHtml).toContain('data-zw-select="bs-from"');
        expect(transferHtml).not.toMatch(/<select\b/i);
    });
});
