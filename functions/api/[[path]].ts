import { proxyAdminApiRequest } from "../../lib/proxy";

interface Env {
    CORE_API_URL: string;
    WEBHOOK_SECRET: string;
}

interface RequestContext {
    request: Request;
    env: Env;
    waitUntil?: (promise: Promise<unknown>) => void;
}

export const onRequest = async (context: RequestContext): Promise<Response> => {
    const { request, env } = context;

    return proxyAdminApiRequest({
        request,
        baseUrl: env.CORE_API_URL || "",
        webhookSecret: env.WEBHOOK_SECRET || "",
        clientIp: request.headers.get("CF-Connecting-IP"),
    });
};
