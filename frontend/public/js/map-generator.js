/**
 * Fantasy Map Generator — browser procedural map engine (cartographic pass)
 * Same seed + mapType + style + size + labels => same map.
 * Place names: procedural syllables (no third-party list).
 * Option values: values_status pending (PRD candidates).
 * Drawn symbols and land shapes are original — not copied from any third-party engine.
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

  // Parchment: warm paper for land AND sea (no teal ocean).
  // Ink / atlas stay distinct but share drawn symbols.
  const STYLE_PALETTES = {
    parchment: {
      ocean: ["#EFE6CF", "#E6D9B8", "#D8C9A0"],
      land: ["#EADCB8", "#E1D0A6", "#D3BF90"],
      mountain: "#2A2218",
      river: "#2F6A8C",
      lake: "#86A6B8",
      label: "#2A2218",
      paper: "#F7EFDC",
      ink: "#1F1A14",
      brass: "#8A7040",
      accent: "#8B2E2E",
      coast: "#2A2218",
      forest: "#3F5534",
      town: "#1F1A14",
      stain: "#C9A878",
      region: ["#D7C29A", "#C8B48A", "#D2BA92", "#C2AA7E"],
    },
    ink: {
      ocean: ["#EFE9DC", "#E2DCCE", "#D0C8B8"],
      land: ["#F7F3EA", "#EFE8DA", "#DDD4C2"],
      mountain: "#1F1A14",
      river: "#3A4E62",
      lake: "#A3AEB6",
      label: "#1F1A14",
      paper: "#FBF6EC",
      ink: "#1F1A14",
      brass: "#5C5348",
      accent: "#1F1A14",
      coast: "#1F1A14",
      forest: "#2A2218",
      town: "#1F1A14",
      stain: "#D4C9B4",
      region: ["#E8E0D0", "#DDD4C2", "#E2D8C6", "#D6CDBB"],
    },
    atlas: {
      ocean: ["#D8E4DC", "#C4D4C8", "#A8BCAE"],
      land: ["#E6DCC4", "#D2C4A0", "#B8A878"],
      mountain: "#5C4A32",
      river: "#2E6E92",
      lake: "#8AA9B4",
      label: "#1F2A30",
      paper: "#F4F1E8",
      ink: "#1F2A30",
      brass: "#8A7040",
      accent: "#8B2E2E",
      coast: "#2A3A30",
      forest: "#3A5C40",
      town: "#1F2A30",
      stain: "#C8B898",
      region: ["#D9CFB0", "#CBBF9A", "#D4C6A4", "#C2B48E"],
    },
  };

  const SYLLABLES_A = ["el", "or", "an", "ir", "ul", "ae", "thor", "kal", "mir", "vos", "nar", "sil", "dra", "fen", "lor", "quin", "ash", "bren", "hal", "myr", "wyn", "thal", "bry", "hel", "gas", "lyn", "dri", "os"];
  const SYLLABLES_B = ["da", "ris", "mere", "gard", "heim", "fell", "wick", "moor", "haven", "march", "crest", "vale", "ford", "spire", "grove", "reach", "holt", "shire", "bay", "point", "mark", "stead", "keep", "port", "land", "nor"];
  const SYLLABLES_C = ["sea", "isle", "cape", "sound", "deep", "pass", "gate", "ridge", "wood", "marsh", "expanse", "ocean"];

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
      const c = SYLLABLES_C[(rng() * SYLLABLES_C.length) | 0];
      const root = a.charAt(0).toUpperCase() + a.slice(1) + (rng() > 0.45 ? b : "");
      if (rng() > 0.55) name = "The " + root + " " + (c === "sea" || c === "ocean" || c === "expanse" ? c.charAt(0).toUpperCase() + c.slice(1) : "Sea");
      else if (rng() > 0.5) name = "Sea of " + root;
      else name = "The " + root;
    } else if (kind === "isle") {
      name = a.charAt(0).toUpperCase() + a.slice(1) + " " + (rng() > 0.5 ? "Isles" : "Keys");
    } else if (kind === "town") {
      const forms = [
        () => a.charAt(0).toUpperCase() + a.slice(1) + b,
        () => a.charAt(0).toUpperCase() + a.slice(1) + "ford",
        () => a.charAt(0).toUpperCase() + a.slice(1) + "wick",
        () => a.charAt(0).toUpperCase() + a.slice(1) + b + " Keep",
        () => a.charAt(0).toUpperCase() + a.slice(1) + " Port",
        () => a.charAt(0).toUpperCase() + a.slice(1) + b + " Haven",
      ];
      name = forms[(rng() * forms.length) | 0]();
    } else if (kind === "realm") {
      name = a.charAt(0).toUpperCase() + a.slice(1) + b;
    }
    return name.replace(/\s+/g, " ").trim();
  }

  function thresholdsForType(mapType) {
    switch (mapType) {
      case "continent":
        return { sea: 0.42, mountain: 0.69, mask: "continent" };
      case "island":
        return { sea: 0.48, mountain: 0.74, mask: "island" };
      case "archipelago":
        return { sea: 0.52, mountain: 0.76, mask: "archipelago" };
      case "world":
      default:
        return { sea: 0.44, mountain: 0.70, mask: "world" };
    }
  }

  function hexToRgb(hex) {
    // mixHex returns "rgb(r,g,b)", and callers sometimes nest mixHex calls,
    // so accept both "#rrggbb" and "rgb(...)" inputs.
    if (typeof hex === "string" && hex.slice(0, 4) === "rgb(") {
      const parts = hex.match(/\d+(?:\.\d+)?/g) || [];
      return { r: Number(parts[0]) || 0, g: Number(parts[1]) || 0, b: Number(parts[2]) || 0 };
    }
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

  /**
   * Build overlapping elliptical lobes that read as continents / islands.
   * World maps get one dominant irregular continent plus a secondary mass —
   * not four equal potato blobs in the corners.
   */
  function buildLandmasses(seed, mapType) {
    const rng = makeRng(seed, "landmasses|" + mapType + "|v4");
    const blobs = [];
    function add(cx, cy, rx, ry, ox, oy, jagged) {
      blobs.push({
        cx, cy, rx, ry, ox, oy,
        jagged: jagged == null ? 1 : jagged,
      });
    }

    if (mapType === "continent") {
      const cx = 0.48 + (rng() - 0.5) * 0.08;
      const cy = 0.48 + (rng() - 0.5) * 0.08;
      // Large primary body
      add(cx, cy, 0.46 + rng() * 0.06, 0.40 + rng() * 0.05, rng() * 10, rng() * 10, 1.45);
      // Connected lobes / peninsulas
      const lobes = 3 + ((rng() * 2) | 0);
      for (let i = 0; i < lobes; i++) {
        const ang = (i / lobes) * Math.PI * 2 + rng() * 0.6;
        const dist = 0.18 + rng() * 0.16;
        add(
          cx + Math.cos(ang) * dist,
          cy + Math.sin(ang) * dist * 0.9,
          0.18 + rng() * 0.11,
          0.15 + rng() * 0.09,
          rng() * 10,
          rng() * 10,
          1.4
        );
      }
      // Small offshore islet
      if (rng() > 0.4) {
        const ang = rng() * Math.PI * 2;
        add(cx + Math.cos(ang) * 0.42, cy + Math.sin(ang) * 0.38, 0.05 + rng() * 0.03, 0.04 + rng() * 0.025, rng() * 8, rng() * 8, 1.2);
      }
    } else if (mapType === "island") {
      const cx = 0.48 + (rng() - 0.5) * 0.06;
      const cy = 0.48 + (rng() - 0.5) * 0.06;
      add(cx, cy, 0.34 + rng() * 0.06, 0.30 + rng() * 0.05, rng() * 10, rng() * 10, 1.55);
      add(cx + (rng() - 0.5) * 0.14, cy + (rng() - 0.5) * 0.12, 0.18 + rng() * 0.06, 0.16 + rng() * 0.05, rng() * 10, rng() * 10, 1.5);
      if (rng() > 0.35) {
        add(cx + (rng() - 0.5) * 0.22, cy + (rng() - 0.5) * 0.2, 0.07 + rng() * 0.03, 0.06 + rng() * 0.025, rng() * 8, rng() * 8, 1.3);
      }
    } else if (mapType === "archipelago") {
      const count = 8 + ((rng() * 4) | 0);
      const pts = placeCenters(rng, count, 0.14, 0.1);
      for (const pt of pts) {
        const rx = 0.045 + rng() * 0.045;
        const ry = 0.04 + rng() * 0.04;
        add(pt.x, pt.y, rx, ry, rng() * 10, rng() * 10, 1.55);
        if (rng() > 0.55) {
          add(pt.x + (rng() - 0.5) * 0.04, pt.y + (rng() - 0.5) * 0.04, rx * 0.55, ry * 0.55, rng() * 8, rng() * 8, 1.4);
        }
      }
    } else {
      // world: one dominant continent + one secondary + optional islets
      const side = rng() > 0.5 ? 1 : -1;
      const mainCx = 0.42 + side * 0.06 + (rng() - 0.5) * 0.05;
      const mainCy = 0.46 + (rng() - 0.5) * 0.08;
      add(mainCx, mainCy, 0.40 + rng() * 0.06, 0.36 + rng() * 0.05, rng() * 10, rng() * 10, 1.5);
      const mainLobes = 4 + ((rng() * 2) | 0);
      for (let i = 0; i < mainLobes; i++) {
        const ang = (i / mainLobes) * Math.PI * 2 + rng() * 0.5;
        const dist = 0.16 + rng() * 0.18;
        add(
          mainCx + Math.cos(ang) * dist,
          mainCy + Math.sin(ang) * dist * 0.85,
          0.15 + rng() * 0.11,
          0.13 + rng() * 0.09,
          rng() * 10,
          rng() * 10,
          1.45
        );
      }
      // Secondary landmass on the opposite side
      const secCx = 0.5 - side * 0.28 + (rng() - 0.5) * 0.06;
      const secCy = 0.55 + (rng() - 0.5) * 0.18;
      add(secCx, secCy, 0.18 + rng() * 0.05, 0.15 + rng() * 0.04, rng() * 10, rng() * 10, 1.4);
      add(secCx + (rng() - 0.5) * 0.08, secCy + (rng() - 0.5) * 0.07, 0.08 + rng() * 0.04, 0.07 + rng() * 0.03, rng() * 8, rng() * 8, 1.3);
      // A couple of small remote islands
      const islets = 1 + ((rng() * 2) | 0);
      for (let i = 0; i < islets; i++) {
        add(0.12 + rng() * 0.76, 0.12 + rng() * 0.76, 0.035 + rng() * 0.025, 0.03 + rng() * 0.02, rng() * 8, rng() * 8, 1.4);
      }
    }
    return blobs;
  }

  function frameMetrics(width) {
    const outer = Math.max(10, width * 0.018);
    const inner = outer + Math.max(4, width * 0.008);
    return { outer, inner };
  }

  function bannerTop(width, height) {
    // Keep the whole ribbon below the inner decorative border, with a visible gap.
    return frameMetrics(width).inner + Math.max(12, height * 0.028);
  }

  function landField(nx, ny, blobs, noiseTable, detailTable, jaggedTable, aspect, width, height) {
    // Strong multi-octave coast noise so shores read as jagged, not smooth potatoes.
    const n = fbm(nx * 3.4, ny * 3.0, noiseTable, 5);
    const n2 = fbm(nx * 9.5, ny * 8.5, detailTable, 4);
    const n3 = fbm(nx * 18.0, ny * 16.0, jaggedTable, 3);
    let best = -1;
    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      const dx = ((nx - b.cx) * aspect) / b.rx;
      const dy = (ny - b.cy) / b.ry;
      const d = Math.sqrt(dx * dx + dy * dy);
      const ang = Math.atan2(dy, dx);
      const j = b.jagged || 1;
      // Angular lobes shape the shoreline only. They depend on angle alone, so
      // letting them run inland paints radial spokes from each blob centre.
      // Fade them out toward the interior; keep full strength near the coast.
      const coastBand = smoothstep(clamp((d - 0.42) / 0.5, 0, 1));
      const lobes =
        coastBand *
        (Math.sin(ang * 2.5 + b.ox) * 0.18 * j +
          Math.sin(ang * 5 + b.oy) * 0.12 * j +
          Math.sin(ang * 9 + b.ox * 0.7) * 0.08 * j +
          Math.sin(ang * 14 + b.oy * 1.3) * 0.045 * j);
      const edge =
        d +
        lobes +
        (n - 0.5) * 0.85 * j +
        (n2 - 0.5) * 0.42 * j +
        (n3 - 0.5) * 0.22 * j;
      const v = 1 - edge;
      if (v > best) best = v;
    }
    // Force open sea between the coastline and the inner decorative border.
    const px = nx * width;
    const py = ny * height;
    const edgePx = Math.min(px, py, width - px, height - py);
    const inner = frameMetrics(width).inner;
    const keep = inner + Math.max(8, width * 0.01);
    const fade = Math.max(22, Math.min(width, height) * 0.045);
    if (edgePx < keep + fade) {
      const t = smoothstep(clamp((edgePx - keep) / fade, 0, 1));
      best = best * t - (1 - t) * 0.62;
    }
    return best;
  }

  function drawMeanderingRivers(ctx, opts) {
    const { seed, mapType, style, width, height, heightmap, seaLevel, color } = opts;
    const rng = makeRng(seed, "rivers|meander|v2");
    const flowTable = buildNoiseTable(makeRng(seed, "rivers|flow|v2"));
    const n = width * height;
    const scale = width / 960;
    const isLand = (x, y) => {
      const xi = Math.round(x);
      const yi = Math.round(y);
      if (xi < 0 || yi < 0 || xi >= width || yi >= height) return false;
      return heightmap[yi * width + xi] >= seaLevel;
    };

    // Distance (in pixels) from each land pixel to the nearest sea pixel. Sea is 0.
    const dist = new Float32Array(n);
    const INF = 1e9;
    for (let i = 0; i < n; i++) dist[i] = heightmap[i] < seaLevel ? 0 : INF;
    const D1 = 1;
    const D2 = Math.SQRT2;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        if (dist[i] === 0) continue;
        let d = dist[i];
        if (x > 0) d = Math.min(d, dist[i - 1] + D1);
        if (y > 0) {
          d = Math.min(d, dist[i - width] + D1);
          if (x > 0) d = Math.min(d, dist[i - width - 1] + D2);
          if (x < width - 1) d = Math.min(d, dist[i - width + 1] + D2);
        }
        dist[i] = d;
      }
    }
    for (let y = height - 1; y >= 0; y--) {
      for (let x = width - 1; x >= 0; x--) {
        const i = y * width + x;
        if (dist[i] === 0) continue;
        let d = dist[i];
        if (x < width - 1) d = Math.min(d, dist[i + 1] + D1);
        if (y < height - 1) {
          d = Math.min(d, dist[i + width] + D1);
          if (x < width - 1) d = Math.min(d, dist[i + width + 1] + D2);
          if (x > 0) d = Math.min(d, dist[i + width - 1] + D2);
        }
        dist[i] = d;
      }
    }
    const distAt = (x, y) => {
      const xi = clamp(Math.round(x), 0, width - 1);
      const yi = clamp(Math.round(y), 0, height - 1);
      return dist[yi * width + xi];
    };

    // Flow potential: distance to coast, warped by smooth noise so descent paths bend.
    const noiseAmp = 9 * scale;
    const potential = (x, y) => {
      const nx = x / width;
      const ny = y / height;
      const w = fbm(nx * 5.5 + 11.3, ny * 5.5 + 4.7, flowTable, 3) - 0.5;
      return distAt(x, y) + w * noiseAmp * 2;
    };
    const gradient = (x, y) => {
      const e = 2 * scale;
      return {
        gx: (potential(x + e, y) - potential(x - e, y)) / (2 * e),
        gy: (potential(x, y + e) - potential(x, y - e)) / (2 * e),
      };
    };

    const minSourceDist = (mapType === "archipelago" ? 14 : mapType === "island" ? 26 : 30) * scale;
    const minLen = (mapType === "archipelago" ? 22 : 40) * scale;
    const target = mapType === "archipelago" ? 7 : mapType === "island" ? 4 : mapType === "continent" ? 7 : 9;
    const spacing = (mapType === "archipelago" ? 26 : 46) * scale;

    // Candidate sources: inland land pixels, visited in a seeded random order.
    const candidates = [];
    for (let k = 0; k < 3000; k++) {
      const x = 2 + ((rng() * (width - 4)) | 0);
      const y = 2 + ((rng() * (height - 4)) | 0);
      const i = y * width + x;
      if (heightmap[i] >= seaLevel && dist[i] >= minSourceDist) candidates.push({ x, y });
    }

    const accepted = [];
    const sources = [];

    function trace(sx, sy) {
      const pts = [{ x: sx + 0.5, y: sy + 0.5 }];
      let x = sx + 0.5;
      let y = sy + 0.5;
      let hx = 0;
      let hy = 0;
      const stepLen = 1.5 * scale;
      const maxSteps = Math.ceil((width + height) / stepLen);
      let reached = false;
      for (let step = 0; step < maxSteps; step++) {
        if (distAt(x, y) <= 1.6) {
          reached = true;
          break;
        }
        const g = gradient(x, y);
        let dx = -g.gx;
        let dy = -g.gy;
        let m = Math.hypot(dx, dy);
        if (m < 1e-6) {
          // Flat spot in the warped field: fall back to the plain coast-distance gradient.
          const e = 2 * scale;
          dx = -(distAt(x + e, y) - distAt(x - e, y));
          dy = -(distAt(x, y + e) - distAt(x, y - e));
          m = Math.hypot(dx, dy);
          if (m < 1e-6) break;
        }
        dx /= m;
        dy /= m;
        // Heading inertia keeps the course smooth instead of jittering between cells.
        hx = hx * 0.55 + dx * 0.45;
        hy = hy * 0.55 + dy * 0.45;
        const hm = Math.hypot(hx, hy) || 1;
        hx /= hm;
        hy /= hm;
        let nx2 = x + hx * stepLen;
        let ny2 = y + hy * stepLen;
        if (!isLand(nx2, ny2)) {
          // Try the un-smoothed downhill direction, then stop at the shore.
          nx2 = x + dx * stepLen;
          ny2 = y + dy * stepLen;
          if (!isLand(nx2, ny2)) {
            reached = true;
            break;
          }
          hx = dx;
          hy = dy;
        }
        // Do not let a course wander back uphill in coast distance for long.
        x = nx2;
        y = ny2;
        pts.push({ x, y });
      }
      return { pts, reached };
    }

    function resample(pts, gap) {
      if (pts.length < 2) return pts.slice();
      const out = [pts[0]];
      let carry = 0;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const seg = Math.hypot(b.x - a.x, b.y - a.y);
        let t = gap - carry;
        while (t <= seg) {
          const f = t / seg;
          out.push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f });
          t += gap;
        }
        carry = seg - (t - gap);
      }
      const last = pts[pts.length - 1];
      const tail = out[out.length - 1];
      if (Math.hypot(last.x - tail.x, last.y - tail.y) > gap * 0.3) out.push(last);
      return out;
    }

    function pathLength(pts) {
      let len = 0;
      for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      return len;
    }

    function meander(pts) {
      const len = pathLength(pts);
      if (pts.length < 4 || len < minLen) return null;
      const amp = clamp(len * 0.11, 5 * scale, 20 * scale);
      const waves = 1.5 + rng() * 1.3;
      const phase = rng() * Math.PI * 2;
      const waves2 = waves * 2.3 + 0.4;
      const phase2 = rng() * Math.PI * 2;
      const side = rng() < 0.5 ? -1 : 1;
      const cum = [0];
      for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
      for (let shrink = 0; shrink < 5; shrink++) {
        const a = amp * Math.pow(0.65, shrink) * side;
        const out = [];
        let ok = true;
        for (let i = 0; i < pts.length; i++) {
          const t = cum[i] / len;
          const prev = pts[Math.max(0, i - 1)];
          const next = pts[Math.min(pts.length - 1, i + 1)];
          let tx = next.x - prev.x;
          let ty = next.y - prev.y;
          const tm = Math.hypot(tx, ty) || 1;
          tx /= tm;
          ty /= tm;
          const env = Math.sin(Math.PI * t);
          const off = a * env * (Math.sin(2 * Math.PI * waves * t + phase) + 0.35 * Math.sin(2 * Math.PI * waves2 * t + phase2));
          const px = pts[i].x - ty * off;
          const py = pts[i].y + tx * off;
          if (!isLand(px, py)) {
            ok = false;
            break;
          }
          out.push({ x: px, y: py });
        }
        if (ok) return out;
      }
      return null;
    }

    function chaikin(pts, iterations) {
      let cur = pts;
      for (let it = 0; it < iterations; it++) {
        if (cur.length < 3) break;
        const out = [cur[0]];
        for (let i = 0; i < cur.length - 1; i++) {
          const a = cur[i];
          const b = cur[i + 1];
          out.push({ x: a.x * 0.75 + b.x * 0.25, y: a.y * 0.75 + b.y * 0.25 });
          out.push({ x: a.x * 0.25 + b.x * 0.75, y: a.y * 0.25 + b.y * 0.75 });
        }
        out.push(cur[cur.length - 1]);
        cur = out;
      }
      return cur;
    }

    function segmentOnLand(a, b) {
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      const steps = Math.max(1, Math.ceil(d / (0.75 * scale)));
      for (let s = 0; s <= steps; s++) {
        const f = s / steps;
        if (!isLand(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f)) return false;
      }
      return true;
    }

    // Keep only the prefix that stays entirely on land.
    function clipToLand(pts) {
      const out = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        if (!segmentOnLand(pts[i - 1], pts[i])) break;
        out.push(pts[i]);
      }
      return out;
    }

    function curvatureStats(pts) {
      const len = pathLength(pts);
      const a = pts[0];
      const b = pts[pts.length - 1];
      const chord = Math.hypot(b.x - a.x, b.y - a.y) || 1e-6;
      let maxDev = 0;
      let turns = 0;
      let prevSign = 0;
      for (let i = 1; i < pts.length - 1; i++) {
        const p = pts[i];
        const dev = Math.abs((b.x - a.x) * (a.y - p.y) - (a.x - p.x) * (b.y - a.y)) / chord;
        if (dev > maxDev) maxDev = dev;
        const ux = pts[i].x - pts[i - 1].x;
        const uy = pts[i].y - pts[i - 1].y;
        const vx = pts[i + 1].x - pts[i].x;
        const vy = pts[i + 1].y - pts[i].y;
        const cross = ux * vy - uy * vx;
        const sign = cross > 1e-4 ? 1 : cross < -1e-4 ? -1 : 0;
        if (sign !== 0) {
          if (prevSign !== 0 && sign !== prevSign) turns++;
          prevSign = sign;
        }
      }
      // Longest run that stays within a narrow band of its own chord: catches straight scratches.
      return { len, chord, sinuosity: len / chord, maxDev, turns };
    }

    function tooCloseToExisting(pts) {
      const near = 9 * scale;
      let close = 0;
      for (const p of pts) {
        let hit = false;
        for (const river of accepted) {
          for (const q of river) {
            if (Math.abs(q.x - p.x) < near && Math.abs(q.y - p.y) < near && Math.hypot(q.x - p.x, q.y - p.y) < near) {
              hit = true;
              break;
            }
          }
          if (hit) break;
        }
        if (hit) close++;
      }
      return close / pts.length > 0.3;
    }

    for (const c of candidates) {
      if (accepted.length >= target) break;
      if (sources.some((q) => Math.hypot(q.x - c.x, q.y - c.y) < spacing)) continue;
      const traced = trace(c.x, c.y);
      if (!traced.reached || traced.pts.length < 4) continue;
      let pts = resample(traced.pts, 4 * scale);
      pts = meander(pts);
      if (!pts) continue;
      pts = chaikin(pts, 3);
      pts = clipToLand(pts);
      if (pts.length < 4) continue;
      const end = pts[pts.length - 1];
      // Must finish at the coast (within a couple of pixels of the sea), never inland-only.
      if (distAt(end.x, end.y) > 3.2 * scale) continue;
      const st = curvatureStats(pts);
      if (st.len < minLen) continue;
      if (st.sinuosity < 1.12) continue;
      if (st.maxDev < 5 * scale) continue;
      if (tooCloseToExisting(pts)) continue;
      accepted.push(pts);
      sources.push(c);
    }

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = color;
    ctx.globalAlpha = style === "ink" ? 0.78 : 0.95;
    for (const pts of accepted) {
      // Slightly wider toward the mouth.
      const chunks = 6;
      const per = Math.max(1, Math.ceil((pts.length - 1) / chunks));
      for (let c = 0; c < pts.length - 1; c += per) {
        const frac = c / Math.max(1, pts.length - 1);
        ctx.lineWidth = Math.max(1.15, (1.1 + frac * 1.15) * scale * 1.25);
        ctx.beginPath();
        ctx.moveTo(pts[c].x, pts[c].y);
        const endIdx = Math.min(pts.length - 1, c + per);
        for (let i = c + 1; i <= endIdx; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
      }
    }
    ctx.restore();
    return accepted;
  }


  function sampleLandPoints(heightmap, width, height, seaLevel, thrMountain, rng, opts) {
    const {
      count,
      minH,
      maxH,
      step,
      minDist,
      preferPeak,
    } = opts;
    const pts = [];
    const margin = Math.max(8, (width * 0.04) | 0);
    for (let y = margin; y < height - margin; y += step) {
      for (let x = margin; x < width - margin; x += step) {
        const h = heightmap[y * width + x];
        if (h < minH || h > maxH) continue;
        if (h < seaLevel) continue;
        // Reject coast fringe for mountains/forests
        let nearSea = false;
        const r = 3;
        for (let oy = -r; oy <= r && !nearSea; oy++) {
          for (let ox = -r; ox <= r; ox++) {
            const xx = x + ox;
            const yy = y + oy;
            if (xx < 0 || yy < 0 || xx >= width || yy >= height) continue;
            if (heightmap[yy * width + xx] < seaLevel) {
              nearSea = true;
              break;
            }
          }
        }
        if (nearSea && preferPeak) continue;
        if (nearSea && opts.rejectCoast) continue;
        // Local peak preference
        if (preferPeak) {
          let higher = 0;
          for (let oy = -2; oy <= 2; oy++) {
            for (let ox = -2; ox <= 2; ox++) {
              if (heightmap[(y + oy) * width + (x + ox)] > h) higher++;
            }
          }
          if (higher > 3) continue;
        }
        if (rng() > (opts.accept || 0.35)) continue;
        if (pts.every((p) => Math.hypot(p.x - x, p.y - y) >= minDist)) {
          pts.push({ x, y, h });
          if (pts.length >= count) return pts;
        }
      }
    }
    return pts;
  }

  function drawMountainGlyph(ctx, x, y, scale, color, paper) {
    const s = scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const base = s * 0.46;
    const peak = -s * 0.92;
    const left = -s * 0.62;
    const right = s * 0.62;
    ctx.beginPath();
    ctx.moveTo(left, base);
    ctx.lineTo(0, peak);
    ctx.lineTo(right, base);
    ctx.closePath();
    ctx.fillStyle = paper || "#E7D7B0";
    ctx.globalAlpha = 0.92;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, peak);
    ctx.lineTo(right, base);
    ctx.lineTo(s * 0.06, base);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.38;
    ctx.fill();
    ctx.globalAlpha = 0.95;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.15, s * 0.075);
    ctx.beginPath();
    ctx.moveTo(left, base);
    ctx.lineTo(0, peak);
    ctx.lineTo(right, base);
    ctx.closePath();
    ctx.stroke();
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = Math.max(0.8, s * 0.045);
    ctx.beginPath();
    ctx.moveTo(0, peak);
    ctx.lineTo(s * 0.04, base * 0.85);
    ctx.stroke();
    ctx.restore();
  }

  function drawTreeGlyph(ctx, x, y, scale, color) {
    const s = scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineJoin = "round";
    ctx.globalAlpha = 0.9;
    ctx.fillRect(-s * 0.07, s * 0.18, s * 0.14, s * 0.32);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.78);
    ctx.lineTo(s * 0.4, -s * 0.02);
    ctx.lineTo(-s * 0.4, -s * 0.02);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.42);
    ctx.lineTo(s * 0.5, s * 0.28);
    ctx.lineTo(-s * 0.5, s * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawTownMark(ctx, x, y, scale, color, kind) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(0.8, scale * 0.1);
    ctx.globalAlpha = 0.95;
    if (kind === "keep") {
      const s = scale * 0.9;
      ctx.strokeRect(-s * 0.35, -s * 0.15, s * 0.7, s * 0.55);
      ctx.beginPath();
      ctx.moveTo(-s * 0.35, -s * 0.15);
      ctx.lineTo(0, -s * 0.55);
      ctx.lineTo(s * 0.35, -s * 0.15);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.6, scale * 0.22), 0, Math.PI * 2);
      ctx.fill();
      if (kind === "port") {
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(2.4, scale * 0.38), 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawDecorativeBorder(ctx, width, height, palette, style) {
    const m = Math.max(10, width * 0.018);
    const m2 = m + Math.max(4, width * 0.008);
    ctx.save();
    ctx.strokeStyle = palette.ink;
    ctx.globalAlpha = style === "ink" ? 0.9 : 0.75;
    ctx.lineWidth = Math.max(1.5, width / 320);
    ctx.strokeRect(m, m, width - 2 * m, height - 2 * m);
    ctx.globalAlpha = style === "ink" ? 0.55 : 0.4;
    ctx.lineWidth = Math.max(0.8, width / 480);
    ctx.strokeRect(m2, m2, width - 2 * m2, height - 2 * m2);
    // Corner ornaments
    const c = Math.max(8, width * 0.018);
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = Math.max(1, width / 400);
    const corners = [
      [m, m],
      [width - m, m],
      [m, height - m],
      [width - m, height - m],
    ];
    for (const [cx, cy] of corners) {
      const sx = cx < width / 2 ? 1 : -1;
      const sy = cy < height / 2 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(cx + sx * c, cy);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx, cy + sy * c);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawTitleBanner(ctx, width, height, palette, title) {
    const fontSize = Math.max(14, width / 42);
    ctx.save();
    ctx.font = `700 ${fontSize}px Fraunces, Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const metrics = ctx.measureText(title);
    const padX = Math.max(18, width * 0.02);
    const padY = Math.max(8, height * 0.012);
    const boxW = Math.min(width * 0.72, metrics.width + padX * 2);
    const boxH = fontSize + padY * 2;
    const bx = (width - boxW) / 2;
    const by = bannerTop(width, height);
    const notch = boxH * 0.34;
    const fold = Math.max(6, boxH * 0.22);
    // Soft shadow under the ribbon
    ctx.fillStyle = "rgba(31,26,20,0.18)";
    ctx.beginPath();
    ctx.moveTo(bx + 2, by + 3);
    ctx.lineTo(bx + boxW + 2, by + 3);
    ctx.lineTo(bx + boxW + notch + 2, by + boxH / 2 + 3);
    ctx.lineTo(bx + boxW + 2, by + boxH + 3);
    ctx.lineTo(bx + 2, by + boxH + 3);
    ctx.lineTo(bx - notch + 2, by + boxH / 2 + 3);
    ctx.closePath();
    ctx.fill();
    // Main ribbon
    ctx.fillStyle = palette.paper;
    ctx.globalAlpha = 0.97;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + boxW, by);
    ctx.lineTo(bx + boxW + notch, by + boxH / 2);
    ctx.lineTo(bx + boxW, by + boxH);
    ctx.lineTo(bx, by + boxH);
    ctx.lineTo(bx - notch, by + boxH / 2);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = palette.brass;
    ctx.lineWidth = Math.max(1.2, width / 360);
    ctx.stroke();
    ctx.strokeStyle = palette.ink;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = Math.max(0.7, width / 520);
    ctx.strokeRect(bx + 3, by + 3, boxW - 6, boxH - 6);
    ctx.globalAlpha = 1;
    // Fold notches
    ctx.fillStyle = mixHex(palette.paper, palette.ink, 0.12);
    ctx.beginPath();
    ctx.moveTo(bx, by + boxH);
    ctx.lineTo(bx - notch, by + boxH / 2);
    ctx.lineTo(bx - notch + fold, by + boxH / 2 + fold * 0.2);
    ctx.lineTo(bx, by + boxH - 1);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(bx + boxW, by + boxH);
    ctx.lineTo(bx + boxW + notch, by + boxH / 2);
    ctx.lineTo(bx + boxW + notch - fold, by + boxH / 2 + fold * 0.2);
    ctx.lineTo(bx + boxW, by + boxH - 1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = palette.ink;
    ctx.fillText(title, width / 2, by + boxH / 2 + 1);
    ctx.restore();
  }

  function drawCompass(ctx, width, height, palette) {
    const cx = width - width * 0.09;
    const cy = height - height * 0.115;
    const cr = Math.min(width, height) * 0.048;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalAlpha = 0.94;
    ctx.strokeStyle = palette.ink;
    ctx.fillStyle = palette.paper;
    ctx.lineWidth = Math.max(1, width / 500);
    ctx.beginPath();
    ctx.arc(0, 0, cr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, cr * 0.78, 0, Math.PI * 2);
    ctx.stroke();
    // Cardinal diamond points
    function petal(angle, color, alpha, len) {
      ctx.save();
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(0, -cr * len);
      ctx.lineTo(cr * 0.14, 0);
      ctx.lineTo(0, cr * 0.12);
      ctx.lineTo(-cr * 0.14, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    petal(0, palette.accent, 0.95, 0.88);
    petal(Math.PI, palette.ink, 0.7, 0.78);
    petal(Math.PI / 2, palette.ink, 0.45, 0.62);
    petal(-Math.PI / 2, palette.ink, 0.45, 0.62);
    // Cross ticks
    ctx.globalAlpha = 0.55;
    ctx.strokeStyle = palette.ink;
    ctx.lineWidth = Math.max(0.8, width / 700);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * cr * 0.82, Math.sin(a) * cr * 0.82);
      ctx.lineTo(Math.cos(a) * cr * 0.95, Math.sin(a) * cr * 0.95);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = palette.ink;
    const fs = Math.max(8, width / 100);
    ctx.font = `700 ${fs}px "Libre Baskerville", Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("N", 0, -cr - fs * 0.7);
    ctx.globalAlpha = 0.85;
    ctx.font = `600 ${Math.max(7, fs * 0.85)}px "Libre Baskerville", Georgia, serif`;
    ctx.fillText("E", cr + fs * 0.55, 1);
    ctx.fillText("S", 0, cr + fs * 0.7);
    ctx.fillText("W", -cr - fs * 0.55, 1);
    ctx.restore();
  }

  function drawScaleBar(ctx, width, height, palette) {
    const sx = width * 0.07;
    const sy = height * 0.9;
    const sw = width * 0.13;
    ctx.save();
    ctx.strokeStyle = palette.ink;
    ctx.fillStyle = palette.label;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = Math.max(1.2, width / 600);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + sw, sy);
    ctx.moveTo(sx, sy - 5);
    ctx.lineTo(sx, sy + 5);
    ctx.moveTo(sx + sw / 2, sy - 3);
    ctx.lineTo(sx + sw / 2, sy + 3);
    ctx.moveTo(sx + sw, sy - 5);
    ctx.lineTo(sx + sw, sy + 5);
    ctx.stroke();
    // Filled half
    ctx.globalAlpha = 0.35;
    ctx.fillRect(sx, sy - 2, sw / 2, 4);
    ctx.globalAlpha = 0.9;
    ctx.font = `${Math.max(9, width / 100)}px "Libre Baskerville", Georgia, serif`;
    ctx.textAlign = "center";
    ctx.fillText("500 leagues", sx + sw / 2, sy + 16);
    ctx.restore();
  }

  function titleFor(mapType, worldName) {
    const n = worldName.toUpperCase();
    if (mapType === "continent") return "THE REALM OF " + n;
    if (mapType === "island") return "THE ISLE OF " + n;
    if (mapType === "archipelago") return "THE ISLES OF " + n;
    return "THE WORLD OF " + n;
  }


  function titleBannerBox(ctx, width, height, title) {
    const fontSize = Math.max(14, width / 42);
    ctx.save();
    ctx.font = "700 " + fontSize + "px Fraunces, Georgia, serif";
    const metrics = ctx.measureText(title);
    ctx.restore();
    const padX = Math.max(18, width * 0.02);
    const padY = Math.max(8, height * 0.012);
    const boxW = Math.min(width * 0.72, metrics.width + padX * 2);
    const boxH = fontSize + padY * 2;
    const bx = (width - boxW) / 2;
    const by = bannerTop(width, height);
    const notch = boxH * 0.28;
    return { x: bx - notch, y: by, w: boxW + notch * 2, h: boxH };
  }

  function rectsOverlap(a, b, pad) {
    const p = pad || 0;
    return !(a.x + a.w + p < b.x || b.x + b.w + p < a.x || a.y + a.h + p < b.y || b.y + b.h + p < a.y);
  }

  function pointInRect(x, y, r, pad) {
    const p = pad || 0;
    return x >= r.x - p && x <= r.x + r.w + p && y >= r.y - p && y <= r.y + r.h + p;
  }

  function landAt(heightmap, width, height, seaLevel, x, y) {
    const xi = Math.round(x);
    const yi = Math.round(y);
    if (xi < 1 || yi < 1 || xi >= width - 1 || yi >= height - 1) return false;
    return heightmap[yi * width + xi] >= seaLevel;
  }

  function inlandAt(heightmap, width, height, seaLevel, x, y, radius) {
    if (!landAt(heightmap, width, height, seaLevel, x, y)) return false;
    const r = radius;
    const step = Math.max(1, (r / 2) | 0);
    for (let oy = -r; oy <= r; oy += step) {
      for (let ox = -r; ox <= r; ox += step) {
        if (!landAt(heightmap, width, height, seaLevel, x + ox, y + oy)) return false;
      }
    }
    return true;
  }


  function pointInPoly(px, py, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x, yi = pts[i].y, xj = pts[j].x, yj = pts[j].y;
      if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  // Small irregular lakes: wobbly ink-outlined water shapes in a muted blue.
  function drawLakes(ctx, opts) {
    const { seed, mapType, width, height, heightmap, seaLevel, palette } = opts;
    const rng = makeRng(seed, "lakes|v2");
    const target = mapType === "island" ? 1 : mapType === "archipelago" ? 1 + ((rng() * 2) | 0) : 2 + ((rng() * 2) | 0);
    const lakes = [];
    const minEdge = Math.max(18, width * 0.04);
    for (let attempt = 0; attempt < 600 && lakes.length < target; attempt++) {
      const x = minEdge + rng() * (width - 2 * minEdge);
      const y = minEdge + rng() * (height - 2 * minEdge);
      if (!inlandAt(heightmap, width, height, seaLevel, x, y, Math.max(12, width / 48))) continue;
      const h = heightmap[(Math.round(y) * width) + Math.round(x)];
      if (h > seaLevel + 0.18) continue; // prefer lower basins
      if (lakes.some((q) => Math.hypot(q.x - x, q.y - y) < width * 0.14)) continue;
      const rx = Math.max(6, width * (0.010 + rng() * 0.007));
      const ry = rx * (0.5 + rng() * 0.3);
      const rot = rng() * Math.PI;
      const n = 12;
      const phase1 = rng() * Math.PI * 2;
      const phase2 = rng() * Math.PI * 2;
      const pts = [];
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        const wob = 1 + 0.24 * Math.sin(a * 2 + phase1) + 0.16 * Math.sin(a * 3 + phase2) + 0.08 * Math.sin(a * 5 + phase1 * 1.7) + (rng() - 0.5) * 0.1;
        const lx = Math.cos(a) * rx * wob;
        const ly = Math.sin(a) * ry * wob;
        pts.push({ x: x + lx * Math.cos(rot) - ly * Math.sin(rot), y: y + lx * Math.sin(rot) + ly * Math.cos(rot) });
      }
      // Keep the whole shape well inland
      let ok = true;
      for (const p of pts) {
        if (!inlandAt(heightmap, width, height, seaLevel, p.x, p.y, Math.max(4, width / 160))) { ok = false; break; }
      }
      if (!ok) continue;
      lakes.push({ x, y, rx, ry, pts });
    }
    const outline = mixHex(palette.river, palette.ink, 0.45);
    for (const lake of lakes) {
      const pts = lake.pts;
      ctx.save();
      ctx.beginPath();
      const m0 = { x: (pts[pts.length - 1].x + pts[0].x) / 2, y: (pts[pts.length - 1].y + pts[0].y) / 2 };
      ctx.moveTo(m0.x, m0.y);
      for (let k = 0; k < pts.length; k++) {
        const cur = pts[k];
        const nxt = pts[(k + 1) % pts.length];
        ctx.quadraticCurveTo(cur.x, cur.y, (cur.x + nxt.x) / 2, (cur.y + nxt.y) / 2);
      }
      ctx.closePath();
      ctx.fillStyle = palette.lake || palette.river;
      ctx.globalAlpha = 0.85;
      ctx.fill();
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = outline;
      ctx.lineWidth = Math.max(0.7, width / 1100);
      ctx.stroke();
      ctx.restore();
      // Punch heightmap so labels/trees treat the lake as water
      const x0 = Math.max(1, Math.floor(lake.x - lake.rx * 1.4));
      const x1 = Math.min(width - 2, Math.ceil(lake.x + lake.rx * 1.4));
      const y0 = Math.max(1, Math.floor(lake.y - lake.rx * 1.4));
      const y1 = Math.min(height - 2, Math.ceil(lake.y + lake.rx * 1.4));
      for (let yy = y0; yy <= y1; yy++) {
        for (let xx = x0; xx <= x1; xx++) {
          if (pointInPoly(xx + 0.5, yy + 0.5, pts)) heightmap[yy * width + xx] = seaLevel - 0.04;
        }
      }
    }
    return lakes;
  }

  // Political regions: noise-warped nearest-centre ownership, drawn as
  // continuous ink border lines that stay on inland land and break around labels.
  function buildRegions(opts) {
    const { seed, mapType, width, height, heightmap, seaLevel, banner } = opts;
    const rng = makeRng(seed, "regions|v2");
    const count = mapType === "island" ? 3 : mapType === "archipelago" ? 3 : 5 + ((rng() * 2) | 0);
    const centers = [];
    const minEdge = Math.max(24, width * 0.06);
    for (let attempt = 0; attempt < 600 && centers.length < count; attempt++) {
      const x = minEdge + rng() * (width - 2 * minEdge);
      const y = minEdge + rng() * (height - 2 * minEdge);
      if (!inlandAt(heightmap, width, height, seaLevel, x, y, Math.max(8, width / 70))) continue;
      if (banner && pointInRect(x, y, banner, 16)) continue;
      if (centers.some((q) => Math.hypot(q.x - x, q.y - y) < width * 0.15)) continue;
      centers.push({ x, y });
    }
    if (centers.length < 2) return null;
    const warpTable = buildNoiseTable(makeRng(seed, "regions-warp|v2"));
    const own = new Int16Array(width * height);
    own.fill(-1);
    const warpAmp = width * 0.07;
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const i = y * width + x;
        if (heightmap[i] < seaLevel) continue;
        if (!inlandAt(heightmap, width, height, seaLevel, x, y, Math.max(3, width / 240))) continue;
        const wx = x + (fbm((x / width) * 5.5, (y / height) * 5.5, warpTable, 3) - 0.5) * 2 * warpAmp;
        const wy = y + (fbm((x / width) * 5.5 + 7.3, (y / height) * 5.5 - 2.1, warpTable, 3) - 0.5) * 2 * warpAmp;
        let best = 0;
        let bestD = Infinity;
        for (let c = 0; c < centers.length; c++) {
          const d = Math.hypot(centers[c].x - wx, centers[c].y - wy);
          if (d < bestD) { bestD = d; best = c; }
        }
        own[i] = best;
      }
    }
    return { own, centers };
  }

  function drawRegionBorders(ctx, opts) {
    const { regions, width, height, palette, avoid } = opts;
    if (!regions) return;
    const { own } = regions;
    // Collect boundary segments between pixel corners.
    const segs = [];
    const key = (x, y) => x + "," + y;
    for (let y = 1; y < height - 2; y++) {
      for (let x = 1; x < width - 2; x++) {
        const i = y * width + x;
        const o = own[i];
        if (o < 0) continue;
        const r = own[i + 1];
        const d = own[i + width];
        if (r >= 0 && r !== o) segs.push([x + 1, y, x + 1, y + 1]);
        if (d >= 0 && d !== o) segs.push([x, y + 1, x + 1, y + 1]);
      }
    }
    if (!segs.length) return;
    // Chain segments into polylines.
    const adj = new Map();
    segs.forEach((s, idx) => {
      for (const end of [0, 1]) {
        const k = key(s[end * 2], s[end * 2 + 1]);
        if (!adj.has(k)) adj.set(k, []);
        adj.get(k).push(idx);
      }
    });
    const used = new Uint8Array(segs.length);
    const lines = [];
    const otherEnd = (s, k) => (key(s[0], s[1]) === k ? [s[2], s[3]] : [s[0], s[1]]);
    function walk(startIdx, startKey) {
      const line = [];
      let idx = startIdx;
      let k = startKey;
      const [sx, sy] = k.split(",").map(Number);
      line.push({ x: sx, y: sy });
      while (idx !== -1) {
        used[idx] = 1;
        const [nx, ny] = otherEnd(segs[idx], k);
        line.push({ x: nx, y: ny });
        k = key(nx, ny);
        const nexts = (adj.get(k) || []).filter((j) => !used[j]);
        idx = nexts.length === 1 ? nexts[0] : nexts.length > 1 ? nexts[0] : -1;
        if (nexts.length > 1) {
          // junction: stop here so each branch is its own line
          break;
        }
      }
      return line;
    }
    // Start from endpoints and junctions first, then loops.
    for (let i = 0; i < segs.length; i++) {
      if (used[i]) continue;
      const k0 = key(segs[i][0], segs[i][1]);
      const k1 = key(segs[i][2], segs[i][3]);
      const d0 = (adj.get(k0) || []).length;
      const d1 = (adj.get(k1) || []).length;
      if (d0 !== 2) lines.push(walk(i, k0));
      else if (d1 !== 2) lines.push(walk(i, k1));
    }
    for (let i = 0; i < segs.length; i++) {
      if (used[i]) continue;
      lines.push(walk(i, key(segs[i][0], segs[i][1])));
    }

    const boxes = avoid || [];
    const inAvoid = (x, y) => boxes.some((b) => x >= b.x - 3 && x <= b.x + b.w + 3 && y >= b.y - 3 && y <= b.y + b.h + 3);
    const minLen = Math.max(18, width * 0.035);
    ctx.save();
    ctx.strokeStyle = mixHex(palette.ink, palette.brass, 0.25);
    ctx.globalAlpha = 0.62;
    ctx.lineWidth = Math.max(0.9, width / 760);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.setLineDash([]);
    for (let line of lines) {
      if (line.length < 3) continue;
      // smooth
      for (let it = 0; it < 3; it++) {
        const out = [line[0]];
        for (let i = 0; i < line.length - 1; i++) {
          const p = line[i], q = line[i + 1];
          out.push({ x: p.x * 0.75 + q.x * 0.25, y: p.y * 0.75 + q.y * 0.25 });
          out.push({ x: p.x * 0.25 + q.x * 0.75, y: p.y * 0.25 + q.y * 0.75 });
        }
        out.push(line[line.length - 1]);
        line = out;
      }
      // split around labels / symbols
      const pieces = [];
      let cur = [];
      for (const p of line) {
        if (inAvoid(p.x, p.y)) {
          if (cur.length) pieces.push(cur);
          cur = [];
        } else cur.push(p);
      }
      if (cur.length) pieces.push(cur);
      for (const piece of pieces) {
        if (piece.length < 3) continue;
        let len = 0;
        for (let i = 1; i < piece.length; i++) len += Math.hypot(piece[i].x - piece[i - 1].x, piece[i].y - piece[i - 1].y);
        if (len < minLen) continue;
        ctx.beginPath();
        ctx.moveTo(piece[0].x, piece[0].y);
        for (let i = 1; i < piece.length; i++) ctx.lineTo(piece[i].x, piece[i].y);
        ctx.stroke();
      }
    }
    ctx.restore();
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

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) {
        return { ok: false, error: "Canvas unsupported", isPlaceholder: true };
      }

      const noiseTable = buildNoiseTable(makeRng(seed, "noise|v3"));
      const detailTable = buildNoiseTable(makeRng(seed, "detail|v3"));
      const jaggedTable = buildNoiseTable(makeRng(seed, "jagged|v3"));
      const grainTable = buildNoiseTable(makeRng(seed, "grain|v3"));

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
          const field = landField(nx, ny, landmasses, noiseTable, detailTable, jaggedTable, aspect, width, height);
          let h;
          if (field >= 0) {
            // Interior relief: add ridges so mountains form inland
            const ridge = fbm(nx * 4.2 + 3, ny * 3.8 - 1, noiseTable, 4);
            h = seaLevel + 0.035 + field * 0.40 + (ridge - 0.48) * 0.14 * clamp(field * 1.2, 0, 1);
          } else {
            h = seaLevel + field * 0.5;
          }
          heightmap[y * width + x] = h;
        }
      }

      // Keep the northern coast and map symbols out from under the title banner.
      const titleRngEarly = makeRng(seed, "title|v3");
      const worldNameEarly = placeName(titleRngEarly, "realm");
      const banner = titleBannerBox(ctx, width, height, titleFor(mapType, worldNameEarly));
      {
        const cx = banner.x + banner.w / 2;
        const cy = banner.y + banner.h / 2;
        const rx = banner.w / 2 + Math.max(18, width * 0.02);
        const ry = banner.h / 2 + Math.max(34, height * 0.06);
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const dx = (x + 0.5 - cx) / rx;
            const dy = (y + 0.5 - cy) / ry;
            const d = dx * dx + dy * dy;
            if (d >= 1.18) continue;
            const i = y * width + x;
            if (d <= 1) {
              heightmap[i] = Math.min(heightmap[i], seaLevel - 0.08);
            } else if (heightmap[i] >= seaLevel) {
              const t = (d - 1) / 0.18;
              heightmap[i] = seaLevel + (heightmap[i] - seaLevel) * t;
              if (t < 0.35) heightmap[i] = Math.min(heightmap[i], seaLevel - 0.02);
            }
          }
        }
      }

      // Raster color fill
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const i = y * width + x;
          const h = heightmap[i];
          const idx = i * 4;
          let color;
          if (h < seaLevel) {
            const t = clamp(h / seaLevel, 0, 1);
            color = mixHex(palette.ocean[2], palette.ocean[0], t);
          } else {
            // Land interior: parchment tone with gentle spatial variation.
            // Do not shade by blob-centre elevation (that reads as radial spokes).
            const tone = fbm((x / width) * 3.4 + 2.1, (y / height) * 3.1 - 0.8, grainTable, 3);
            const t = clamp((tone - 0.32) / 0.42, 0, 1);
            const t2 = clamp((tone - 0.25) / 0.55, 0, 1);
            color = mixHex(palette.land[0], mixHex(palette.land[1], palette.land[2], t2), 0.22 + t * 0.5);
          }

          // Paper grain / aged stain for parchment (and lightly for others)
          const g = (grainTable[(x * 17 + y * 11) % grainTable.length] - 0.5) * (style === "parchment" ? 20 : 7);
          const stain = fbm(x / width * 2.6, y / height * 2.3, grainTable, 3);
          const fiber = fbm(x / width * 9.0, y / height * 1.4, grainTable, 2);
          let rgb = color.match(/\d+/g).map(Number);
          rgb[0] = clamp(rgb[0] + g - (stain - 0.5) * (style === "parchment" ? 14 : 3) + (fiber - 0.5) * (style === "parchment" ? 6 : 1), 0, 255) | 0;
          rgb[1] = clamp(rgb[1] + g * 0.85 - (stain - 0.5) * (style === "parchment" ? 11 : 3) + (fiber - 0.5) * (style === "parchment" ? 4 : 1), 0, 255) | 0;
          rgb[2] = clamp(rgb[2] + g * 0.55 - (stain - 0.5) * (style === "parchment" ? 16 : 4) + (fiber - 0.5) * (style === "parchment" ? 3 : 1), 0, 255) | 0;

          if (style === "ink" && h >= seaLevel && h < seaLevel + 0.018) {
            const c = hexToRgb(palette.coast);
            rgb = [c.r, c.g, c.b];
          }

          data[idx] = rgb[0];
          data[idx + 1] = rgb[1];
          data[idx + 2] = rgb[2];
          data[idx + 3] = 255;
        }
      }

      // Dark ink coastline (1–2 px ring)
      const coastRgb = hexToRgb(palette.coast);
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
            data[idx] = Math.round(data[idx] * 0.25 + coastRgb.r * 0.75);
            data[idx + 1] = Math.round(data[idx + 1] * 0.25 + coastRgb.g * 0.75);
            data[idx + 2] = Math.round(data[idx + 2] * 0.25 + coastRgb.b * 0.75);
          }
        }
      }

      ctx.putImageData(img, 0, 0);

      // Rivers
      const riverPaths = drawMeanderingRivers(ctx, {
        seed,
        mapType,
        style,
        width,
        height,
        heightmap,
        seaLevel,
        color: palette.river,
      });

      const regions = buildRegions({
        seed,
        mapType,
        width,
        height,
        heightmap,
        seaLevel,
        banner,
      });
      drawLakes(ctx, {
        seed,
        mapType,
        width,
        height,
        heightmap,
        seaLevel,
        palette,
      });

      const glyphScale = Math.max(6, width / 125);
      const symbolRng = makeRng(seed, "symbols|v4");
      const paperFill = palette.land[0];

      const frameInner = frameMetrics(width).inner;
      const frameSafe = frameInner + Math.max(6, width * 0.008);

      function clearOfFurniture(x, y, pad) {
        if (pointInRect(x, y, banner, pad)) return false;
        if (x > width * 0.84 && y > height * 0.74) return false;
        if (x < width * 0.24 && y > height * 0.84) return false;
        const m = Math.max(frameSafe, width * 0.035);
        if (x < m || y < m || x > width - m || y > height - m) return false;
        return true;
      }

      function glyphInsideFrame(x, y, rise, drop, side) {
        if (y - rise < frameSafe || y + drop > height - frameSafe) return false;
        if (x - side < frameSafe || x + side > width - frameSafe) return false;
        return true;
      }

      const bannerSymbolKeep = {
        x: banner.x - 12,
        y: banner.y - 8,
        w: banner.w + 24,
        h: banner.h + 8 + Math.max(28, height * 0.045),
      };

      function glyphHitsBanner(x, y, rise, drop, side) {
        const box = { x: x - side, y: y - rise, w: side * 2, h: rise + drop };
        return rectsOverlap(box, bannerSymbolKeep, 2);
      }

      // River mask so labels can avoid being crossed by a river stroke.
      const riverMask = new Uint8Array(width * height);
      {
        const rad = Math.max(2, Math.round(width / 380));
        for (const pts of riverPaths || []) {
          for (const q of pts) {
            const cx = Math.round(q.x);
            const cy = Math.round(q.y);
            for (let oy = -rad; oy <= rad; oy++) {
              for (let ox = -rad; ox <= rad; ox++) {
                const xx = cx + ox;
                const yy = cy + oy;
                if (xx < 0 || yy < 0 || xx >= width || yy >= height) continue;
                riverMask[yy * width + xx] = 1;
              }
            }
          }
        }
      }
      function boxHitsRiver(box, pad) {
        const p = pad || 0;
        const x0 = Math.max(0, Math.floor(box.x - p));
        const y0 = Math.max(0, Math.floor(box.y - p));
        const x1 = Math.min(width - 1, Math.ceil(box.x + box.w + p));
        const y1 = Math.min(height - 1, Math.ceil(box.y + box.h + p));
        for (let yy = y0; yy <= y1; yy++) {
          for (let xx = x0; xx <= x1; xx++) {
            if (riverMask[yy * width + xx]) return true;
          }
        }
        return false;
      }
      // Every sampled pixel in the box (plus a margin) must be land, so the text
      // neither crosses the coastline stroke nor spills into the sea.
      function boxOnLand(box, pad) {
        const p = pad || 0;
        const step = 2;
        for (let yy = box.y - p; yy <= box.y + box.h + p + step; yy += step) {
          for (let xx = box.x - p; xx <= box.x + box.w + p + step; xx += step) {
            const sx = Math.min(xx, box.x + box.w + p);
            const sy = Math.min(yy, box.y + box.h + p);
            if (!landAt(heightmap, width, height, seaLevel, sx, sy)) return false;
          }
        }
        return true;
      }
      function boxInSea(box, pad) {
        const p = pad || 0;
        const step = 2;
        for (let yy = box.y - p; yy <= box.y + box.h + p + step; yy += step) {
          for (let xx = box.x - p; xx <= box.x + box.w + p + step; xx += step) {
            const sx = Math.min(xx, box.x + box.w + p);
            const sy = Math.min(yy, box.y + box.h + p);
            if (landAt(heightmap, width, height, seaLevel, sx, sy)) return false;
          }
        }
        return true;
      }
      // Mountain glyph footprint (triangle plus stroke) must sit on land.
      function mountainOnLand(x, y, sc) {
        const side = sc * 0.7;
        const rise = sc * 1.0;
        const drop = sc * 0.54;
        const pts = [
          [x - side, y + drop], [x + side, y + drop], [x, y - rise],
          [x - side * 0.5, y + drop], [x + side * 0.5, y + drop],
          [x - side * 0.5, y], [x + side * 0.5, y],
          [x - side * 0.75, y + drop * 0.5], [x + side * 0.75, y + drop * 0.5],
          [x, y + drop], [x - side, y + drop * 0.6], [x + side, y + drop * 0.6],
        ];
        for (const [px, py] of pts) {
          if (!inlandAt(heightmap, width, height, seaLevel, px, py, 2)) return false;
        }
        return true;
      }

      // Mountain ranges: chains of readable triangle glyphs along inland spines.
      const rangeTarget = mapType === "island" ? 2 : mapType === "archipelago" ? 5 : 4;
      const rangeStarts = [];
      const peakMarks = [];
      const symbolBoxes = [];
      for (let attempt = 0; attempt < 420 && rangeStarts.length < rangeTarget; attempt++) {
        const x = width * (0.12 + symbolRng() * 0.76);
        const y = height * (0.16 + symbolRng() * 0.66);
        if (!inlandAt(heightmap, width, height, seaLevel, x, y, Math.max(8, width / 70))) continue;
        if (!clearOfFurniture(x, y, glyphScale)) continue;
        if (!glyphInsideFrame(x, y, glyphScale * 1.2 * 0.98, glyphScale * 1.2 * 0.55, glyphScale * 1.2 * 0.7)) continue;
        if (glyphHitsBanner(x, y, glyphScale * 1.2 * 0.98, glyphScale * 1.2 * 0.55, glyphScale * 1.2 * 0.7)) continue;
        if (rangeStarts.some((q) => Math.hypot(q.x - x, q.y - y) < width * 0.16)) continue;
        rangeStarts.push({ x, y });
      }
      for (const start of rangeStarts) {
        const ang = (symbolRng() - 0.5) * 1.15;
        const peaks = 5 + ((symbolRng() * 4) | 0);
        const spacing = glyphScale * 0.78;
        const dir = symbolRng() > 0.5 ? 1 : -1;
        for (let i = 0; i < peaks; i++) {
          const along = (i - (peaks - 1) / 2) * spacing * dir;
          const side = (symbolRng() - 0.5) * glyphScale * 0.28;
          const x = start.x + Math.cos(ang) * along - Math.sin(ang) * side;
          const y = start.y + Math.sin(ang) * along * 0.72 + Math.cos(ang) * side;
          if (!inlandAt(heightmap, width, height, seaLevel, x, y, Math.max(5, width / 110))) continue;
          if (!clearOfFurniture(x, y, glyphScale * 0.7)) continue;
          const sc = glyphScale * (0.82 + symbolRng() * 0.38);
          if (!glyphInsideFrame(x, y, sc * 0.98, sc * 0.55, sc * 0.7)) continue;
          if (glyphHitsBanner(x, y, sc * 0.98, sc * 0.55, sc * 0.7)) continue;
          const peakOnLand = mountainOnLand(x, y, sc);
          if (peakOnLand) {
            drawMountainGlyph(ctx, x, y, sc, palette.ink, paperFill);
            peakMarks.push({ x, y });
            symbolBoxes.push({ x: x - sc * 0.66, y: y - sc * 0.96, w: sc * 1.32, h: sc * 1.46 });
          }
          const wantChild = symbolRng() > 0.45;
          if (wantChild && peakOnLand) {
            const cx = x + (symbolRng() - 0.5) * glyphScale * 0.9;
            const cy = y + glyphScale * (0.28 + symbolRng() * 0.22);
            if (
              inlandAt(heightmap, width, height, seaLevel, cx, cy, Math.max(4, width / 140)) &&
              clearOfFurniture(cx, cy, glyphScale * 0.45) &&
              glyphInsideFrame(cx, cy, sc * 0.68 * 0.98, sc * 0.68 * 0.55, sc * 0.68 * 0.7) &&
              !glyphHitsBanner(cx, cy, sc * 0.68 * 0.98, sc * 0.68 * 0.55, sc * 0.68 * 0.7) &&
              mountainOnLand(cx, cy, sc * 0.68)
            ) {
              drawMountainGlyph(ctx, cx, cy, sc * 0.68, palette.ink, paperFill);
              peakMarks.push({ x: cx, y: cy });
              symbolBoxes.push({ x: cx - sc * 0.68 * 0.66, y: cy - sc * 0.68 * 0.96, w: sc * 0.68 * 1.32, h: sc * 0.68 * 1.46 });
            }
          }
        }
      }

      // Tree glyph footprint (canopy plus trunk) must sit on land, same rule as mountains.
      function treeOnLand(x, y, s) {
        const side = s * 0.54;
        const rise = s * 0.82;
        const drop = s * 0.54;
        const pts = [
          [x, y - rise], [x - side, y + drop], [x + side, y + drop],
          [x - side, y + drop * 0.5], [x + side, y + drop * 0.5],
          [x - side, y - rise * 0.1], [x + side, y - rise * 0.1],
          [x - side * 0.8, y - rise * 0.45], [x + side * 0.8, y - rise * 0.45],
          [x - side * 0.5, y + drop], [x + side * 0.5, y + drop],
          [x - side, y + drop * 0.15], [x + side, y + drop * 0.15],
          [x, y + drop],
        ];
        for (const [px, py] of pts) {
          if (!inlandAt(heightmap, width, height, seaLevel, px, py, 2)) return false;
        }
        return true;
      }

      // Forest clusters: groups of small filled tree glyphs on land.
      const forestTarget = mapType === "island" ? 4 : mapType === "archipelago" ? 6 : 7;
      const forestCenters = [];
      const treeSize = Math.max(5, width / 150);
      for (let attempt = 0; attempt < 520 && forestCenters.length < forestTarget; attempt++) {
        const x = width * (0.1 + symbolRng() * 0.8);
        const y = height * (0.16 + symbolRng() * 0.68);
        if (!inlandAt(heightmap, width, height, seaLevel, x, y, Math.max(7, width / 80))) continue;
        if (!clearOfFurniture(x, y, treeSize * 2)) continue;
        if (peakMarks.some((q) => Math.hypot(q.x - x, q.y - y) < glyphScale * 1.3)) continue;
        if (forestCenters.some((q) => Math.hypot(q.x - x, q.y - y) < width * 0.12)) continue;
        forestCenters.push({ x, y });
      }
      for (const c of forestCenters) {
        const trees = 9 + ((symbolRng() * 7) | 0);
        for (let i = 0; i < trees; i++) {
          const rr = Math.sqrt(symbolRng()) * treeSize * 2.4;
          const a = symbolRng() * Math.PI * 2;
          const x = c.x + Math.cos(a) * rr;
          const y = c.y + Math.sin(a) * rr * 0.72;
          if (!landAt(heightmap, width, height, seaLevel, x, y)) continue;
          if (!inlandAt(heightmap, width, height, seaLevel, x, y, 3)) continue;
          if (!clearOfFurniture(x, y, treeSize * 0.6)) continue;
          const ts = treeSize * 1.2;
          if (!glyphInsideFrame(x, y, ts * 0.82, ts * 0.55, ts * 0.55)) continue;
          if (glyphHitsBanner(x, y, ts * 0.82, ts * 0.55, ts * 0.55)) continue;
          if (peakMarks.some((q) => Math.hypot(q.x - x, q.y - y) < glyphScale * 0.7)) continue;
          const drawnTree = treeSize * (0.85 + symbolRng() * 0.35);
          if (!treeOnLand(x, y, drawnTree)) {
            // Keep the footprint reserved so towns and labels placed later stay put.
            symbolBoxes.push({ x: x - drawnTree * 0.54, y: y - drawnTree * 0.82, w: drawnTree * 1.08, h: drawnTree * 1.36 });
            continue;
          }
          drawTreeGlyph(ctx, x, y, drawnTree, palette.forest);
          symbolBoxes.push({ x: x - drawnTree * 0.54, y: y - drawnTree * 0.82, w: drawnTree * 1.08, h: drawnTree * 1.36 });
        }
      }

      // Settlements
      const townPts = sampleLandPoints(heightmap, width, height, seaLevel, thr.mountain, symbolRng, {
        count: mapType === "island" ? 10 : mapType === "archipelago" ? 14 : 18,
        minH: seaLevel + 0.03,
        maxH: thr.mountain - 0.08,
        step: Math.max(8, (width / 50) | 0),
        minDist: Math.max(40, width / 14),
        preferPeak: false,
        accept: 0.5,
        rejectCoast: false,
      });
      // Prefer near-coast towns: filter/reorder
      const towns = townPts
        .map((p) => {
          let dSea = 99;
          for (let r = 1; r < 30; r++) {
            let hit = false;
            for (let a = 0; a < 12; a++) {
              const ang = (a / 12) * Math.PI * 2;
              const xx = (p.x + Math.cos(ang) * r) | 0;
              const yy = (p.y + Math.sin(ang) * r) | 0;
              if (xx < 0 || yy < 0 || xx >= width || yy >= height) continue;
              if (heightmap[yy * width + xx] < seaLevel) {
                hit = true;
                break;
              }
            }
            if (hit) {
              dSea = r;
              break;
            }
          }
          return { ...p, dSea };
        })
        .sort((a, b) => a.dSea - b.dSea);

      const townScale = glyphScale * 0.85;
      const borderInner =
        Math.max(10, width * 0.018) + Math.max(4, width * 0.008);
      const borderPad = borderInner + Math.max(6, width * 0.008);
      const bannerKeep = {
        x: banner.x - 14,
        y: banner.y - 8,
        w: banner.w + 28,
        h: banner.h + 8 + Math.max(32, height * 0.055),
      };

      function townMarkBox(x, y, kind) {
        if (kind === "keep") {
          const k = townScale * 0.9;
          return { x: x - k * 0.42, y: y - k * 0.62, w: k * 0.84, h: k * 1.12 };
        }
        const r =
          (kind === "port"
            ? Math.max(2.4, townScale * 0.38)
            : Math.max(1.6, townScale * 0.22)) + 2;
        return { x: x - r, y: y - r, w: r * 2, h: r * 2 };
      }

      function markerClear(box) {
        if (box.x < borderPad || box.y < borderPad) return false;
        if (box.x + box.w > width - borderPad || box.y + box.h > height - borderPad) return false;
        if (rectsOverlap(box, bannerKeep, 2)) return false;
        if (symbolBoxes.some((b) => rectsOverlap(box, b, 3))) return false;
        if (box.x + box.w > width * 0.84 && box.y + box.h > height * 0.74) return false;
        if (box.x < width * 0.24 && box.y + box.h > height * 0.84) return false;
        return true;
      }

      function relocateTown(p, kind, placed) {
        const step = Math.max(6, width / 120);
        const tries = [{ x: p.x, y: p.y }];
        for (let dist = step; dist <= step * 14; dist += step) {
          tries.push({ x: p.x, y: p.y + dist });
          tries.push({ x: p.x - dist * 0.7, y: p.y + dist });
          tries.push({ x: p.x + dist * 0.7, y: p.y + dist });
          tries.push({ x: p.x - dist, y: p.y });
          tries.push({ x: p.x + dist, y: p.y });
          tries.push({ x: p.x, y: p.y - dist });
        }
        for (const t of tries) {
          if (!landAt(heightmap, width, height, seaLevel, t.x, t.y)) continue;
          if (!inlandAt(heightmap, width, height, seaLevel, t.x, t.y, 3)) continue;
          const box = townMarkBox(t.x, t.y, kind);
          if (!markerClear(box)) continue;
          if (!boxOnLand(box, 3)) continue;
          if (placed.some((q) => Math.hypot(q.x - t.x, q.y - t.y) < Math.max(36, width / 16))) continue;
          return { x: t.x, y: t.y, dSea: p.dSea };
        }
        return null;
      }

      const townLimit = mapType === "island" ? 3 : 6;
      const placedTowns = [];
      for (let i = 0; i < towns.length && placedTowns.length < townLimit; i++) {
        const p = towns[i];
        const kind = placedTowns.length === 0 ? "keep" : p.dSea < 12 ? "port" : "dot";
        const moved = relocateTown(p, kind, placedTowns);
        if (!moved) continue;
        placedTowns.push({ ...moved, kind });
      }

      const townLabels = [];
      const debugMarkers = [];
      const debugLabels = [];
      for (const p of placedTowns) {
        townLabels.push({ x: p.x, y: p.y, kind: p.kind, name: placeName(symbolRng, "town") });
      }
      if (!labels) {
        for (const p of placedTowns) {
          debugMarkers.push({ ...townMarkBox(p.x, p.y, p.kind), kind: p.kind, x0: p.x, y0: p.y });
          drawTownMark(ctx, p.x, p.y, townScale, palette.town, p.kind);
        }
      }

      // Furniture
      drawDecorativeBorder(ctx, width, height, palette, style);
      drawCompass(ctx, width, height, palette);
      drawScaleBar(ctx, width, height, palette);

      const worldName = worldNameEarly;
      drawTitleBanner(ctx, width, height, palette, titleFor(mapType, worldName));

      // Place / sea labels. Keep them off the title banner, compass, scale, and each other.
      if (labels) {
        const labelRng = makeRng(seed, "labels|v3");
        const occupied = [
          { x: banner.x - 12, y: banner.y - 10, w: banner.w + 24, h: banner.h + Math.max(28, height * 0.04) },
          { x: width * 0.84, y: height * 0.74, w: width * 0.16, h: height * 0.26 },
          { x: width * 0.04, y: height * 0.84, w: width * 0.22, h: height * 0.14 },
        ];
        for (const t of townLabels) {
          occupied.push(townMarkBox(t.x, t.y, t.kind));
        }
        for (const b of symbolBoxes) occupied.push(b);
        const margin = Math.max(frameSafe + 8, width * 0.05);

        function labelTerrainOk(box, kind) {
          if (kind === "town") {
            const onLand = boxOnLand(box, 2) && !boxHitsRiver(box, 2);
            if (labelTerrainMode === "land") return onLand;
            if (labelTerrainMode === "sea") return boxInSea(box, 2);
            return onLand || boxInSea(box, 3);
          }
          if (kind === "land") return boxOnLand(box, 4) && !boxHitsRiver(box, 3);
          if (kind === "sea") return boxInSea(box, 4);
          if (kind !== "sea" && kind !== "land") return true;
          let land = 0;
          let sea = 0;
          const step = 3;
          for (let yy = box.y; yy <= box.y + box.h; yy += step) {
            for (let xx = box.x; xx <= box.x + box.w; xx += step) {
              const ix = Math.max(0, Math.min(width - 1, xx | 0));
              const iy = Math.max(0, Math.min(height - 1, yy | 0));
              if (heightmap[iy * width + ix] >= seaLevel) land++;
              else sea++;
            }
          }
          const total = Math.max(1, land + sea);
          if (kind === "sea") return land / total <= 0.08;
          return sea / total <= 0.35;
        }

        let labelOwner = null;
        let labelTerrainMode = "any";
        function tryPlaceLabel(text, font, anchors, kind) {
          ctx.font = font;
          const metrics = ctx.measureText(text);
          const tw = metrics.width;
          const inkLeft = metrics.actualBoundingBoxLeft || 0;
          const inkRight = Math.max(tw, metrics.actualBoundingBoxRight || tw);
          const sizeMatch = /([\d.]+)px/.exec(font);
          const size = sizeMatch ? Number(sizeMatch[1]) : 12;
          const ascent = metrics.actualBoundingBoxAscent || size * 0.8;
          const descent = metrics.actualBoundingBoxDescent || size * 0.25;
          for (const a of anchors) {
            const baseline = a.y;
            const box = {
              x: a.x - inkLeft - 2,
              y: baseline - ascent - 2,
              w: inkLeft + inkRight + 4,
              h: ascent + descent + 4,
            };
            if (box.x < margin || box.y < margin || box.x + box.w > width - margin || box.y + box.h > height - margin) continue;
            if (occupied.some((o) => rectsOverlap(box, o, 4))) continue;
            if (!labelTerrainOk(box, kind)) continue;
            if (labelOwner) {
              const dx = Math.max(box.x - labelOwner.x, 0, labelOwner.x - (box.x + box.w));
              const dy = Math.max(box.y - labelOwner.y, 0, labelOwner.y - (box.y + box.h));
              if (Math.hypot(dx, dy) > labelOwner.maxDist) continue;
            }
            occupied.push(box);
            debugLabels.push({ ...box, text });
            return { ...box, baseline, textX: a.x };
          }
          return null;
        }


        // Sea-side town names: judge whether a label runs along its own island,
        // and if it floats off a corner, snap it to the coast beside the marker.
        function islandFromMarker(mx, my) {
          const sx = Math.round(mx);
          const sy = Math.round(my);
          const seen = new Uint8Array(width * height);
          const stack = [];
          const startOk = sx >= 0 && sy >= 0 && sx < width && sy < height && heightmap[sy * width + sx] >= seaLevel;
          if (!startOk) return seen;
          stack.push(sx, sy);
          seen[sy * width + sx] = 1;
          while (stack.length) {
            const y = stack.pop();
            const x = stack.pop();
            const nbr = [[1, 0], [-1, 0], [0, 1], [0, -1]];
            for (const [dx, dy] of nbr) {
              const nx = x + dx;
              const ny = y + dy;
              if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
              const idx = ny * width + nx;
              if (seen[idx] || heightmap[idx] < seaLevel) continue;
              seen[idx] = 1;
              stack.push(nx, ny);
            }
          }
          return seen;
        }
        function rayHitsIsland(island, x, y, dx, dy, limit) {
          for (let k = 0; k < limit; k++) {
            const xx = Math.round(x + dx * k);
            const yy = Math.round(y + dy * k);
            if (xx < 0 || yy < 0 || xx >= width || yy >= height) return null;
            if (island[yy * width + xx]) return k;
          }
          return null;
        }
        function coastHug(island, box) {
          const dirs = [
            [0, 1, 13],
            [0, -1, 13],
            [1, 0, 9],
            [-1, 0, 9],
          ];
          let best = { frac: 0, med: 999 };
          for (const [dx, dy, n] of dirs) {
            const gaps = [];
            if (dy !== 0) {
              const edge = dy > 0 ? box.y + box.h : box.y;
              for (let i = 0; i < n; i++) gaps.push(rayHitsIsland(island, box.x + (box.w * i) / (n - 1), edge, dx, dy, 80));
            } else {
              const edge = dx > 0 ? box.x + box.w : box.x;
              for (let i = 0; i < n; i++) gaps.push(rayHitsIsland(island, edge, box.y + (box.h * i) / (n - 1), dx, dy, 80));
            }
            const hit = gaps.filter((g) => g !== null).sort((a, b) => a - b);
            const frac = hit.length / gaps.length;
            const med = hit.length ? hit[Math.floor(hit.length / 2)] : 999;
            if (frac > best.frac || (frac === best.frac && med < best.med)) best = { frac, med };
          }
          return best;
        }
        function hugsCoast(hug) {
          return hug.frac >= 0.4 && hug.med <= 20;
        }
        function coastalSeaLabel(t, seaPlaced, occupiedNow, metrics) {
          const island = islandFromMarker(t.x, t.y);
          const currentHug = coastHug(island, seaPlaced);
          if (hugsCoast(currentHug)) return null;
          const bw = seaPlaced.w;
          const bh = seaPlaced.h;
          const maxDist = townSize * 6.0;
          const step = 2;
          let best = null;
          for (let by = t.y - maxDist - bh - 30; by <= t.y + maxDist + 30; by += step) {
            for (let bx = t.x - maxDist - bw - 30; bx <= t.x + maxDist + 30; bx += step) {
              const box = { x: bx, y: by, w: bw, h: bh };
              if (box.x < margin || box.y < margin || box.x + box.w > width - margin || box.y + box.h > height - margin) continue;
              if (occupiedNow.some((o) => rectsOverlap(box, o, 4))) continue;
              if (!boxInSea(box, 2)) continue;
              const dx = Math.max(box.x - t.x, 0, t.x - (box.x + box.w));
              const dy = Math.max(box.y - t.y, 0, t.y - (box.y + box.h));
              const dist = Math.hypot(dx, dy);
              if (dist > maxDist) continue;
              const hug = coastHug(island, box);
              if (!hugsCoast(hug) || hug.med > 12) continue;
              const better =
                !best ||
                hug.frac > best.hug.frac + 0.001 ||
                (Math.abs(hug.frac - best.hug.frac) <= 0.001 && hug.med < best.hug.med - 0.001) ||
                (Math.abs(hug.frac - best.hug.frac) <= 0.001 && Math.abs(hug.med - best.hug.med) <= 0.001 && dist < best.dist);
              if (better) best = { box, hug, dist };
            }
          }
          if (!best) return null;
          return {
            ...best.box,
            baseline: best.box.y + metrics.ascent + 2,
            textX: best.box.x + metrics.inkLeft + 2,
          };
        }

        const townSize = Math.max(10, width / 96);
        const townFont = townSize + 'px "Libre Baskerville", Georgia, serif';
        ctx.fillStyle = palette.label;
        for (const t of townLabels) {
          ctx.font = townFont;
          const tw = ctx.measureText(t.name).width;
          const own = townMarkBox(t.x, t.y, t.kind);
          const gap = Math.max(5, townSize * 0.55);
          const anchors = [
            { x: t.x + own.w / 2 + gap, y: t.y + townSize * 0.35 },
            { x: t.x - own.w / 2 - gap - tw, y: t.y + townSize * 0.35 },
            { x: t.x - tw / 2, y: t.y + own.h / 2 + townSize + gap * 0.4 },
            { x: t.x - tw / 2, y: t.y - own.h / 2 - gap },
            { x: t.x + own.w / 2 + gap, y: t.y + own.h / 2 + townSize + gap * 0.4 },
            { x: t.x - own.w / 2 - gap - tw, y: t.y + own.h / 2 + townSize + gap * 0.4 },
            { x: t.x + own.w / 2 + gap, y: t.y - own.h / 2 - gap },
            { x: t.x - own.w / 2 - gap - tw, y: t.y - own.h / 2 - gap },
          ];
          const stepA = Math.max(4, townSize * 0.45);
          for (let ring = 1; ring <= 4; ring++) {
            const d = ring * stepA;
            anchors.push({ x: t.x + own.w / 2 + gap + d, y: t.y + townSize * 0.35 });
            anchors.push({ x: t.x - own.w / 2 - gap - tw - d, y: t.y + townSize * 0.35 });
            anchors.push({ x: t.x - tw / 2, y: t.y + own.h / 2 + townSize + gap * 0.4 + d });
            anchors.push({ x: t.x - tw / 2, y: t.y - own.h / 2 - gap - d });
            anchors.push({ x: t.x + own.w / 2 + gap, y: t.y + own.h / 2 + townSize + gap * 0.4 + d });
            anchors.push({ x: t.x - own.w / 2 - gap - tw, y: t.y + own.h / 2 + townSize + gap * 0.4 + d });
            anchors.push({ x: t.x + own.w / 2 + gap, y: t.y - own.h / 2 - gap - d });
            anchors.push({ x: t.x - own.w / 2 - gap - tw, y: t.y - own.h / 2 - gap - d });
            anchors.push({ x: t.x - tw / 2 + d * 1.5, y: t.y + own.h / 2 + townSize + gap * 0.4 + d * 0.5 });
            anchors.push({ x: t.x - tw / 2 - d * 1.5, y: t.y + own.h / 2 + townSize + gap * 0.4 + d * 0.5 });
          }
          // Long names beside a coast often straddle it; step farther out so the
          // whole name can sit fully on land or fully in the sea, still near the marker.
          for (let k = 1; k <= 8; k++) {
            const d = tw * 0.18 * k + townSize * 0.6 * k;
            anchors.push({ x: t.x - own.w / 2 - gap - tw - d, y: t.y + townSize * 0.35 });
            anchors.push({ x: t.x + own.w / 2 + gap + d, y: t.y + townSize * 0.35 });
            anchors.push({ x: t.x - tw / 2, y: t.y - own.h / 2 - gap - d });
            anchors.push({ x: t.x - tw / 2, y: t.y + own.h / 2 + townSize + gap * 0.4 + d });
            anchors.push({ x: t.x - tw / 2 - d * 0.6, y: t.y - own.h / 2 - gap - d * 0.7 });
            anchors.push({ x: t.x - tw / 2 + d * 0.6, y: t.y - own.h / 2 - gap - d * 0.7 });
            anchors.push({ x: t.x - tw / 2 - d * 0.6, y: t.y + own.h / 2 + townSize + gap * 0.4 + d * 0.7 });
            anchors.push({ x: t.x - tw / 2 + d * 0.6, y: t.y + own.h / 2 + townSize + gap * 0.4 + d * 0.7 });
          }
          // Prefer a spot on land beside the marker. Only if none exists, allow a
          // label fully in the sea, and only when it stays close to the marker.
          labelTerrainMode = "land";
          labelOwner = { x: t.x, y: t.y, maxDist: Math.max(townSize * 3.2, tw + townSize * 2.5) };
          let placed = tryPlaceLabel(t.name, townFont, anchors, "town");
          let seaFallback = false;
          if (!placed) {
            labelTerrainMode = "sea";
            labelOwner = { x: t.x, y: t.y, maxDist: townSize * 5.0 };
            placed = tryPlaceLabel(t.name, townFont, anchors, "town");
            labelTerrainMode = "any";
            labelOwner = null;
            seaFallback = !!placed;
          }
          if (seaFallback) {
            // The name would land in the sea. Undo that placement and look for a
            // nearby land spot first. Towns that had no label spot at all stay hidden.
            const oi = occupied.lastIndexOf(occupied.find((o) => o.x === placed.x && o.y === placed.y && o.w === placed.w && o.h === placed.h));
            if (oi >= 0) occupied.splice(oi, 1);
            for (let di = debugLabels.length - 1; di >= 0; di--) {
              const o = debugLabels[di];
              if (o.text === t.name && o.x === placed.x && o.y === placed.y) { debugLabels.splice(di, 1); break; }
            }
            const seaPlaced = placed;
            placed = null;
            // The fixed anchors can miss a nearby land pocket (a diagonal shelf
            // beside a coastal marker). Scan a small grid around the marker for a
            // free spot fully on land before allowing the name into the sea.
            ctx.font = townFont;
            const gm = ctx.measureText(t.name);
            const gInkLeft = gm.actualBoundingBoxLeft || 0;
            const gInkRight = Math.max(tw, gm.actualBoundingBoxRight || tw);
            const gAscent = gm.actualBoundingBoxAscent || townSize * 0.8;
            const gDescent = gm.actualBoundingBoxDescent || townSize * 0.25;
            const gMax = Math.max(townSize * 3.2, tw + townSize * 2.5);
            const gStep = 3;
            let best = null;
            for (let by = t.y - gMax - townSize * 2; by <= t.y + gMax + townSize * 2; by += gStep) {
              for (let bx = t.x - gMax - tw - townSize * 2; bx <= t.x + gMax + townSize * 2; bx += gStep) {
                const box = { x: bx, y: by, w: gInkLeft + gInkRight + 4, h: gAscent + gDescent + 4 };
                if (box.x < margin || box.y < margin || box.x + box.w > width - margin || box.y + box.h > height - margin) continue;
                if (occupied.some((o) => rectsOverlap(box, o, 4))) continue;
                if (!boxOnLand(box, 2) || boxHitsRiver(box, 2)) continue;
                const dx = Math.max(box.x - t.x, 0, t.x - (box.x + box.w));
                const dy = Math.max(box.y - t.y, 0, t.y - (box.y + box.h));
                const dist = Math.hypot(dx, dy);
                if (dist > gMax) continue;
                if (!best || dist < best.dist) best = { dist, box };
              }
            }
            if (best) {
              occupied.push(best.box);
              debugLabels.push({ ...best.box, text: t.name });
              placed = { ...best.box, baseline: best.box.y + gAscent + 2, textX: best.box.x + gInkLeft + 2 };
            } else {
              // No land on this island can hold the whole name. Keep the sea label
              // only when it already sits against this island's coast; otherwise
              // move it to a sea spot immediately beside that coast and the marker.
              const coastPlaced = coastalSeaLabel(t, seaPlaced, occupied, {
                inkLeft: gInkLeft,
                ascent: gAscent,
              });
              const chosen = coastPlaced || seaPlaced;
              occupied.push(chosen);
              debugLabels.push({ x: chosen.x, y: chosen.y, w: chosen.w, h: chosen.h, text: t.name });
              placed = chosen;
            }
          }
          labelTerrainMode = "any";
          labelOwner = null;
          if (!placed) continue;
          debugMarkers.push({ ...townMarkBox(t.x, t.y, t.kind), kind: t.kind, x0: t.x, y0: t.y });
          drawTownMark(ctx, t.x, t.y, townScale, palette.town, t.kind);
          ctx.font = townFont;
          ctx.fillStyle = palette.label;
          ctx.globalAlpha = 0.92;
          ctx.fillText(t.name, placed.textX, placed.baseline);
          ctx.globalAlpha = 1;
        }

        const candidates = [];
        for (let attempt = 0; attempt < 140; attempt++) {
          const x = (labelRng() * 0.78 + 0.11) * width;
          const y = (labelRng() * 0.68 + 0.2) * height;
          const ix = x | 0;
          const iy = y | 0;
          const h = heightmap[iy * width + ix];
          if (h > seaLevel + 0.02) {
            candidates.push({ x, y, h, kind: "land" });
          } else if (h < seaLevel - 0.04 && labelRng() > 0.55) {
            candidates.push({ x, y, h, kind: "sea" });
          }
        }
        const chosen = [];
        const minDist = Math.min(width, height) * 0.16;
        const maxLabels = mapType === "island" ? 4 : 8;
        for (const c of candidates) {
          if (chosen.length >= maxLabels) break;
          if (chosen.every((o) => Math.hypot(o.x - c.x, o.y - c.y) > minDist)) {
            if (pointInRect(c.x, c.y, banner, 10)) continue;
            if (c.x > width * 0.82 && c.y > height * 0.78) continue;
            chosen.push(c);
          }
        }

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        for (const c of chosen) {
          const name =
            c.kind === "sea"
              ? placeName(labelRng, "sea")
              : mapType === "archipelago" && labelRng() > 0.55
                ? placeName(labelRng, "isle")
                : placeName(labelRng, "land");
          const size = c.kind === "sea" ? Math.max(12, width / 68) : Math.max(12, width / 74);
          const font = "italic " + size + 'px "Libre Baskerville", Georgia, serif';
          ctx.font = font;
          const nameW = ctx.measureText(name).width;
          const placed = tryPlaceLabel(name, font, [
            { x: c.x, y: c.y },
            { x: c.x, y: c.y + size * 1.6 },
            { x: c.x - 20, y: c.y + size * 2.4 },
            { x: c.x + 16, y: c.y - size * 1.4 },
            { x: c.x - nameW - 8, y: c.y },
            { x: Math.min(c.x, width - margin - nameW - 6), y: c.y },
            { x: Math.max(margin + 4, c.x - nameW * 0.5), y: c.y + size * 1.8 },
            { x: c.x - nameW * 0.5, y: c.y - size * 2.2 },
            { x: c.x + size * 2.2, y: c.y + size * 0.4 },
            { x: c.x - nameW - size * 2.2, y: c.y + size * 0.4 },
            { x: c.x - nameW * 0.5, y: c.y + size * 3.2 },
            { x: c.x - nameW * 0.5, y: c.y + size * 4.6 },
            { x: c.x - nameW * 0.5, y: c.y - size * 3.6 },
            { x: c.x + size * 3.5, y: c.y + size * 1.8 },
            { x: c.x - nameW - size * 3.5, y: c.y + size * 1.8 },
            { x: c.x + size * 3.5, y: c.y - size * 1.2 },
            { x: c.x - nameW - size * 3.5, y: c.y - size * 1.2 },
            { x: c.x - nameW * 0.5 + size * 3, y: c.y + size * 3.2 },
            { x: c.x - nameW * 0.5 - size * 3, y: c.y + size * 3.2 },
            { x: c.x - nameW * 0.5, y: c.y + size * 6.2 },
            { x: c.x - nameW * 0.5, y: c.y - size * 5.4 },
            { x: c.x + size * 5.5, y: c.y + size * 0.4 },
            { x: c.x - nameW - size * 5.5, y: c.y + size * 0.4 },
            { x: c.x + size * 5.5, y: c.y + size * 3.4 },
            { x: c.x - nameW - size * 5.5, y: c.y + size * 3.4 },
            { x: c.x + size * 5.5, y: c.y - size * 2.6 },
            { x: c.x - nameW - size * 5.5, y: c.y - size * 2.6 },
            { x: c.x - nameW * 0.5 + size * 4, y: c.y + size * 6.2 },
            { x: c.x - nameW * 0.5 - size * 4, y: c.y + size * 6.2 },
          ], c.kind);
          if (!placed) continue;
          ctx.font = font;
          ctx.fillStyle = c.kind === "sea" ? mixHex(palette.label, palette.ocean[2], 0.35) : palette.label;
          ctx.globalAlpha = 0.9;
          ctx.fillText(name, placed.textX, placed.baseline);
          ctx.globalAlpha = 1;
        }

      }

      // Political borders go on last so they can break around every label and symbol.
      drawRegionBorders(ctx, {
        regions,
        width,
        height,
        palette,
        avoid: debugLabels.concat(symbolBoxes, debugMarkers, [
          { x: banner.x - 8, y: banner.y - 8, w: banner.w + 16, h: banner.h + 16 },
        ]),
      });

      let landOutside = 0;
      let landMinEdge = 1e9;
      const innerPx = frameMetrics(width).inner;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (heightmap[y * width + x] < seaLevel) continue;
          const edge = Math.min(x, y, width - 1 - x, height - 1 - y);
          if (edge < landMinEdge) landMinEdge = edge;
          if (edge < innerPx + 2) landOutside++;
        }
      }
      canvas.__fmgLayout = {
        banner,
        markers: debugMarkers,
        labels: debugLabels,
        borderInner,
        width,
        height,
        landOutside,
        landMinEdge,
      };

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
