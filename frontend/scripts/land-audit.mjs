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
function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let d = "";
      res.on("data", (c) => (d += c));
      res.on("end", () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    }).on("error", reject);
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
          reject(new Error("CDP timeout " + method));
        }
      }, 60000);
    });
    this.ws.send(JSON.stringify({ id, method, params }));
    return p;
  }
  close() { this.ws.close(); }
}

const chrome = spawn("google-chrome", ["--headless=new", "--disable-gpu", "--no-sandbox", "--remote-debugging-port=9334", "about:blank"], { stdio: ["ignore", "pipe", "pipe"] });
await sleep(1200);
let page;
try { page = await putJson("http://127.0.0.1:9334/json/new?http://127.0.0.1:8787/"); }
catch {
  const list = await getJson("http://127.0.0.1:9334/json/list");
  page = list.find((t) => t.type === "page") || list[0];
}
const cdp = new Cdp(page.webSocketDebuggerUrl);
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");
await cdp.send("Page.navigate", { url: "http://127.0.0.1:8787/" });
await sleep(2500);

const expr = `(() => {
  const seeds = ["DAEQNUQ9V","ORRIS4821","WORLD0001","AAAA1111","G9HFFREJ","SEED0001","SEED0002","SEED0003","SEED0004","SEED0005","SEED0006","SEED0007","SEED0008","SEED0009","SEED0010","MAPALPHA","MAPBETA","TESTSEED","ZXCV1234","QWERTY99","HELLOMAP","FANTASY1","NORTHSEA","SOUTHLAND"];
  const types = ["world","continent","island","archipelago"];
  const c = document.createElement("canvas");
  function stats(seed, mapType) {
    const res = FMG.generateMap({ seed, mapType, style: "parchment", size: "standard", labels: false }, c);
    const ctx = c.getContext("2d");
    const w = c.width, h = c.height;
    const img = ctx.getImageData(0, 0, w, h).data;
    const land = new Uint8Array(w*h);
    let landCount = 0;
    for (let i = 0, p = 0; i < img.length; i += 4, p++) {
      const r = img[i], g = img[i+1], b = img[i+2];
      // parchment land is warmer: red exceeds blue
      if (r > b + 18) { land[p] = 1; landCount++; }
    }
    // connected components, 4-neigh, count blobs above min area
    const seen = new Uint8Array(w*h);
    const blobs = [];
    const stack = [];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y*w+x;
        if (!land[idx] || seen[idx]) continue;
        let area = 0;
        stack.length = 0;
        stack.push(idx);
        seen[idx] = 1;
        while (stack.length) {
          const cur = stack.pop();
          area++;
          const cx = cur % w, cy = (cur / w) | 0;
          const nbs = [cur-1, cur+1, cur-w, cur+w];
          if (cx === 0) nbs[0] = -1;
          if (cx === w-1) nbs[1] = -1;
          for (const nb of nbs) {
            if (nb < 0 || nb >= w*h) continue;
            if (land[nb] && !seen[nb]) { seen[nb] = 1; stack.push(nb); }
          }
        }
        blobs.push(area);
      }
    }
    blobs.sort((a,b)=>b-a);
    const minBlob = Math.round(w*h*0.002); // 0.2% of canvas
    const visible = blobs.filter(a => a >= minBlob).length;
    const big = blobs.filter(a => a >= w*h*0.01).length;
    return {
      seed, mapType, ok: res.ok,
      landPct: +(100 * landCount / (w*h)).toFixed(2),
      blobs: blobs.length,
      visibleBlobs: visible,
      bigBlobs: big,
      largestPct: blobs[0] ? +(100*blobs[0]/(w*h)).toFixed(2) : 0
    };
  }
  const rows = [];
  for (const t of types) for (const s of seeds) rows.push(stats(s, t));
  return JSON.stringify(rows);
})()`;

const r = await cdp.send("Runtime.evaluate", { expression: expr, returnByValue: true });
const val = r.result?.result?.value;
if (!val) {
  console.log(JSON.stringify(r).slice(0, 2000));
} else {
  const rows = JSON.parse(val);
  fs.writeFileSync("/workspace/fantasy-map-generator/frontend/selfcheck/land-before.json", JSON.stringify(rows, null, 2));
  for (const t of ["world","continent","island","archipelago"]) {
    const sub = rows.filter(x => x.mapType === t);
    const low = sub.filter(x => x.landPct < 2);
    const avg = sub.reduce((s,x)=>s+x.landPct,0)/sub.length;
    console.log("\n==", t, "avgLand", avg.toFixed(2), "below2%", low.length, "/", sub.length);
    for (const x of sub) {
      console.log(x.seed.padEnd(12), "land", String(x.landPct).padStart(6), "visible", x.visibleBlobs, "big", x.bigBlobs, "largest", x.largestPct);
    }
  }
}
cdp.close();
chrome.kill();
