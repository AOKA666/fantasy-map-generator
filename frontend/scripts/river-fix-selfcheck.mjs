import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const WebSocket = require("/workspace/fantasy-map-generator/frontend/node_modules/ws");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function putJson(url) { return new Promise((resolve, reject) => { const req = http.request(url, { method: "PUT" }, (res) => { let d = ""; res.on("data", (c) => (d += c)); res.on("end", () => { try { resolve(JSON.parse(d)); } catch (e) { reject(new Error(d || String(e))); } }); }); req.on("error", reject); req.end(); }); }
class Cdp {
  constructor(wsUrl) { this.ws = new WebSocket(wsUrl); this.n = 0; this.pending = new Map(); this.ready = new Promise((resolve, reject) => { this.ws.on("open", resolve); this.ws.on("error", reject); }); this.ws.on("message", (data) => { const msg = JSON.parse(String(data)); if (msg.id && this.pending.has(msg.id)) { this.pending.get(msg.id).resolve(msg); this.pending.delete(msg.id); } }); }
  async send(method, params) { await this.ready; const id = ++this.n; const p = new Promise((resolve, reject) => { this.pending.set(id, { resolve, reject }); setTimeout(() => { if (this.pending.has(id)) { this.pending.delete(id); reject(new Error("timeout " + method)); } }, 120000); }); this.ws.send(JSON.stringify({ id, method, params })); return p; }
  close() { this.ws.close(); }
}
const dlDir = "/tmp/fmg-river-dl";
fs.rmSync(dlDir, { recursive: true, force: true });
fs.mkdirSync(dlDir, { recursive: true });
const port = 9343;
const chrome = spawn("google-chrome", ["--headless=new", "--disable-gpu", "--no-sandbox", "--remote-debugging-port=" + port, "about:blank"], { stdio: "ignore" });
await sleep(1500);
const page = await putJson("http://127.0.0.1:" + port + "/json/new?about:blank");
const cdp = new Cdp(page.webSocketDebuggerUrl);
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");
await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: dlDir, eventsEnabled: true }).catch((e) => console.log("dl behavior", e.message));
const errors = [];
cdp.ws.on("message", (data) => { const m = JSON.parse(String(data)); if (m.method === "Runtime.exceptionThrown") errors.push(JSON.stringify(m.params).slice(0, 300)); if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") errors.push(JSON.stringify(m.params.args).slice(0, 300)); });
async function evalExpr(expression) { const r = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result?.result?.value; }
await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await cdp.send("Page.navigate", { url: "http://127.0.0.1:8787/" });
await sleep(1800);
async function waitReady() {
  for (let i = 0; i < 60; i++) {
    const hidden = await evalExpr("document.getElementById('map-overlay') ? document.getElementById('map-overlay').hidden : true");
    if (hidden) break;
    await sleep(300);
  }
  await sleep(300);
}
await waitReady();
const outDir = "/workspace/fantasy-map-generator/frontend/selfcheck";
const report = { cases: [], determinism: [], downloads: [], consoleErrors: errors };
async function setCase(c) {
  await evalExpr("(() => { const seed = document.getElementById('seed'); seed.value = " + JSON.stringify(c.seed) + "; const t = document.getElementById('mapType'); t.value = " + JSON.stringify(c.mapType) + "; t.dispatchEvent(new Event('change')); const st = document.getElementById('style'); st.value = " + JSON.stringify(c.style || "parchment") + "; st.dispatchEvent(new Event('change')); const sz = document.getElementById('size'); sz.value = " + JSON.stringify(c.size || "standard") + "; sz.dispatchEvent(new Event('change')); seed.dispatchEvent(new Event('change')); return true; })()");
  await waitReady();
}
const canvasInfo = "(() => { const c = document.getElementById('map-canvas'); const img = c.getContext('2d').getImageData(0,0,c.width,c.height).data; let land=0; const n=c.width*c.height; for (let i=0;i<img.length;i+=4) if (img[i] > img[i+2]+18) land++; let h=2166136261>>>0; for (let i=0;i<img.length;i++){h^=img[i]; h=Math.imul(h,16777619);} return JSON.stringify({ seed: document.getElementById('seed').value, mapType: document.getElementById('mapType').value, style: document.getElementById('style').value, size: document.getElementById('size').value, w: c.width, h: c.height, landPct: +(100*land/n).toFixed(2), hash: (h>>>0).toString(16), png: c.toDataURL('image/png') }); })()";
const cases = [
  { seed: "ORRIS4821", mapType: "world", file: "river-fix-world-ORRIS4821.png" },
  { seed: "ORRIS4821", mapType: "continent", file: "river-fix-continent-ORRIS4821.png" },
  { seed: "G9HFFREJ", mapType: "island", file: "river-fix-island-G9HFFREJ.png" },
  { seed: "ORRIS4821", mapType: "archipelago", file: "river-fix-archipelago-ORRIS4821.png" },
  { seed: "WORLD0001", mapType: "archipelago", file: "river-fix-archipelago-WORLD0001.png" },
  { seed: "ORRIS4821", mapType: "world", style: "ink", file: "river-fix-world-ORRIS4821-ink.png" },
  { seed: "ORRIS4821", mapType: "continent", style: "atlas", file: "river-fix-continent-ORRIS4821-atlas.png" },
  { seed: "WORLD0001", mapType: "world", size: "large", file: "river-fix-world-WORLD0001-large.png" },
];
for (const c of cases) {
  await setCase(c);
  const a = JSON.parse(await evalExpr(canvasInfo));
  await setCase(c);
  const b = JSON.parse(await evalExpr(canvasInfo));
  fs.writeFileSync(outDir + "/" + c.file, Buffer.from(a.png.split(",")[1], "base64"));
  const { png, ...rest } = a;
  report.cases.push({ ...rest, sameTwice: a.png === b.png, file: "frontend/selfcheck/" + c.file });
}
// Different seeds differ
for (const mapType of ["world", "continent", "island", "archipelago"]) {
  await setCase({ seed: "ORRIS4821", mapType });
  const a = JSON.parse(await evalExpr(canvasInfo));
  await setCase({ seed: "G9HFFREJ", mapType });
  const b = JSON.parse(await evalExpr(canvasInfo));
  await setCase({ seed: "WORLD0001", mapType });
  const c = JSON.parse(await evalExpr(canvasInfo));
  report.determinism.push({ mapType, ORRIS4821: a.hash, G9HFFREJ: b.hash, WORLD0001: c.hash, allDifferent: new Set([a.png, b.png, c.png]).size === 3 });
}
// Download PNG equals canvas for the three review cases
for (const c of cases.slice(0, 3)) {
  await setCase(c);
  const a = JSON.parse(await evalExpr(canvasInfo));
  const before = new Set(fs.readdirSync(dlDir));
  await evalExpr("document.getElementById('download-btn').click()");
  let file = null;
  for (let i = 0; i < 40; i++) {
    await sleep(250);
    const now = fs.readdirSync(dlDir).filter((f) => f.endsWith(".png") && !before.has(f));
    if (now.length) { file = now[0]; break; }
  }
  let same = null;
  if (file) {
    const buf = fs.readFileSync(dlDir + "/" + file);
    same = buf.toString("base64") === a.png.split(",")[1];
    fs.copyFileSync(dlDir + "/" + file, outDir + "/river-fix-download-" + c.mapType + "-" + c.seed + ".png");
  }
  report.downloads.push({ ...c, file, downloadEqualsCanvas: same, status: await evalExpr("document.getElementById('download-status') ? document.getElementById('download-status').textContent : null") });
}
// Land visibility across types and seeds (parchment/atlas; ink ocean is light so colour test does not apply)
const land = [];
for (const mapType of ["world", "continent", "island", "archipelago"]) {
  for (const seed of ["ORRIS4821", "G9HFFREJ", "AAAA1111", "WORLD0001", "DAEQNUQ9V", "SEED0007"]) {
    await setCase({ seed, mapType });
    const a = JSON.parse(await evalExpr(canvasInfo));
    land.push({ mapType, seed, landPct: a.landPct });
  }
}
report.land = land;
report.consoleErrors = errors;
fs.writeFileSync(outDir + "/river-fix-selfcheck.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1));
cdp.close();
chrome.kill();
process.exit(0);
