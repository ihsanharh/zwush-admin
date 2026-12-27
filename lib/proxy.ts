export const MAX_PROXY_BODY_BYTES = 8 * 1024 * 1024;
export const DEFAULT_PROXY_TIMEOUT_MS = 20_000;
export const LONG_PROXY_TIMEOUT_MS = 90_000;

/**
 * Returns the upstream fetch timeout for the target pathname (extended for long-running gibot/marketplace endpoints).
 */
export function getProxyTimeoutMs(pathname: string): number {
    if (
        pathname === "/api/accounts/login" ||
        pathname === "/api/accounts/refresh-all" ||
        /^\/api\/accounts\/[^/]+\/refresh$/.test(pathname) ||
        pathname === "/api/catalog/sync-marketplace"
    ) {
        return LONG_PROXY_TIMEOUT_MS;
    }
    return DEFAULT_PROXY_TIMEOUT_MS;
}

export const PAGE_CSP = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob: https:",
    "connect-src 'self'",
    "manifest-src 'self'",
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
].join("; ");

export const API_CSP = "default-src 'none'; frame-ancestors 'none'";

const ALLOWED_METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);

const SAFE_RESPONSE_HEADERS = [
    "content-type",
    "content-length",
    "etag",
    "last-modified",
    "retry-after",
    "content-disposition",
    "vary",
];

/**
 * Applies standard security headers and an optional Content-Security-Policy header.
 */
export function withSecurityHeaders(
    headers: Headers = new Headers(),
    options?: { csp?: string }
): Headers {
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("X-Frame-Options", "DENY");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
    if (options?.csp) {
        headers.set("Content-Security-Policy", options.csp);
    }
    return headers;
}

function hasUnsafePathSequence(pathname: string): boolean {
    if (
        pathname.includes("..") ||
        pathname.includes("//") ||
        pathname.includes("\\") ||
        /%2f|%5c|%00/i.test(pathname) ||
        /[\x00-\x1f\x7f]/.test(pathname)
    ) {
        return true;
    }

    let decoded: string;
    try {
        decoded = decodeURIComponent(pathname);
    } catch {
        return true;
    }

    return (
        decoded.includes("..") ||
        decoded.includes("\\") ||
        /[\x00-\x1f\x7f]/.test(decoded)
    );
}

function matchesPrefixRoute(pathname: string, prefix: string): boolean {
    return pathname === prefix || (pathname.startsWith(prefix + "/") && pathname.length > prefix.length + 1);
}

/**
 * Checks whether an HTTP method and path are on the strict admin BFF proxy allowlist.
 */
export function isAllowedAdminProxyRoute(method: string, pathname: string): boolean {
    const normalizedMethod = method.toUpperCase();
    if (!ALLOWED_METHODS.has(normalizedMethod)) {
        return false;
    }
    if (hasUnsafePathSequence(pathname)) {
        return false;
    }

    if (pathname.startsWith("/api/admin/") && pathname.length > "/api/admin/".length) {
        return true;
    }
    if (matchesPrefixRoute(pathname, "/api/orders")) {
        return true;
    }
    if (matchesPrefixRoute(pathname, "/api/accounts")) {
        return true;
    }
    if (matchesPrefixRoute(pathname, "/api/vouchers")) {
        return true;
    }
    if (matchesPrefixRoute(pathname, "/api/banners")) {
        return true;
    }
    if (matchesPrefixRoute(pathname, "/api/featured")) {
        return true;
    }
    if (pathname === "/api/catalog" || /^\/api\/catalog\/sync(?:-[A-Za-z0-9-]+)?$/.test(pathname)) {
        return true;
    }
    if (
        normalizedMethod === "GET" &&
        /^\/api\/catalog\/(items|minecoins)\/[A-Za-z0-9._-]{1,128}\/image$/.test(pathname)
    ) {
        return true;
    }
    if (pathname === "/api/bot/balance") {
        return normalizedMethod === "GET";
    }
    if (pathname === "/api/stats/public") {
        return normalizedMethod === "GET";
    }
    if (pathname.startsWith("/api/pricing/") && pathname.length > "/api/pricing/".length) {
        return normalizedMethod === "GET";
    }

    return false;
}

/**
 * Copies allowed response headers and forwards upstream Set-Cookie headers cleanly.
 */
export function buildAdminUpstreamResponseHeaders(upstreamHeaders: Headers): Headers {
    const outHeaders = new Headers();
    for (const name of SAFE_RESPONSE_HEADERS) {
        const val = upstreamHeaders.get(name);
        if (val !== null) {
            outHeaders.set(name, val);
        }
    }

    const headersWithSetCookie = upstreamHeaders as Headers & { getSetCookie?: () => string[] };
    const setCookies =
        typeof headersWithSetCookie.getSetCookie === "function"
            ? headersWithSetCookie.getSetCookie()
            : [];

    if (setCookies.length > 0) {
        for (const cookie of setCookies) {
            outHeaders.append("Set-Cookie", cookie);
        }
    } else {
        const singleSetCookie = upstreamHeaders.get("Set-Cookie");
        if (singleSetCookie) {
            outHeaders.append("Set-Cookie", singleSetCookie);
        }
    }

    outHeaders.delete("X-Webhook-Secret");
    withSecurityHeaders(outHeaders, { csp: API_CSP });
    outHeaders.set("Cache-Control", "no-store");
    return outHeaders;
}

export interface AdminProxyRequestOptions {
    request: Request;
    baseUrl: string;
    webhookSecret: string;
    clientIp?: string | null;
    fetcher?: typeof fetch;
}

function jsonError(status: number, code: string, message: string): Response {
    const headers = withSecurityHeaders(
        new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store" }),
        { csp: API_CSP }
    );
    headers.delete("X-Webhook-Secret");
    return new Response(JSON.stringify({ success: false, code, message }), {
        status,
        headers,
    });
}

/**
 * Proxies an allowlisted admin API request to zwush-core, injecting X-Admin-Proxy: 1
 * and X-Webhook-Secret while forwarding Cookie / Set-Cookie headers cleanly.
 */
export async function proxyAdminApiRequest(options: AdminProxyRequestOptions): Promise<Response> {
    const { request, webhookSecret } = options;
    const url = new URL(request.url);

    if (!isAllowedAdminProxyRoute(request.method, url.pathname)) {
        return jsonError(403, "FORBIDDEN", "Route is not exposed on admin dashboard");
    }

    const baseUrl = (options.baseUrl || "").replace(/\/$/, "");
    if (!baseUrl) {
        return jsonError(500, "CONFIG_ERROR", "CORE_API_URL environment variable is not configured");
    }
    if (!webhookSecret || !webhookSecret.trim()) {
        return jsonError(500, "CONFIG_ERROR", "WEBHOOK_SECRET environment variable is not configured");
    }

    let requestBody: ArrayBuffer | undefined;
    if (request.method !== "GET" && request.method !== "HEAD") {
        const declaredLen = Number(request.headers.get("Content-Length"));
        if (Number.isFinite(declaredLen) && declaredLen > MAX_PROXY_BODY_BYTES) {
            return jsonError(413, "PAYLOAD_TOO_LARGE", "Request body exceeds allowed size");
        }
        requestBody = await request.arrayBuffer();
        if (requestBody.byteLength > MAX_PROXY_BODY_BYTES) {
            return jsonError(413, "PAYLOAD_TOO_LARGE", "Request body exceeds allowed size");
        }
    }

    const forwardHeaders = new Headers();
    const cookieHeader = request.headers.get("Cookie");
    if (cookieHeader) forwardHeaders.set("Cookie", cookieHeader);
    const contentType = request.headers.get("Content-Type");
    if (contentType) forwardHeaders.set("Content-Type", contentType);
    const acceptHeader = request.headers.get("Accept");
    if (acceptHeader) forwardHeaders.set("Accept", acceptHeader);
    if (options.clientIp) forwardHeaders.set("CF-Connecting-IP", options.clientIp);

    // Overwrite any client-spoofed internal headers unconditionally.
    forwardHeaders.set("X-Admin-Proxy", "1");
    forwardHeaders.set("X-Webhook-Secret", webhookSecret);

    const doFetch = options.fetcher ?? fetch;
    try {
        const upstreamRes = await doFetch(`${baseUrl}${url.pathname}${url.search}`, {
            method: request.method,
            headers: forwardHeaders,
            body: requestBody,
            signal: AbortSignal.timeout(getProxyTimeoutMs(url.pathname)),
        });

        const outHeaders = buildAdminUpstreamResponseHeaders(upstreamRes.headers);
        return new Response(upstreamRes.body, {
            status: upstreamRes.status,
            headers: outHeaders,
        });
    } catch {
        return jsonError(502, "UPSTREAM_UNAVAILABLE", "Backend store service is currently unreachable");
    }
}
