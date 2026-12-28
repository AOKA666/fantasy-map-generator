const PAGES = new Set(["/", "/privacy", "/terms", "/contact", "/world-map-generator", "/continent-map-generator", "/island-map-generator", "/dnd-map-generator", "/robots.txt", "/sitemap.xml"]);

const FORBIDDEN = new Set([
  "/pricing",
  "/login",
  "/signup",
  "/checkout",
  "/account",
  "/cookies",
  "/refund",
]);

function withPreviewHeaders(response, status) {
  const headers = new Headers(response.headers);
  headers.delete("location");
  headers.set("x-robots-tag", "noindex, nofollow");
  headers.set("x-fmg-payments-enabled", "false");
  headers.set("x-fmg-preview", "true");
  headers.set("cache-control", "no-store, max-age=0");
  const type = headers.get("content-type") || "";
  if (status === 200 && type.includes("text/html") === false && headers.get("content-type") == null) {
    headers.set("content-type", "text/html; charset=utf-8");
  }
  return new Response(response.body, {
    status: status ?? response.status,
    statusText: status === 404 ? "Not Found" : response.statusText,
    headers,
  });
}

async function notFound(env, url, request) {
  const page = await env.ASSETS.fetch(new Request(new URL("/404.html", url), request));
  // /404.html may redirect to /404, which is the extensionless 404 page.
  if (page.status >= 300 && page.status < 400) {
    const loc = page.headers.get("location") || "/404";
    const followed = await env.ASSETS.fetch(new Request(new URL(loc, url), request));
    return withPreviewHeaders(followed, 404);
  }
  return withPreviewHeaders(page, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ error: "no_business_api" }), {
        status: 404,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "x-robots-tag": "noindex, nofollow",
          "x-fmg-payments-enabled": "false",
          "x-fmg-preview": "true",
        },
      });
    }

    if (pathname.length > 1 && pathname.endsWith("/")) {
      url.pathname = pathname.slice(0, -1);
      return Response.redirect(url.toString(), 301);
    }

    if (FORBIDDEN.has(pathname)) {
      return notFound(env, url, request);
    }

    if (PAGES.has(pathname) || pathname.startsWith("/css/") || pathname.startsWith("/js/") || pathname.startsWith("/assets/") || pathname.startsWith("/fonts/")) {
      const asset = await env.ASSETS.fetch(request);
      if (asset.status === 404) return notFound(env, url, request);
      return withPreviewHeaders(asset);
    }

    return notFound(env, url, request);
  },
};
