/* ============================================================
   AFFILIATE LINKS — EDIT HERE (single place)
   When the Walmart / ClickBank / Digistore24 accounts are ready,
   paste each product's affiliate URL between the quotes below.
   Buttons marked with data-affiliate="key" pick the link up
   automatically. Leave "#" while there is no affiliate link yet.
   ============================================================ */
window.AFFILIATE_LINKS = {
  "hyperx-cloud-stinger-2": "#",
  "razer-blackshark-v2-x": "#",
  "logitech-g435": "#",
  "logitech-g432": "#",
  "turtle-beach-recon-70": "#",
  "soundcore-p20i": "#",
  "jlab-go-air-pop": "#",
  "tozo-t6": "#",
  "skullcandy-dime-3": "#",
  "iniu-power-bank-10k": "#",
  "anker-nano-charger": "#",
  "govee-led-strip": "#",
  "lamicall-phone-stand": "#",
  "braided-usbc-cable-3pack": "#",
  "logitech-g305": "#",
  "razer-deathadder-essential": "#",
  "logitech-g203": "#",
  "steelseries-rival-3": "#",
  "razer-cobra": "#",
  "jbl-go-4": "#",
  "soundcore-select-4-go": "#",
  "tribit-xsound-go": "#",
  "anker-soundcore-2": "#",
  "tribit-stormbox-micro-2": "#",
  "keychron-c3-pro": "#",
  "redragon-k552": "#",
  "royal-kludge-rk61": "#",
  "royal-kludge-rk68": "#",
  "redragon-k617-fizz": "#",
  "advanced-mitochondrial-formula": "https://www.advancedbionutritionals.com/DS24/Advanced-Mitochondrial/Too-Tired-To-Enjoy-It/HD.htm#aff=carlosmagnum123",
  "kitesurfing-course": "https://pay.hotmart.com/H109352252N?checkoutMode=10"  /* checkout Hotmart EN do guia de kitesurf (2027-01-02) */
};
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-affiliate]').forEach(function (a) {
    var url = window.AFFILIATE_LINKS[a.getAttribute('data-affiliate')];
    if (url && url !== '#') { a.href = url; }
    else { a.addEventListener('click', function (e) { e.preventDefault(); alert('Affiliate link coming soon — check back shortly.'); }); }
  });
});
