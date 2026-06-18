// Color description resolver
// Priority: 1) Built-in dictionary  2) LLM API (if key provided)

const LLM_SYSTEM_PROMPT = `You are a color assistant. The user describes a color in natural language. Return ONLY a JSON object with HSL values that best match their description. No explanation, no markdown, just JSON.

HSL = Hue (0-360), Saturation (0-100), Lightness (0-100).
Pick colors suitable for a browser toolbar - not too light (L: 25-50), well saturated (S: 40-90).

Examples:
User: "calm navy blue" -> {"h": 220, "s": 65, "l": 30}
User: "bright cherry red" -> {"h": 348, "s": 80, "l": 42}
User: "soft mint" -> {"h": 160, "s": 50, "l": 40}
User: "dark forest green" -> {"h": 150, "s": 55, "l": 25}
User: "warm terracotta" -> {"h": 18, "s": 60, "l": 42}`;

async function describeToColor(description, apiKey) {
  // Try built-in dictionary first
  const dictResult = lookupColor(description);
  if (dictResult) {
    return { ...dictResult, source: "dictionary" };
  }

  // Fall back to LLM API
  if (!apiKey) {
    throw new Error("No match found. Try simpler terms like 'navy blue' or 'warm terracotta'.");
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 50,
      system: LLM_SYSTEM_PROMPT,
      messages: [{ role: "user", content: description }],
    }),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  const data = await response.json();
  const text = data.content[0].text.trim();

  const match = text.match(/\{[^}]*"h"\s*:\s*(\d+)[^}]*"s"\s*:\s*(\d+)[^}]*"l"\s*:\s*(\d+)[^}]*\}/);
  if (!match) {
    throw new Error("Could not parse color from response");
  }

  return {
    h: parseInt(match[1]),
    s: parseInt(match[2]),
    l: parseInt(match[3]),
    source: "api",
  };
}
