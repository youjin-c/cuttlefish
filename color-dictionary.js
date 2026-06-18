// Built-in color dictionary for "Describe a Color" without API key
// HSL values tuned for browser toolbar visibility (S: 40-90, L: 25-50)

const COLOR_DICTIONARY = {
  // Reds
  "red":              { h: 0,   s: 75, l: 42 },
  "cherry":           { h: 348, s: 80, l: 38 },
  "crimson":          { h: 348, s: 75, l: 35 },
  "scarlet":          { h: 5,   s: 80, l: 40 },
  "ruby":             { h: 350, s: 70, l: 35 },
  "rose":             { h: 340, s: 65, l: 42 },
  "brick":            { h: 5,   s: 55, l: 35 },
  "wine":             { h: 350, s: 50, l: 30 },
  "maroon":           { h: 0,   s: 55, l: 28 },
  "blood":            { h: 355, s: 70, l: 30 },
  "raspberry":        { h: 340, s: 65, l: 38 },
  "strawberry":       { h: 350, s: 70, l: 42 },
  "tomato":           { h: 9,   s: 72, l: 42 },
  "fire":             { h: 10,  s: 85, l: 45 },
  "valentine":        { h: 345, s: 65, l: 40 },

  // Oranges
  "orange":           { h: 25,  s: 85, l: 45 },
  "tangerine":        { h: 20,  s: 85, l: 45 },
  "peach":            { h: 25,  s: 60, l: 45 },
  "apricot":          { h: 28,  s: 65, l: 45 },
  "terracotta":       { h: 18,  s: 60, l: 42 },
  "rust":             { h: 15,  s: 65, l: 35 },
  "copper":           { h: 20,  s: 55, l: 38 },
  "amber":            { h: 35,  s: 80, l: 42 },
  "burnt orange":     { h: 20,  s: 70, l: 35 },
  "pumpkin":          { h: 22,  s: 80, l: 42 },
  "sunset":           { h: 25,  s: 85, l: 45 },
  "cinnamon":         { h: 18,  s: 55, l: 35 },
  "caramel":          { h: 30,  s: 55, l: 38 },

  // Yellows
  "yellow":           { h: 48,  s: 80, l: 42 },
  "gold":             { h: 43,  s: 75, l: 40 },
  "golden":           { h: 43,  s: 75, l: 40 },
  "mustard":          { h: 42,  s: 65, l: 38 },
  "honey":            { h: 40,  s: 70, l: 42 },
  "lemon":            { h: 52,  s: 80, l: 42 },
  "saffron":          { h: 45,  s: 75, l: 42 },
  "sunflower":        { h: 48,  s: 80, l: 45 },
  "marigold":         { h: 38,  s: 75, l: 42 },

  // Greens
  "green":            { h: 130, s: 55, l: 35 },
  "forest":           { h: 150, s: 55, l: 25 },
  "emerald":          { h: 145, s: 60, l: 35 },
  "jade":             { h: 155, s: 50, l: 35 },
  "olive":            { h: 80,  s: 45, l: 35 },
  "sage":             { h: 130, s: 30, l: 40 },
  "mint":             { h: 160, s: 50, l: 40 },
  "lime":             { h: 85,  s: 65, l: 38 },
  "pine":             { h: 145, s: 50, l: 28 },
  "moss":             { h: 110, s: 35, l: 32 },
  "fern":             { h: 120, s: 40, l: 35 },
  "avocado":          { h: 85,  s: 40, l: 35 },
  "shamrock":         { h: 140, s: 55, l: 35 },
  "jungle":           { h: 140, s: 50, l: 28 },
  "grass":            { h: 120, s: 50, l: 35 },
  "pistachio":        { h: 95,  s: 40, l: 40 },
  "spring":           { h: 130, s: 50, l: 40 },

  // Teals & Cyans
  "teal":             { h: 180, s: 55, l: 32 },
  "cyan":             { h: 185, s: 60, l: 38 },
  "turquoise":        { h: 175, s: 55, l: 38 },
  "aqua":             { h: 180, s: 55, l: 40 },
  "seafoam":          { h: 165, s: 45, l: 40 },
  "ocean":            { h: 195, s: 65, l: 35 },
  "lagoon":           { h: 185, s: 55, l: 35 },

  // Blues
  "blue":             { h: 215, s: 70, l: 40 },
  "navy":             { h: 220, s: 65, l: 28 },
  "royal":            { h: 225, s: 70, l: 38 },
  "cobalt":           { h: 215, s: 70, l: 38 },
  "sky":              { h: 200, s: 60, l: 42 },
  "steel":            { h: 210, s: 25, l: 40 },
  "denim":            { h: 215, s: 50, l: 38 },
  "sapphire":         { h: 225, s: 65, l: 35 },
  "cornflower":       { h: 220, s: 55, l: 45 },
  "midnight":         { h: 230, s: 45, l: 25 },
  "baby blue":        { h: 200, s: 55, l: 45 },
  "powder blue":      { h: 200, s: 45, l: 45 },
  "ice blue":         { h: 195, s: 45, l: 42 },
  "periwinkle":       { h: 230, s: 50, l: 45 },
  "electric blue":    { h: 210, s: 80, l: 42 },
  "azure":            { h: 210, s: 65, l: 40 },
  "slate blue":       { h: 230, s: 40, l: 38 },

  // Purples
  "purple":           { h: 270, s: 55, l: 38 },
  "violet":           { h: 275, s: 55, l: 40 },
  "lavender":         { h: 270, s: 40, l: 45 },
  "plum":             { h: 300, s: 40, l: 32 },
  "grape":            { h: 280, s: 50, l: 35 },
  "amethyst":         { h: 270, s: 45, l: 42 },
  "indigo":           { h: 260, s: 55, l: 30 },
  "mauve":            { h: 290, s: 30, l: 42 },
  "orchid":           { h: 290, s: 45, l: 42 },
  "lilac":            { h: 280, s: 40, l: 45 },
  "eggplant":         { h: 290, s: 45, l: 28 },
  "iris":             { h: 265, s: 50, l: 42 },
  "royal purple":     { h: 268, s: 60, l: 35 },

  // Pinks & Magentas
  "pink":             { h: 330, s: 60, l: 45 },
  "magenta":          { h: 315, s: 65, l: 38 },
  "hot pink":         { h: 330, s: 75, l: 42 },
  "fuchsia":          { h: 310, s: 65, l: 40 },
  "coral":            { h: 15,  s: 65, l: 45 },
  "salmon":           { h: 10,  s: 55, l: 45 },
  "blush":            { h: 345, s: 45, l: 45 },
  "bubblegum":        { h: 330, s: 60, l: 45 },
  "flamingo":         { h: 340, s: 60, l: 45 },
  "berry":            { h: 330, s: 55, l: 35 },

  // Browns
  "brown":            { h: 20,  s: 45, l: 30 },
  "chocolate":        { h: 20,  s: 50, l: 28 },
  "coffee":           { h: 25,  s: 45, l: 28 },
  "espresso":         { h: 20,  s: 50, l: 22 },
  "mocha":            { h: 22,  s: 40, l: 32 },
  "chestnut":         { h: 15,  s: 45, l: 30 },
  "sienna":           { h: 18,  s: 50, l: 32 },
  "walnut":           { h: 20,  s: 40, l: 28 },
  "tan":              { h: 30,  s: 35, l: 40 },
  "khaki":            { h: 40,  s: 30, l: 40 },
  "sand":             { h: 35,  s: 35, l: 42 },
  "earth":            { h: 25,  s: 40, l: 32 },
  "clay":             { h: 15,  s: 40, l: 35 },

  // Grays & Neutrals
  "gray":             { h: 0,   s: 0,  l: 40 },
  "grey":             { h: 0,   s: 0,  l: 40 },
  "charcoal":         { h: 0,   s: 0,  l: 25 },
  "slate":            { h: 215, s: 25, l: 40 },
  "silver":           { h: 0,   s: 0,  l: 50 },
  "ash":              { h: 0,   s: 5,  l: 42 },
  "graphite":         { h: 0,   s: 5,  l: 30 },
  "gunmetal":         { h: 210, s: 15, l: 30 },
  "storm":            { h: 215, s: 20, l: 35 },
  "iron":             { h: 200, s: 10, l: 35 },
  "pewter":           { h: 200, s: 8,  l: 42 },

  // Special / Mood
  "pastel":           { h: 200, s: 45, l: 45 },
  "neon":             { h: 120, s: 85, l: 42 },
  "electric":         { h: 260, s: 80, l: 42 },
  "muted":            { h: 200, s: 25, l: 38 },
  "dusty":            { h: 340, s: 25, l: 40 },
  "earthy":           { h: 30,  s: 40, l: 35 },
  "tropical":         { h: 170, s: 65, l: 38 },
  "arctic":           { h: 200, s: 40, l: 42 },
  "autumn":           { h: 25,  s: 60, l: 38 },
  "spring green":     { h: 140, s: 55, l: 38 },
  "summer":           { h: 45,  s: 70, l: 42 },
  "winter":           { h: 210, s: 35, l: 35 },
};

// Modifier words that adjust HSL values
const MODIFIERS = {
  // Lightness
  "dark":    { l: -12 },
  "deep":    { l: -10 },
  "rich":    { l: -8 },
  "light":   { l: 10 },
  "pale":    { l: 12 },
  "bright":  { l: 8, s: 15 },
  "soft":    { l: 8, s: -15 },
  "pastel":  { l: 12, s: -20 },
  "vivid":   { s: 20 },
  "muted":   { s: -20 },
  "dusty":   { s: -15, l: 5 },
  "warm":    { h: 5 },
  "cool":    { h: -5 },
  "neon":    { s: 30, l: 5 },
  "electric": { s: 25, l: 5 },
};

// Search the dictionary with fuzzy matching
function lookupColor(input) {
  const query = input.toLowerCase().trim();
  if (!query) return null;

  // Extract modifier words and base color
  const words = query.split(/\s+/);
  let modifiers = [];
  let colorWords = [];

  for (const word of words) {
    if (MODIFIERS[word]) {
      modifiers.push(word);
    } else {
      colorWords.push(word);
    }
  }

  const colorQuery = colorWords.join(" ");

  // 1. Exact match
  if (COLOR_DICTIONARY[query]) {
    return applyModifiers({ ...COLOR_DICTIONARY[query] }, modifiers);
  }

  // 2. Exact match on color words only (without modifiers)
  if (colorQuery && COLOR_DICTIONARY[colorQuery]) {
    return applyModifiers({ ...COLOR_DICTIONARY[colorQuery] }, modifiers);
  }

  // 3. Partial match - color name contains or is contained in query
  let bestMatch = null;
  let bestScore = 0;

  for (const [name, hsl] of Object.entries(COLOR_DICTIONARY)) {
    const score = matchScore(colorQuery || query, name);
    if (score > bestScore) {
      bestScore = score;
      bestMatch = { ...hsl };
    }
  }

  if (bestMatch && bestScore > 0.4) {
    return applyModifiers(bestMatch, modifiers);
  }

  // 4. Try matching individual words
  for (const word of colorWords) {
    if (COLOR_DICTIONARY[word]) {
      return applyModifiers({ ...COLOR_DICTIONARY[word] }, modifiers);
    }
  }

  // 5. Fuzzy match on individual words
  for (const word of colorWords) {
    bestMatch = null;
    bestScore = 0;
    for (const [name, hsl] of Object.entries(COLOR_DICTIONARY)) {
      const score = matchScore(word, name);
      if (score > bestScore) {
        bestScore = score;
        bestMatch = { ...hsl };
      }
    }
    if (bestMatch && bestScore > 0.5) {
      return applyModifiers(bestMatch, modifiers);
    }
  }

  return null;
}

function applyModifiers(hsl, modifierNames) {
  for (const name of modifierNames) {
    const mod = MODIFIERS[name];
    if (!mod) continue;
    if (mod.h) hsl.h = (hsl.h + mod.h + 360) % 360;
    if (mod.s) hsl.s = Math.max(0, Math.min(100, hsl.s + mod.s));
    if (mod.l) hsl.l = Math.max(15, Math.min(55, hsl.l + mod.l));
  }
  return hsl;
}

// Simple string similarity score (0-1)
function matchScore(query, target) {
  if (query === target) return 1;
  if (target.includes(query)) return 0.8 + (query.length / target.length) * 0.2;
  if (query.includes(target)) return 0.6 + (target.length / query.length) * 0.2;

  // Levenshtein-based similarity for typos
  const dist = levenshtein(query, target);
  const maxLen = Math.max(query.length, target.length);
  const similarity = 1 - dist / maxLen;
  return similarity;
}

// Autocomplete search - returns top matches with scores
// Searches both built-in dictionary and user custom colors
function searchColors(query, customColors = {}) {
  if (!query || query.length < 1) return [];

  const q = query.toLowerCase().trim();
  const results = [];

  // Search built-in dictionary
  for (const [name, hsl] of Object.entries(COLOR_DICTIONARY)) {
    const score = autocompleteScore(q, name);
    if (score > 0.3) {
      const rgb = hslToRgb(hsl.h, hsl.s, hsl.l);
      results.push({ name, hsl: { ...hsl }, hex: rgbToHex(...rgb), score, source: "built-in" });
    }
  }

  // Search modifier + color combos
  const words = q.split(/\s+/);
  const modWords = words.filter((w) => MODIFIERS[w]);
  const colorWords = words.filter((w) => !MODIFIERS[w]);
  if (modWords.length > 0 && colorWords.length > 0) {
    const colorQ = colorWords.join(" ");
    for (const [name, hsl] of Object.entries(COLOR_DICTIONARY)) {
      if (name.includes(colorQ) || colorQ.includes(name) || matchScore(colorQ, name) > 0.5) {
        const modified = applyModifiers({ ...hsl }, modWords);
        const fullName = modWords.join(" ") + " " + name;
        const rgb = hslToRgb(modified.h, modified.s, modified.l);
        // Avoid duplicates
        if (!results.find((r) => r.name === fullName)) {
          results.push({ name: fullName, hsl: modified, hex: rgbToHex(...rgb), score: 0.75, source: "modified" });
        }
      }
    }
  }

  // Search user custom colors
  for (const [name, hsl] of Object.entries(customColors)) {
    const score = autocompleteScore(q, name);
    if (score > 0.3) {
      const rgb = hslToRgb(hsl.h, hsl.s, hsl.l);
      results.push({ name, hsl: { ...hsl }, hex: rgbToHex(...rgb), score: score + 0.1, source: "custom" });
    }
  }

  // Sort by score descending, limit to 8
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, 8);
}

function autocompleteScore(query, name) {
  if (name === query) return 1;
  if (name.startsWith(query)) return 0.9;
  if (name.includes(query)) return 0.7;

  // Check if query matches start of any word in multi-word name
  const nameWords = name.split(" ");
  for (const nw of nameWords) {
    if (nw.startsWith(query)) return 0.85;
  }

  // Check individual query words
  const queryWords = query.split(/\s+/);
  let wordMatches = 0;
  for (const qw of queryWords) {
    for (const nw of nameWords) {
      if (nw.startsWith(qw) || nw.includes(qw)) wordMatches++;
    }
  }
  if (wordMatches > 0) return 0.5 + (wordMatches / queryWords.length) * 0.3;

  // Fuzzy
  const dist = levenshtein(query, name);
  const maxLen = Math.max(query.length, name.length);
  return 1 - dist / maxLen;
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i-1] === b[j-1]
        ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
    }
  }
  return dp[m][n];
}
