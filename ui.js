// Small page helpers. No network requests, no cookies, no storage. Used on every page.
(function () {
  var S = window.SITE || {};

  // A config value counts only when it is filled in: not empty and not a placeholder that starts with "todo" (any case).
  function real(key) {
    var v = S[key] == null ? "" : String(S[key]).trim();
    return v !== "" && !/^todo\b/i.test(v) ? v : "";
  }

  // Config values ([data-s]). The line around a value ([data-line], else the element itself)
  // starts hidden in the HTML and is shown only when the value is real, so a visitor never
  // sees an empty or placeholder value, also without JavaScript.
  document.querySelectorAll("[data-s]").forEach(function (el) {
    var v = real(el.getAttribute("data-s"));
    el.textContent = v;
    var line = el.closest("[data-line]") || el;
    // a line with several values shows only if all of them are real
    if (!v) { line.hidden = true; line.setAttribute("data-empty", ""); }
    else if (!line.hasAttribute("data-empty")) line.hidden = false;
  });
  // A group (fact card, footer column) shows when at least one of its lines shows.
  document.querySelectorAll("[data-group]").forEach(function (g) {
    var shown = Array.prototype.some.call(g.querySelectorAll("[data-line]"), function (l) { return !l.hidden; });
    g.hidden = !shown;
  });

  // E-mail links: mailto from config.js
  var email = real("email");
  document.querySelectorAll("a[data-mail]").forEach(function (a) {
    if (email && email.indexOf("@") > 0) a.href = "mailto:" + email;
    else a.removeAttribute("href");
  });

  // Size cards preselect the form's formaat option
  var select = document.getElementById("formaat");
  var map = { "60": 0, "80": 1, "anders": 2 };
  document.querySelectorAll("[data-formaat]").forEach(function (a) {
    a.addEventListener("click", function () {
      var i = map[a.getAttribute("data-formaat")];
      if (select && i !== undefined) select.selectedIndex = i;
    });
  });

  // Mobile sticky button: shown once the hero button has scrolled out of view, hidden while
  // the form is on screen. It sits above the cookie bar while the bar is open (--bar-h).
  var form = document.getElementById("aanvraag");
  var heroBtn = document.querySelector(".btn-hero");
  var sticky = document.querySelector(".sticky-cta");
  function stickyA11y() {
    if (!sticky) return;
    var on = document.body.classList.contains("cta-past") && !document.body.classList.contains("form-in-view");
    sticky.setAttribute("aria-hidden", on ? "false" : "true"); sticky.tabIndex = on ? 0 : -1;
  }
  if ("IntersectionObserver" in window) {
    if (form) new IntersectionObserver(function (entries) {
      document.body.classList.toggle("form-in-view", entries[0].isIntersecting); stickyA11y();
    }, { threshold: 0.05 }).observe(form);
    if (heroBtn) new IntersectionObserver(function (entries) {
      var e = entries[0];
      document.body.classList.toggle("cta-past", !e.isIntersecting && e.boundingClientRect.top < 0); stickyA11y();
    }).observe(heroBtn);
  }
  var bar = document.getElementById("cookie-banner");
  function syncBar() {
    var h = bar && !bar.hidden ? bar.offsetHeight : 0;
    document.documentElement.style.setProperty("--bar-h", h + "px");
  }
  if (bar) {
    syncBar();
    if ("MutationObserver" in window) new MutationObserver(syncBar).observe(bar, { attributes: true, attributeFilter: ["hidden"] });
    window.addEventListener("resize", syncBar);
  }
})();
