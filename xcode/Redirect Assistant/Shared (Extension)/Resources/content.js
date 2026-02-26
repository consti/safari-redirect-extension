// Fallback content script for older Safari versions where declarativeNetRequest
// redirect rules may not work. Runs at document_start to redirect ASAP.

(function () {
  "use strict";

  const redirects = {
    "reddit.com": "old.reddit.com",
    "www.reddit.com": "old.reddit.com",
    "x.com": "xcancel.com",
    "www.x.com": "xcancel.com",
    "twitter.com": "xcancel.com",
    "www.twitter.com": "xcancel.com",
  };

  const hostname = window.location.hostname;
  const target = redirects[hostname];

  if (target) {
    const url = new URL(window.location.href);
    url.hostname = target;
    window.location.replace(url.toString());
  }
})();
