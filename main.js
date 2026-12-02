/* CHILLSTIK · interactions and rendering */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- age gate ---------- */
  const KEY = "chillstik_age_ok_v2";
  const gate = $("#gate");
  if (gate) {
    let ok = false;
    try {
      const t = parseInt(localStorage.getItem(KEY), 10);
      ok = t && (Date.now() - t) / 86400000 < 30;
    } catch (e) {}
    if (ok) gate.classList.add("hidden");
    else document.documentElement.style.overflow = "hidden";
    const yes = $("#gate-yes"), no = $("#gate-no");
    if (yes) yes.addEventListener("click", () => {
      try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
      gate.classList.add("hidden");
      document.documentElement.style.overflow = "";
    });
    if (no) no.addEventListener("click", () => { location.href = "exit.html"; });
  }

  /* ---------- mobile nav ---------- */
  const burger = $(".burger"), nav = $(".nav");
  if (burger && nav) burger.addEventListener("click", () => nav.classList.toggle("open"));

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- floating contact ---------- */
  if (!document.querySelector(".float-contact") && window.CHILLSTIK) {
    const box = document.createElement("div");
    box.className = "float-contact";
    box.innerHTML = `
      <a href="${CHILLSTIK.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12-3zM12 4.7a7.3 7.3 0 0 1 0 14.6 7.2 7.2 0 0 1-3.7-1l-.3-.2-2.6.7.7-2.5-.2-.3A7.3 7.3 0 0 1 12 4.7zm-2.6 3.5c-.2 0-.5.1-.7.3-.2.3-.8 1-.8 2s.7 2 .9 2.2c.1.2 1.5 2.4 3.7 3.2 1.8.7 2.2.6 2.6.5.4 0 1.2-.5 1.4-1 .2-.5.2-.9.1-1l-.5-.3-1.3-.6c-.2 0-.4-.1-.5.1l-.5.6c-.1.2-.3.2-.5.1-.2-.1-1-.4-1.8-1.1-.6-.5-1-1.2-1.1-1.4-.1-.2 0-.3.1-.5l.4-.5c.1-.2.1-.3 0-.5l-.6-1.4c-.1-.4-.3-.4-.4-.4z"/></svg>
      </a>
      <a href="mailto:${CHILLSTIK.email}" aria-label="Email">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="14"/><path d="M3 7l9 6 9-6"/></svg>
      </a>`;
    document.body.appendChild(box);
  }

  /* ---------- back to top ---------- */
  const top = $(".totop");
  if (top) {
    addEventListener("scroll", () => top.classList.toggle("on", scrollY > 600), { passive: true });
    top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- tabs ---------- */
  $$("[data-tab]").forEach((btn) => btn.addEventListener("click", () => {
    $$("[data-tab]").forEach((b) => b.classList.remove("on"));
    $$(".panel").forEach((p) => p.classList.remove("on"));
    btn.classList.add("on");
    const panel = $("#panel-" + btn.dataset.tab);
    if (panel) panel.classList.add("on");
  }));

  /* ---------- prefilled WhatsApp links ---------- */
  $$("[data-wa]").forEach((a) => {
    const text = encodeURIComponent(a.dataset.wa || "");
    if (CHILLSTIK.whatsapp && text) a.href = CHILLSTIK.whatsapp + "?text=" + text;
  });

  /* ---------- product detail ---------- */
  const mount = $("#product-mount");
  if (mount) {
    const id = new URLSearchParams(location.search).get("sku") || "regular";
    const p = CHILLSTIK.products.find((x) => x.id === id) || CHILLSTIK.products[0];
    document.title = `${p.en} · TEREA — CHILLSTIK`;

    const main = p.images[0], rest = p.images.slice(1);
    mount.innerHTML = `
      <div class="product-grid">
        <div>
          <div class="gallery">
            <figure class="main"><img src="${main.src}" alt="${p.en}"></figure>
            ${rest.map((im) => `<figure><img src="${im.src}" alt="${im.cap}" loading="lazy"><figcaption>${im.cap}</figcaption></figure>`).join("")}
          </div>
        </div>
        <div>
          <div class="p-sub">TEREA for IQOS ILUMA · Collection 01</div>
          <h1 class="display p-title">${p.en}</h1>
          <div class="cn" style="font-size:13px;color:#7C7363;letter-spacing:.08em;margin-bottom:22px">${p.sub} · Japan edition · 20 sticks per pack</div>
          <p class="p-desc">${p.taste}</p>

          <table class="spec-table">
            <tr><td>Compatible devices</td><td>IQOS ILUMA / ILUMA i</td></tr>
            <tr><td>Format</td><td>20 sticks / pack · 10 packs / carton</td></tr>
            <tr><td>Barcode</td><td class="mono">7622100832478</td></tr>
            <tr><td>Origin / edition</td><td>Japan domestic</td></tr>
            <tr><td>Minimum order</td><td>1 carton · mixed accepted</td></tr>
          </table>

          <div class="p-price">
            <div class="ref">${p.ref}<small>Japan retail reference · JPY / pack</small></div>
            <div class="w">Wholesale price<br>quoted per volume</div>
          </div>

          <div class="p-actions">
            <a class="btn" data-wa="Hi, I would like a wholesale quote for TEREA ${p.en}." href="${CHILLSTIK.whatsapp}">WhatsApp enquiry <span class="arrow">→</span></a>
            <a class="btn ghost" href="mailto:${CHILLSTIK.email}?subject=${encodeURIComponent("Wholesale enquiry · " + p.en)}">Email enquiry</a>
          </div>

          <div class="switch">
            <span>Other flavours</span>
            ${CHILLSTIK.products.filter((x) => x.status === "in").map((x) =>
              `<a href="product.html?sku=${x.id}" class="${x.id === p.id ? "on" : ""}">${x.en}</a>`).join("")}
          </div>
        </div>
      </div>`;
  }

  /* ---------- collection grids ---------- */
  const skuGrid = $("#sku-grid"), outGrid = $("#sku-grid-out");
  if (skuGrid && CHILLSTIK.products) {
    skuGrid.innerHTML = CHILLSTIK.products.filter((p) => p.status === "in").map(renderSKU).join("");
    if (outGrid) outGrid.innerHTML = CHILLSTIK.products.filter((p) => p.status === "out").map(renderSKU).join("");
  }
})();
