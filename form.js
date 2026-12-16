// Lead form: client-side only. Posts multipart/form-data (with the logo file, if any) straight
// to the form service in config.js, which mails it to us. Nothing is stored by this site.
// Phones: every "Gratis ontwerp" link opens the form as a full-screen sheet (one tap).
// Required: a logo (file OR website/Instagram link), business name, e-mail. All else optional.
// Step events (cookieless, per ad code, via analytics.js): cta-click, form-open, logo-added,
// field-complete-*, submit-attempt, submit-ok, submit-error (+ the older names the scoreboard reads).
(function () {
  var S = window.SITE || {};
  var MAX = 10 * 1024 * 1024;
  var OK_TYPES = /\.(png|jpe?g|svg|pdf|heic|heif|webp|gif)$/i;
  var LINK_RE = /^(@[a-z0-9._]{2,30}|(https?:\/\/)?(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?)$/i;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  function ev(name) { try { if (window.neonEvent) window.neonEvent(name); } catch (e) {} }

  // Footer details from config.js
  document.querySelectorAll("[data-s]").forEach(function (el) { el.textContent = S[el.getAttribute("data-s")] || ""; });

  var form = document.getElementById("lead-form");
  if (!form) return;
  var section = document.getElementById("aanvraag");
  var msg = document.getElementById("form-msg");
  var $ = function (id) { return document.getElementById(id); };
  var fileIn = $("logo-file"), linkIn = $("logo-link"), company = $("f-company"), email = $("f-email"), kvk = $("f-kvk");

  // Campaign source from the URL (?utm_source=meta&utm_campaign=...)
  var q = new URLSearchParams(location.search);
  [["utm_source","utmSource"],["utm_medium","utmMedium"],["utm_campaign","utmCampaign"],["utm_content","utmContent"],["fbclid","fbclid"],["gclid","gclid"]].forEach(function (k) {
    var f = form.elements["fi-tracking-" + k[1]]; if (f && q.get(k[0])) f.value = q.get(k[0]).slice(0, 200);
  });

  // ---- open the form in one tap ------------------------------------------------------
  var phone = window.matchMedia ? window.matchMedia("(max-width: 760px)") : { matches: false };
  var open = false, pushed = false;
  function openSheet() {
    if (open) return; open = true;
    section.classList.add("sheet"); document.documentElement.classList.add("sheet-open");
    section.scrollTop = 0;
    try { history.pushState({ sheet: 1 }, "", location.pathname + location.search + "#aanvraag"); pushed = true; } catch (e) {}
  }
  function closeSheet(fromPop) {
    if (!open) return; open = false;
    section.classList.remove("sheet"); document.documentElement.classList.remove("sheet-open");
    if (pushed && !fromPop) { pushed = false; try { history.back(); } catch (e) {} } else pushed = false;
  }
  window.addEventListener("popstate", function () { if (open) closeSheet(true); });
  $("sheet-close").addEventListener("click", function () { closeSheet(false); });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="#aanvraag"]');
    if (!a) return;
    ev("cta-click"); var where = a.getAttribute("data-cta"); if (where) ev("cta-" + where);
    if (a.hasAttribute("data-formaat") && a.getAttribute("data-formaat") !== "60") $("more").open = true;
    ev("form-open");
    if (phone.matches) { e.preventDefault(); openSheet(); }
  });

  // ---- inline errors -----------------------------------------------------------------
  function setErr(id, text, inputs) {
    var p = $(id); p.textContent = text || ""; p.hidden = !text;
    (inputs || []).forEach(function (i) { if (text) i.setAttribute("aria-invalid", "true"); else i.removeAttribute("aria-invalid"); });
  }
  function say(text, bad) { msg.textContent = text; msg.className = "msg " + (bad ? "bad" : "good"); }

  // ---- logo: file from the photo library, or a link -------------------------------------
  function fmtSize(n) { return n > 1048576 ? (n / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
  function fileProblem(f) {
    if (!OK_TYPES.test(f.name) && !/^image\//.test(f.type) && f.type !== "application/pdf") return "Kies een afbeelding (PNG, JPG, SVG) of een PDF.";
    if (f.size > MAX) return "Dit bestand is groter dan 10 MB. Kies een kleinere versie of geef je website of Instagram.";
    return "";
  }
  var thumbUrl = null;
  fileIn.addEventListener("change", function () {
    var f = fileIn.files && fileIn.files[0];
    if (thumbUrl) { URL.revokeObjectURL(thumbUrl); thumbUrl = null; }
    if (!f) { $("file-chosen").hidden = true; $("file-btn").hidden = false; return; }
    var bad = fileProblem(f);
    $("file-name").textContent = f.name; $("file-size").textContent = fmtSize(f.size);
    var th = $("file-thumb");
    if (/^image\/(png|jpe?g|gif|webp|svg\+xml)$/.test(f.type)) { thumbUrl = URL.createObjectURL(f); th.src = thumbUrl; th.hidden = false; } else th.hidden = true;
    $("file-chosen").hidden = false; $("file-btn").hidden = true;
    setErr("err-logo", bad, [fileIn]);
    if (!bad) { ev("logo-added"); ev("logo-added-file"); ev("logo-chosen"); }
  });
  $("file-change").addEventListener("click", function () { fileIn.value = ""; fileIn.dispatchEvent(new Event("change")); fileIn.click(); });

  // ---- field complete (once each) ---------------------------------------------------------
  function done(el, name, ok) { el.addEventListener("change", function () { if (ok()) ev("field-complete-" + name); }); }
  done(linkIn, "link", function () { var ok = LINK_RE.test(linkIn.value.trim()); if (ok) { ev("logo-added"); ev("logo-added-link"); setErr("err-logo", "", [linkIn]); } return ok; });
  done(company, "company", function () { return company.value.trim().length >= 2; });
  done(email, "email", function () { return EMAIL_RE.test(email.value.trim()); });
  [["f-name","name"],["f-phone","phone"],["f-colour","colour"],["f-kvk","kvk"],["f-msg","message"],["formaat","size"]].forEach(function (x) {
    var el = $(x[0]); done(el, x[1], function () { return el.value.trim() !== ""; });
  });
  company.addEventListener("input", function () { if (company.value.trim().length >= 2) setErr("err-company", "", [company]); });
  email.addEventListener("input", function () { if (EMAIL_RE.test(email.value.trim())) setErr("err-email", "", [email]); });
  linkIn.addEventListener("input", function () { if (LINK_RE.test(linkIn.value.trim())) setErr("err-logo", "", [linkIn, fileIn]); });

  function check() {
    var first = null, f = fileIn.files && fileIn.files[0], link = linkIn.value.trim();
    var logoErr = "";
    if (f) logoErr = fileProblem(f);
    else if (!link) logoErr = "Kies je logo, of geef je website of Instagram.";
    else if (!LINK_RE.test(link)) logoErr = "Dit lijkt geen website of Instagram-naam. Bijvoorbeeld: jouwzaak.nl of @jouwzaak";
    setErr("err-logo", logoErr, [fileIn, linkIn]); if (logoErr) first = first || (f ? $("file-change") : (link ? linkIn : $("file-btn")));
    var cErr = company.value.trim().length >= 2 ? "" : "Vul de naam van je bedrijf in.";
    setErr("err-company", cErr, [company]); if (cErr) first = first || company;
    var e = email.value.trim(), eErr = !e ? "Vul je e-mailadres in." : (EMAIL_RE.test(e) ? "" : "Dit e-mailadres klopt niet. Controleer het even.");
    setErr("err-email", eErr, [email]); if (eErr) first = first || email;
    var k = kvk.value.replace(/[\s.]/g, ""), kErr = k && !/^\d{8}$/.test(k) ? "Een KvK-nummer heeft 8 cijfers (of laat het leeg)." : "";
    setErr("err-kvk", kErr, [kvk]); if (kErr) { $("more").open = true; first = first || kvk; }
    return first;
  }

  // ---- send with upload progress --------------------------------------------------------
  var btn = $("submit-btn"), prog = $("progress"), bar = $("progress-bar"), ptext = $("progress-text");
  function progress(pct, text) { prog.hidden = false; bar.style.width = pct + "%"; ptext.textContent = text; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.elements._gotcha.value) return;              // bot
    ev("submit-attempt");
    say("", false);
    var bad = check();
    if (bad) { ev("submit-invalid"); ev("form-invalid"); if (bad.focus) bad.focus(); if (bad.scrollIntoView) bad.scrollIntoView({ block: "center" }); return; }
    if (!S.formEndpoint) { say("Testmodus: het formulier is nog niet gekoppeld. Er is niets verstuurd.", true); return; }

    var data = new FormData(form);
    // drop empty optional fields (also an empty file input) and the honeypot
    Array.from(data.keys()).forEach(function (k) {
      var v = data.get(k);
      if (k === "_gotcha" || (typeof v === "string" && v.trim() === "") || (v && typeof v === "object" && !v.size)) data.delete(k);
    });
    var f = fileIn.files && fileIn.files[0];
    btn.disabled = true; btn.textContent = "Bezig met versturen…";
    progress(f ? 2 : 30, f ? "Je logo wordt geüpload… 0%" : "Bezig met versturen…");

    var x = new XMLHttpRequest();
    x.open("POST", S.formEndpoint); x.setRequestHeader("Accept", "application/json"); x.timeout = 90000;
    if (f && x.upload) x.upload.onprogress = function (p) { if (p.lengthComputable) { var pct = Math.min(99, Math.round(100 * p.loaded / p.total)); progress(pct, "Je logo wordt geüpload… " + pct + "%"); } };
    x.onload = function () { if (x.status >= 200 && x.status < 300) ok(); else fail("HTTP " + x.status); };
    x.onerror = function () { fail("network"); };
    x.ontimeout = function () { fail("timeout"); };
    x.send(data);

    function ok() {
      progress(100, "Verstuurd.");
      ev("submit-ok"); ev("form-submit");
      if (window.trackLead) window.trackLead(!!f);
      $("done-email").textContent = " (naar " + email.value.trim() + ")";
      form.hidden = true; var d = $("form-done"); d.hidden = false;
      if (section.classList.contains("sheet")) section.scrollTop = 0; else d.scrollIntoView({ block: "start" });
      d.focus();
    }
    function fail() {
      ev("submit-error"); ev("form-fail");
      prog.hidden = true; btn.disabled = false; btn.textContent = "Probeer opnieuw te versturen";
      say("Versturen lukte niet (controleer je verbinding). Probeer het opnieuw, of mail je logo naar " + (S.email || "info@neonlogobord.nl") + ".", true);
    }
  });
  $("done-close").addEventListener("click", function () { if (open) closeSheet(false); else window.scrollTo(0, 0); });
})();
