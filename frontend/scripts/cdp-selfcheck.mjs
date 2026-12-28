#!/usr/bin/env node
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import http from "node:http";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "../selfcheck");
fs.mkdirSync(outDir, { recursive: true });

async function ensureWs() {
  try { await import("ws"); return; } catch {}
  await new Promise((resolve, reject) => {
    const p = spawn("npm", ["install", "ws", "--no-save", "--prefix", path.resolve(__dirname, "..")], { stdio: "inherit" });
    p.on("exit", (c) => (c === 0 ? resolve() : reject(new Error("npm install ws failed"))));
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let d = "";
      res.on("data", (c) => (d += c));
      res.on("end", () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on("error", reject);
  });
}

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
  constructor(wsUrl, WebSocket) {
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
          reject(new Error("CDP timeout " + method));
        }
      }, 30000);
    });
    this.ws.send(JSON.stringify({ id, method, params }));
    return p;
  }
  close() { this.ws.close(); }
}

await ensureWs();
const { default: WebSocket } = await import("ws");

const chrome = spawn(
  "google-chrome",
  ["--headless=new", "--disable-gpu", "--no-sandbox", "--remote-debugging-port=9333", "about:blank"],
  { stdio: ["ignore", "pipe", "pipe"] }
);
await sleep(1200);

let page;
try {
  page = await putJson("http://127.0.0.1:9333/json/new?http://127.0.0.1:8787/assets/__selfcheck.html");
} catch {
  const list = await getJson("http://127.0.0.1:9333/json/list");
  page = list.find((t) => t.type === "page") || list[0];
}

const cdp = new Cdp(page.webSocketDebuggerUrl, WebSocket);
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");
await cdp.send("Page.navigate", { url: "http://127.0.0.1:8787/assets/__selfcheck.html" });
await sleep(2500);
let r = await cdp.send("Runtime.evaluate", {
  expression: "document.title + String.fromCharCode(10) + ((document.getElementById('out')||{}).textContent||'')",
  returnByValue: true,
});
const logic = r.result?.result?.value || JSON.stringify(r);
fs.writeFileSync(path.join(outDir, "map-logic.txt"), logic);
console.log("LOGIC");
console.log(logic);

await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await cdp.send("Page.navigate", { url: "http://127.0.0.1:8787/" });
await sleep(3000);
let shot = await cdp.send("Page.captureScreenshot", { format: "png" });
fs.writeFileSync(path.join(outDir, "home-desktop-1280x900.png"), Buffer.from(shot.result.data, "base64"));
console.log("desktop", fs.statSync(path.join(outDir, "home-desktop-1280x900.png")).size);

const homeExpr = [
  "(() => {",
  "const c = document.getElementById('map-canvas');",
  "const btn = document.getElementById('download-btn');",
  "const ctx = c && c.getContext('2d');",
  "let nonZero = 0;",
  "if (ctx) {",
  "  const d = ctx.getImageData(0,0,Math.min(c.width,200),Math.min(c.height,200)).data;",
  "  for (let i=0;i<d.length;i+=16) if (d[i]+d[i+1]+d[i+2] > 0) nonZero++;",
  "}",
  "const hasGenerate = Array.from(document.querySelectorAll('button')).some(b => b.textContent.trim()==='Generate');",
  "const paymentsLinks = Array.from(document.querySelectorAll('a')).map(a=>a.getAttribute('href')).filter(h=>/pricing|login|signup|checkout|account/.test(h||''));",
  "return JSON.stringify({",
  "  canvas: !!c, w: c && c.width, h: c && c.height, nonZero,",
  "  downloadText: btn && btn.textContent.trim(),",
  "  randomSeedText: document.getElementById('random-seed-btn') && document.getElementById('random-seed-btn').textContent.trim(),",
  "  seed: document.getElementById('seed') && document.getElementById('seed').value,",
  "  overlayHidden: !!(document.getElementById('map-overlay') && document.getElementById('map-overlay').hidden),",
  "  hasGenerate,",
  "  robots: (document.querySelector('meta[name=robots]')||{}).content || '',",
  "  paymentsLinks",
  "});",
  "})()",
].join("");

r = await cdp.send("Runtime.evaluate", { expression: homeExpr, returnByValue: true });
const home = r.result?.result?.value || JSON.stringify(r);
fs.writeFileSync(path.join(outDir, "home-runtime.json"), home);
console.log("HOME", home);

await cdp.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp.send("Page.reload");
await sleep(3000);
shot = await cdp.send("Page.captureScreenshot", { format: "png" });
fs.writeFileSync(path.join(outDir, "home-mobile-390x844.png"), Buffer.from(shot.result.data, "base64"));
console.log("mobile", fs.statSync(path.join(outDir, "home-mobile-390x844.png")).size);

const mobExpr = [
  "(() => {",
  "const panel = document.querySelector('.control-panel');",
  "const kids = [...panel.children].map(el => ({ tag: el.tagName, id: el.id, cls: el.className, text: (el.textContent||'').trim().slice(0,40), order: getComputedStyle(el).order }));",
  "const dl = document.getElementById('download-btn');",
  "const rect = dl.getBoundingClientRect();",
  "const map = document.querySelector('.map-panel').getBoundingClientRect();",
  "return JSON.stringify({ kids, dlTop: rect.top, mapBottom: map.bottom, dlVisible: rect.top < 844 && rect.bottom > 0, mapVisible: map.top < 844 && map.bottom > 0 });",
  "})()",
].join("");
r = await cdp.send("Runtime.evaluate", { expression: mobExpr, returnByValue: true });
fs.writeFileSync(path.join(outDir, "mobile-layout.json"), r.result?.result?.value || "{}");
console.log("MOBILE_LAYOUT", r.result?.result?.value);

cdp.close();
chrome.kill();
await sleep(300);
console.log("DONE");
