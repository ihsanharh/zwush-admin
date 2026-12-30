import { describe, it, expect } from "bun:test";
import fs from "node:fs";
import path from "node:path";
import { PAGE_CSP } from "../lib/proxy";

function collectSourceFiles(dir: string): string[] {
    if (!fs.existsSync(dir)) return [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const out: string[] = [];
    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            out.push(...collectSourceFiles(fullPath));
        } else if (/\.(js|ts|html|css)$/i.test(entry.name)) {
            out.push(fullPath);
        }
    }
    return out;
}

describe("zwush-admin UI custom controls constraint", () => {
    it("contains zero native <select>, checkbox, or range inputs across src/ and public/index.html", () => {
        const indexHtml = path.join(import.meta.dir, "../public/index.html");
        const viewsDir = path.join(import.meta.dir, "../src/app/views");
        const srcDir = path.join(import.meta.dir, "../src");

        expect(fs.existsSync(indexHtml)).toBe(true);
        expect(fs.existsSync(viewsDir)).toBe(true);

        const viewFiles = fs.readdirSync(viewsDir).map((f) => path.join(viewsDir, f));
        const files = Array.from(
            new Set([
                indexHtml,
                ...viewFiles,
                path.join(import.meta.dir, "../src/app/components.js"),
                path.join(import.meta.dir, "../src/app/main.js"),
                ...collectSourceFiles(srcDir),
            ])
        ).filter((p) => fs.existsSync(p));

        expect(files.length).toBeGreaterThanOrEqual(6);

        for (const f of files) {
            const content = fs.readFileSync(f, "utf8");
            expect(content).not.toMatch(/<select\b/i);
            expect(content).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);
        }

        const html = fs.readFileSync(indexHtml, "utf8");
        expect(html).not.toMatch(/<script(?![^>]*\bsrc=)[^>]*>/i);
    });

    it("excludes Referral tracker and NAME category from home.js, finance.js, and ledger.js", () => {
        const viewPaths = ["home.js", "finance.js", "ledger.js"].map((name) =>
            path.join(import.meta.dir, "../src/app/views", name)
        );
        for (const vp of viewPaths) {
            const content = fs.readFileSync(vp, "utf8");
            expect(content).not.toMatch(/\breferral/i);
            expect(content).not.toMatch(/NAME-0001|Xbox Name|category:\s*["']NAME["']|"NAME"/);
            expect(content).not.toMatch(/<select\b/i);
            expect(content).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);
        }
    });

    it("configures Cloudflare public/_headers matching PAGE_CSP and no-cache rules", () => {
        const headersPath = path.join(import.meta.dir, "../public/_headers");
        expect(fs.existsSync(headersPath)).toBe(true);

        const headers = fs.readFileSync(headersPath, "utf8");
        expect(headers).toContain(`Content-Security-Policy: ${PAGE_CSP}`);
        expect(headers).toContain("X-Frame-Options: DENY");
        expect(headers).toContain("X-Content-Type-Options: nosniff");
        expect(headers).toContain("Referrer-Policy: strict-origin-when-cross-origin");
        expect(headers).toMatch(/\/sw\.js[\s\S]*?Cache-Control:\s*no-cache/);
        expect(headers).toMatch(/\/\*\.html[\s\S]*?Cache-Control:\s*no-cache/);
    });

    it("keeps sticky/viewport/grid responsive layout rules aligned in public/styles.css", () => {
        const cssPath = path.join(import.meta.dir, "../public/styles.css");
        const css = fs.readFileSync(cssPath, "utf8");
        expect(css).toContain("overflow-x: clip;");
        expect(css).not.toContain("overflow-x: hidden;");
        expect(css).toContain("min-height: 100dvh;");
        expect(css).toContain("max-height: 90dvh;");
        expect(css).toContain("grid-template-columns: repeat(5, minmax(0, 1fr));");
        expect(css).toContain("grid-template-columns: repeat(6, minmax(0, 1fr));");
        expect(css).toContain(".vault-topbar-wrap.is-hidden");
        expect(css).toMatch(/@media \(min-width: 900px\)\s*\{\s*\.grid-split\s*\{/);
    });
});

describe("zwush-admin custom UI component renderers", () => {
    it("renders .zw-popover listbox, role=switch toggle, and pill group with XSS escaping", async () => {
        const { renderCustomSelect, renderCustomSwitch, renderPillGroup, esc } = await import("../src/app/components.js");

        expect(esc('<script>alert("x")</script>')).toBe("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");

        const selectHtml = renderCustomSelect({
            id: "order-sort",
            value: "NEEDS_FIRST",
            action: "set-order-sort",
            openSelectId: "order-sort",
            options: [
                { value: "NEEDS_FIRST", label: "Needs Action First" },
                { value: "NEWEST", label: "Newest First" },
            ],
        });
        expect(selectHtml).toContain("zw-select");
        expect(selectHtml).toContain('aria-haspopup="listbox"');
        expect(selectHtml).toContain('aria-expanded="true"');
        expect(selectHtml).toContain('role="listbox"');
        expect(selectHtml).toContain("zw-popover is-open");
        expect(selectHtml).toContain('role="option"');
        expect(selectHtml).toContain('aria-selected="true"');
        expect(selectHtml).not.toMatch(/<select\b/i);

        const switchHtml = renderCustomSwitch({
            id: "switch-maintenance",
            checked: true,
            label: "Maintenance Mode",
        });
        expect(switchHtml).toContain('role="switch"');
        expect(switchHtml).toContain('aria-checked="true"');
        expect(switchHtml).toContain("zw-switch-thumb");
        expect(switchHtml).not.toMatch(/<input/i);

        const pillsHtml = renderPillGroup({
            value: "ALL",
            action: "order-filter",
            options: [
                { value: "ALL", label: "All" },
                { value: "FAILED", label: "Failed" },
            ],
        });
        expect(pillsHtml).toContain('aria-pressed="true"');
        expect(pillsHtml).toContain('aria-pressed="false"');
    });

    it("renders Orders Master-Detail and all 4 Store sub-tab views cleanly", async () => {
        const { renderOrdersView, countOrdersNeedingAction } = await import("../src/app/views/orders.js");
        const { buildStorefrontShareUrl, renderStoreView } = await import("../src/app/views/store.js");

        const sampleOrders = [
            {
                id: "ORD-TEST0001",
                platform: "web",
                platformUserId: "web-guest",
                gamertag: "Steve99",
                itemName: "Hive+ Rank",
                tokenCost: 11,
                uniqueCode: 124,
                totalNominal: 79124,
                status: "FAILED",
                failureReason: "Gamertag not found",
                initialFailureReason: "Gamertag not found",
                initialFailedAt: "2026-12-14T09:01:30.000Z",
                paidAt: "2026-12-14T09:01:00.000Z",
                giftingStartedAt: "2026-12-14T09:01:05.000Z",
                retryHistory: [
                    { type: "PAID", at: "2026-12-14T09:01:00.000Z", actor: "SYSTEM" },
                    { type: "FAILED", at: "2026-12-14T09:01:30.000Z", actor: "SYSTEM", reason: "Gamertag not found" },
                ],
                createdAt: "2026-12-14T09:00:00.000Z",
            },
            {
                id: "ORD-TEST0002",
                platform: "whatsapp",
                platformUserId: "628123",
                gamertag: "Alex42",
                itemName: "Endolotl Pet",
                tokenCost: 5,
                uniqueCode: 55,
                totalNominal: 35055,
                status: "CANCELLED",
                refundRequestedAt: "2026-12-14T08:00:00.000Z",
                refundRequestedReason: "Buyer requested refund",
                createdAt: "2026-12-14T07:50:00.000Z",
            },
            {
                id: "ORD-TEST0003",
                platform: "web",
                platformUserId: "web-guest",
                gamertag: "FixedTag",
                itemName: "Ultimate Rank",
                tokenCost: 15,
                uniqueCode: 77,
                totalNominal: 168077,
                status: "SUCCESS",
                failureReason: null,
                initialFailureReason: "Player TypoTag not found",
                initialFailedAt: "2026-12-14T09:10:00.000Z",
                paidAt: "2026-12-14T09:09:00.000Z",
                giftingStartedAt: "2026-12-14T09:12:05.000Z",
                completedAt: "2026-12-14T09:12:34.000Z",
                fulfilledAccountGamertag: "ZwushGift01",
                retryHistory: [
                    { type: "FAILED", at: "2026-12-14T09:10:00.000Z", actor: "SYSTEM", reason: "Player TypoTag not found" },
                    { type: "GAMERTAG_UPDATED", at: "2026-12-14T09:12:00.000Z", actor: "ADMIN", fromGamertag: "TypoTag", toGamertag: "FixedTag" },
                    { type: "COMPLETED", at: "2026-12-14T09:12:34.000Z", actor: "SYSTEM", accountGamertag: "ZwushGift01" },
                ],
                createdAt: "2026-12-14T09:08:00.000Z",
            },
        ];

        expect(countOrdersNeedingAction(sampleOrders)).toBe(2);

        const ordersHtml = renderOrdersView({
            state: {
                orders: sampleOrders,
                orderFilter: "ALL",
                orderSort: "NEEDS_FIRST",
                orderSearch: "",
                selectedOrderId: "ORD-TEST0001",
                orderActionSilent: false,
            },
        });
        expect(ordersHtml).toContain("Success Rate");
        expect(ordersHtml).toContain("Avg Order Value");
        expect(ordersHtml).toContain("Order Lifecycle Timeline");
        expect(ordersHtml).toContain("Paid At");
        expect(ordersHtml).toContain("Gifting");
        expect(ordersHtml).toContain("Completed At");
        expect(ordersHtml).toContain("Initial Failure:");
        expect(ordersHtml).toContain("RETRIED");
        expect(ordersHtml).toContain("ORD-TEST0001");
        expect(ordersHtml).toContain("Edit Gamertag");
        expect(ordersHtml).toContain("Retry Gift");
        expect(ordersHtml).toContain("Mark Refunded");
        expect(ordersHtml).toContain("Inspect &amp; Act");
        expect(ordersHtml).not.toMatch(/<select\b/i);

        const baseStoreState = {
            accounts: [
                {
                    id: "acc-dyn-1",
                    gamertag: "DynamicBot99",
                    status: "ACTIVE",
                    tokenBalance: 42,
                    costumeTokens: 5,
                    lastSyncedAt: "2026-12-14T09:00:00.000Z",
                },
            ],
            accountsSummary: { totalTokens: 42, totalCostumeTokens: 5, archivedCount: 0 },
            showArchivedAccounts: false,
            maintenance: { active: true, source: "manual", reason: "Scheduled check" },
            globalDiscount: 15,
            vouchers: [{ code: "ZWUSH15", discountType: "PERCENT", discountValue: 15, usedCount: 1, maxUses: 10, active: true }],
            banners: [{ id: "ban-1", title: "Promo Hero", sortOrder: 0, actionType: "NONE", enabled: true }],
            serverLogs: [{ id: 1, timestamp: "2026-12-27T10:00:00.000Z", level: "info", message: "[Worker] Ready" }],
            catalogItems: [{ id: "it-1", name: "Hive+ Rank", categoryId: "rank", tokenCost: 11 }],
            vapid: { configured: true, publicKey: "BEl..." },
            pushSubscriptions: [],
            localPushEndpoint: null,
        };

        const storeCatalogHtml = renderStoreView({ state: { ...baseStoreState, storeSubTab: "catalog" } });
        expect(storeCatalogHtml).toContain("DynamicBot99");
        expect(storeCatalogHtml).toContain("Archive");
        expect(storeCatalogHtml).toContain("Ban");
        expect(storeCatalogHtml).not.toMatch(/<select\b/i);

        const storePromosHtml = renderStoreView({ state: { ...baseStoreState, storeSubTab: "promos" } });
        expect(storePromosHtml).toContain("ZWUSH15");
        expect(storePromosHtml).toContain("Storefront Link Generator");
        expect(storePromosHtml).toContain('id="lg-url-preview"');
        expect(storePromosHtml).toContain("https://zwush.store/?item=Hive%2B+Rank");
        expect(storePromosHtml).toContain('data-copy-store-url="https://zwush.store/?voucher=ZWUSH15"');
        expect(storePromosHtml).not.toContain('data-copy-store-url="https://zwush.store/?featured=1"');
        expect(storePromosHtml).toContain('data-copy-store-url="https://zwush.store/?banner=ban-1"');
        expect(storePromosHtml).not.toMatch(/<select\b/i);

        const storeControlsHtml = renderStoreView({ state: { ...baseStoreState, storeSubTab: "controls" } });
        expect(storeControlsHtml).toContain("Store Controls");
        expect(storeControlsHtml).not.toMatch(/<select\b/i);

        const storeSystemHtml = renderStoreView({ state: { ...baseStoreState, storeSubTab: "system" } });
        expect(storeSystemHtml).toContain("Live Server Logs (zwush-core)");
        expect(storeSystemHtml).toContain("[Worker] Ready");
        expect(storeSystemHtml).toContain("Update Admin PIN");
        expect(storeSystemHtml).toContain("Send Test Push Notification");
        expect(storeSystemHtml).not.toMatch(/<select\b/i);
        expect(storeSystemHtml).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);

        expect(
            buildStorefrontShareUrl({
                targetMode: "ITEM",
                itemName: "Hive+ Rank",
                voucherCode: " zwush15! ",
                openCheckout: true,
            })
        ).toBe("https://zwush.store/?item=Hive%2B+Rank&voucher=ZWUSH15&checkout=1");
        expect(buildStorefrontShareUrl({ targetMode: "BANNER", bannerId: "ban-2" })).toBe(
            "https://zwush.store/?banner=ban-2"
        );
        expect(
            buildStorefrontShareUrl({
                targetMode: "CATEGORY",
                category: "rank",
                searchQuery: "ultimate",
                sort: "price-asc",
            })
        ).toBe("https://zwush.store/?category=rank&q=ultimate&sort=price-asc");
        expect(
            buildStorefrontShareUrl({
                targetMode: "VOUCHER_ONLY",
                voucherCode: "vip_20",
                openCheckout: true,
            })
        ).toBe("https://zwush.store/?voucher=VIP_20");
        expect(buildStorefrontShareUrl({ targetMode: "EVENT_SALE" })).toBe(
            "https://zwush.store/?event=sale"
        );
        expect(
            buildStorefrontShareUrl({
                targetMode: "EVENT_SALE",
                voucherCode: "hemat10",
            })
        ).toBe("https://zwush.store/?event=sale&voucher=HEMAT10");
    });

    it("renders PIN lock view with centered dot indicator, symmetrical keypad, SVG backspace, and hidden error slot", async () => {
        const { renderPinLockView, renderPinDotsHtml } = await import("../src/app/main.js");
        const pinHtml = renderPinLockView();

        expect(pinHtml).toContain('id="pin-lock-view"');
        expect(pinHtml).toContain('id="pin-dots"');
        expect(pinHtml.match(/width:12px;height:12px;flex-shrink:0;/g)?.length).toBe(4);
        expect(renderPinDotsHtml(0).match(/background:transparent;/g)?.length).toBe(4);
        expect(renderPinDotsHtml(4).match(/background:var\(--accent\);/g)?.length).toBe(4);
        expect(renderPinDotsHtml(6).match(/background:var\(--accent\);/g)?.length).toBe(6);
        expect(pinHtml).toContain('id="pin-error-slot" style="display:none;"');
        expect(pinHtml).toContain("grid-template-columns:repeat(3,minmax(0,1fr));");
        expect(pinHtml).toContain('data-pin-key="Back"');
        expect(pinHtml).toContain("<svg");
        expect(pinHtml).not.toContain("⌫");
        expect(pinHtml).not.toMatch(/<select\b/i);
        expect(pinHtml).not.toMatch(/<input[^>]*type\s*=\s*["']?(checkbox|range)\b/i);
    });
});

describe("zwush-admin apiFetch auth & error handling", () => {
    it("triggers onUnauthorized on 401 and skips it when skipAuthRedirect is true", async () => {
        const { apiFetch, setUnauthorizedHandler } = await import("../src/app/api.js");
        let unauthorizedCalls = 0;
        setUnauthorizedHandler(() => {
            unauthorizedCalls += 1;
        });

        let capturedInit: RequestInit | undefined;
        const fakeUnauthorizedFetch = async (_url: string, init?: RequestInit) => {
            capturedInit = init;
            return new Response(
                JSON.stringify({ success: false, code: "ADMIN_SESSION_REQUIRED", message: "Admin PIN session required" }),
                { status: 401, headers: { "Content-Type": "application/json" } }
            );
        };

        await expect(
            apiFetch("/api/orders", {
                method: "POST",
                body: { test: true },
                fetcher: fakeUnauthorizedFetch as typeof fetch,
            })
        ).rejects.toThrow("Admin PIN session required");

        expect(capturedInit?.credentials).toBe("same-origin");
        expect(new Headers(capturedInit?.headers).get("Content-Type")).toBe("application/json");
        expect(unauthorizedCalls).toBe(1);

        await expect(
            apiFetch("/api/admin/auth/login", {
                method: "POST",
                body: { pin: "0000" },
                skipAuthRedirect: true,
                fetcher: fakeUnauthorizedFetch as typeof fetch,
            })
        ).rejects.toThrow("Admin PIN session required");
        expect(unauthorizedCalls).toBe(1);

        const fakeOkFetch = async () =>
            new Response(JSON.stringify({ success: true, authenticated: true }), {
                status: 200,
                headers: { "Content-Type": "application/json" },
            });
        const okRes = await apiFetch("/api/admin/auth/session", {
            fetcher: fakeOkFetch as typeof fetch,
        });
        expect(okRes.authenticated).toBe(true);

        setUnauthorizedHandler(null);
    });
});
