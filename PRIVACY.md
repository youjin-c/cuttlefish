# Privacy Policy for Cuttlefish

_Last updated: 2026-06-18_

Cuttlefish is a browser extension that draws a colored frame around web pages so you can tell your browser profiles apart. This policy explains exactly what data the extension touches.

## Summary

- Cuttlefish does **not** collect, sell, or share any personal data.
- There is **no analytics, no tracking, and no telemetry**.
- Everything you configure stays **on your device**, in your browser's local extension storage.
- The only time any data leaves your device is when you choose to use the optional "Describe a Color" AI feature with your own API key (see below).

## What Cuttlefish stores

All of the following is saved locally via `chrome.storage.local` and never leaves your browser:

- Your selected frame color and style (thickness, effect, pattern).
- Custom colors and named colors you save.
- An optional API key, if you choose to enter one for the AI feature.
- An optional profile name label.

This data is scoped to each browser profile and is removed if you uninstall the extension.

## The optional "Describe a Color" feature

By default, color descriptions you type (for example "warm terracotta") are matched against a built-in dictionary entirely on your device. No network request is made.

If a description has no local match **and** you have entered your own AI provider API key in Settings, Cuttlefish sends only the text you typed to that provider (currently Anthropic) to resolve it into a color value. In that case:

- Only the description text you typed is sent. No browsing data, page content, or other settings are included.
- The request goes directly from your browser to the provider's API using the key you supplied.
- Your API key is stored locally and is only used to authenticate these requests.

This feature is entirely opt-in: it does nothing over the network unless you both add a key and use it.

## Permissions and why they are needed

- **storage** - save your color and style settings locally.
- **activeTab / tabs / scripting** - inject the colored frame into your open tabs and apply changes live. Cuttlefish does not read, store, or transmit the content of the pages you visit.
- **Host access (`<all_urls>`)** - required so the frame can appear on any site you open. The "pick color from page" tool reads a page's existing theme colors locally only when you click it, and that result never leaves your device.

## Data sharing

Cuttlefish does not share data with any third party. The only external communication is the optional, user-initiated AI request described above, which goes to the API provider you configured.

## Changes

If this policy changes, the updated version will be posted at this same location with a new "Last updated" date.

## Contact

Questions or concerns: open an issue at https://github.com/youjin-c/cuttlefish/issues
