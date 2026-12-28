import { spawn } from "node:child_process";
import http from "node:http";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const WebSocket = require("/workspace/fantasy-map-generator/frontend/node_modules/ws");
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
function putJson(url) {
  return new Promise((resolve, reject) => {
    const req = http.request(url, { method: "PUT" }, (res) => {
      let d = ""; res.on("data", c => d += c); res.on("end", () => { try { resolve(JSON.parse(d)); } catch(e) { reject(e); } });
    });
    req.on("error", reject); req.end();
  });
}
const chrome = spawn("google-chrome", ["--headless=new","--disable-gpu","--no-sandbox","--remote-debugging-port=9336","about:blank"], { stdio: "ignore" });
await sleep(1000);
const page = await putJson("http://127.0.0.1:9336/json/new?http://127.0.0.1:8787/");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.on("open", res); ws.on("error", rej); });
let n = 0;
function send(method, params) {
  const id = ++n;
  return new Promise((resolve) => {
    const on = (data) => {
      const msg = JSON.parse(String(data));
      if (msg.id === id) { ws.off("message", on); resolve(msg); }
    };
    ws.on("message", on);
    ws.send(JSON.stringify({ id, method, params }));
  });
}
await send("Page.enable");
await send("Runtime.enable");
await send("Page.navigate", { url: "http://127.0.0.1:8787/" });
await sleep(3500);
async function ev(expression) {
  const r = await send("Runtime.evaluate", { expression, returnByValue: true });
  return r.result?.result?.value;
}
const state = "(() => { const o = document.getElementById('map-overlay'); return JSON.stringify({ hidden: o.hidden, display: getComputedStyle(o).display, text: o.textContent.trim(), seed: document.getElementById('seed').value }); })()";
console.log("boot", await ev(state));
await ev("(() => { const seed = document.getElementById('seed'); seed.value = 'DAEQNUQ9V'; seed.dispatchEvent(new Event('change')); return true; })()");
await sleep(400);
console.log("400ms", await ev(state));
await sleep(2000);
console.log("2.4s", await ev(state));
await sleep(4000);
console.log("6.4s", await ev(state));
await sleep(6000);
console.log("12s", await ev(state));
ws.close(); chrome.kill();
