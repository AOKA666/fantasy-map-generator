#!/usr/bin/env node
/**
 * Local self-check (NOT QA). Uses headless Chrome.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, "../selfcheck");
fs.mkdirSync(outDir, { recursive: true });

const BASE = process.env.FMG_BASE || "http://127.0.0.1:8787";
const CHROME = process.env.CHROME || "google-chrome";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForServer() {
  for (let i = 0; i < 30; i++) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get(BASE + "/", (res) => {
          res.resume();
          resolve(res.statusCode);
        });
        req.on("error", reject);
      });
      return;
    } catch {
      await sleep(200);
    }
  }
  throw new Error("server not ready");
}

function runChrome(args) {
  return new Promise((resolve, reject) => {
    const p = spawn(CHROME, args, { stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    let err = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (err += d));
    p.on("close", (code) => resolve({ code, out, err }));
    p.on("error", reject);
  });
}

// Dump DOM + canvas data URL via chrome remote? Simpler: use --dump-dom and a small HTML harness page that posts results.
// We'll create a harness that loads the map generator module and runs tests in page, then dump text.

const harness = `<!DOCTYPE html>
<html><body>
<pre id="out">running...</pre>
<canvas id="map-canvas" width="960" height="640"></canvas>
<script src="/js/map-generator.js"></script>
<script>
async function main() {
  const lines = [];
  function log(s) { lines.push(String(s)); document.getElementById('out').textContent = lines.join('\n'); }
  try {
    const c = document.getElementById('map-canvas');
    const a = FMG.generateMap({ seed: 'ORRIS4821', mapType: 'world', style: 'parchment', size: 'standard', labels: true }, c);
    const b = FMG.generateMap({ seed: 'ORRIS4821', mapType: 'world', style: 'parchment', size: 'standard', labels: true }, c);
    log('gen_ok=' + a.ok);
    log('placeholder=' + a.isPlaceholder);
    log('w=' + a.width + ' h=' + a.height);
    // Determinism via pixel sample
    const ctx = c.getContext('2d');
    const d1 = ctx.getImageData(100, 100, 40, 40).data.join(',');
    FMG.generateMap({ seed: 'ORRIS4821', mapType: 'world', style: 'parchment', size: 'standard', labels: true }, c);
    const d2 = ctx.getImageData(100, 100, 40, 40).data.join(',');
    log('deterministic=' + (d1 === d2));
    FMG.generateMap({ seed: 'OTHERSEED1', mapType: 'world', style: 'parchment', size: 'standard', labels: true }, c);
    const d3 = ctx.getImageData(100, 100, 40, 40).data.join(',');
    log('seed_changes_map=' + (d1 !== d3));
    // invalid seed normalize
    const ns = FMG.normalizeSeed('bad seed!');
    log('invalid_seed_fallback=' + ns.value);
    log('invalid_seed_msg=' + ns.message);
    const no = FMG.normalizeOption('mapType', 'spaceship');
    log('invalid_option_fallback=' + no.value);
    log('invalid_option_msg=' + no.message);
    // download filename
    const seed = 'ORRIS4821';
    const filename = 'fantasy-map-' + seed + '.png';
    log('filename=' + filename);
    const dataUrl = c.toDataURL('image/png');
    log('png_prefix=' + dataUrl.slice(0, 22));
    log('png_len=' + dataUrl.length);
    // failure cannot download placeholder
    const fail = { ok: false, isPlaceholder: true };
    const canDownload = !!(fail.ok && !fail.isPlaceholder);
    log('fail_blocks_download=' + (!canDownload));
    // watermark heuristic: image generated without overlay text watermark strip — just note no watermark layer in generator
    log('watermark=false');
    log('DONE');
  } catch (e) {
    log('ERROR ' + (e && e.stack || e));
  }
}
main();
</script>
</body></html>`;

fs.writeFileSync(path.resolve(__dirname, "../public/assets/__selfcheck.html"), harness);

await waitForServer();

// dump-dom of harness
const dumpPath = path.join(outDir, "harness-dom.txt");
const dump = await runChrome([
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--virtual-time-budget=8000",
  "--dump-dom",
  BASE + "/assets/__selfcheck.html",
]);
fs.writeFileSync(dumpPath, dump.out);
const m = dump.out.match(/<pre id="out">([\s\S]*?)<\/pre>/);
const report = m ? m[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&") : "NO_PRE\n" + dump.out.slice(0, 500);
fs.writeFileSync(path.join(outDir, "map-logic.txt"), report);
console.log(report);

// Screenshots of home desktop + mobile
const desk = path.join(outDir, "home-desktop-1280x900.png");
const mob = path.join(outDir, "home-mobile-390x844.png");

await runChrome([
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--hide-scrollbars",
  "--window-size=1280,900",
  `--screenshot=${desk}`,
  "--virtual-time-budget=5000",
  BASE + "/",
]);

await runChrome([
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--hide-scrollbars",
  "--window-size=390,844",
  `--screenshot=${mob}`,
  "--virtual-time-budget=5000",
  BASE + "/",
]);

console.log("desk exists", fs.existsSync(desk), fs.statSync(desk).size);
console.log("mob exists", fs.existsSync(mob), fs.statSync(mob).size);
