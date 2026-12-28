#!/usr/bin/env node
/**
 * Fantasy Map Generator — local static server
 * - Serves frontend/public
 * - Route contract: /, /privacy, /terms, /contact, /robots.txt, /sitemap.xml
 * - Trailing slash redirect; unknown paths => real 404 (404.html)
 * - No business API
 * - DO NOT deploy from this round
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import entitlement from "../entitlement.json" with { type: "json" };

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../../frontend/public");
const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || "127.0.0.1";

const ROUTES = {
  "/": "index.html",
  "/privacy": "privacy.html",
  "/terms": "terms.html",
  "/contact": "contact.html",
  "/world-map-generator": "world-map-generator.html",
  "/continent-map-generator": "continent-map-generator.html",
  "/island-map-generator": "island-map-generator.html",
  "/dnd-map-generator": "dnd-map-generator.html",
  "/robots.txt": "robots.txt",
  "/sitemap.xml": "sitemap.xml",
};

const FORBIDDEN = new Set([
  "/pricing",
  "/login",
  "/signup",
  "/checkout",
  "/account",
  "/cookies",
  "/refund",
]);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".map": "application/json; charset=utf-8",
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function sendFile(res, filePath, status = 200) {
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return send404(res);
  }
  const ext = path.extname(filePath).toLowerCase();
  const type = MIME[ext] || "application/octet-stream";
  const body = fs.readFileSync(filePath);
  send(res, status, body, {
    "content-type": type,
    "cache-control": ext === ".html" ? "no-cache" : "public, max-age=3600",
    "x-fmg-payments-enabled": String(entitlement.payments_enabled),
  });
}

function send404(res) {
  const p = path.join(ROOT, "404.html");
  if (fs.existsSync(p)) return sendFile(res, p, 404);
  send(res, 404, "Not Found", { "content-type": "text/plain; charset=utf-8" });
}

function safeJoin(root, reqPath) {
  const decoded = decodeURIComponent(reqPath.split("?")[0]);
  const cleaned = path.normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  const full = path.join(root, cleaned);
  if (!full.startsWith(root)) return null;
  return full;
}

const server = http.createServer((req, res) => {
  try {
    const host = req.headers.host || `${HOST}:${PORT}`;
    const url = new URL(req.url || "/", `http://${host}`);
    let pathname = url.pathname;

    // No business API
    if (pathname.startsWith("/api/")) {
      return send(
        res,
        404,
        JSON.stringify({ error: "no_business_api", entitlement }),
        { "content-type": "application/json; charset=utf-8" }
      );
    }

    // Trailing slash → redirect (except /)
    if (pathname.length > 1 && pathname.endsWith("/")) {
      const next = pathname.slice(0, -1) + url.search;
      res.writeHead(301, { Location: next });
      return res.end();
    }

    // Forbidden product routes → real 404
    if (FORBIDDEN.has(pathname)) {
      return send404(res);
    }

    // Exact route map
    if (Object.prototype.hasOwnProperty.call(ROUTES, pathname)) {
      return sendFile(res, path.join(ROOT, ROUTES[pathname]), 200);
    }

    // Static assets under /css /js /assets /fonts
    if (
      pathname.startsWith("/css/") ||
      pathname.startsWith("/js/") ||
      pathname.startsWith("/assets/") ||
      pathname.startsWith("/fonts/")
    ) {
      const full = safeJoin(ROOT, pathname);
      if (!full) return send404(res);
      return sendFile(res, full, 200);
    }

    // Everything else → real 404
    return send404(res);
  } catch (err) {
    console.error(err);
    send(res, 500, "Internal Server Error", {
      "content-type": "text/plain; charset=utf-8",
    });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`FMG local server http://${HOST}:${PORT}`);
  console.log(`Static root: ${ROOT}`);
  console.log(`payments_enabled=${entitlement.payments_enabled} business_api=${entitlement.business_api}`);
});
