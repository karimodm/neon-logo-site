// Site settings. Nothing here is secret.
// The five business details below must be filled in before going live: check-placeholders.sh
// fails while any of them is empty. Until then every place that prints one hides itself
// (header and footer show the neonlogobord wordmark, not the trade name).
window.SITE = {
  tradeName: "Companion Cube",   // fill in: trade name exactly as registered at the KvK, e.g. "Neonlogobord"
  kvk: "42151879",         // fill in: KvK number, 8 digits
  btw: "NL005536350B77",         // fill in: btw-id, e.g. "NL123456789B01"
  address: "Amsterdam",     // city only: the street address is never published (user's order, 11 Dec 2026)
  email: "info@neonlogobord.nl",       // fill in: contact address shown and linked on the site, e.g. "info@neonlogobord.nl"
  // Forminit (Free) form endpoint: POST multipart/form-data with fi-* fields; the
  // submission and the logo file are mailed to the account email. Empty = test mode.
  formEndpoint: "https://forminit.com/f/g3n0wkmafgm",
  // Cookieless funnel counter for every visitor (analytics.js): GoatCounter /count endpoint.
  // No cookies, no device storage. Empty = off.
  goatcounterEndpoint: "https://neonlogobord.goatcounter.com/count",
  // Tracking: loaded ONLY after the visitor accepts cookies (consent.js).
  metaPixelId: "",                         // Meta off (business restricted 14 Dec 2026; the new portfolio's pixel stays off the site, user 15 Dec)
  googleTagId: "AW-18636565018",          // Google Ads account 193-332-0493 (16 Dec 2026)
  googleLeadSendTo: "AW-18636565018/mPs7CLyq2s0dEJrUzbZF", // primary conversion "Aanvraag verstuurd"
  googleLogoSendTo: "AW-18636565018/K6wGCIKs2s0dEJrUzbZF", // secondary conversion "Logo geüpload" (a file, not a link)
  // Offer (for reference: the prices are written out in index.html, the form's
  // formaat options and voorwaarden.html; change them there too).
  // 60 cm: 249 × 1,21 = 301,29; 80 cm: 299 × 1,21 = 361,79.
  priceEx: 249,
  priceIncl: 301.29,
  price80Ex: 299,
  price80Incl: 361.79,
  deliveryText: "vanaf half februari 2027, uiterlijk op de datum in je offerte",
};
