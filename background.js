// Broadcast color and style changes to all tabs
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "applyTheme") {
    broadcastToTabs({
      type: "colorUpdated",
      rgb: msg.rgb,
      thickness: msg.thickness,
      effect: msg.effect,
      pattern: msg.pattern,
    });
  } else if (msg.type === "resetTheme") {
    broadcastToTabs({ type: "colorUpdated", rgb: null });
  }
});

async function broadcastToTabs(message) {
  const tabs = await chrome.tabs.query({});
  for (const tab of tabs) {
    try {
      chrome.tabs.sendMessage(tab.id, message);
    } catch (_) {}
  }
}
