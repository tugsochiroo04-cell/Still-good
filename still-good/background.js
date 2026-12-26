/* Opens the packaged Still Good page in a new tab when the toolbar icon is clicked. */
chrome.action.onClicked.addListener(function () {
  chrome.tabs.create({ url: chrome.runtime.getURL("index.html") });
});
