// Service worker — declarativeNetRequest rules are loaded statically from rules.json.
// This file exists as a required entry point for the service worker.

browser.runtime.onInstalled.addListener(() => {
  console.log("Redirect Assistant installed");
});
