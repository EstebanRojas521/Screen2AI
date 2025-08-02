chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true }) // 🚀 this is the magic line
    .catch((error) => console.error(error));
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'TAKE_SCREENSHOT') {
    chrome.tabs.captureVisibleTab(null, { format: 'png' }, (dataUrl) => {
      sendResponse(dataUrl)
    })
    return true // Keep message channel open for async sendResponse
  }
})

chrome.commands.onCommand.addListener((command) => {
  if (command === "take-screenshot") {
    chrome.tabs.captureVisibleTab(null, { format: "png" }, (dataUrl) => {
      if (chrome.runtime.lastError) {
        console.error("Screenshot failed", chrome.runtime.lastError);
        return;
      }

      // Send it to your side panel or content script
      chrome.runtime.sendMessage({ type: "SCREENSHOT_FROM_COMMAND", dataUrl });
    });
  }
});