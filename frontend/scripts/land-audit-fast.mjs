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

function analyze(seed, mapType, style = "parchment", size = "standard") {
  const c = makeCanvas();
  const res = FMG.generateMap({ seed, mapType, style, size, labels: false }, c);
  const w = c.width, h = c.height;
  const img = c._data;
  const step = 2;
  const sw = Math.floor(w / step);
  const sh = Math.floor(h / step);
  const land = new Uint8Array(sw * sh);
  let landCount = 0;
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      const i = ((y * step) * w + (x * step)) * 4;
      if (img[i] > img[i + 2] + 18) {
        land[y * sw + x] = 1;
        landCount++;
      }
    }
  }
  const seen = new Uint8Array(sw * sh);
  const blobs = [];
  const stack = new Int32Array(sw * sh);
  for (let start = 0; start < sw * sh; start++) {
    if (!land[start] || seen[start]) continue;
    let sp = 0;
    stack[sp++] = start;
    seen[start] = 1;
    let area = 0;
    while (sp) {
      const cur = stack[--sp];
      area++;
      const cx = cur % sw;
      const cy = (cur / sw) | 0;
      if (cx > 0) { const nb = cur - 1; if (land[nb] && !seen[nb]) { seen[nb] = 1; stack[sp++] = nb; } }
      if (cx < sw - 1) { const nb = cur + 1; if (land[nb] && !seen[nb]) { seen[nb] = 1; stack[sp++] = nb; } }
      if (cy > 0) { const nb = cur - sw; if (land[nb] && !seen[nb]) { seen[nb] = 1; stack[sp++] = nb; } }
      if (cy < sh - 1) { const nb = cur + sw; if (land[nb] && !seen[nb]) { seen[nb] = 1; stack[sp++] = nb; } }
    }
    blobs.push(area);
  }
  blobs.sort((a, b) => b - a);
  const total = sw * sh;
  return {
    seed, mapType, style, size, ok: !!(res && res.ok),
    landPct: +(100 * landCount / total).toFixed(2),
    visibleBlobs: blobs.filter((a) => a >= total * 0.002).length,
    bigBlobs: blobs.filter((a) => a >= total * 0.01).length,
    largestPct: blobs[0] ? +(100 * blobs[0] / total).toFixed(2) : 0,
    width: w, height: h,
  };
}

const rows = [];
for (const t of types) {
  for (const s of seeds) {
    const row = analyze(s, t);
    rows.push(row);
    console.log(t, s, "land", row.landPct, "vis", row.visibleBlobs, "big", row.bigBlobs, "largest", row.largestPct);
  }
}

// determinism: same seed twice, compare sampled pixels via landPct and a checksum of colors
function checksum(seed, mapType) {
  const c = makeCanvas();
  FMG.generateMap({ seed, mapType, style: "parchment", size: "standard", labels: true }, c);
  let hsh = 2166136261;
  const img = c._data;
  for (let i = 0; i < img.length; i += 32) {
    hsh ^= img[i];
    hsh = Math.imul(hsh, 16777619);
  }
  return hsh >>> 0;
}
const d1 = checksum("ORRIS4821", "archipelago");
const d2 = checksum("ORRIS4821", "archipelago");
const d3 = checksum("WORLD0001", "archipelago");
console.log("determinism", d1 === d2, "different_seed", d1 !== d3, d1, d2, d3);

const out = process.argv[2] || "/workspace/fantasy-map-generator/frontend/selfcheck/land-after.json";
fs.writeFileSync(out, JSON.stringify({ rows, determinism: { same: d1 === d2, differentSeed: d1 !== d3 } }, null, 2));

for (const t of types) {
  const sub = rows.filter((x) => x.mapType === t);
  const avg = sub.reduce((s, x) => s + x.landPct, 0) / sub.length;
  const low = sub.filter((x) => x.landPct < 2).length;
  console.log("SUMMARY", t, "avg", avg.toFixed(2), "below2", low + "/" + sub.length, "minLand", Math.min(...sub.map(x => x.landPct)), "minVis", Math.min(...sub.map(x => x.visibleBlobs)));
}
