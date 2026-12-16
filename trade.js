// Per-trade landing variant (Google Ads, January 2027; PREVIEW, not deployed).
// One page, one URL: the ad's final URL carries utm_content=g-<trade>. Only the hero changes
// (eyebrow, headline, intro line, photo), so the visitor sees the trade they searched for.
// Without a known code the page stays exactly as it is.
(function () {
  var V = {
    "g-salon": { eyebrow: "LED-neon logoborden voor salons en barbers · alleen voor bedrijven",
      h1: "Het logo van je salon in neon.<br><em>Gratis ontwerp</em> binnen 1&nbsp;werkdag.",
      lead: "Voor je nagel-, lash-, beauty- of kapsalon en je barbershop. Stuur je logo, en je krijgt een visualisatie van je bord met een vaste prijs. Vrijblijvend.",
      img: "img/ai-nagelsalon.jpg", pos: "50% 35%",
      alt: "AI-visualisatie: neonbord met een oog en 'Nails & Lashes' (voorbeeldlogo) in paars en roze, aan de muur van een nagelsalon." },
    "g-nagel": { eyebrow: "LED-neon logoborden voor nagelsalons · alleen voor bedrijven",
      h1: "Het logo van je nagelsalon in neon.<br><em>Gratis ontwerp</em> binnen 1&nbsp;werkdag.",
      lead: "Voor je nagel-, lash- of beautysalon. Stuur je logo, en je krijgt een visualisatie van je bord met een vaste prijs. Vrijblijvend.",
      img: "img/ai-nagelsalon.jpg", pos: "50% 35%",
      alt: "AI-visualisatie: neonbord met een oog en 'Nails & Lashes' (voorbeeldlogo) in paars en roze, aan de muur van een nagelsalon." },
    "g-kap": { eyebrow: "LED-neon logoborden voor kapsalons en barbiers · alleen voor bedrijven",
      h1: "Het logo van je kapsalon in neon.<br><em>Gratis ontwerp</em> binnen 1&nbsp;werkdag.",
      lead: "Voor je kapsalon of barbershop. Stuur je logo, en je krijgt een visualisatie van je bord met een vaste prijs. Vrijblijvend.",
      img: "img/ai-kapsalon.jpg", pos: "50% 30%", alt: null },
    "g-tattoo": { eyebrow: "LED-neon logoborden voor tattoostudio's · alleen voor bedrijven",
      h1: "Het logo van je tattoostudio in neon.<br><em>Gratis ontwerp</em> binnen 1&nbsp;werkdag.",
      lead: "Voor je tattoo- of piercingstudio. Stuur je logo, en je krijgt een visualisatie van je bord met een vaste prijs. Vrijblijvend.",
      img: "img/ai-tattoo.jpg", pos: "50% 40%",
      alt: "AI-visualisatie: neonbord 'Zwartlijn Tattoo' (verzonnen voorbeeldlogo) op een zwarte muur in een tattoostudio." }
  };
  var q = new URLSearchParams(location.search);
  var code = (q.get("utm_content") || q.get("t") || "").toLowerCase().trim();
  if (code && code.indexOf("g-") !== 0) code = "g-" + code;
  var v = V[code]; if (!v) return;
  document.addEventListener("DOMContentLoaded", function () {
    var hero = document.querySelector(".hero"); if (!hero) return;
    var e = hero.querySelector(".eyebrow"); if (e) e.textContent = v.eyebrow;
    var h = hero.querySelector("h1"); if (h) h.innerHTML = v.h1;
    var l = hero.querySelector(".lead"); if (l) l.textContent = v.lead;
    var i = hero.querySelector(".hero-photo img");
    if (i && v.img) { i.src = v.img; i.style.objectPosition = v.pos; if (v.alt) i.alt = v.alt; }
  });
  window.NEON_TRADE = code;
})();
