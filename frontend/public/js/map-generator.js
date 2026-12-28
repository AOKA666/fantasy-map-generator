/**
 * Fantasy Map Generator — browser procedural map engine
 * Same seed + mapType + style + size + labels => same map.
 * Place names: procedural syllables (no third-party list).
 * Option values: values_status pending (PRD candidates).
 */
(function (global) {
  "use strict";

  /** @type {const} */
  const MAP_TYPES = ["world", "continent", "island", "archipelago"];
  /** @type {const} */
  const STYLES = ["parchment", "ink", "atlas"];
  /** @type {const} */
  const SIZES = ["standard", "large"];

  // Implementation pixel sizes — NOT confirmed product sizes (pixels_status pending).
  // large 2048 is only a suggestion; local impl uses 1440×960.
  const SIZE_PIXELS = {
    standard: { width: 960, height: 640 },
    large: { width: 1440, height: 960 },
  };

  const OPTION_META = {
    mapType: { values: MAP_TYPES, default: "world", values_status: "pending" },
    style: { values: STYLES, default: "parchment", values_status: "pending" },
    size: {
      values: SIZES,
      default: "standard",
      values_status: "pending",
      pixels: null,
      pixels_status: "pending",
      impl_pixels: SIZE_PIXELS,
      large_width_suggestion_px: 2048,
      large_width_suggestion_status: "suggestion_not_confirmed",
    },
    seed: { default: "random", pattern: /^[A-Za-z0-9]{1,32}$/ },
  };

  const STYLE_PALETTES = {
    parchment: {
      ocean: ["#6A8B96", "#547A86", "#3E5C66"],
      land: ["#DFD2B8", "#C9B896", "#A89068"],
      mountain: "#8B7355",
      river: "#4A6E78",
      label: "#2A2218",
      paper: "#FBF6EC",
      ink: "#1F1A14",
      brass: "#A68B5B",
      accent: "#9C2F2F",
      coast: "#8B7355",
    },
    ink: {
      ocean: ["#E8E2D6", "#D9D2C4", "#C8C0B0"],
      land: ["#F7F3EA", "#EFE8DA", "#DDD4C2"],
      mountain: "#2A2218",
      river: "#5C5348",
      label: "#1F1A14",
      paper: "#FBF6EC",
      ink: "#1F1A14",
      brass: "#5C5348",
      accent: "#1F1A14",
      coast: "#1F1A14",
    },
    atlas: {
      ocean: ["#7AA0B0", "#5E8696", "#3E5C66"],
      land: ["#D8E2C8", "#C4D4A8", "#A8BC84"],
      mountain: "#6B5B45",
      river: "#3E6E88",
      label: "#1F2A30",
      paper: "#F4F1E8",
      ink: "#1F2A30",
      brass: "#8A7040",
      accent: "#8B2E2E",
      coast: "#4A5C40",
    },
  };

  const SYLLABLES_A = ["el", "or", "an", "ir", "ul", "ae", "thor", "kal", "mir", "vos", "nar", "sil", "dra", "fen", "lor", "quin", "ash", "bren", "hal", "myr"];
  const SYLLABLES_B = ["da", "ris", "mere", "gard", "heim", "fell", "wick", "moor", "haven", "march", "crest", "vale", "ford", "spire", "grove", "reach", "holt", "shire", "bay", "point"];
  const SYLLABLES_C = ["sea", "isle", "cape", "sound", "deep", "pass", "gate", "ridge", "wood", "marsh"];

  function hashString(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeRng(seed, salt) {
    return mulberry32(hashString(String(seed) + "::" + String(salt)));
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(t) {
    return t * t * (3 - 2 * t);
  }

  function valueNoise2D(x, y, rngTable) {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = smoothstep(x - x0);
    const fy = smoothstep(y - y0);
    const i = (xi, yi) => {
      const n = ((xi * 374761393) ^ (yi * 668265263)) >>> 0;
      return rngTable[n % rngTable.length];
    };
    const v00 = i(x0, y0);
    const v10 = i(x0 + 1, y0);
    const v01 = i(x0, y0 + 1);
    const v11 = i(x0 + 1, y0 + 1);
    return lerp(lerp(v00, v10, fx), lerp(v01, v11, fx), fy);
  }

  function fbm(x, y, rngTable, octaves) {
    let amp = 0.5;
    let freq = 1;
    let sum = 0;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      sum += amp * valueNoise2D(x * freq, y * freq, rngTable);
      norm += amp;
      amp *= 0.5;
      freq *= 2;
    }
    return sum / norm;
  }

  function buildNoiseTable(rng) {
    const t = new Float64Array(1024);
    for (let i = 0; i < t.length; i++) t[i] = rng();
    return t;
  }

  function placeName(rng, kind) {
    const a = SYLLABLES_A[(rng() * SYLLABLES_A.length) | 0];
    const b = SYLLABLES_B[(rng() * SYLLABLES_B.length) | 0];
    let name = a.charAt(0).toUpperCase() + a.slice(1) + b;
    if (kind === "sea") {
      const c = SYLLABLES_C[(rng() * 5) | 0];
      name = (rng() > 0.5 ? "Sea of " : "") + a.charAt(0).toUpperCase() + a.slice(1) + (rng() > 0.4 ? b : "");
      if (!name.startsWith("Sea")) name = name + " " + c;
    } else if (kind === "isle") {
      name = a.charAt(0).toUpperCase() + a.slice(1) + " " + (rng() > 0.5 ? "Keys" : "Isles");
    }
    return name.replace(/\s+/g, " ").trim();
  }

  function thresholdsForType(mapType) {
    switch (mapType) {
      case "continent":
        return { sea: 0.48, mountain: 0.72, mask: "continent" };
      case "island":
        return { sea: 0.55, mountain: 0.78, mask: "island" };
      case "archipelago":
        return { sea: 0.58, mountain: 0.8, mask: "archipelago" };
      case "world":
      default:
        return { sea: 0.5, mountain: 0.74, mask: "world" };
    }
  }

  function maskFactor(nx, ny, mask, rngTable) {
    const dx = nx - 0.5;
    const dy = ny - 0.5;
    const r = Math.sqrt(dx * dx + dy * dy);
    if (mask === "continent") {
      return clamp(1.15 - r * 1.8 + (fbm(nx * 2, ny * 2, rngTable, 2) - 0.5) * 0.25, 0, 1.2);
    }
    if (mask === "island") {
      return clamp(1.05 - r * 2.4 + (fbm(nx * 3, ny * 3, rngTable, 2) - 0.5) * 0.2, 0, 1.1);
    }
    if (mask === "archipelago") {
      const cell = fbm(nx * 6, ny * 5, rngTable, 3);
      const blob = clamp(0.9 - r * 1.4, 0.15, 1);
      return clamp(blob * (0.35 + cell * 0.9), 0, 1.15);
    }
    // world: multiple landmass bias
    const a = fbm(nx * 1.4 + 2, ny * 1.2, rngTable, 2);
    const b = fbm(nx * 2.2 - 1, ny * 1.8 + 3, rngTable, 2);
    return clamp(0.75 + (a - 0.5) * 0.5 + (b - 0.5) * 0.35 - Math.pow(Math.abs(dy) * 1.1, 1.4) * 0.15, 0.2, 1.25);
  }

  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
    };
  }

  function mixHex(a, b, t) {
    const A = hexToRgb(a);
    const B = hexToRgb(b);
    const r = Math.round(lerp(A.r, B.r, t));
    const g = Math.round(lerp(A.g, B.g, t));
    const bl = Math.round(lerp(A.b, B.b, t));
    return `rgb(${r},${g},${bl})`;
  }

  /**
   * @param {object} input
   * @param {HTMLCanvasElement} canvas
   * @returns {{ ok: true, seed: string, width: number, height: number, isPlaceholder: false } | { ok: false, error: string, isPlaceholder: true }}
   */

  function placeCenters(rng, count, minDist, margin) {
    const pts = [];
    let guard = 0;
    let dist = minDist;
    while (pts.length < count && guard < 800) {
      guard++;
      const x = margin + rng() * (1 - 2 * margin);
      const y = margin + rng() * (1 - 2 * margin);
      if (pts.every((q) => Math.hypot(q.x - x, q.y - y) >= dist)) {
        pts.push({ x, y });
      }
      if (guard % 160 === 0) dist *= 0.86;
    }
    return pts;
  }

  function buildLandmasses(seed, mapType) {
    const rng = makeRng(seed, "landmasses|" + mapType + "|v2");
    const blobs = [];
    function add(cx, cy, rx, ry, ox, oy) {
      blobs.push({ cx, cy, rx, ry, ox, oy });
    }
    if (mapType === "continent") {
      const cx = 0.46 + rng() * 0.08;
      const cy = 0.46 + rng() * 0.08;
      add(cx, cy, 0.34 + rng() * 0.06, 0.30 + rng() * 0.05, rng() * 8, rng() * 8);
      // one or two lobes so the continent is not a plain oval
      add(cx + (rng() - 0.5) * 0.16, cy + (rng() - 0.5) * 0.14, 0.18 + rng() * 0.05, 0.16 + rng() * 0.04, rng() * 8, rng() * 8);
      if (rng() > 0.35) {
        add(0.16 + rng() * 0.1, 0.72 + rng() * 0.1, 0.055, 0.045, rng() * 8, rng() * 8);
      }
    } else if (mapType === "island") {
      const cx = 0.46 + rng() * 0.08;
      const cy = 0.46 + rng() * 0.08;
      add(cx, cy, 0.22 + rng() * 0.04, 0.20 + rng() * 0.04, rng() * 8, rng() * 8);
      add(cx + (rng() - 0.5) * 0.08, cy + (rng() - 0.5) * 0.08, 0.12 + rng() * 0.03, 0.11 + rng() * 0.03, rng() * 8, rng() * 8);
    } else if (mapType === "archipelago") {
      const count = 7 + ((rng() * 3) | 0); // 7-9
      const pts = placeCenters(rng, count, 0.16, 0.12);
      for (const pt of pts) {
        const rx = 0.055 + rng() * 0.035;
        const ry = 0.048 + rng() * 0.03;
        add(pt.x, pt.y, rx, ry, rng() * 8, rng() * 8);
      }
    } else {
      // world: anchor continents on separated slots so they stay distinct
      const slots = [
        [0.22, 0.30],
        [0.74, 0.28],
        [0.26, 0.70],
        [0.76, 0.68],
        [0.50, 0.48],
      ];
      for (let i = slots.length - 1; i > 0; i--) {
        const j = (rng() * (i + 1)) | 0;
        const tmp = slots[i];
        slots[i] = slots[j];
        slots[j] = tmp;
      }
      const count = 4; // always at least four anchored landmasses
      for (let i = 0; i < count; i++) {
        const cx = slots[i][0] + (rng() - 0.5) * 0.04;
        const cy = slots[i][1] + (rng() - 0.5) * 0.04;
        add(cx, cy, 0.13 + rng() * 0.03, 0.12 + rng() * 0.03, rng() * 8, rng() * 8);
      }
    }
    return blobs;
  }

  function landField(nx, ny, blobs, noiseTable, detailTable, aspect) {
    // One noise sample per pixel, reused by every landmass, keeps generation deterministic and faster.
    const n = fbm(nx * 3.2, ny * 2.8, noiseTable, 4);
    const n2 = fbm(nx * 7.6, ny * 6.8, detailTable, 3);
    let best = -1;
    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      const dx = ((nx - b.cx) * aspect) / b.rx;
      const dy = (ny - b.cy) / b.ry;
      const d = Math.sqrt(dx * dx + dy * dy);
      const ang = Math.atan2(dy, dx);
      const lobes =
        Math.sin(ang * 3 + b.ox) * 0.16 +
        Math.sin(ang * 5 + b.oy) * 0.10 +
        Math.sin(ang * 2 + b.ox * 0.7) * 0.08;
      const edge = d + lobes + (n - 0.5) * 0.62 + (n2 - 0.5) * 0.24;
      const v = 1 - edge;
      if (v > best) best = v;
    }
    const edgeDist = Math.min(nx, ny, 1 - nx, 1 - ny);
    if (edgeDist < 0.03) best -= (0.03 - edgeDist) * 8;
    return best;
  }

  function generateMap(input, canvas) {
    try {
      const seed = String(input.seed);
      const mapType = input.mapType;
      const style = input.style;
      const sizeKey = input.size;
      const labels = input.labels !== false;
      const dims = SIZE_PIXELS[sizeKey] || SIZE_PIXELS.standard;
      const width = dims.width;
      const height = dims.height;
      const palette = STYLE_PALETTES[style] || STYLE_PALETTES.parchment;
      const thr = thresholdsForType(mapType);

      const rng = makeRng(seed, mapType + "|" + style + "|" + sizeKey + "|v1");
      const noiseTable = buildNoiseTable(makeRng(seed, "noise"));
      const detailTable = buildNoiseTable(makeRng(seed, "detail"));

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) {
        return { ok: false, error: "Canvas unsupported", isPlaceholder: true };
      }

      const img = ctx.createImageData(width, height);
      const data = img.data;
      const heightmap = new Float32Array(width * height);
      const seaLevel = thr.sea;

      const landmasses = buildLandmasses(seed, mapType);
      const aspect = width / height;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const nx = x / width;
          const ny = y / height;
          const field = landField(nx, ny, landmasses, noiseTable, detailTable, aspect);
          let h;
          if (field >= 0) {
            // Interior of a placed landmass stays above sea level.
            h = seaLevel + 0.04 + field * 0.42;
          } else {
            h = seaLevel + field * 0.55;
          }
          heightmap[y * width + x] = h;
        }
      }

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = y * width + x;
          const h = heightmap[i];
          const idx = i * 4;
          let color;
          if (h < seaLevel) {
            const t = clamp(h / seaLevel, 0, 1);
            color = mixHex(palette.ocean[2], palette.ocean[0], t);
          } else if (h > thr.mountain) {
            const t = clamp((h - thr.mountain) / (1 - thr.mountain), 0, 1);
            color = mixHex(palette.land[2], palette.mountain, 0.35 + t * 0.65);
          } else {
            const t = clamp((h - seaLevel) / (thr.mountain - seaLevel), 0, 1);
            color = mixHex(palette.land[0], palette.land[2], t);
          }
          // light paper grain for parchment
          if (style === "parchment") {
            const g = (noiseTable[(x * 13 + y * 7) % noiseTable.length] - 0.5) * 10;
            const rgb = color.match(/\d+/g).map(Number);
            color = `rgb(${clamp(rgb[0] + g, 0, 255)|0},${clamp(rgb[1] + g * 0.8, 0, 255)|0},${clamp(rgb[2] + g * 0.5, 0, 255)|0})`;
          }
          if (style === "ink") {
            // ink wash: posterize land edges
            if (h >= seaLevel && h < seaLevel + 0.02) color = palette.coast;
          }
          const rgb = color.match(/\d+/g).map(Number);
          data[idx] = rgb[0];
          data[idx + 1] = rgb[1];
          data[idx + 2] = rgb[2];
          data[idx + 3] = 255;
        }
      }

      // Coast outline pass (darken near sea/land boundary)
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const i = y * width + x;
          const h = heightmap[i];
          if (h < seaLevel) continue;
          let nearSea = false;
          for (let oy = -1; oy <= 1 && !nearSea; oy++) {
            for (let ox = -1; ox <= 1; ox++) {
              if (heightmap[(y + oy) * width + (x + ox)] < seaLevel) {
                nearSea = true;
                break;
              }
            }
          }
          if (nearSea) {
            const idx = i * 4;
            const c = hexToRgb(palette.coast);
            data[idx] = Math.round(data[idx] * 0.55 + c.r * 0.45);
            data[idx + 1] = Math.round(data[idx + 1] * 0.55 + c.g * 0.45);
            data[idx + 2] = Math.round(data[idx + 2] * 0.55 + c.b * 0.45);
          }
        }
      }

      ctx.putImageData(img, 0, 0);

      // Rivers (simple downhill traces from mountain seeds)
      const riverRng = makeRng(seed, "rivers");
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const riverCount = mapType === "island" ? 4 : mapType === "archipelago" ? 6 : 10;
      for (let r = 0; r < riverCount; r++) {
        let x = (riverRng() * width) | 0;
        let y = (riverRng() * height) | 0;
        // find a high land start
        for (let tries = 0; tries < 40; tries++) {
          x = (riverRng() * width) | 0;
          y = (riverRng() * height) | 0;
          if (heightmap[y * width + x] > thr.mountain - 0.05) break;
        }
        ctx.beginPath();
        ctx.moveTo(x, y);
        let drawn = false;
        for (let step = 0; step < 180; step++) {
          const i = y * width + x;
          if (heightmap[i] < seaLevel) break;
          let bestX = x;
          let bestY = y;
          let bestH = heightmap[i];
          for (let oy = -1; oy <= 1; oy++) {
            for (let ox = -1; ox <= 1; ox++) {
              if (!ox && !oy) continue;
              const nx = x + ox;
              const ny = y + oy;
              if (nx < 1 || ny < 1 || nx >= width - 1 || ny >= height - 1) continue;
              const hh = heightmap[ny * width + nx];
              if (hh < bestH) {
                bestH = hh;
                bestX = nx;
                bestY = ny;
              }
            }
          }
          if (bestX === x && bestY === y) break;
          x = bestX;
          y = bestY;
          ctx.lineTo(x, y);
          drawn = true;
        }
        if (drawn) {
          ctx.strokeStyle = palette.river;
          ctx.globalAlpha = style === "ink" ? 0.55 : 0.7;
          ctx.lineWidth = Math.max(1, width / 600);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }

      // Compass
      const cx = width - width * 0.1;
      const cy = height - height * 0.12;
      const cr = Math.min(width, height) * 0.035;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = palette.brass;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, cr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, cr * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = palette.accent;
      ctx.beginPath();
      ctx.moveTo(0, -cr * 0.85);
      ctx.lineTo(cr * 0.18, 0);
      ctx.lineTo(0, cr * 0.85);
      ctx.lineTo(-cr * 0.18, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = palette.ink;
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.moveTo(-cr * 0.85, 0);
      ctx.lineTo(0, -cr * 0.18);
      ctx.lineTo(cr * 0.85, 0);
      ctx.lineTo(0, cr * 0.18);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = palette.ink;
      ctx.font = `${Math.max(10, width / 90)}px "Libre Baskerville", Georgia, serif`;
      ctx.textAlign = "center";
      ctx.fillText("N", 0, -cr - 6);
      ctx.restore();

      // Scale bar (bottom-left — keep clear of badges)
      const sx = width * 0.06;
      const sy = height * 0.9;
      const sw = width * 0.125;
      ctx.strokeStyle = palette.ink;
      ctx.globalAlpha = 0.8;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + sw, sy);
      ctx.moveTo(sx, sy - 4);
      ctx.lineTo(sx, sy + 4);
      ctx.moveTo(sx + sw / 2, sy - 3);
      ctx.lineTo(sx + sw / 2, sy + 3);
      ctx.moveTo(sx + sw, sy - 4);
      ctx.lineTo(sx + sw, sy + 4);
      ctx.stroke();
      ctx.fillStyle = palette.label;
      ctx.font = `${Math.max(9, width / 96)}px "Libre Baskerville", Georgia, serif`;
      ctx.textAlign = "center";
      ctx.fillText("100 leagues", sx + sw / 2, sy + 16);
      ctx.globalAlpha = 1;

      // Cartouche
      const titleRng = makeRng(seed, "title");
      const worldName = placeName(titleRng, "land");
      const boxW = Math.min(200, width * 0.22);
      const boxH = Math.max(44, height * 0.07);
      const bx = width * 0.05;
      const by = height * 0.06;
      ctx.fillStyle = palette.paper;
      ctx.globalAlpha = 0.92;
      ctx.fillRect(bx, by, boxW, boxH);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = palette.brass;
      ctx.strokeRect(bx, by, boxW, boxH);
      ctx.fillStyle = palette.ink;
      ctx.textAlign = "center";
      ctx.font = `${Math.max(11, width / 72)}px Fraunces, Georgia, serif`;
      ctx.fillText(worldName, bx + boxW / 2, by + boxH * 0.42);
      ctx.font = `${Math.max(8, width / 110)}px "Source Sans 3", sans-serif`;
      ctx.fillStyle = "#5C5348";
      const styleLabel = style.charAt(0).toUpperCase() + style.slice(1);
      ctx.fillText(`Seed ${seed} · ${styleLabel}`, bx + boxW / 2, by + boxH * 0.78);

      // Place labels
      if (labels) {
        const labelRng = makeRng(seed, "labels");
        const candidates = [];
        for (let attempt = 0; attempt < 80; attempt++) {
          const x = (labelRng() * 0.8 + 0.1) * width;
          const y = (labelRng() * 0.7 + 0.15) * height;
          const ix = x | 0;
          const iy = y | 0;
          const h = heightmap[iy * width + ix];
          if (h > seaLevel + 0.04) {
            candidates.push({ x, y, h, kind: h > thr.mountain ? "peak" : "land" });
          } else if (h < seaLevel - 0.05 && labelRng() > 0.7) {
            candidates.push({ x, y, h, kind: "sea" });
          }
        }
        // pick spaced labels
        const chosen = [];
        const minDist = Math.min(width, height) * 0.14;
        for (const c of candidates) {
          if (chosen.length >= (mapType === "island" ? 5 : 9)) break;
          if (chosen.every((o) => Math.hypot(o.x - c.x, o.y - c.y) > minDist)) {
            chosen.push(c);
          }
        }
        ctx.textAlign = "left";
        for (const c of chosen) {
          const name =
            c.kind === "sea"
              ? placeName(labelRng, "sea")
              : mapType === "archipelago" && labelRng() > 0.6
                ? placeName(labelRng, "isle")
                : placeName(labelRng, "land");
          ctx.fillStyle = c.kind === "sea" ? palette.ocean[2] : palette.label;
          const size = c.kind === "land" && c.h > thr.mountain - 0.05 ? Math.max(12, width / 64) : Math.max(10, width / 85);
          ctx.font = `italic ${size}px "Libre Baskerville", Georgia, serif`;
          ctx.globalAlpha = 0.92;
          ctx.fillText(name, c.x, c.y);
          ctx.globalAlpha = 1;
        }
      }

      // Ink style: subtle border frame
      if (style === "ink") {
        ctx.strokeStyle = palette.ink;
        ctx.lineWidth = Math.max(2, width / 240);
        ctx.strokeRect(6, 6, width - 12, height - 12);
      }

      return {
        ok: true,
        seed,
        mapType,
        style,
        size: sizeKey,
        width,
        height,
        isPlaceholder: false,
      };
    } catch (err) {
      return {
        ok: false,
        error: err && err.message ? err.message : "Generation failed",
        isPlaceholder: true,
      };
    }
  }

  function randomSeed(rng) {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const r = rng || Math.random;
    let s = "";
    const len = 8 + ((r() * 5) | 0);
    for (let i = 0; i < len; i++) s += alphabet[(r() * alphabet.length) | 0];
    return s;
  }

  function normalizeSeed(raw) {
    const s = String(raw == null ? "" : raw).trim();
    if (OPTION_META.seed.pattern.test(s)) {
      return { ok: true, value: s };
    }
    return {
      ok: false,
      value: OPTION_META.seed.default,
      message: "Use 1 to 32 letters or numbers for the seed.",
    };
  }

  function normalizeOption(kind, raw) {
    const meta = OPTION_META[kind];
    const v = String(raw == null ? "" : raw).trim().toLowerCase();
    if (meta.values.includes(v)) return { ok: true, value: v };
    return {
      ok: false,
      value: meta.default,
      message: "That option is not available. The default was used instead.",
    };
  }

  global.FMG = {
    MAP_TYPES,
    STYLES,
    SIZES,
    SIZE_PIXELS,
    OPTION_META,
    generateMap,
    randomSeed,
    normalizeSeed,
    normalizeOption,
    hashString,
  };
})(typeof window !== "undefined" ? window : globalThis);
