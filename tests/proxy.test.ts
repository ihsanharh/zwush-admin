import { describe, it, expect } from "bun:test";
import {
    DEFAULT_PROXY_TIMEOUT_MS,
    LONG_PROXY_TIMEOUT_MS,
    MAX_PROXY_BODY_BYTES,
    PAGE_CSP,
    getProxyTimeoutMs,
    isAllowedAdminProxyRoute,
    proxyAdminApiRequest,
} from "../lib/proxy";
import { onRequest } from "../functions/api/[[path]]";
import worker from "../worker";

describe("zwush-admin BFF proxy allowlist & security headers", () => {
    it("allows admin auth, push, finance, ledger, maintenance, orders, accounts, vouchers, banners, and catalog sync", () => {
        expect(isAllowedAdminProxyRoute("POST", "/api/admin/auth/login")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin/auth/session")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/admin/auth/logout")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/admin/auth/change-pin")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin/finance/summary")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/admin/ledger")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin/maintenance")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/admin/maintenance")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin/push/vapid-public-key")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/admin/push/subscribe")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/orders")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/orders/ORD-123/update-gamertag")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/accounts")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/accounts/acc1/ban")).toBe(true);
        expect(isAllowedAdminProxyRoute("PATCH", "/api/accounts/acc1")).toBe(true);
        expect(isAllowedAdminProxyRoute("DELETE", "/api/accounts/acc1")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/vouchers")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/vouchers")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/banners/admin")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/banners")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin/logs")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/admin/logs/clear")).toBe(true);
        expect(isAllowedAdminProxyRoute("PUT", "/api/featured")).toBe(false);
        expect(isAllowedAdminProxyRoute("PATCH", "/api/featured/toggle")).toBe(false);
        expect(isAllowedAdminProxyRoute("GET", "/api/catalog")).toBe(true);
        expect(isAllowedAdminProxyRoute("POST", "/api/catalog/sync-marketplace")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/bot/balance")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/stats/public")).toBe(true);
        expect(isAllowedAdminProxyRoute("GET", "/api/pricing/rates")).toBe(true);

        expect(isAllowedAdminProxyRoute("POST", "/api/webhook/gopay")).toBe(false);
        expect(isAllowedAdminProxyRoute("GET", "/api/users/123")).toBe(false);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin/../secret")).toBe(false);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin//secret")).toBe(false);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin\\secret")).toBe(false);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin/%2fsecret")).toBe(false);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin/%5csecret")).toBe(false);
        expect(isAllowedAdminProxyRoute("GET", "/api/admin/\x00secret")).toBe(false);
    });

    it("injects X-Webhook-Secret and X-Admin-Proxy: 1 and forwards Cookie/Set-Cookie", async () => {
        let capturedHeaders: Headers | null = null;
        let capturedUrl = "";
        const fakeFetch = async (url: string, init?: RequestInit) => {
            capturedUrl = url;
            capturedHeaders = new Headers(init?.headers);
            return new Response(JSON.stringify({ success: true }), {
                status: 200,
                headers: {
                    "Content-Type": "application/json",
                    "Set-Cookie": "zwush_admin_session=abc; HttpOnly; Path=/",
                    "X-Powered-By": "leak",
                    "X-Webhook-Secret": "upstream_leak",
                },
            });
        };

        const req = new Request("https://dash-ihfeuba.zwush.store/api/admin/auth/session?fresh=1", {
            method: "GET",
            headers: {
                Cookie: "zwush_admin_session=xyz",
                Accept: "application/json",
                "X-Webhook-Secret": "spoofed_secret",
                "X-Admin-Proxy": "0",
            },
        });
        const res = await proxyAdminApiRequest({
            request: req,
            baseUrl: "https://zwush.ihsanharh.com",
            webhookSecret: "top_secret",
            fetcher: fakeFetch as typeof fetch,
        });

        expect(capturedUrl).toBe("https://zwush.ihsanharh.com/api/admin/auth/session?fresh=1");
        expect(capturedHeaders?.get("X-Webhook-Secret")).toBe("top_secret");
        expect(capturedHeaders?.get("X-Admin-Proxy")).toBe("1");
        expect(capturedHeaders?.get("Cookie")).toBe("zwush_admin_session=xyz");
        expect(capturedHeaders?.get("Accept")).toBe("application/json");
        expect(res.headers.get("Set-Cookie")).toContain("zwush_admin_session=abc");
        expect(res.headers.get("X-Powered-By")).toBeNull();
        expect(res.headers.get("X-Webhook-Secret")).toBeNull();
        expect(res.headers.get("Cache-Control")).toBe("no-store");
        expect(res.headers.get("X-Frame-Options")).toBe("DENY");
        expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
        expect(res.headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    });

    it("forwards multiple Set-Cookie headers cleanly", async () => {
        const fakeFetch = async () => {
            const headers = new Headers({ "Content-Type": "application/json" });
            headers.append("Set-Cookie", "zwush_admin_session=abc; HttpOnly; Path=/");
            headers.append("Set-Cookie", "zwush_prefs=dark; Path=/");
            return new Response(JSON.stringify({ success: true }), { status: 200, headers });
        };

        const req = new Request("https://dash-ihfeuba.zwush.store/api/admin/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pin: "1234" }),
        });
        const res = await proxyAdminApiRequest({
            request: req,
            baseUrl: "https://zwush.ihsanharh.com",
            webhookSecret: "top_secret",
            fetcher: fakeFetch as typeof fetch,
        });

        const setCookies = res.headers.getSetCookie();
        expect(setCookies.length).toBe(2);
        expect(setCookies[0]).toContain("zwush_admin_session=abc");
        expect(setCookies[1]).toContain("zwush_prefs=dark");
    });

    it("rejects disallowed routes with 403 and does not leak secret on errors", async () => {
        const req = new Request("https://dash-ihfeuba.zwush.store/api/webhook/gopay", {
            method: "POST",
        });
        const res = await proxyAdminApiRequest({
            request: req,
            baseUrl: "https://zwush.ihsanharh.com",
            webhookSecret: "top_secret",
        });
        expect(res.status).toBe(403);
        expect(res.headers.get("X-Webhook-Secret")).toBeNull();
        const body = await res.text();
        expect(body).not.toContain("top_secret");
    });

    it("returns 500 when WEBHOOK_SECRET or CORE_API_URL is missing", async () => {
        const req = new Request("https://dash-ihfeuba.zwush.store/api/admin/auth/session");
        const missingSecret = await proxyAdminApiRequest({
            request: req,
            baseUrl: "https://zwush.ihsanharh.com",
            webhookSecret: "",
        });
        expect(missingSecret.status).toBe(500);

        const missingBase = await proxyAdminApiRequest({
            request: req,
            baseUrl: "",
            webhookSecret: "top_secret",
        });
        expect(missingBase.status).toBe(500);
    });

    it("returns 502 without leaking secret when upstream fetch fails", async () => {
        const fakeFetch = async () => {
            throw new Error("ECONNREFUSED top_secret");
        };
        const req = new Request("https://dash-ihfeuba.zwush.store/api/orders");
        const res = await proxyAdminApiRequest({
            request: req,
            baseUrl: "https://zwush.ihsanharh.com",
            webhookSecret: "top_secret",
            fetcher: fakeFetch as typeof fetch,
        });
        expect(res.status).toBe(502);
        expect(res.headers.get("X-Webhook-Secret")).toBeNull();
        const body = await res.text();
        expect(body).not.toContain("top_secret");
    });

    it("rejects payloads exceeding MAX_PROXY_BODY_BYTES with 413 and sets expected PAGE_CSP directives", async () => {
        expect(PAGE_CSP).toContain("default-src 'self'");
        expect(PAGE_CSP).toContain("data:");
        expect(PAGE_CSP).toContain("https://fonts.googleapis.com");
        expect(PAGE_CSP).toContain("https://fonts.gstatic.com");

        const req = new Request("https://dash-ihfeuba.zwush.store/api/banners", {
            method: "POST",
            headers: { "Content-Length": String(MAX_PROXY_BODY_BYTES + 1) },
            body: "x",
        });
        const res = await proxyAdminApiRequest({
            request: req,
            baseUrl: "https://zwush.ihsanharh.com",
            webhookSecret: "top_secret",
        });
        expect(res.status).toBe(413);
    });

    it("Worker API handler delegates to proxyAdminApiRequest with env secrets", async () => {
        const res = await onRequest({
            request: new Request("https://dash-ihfeuba.zwush.store/api/webhook/gopay", { method: "POST" }),
            env: { CORE_API_URL: "https://zwush.ihsanharh.com", WEBHOOK_SECRET: "top_secret" },
        });
        expect(res.status).toBe(403);
    });

    it("Worker fetch routes API requests and delegates static assets", async () => {
        let assetUrl = "";
        const res = await worker.fetch(
            new Request("https://dash-ihfeuba.zwush.store/app.js"),
            {
                CORE_API_URL: "https://zwush.ihsanharh.com",
                WEBHOOK_SECRET: "top_secret",
                ASSETS: {
                    fetch: async (input: RequestInfo | URL) => {
                        assetUrl = input instanceof Request ? input.url : String(input);
                        return new Response("asset");
                    },
                },
            }
        );
        expect(assetUrl).toBe("https://dash-ihfeuba.zwush.store/app.js");
        expect(await res.text()).toBe("asset");
    });

    it("uses extended proxy timeout for slow gibot/marketplace endpoints and default timeout otherwise", () => {
        expect(getProxyTimeoutMs("/api/accounts/login")).toBe(LONG_PROXY_TIMEOUT_MS);
        expect(getProxyTimeoutMs("/api/accounts/refresh-all")).toBe(LONG_PROXY_TIMEOUT_MS);
        expect(getProxyTimeoutMs("/api/accounts/acc-123/refresh")).toBe(LONG_PROXY_TIMEOUT_MS);
        expect(getProxyTimeoutMs("/api/catalog/sync-marketplace")).toBe(LONG_PROXY_TIMEOUT_MS);
        expect(getProxyTimeoutMs("/api/orders")).toBe(DEFAULT_PROXY_TIMEOUT_MS);
        expect(getProxyTimeoutMs("/api/admin/finance/summary")).toBe(DEFAULT_PROXY_TIMEOUT_MS);
    });
});
