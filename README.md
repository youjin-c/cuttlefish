# 🦑 Cuttlefish

**Color-code your browser profiles.** Like [VS Code Peacock](https://marketplace.visualstudio.com/items?itemName=johnpapa.vscode-peacock), but for your browser.

Running multiple browser profiles for work, personal, freelance? Cuttlefish adds a colored frame around every page so you always know which profile you're in.

## Features

### Color Selection
- **10 curated presets** - one click to apply
- **Custom color slots** - save up to 5 of your own colors
- **HSL sliders** - fine-tune hue, saturation, and lightness
- **Hex input** - paste any hex code directly
- **Describe a color** - type "warm terracotta" or "calm ocean blue" and let AI pick the color (requires API key)
- **Eyedropper** - pick any color from your screen
- **Page color extraction** - pull colors from the current website's theme

### Frame Customization
- **Thickness** - from subtle hairline (1px) to bold (14px)
- **Effects** - solid, gradient (fades inward), glow (neon shadow), or top-only bar
- **Patterns** - stripes, chevron, dots, wave, candy stripe
- **Pattern tuning** - adjust pattern spacing and line weight with sliders

### Preset Management
- Click any preset to apply
- Override built-in presets with your own colors (right-click to restore original)
- 5 extra custom slots with `+` to save, right-click to remove

## Install

### From source (developer mode)
1. Clone or download this repo
2. Open `brave://extensions` (or `chrome://extensions`)
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked** and select the `cuttlefish` folder
5. Pin the 🦑 icon to your toolbar

### Multi-profile setup
Install Cuttlefish separately in each browser profile. Each profile stores its own color and style settings independently - that's how you get different colors per profile!

## Usage

1. Click the 🦑 icon in your toolbar
2. Pick a color from presets, sliders, or hex input
3. Adjust frame style (thickness, effect, pattern) to your liking
4. Done! Every page in this profile now shows your color frame

### Saving custom colors
- Use sliders or hex input to find your color
- Click 💾 (save button) to enter save mode
- Click any preset slot or empty `+` slot to save

### Picking colors from a website
- Click 🎨 (palette button) to extract colors from the current page
- Click 👁 (eyedropper) to pick any pixel on screen

### Describe a color (AI)
Type a description like "dark forest green" or "soft pastel pink" and hit Go. Requires an API key - open Settings (gear icon) to add one.

Supported providers:
- Anthropic (Claude Haiku)
- More providers coming soon

## How it works

Cuttlefish injects a thin colored frame (top, bottom, left, right) into every web page using a content script. Settings are stored per-profile in `chrome.storage.local`, so each browser profile maintains its own independent color scheme.

**Note:** The frame won't appear on browser internal pages (`chrome://`, `brave://`) due to browser security restrictions.

## Privacy

- No data collection, no analytics, no tracking
- All settings stored locally in your browser profile
- AI color feature only activates when you provide an API key and explicitly use it
- Page color extraction runs locally, no data sent anywhere

## License

MIT

## Support

If you like Cuttlefish, consider [buying me a coffee](https://buymeacoffee.com/) ☕
