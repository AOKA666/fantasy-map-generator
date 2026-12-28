#!/usr/bin/env node
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const WebSocket = require("/workspace/fantasy-map-generator/frontend/node_modules/ws");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function putJson(url) {
  return new Promise((resolve, reject) => {
    const req = http.request(url, { method: "PUT" }, (res) => {
      let d = "";
      res.on("data", (c) => (d += c));
      res.on("end", () => { try { resolve(JSON.parse(d)); } catch (e) { reject(new Error(d || String(e))); } });
    });
    req.on("error", reject);
    req.end();
  });
}
class Cdp {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.n = 0;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.on("open", resolve);
      this.ws.on("error", reject);
    });
    this.ws.on("message", (data) => {
      const msg = JSON.parse(String(data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        resolve(msg);
      }
    });
  }
  async send(method, params) {
    await this.ready;
    const id = ++this.n;
    const p = new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error("timeout " + method));
        }
      }, 30000);
    });
    this.ws.send(JSON.stringify({ id, method, params }));
    return p;
  }
  close() { this.ws.close(); }
}

const chrome = spawn("google-chrome", ["--headless=new", "--disable-gpu", "--no-sandbox", "--remote-debugging-port=9335", "about:blank"], { stdio: "ignore" });
await sleep(1200);
const page = await putJson("http://127.0.0.1:9335/json/new?http://127.0.0.1:8787/");
const cdp = new Cdp(page.webSocketDebuggerUrl);
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");

async function evalExpr(expression) {
  const r = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  return r.result?.result?.value;
}
async function shot(path) {
  const s = await cdp.send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path, Buffer.from(s.result.data, "base64"));
  console.log("shot", path, fs.statSync(path).size);
}

const landExpr = [
  "(() => {",
  "const c = document.getElementById('map-canvas');",
  "const ctx = c.getContext('2d');",
  "const img = ctx.getImageData(0, 0, c.width, c.height).data;",
  "let land = 0, n = c.width * c.height;",
  "for (let i = 0; i < img.length; i += 4) if (img[i] > img[i+2] + 18) land++;",
  "return JSON.stringify({",
  "  seed: document.getElementById('seed').value,",
  "  mapType: document.getElementById('mapType').value,",
  "  landPct: +(100 * land / n).toFixed(2),",
  "  w: c.width, h: c.height,",
  "  hasGenerate: Array.from(document.querySelectorAll('button')).some(b => b.textContent.trim() === 'Generate'),",
  "  download: document.getElementById('download-btn').textContent.trim()",
  "});",
  "})()",
].join("\n");

await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await cdp.send("Page.navigate", { url: "http://127.0.0.1:8787/" });
await sleep(1200);
for (let i = 0; i < 40; i++) {
  const hidden = await evalExpr("document.getElementById('map-overlay') && document.getElementById('map-overlay').hidden");
  if (hidden) break;
  await sleep(400);
}
const home = await evalExpr(landExpr);
console.log("HOME", home);
fs.writeFileSync("frontend/selfcheck/home-runtime-after-fix.json", home || "");
await shot("frontend/selfcheck/home-desktop-1280x900.png");

await evalExpr("(() => { const seed = document.getElementById('seed'); seed.value = 'DAEQNUQ9V'; seed.dispatchEvent(new Event('change')); return seed.value; })()");
await sleep(300);
for (let i = 0; i < 40; i++) {
  const hidden = await evalExpr("document.getElementById('map-overlay') && document.getElementById('map-overlay').hidden");
  if (hidden) break;
  await sleep(400);
}
const forced = await evalExpr(landExpr);
console.log("FORCED", forced);
await shot("frontend/selfcheck/home-desktop-seed-DAEQNUQ9V.png");

for (const seed of ["ORRIS4821", "WORLD0001", "AAAA1111"]) {
  const setExpr = "(() => { const seed = document.getElementById('seed'); const type = document.getElementById('mapType'); seed.value = '" + seed + "'; type.value = 'archipelago'; seed.dispatchEvent(new Event('change')); return true; })()";
  await evalExpr(setExpr);
  await sleep(300);
for (let i = 0; i < 40; i++) {
  const hidden = await evalExpr("document.getElementById('map-overlay') && document.getElementById('map-overlay').hidden");
  if (hidden) break;
  await sleep(400);
}
  const info = await evalExpr("(() => { const c = document.getElementById('map-canvas'); const ctx = c.getContext('2d'); const img = ctx.getImageData(0,0,c.width,c.height).data; let land=0, n=c.width*c.height; for (let i=0;i<img.length;i+=4) if (img[i] > img[i+2]+18) land++; return JSON.stringify({ seed: document.getElementById('seed').value, mapType: document.getElementById('mapType').value, landPct: +(100*land/n).toFixed(2), png: c.toDataURL('image/png') }); })()");
  const parsed = JSON.parse(info);
  const b64 = parsed.png.split(",")[1];
  const out = "frontend/selfcheck/archipelago-" + seed + ".png";
  fs.writeFileSync(out, Buffer.from(b64, "base64"));
  console.log("ARCH", parsed.seed, parsed.mapType, parsed.landPct, out);
}

await cdp.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp.send("Page.navigate", { url: "http://127.0.0.1:8787/" });
await sleep(2500);
await evalExpr("(() => { const seed = document.getElementById('seed'); seed.value = 'DAEQNUQ9V'; document.getElementById('mapType').value = 'world'; seed.dispatchEvent(new Event('change')); return true; })()");
await sleep(300);
for (let i = 0; i < 40; i++) {
  const hidden = await evalExpr("document.getElementById('map-overlay') && document.getElementById('map-overlay').hidden");
  if (hidden) break;
  await sleep(400);
}
const mob = await evalExpr([
  "(() => {",
  "const c = document.getElementById('map-canvas');",
  "const ctx = c.getContext('2d');",
  "const img = ctx.getImageData(0, 0, c.width, c.height).data;",
  "let land = 0, n = c.width * c.height;",
  "for (let i = 0; i < img.length; i += 4) if (img[i] > img[i+2] + 18) land++;",
  "const badge = document.querySelector('.map-panel__badge');",
  "const br = badge.getBoundingClientRect();",
  "const map = document.querySelector('.map-panel').getBoundingClientRect();",
  "const dl = document.getElementById('download-btn').getBoundingClientRect();",
  "const cs = getComputedStyle(badge);",
  "return JSON.stringify({",
  "  seed: document.getElementById('seed').value,",
  "  mapType: document.getElementById('mapType').value,",
  "  landPct: +(100*land/n).toFixed(2),",
  "  badge: { top: +br.top.toFixed(1), left: +br.left.toFixed(1), right: +br.right.toFixed(1), bottom: +br.bottom.toFixed(1), text: badge.textContent.trim() },",
  "  map: { top: +map.top.toFixed(1), bottom: +map.bottom.toFixed(1), left: +map.left.toFixed(1), right: +map.right.toFixed(1) },",
  "  download: { top: +dl.top.toFixed(1), bottom: +dl.bottom.toFixed(1), visible: dl.top < 844 && dl.bottom > 0 },",
  "  badgePos: { top: cs.top, right: cs.right, bottom: cs.bottom, left: cs.left }",
  "});",
  "})()",
].join("\n"));
console.log("MOBILE", mob);
fs.writeFileSync("frontend/selfcheck/mobile-layout-after-fix.json", mob || "");
await shot("frontend/selfcheck/home-mobile-390x844.png");

cdp.close();
chrome.kill();
