// Site settings. Fill these in before going live; nothing here is secret.
// All values marked TODO are placeholders: the page works locally without them
// (the form then shows a notice instead of sending).
window.SITE = {
  tradeName: "TODO Handelsnaam",          // trade name as registered at KvK
  kvk: "TODO KvK-nummer",
  btw: "TODO btw-id",
  address: "TODO Straat 1, 1234 AB Plaats", // postal address (GPSR / KvK)
  email: "TODO info@voorbeeld.nl",
  // Forminit (Free) form endpoint: POST multipart/form-data with fi-* fields; the
  // submission and the logo file are mailed to the account email. Empty = test mode.
  formEndpoint: "https://forminit.com/f/g3n0wkmafgm",
  // Tracking: loaded ONLY after the visitor accepts cookies (consent.js).
  metaPixelId: "",                         // e.g. "123456789012345"
  googleTagId: "",                         // e.g. "AW-123456789" or "G-XXXXXXX"
  googleLeadSendTo: "",                    // e.g. "AW-123456789/AbCdEfGh" (conversion label)
  // Offer
  priceEx: 249,
  priceIncl: 301.29,
  deliveryText: "uiterlijk op de datum in je offerte (meestal binnen 3 weken)",
};
