import { onRequestPost as leadsPost } from "../functions/api/leads";
import { onRequestPost as authDemoPost } from "../functions/api/auth-demo";
import { onRequestGet as posProductsGet } from "../functions/api/pos/products";
import { onRequestPost as posCheckoutPost } from "../functions/api/pos/checkout";

interface Env {
  DB: D1Database;
  ASSETS: Fetcher;
  DEMO_USERNAME?: string;
  DEMO_PASSWORD?: string;
}

type Handler = (ctx: any) => Promise<Response> | Response;

const routes: Record<string, Partial<Record<string, Handler>>> = {
  "/api/leads": { POST: leadsPost },
  "/api/auth-demo": { POST: authDemoPost },
  "/api/pos/products": { GET: posProductsGet },
  "/api/pos/checkout": { POST: posCheckoutPost },
};

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      const path = url.pathname.replace(/\/+$/, "");
      const route = routes[path];
      if (!route) {
        return Response.json({ success: false, message: "Not found" }, { status: 404 });
      }
      const handler = route[request.method];
      if (!handler) {
        return Response.json({ success: false, message: "Method not allowed" }, { status: 405 });
      }
      return handler({ request, env, waitUntil: ctx.waitUntil.bind(ctx), params: {} });
    }

    return env.ASSETS.fetch(request);
  },
};
