import path from "node:path";
import { PAGE_CSP, proxyAdminApiRequest, withSecurityHeaders } from "./lib/proxy";

const PUBLIC_DIR = path.resolve(import.meta.dir, "public");
const PORT = Number(process.env.PORT || 4322);
const CORE_API_URL = (process.env.CORE_API_URL || "https://zwush.ihsanharh.com").replace(/\/$/, "");
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || "";
const TRUST_PROXY = process.env.TRUST_PROXY === "true";
const COMPRESSIBLE_EXTS = new Set([".html", ".css", ".js", ".svg", ".json", ".xml", ".txt", ".webmanifest"]);

const MIME_TYPES: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".json": "application/json; charset=utf-8",
    ".xml": "application/xml; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".ico": "image/x-icon",
};

async function serveStaticFile(req: Request, filePath: string, cacheControl: string): Promise<Response> {
    const file = Bun.file(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    const headers = withSecurityHeaders(
        new Headers({
            "Content-Type": contentType,
            "Cache-Control": cacheControl,
        }),
        ext === ".html" ? { csp: PAGE_CSP } : undefined
    );

    const acceptEncoding = req.headers.get("Accept-Encoding") || "";
    if (COMPRESSIBLE_EXTS.has(ext) && acceptEncoding.includes("gzip")) {
        const raw = new Uint8Array(await file.arrayBuffer());
        if (raw.byteLength >= 1024) {
            const gz = Bun.gzipSync(raw);
            headers.set("Content-Encoding", "gzip");
            headers.set("Vary", "Accept-Encoding");
            return new Response(gz, { headers });
        }
        return new Response(raw, { headers });
    }

    return new Response(file, { headers });
}

function resolveClientIp(req: Request, serverRef: { requestIP(req: Request): { address: string } | null }): string {
    if (TRUST_PROXY) {
        const cfIp = req.headers.get("CF-Connecting-IP");
        if (cfIp) return cfIp.trim();
        const xff = req.headers.get("X-Forwarded-For");
        if (xff) return xff.split(",")[0].trim();
    }
    return serverRef.requestIP(req)?.address || "127.0.0.1";
}

const server = Bun.serve({
    port: PORT,
    async fetch(req, srv) {
        const url = new URL(req.url);

        if (url.pathname.startsWith("/api/")) {
            return proxyAdminApiRequest({
                request: req,
                baseUrl: CORE_API_URL,
                webhookSecret: WEBHOOK_SECRET,
                clientIp: resolveClientIp(req, srv),
            });
        }

        let relPath: string;
        try {
            relPath = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
        } catch {
            return new Response("Bad Request", { status: 400, headers: withSecurityHeaders() });
        }

        const safePath = path.normalize(path.join(PUBLIC_DIR, relPath));
        if (safePath !== PUBLIC_DIR && !safePath.startsWith(PUBLIC_DIR + path.sep)) {
            return new Response("Forbidden", { status: 403, headers: withSecurityHeaders() });
        }
        if (path.basename(safePath) === "_headers") {
            return new Response("Not Found", { status: 404, headers: withSecurityHeaders() });
        }

        const file = Bun.file(safePath);
        if (await file.exists()) {
            const ext = path.extname(safePath).toLowerCase();
            const isSw = path.basename(safePath) === "sw.js";
            const isVersionedAsset = Boolean(url.searchParams.get("v")) && (ext === ".css" || ext === ".js");
            const cacheControl =
                ext === ".html" || isSw
                    ? "no-cache"
                    : isVersionedAsset
                    ? "public, max-age=604800, stale-while-revalidate=86400"
                    : ext === ".css" || ext === ".js"
                    ? "no-cache"
                    : "public, max-age=86400";
            return serveStaticFile(req, safePath, cacheControl);
        }

        const indexFile = Bun.file(path.join(PUBLIC_DIR, "index.html"));
        if (await indexFile.exists()) {
            return serveStaticFile(req, path.join(PUBLIC_DIR, "index.html"), "no-cache");
        }

        return new Response("Not Found", { status: 404, headers: withSecurityHeaders() });
    },
});

console.log(`[zwush-admin] Listening at http://localhost:${server.port} (upstream: ${CORE_API_URL})`);
