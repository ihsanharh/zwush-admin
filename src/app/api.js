let unauthorizedHandler = null;

/**
 * Registers a callback invoked whenever an API response returns HTTP 401 Unauthorized.
 */
export function setUnauthorizedHandler(handler) {
    unauthorizedHandler = typeof handler === "function" ? handler : null;
}

/**
 * Performs a same-origin JSON request through the BFF proxy, redirecting to the PIN lock
 * screen automatically on HTTP 401 unless skipAuthRedirect is set.
 */
export async function apiFetch(url, options = {}) {
    const {
        method = "GET",
        headers = {},
        body,
        skipAuthRedirect = false,
        fetcher = globalThis.fetch,
    } = options;

    const reqHeaders = new Headers(headers);
    if (!reqHeaders.has("Accept")) {
        reqHeaders.set("Accept", "application/json");
    }

    let serializedBody = body;
    const isPlainBody =
        body !== undefined &&
        body !== null &&
        typeof body === "object" &&
        !(body instanceof FormData) &&
        !(body instanceof ArrayBuffer) &&
        !ArrayBuffer.isView(body) &&
        !(body instanceof Blob);

    if (isPlainBody) {
        if (!reqHeaders.has("Content-Type")) {
            reqHeaders.set("Content-Type", "application/json");
        }
        serializedBody = JSON.stringify(body);
    }

    const res = await fetcher(url, {
        method,
        headers: reqHeaders,
        body: serializedBody,
        credentials: "same-origin",
    });

    const data = await res.json().catch(() => null);

    if (res.status === 401 && !skipAuthRedirect && unauthorizedHandler) {
        unauthorizedHandler(data);
    }

    if (!res.ok) {
        const message = (data && typeof data.message === "string" && data.message) || `Request failed (${res.status})`;
        const err = new Error(message);
        err.status = res.status;
        err.code = (data && data.code) || "HTTP_ERROR";
        err.data = data;
        throw err;
    }

    return data ?? {};
}

export function apiGet(url, options = {}) {
    return apiFetch(url, { ...options, method: "GET" });
}

export function apiPost(url, body, options = {}) {
    return apiFetch(url, { ...options, method: "POST", body });
}

export function apiPut(url, body, options = {}) {
    return apiFetch(url, { ...options, method: "PUT", body });
}

export function apiPatch(url, body, options = {}) {
    return apiFetch(url, { ...options, method: "PATCH", body });
}

export function apiDelete(url, options = {}) {
    return apiFetch(url, { ...options, method: "DELETE" });
}
