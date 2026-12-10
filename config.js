// Site settings. Nothing here is secret.
// The five business details below must be filled in before going live: check-placeholders.sh
// fails while any of them is empty. Until then every place that prints one hides itself
// (header and footer show the neonlogobord wordmark, not the trade name).
window.SITE = {
  tradeName: "Companion Cube",   // fill in: trade name exactly as registered at the KvK, e.g. "Neonlogobord"
  kvk: "42151879",         // fill in: KvK number, 8 digits
  btw: "NL005536350B77",         // fill in: btw-id, e.g. "NL123456789B01"
  address: "Amsterdam",     // fill in: postal address as at the KvK (GPSR), e.g. "Straat 1, 1234 AB Plaats"
  email: "info@neonlogobord.nl",       // fill in: contact address shown and linked on the site, e.g. "info@neonlogobord.nl"
  // Forminit (Free) form endpoint: POST multipart/form-data with fi-* fields; the
  // submission and the logo file are mailed to the account email. Empty = test mode.
  formEndpoint: "https://forminit.com/f/g3n0wkmafgm",
  // Cookieless funnel counter for every visitor (analytics.js): GoatCounter /count endpoint.
  // No cookies, no device storage. Empty = off.
  goatcounterEndpoint: "https://neonlogobord.goatcounter.com/count",
  // Tracking: loaded ONLY after the visitor accepts cookies (consent.js).
  metaPixelId: "1169539102228155",         // dataset "neonlogobord pixel" (portfolio Neonlogobord), 10 Dec 2026
  googleTagId: "",                         // e.g. "AW-123456789" or "G-XXXXXXX"
  googleLeadSendTo: "",                    // e.g. "AW-123456789/AbCdEfGh" (conversion label)
  // Offer (for reference: the prices are written out in index.html, the form's
  // formaat options and voorwaarden.html; change them there too).
  // 60 cm: 219 × 1,21 = 264,99; 80 cm: 299 × 1,21 = 361,79.
  priceEx: 219,
  priceIncl: 264.99,
  price80Ex: 299,
  price80Incl: 361.79,
  deliveryText: "vanaf half februari 2027, uiterlijk op de datum in je offerte",
};
