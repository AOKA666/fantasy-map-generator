import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const WebSocket = require("/workspace/fantasy-map-generator/frontend/node_modules/ws");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function putJson(url) { return new Promise((resolve, reject) => { const req = http.request(url, { method: "PUT" }, (res) => { let d = ""; res.on("data", (c) => (d += c)); res.on("end", () => { try { resolve(JSON.parse(d)); } catch (e) { reject(new Error(d || String(e))); } }); }); req.on("error", reject); req.end(); }); }
class Cdp {
  constructor(wsUrl) { this.ws = new WebSocket(wsUrl); this.n = 0; this.pending = new Map(); this.listeners = []; this.ready = new Promise((resolve, reject) => { this.ws.on("open", resolve); this.ws.on("error", reject); }); this.ws.on("message", (data) => { const msg = JSON.parse(String(data)); if (msg.id && this.pending.has(msg.id)) { this.pending.get(msg.id).resolve(msg); this.pending.delete(msg.id); } else if (msg.method) for (const l of this.listeners) l(msg); }); }
  on(fn) { this.listeners.push(fn); }
  async send(method, params) { await this.ready; const id = ++this.n; const p = new Promise((resolve, reject) => { this.pending.set(id, { resolve, reject }); setTimeout(() => { if (this.pending.has(id)) { this.pending.delete(id); reject(new Error("timeout " + method)); } }, 60000); }); this.ws.send(JSON.stringify({ id, method, params })); return p; }
  close() { this.ws.close(); }
}
const outDir = "/workspace/fantasy-map-generator/frontend/selfcheck/local-rework-2026-12-28";
fs.mkdirSync(outDir, { recursive: true });
const dlDir = "/tmp/fmg-rework-dl";
fs.rmSync(dlDir, { recursive: true, force: true });
fs.mkdirSync(dlDir, { recursive: true });
const port = 9351;
const chrome = spawn("google-chrome", ["--headless=new", "--disable-gpu", "--no-sandbox", "--user-data-dir=/tmp/fmg-rework-chrome", "--remote-debugging-port=" + port, "about:blank"], { stdio: "ignore" });
await sleep(1800);
const page = await putJson("http://127.0.0.1:" + port + "/json/new?about:blank");
const cdp = new Cdp(page.webSocketDebuggerUrl);
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");
await cdp.send("Network.enable");
await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
await cdp.send("Browser.setDownloadBehavior", { behavior: "allow", downloadPath: dlDir, eventsEnabled: true }).catch((e) => console.log("dl behavior", e.message));
let blockGen = false;
let blockedRequests = [];
let exceptions = [];
let consoleErrors = [];
let downloads = [];
let netFailures = [];
cdp.on((m) => {
  if (m.method === "Fetch.requestPaused") {
    const u = m.params.request.url;
    if (blockGen && u.includes("/js/map-generator.js")) { blockedRequests.push(u); cdp.send("Fetch.failRequest", { requestId: m.params.requestId, errorReason: "BlockedByClient" }); }
    else cdp.send("Fetch.continueRequest", { requestId: m.params.requestId });
  }
  if (m.method === "Runtime.exceptionThrown") exceptions.push((m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text || "").slice(0, 300) + " @ " + m.params.exceptionDetails.url + ":" + (m.params.exceptionDetails.lineNumber + 1));
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") consoleErrors.push(JSON.stringify(m.params.args).slice(0, 300));
  if (m.method === "Browser.downloadWillBegin") downloads.push({ url: m.params.url.slice(0, 60), suggestedFilename: m.params.suggestedFilename });
  if (m.method === "Network.loadingFailed") netFailures.push({ errorText: m.params.errorText, blockedReason: m.params.blockedReason });
});
await cdp.send("Fetch.enable", { patterns: [{ urlPattern: "*map-generator.js*", requestStage: "Request" }] });
async function evalExpr(expression) { const r = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result?.result?.value; }
async function shot(name) { const r = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true }); fs.writeFileSync(outDir + "/" + name, Buffer.from(r.result.data, "base64")); return "frontend/selfcheck/local-rework-2026-12-28/" + name; }
async function nav(url) { await cdp.send("Page.navigate", { url }); await sleep(2200); }
function reset() { exceptions = []; consoleErrors = []; downloads = []; netFailures = []; blockedRequests = []; }
const state = "JSON.stringify({ url: location.href, typeofFMG: typeof FMG, overlayHidden: document.getElementById('map-overlay') ? document.getElementById('map-overlay').hidden : null, overlayText: document.getElementById('map-overlay-text') ? document.getElementById('map-overlay-text').textContent : null, badge: document.querySelector('.map-panel__badge') ? document.querySelector('.map-panel__badge').textContent : null, canvasAria: document.getElementById('map-canvas') ? document.getElementById('map-canvas').getAttribute('aria-label') : null, seedDisplay: document.getElementById('seed-display') ? document.getElementById('seed-display').textContent : null, downloadStatus: document.getElementById('download-status') ? document.getElementById('download-status').textContent : null })";
const report = { at: new Date().toString() };
await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

// 1. /terms
reset();
await nav("http://127.0.0.1:8787/terms");
report.terms = JSON.parse(await evalExpr("JSON.stringify((() => { const links = [...document.querySelectorAll('main a, .legal-wrap a')].map(a => ({ text: a.textContent.trim(), href: a.getAttribute('href') })); const body = document.body.innerText; const sec = [...document.querySelectorAll('h2')].find(h => h.textContent.trim() === '10. Privacy'); const p = sec && sec.nextElementSibling; return { privacyLinks: links.filter(l => l.href === '/privacy'), literalMarkdownShown: body.includes('[Privacy Policy](/privacy)'), section10Html: p ? p.outerHTML : null, section10Text: p ? p.textContent : null, draftPresent: body.includes('DRAFT'), helloPlaceholderPresent: body.includes('[本站 hello@ 地址待域名确定后填写]'), emailAddresses: (body.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}/g) || []) }; })())"));
await evalExpr("(() => { const h = [...document.querySelectorAll('h2')].find(h => h.textContent.trim() === '10. Privacy'); h.scrollIntoView({ block: 'center' }); return true; })()");
await sleep(300);
report.terms.screenshot = await shot("terms-privacy-link.png");
// click the link
await evalExpr("(() => { const h = [...document.querySelectorAll('h2')].find(h => h.textContent.trim() === '10. Privacy'); h.nextElementSibling.querySelector('a[href=\"/privacy\"]').click(); return true; })()");
await sleep(1500);
report.terms.afterClick = JSON.parse(await evalExpr("JSON.stringify({ url: location.pathname, h1: document.querySelector('h1') && document.querySelector('h1').textContent })"));
report.terms.exceptions = exceptions; report.terms.consoleErrors = consoleErrors;

// 2. block map-generator.js
blockGen = true;
reset();
await nav("http://127.0.0.1:8787/");
report.generatorBlocked = { onOpen: JSON.parse(await evalExpr(state)), blockedRequests: [...blockedRequests], networkFailures: [...netFailures], exceptionsOnOpen: [...exceptions], consoleErrorsOnOpen: [...consoleErrors] };
report.generatorBlocked.screenshotOnOpen = await shot("generator-blocked-open.png");
const before = new Set(fs.readdirSync(dlDir));
await evalExpr("document.getElementById('download-btn').click()");
await sleep(2500);
const after = fs.readdirSync(dlDir).filter((f) => !before.has(f));
report.generatorBlocked.afterDownloadClick = { state: JSON.parse(await evalExpr(state)), downloadEvents: [...downloads], filesInDownloadDir: after };
// other controls must not throw
await evalExpr("document.getElementById('new-map-btn') && document.getElementById('new-map-btn').click()");
await evalExpr("document.getElementById('random-seed-btn') && document.getElementById('random-seed-btn').click()");
await evalExpr("(() => { const t = document.getElementById('mapType'); t.dispatchEvent(new Event('change')); const s = document.getElementById('seed'); s.dispatchEvent(new Event('change')); return true; })()");
await sleep(800);
report.generatorBlocked.afterOtherControls = { state: JSON.parse(await evalExpr(state)), exceptionsTotal: [...exceptions], filesInDownloadDir: fs.readdirSync(dlDir) };
report.generatorBlocked.screenshotAfterDownload = await shot("generator-blocked-download.png");
blockGen = false;

// 3. Canvas 2D unavailable
const inj = await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: "(() => { const orig = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (type, ...rest) { if (String(type) === '2d') return null; return orig.call(this, type, ...rest); }; })();" });
reset();
await nav("http://127.0.0.1:8787/");
report.canvasUnavailable = { onOpen: JSON.parse(await evalExpr(state)), exceptionsOnOpen: [...exceptions] };
const before2 = new Set(fs.readdirSync(dlDir));
await evalExpr("document.getElementById('download-btn').click()");
await sleep(2000);
report.canvasUnavailable.afterDownloadClick = { state: JSON.parse(await evalExpr(state)), downloadEvents: [...downloads], filesInDownloadDir: fs.readdirSync(dlDir).filter((f) => !before2.has(f)) };
report.canvasUnavailable.screenshot = await shot("canvas2d-unavailable-open.png");
await cdp.send("Page.removeScriptToEvaluateOnNewDocument", { identifier: inj.result.identifier });

// 4. normal home
reset();
await nav("http://127.0.0.1:8787/");
const canvasInfo = "(() => { const c = document.getElementById('map-canvas'); const img = c.getContext('2d').getImageData(0,0,c.width,c.height).data; let land=0; const n=c.width*c.height; for (let i=0;i<img.length;i+=4) if (img[i] > img[i+2]+18) land++; let h=2166136261>>>0; for (let i=0;i<img.length;i++){h^=img[i]; h=Math.imul(h,16777619);} return JSON.stringify({ seed: document.getElementById('seed').value, mapType: document.getElementById('mapType').value, w: c.width, h: c.height, landPct: +(100*land/n).toFixed(2), hash: (h>>>0).toString(16), png: c.toDataURL('image/png') }); })()";
report.normal = { onOpen: JSON.parse(await evalExpr(state)), exceptions: [...exceptions] };
report.normal.screenshot = await shot("home-normal-open.png");
async function setCase(c) {
  await evalExpr("(() => { const seed = document.getElementById('seed'); seed.value = " + JSON.stringify(c.seed) + "; const t = document.getElementById('mapType'); t.value = " + JSON.stringify(c.mapType) + "; t.dispatchEvent(new Event('change')); seed.dispatchEvent(new Event('change')); return true; })()");
  await sleep(1500);
}
report.rivers = [];
for (const c of [{ seed: "ORRIS4821", mapType: "world" }, { seed: "ORRIS4821", mapType: "continent" }, { seed: "G9HFFREJ", mapType: "island" }]) {
  await setCase(c);
  const a = JSON.parse(await evalExpr(canvasInfo));
  await setCase(c);
  const b = JSON.parse(await evalExpr(canvasInfo));
  const file = "river-check-" + c.mapType + "-" + c.seed + ".png";
  fs.writeFileSync(outDir + "/" + file, Buffer.from(a.png.split(",")[1], "base64"));
  const prev = "/workspace/fantasy-map-generator/frontend/selfcheck/river-fix-" + c.mapType + "-" + c.seed + ".png";
  const sameAsRiverFix = fs.existsSync(prev) && fs.readFileSync(prev).toString("base64") === a.png.split(",")[1];
  const { png, ...rest } = a;
  report.rivers.push({ ...rest, sameTwice: a.png === b.png, identicalToAcceptedRiverFixPng: sameAsRiverFix, file: "frontend/selfcheck/local-rework-2026-12-28/" + file, badge: JSON.parse(await evalExpr(state)).badge });
}
// normal download still works
await setCase({ seed: "ORRIS4821", mapType: "world" });
const a = JSON.parse(await evalExpr(canvasInfo));
const before3 = new Set(fs.readdirSync(dlDir));
await evalExpr("document.getElementById('download-btn').click()");
let file = null;
for (let i = 0; i < 40; i++) { await sleep(250); const now = fs.readdirSync(dlDir).filter((f) => f.endsWith(".png") && !before3.has(f)); if (now.length) { file = now[0]; break; } }
report.normalDownload = { file, equalsCanvas: file ? fs.readFileSync(dlDir + "/" + file).toString("base64") === a.png.split(",")[1] : null, status: JSON.parse(await evalExpr(state)).downloadStatus };
report.normal.exceptionsAfterCases = [...exceptions];
fs.writeFileSync(outDir + "/rework-selfcheck.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 1));
cdp.close();
chrome.kill();
