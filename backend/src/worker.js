/**
 * Cloudflare Worker stub — NOT deployed in this round.
 * MVP: no business API. Serves static assets + real 404.
 * Entitlement is a read-only constant (see entitlement.json).
 */
import entitlement from "../entitlement.json";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // No business API — refuse invented endpoints
    if (url.pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ error: "no_business_api", entitlement }), {
        status: 404,
        headers: { "content-type": "application/json; charset=utf-8" },
      });
    }

    // Trailing slash redirect (except root)
    if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
      url.pathname = url.pathname.slice(0, -1);
      return Response.redirect(url.toString(), 301);
    }

    if (env.ASSETS) {
      const res = await env.ASSETS.fetch(request);
      if (res.status !== 404) return res;
    }

    return new Response("Not Found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
