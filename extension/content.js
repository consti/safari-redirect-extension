// Fallback content script for older Safari versions where declarativeNetRequest
// redirect rules may not work. Runs at document_start to redirect ASAP.

(function () {
  "use strict";

  const hostname = window.location.hostname;

  // Reddit: only redirect reddit.com and www.reddit.com, not subdomains
  // like preview.reddit.com, i.reddit.com, v.reddit.com, etc.
  if (hostname === "reddit.com" || hostname === "www.reddit.com") {
    const path = window.location.pathname;

    // Don't redirect /media, /gallery, /settings, or /r/*/s/ share links
    if (
      path.startsWith("/media") ||
      path.startsWith("/gallery") ||
      path.startsWith("/settings") ||
      /^\/r\/\w+\/s\//.test(path)
    ) {
      return;
    }

    const url = new URL(window.location.href);
    url.hostname = "old.reddit.com";
    window.location.replace(url.toString());
    return;
  }

  // X / Twitter → xcancel.com
  if (
    hostname === "x.com" ||
    hostname === "www.x.com" ||
    hostname === "twitter.com" ||
    hostname === "www.twitter.com"
  ) {
    const url = new URL(window.location.href);
    url.hostname = "xcancel.com";
    window.location.replace(url.toString());
  }
})();
