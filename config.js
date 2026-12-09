// Site settings. Nothing here is secret.
// The five business details below must be filled in before going live: check-placeholders.sh
// fails while any of them is empty. Until then every place that prints one hides itself
// (header and footer show the neonlogobord wordmark, not the trade name).
window.SITE = {
  tradeName: "Companion Cube",   // fill in: trade name exactly as registered at the KvK, e.g. "Neonlogobord"
  kvk: "42151879",         // fill in: KvK number, 8 digits
  btw: "NL005536350B77",         // fill in: btw-id, e.g. "NL123456789B01"
  address: "Amsterdam",     // fill in: postal address as at the KvK (GPSR), e.g. "Straat 1, 1234 AB Plaats"
  email: "andreakarimodm+neon@gmail.com",       // fill in: contact address shown and linked on the site, e.g. "info@neonlogobord.nl"
  // Forminit (Free) form endpoint: POST multipart/form-data with fi-* fields; the
  // submission and the logo file are mailed to the account email. Empty = test mode.
  formEndpoint: "https://forminit.com/f/g3n0wkmafgm",
  // Tracking: loaded ONLY after the visitor accepts cookies (consent.js).
  metaPixelId: "",                         // e.g. "123456789012345"
  googleTagId: "",                         // e.g. "AW-123456789" or "G-XXXXXXX"
  googleLeadSendTo: "",                    // e.g. "AW-123456789/AbCdEfGh" (conversion label)
  // Offer (for reference: the prices are written out in index.html, the form's
  // formaat options and voorwaarden.html; change them there too).
  // 60 cm: 219 × 1,21 = 264,99; 80 cm: 299 × 1,21 = 361,79.
  priceEx: 219,
  priceIncl: 264.99,
  price80Ex: 299,
  price80Incl: 361.79,
  deliveryText: "uiterlijk op de datum in je offerte (meestal binnen 2-3 weken)",
};
