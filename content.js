// Inject color frame around every page
(async () => {
  if (location.protocol === "chrome-extension:" || location.protocol === "chrome:") return;

  const data = await chrome.storage.local.get(["themeColor", "frameThickness", "frameEffect", "framePattern", "patternSize", "patternWeight"]);
  if (!data.themeColor) return;

  createFrame(data.themeColor, data.frameThickness || 4, data.frameEffect || "solid", data.framePattern || "none", data.patternSize || 8, data.patternWeight || 2);
})();

// Listen for storage changes
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  if (location.protocol === "chrome-extension:" || location.protocol === "chrome:") return;

  const keys = ["themeColor", "frameThickness", "frameEffect", "framePattern", "patternSize", "patternWeight"];
  if (keys.some((k) => k in changes)) {
    chrome.storage.local.get(keys, (data) => {
      if (data.themeColor) {
        createFrame(data.themeColor, data.frameThickness || 4, data.frameEffect || "solid", data.framePattern || "none", data.patternSize || 8, data.patternWeight || 2);
      } else {
        removeFrame();
      }
    });
  }
});

function createFrame(rgb, thickness, effect, pattern, pSize, pWeight) {
  removeFrame();

  const [r, g, b] = rgb;
  const color = `rgb(${r}, ${g}, ${b})`;
  const colorA = (a) => `rgba(${r}, ${g}, ${b}, ${a})`;

  const isTopOnly = effect === "top-only";
  const sides = isTopOnly ? ["top"] : ["top", "bottom", "left", "right"];

  for (const side of sides) {
    const el = document.createElement("div");
    el.id = `cuttlefish-frame-${side}`;

    const isH = side === "top" || side === "bottom";
    let size = thickness;

    if (effect === "gradient") {
      size = thickness * 4;
    }

    if (isH) {
      el.style.height = size + "px";
    } else {
      el.style.width = size + "px";
    }

    // Build background layers: pattern on top, effect underneath
    const layers = [];

    if (pattern !== "none") {
      layers.push(getPatternCSS(pattern, isH, pSize, pWeight));
    }

    if (effect === "gradient") {
      const dir = { top: "to bottom", bottom: "to top", left: "to right", right: "to left" }[side];
      layers.push(`linear-gradient(${dir}, ${colorA(1)}, ${colorA(0)})`);
    } else {
      layers.push(`linear-gradient(${color}, ${color})`);
    }

    el.style.background = layers.join(", ");

    if (effect === "glow") {
      const glowDir = { top: "0 2px 12px", bottom: "0 -2px 12px", left: "2px 0 12px", right: "-2px 0 12px" }[side];
      el.style.boxShadow = `${glowDir} ${colorA(0.6)}, ${glowDir} ${colorA(0.3)}`;
    }

    // Background-size for patterns
    if (pattern === "dots") {
      el.style.backgroundSize = `${pSize}px ${pSize}px, auto`;
    } else if (pattern === "wave") {
      const waveW = pSize * 2;
      const waveH = pSize;
      el.style.backgroundSize = isH ? `${waveW}px ${waveH}px, auto` : `${waveH}px ${waveW}px, auto`;
      el.style.backgroundRepeat = "repeat, no-repeat";
    }

    (document.documentElement || document.body).appendChild(el);
  }
}

function getPatternCSS(pattern, isH, size, weight) {
  const light = `rgba(255,255,255,${Math.min(0.15 + weight * 0.08, 0.6)})`;
  const dark = `rgba(0,0,0,${Math.min(0.05 + weight * 0.03, 0.25)})`;
  const trans = "transparent";

  // Gap between pattern elements
  const gap = size;
  // Width of pattern stroke
  const stroke = weight;

  switch (pattern) {
    case "stripes":
      return `repeating-linear-gradient(
        ${isH ? "45deg" : "135deg"},
        ${trans}, ${trans} ${gap}px,
        ${light} ${gap}px, ${light} ${gap + stroke}px
      )`;

    case "chevron":
      return `repeating-linear-gradient(
        45deg,
        ${trans}, ${trans} ${gap}px,
        ${light} ${gap}px, ${light} ${gap + stroke}px
      ), repeating-linear-gradient(
        -45deg,
        ${trans}, ${trans} ${gap}px,
        ${light} ${gap}px, ${light} ${gap + stroke}px
      )`;

    case "dots":
      return `radial-gradient(circle ${stroke}px, ${light} 99%, ${trans} 100%)`;

    case "wave": {
      const waveW = size * 2;
      const waveH = size;
      if (isH) {
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${waveW}' height='${waveH}'><path d='M0 ${waveH/2} Q${waveW/4} 0 ${waveW/2} ${waveH/2} Q${waveW*3/4} ${waveH} ${waveW} ${waveH/2}' fill='none' stroke='rgba(255,255,255,${Math.min(0.15 + weight * 0.08, 0.6)})' stroke-width='${weight}'/></svg>`;
        return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
      } else {
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${waveH}' height='${waveW}'><path d='M${waveH/2} 0 Q0 ${waveW/4} ${waveH/2} ${waveW/2} Q${waveH} ${waveW*3/4} ${waveH/2} ${waveW}' fill='none' stroke='rgba(255,255,255,${Math.min(0.15 + weight * 0.08, 0.6)})' stroke-width='${weight}'/></svg>`;
        return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
      }
    }

    case "candy": {
      const unit = gap;
      return `repeating-linear-gradient(
        ${isH ? "45deg" : "135deg"},
        ${trans}, ${trans} ${unit}px,
        rgba(255,255,255,${Math.min(0.1 + weight * 0.05, 0.35)}) ${unit}px, rgba(255,255,255,${Math.min(0.1 + weight * 0.05, 0.35)}) ${unit * 2}px,
        ${trans} ${unit * 2}px, ${trans} ${unit * 3}px,
        rgba(0,0,0,${Math.min(0.03 + weight * 0.02, 0.15)}) ${unit * 3}px, rgba(0,0,0,${Math.min(0.03 + weight * 0.02, 0.15)}) ${unit * 4}px
      )`;
    }

    default:
      return "none";
  }
}

function removeFrame() {
  for (const side of ["top", "bottom", "left", "right"]) {
    const el = document.getElementById(`cuttlefish-frame-${side}`);
    if (el) el.remove();
  }
}
