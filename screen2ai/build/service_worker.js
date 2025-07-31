chrome.runtime.onInstalled.addListener(() => {
  chrome.sidePanel
    .setPanelBehavior({ openPanelOnActionClick: true }) // 🚀 this is the magic line
    .catch((error) => console.error(error));
});