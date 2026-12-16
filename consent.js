// Cookie consent + tracking. Nothing that tracks loads before "Accepteren".
// Google Consent Mode v2: defaults denied; updated to granted on accept.
(function () {
  var KEY = "neon_consent_v1";
  var S = window.SITE || {};

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    analytics_storage: "denied", wait_for_update: 500
  });

  function loadGoogle() {
    if (!S.googleTagId) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(S.googleTagId);
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", S.googleTagId);
  }

  function loadMeta() {
    if (!S.metaPixelId) return;
    /* Meta Pixel base code (standard snippet) */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", S.metaPixelId);
    fbq("track", "PageView", { content_category: window.NEON_CELL || "none", content_name: window.NEON_AD || "none" });
  }

  function grant() {
    gtag("consent", "update", {
      ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted"
    });
    loadGoogle();
    loadMeta();
  }

  // Google Ads conversions, consent-gated (basic Consent Mode v2: no Google tag before "Accepteren").
  // Primary: every sent request. Secondary: the request carried a logo FILE (not only a link).
  window.trackLead = function (hadFile) {
    if (localStorage.getItem(KEY) !== "yes") return;
    if (S.googleLeadSendTo) gtag("event", "conversion", { send_to: S.googleLeadSendTo });
    if (hadFile && S.googleLogoSendTo) gtag("event", "conversion", { send_to: S.googleLogoSendTo });
  };

  // Funnel events to the Meta Pixel (called by analytics.js). Only with consent "yes" and a
  // loaded pixel; otherwise nothing is sent to Meta. params: content_category = cell, content_name = ad.
  var PIXEL_MAP = { "prices-seen": ["track", "ViewContent"], "form-start": ["trackCustom", "FormStart"], "form-submit": ["track", "Lead"] };
  window.neonPixel = function (name, params) {
    if (localStorage.getItem(KEY) !== "yes" || !window.fbq) return;
    var e = PIXEL_MAP[name]; if (!e) return;
    fbq(e[0], e[1], params || {});
  };

  function hideBanner() { var b = document.getElementById("cookie-banner"); if (b) b.hidden = true; }

  document.addEventListener("DOMContentLoaded", function () {
    var choice = localStorage.getItem(KEY);
    var banner = document.getElementById("cookie-banner");
    if (choice === "yes") { grant(); hideBanner(); return; }
    if (choice === "no") { hideBanner(); return; }
    var yes = document.getElementById("cookie-yes"), no = document.getElementById("cookie-no");
    // Cookieless count of the choice (GoatCounter via analytics.js): lets us read the accept rate.
    function note(n) { try { if (window.neonEvent) window.neonEvent(n); } catch (e) {} }
    // The bar never covers the first screen: it appears after 5 s on the page or at the first
    // scroll, whichever comes first. Nothing goes to Meta before "Accepteren" (unchanged).
    var shown = false, timer = null;
    function show() {
      if (shown || !banner) return; shown = true;
      if (timer) clearTimeout(timer);
      window.removeEventListener("scroll", show);
      banner.hidden = false; note("banner-shown");
    }
    timer = setTimeout(show, 5000);
    window.addEventListener("scroll", show, { passive: true });
    if (yes) yes.onclick = function () { localStorage.setItem(KEY, "yes"); grant(); hideBanner(); note("consent-yes"); };
    if (no) no.onclick = function () { localStorage.setItem(KEY, "no"); hideBanner(); note("consent-no"); };
  });

  window.resetConsent = function () { localStorage.removeItem(KEY); location.reload(); };
})();
