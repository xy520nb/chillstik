/* ============================================================
   CHILLSTIK product data
   5 in-stock flavours + full Japan range (restocking)
   ============================================================ */

window.CHILLSTIK = {
  brand: "CHILLSTIK",
  email: "chillstik@gmail.com",
  whatsapp: "https://wa.me/819012345678",          // ← replace with the real number
  facebook: "https://www.facebook.com/chillstik",  // ← replace with the real page
  currencyRef: "JPY 650 / pack",

  products: [
    {
      id: "regular", en: "Regular", sub: "Original blend", color: "#2C4A8C", hue: 222,
      status: "in", ref: "¥650", unit: "20 sticks / pack · 10 packs / carton",
      taste: "Traditional baked tobacco, full-bodied with a firm throat hit and a cocoa-nut finish. The most consistent repeat-purchase line.",
      images: [
        { src: "poster-regular.jpg", cap: "Campaign 01" },
        { src: "front-regular.jpg", cap: "Pack front" },
        { src: "back-regular.jpg", cap: "Pack back" },
        { src: "carton-regular.jpg", cap: "Carton set" },
        { src: "stick-regular.jpg", cap: "Stick in device" }
      ]
    },
    {
      id: "mint", en: "Mint", sub: "Cool peppermint", color: "#5FC6B4", hue: 172,
      status: "in", ref: "¥650", unit: "20 sticks / pack · 10 packs / carton",
      taste: "Clean peppermint with restrained sweetness and a mid-to-high cooling level; the palate finishes dry. A staple for summer and after-meal use.",
      images: [
        { src: "poster-mint.jpg", cap: "Campaign 02" },
        { src: "front-mint.jpg", cap: "Pack front" },
        { src: "back-mint.jpg", cap: "Pack back" },
        { src: "carton-mint.jpg", cap: "Carton set" },
        { src: "stick-mint.jpg", cap: "Stick in device" }
      ]
    },
    {
      id: "yellow", en: "Yellow Menthol", sub: "Lemon menthol", color: "#9FC13A", hue: 82,
      status: "in", ref: "¥650", unit: "20 sticks / pack · 10 packs / carton",
      taste: "Lemon-citrus menthol: bright fruit on the opening, cooling through the middle, sweeter than Mint. Built for buyers who want a light, fresh profile.",
      images: [
        { src: "poster-yellow.jpg", cap: "Campaign 03" },
        { src: "front-yellow.jpg", cap: "Pack front" },
        { src: "back-yellow.jpg", cap: "Pack back" },
        { src: "carton-yellow.jpg", cap: "Carton set" },
        { src: "stick-yellow.jpg", cap: "Stick in device" }
      ]
    },
    {
      id: "tropical", en: "Tropical Menthol", sub: "Mango & passion fruit", color: "#E08A3C", hue: 28,
      status: "in", ref: "¥650", unit: "20 sticks / pack · 10 packs / carton",
      taste: "Mango and passion fruit over a menthol base. The most distinctive flavour in the line, with high aroma intensity and a clean finish.",
      images: [
        { src: "poster-tropical.jpg", cap: "Campaign 04" },
        { src: "front-tropical.jpg", cap: "Pack front" },
        { src: "back-tropical.jpg", cap: "Pack back" },
        { src: "carton-tropical.jpg", cap: "Carton set" },
        { src: "stick-tropical.jpg", cap: "Stick in device" }
      ]
    },
    {
      id: "purple", en: "Purple Menthol", sub: "Grape & berry", color: "#7A5AA8", hue: 268,
      status: "in", ref: "¥650", unit: "20 sticks / pack · 10 packs / carton",
      taste: "Grape and berry with a soft cooling finish and medium sweetness. Well received by female and first-time adult buyers.",
      images: [
        { src: "poster-purple.jpg", cap: "Campaign 05" },
        { src: "front-purple.jpg", cap: "Pack front" },
        { src: "back-purple.jpg", cap: "Pack back" },
        { src: "carton-purple.jpg", cap: "Carton set" },
        { src: "stick-purple.jpg", cap: "Stick in device" }
      ]
    },

    /* Japan full range · restocking */
    { id: "bronze", en: "Bronze", sub: "Roasted blend", color: "#8A6A4F", status: "out" },
    { id: "blue", en: "Blue", sub: "Blueberry", color: "#3C62A8", status: "out" },
    { id: "green", en: "Green", sub: "Lime", color: "#5E9A57", status: "out" },
    { id: "sienna", en: "Sienna", sub: "Sienna leaf", color: "#A05C3B", status: "out" },
    { id: "amber", en: "Amber", sub: "Amber blend", color: "#B98A3E", status: "out" },
    { id: "silver", en: "Silver", sub: "Silver leaf", color: "#9C9A92", status: "out" },
    { id: "mauve", en: "Mauve", sub: "Mauve berry", color: "#9B7C93", status: "out" },
    { id: "ruby", en: "Ruby", sub: "Red berry", color: "#9B3A46", status: "out" },
    { id: "black-purple", en: "Black Purple", sub: "Deep grape", color: "#3E2C4A", status: "out" },
    { id: "black-green", en: "Black Green", sub: "Deep mint", color: "#2F4238", status: "out" },
    { id: "black-blue", en: "Black Blue", sub: "Deep berry", color: "#24344C", status: "out" },
    { id: "black-menthol", en: "Black Menthol", sub: "Extra cooling", color: "#20262A", status: "out" },
    { id: "bright-wave", en: "Bright Wave", sub: "Fresh wave", color: "#4E8FA6", status: "out" },
    { id: "oasis-pearl", en: "Oasis Pearl", sub: "Green oasis", color: "#6E9E86", status: "out" },
    { id: "menthol", en: "Menthol", sub: "Classic menthol", color: "#75B4A6", status: "out" }
  ],

  devices: [
    {
      id: "prime", en: "IQOS ILUMA i PRIME", cn: "All-in-one flagship",
      img: "device-prime.jpg",
      desc: "One-piece body with touch display and a full-day battery, paired with the full TEREA range.",
      specs: [["Form", "All-in-one"], ["Compatible", "TEREA full range"], ["Heating", "SMARTCORE induction"], ["Colours", "Purple / Black / Silver"]]
    },
    {
      id: "iluma-i", en: "IQOS ILUMA i", cn: "Slim, button-free",
      img: "device-iluma-i-clean.jpg",
      desc: "Button-free slim holder that starts on insertion, used with a charging case.",
      specs: [["Form", "Split-type"], ["Compatible", "TEREA full range"], ["Heating", "SMARTCORE induction"], ["Colour", "Graphite"]]
    },
    {
      id: "iluma", en: "IQOS ILUMA", cn: "Standard kit",
      img: "device-iluma.jpg",
      desc: "Holder plus matte carry case, durable and reliable, ideal for a first order.",
      specs: [["Form", "Kit"], ["Compatible", "TEREA full range"], ["Heating", "SMARTCORE induction"], ["Colours", "Graphite / Blue"]]
    }
  ]
};

/* ---------- SKU renderer ---------- */
window.renderSKU = function (p) {
  if (p.status === "in") {
    return `<a class="sku" href="product.html?sku=${p.id}">
      <div class="ph"><img src="carton-${p.id}.jpg" alt="${p.en}" loading="lazy"><span class="soon" style="background:rgba(169,132,86,.92)">IN STOCK</span></div>
      <div class="info"><b>${p.en}</b><small>${p.sub} · 20 sticks</small>
      <div class="st">Wholesale on request · MOQ 1</div></div>
    </a>`;
  }
  return `<div class="sku out">
    <div class="ph"><div class="swatch"><i style="background:linear-gradient(150deg,${p.color},${p.color}cc 55%,#ffffff22)"></i></div>
    <span class="soon" style="background:#241F1B">RESTOCKING</span></div>
    <div class="info"><b>${p.en}</b><small>${p.sub}</small>
    <div class="st" style="color:#8B8272">Tight stock · pre-order</div></div>
  </div>`;
};
