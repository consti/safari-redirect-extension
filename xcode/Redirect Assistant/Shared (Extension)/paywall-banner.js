// Injects a dismissable banner on known paywall sites suggesting the user
// view the page on archive.ph. Runs at document_idle so the DOM is ready.

(function () {
  "use strict";

  const PAYWALL_DOMAINS = [
    "nytimes.com",
    "wsj.com",
    "washingtonpost.com",
    "theatlantic.com",
    "newyorker.com",
    "bloomberg.com",
    "ft.com",
    "businessinsider.com",
    "wired.com",
    "zeit.de",
    "spiegel.de",
    "sueddeutsche.de",
    "faz.net",
    "thetimes.com",
    "telegraph.co.uk",
    "economist.com",
    "lemonde.fr",
  ];

  const hostname = window.location.hostname;

  const isPaywall = PAYWALL_DOMAINS.some(
    (domain) => hostname === domain || hostname.endsWith("." + domain)
  );
  if (!isPaywall) return;

  // Don't show if already dismissed this session on this site
  const storageKey = "__redirect_assistant_dismissed_" + hostname;
  try {
    if (sessionStorage.getItem(storageKey)) return;
  } catch (e) {
    // sessionStorage may be blocked — continue and show the banner anyway
  }

  var archiveUrl = "https://archive.ph/" +
    window.location.origin + window.location.pathname + "*";

  // Use inline styles on every element to avoid specificity fights with host page CSS.
  // No Shadow DOM — Safari content scripts don't reliably support it.

  var banner = document.createElement("div");
  banner.id = "__redirect-assistant-paywall-banner";
  banner.setAttribute("style", [
    "all: initial",
    "display: flex",
    "align-items: center",
    "justify-content: center",
    "gap: 12px",
    "position: fixed",
    "top: 0",
    "left: 0",
    "right: 0",
    "z-index: 2147483647",
    "padding: 10px 16px",
    "background: #fffbeb",
    "border-bottom: 2px solid #fbbf24",
    "color: #92400e",
    "font-family: -apple-system, BlinkMacSystemFont, sans-serif",
    "font-size: 14px",
    "line-height: 1.4",
  ].join(" !important;") + " !important;");

  var text = document.createElement("span");
  text.setAttribute("style", [
    "all: initial",
    "display: inline",
    "color: inherit",
    "font: inherit",
  ].join(" !important;") + " !important;");
  text.textContent = "This site may have a paywall. ";

  var link = document.createElement("a");
  link.href = archiveUrl;
  link.textContent = "View archived version \u2192";
  link.setAttribute("style", [
    "all: initial",
    "color: #92400e",
    "font: inherit",
    "font-weight: 600",
    "text-decoration: underline",
    "text-underline-offset: 2px",
    "cursor: pointer",
  ].join(" !important;") + " !important;");

  var closeBtn = document.createElement("button");
  closeBtn.textContent = "\u2715";
  closeBtn.setAttribute("aria-label", "Dismiss");
  closeBtn.setAttribute("style", [
    "all: initial",
    "background: none",
    "border: none",
    "color: #92400e",
    "font-family: -apple-system, BlinkMacSystemFont, sans-serif",
    "font-size: 18px",
    "cursor: pointer",
    "padding: 0 4px",
    "line-height: 1",
    "opacity: 0.7",
    "flex-shrink: 0",
  ].join(" !important;") + " !important;");

  closeBtn.addEventListener("click", function () {
    banner.remove();
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch (e) {
      // Ignore if sessionStorage is blocked
    }
  });

  text.appendChild(link);
  banner.appendChild(text);
  banner.appendChild(closeBtn);
  document.body.appendChild(banner);
})();
