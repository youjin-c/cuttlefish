// Curated color presets - inspired by Open Color, optimized for browser UI visibility
const PRESETS = [
  { name: "Ocean",     hsl: [207, 80, 38], hex: "#1371b8" },
  { name: "Forest",    hsl: [152, 60, 32], hex: "#208257" },
  { name: "Berry",     hsl: [286, 55, 38], hex: "#7a2b96" },
  { name: "Sunset",    hsl: [25, 85, 45],  hex: "#d56a11" },
  { name: "Rose",      hsl: [340, 65, 42], hex: "#b0254e" },
  { name: "Slate",     hsl: [215, 25, 40], hex: "#4d5d80" },
  { name: "Teal",      hsl: [180, 55, 32], hex: "#258282" },
  { name: "Wine",      hsl: [350, 50, 30], hex: "#73263a" },
  { name: "Olive",     hsl: [80, 45, 35],  hex: "#5e8131" },
  { name: "Midnight",  hsl: [230, 45, 25], hex: "#232d5c" },
];

function hslToRgb(h, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

function hexToRgb(hex) {
  const m = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
}

// Calculate readable text color (white or black) for a given background
function textColorFor(r, g, b) {
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? [0, 0, 0] : [255, 255, 255];
}
