/* Single source of truth for the public WhatsApp CTA.
   Change WA_NUMBER here, then run `python3 sync-wa.py` (or reload
   if JavaScript is enabled — the page also reads this file at runtime). */
window.KUJANG = {
  WA_NUMBER: "6282115992185",
  WA_TEXT: "Halo, saya tertarik dengan Kujang",
};

window.KUJANG.waUrl = function () {
  return (
    "https://wa.me/" +
    this.WA_NUMBER +
    "?text=" +
    encodeURIComponent(this.WA_TEXT)
  );
};
