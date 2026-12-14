const ADMIN_CHANNEL = "zwush-admin";

self.addEventListener("install", () => {
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(self.clients.claim());
});

function parsePushPayload(event) {
    if (!event.data) {
        return {};
    }
    try {
        const parsed = event.data.json();
        return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
        try {
            const text = event.data.text();
            return text ? { body: text } : {};
        } catch {
            return {};
        }
    }
}

function broadcastPushEvent(message) {
    if (typeof BroadcastChannel === "undefined") {
        return;
    }
    try {
        const channel = new BroadcastChannel(ADMIN_CHANNEL);
        channel.postMessage(message);
        channel.close();
    } catch {
        // Ignore BroadcastChannel errors in restricted contexts
    }
}

self.addEventListener("push", (event) => {
    const payload = parsePushPayload(event);
    const title = payload.title || "Zwush Vault Admin";
    const body = payload.body || "";
    const targetUrl = payload.url || "/";
    const orderId = payload.orderId || null;

    const notificationOptions = {
        body,
        icon: payload.icon || "/assets/icon-192.png",
        badge: payload.badge || "/assets/icon-192.png",
        tag: payload.tag || (orderId ? `zwush-order-${orderId}` : "zwush-admin-alert"),
        renotify: true,
        data: {
            url: targetUrl,
            orderId,
            eventType: payload.eventType || null,
        },
    };

    broadcastPushEvent({
        type: "ZWUSH_PUSH_EVENT",
        orderId,
        eventType: payload.eventType || null,
        title,
        body,
        url: targetUrl,
    });

    event.waitUntil(self.registration.showNotification(title, notificationOptions));
});

self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    const targetUrl = event.notification?.data?.url || "/";
    const resolvedUrl = new URL(targetUrl, self.location.origin).href;

    event.waitUntil(
        self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(async (clientList) => {
            for (const client of clientList) {
                if (!client.url.startsWith(self.location.origin)) {
                    continue;
                }
                if ("focus" in client) {
                    await client.focus();
                }
                if ("navigate" in client && client.url !== resolvedUrl) {
                    try {
                        await client.navigate(resolvedUrl);
                    } catch {
                        client.postMessage({ type: "ZWUSH_NAVIGATE", url: targetUrl });
                    }
                } else {
                    client.postMessage({ type: "ZWUSH_NAVIGATE", url: targetUrl });
                }
                return client;
            }
            if (self.clients.openWindow) {
                return self.clients.openWindow(resolvedUrl);
            }
            return undefined;
        })
    );
});
