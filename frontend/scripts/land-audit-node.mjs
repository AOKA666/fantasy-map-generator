import fs from "node:fs";
import vm from "node:vm";

const code = fs.readFileSync("/workspace/fantasy-map-generator/frontend/public/js/map-generator.js", "utf8");
const sandbox = { console, Math, Float32Array, Float64Array, Uint8Array, Uint8ClampedArray };
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(code, sandbox);
const FMG = sandbox.FMG;

function makeCanvas() {
  const canvas = {
    width: 960,
    height: 640,
    _data: null,
    getContext() {
      const self = canvas;
      return {
        createImageData(w, h) {
          return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
        },
        putImageData(img) {
          self._data = img.data;
          self.width = img.width;
          self.height = img.height;
        },
        getImageData() {
          return { data: self._data, width: self.width, height: self.height };
        },
        beginPath() {}, moveTo() {}, lineTo() {}, stroke() {}, fill() {}, closePath() {},
        arc() {}, fillRect() {}, strokeRect() {}, fillText() {}, save() {}, restore() {},
        translate() {},
        set fillStyle(v) {}, set strokeStyle(v) {}, set lineWidth(v) {}, set globalAlpha(v) {},
        set lineCap(v) {}, set lineJoin(v) {}, set font(v) {}, set textAlign(v) {},
      };
    },
  };
  return canvas;
}

const seeds = ["DAEQNUQ9V","ORRIS4821","WORLD0001","AAAA1111","G9HFFREJ","SEED0001","SEED0002","SEED0003","SEED0004","SEED0005","SEED0006","SEED0007","SEED0008","SEED0009","SEED0010","MAPALPHA","MAPBETA","TESTSEED","ZXCV1234","QWERTY99","HELLOMAP","FANTASY1","NORTHSEA","SOUTHLAND"];
const types = ["world", "continent", "island", "archipelago"];

function analyze(seed, mapType) {
  const c = makeCanvas();
  const res = FMG.generateMap({ seed, mapType, style: "parchment", size: "standard", labels: false }, c);
  const w = c.width, h = c.height;
  const img = c._data;
  if (!img) return { seed, mapType, ok: res && res.ok, landPct: -1, error: "no pixels", res };
  const land = new Uint8Array(w * h);
  let landCount = 0;
  for (let i = 0, p = 0; i < img.length; i += 4, p++) {
    if (img[i] > img[i + 2] + 18) { land[p] = 1; landCount++; }
  }
  const seen = new Uint8Array(w * h);
  const blobs = [];
  const stack = new Int32Array(w * h);
  for (let start = 0; start < w * h; start++) {
    if (!land[start] || seen[start]) continue;
    let sp = 0;
    stack[sp++] = start;
    seen[start] = 1;
    let area = 0;
    while (sp) {
      const cur = stack[--sp];
      area++;
      const cx = cur % w;
      const cy = (cur / w) | 0;
      if (cx > 0) { const nb = cur - 1; if (land[nb] && !seen[nb]) { seen[nb] = 1; stack[sp++] = nb; } }
      if (cx < w - 1) { const nb = cur + 1; if (land[nb] && !seen[nb]) { seen[nb] = 1; stack[sp++] = nb; } }
      if (cy > 0) { const nb = cur - w; if (land[nb] && !seen[nb]) { seen[nb] = 1; stack[sp++] = nb; } }
      if (cy < h - 1) { const nb = cur + w; if (land[nb] && !seen[nb]) { seen[nb] = 1; stack[sp++] = nb; } }
    }
    blobs.push(area);
  }
  blobs.sort((a, b) => b - a);
  const minBlob = w * h * 0.002;
  return {
    seed, mapType, ok: res.ok,
    landPct: +(100 * landCount / (w * h)).toFixed(2),
    visibleBlobs: blobs.filter((a) => a >= minBlob).length,
    bigBlobs: blobs.filter((a) => a >= w * h * 0.01).length,
    largestPct: blobs[0] ? +(100 * blobs[0] / (w * h)).toFixed(2) : 0,
  };
}

const rows = [];
for (const t of types) {
  for (const s of seeds) rows.push(analyze(s, t));
}
const out = process.argv[2] || "/workspace/fantasy-map-generator/frontend/selfcheck/land-before.json";
fs.writeFileSync(out, JSON.stringify(rows, null, 2));
for (const t of types) {
  const sub = rows.filter((x) => x.mapType === t);
  const low = sub.filter((x) => x.landPct < 2).length;
  const avg = sub.reduce((s, x) => s + x.landPct, 0) / sub.length;
  console.log("\n==", t, "avg", avg.toFixed(2), "below2%", low + "/" + sub.length);
  for (const x of sub) {
    console.log(String(x.seed).padEnd(12), "land", String(x.landPct).padStart(6), "vis", x.visibleBlobs, "big", x.bigBlobs, "largest", x.largestPct, x.error || "");
  }
}
