import { onRequest } from "./functions/api/[[path]]";

interface WorkerEnv {
    CORE_API_URL: string;
    WEBHOOK_SECRET: string;
    ASSETS: {
        fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
    };
}

interface WorkerExecutionContext {
    waitUntil(promise: Promise<unknown>): void;
}

export default {
    async fetch(
        request: Request,
        env: WorkerEnv,
        ctx?: WorkerExecutionContext
    ): Promise<Response> {
        const url = new URL(request.url);

        if (url.pathname.startsWith("/api/")) {
            return onRequest({
                request,
                env,
                waitUntil: ctx ? (promise: Promise<unknown>) => ctx.waitUntil(promise) : undefined,
            });
        }

        return env.ASSETS.fetch(request);
    },
};
