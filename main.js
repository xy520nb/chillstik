/* ============================================================
   CHILLSTIK · interactions and rendering
   Content comes from window.CHILLSTIK (loaded by data.js)
   ============================================================ */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var S = window.CHILLSTIK || null;

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function img(p, fallback) {
    if (!p) return fallback || "";
    if (/^(https?:)?\/\//.test(p) || p.charAt(0) === "/") return p;
    return "/media/" + p.replace(/^\/?media\//, "");
  }
  function wa(text) {
    var base = (S && S.whatsapp) || "";
    if (!base) return "#";
    return base + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  /* ---------- age gate (instant, never waits for content) ---------- */
  var KEY = "chillstik_age_ok_v2";
  var gate = $("#gate");
  if (gate) {
    var ok = false;
    try {
      var t = parseInt(localStorage.getItem(KEY), 10);
      ok = t && (Date.now() - t) / 86400000 < 30;
    } catch (e) {}
    if (ok) gate.classList.add("hidden");
    else document.documentElement.style.overflow = "hidden";
    var yes = $("#gate-yes"), no = $("#gate-no");
    if (yes) yes.addEventListener("click", function () {
      try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
      gate.classList.add("hidden");
      document.documentElement.style.overflow = "";
    });
    if (no) no.addEventListener("click", function () { location.href = "exit.html"; });
  }

  /* ---------- mobile nav ---------- */
  var burger = $(".burger"), nav = $(".nav");
  if (burger && nav) burger.addEventListener("click", function () { nav.classList.toggle("open"); });

  /* ---------- back to top ---------- */
  var top = $(".totop");
  if (top) {
    addEventListener("scroll", function () { top.classList.toggle("on", scrollY > 600); }, { passive: true });
    top.addEventListener("click", function () { scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- tabs ---------- */
  $$("[data-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $$("[data-tab]").forEach(function (b) { b.classList.remove("on"); });
      $$(".panel").forEach(function (p) { p.classList.remove("on"); });
      btn.classList.add("on");
      var panel = $("#panel-" + btn.dataset.tab);
      if (panel) panel.classList.add("on");
    });
  });

  /* ---------- reveal on scroll ---------- */
  var io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
  }
  function observeReveal() {
    if (!io) { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); return; }
    $$(".reveal").forEach(function (el) { if (!el.classList.contains("in")) io.observe(el); });
  }
  observeReveal();

  /* ---------- settings → page chrome ---------- */
  function applySettings() {
    if (!S) return;

    var bar = $("#announce");
    if (bar && S.announce && S.announce.length) {
      bar.innerHTML = S.announce.map(function (t, i) {
        var cls = i >= 2 ? ' class="hide-sm"' : "";
        return (i === 0 ? "<b" + cls + ">" + esc(t) + "</b>" : "<span" + cls + ">" + esc(t) + "</span>")
          + (i < S.announce.length - 1 ? "<i" + cls + ">·</i>" : "");
      }).join("");
    }

    var stats = $("#hero-stats");
    if (stats && S.stats && S.stats.length) {
      stats.innerHTML = S.stats.map(function (s) {
        return "<div><b>" + esc(s.value) + "</b><small>" + esc(s.label) + "</small></div>";
      }).join("");
    }

    $$("[data-site-email]").forEach(function (a) {
      a.href = "mailto:" + S.email;
      if (a.dataset.siteEmail === "text") a.textContent = S.email;
    });
    $$("[data-site-phone]").forEach(function (a) { a.textContent = S.phone || ""; });
    $$("[data-site-moq]").forEach(function (el) { el.textContent = S.moq || ""; });
    $$("[data-site-lead]").forEach(function (el) { el.textContent = S.lead || ""; });

    /* every WhatsApp button: use the number from settings */
    $$("[data-wa]").forEach(function (a) { a.href = wa(a.dataset.wa || ""); });

    /* floating contact bubble */
    if (!document.querySelector(".float-contact")) {
      var box = document.createElement("div");
      box.className = "float-contact";
      box.innerHTML =
        '<a href="' + esc(wa("Hi, I would like the TEREA wholesale price list.")) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12-3zM12 4.7a7.3 7.3 0 0 1 0 14.6 7.2 7.2 0 0 1-3.7-1l-.3-.2-2.6.7.7-2.5-.2-.3A7.3 7.3 0 0 1 12 4.7zm-2.6 3.5c-.2 0-.5.1-.7.3-.2.3-.8 1-.8 2s.7 2 .9 2.2c.1.2 1.5 2.4 3.7 3.2 1.8.7 2.2.6 2.6.5.4 0 1.2-.5 1.4-1 .2-.5.2-.9.1-1l-.5-.3-1.3-.6c-.2 0-.4-.1-.5.1l-.5.6c-.1.2-.3.2-.5.1-.2-.1-1-.4-1.8-1.1-.6-.5-1-1.2-1.1-1.4-.1-.2 0-.3.1-.5l.4-.5c.1-.2.1-.3 0-.5l-.6-1.4c-.1-.4-.3-.4-.4-.4z"/></svg></a>' +
        '<a href="mailto:' + esc(S.email) + '" aria-label="Email">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="14"/><path d="M3 7l9 6 9-6"/></svg></a>';
      document.body.appendChild(box);
    }
  }

  /* ---------- cards ---------- */
  function cardImage(p) {
    return img(p.cardImage || (p.images && p.images[0] && p.images[0].src) || "", "");
  }

  function homeCard(p) {
    return '<a class="card reveal" href="product.html?sku=' + encodeURIComponent(p.id) + '">' +
      '<div class="card-media"><img src="' + esc(cardImage(p)) + '" alt="TEREA ' + esc(p.en) + '">' +
      '<span class="badge">IN STOCK</span></div>' +
      '<div class="card-body"><h3>' + esc(p.en) + '</h3><div class="cn">' + esc(p.sub) + '</div>' +
      '<div class="card-price"><div class="ref">' + esc(p.ref) + '<i>' + esc((S && S.refNote) || "JPY / PACK · REF.") + '</i></div>' +
      '<div class="wholesale-lbl">Wholesale<br>quote</div></div></div></a>';
  }

  function skuCard(p) {
    if (p.status === "in") {
      return '<a class="sku" href="product.html?sku=' + encodeURIComponent(p.id) + '">' +
        '<div class="ph"><img src="' + esc(cardImage(p)) + '" alt="' + esc(p.en) + '" loading="lazy">' +
        '<span class="soon" style="background:rgba(169,132,86,.92)">IN STOCK</span></div>' +
        '<div class="info"><b>' + esc(p.en) + '</b><small>' + esc(p.sub) + ' · 20 sticks</small>' +
        '<div class="st">Wholesale on request · MOQ 1</div></div></a>';
    }
    return '<div class="sku out"><div class="ph"><div class="swatch">' +
      '<i style="background:linear-gradient(150deg,' + esc(p.color) + ',' + esc(p.color) + 'cc 55%,#ffffff22)"></i></div>' +
      '<span class="soon" style="background:#241F1B">RESTOCKING</span></div>' +
      '<div class="info"><b>' + esc(p.en) + '</b><small>' + esc(p.sub) + '</small>' +
      '<div class="st" style="color:#8B8272">Tight stock · pre-order</div></div></div>';
  }

  function deviceCard(d, full) {
    var specs = full ? (d.specs || []) : (d.specs || []).slice(0, 2);
    return '<article class="device reveal">' +
      '<div class="device-media"><img src="' + esc(img(d.img)) + '" alt="' + esc(d.name) + '"></div>' +
      '<div class="device-body"><div class="eyebrow">' + esc(d.eyebrow || d.name) + '</div>' +
      '<h3 class="display">' + esc(d.tagline) + '</h3><p>' + esc(d.desc) + '</p>' +
      '<div class="device-spec">' + specs.map(function (s) {
        return "<div>" + esc(s.k) + "<b>" + esc(s.v) + "</b></div>";
      }).join("") + '</div></div></article>';
  }

  /* ---------- page renderers ---------- */
  function renderHome() {
    var grid = $("#home-sku-grid");
    if (grid) {
      var inStock = (S.products || []).filter(function (p) { return p.status === "in"; });
      grid.innerHTML = inStock.map(homeCard).join("");
      var count = $("#stock-count");
      if (count) count.textContent = String(inStock.length);
    }
    var devices = $("#home-device-grid");
    if (devices) {
      devices.innerHTML = (S.devices || []).map(function (d) { return deviceCard(d, false); }).join("");
    }
  }

  function renderCollection() {
    var grid = $("#sku-grid"), out = $("#sku-grid-out");
    if (!grid) return;
    var list = S.products || [];
    var inCount = list.filter(function (p) { return p.status === "in"; }).length;
    grid.innerHTML = list.filter(function (p) { return p.status === "in"; }).map(skuCard).join("");
    if (out) out.innerHTML = list.filter(function (p) { return p.status !== "in"; }).map(skuCard).join("");
    var tabIn = $('[data-tab="in"]'), tabOut = $('[data-tab="out"]');
    if (tabIn) tabIn.textContent = "In stock · " + inCount;
    if (tabOut) tabOut.textContent = "Pre-order · " + (list.length - inCount);
  }

  function renderDevicesPage() {
    var grid = $("#device-grid");
    if (grid) grid.innerHTML = (S.devices || []).map(function (d) { return deviceCard(d, true); }).join("");
  }

  function renderProduct() {
    var mount = $("#product-mount");
    if (!mount) return;
    var id = new URLSearchParams(location.search).get("sku") || "regular";
    var list = S.products || [];
    var p = list.filter(function (x) { return x.id === id; })[0] || list[0];
    if (!p) return;
    document.title = p.en + " · TEREA — CHILLSTIK";
    var crumb = $("#crumb-name");
    if (crumb) crumb.textContent = "TEREA " + p.en;

    var images = p.images || [];
    var main = images[0] || { src: p.cardImage, cap: p.en };
    var rest = images.slice(1);
    var inStock = list.filter(function (x) { return x.status === "in"; });

    mount.innerHTML =
      '<div class="product-grid"><div><div class="gallery">' +
      '<figure class="main">' + (main && main.src
        ? '<img src="' + esc(img(main.src)) + '" alt="' + esc(p.en) + '">'
        : '<div style="width:100%;height:100%;background:linear-gradient(150deg,' + esc(p.color || "#8B8272") + ',' + esc(p.color || "#8B8272") + 'cc 55%,#ffffff22)"></div>') + '</figure>' +
      rest.map(function (im) {
        return '<figure><img src="' + esc(img(im.src)) + '" alt="' + esc(im.cap) + '" loading="lazy">' +
          '<figcaption>' + esc(im.cap) + '</figcaption></figure>';
      }).join("") +
      '</div></div><div>' +
      '<div class="p-sub">TEREA for IQOS ILUMA · Collection 01</div>' +
      '<h1 class="display p-title">' + esc(p.en) + '</h1>' +
      '<div class="cn" style="font-size:13px;color:#7C7363;letter-spacing:.08em;margin-bottom:22px">' +
      esc(p.sub) + ' · Japan edition · 20 sticks per pack</div>' +
      (p.taste ? '<p class="p-desc">' + esc(p.taste) + '</p>' : "") +
      '<table class="spec-table">' +
      '<tr><td>Compatible devices</td><td>IQOS ILUMA / ILUMA i</td></tr>' +
      '<tr><td>Format</td><td>' + esc(p.unit || "20 sticks / pack · 10 packs / carton") + '</td></tr>' +
      '<tr><td>Barcode</td><td class="mono">7622100832478</td></tr>' +
      '<tr><td>Origin / edition</td><td>Japan domestic</td></tr>' +
      '<tr><td>Minimum order</td><td>' + esc((S && S.moq) || "1 carton · mixed accepted") + '</td></tr>' +
      '</table>' +
      '<div class="p-price"><div class="ref">¥' + esc(p.ref) + '<small>Japan retail reference · ' +
      esc((S && S.currency) || "JPY") + ' / pack</small></div>' +
      '<div class="w">Wholesale price<br>quoted per volume</div></div>' +
      '<div class="p-actions">' +
      '<a class="btn" data-wa="Hi, I would like a wholesale quote for TEREA ' + esc(p.en) + '." href="#">WhatsApp enquiry <span class="arrow">→</span></a>' +
      '<a class="btn ghost" data-site-email href="mailto:' + esc((S && S.email) || "") + '">Email enquiry</a>' +
      '</div>' +
      '<div class="switch"><span>Other flavours</span>' +
      inStock.map(function (x) {
        return '<a href="product.html?sku=' + encodeURIComponent(x.id) + '" class="' + (x.id === p.id ? "on" : "") + '">' + esc(x.en) + '</a>';
      }).join("") +
      '</div></div></div>';

    $$("#product-mount [data-wa]").forEach(function (a) { a.href = wa(a.dataset.wa || ""); });
  }

  /* ---------- boot ---------- */
  function renderAll() {
    if (!S) return;
    applySettings();
    renderHome();
    renderCollection();
    renderDevicesPage();
    renderProduct();
    observeReveal();
  }

  if (S) renderAll();
  else document.addEventListener("chillstik:ready", function () {
    S = window.CHILLSTIK;
    renderAll();
  });
})();
