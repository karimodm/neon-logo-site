// Funnel analytics for every visitor, WITHOUT cookies or any storage on the device.
// - Cookieless counter: GoatCounter (EU, Ireland). We don't load its count.js (that reads
//   localStorage); we send plain requests to its /count endpoint ourselves. Nothing is
//   stored on or read from the visitor's device: no cookies, no localStorage/sessionStorage,
//   no fingerprinting. GoatCounter groups hits into a visit from IP + browser string in
//   memory only (8 h) and stores no IP.
// - Meta Pixel events: ONLY when the visitor accepted cookies (consent.js decides; the
//   standing rule for this campaign: no tracking without consent).
// Event names carry the ad code from utm_content (d1-x, d2-b, ...), so the funnel can be
// read per ad and per cell (D1/D2). The scoreboard reads them from the GoatCounter export.
(function () {
  var S = window.SITE || {};
  var EP = S.goatcounterEndpoint || "";
  var q = new URLSearchParams(location.search);
  var uc = (q.get("utm_content") || "").toLowerCase().trim();
  var m = uc.match(/^([dj][0-9])(?:-([a-z]))?(?![a-z0-9])/);
  var lf = uc.match(/^lf-[a-z]{2,12}$/);   // 13 Dec: Instant Form ads, thank-you button (lf-nagel, lf-kap)
  var g = uc.match(/^g-[a-z]{2,12}$/);     // Jan 2027: Google Ads ad groups (g-logo, g-salon, g-tattoo, g-reclame)
  var b = uc.match(/^brief-\d{2}$/);       // Jan 2027: letters to salons, one code per letter (QR)
  var AD = m ? m[0] : (lf ? lf[0] : (g ? g[0] : (b ? b[0] : (uc ? "other" : "none"))));
  var CELL = m ? m[1].toUpperCase() : (lf ? "LF" : (g ? "G" : (b ? "B" : "")));
  window.NEON_AD = AD; window.NEON_CELL = CELL;

  // GoatCounter rate-limits bursts (HTTP 429), so hits go out one at a time, ~0.35 s apart;
  // whatever is still queued is sent when the page is hidden or closed.
  var queue = [], timer = null, GAP = 350;
  function fire(url) {
    try { if (navigator.sendBeacon && navigator.sendBeacon(url)) return; } catch (e) {}
    var img = new Image(); img.src = url;
  }
  function drain() {
    if (!queue.length) { timer = null; return; }
    fire(queue.shift()); timer = setTimeout(drain, GAP);
  }
  function flush() { while (queue.length) fire(queue.shift()); }
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(); });
  function send(params) {
    if (!EP) return;
    params.rnd = Math.random().toString(36).slice(2);
    queue.push(EP + "?" + new URLSearchParams(params).toString());
    if (!timer) drain();
  }

  var done = {};
  // name e.g. "form-start" -> GoatCounter event "form-start:d1-x"; once per page load unless repeat
  window.neonEvent = function (name, repeat) {
    if (!repeat && done[name]) return; done[name] = 1;
    send({ p: name + ":" + AD, t: name, e: "true" });
    // Meta Pixel (consent-gated inside window.neonPixel)
    if (window.neonPixel) window.neonPixel(name, { content_category: CELL || "none", content_name: AD });
  };

  // Page view (real path; the query string lets GoatCounter show the campaign)
  send({ p: location.pathname, t: document.title, r: document.referrer || "", q: location.search || "" });

  document.addEventListener("DOMContentLoaded", function () {
    if (!document.getElementById("lead-form")) { if (/bedankt/.test(location.pathname)) window.neonEvent("thanks-page"); return; }
    window.neonEvent("lp");
    // engaged: page visible for 10 s
    var shown = 0, t0 = Date.now();
    var iv = setInterval(function () {
      if (document.visibilityState === "visible") shown += Date.now() - t0; t0 = Date.now();
      if (shown >= 10000) { window.neonEvent("engaged10s"); clearInterval(iv); }
    }, 1000);
    // scroll depth
    function depth() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? (window.scrollY / h) * 100 : 100;
      [25, 50, 75, 100].forEach(function (d) { if (pct >= d - 1) window.neonEvent("scroll" + d); });
    }
    window.addEventListener("scroll", depth, { passive: true });
    // sections seen (half of it on screen)
    var seen = { formaten: "prices-seen", voorbeelden: "examples-seen", werkwijze: "howto-seen", vragen: "faq-seen", aanvraag: "form-seen" };
    if ("IntersectionObserver" in window) {
      // "seen" = the section fills at least 40% of the screen, or 35% of the section is visible
      // (tall sections on a phone never reach a fixed share of themselves)
      var th = []; for (var i = 0; i <= 20; i++) th.push(i / 20);
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && (e.intersectionRatio >= 0.35 || e.intersectionRect.height >= 0.4 * window.innerHeight)) {
            window.neonEvent(seen[e.target.id]); io.unobserve(e.target);
          }
        });
      }, { threshold: th });
      Object.keys(seen).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
    }
    // CTA clicks (links to the form, size buttons)
    document.addEventListener("click", function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href="#aanvraag"], [data-formaat]');
      if (!a) return;
      var where = a.getAttribute("data-formaat") ? "cta-size-" + a.getAttribute("data-formaat") : "cta";
      window.neonEvent(where);
      if (where !== "cta") window.neonEvent("cta");
    });
    // FAQ opened
    document.querySelectorAll("details").forEach(function (d, i) {
      d.addEventListener("toggle", function () { if (d.open) window.neonEvent("faq-open"); });
    });
    // form start = first focus on any field
    var form = document.getElementById("lead-form");
    form.addEventListener("focusin", function () { window.neonEvent("form-start"); });
    form.addEventListener("change", function (ev) {
      if (ev.target && ev.target.name === "fi-file-logo" && ev.target.files && ev.target.files.length) window.neonEvent("logo-chosen");
    });
  });
})();
