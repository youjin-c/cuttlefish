// State
let currentRgb = null;
let currentThickness = 4;
let currentEffect = "solid";
let currentPattern = "none";
let currentPatternSize = 8;
let currentPatternWeight = 2;
let _saveTimer = null;
let saveMode = false; // true when user is picking a slot to save to

// Preset overrides and custom slots stored in storage
let presetOverrides = {}; // { "0": [r,g,b], "3": [r,g,b] } - index -> color
let customSlots = [null, null, null, null, null]; // 5 slots

const CUSTOM_SLOT_COUNT = 5;

// Debounced save to storage
function saveToStorage() {
  clearTimeout(_saveTimer);
  _saveTimer = setTimeout(() => {
    const data = {
      frameThickness: currentThickness,
      frameEffect: currentEffect,
      framePattern: currentPattern,
      patternSize: currentPatternSize,
      patternWeight: currentPatternWeight,
    };
    if (currentRgb) data.themeColor = currentRgb;
    chrome.storage.local.set(data);
  }, 50);
}

// --- Init ---
document.addEventListener("DOMContentLoaded", async () => {
  await loadSavedState();
  renderPresets();
  renderCustomSlots();
  setupSliders();
  setupFrameStyle();
  setupLlm();
  setupSettings();
  setupReset();
  setupSaveBtn();
  setupPickFromPage();
  setupEyeDropper();
  restoreUIState();
});

// --- Presets ---
function renderPresets() {
  const grid = document.getElementById("presetGrid");
  grid.innerHTML = "";

  for (let i = 0; i < PRESETS.length; i++) {
    const override = presetOverrides[String(i)];
    const rgb = override || hexToRgb(PRESETS[i].hex);
    const hex = rgbToHex(...rgb);
    const isOverwritten = !!override;
    const originalName = PRESETS[i].name;

    const swatch = document.createElement("div");
    swatch.className = "preset-swatch" + (isOverwritten ? " overwritten" : "");
    swatch.style.backgroundColor = hex;
    swatch.dataset.hex = hex;
    swatch.dataset.index = i;

    const tooltipText = isOverwritten ? `${originalName} (edited - right click to restore)` : originalName;
    swatch.innerHTML = `<span class="tooltip">${tooltipText}</span>`;

    // Left click: use color or save to slot
    swatch.addEventListener("click", () => {
      if (saveMode) {
        // Save current color to this preset slot
        presetOverrides[String(i)] = [...currentRgb];
        chrome.storage.local.set({ presetOverrides });
        exitSaveMode();
        renderPresets();
        return;
      }
      const clickRgb = override || hexToRgb(PRESETS[i].hex);
      applyColor(clickRgb);
      syncPickerFromRgb(clickRgb);
      highlightActive(hex);
    });

    // Right click: restore original
    swatch.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      if (isOverwritten) {
        delete presetOverrides[String(i)];
        chrome.storage.local.set({ presetOverrides });
        renderPresets();
      }
    });

    grid.appendChild(swatch);
  }
}

// --- Custom Slots ---
function renderCustomSlots() {
  const grid = document.getElementById("customGrid");
  grid.innerHTML = "";

  for (let i = 0; i < CUSTOM_SLOT_COUNT; i++) {
    const slot = customSlots[i];
    const swatch = document.createElement("div");
    swatch.dataset.customIndex = i;

    if (slot) {
      const hex = rgbToHex(...slot);
      swatch.className = "preset-swatch";
      swatch.style.backgroundColor = hex;
      swatch.dataset.hex = hex;
      swatch.innerHTML = `<span class="tooltip">Custom ${i + 1} (right click to remove)</span>`;

      swatch.addEventListener("click", () => {
        if (saveMode) {
          customSlots[i] = [...currentRgb];
          chrome.storage.local.set({ customSlots });
          exitSaveMode();
          renderCustomSlots();
          return;
        }
        applyColor([...slot]);
        syncPickerFromRgb([...slot]);
        highlightActive(hex);
      });

      swatch.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        customSlots[i] = null;
        chrome.storage.local.set({ customSlots });
        renderCustomSlots();
      });
    } else {
      swatch.className = "preset-swatch empty-slot";
      swatch.innerHTML = "+";

      swatch.addEventListener("click", () => {
        if (!currentRgb) return;
        customSlots[i] = [...currentRgb];
        chrome.storage.local.set({ customSlots });
        if (saveMode) exitSaveMode();
        renderCustomSlots();
      });
    }

    grid.appendChild(swatch);
  }
}

function highlightActive(hex) {
  document.querySelectorAll(".preset-swatch").forEach((el) => {
    el.classList.toggle("active", el.dataset.hex === hex);
  });
}

// --- Save Mode ---
function enterSaveMode() {
  saveMode = true;
  document.getElementById("saveHint").textContent = "- click a slot to save";
  document.body.style.cursor = "copy";
}

function exitSaveMode() {
  saveMode = false;
  document.getElementById("saveHint").textContent = "";
  document.body.style.cursor = "";
}

// --- HSL Picker ---
function setupSliders() {
  const hue = document.getElementById("hue-slider");
  const sat = document.getElementById("sat-slider");
  const lit = document.getElementById("lit-slider");
  const hexInput = document.getElementById("hexInput");

  const onSliderChange = () => {
    const rgb = hslToRgb(+hue.value, +sat.value, +lit.value);
    const hex = rgbToHex(...rgb);
    hexInput.value = hex;
    updatePickerPreview(rgb);
    currentRgb = rgb;
    saveToStorage();
    highlightActive(hex);
  };

  hue.addEventListener("input", onSliderChange);
  sat.addEventListener("input", onSliderChange);
  lit.addEventListener("input", onSliderChange);

  const updateSliderBg = () => {
    const h = +hue.value;
    sat.style.background = `linear-gradient(to right, hsl(${h},0%,${lit.value}%), hsl(${h},100%,${lit.value}%))`;
    lit.style.background = `linear-gradient(to right, hsl(${h},${sat.value}%,10%), hsl(${h},${sat.value}%,50%))`;
  };
  hue.addEventListener("input", updateSliderBg);
  sat.addEventListener("input", updateSliderBg);
  lit.addEventListener("input", updateSliderBg);
  updateSliderBg();

  hexInput.addEventListener("change", () => {
    let hex = hexInput.value.trim();
    if (!hex.startsWith("#")) hex = "#" + hex;
    const rgb = hexToRgb(hex);
    if (rgb) {
      applyColor(rgb);
      syncPickerFromRgb(rgb);
      highlightActive(hex);
    }
  });
}

function syncPickerFromRgb(rgb) {
  const [r, g, b] = rgb.map((c) => c / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s;
  const l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }

  document.getElementById("hue-slider").value = Math.round(h * 360);
  document.getElementById("sat-slider").value = Math.round(s * 100);
  document.getElementById("lit-slider").value = Math.round(l * 100);
  document.getElementById("hexInput").value = rgbToHex(...rgb);
  updatePickerPreview(rgb);
  document.getElementById("hue-slider").dispatchEvent(new Event("input"));
}

function updatePickerPreview(rgb) {
  document.getElementById("pickerPreview").style.backgroundColor = rgbToHex(...rgb);
  document.getElementById("currentBar").style.backgroundColor = rgbToHex(...rgb);
}

// --- Frame Style ---
function setupFrameStyle() {
  const thicknessSlider = document.getElementById("thickness-slider");
  const thicknessVal = document.getElementById("thickness-val");
  thicknessSlider.addEventListener("input", () => {
    currentThickness = parseInt(thicknessSlider.value);
    thicknessVal.textContent = currentThickness + "px";
    saveToStorage();
  });

  setupStyleGroup("effectOptions", (val) => {
    currentEffect = val;
    saveToStorage();
  });

  setupStyleGroup("patternOptions", (val) => {
    currentPattern = val;
    updatePatternSlidersVisibility();
    saveToStorage();
  });

  const sizeSlider = document.getElementById("patternSize-slider");
  const sizeVal = document.getElementById("patternSize-val");
  sizeSlider.addEventListener("input", () => {
    currentPatternSize = parseInt(sizeSlider.value);
    sizeVal.textContent = currentPatternSize;
    saveToStorage();
  });

  const weightSlider = document.getElementById("patternWeight-slider");
  const weightVal = document.getElementById("patternWeight-val");
  weightSlider.addEventListener("input", () => {
    currentPatternWeight = parseFloat(weightSlider.value);
    weightVal.textContent = currentPatternWeight;
    saveToStorage();
  });

  updatePatternSlidersVisibility();
}

function updatePatternSlidersVisibility() {
  const disabled = currentPattern === "none";
  document.getElementById("patternSize-slider").disabled = disabled;
  document.getElementById("patternWeight-slider").disabled = disabled;
  document.getElementById("patternSlidersGroup").style.opacity = disabled ? "0.35" : "1";
  document.getElementById("patternWeightGroup").style.opacity = disabled ? "0.35" : "1";
}

function setupStyleGroup(groupId, onChange) {
  const group = document.getElementById(groupId);
  group.addEventListener("click", (e) => {
    const btn = e.target.closest(".style-btn");
    if (!btn) return;
    group.querySelectorAll(".style-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    onChange(btn.dataset.val);
  });
}

// --- Describe a Color (LLM + Autocomplete) ---
function setupLlm() {
  const input = document.getElementById("llmInput");
  const btn = document.getElementById("llmBtn");
  const status = document.getElementById("llmStatus");
  const dropdown = document.getElementById("autocompleteDropdown");
  let selectedIndex = -1;

  // Autocomplete on input
  input.addEventListener("input", () => {
    const q = input.value.trim();
    if (q.length < 1) {
      hideDropdown();
      return;
    }
    showSuggestions(q);
  });

  // Keyboard navigation
  input.addEventListener("keydown", (e) => {
    const items = dropdown.querySelectorAll(".ac-item");

    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
      updateSelection(items);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, -1);
      updateSelection(items);
    } else if (e.key === "Enter") {
      if (selectedIndex >= 0 && items[selectedIndex]) {
        e.preventDefault();
        items[selectedIndex].click();
      } else {
        run();
      }
    } else if (e.key === "Escape") {
      hideDropdown();
    }
  });

  // Hide on blur (with delay for click)
  input.addEventListener("blur", () => {
    setTimeout(hideDropdown, 150);
  });

  // Show on focus if there's text
  input.addEventListener("focus", () => {
    const q = input.value.trim();
    if (q.length >= 1) showSuggestions(q);
  });

  async function showSuggestions(query) {
    const data = await chrome.storage.local.get(["namedColors"]);
    const customColors = data.namedColors || {};
    const results = searchColors(query, customColors);

    if (results.length === 0) {
      hideDropdown();
      return;
    }

    dropdown.innerHTML = "";
    selectedIndex = -1;

    for (const r of results) {
      const item = document.createElement("div");
      item.className = "ac-item";

      const swatch = document.createElement("div");
      swatch.className = "ac-swatch";
      swatch.style.backgroundColor = r.hex;

      const name = document.createElement("span");
      name.className = "ac-name";
      name.innerHTML = highlightMatch(r.name, query);

      item.appendChild(swatch);
      item.appendChild(name);

      if (r.source === "custom") {
        const tag = document.createElement("span");
        tag.className = "ac-tag";
        tag.textContent = "mine";
        item.appendChild(tag);
      } else if (r.source === "modified") {
        const tag = document.createElement("span");
        tag.className = "ac-tag";
        tag.textContent = "mix";
        item.appendChild(tag);
      }

      item.addEventListener("click", () => {
        const rgb = hexToRgb(r.hex);
        if (rgb) {
          applyColor(rgb);
          syncPickerFromRgb(rgb);
          highlightActive(r.hex);
          input.value = r.name;
          status.textContent = `${r.hex}`;
          status.className = "llm-status";
        }
        hideDropdown();
      });

      dropdown.appendChild(item);
    }

    dropdown.classList.add("visible");
  }

  function hideDropdown() {
    dropdown.classList.remove("visible");
    selectedIndex = -1;
  }

  function updateSelection(items) {
    items.forEach((item, i) => {
      item.classList.toggle("selected", i === selectedIndex);
    });
    // Preview color on arrow key
    if (selectedIndex >= 0 && items[selectedIndex]) {
      const swatch = items[selectedIndex].querySelector(".ac-swatch");
      if (swatch) {
        const hex = swatch.style.backgroundColor;
        // Parse rgb() from style
        const m = hex.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        if (m) {
          const rgb = [parseInt(m[1]), parseInt(m[2]), parseInt(m[3])];
          updatePickerPreview(rgb);
        }
      }
    }
  }

  function highlightMatch(name, query) {
    const idx = name.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return name;
    return name.slice(0, idx) + "<mark>" + name.slice(idx, idx + query.length) + "</mark>" + name.slice(idx + query.length);
  }

  // Go button - full resolve (dictionary + API fallback)
  const run = async () => {
    const desc = input.value.trim();
    if (!desc) return;

    hideDropdown();
    btn.disabled = true;
    status.textContent = "";
    status.className = "llm-status";

    try {
      const data = await chrome.storage.local.get(["apiKey"]);
      const hsl = await describeToColor(desc, data.apiKey);
      const rgb = hslToRgb(hsl.h, hsl.s, hsl.l);
      applyColor(rgb);
      syncPickerFromRgb(rgb);
      highlightActive(rgbToHex(...rgb));
      const via = hsl.source === "dictionary" ? "dictionary" : "API";
      status.textContent = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%) via ${via}`;
      status.className = "llm-status";
    } catch (e) {
      status.textContent = e.message;
      status.className = "llm-status error";
    } finally {
      btn.disabled = false;
    }
  };

  btn.addEventListener("click", run);
}

// --- Name & Save Custom Color ---
function setupSaveBtn() {
  const btn = document.getElementById("saveToPresetBtn");
  btn.addEventListener("click", () => {
    if (!currentRgb) return;
    if (saveMode) {
      exitSaveMode();
      btn.classList.remove("active-mode");
    } else {
      // Ask for a name
      const name = prompt("Name this color (optional, press Cancel to skip):");
      if (name !== null && name.trim()) {
        // Save to named colors dictionary
        const [r, g, b] = currentRgb;
        const rgb = currentRgb.map((c) => c / 255);
        const max = Math.max(...rgb);
        const min = Math.min(...rgb);
        const l = (max + min) / 2;
        let s = 0, h = 0;
        if (max !== min) {
          const d = max - min;
          s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
          if (max === rgb[0]) h = ((rgb[1] - rgb[2]) / d + (rgb[1] < rgb[2] ? 6 : 0)) / 6;
          else if (max === rgb[1]) h = ((rgb[2] - rgb[0]) / d + 2) / 6;
          else h = ((rgb[0] - rgb[1]) / d + 4) / 6;
        }
        const hsl = { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };

        chrome.storage.local.get(["namedColors"], (data) => {
          const named = data.namedColors || {};
          named[name.trim().toLowerCase()] = hsl;
          chrome.storage.local.set({ namedColors: named });
        });
      }

      // Enter save mode to pick a slot
      enterSaveMode();
      btn.classList.add("active-mode");
    }
  });
}

// --- Settings ---
function setupSettings() {
  const btn = document.getElementById("settingsBtn");
  const panel = document.getElementById("settingsPanel");
  const apiInput = document.getElementById("apiKeyInput");
  const nameInput = document.getElementById("profileNameInput");

  btn.addEventListener("click", () => {
    panel.classList.toggle("visible");
  });

  chrome.storage.local.get(["apiKey", "profileName"], (data) => {
    if (data.apiKey) apiInput.value = data.apiKey;
    if (data.profileName) nameInput.value = data.profileName;
  });

  apiInput.addEventListener("change", () => {
    chrome.storage.local.set({ apiKey: apiInput.value.trim() });
  });

  nameInput.addEventListener("change", () => {
    chrome.storage.local.set({ profileName: nameInput.value.trim() });
  });
}

// --- Reset ---
function setupReset() {
  document.getElementById("resetBtn").addEventListener("click", () => {
    chrome.storage.local.remove(["themeColor", "frameThickness", "frameEffect", "framePattern", "patternSize", "patternWeight"]);
    currentRgb = null;
    document.getElementById("currentBar").style.backgroundColor = "transparent";
    highlightActive(null);
  });
}

// --- Apply ---
function applyColor(rgb) {
  currentRgb = rgb;
  saveToStorage();
  updatePickerPreview(rgb);
}

// --- Load saved ---
async function loadSavedState() {
  const data = await chrome.storage.local.get([
    "themeColor", "frameThickness", "frameEffect", "framePattern",
    "patternSize", "patternWeight", "presetOverrides", "customSlots",
  ]);

  if (data.frameThickness) {
    currentThickness = data.frameThickness;
  }
  if (data.frameEffect) {
    currentEffect = data.frameEffect;
  }
  if (data.framePattern) {
    currentPattern = data.framePattern;
  }
  if (data.patternSize) {
    currentPatternSize = data.patternSize;
  }
  if (data.patternWeight) {
    currentPatternWeight = data.patternWeight;
  }
  if (data.presetOverrides) {
    presetOverrides = data.presetOverrides;
  }
  if (data.customSlots) {
    customSlots = data.customSlots;
  }
  if (data.themeColor) {
    currentRgb = data.themeColor;
  }
}

// Called after loadSavedState and DOM render
function restoreUIState() {
  document.getElementById("thickness-slider").value = currentThickness;
  document.getElementById("thickness-val").textContent = currentThickness + "px";
  activateStyleBtn("effectOptions", currentEffect);
  activateStyleBtn("patternOptions", currentPattern);
  document.getElementById("patternSize-slider").value = currentPatternSize;
  document.getElementById("patternSize-val").textContent = currentPatternSize;
  document.getElementById("patternWeight-slider").value = currentPatternWeight;
  document.getElementById("patternWeight-val").textContent = currentPatternWeight;

  if (currentRgb) {
    syncPickerFromRgb(currentRgb);
    updatePickerPreview(currentRgb);
    highlightActive(rgbToHex(...currentRgb));
  }
}

function activateStyleBtn(groupId, val) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll(".style-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.val === val);
  });
}

// --- Save to Preset ---
// --- Pick from Page ---
function setupPickFromPage() {
  document.getElementById("pickFromPageBtn").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id) return;

    try {
      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: extractPageColors,
      });

      if (results && results[0] && results[0].result) {
        const colors = results[0].result;
        if (colors.length > 0) {
          showColorPicker(colors);
        }
      }
    } catch (e) {
      // Can't run on chrome:// or extension pages
    }
  });
}

// Runs in the page context to extract colors
function extractPageColors() {
  const colors = [];
  const seen = new Set();

  function addColor(hex, source) {
    if (!hex || hex === "#ffffff" || hex === "#000000" || hex === "#fff" || hex === "#000") return;
    const norm = hex.toLowerCase();
    if (seen.has(norm)) return;
    seen.add(norm);
    colors.push({ hex: norm, source });
  }

  function rgbStringToHex(str) {
    const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return null;
    const [_, r, g, b] = m;
    return "#" + [r, g, b].map((c) => parseInt(c).toString(16).padStart(2, "0")).join("");
  }

  // 1. meta theme-color
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) addColor(meta.content, "theme-color");

  // 2. Body/html background
  for (const el of [document.body, document.documentElement]) {
    if (!el) continue;
    const bg = getComputedStyle(el).backgroundColor;
    if (bg && bg !== "rgba(0, 0, 0, 0)") {
      addColor(rgbStringToHex(bg), "background");
    }
  }

  // 3. Header/nav elements
  const headerEls = document.querySelectorAll("header, nav, [role=banner], .navbar, .header, .nav, .toolbar, .topbar");
  for (const el of headerEls) {
    const bg = getComputedStyle(el).backgroundColor;
    if (bg && bg !== "rgba(0, 0, 0, 0)") {
      addColor(rgbStringToHex(bg), "header/nav");
    }
  }

  // 4. Most prominent colored elements (buttons, links, accent elements)
  const accentEls = document.querySelectorAll("a, button, [class*=primary], [class*=brand], [class*=accent], [class*=logo]");
  for (const el of [...accentEls].slice(0, 20)) {
    const color = getComputedStyle(el).color;
    if (color) addColor(rgbStringToHex(color), "accent");
    const bg = getComputedStyle(el).backgroundColor;
    if (bg && bg !== "rgba(0, 0, 0, 0)") addColor(rgbStringToHex(bg), "accent-bg");
  }

  // 5. SVG/favicon dominant color via link elements
  const iconLink = document.querySelector('link[rel*="icon"]');
  if (iconLink && iconLink.href) {
    colors.push({ hex: null, favicon: iconLink.href, source: "favicon" });
  }

  return colors.filter((c) => c.hex).slice(0, 8);
}

// --- Eye Dropper ---
function setupEyeDropper() {
  const btn = document.getElementById("eyeDropperBtn");

  // Check if EyeDropper API is available
  if (!window.EyeDropper) {
    btn.style.display = "none";
    return;
  }

  btn.addEventListener("click", async () => {
    try {
      const dropper = new EyeDropper();
      const result = await dropper.open();
      const hex = result.sRGBHex;
      const rgb = hexToRgb(hex);
      if (rgb) {
        applyColor(rgb);
        syncPickerFromRgb(rgb);
        highlightActive(hex);
      }
    } catch (e) {
      // User cancelled the eyedropper
    }
  });
}

// Show extracted colors as a temporary picker
function showColorPicker(colors) {
  // Remove existing picker if any
  const existing = document.getElementById("pageColorPicker");
  if (existing) existing.remove();

  const container = document.createElement("div");
  container.id = "pageColorPicker";
  container.style.cssText = "padding: 8px 16px; border-top: 1px solid #e8e8e8; background: #f9f9f9;";

  const title = document.createElement("div");
  title.style.cssText = "font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; color: #888; margin-bottom: 8px;";
  title.textContent = "Page colors";
  container.appendChild(title);

  const grid = document.createElement("div");
  grid.style.cssText = "display: flex; gap: 6px; flex-wrap: wrap;";

  for (const c of colors) {
    const swatch = document.createElement("div");
    swatch.style.cssText = `width: 28px; height: 28px; border-radius: 6px; cursor: pointer; border: 1px solid rgba(0,0,0,0.15); background: ${c.hex}; transition: transform 0.15s; position: relative;`;
    swatch.title = `${c.hex} (${c.source})`;

    swatch.addEventListener("mouseenter", () => { swatch.style.transform = "scale(1.15)"; });
    swatch.addEventListener("mouseleave", () => { swatch.style.transform = ""; });

    swatch.addEventListener("click", () => {
      const rgb = hexToRgb(c.hex);
      if (rgb) {
        applyColor(rgb);
        syncPickerFromRgb(rgb);
        highlightActive(c.hex);
      }
      container.remove();
    });
    grid.appendChild(swatch);
  }

  // Close button
  const closeBtn = document.createElement("div");
  closeBtn.style.cssText = "width: 28px; height: 28px; border-radius: 6px; cursor: pointer; border: 1px dashed #ccc; display: flex; align-items: center; justify-content: center; color: #aaa; font-size: 14px;";
  closeBtn.textContent = "x";
  closeBtn.addEventListener("click", () => container.remove());
  grid.appendChild(closeBtn);

  container.appendChild(grid);

  // Insert after Custom Color section
  const sections = document.querySelectorAll(".section");
  if (sections[1]) {
    sections[1].after(container);
  }
}

