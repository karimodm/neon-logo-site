// Lead form: client-side only. Posts multipart/form-data (with the logo file) straight
// to the form service in config.js, which mails it to us. Nothing is stored by this site.
(function () {
  var S = window.SITE || {};
  var MAX = 10 * 1024 * 1024;
  var OK_TYPES = /\.(png|jpe?g|svg|pdf)$/i;

  // Footer details from config.js
  document.querySelectorAll("[data-s]").forEach(function (el) { el.textContent = S[el.getAttribute("data-s")] || ""; });

  var form = document.getElementById("lead-form");
  if (!form) return;
  var msg = document.getElementById("form-msg");

  // Campaign source from the URL (?utm_source=meta&utm_campaign=...)
  var q = new URLSearchParams(location.search);
  [["utm_source","utmSource"],["utm_medium","utmMedium"],["utm_campaign","utmCampaign"],["utm_content","utmContent"],["fbclid","fbclid"],["gclid","gclid"]].forEach(function (k) {
    var f = form.elements["fi-tracking-" + k[1]]; if (f && q.get(k[0])) f.value = q.get(k[0]).slice(0, 200);
  });

  function say(text, bad) { msg.textContent = text; msg.className = "msg " + (bad ? "bad" : "good"); }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (form.elements._gotcha.value) return;              // bot
    if (!form.checkValidity()) { if (window.neonEvent) window.neonEvent("form-invalid"); say("Vul de verplichte velden (*) in en vink beide vakjes aan.", true); form.reportValidity(); return; }
    var file = form.elements["fi-file-logo"].files[0];
    if (!file || !OK_TYPES.test(file.name)) { say("Kies een logo als PNG, JPG, SVG of PDF.", true); return; }
    if (file.size > MAX) { say("Je logo is groter dan 10 MB. Stuur een kleinere versie.", true); return; }
    if (!S.formEndpoint) { say("Testmodus: het formulier is nog niet gekoppeld (formEndpoint in config.js is leeg). Er is niets verstuurd.", true); return; }

    var data = new FormData(form);
    // drop empty optional fields (Forminit rejects empty typed blocks less often, keeps mail tidy)
    Array.from(data.keys()).forEach(function (k) { var v = data.get(k); if (typeof v === "string" && v.trim() === "" && k !== "_gotcha") data.delete(k); });
    var btn = form.querySelector("button[type=submit]");
    btn.disabled = true; say("Bezig met versturen…");

    fetch(S.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function () {
        if (window.neonEvent) window.neonEvent("form-submit");
        if (window.trackLead) window.trackLead();
        setTimeout(function () { location.href = "bedankt.html"; }, 400);
      })
      .catch(function () {
        if (window.neonEvent) window.neonEvent("form-fail");
        btn.disabled = false;
        say("Versturen lukte niet. Probeer het opnieuw of mail je logo naar " + (S.email || "ons") + ".", true);
      });
  });
})();
