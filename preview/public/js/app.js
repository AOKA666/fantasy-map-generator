/**
 * Fantasy Map Generator — UI controller
 * Open page => map. No Generate button. Download matches current canvas.
 * Failure must not download placeholder as success.
 */
(function () {
  "use strict";

  const els = {
    seed: document.getElementById("seed"),
    mapType: document.getElementById("mapType"),
    style: document.getElementById("style"),
    size: document.getElementById("size"),
    canvas: document.getElementById("map-canvas"),
    seedDisplay: document.getElementById("seed-display"),
    seedHint: document.getElementById("seed-hint"),
    optionHint: document.getElementById("option-hint"),
    overlay: document.getElementById("map-overlay"),
    overlayText: document.getElementById("map-overlay-text"),
    downloadBtn: document.getElementById("download-btn"),
    newMapBtn: document.getElementById("new-map-btn"),
    randomSeedBtn: document.getElementById("random-seed-btn"),
    copySeedBtn: document.getElementById("copy-seed-btn"),
    downloadStatus: document.getElementById("download-status"),
    toast: document.getElementById("toast"),
  };

  /** @type {{ ok: boolean, isPlaceholder: boolean, seed?: string } | null} */
  let lastResult = null;
  let generating = false;

  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.remove("is-visible"), 1800);
  }

  function setOverlay(kind, text) {
    if (!els.overlay) return;
    if (!kind) {
      els.overlay.hidden = true;
      els.overlay.classList.remove("map-overlay--error");
      return;
    }
    els.overlay.hidden = false;
    els.overlay.classList.toggle("map-overlay--error", kind === "error");
    if (els.overlayText) {
      if (kind === "busy") {
        els.overlayText.innerHTML = '<div class="spinner" aria-hidden="true"></div><span></span>';
        els.overlayText.querySelector("span").textContent = text;
      } else {
        els.overlayText.textContent = text;
      }
    }
  }

  function setDownloadStatus(kind, text) {
    if (!els.downloadStatus) return;
    els.downloadStatus.textContent = text || "";
    els.downloadStatus.className = "download-status";
    if (!text) return;
    if (kind === "ok") els.downloadStatus.classList.add("field-ok");
    if (kind === "err") els.downloadStatus.classList.add("field-error");
  }

  function currentInputFromControls() {
    const seedNorm = FMG.normalizeSeed(els.seed.value);
    const typeNorm = FMG.normalizeOption("mapType", els.mapType.value);
    const styleNorm = FMG.normalizeOption("style", els.style.value);
    const sizeNorm = FMG.normalizeOption("size", els.size.value);

    const messages = [];
    if (!seedNorm.ok) {
      els.seed.value = seedNorm.value;
      els.seed.setAttribute("aria-invalid", "true");
      if (els.seedHint) {
        els.seedHint.textContent = seedNorm.message;
        els.seedHint.className = "field-error";
      }
      messages.push(seedNorm.message);
    } else {
      els.seed.setAttribute("aria-invalid", "false");
      if (els.seedHint) {
        els.seedHint.textContent = "Letters and numbers";
        els.seedHint.className = "hint";
      }
    }

    let optionMsg = "";
    if (!typeNorm.ok) {
      els.mapType.value = typeNorm.value;
      optionMsg = typeNorm.message;
    }
    if (!styleNorm.ok) {
      els.style.value = styleNorm.value;
      optionMsg = styleNorm.message;
    }
    if (!sizeNorm.ok) {
      els.size.value = sizeNorm.value;
      optionMsg = sizeNorm.message;
    }
    if (els.optionHint) {
      if (optionMsg) {
        els.optionHint.textContent = optionMsg;
        els.optionHint.hidden = false;
        els.optionHint.className = "field-error";
      } else {
        els.optionHint.textContent = "";
        els.optionHint.hidden = true;
      }
    }

    return {
      seed: seedNorm.value,
      mapType: typeNorm.value,
      style: styleNorm.value,
      size: sizeNorm.value,
      labels: true,
    };
  }

  const GENERATE_ERROR =
    "Sorry, the map could not be generated in this browser. Please try again or use a different browser.";

  function generatorMissing() {
    return typeof FMG === "undefined" || !FMG;
  }

  /** Corner badge must not claim a generated map when generation failed. */
  function setBadge(generated) {
    const badge = document.querySelector(".map-panel__badge");
    if (badge) {
      badge.textContent = generated ? "Generated fantasy world map" : "Map not generated";
      badge.classList.toggle("is-failure", !generated);
      badge.hidden = generated;
    }
    if (els.canvas) {
      els.canvas.setAttribute("aria-label", generated ? "Generated fantasy world map" : "Map not generated");
    }
  }

  function showGeneratorUnavailable() {
    lastResult = { ok: false, isPlaceholder: true };
    setOverlay("error", GENERATE_ERROR);
    setBadge(false);
  }

  function syncSeedDisplay(seed) {
    if (els.seedDisplay) els.seedDisplay.textContent = "Seed: " + seed;
  }

  function runGenerate(opts) {
    if (!els.canvas || generatorMissing()) {
      showGeneratorUnavailable();
      return;
    }
    if (generating) return;
    generating = true;
    const showBusy = !opts || opts.showBusy !== false;
    if (showBusy) setOverlay("busy", "Generating your map…");
    setDownloadStatus("", "");

    // Yield so overlay paints
    requestAnimationFrame(() => {
      try {
        const input = currentInputFromControls();
        syncSeedDisplay(input.seed);
        const result = FMG.generateMap(input, els.canvas);
        lastResult = result;
        if (!result.ok || result.isPlaceholder) {
          setOverlay("error", GENERATE_ERROR);
          setBadge(false);
        } else {
          setOverlay(null);
          setBadge(true);
        }
      } catch (e) {
        lastResult = { ok: false, isPlaceholder: true };
        setOverlay("error", GENERATE_ERROR);
        setBadge(false);
      } finally {
        generating = false;
      }
    });
  }

  function downloadPng() {
    if (!lastResult || !lastResult.ok || lastResult.isPlaceholder) {
      setDownloadStatus("err", "The download did not start. Please try again.");
      setOverlay(
        "error",
        lastResult && lastResult.isPlaceholder
          ? "Sorry, the map could not be generated in this browser. Please try again or use a different browser."
          : "The download did not start. Please try again."
      );
      return;
    }
    if (!els.canvas || els.canvas.width < 2) {
      setDownloadStatus("err", "The download did not start. Please try again.");
      return;
    }
    setDownloadStatus("", "Preparing your PNG…");
    try {
      const seed = lastResult.seed || els.seed.value || "map";
      const safe = String(seed).replace(/[^A-Za-z0-9]/g, "").slice(0, 32) || "map";
      const filename = "fantasy-map-" + safe + ".png";
      const url = els.canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setDownloadStatus("ok", "Your PNG has been downloaded.");
    } catch (e) {
      setDownloadStatus("err", "The download did not start. Please try again.");
    }
  }

  function newMap() {
    if (generatorMissing()) {
      showGeneratorUnavailable();
      return;
    }
    const seed = FMG.randomSeed();
    els.seed.value = seed;
    runGenerate();
  }

  function randomSeed() {
    if (generatorMissing()) {
      showGeneratorUnavailable();
      return;
    }
    els.seed.value = FMG.randomSeed();
    runGenerate();
  }

  async function copySeed() {
    const seed = els.seed.value;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(seed);
      } else {
        els.seed.select();
        document.execCommand("copy");
      }
      showToast("Seed copied");
    } catch (e) {
      showToast("Seed copied");
    }
  }

  function bind() {
    if (els.downloadBtn) els.downloadBtn.addEventListener("click", downloadPng);
    if (els.newMapBtn) els.newMapBtn.addEventListener("click", newMap);
    if (els.randomSeedBtn) els.randomSeedBtn.addEventListener("click", randomSeed);
    if (els.copySeedBtn) els.copySeedBtn.addEventListener("click", copySeed);
    if (els.mapType) els.mapType.addEventListener("change", () => runGenerate());
    if (els.style) els.style.addEventListener("change", () => runGenerate());
    if (els.size) els.size.addEventListener("change", () => runGenerate());
    if (els.seed) {
      els.seed.addEventListener("change", () => runGenerate());
      els.seed.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          runGenerate();
        }
      });
    }
  }

  function boot() {
    bind();
    // Generator script failed to load: show a readable error on open, do not throw.
    if (generatorMissing()) {
      showGeneratorUnavailable();
      return;
    }
    // Open page with a map — do not require Generate click
    if (!els.seed.value || !FMG.normalizeSeed(els.seed.value).ok) {
      els.seed.value = FMG.randomSeed();
    }
    runGenerate({ showBusy: false });
  }

  function renderSampleGallery() {
    const root = document.getElementById("sample-gallery");
    if (!root || generatorMissing()) return;
    const canvases = root.querySelectorAll("canvas[data-seed]");
    canvases.forEach((canvas) => {
      const seed = canvas.getAttribute("data-seed") || FMG.randomSeed();
      const mapType = canvas.getAttribute("data-type") || "world";
      const style = canvas.getAttribute("data-style") || "parchment";
      try {
        FMG.generateMap(
          { seed: seed, mapType: mapType, style: style, size: "standard", labels: true },
          canvas
        );
      } catch (e) {
        /* leave blank thumbnail */
      }
    });
  }

  function start() {
    boot();
    // Defer gallery so the main tool paints first.
    requestAnimationFrame(() => renderSampleGallery());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
