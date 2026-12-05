/* ============================================================
   CHILLSTIK · content loader
   All copy / prices / photos live in /data/*.json and are edited
   from the Pages CMS admin. Do not hardcode content in the pages.
   ============================================================ */
(function () {
  function get(path) {
    return fetch(path, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error(path + " → " + r.status);
      return r.json();
    });
  }

  Promise.all([
    get("data/site.json"),
    get("data/products.json"),
    get("data/devices.json")
  ])
    .then(function (res) {
      var site = res[0] || {};
      site.products = res[1] || [];
      site.devices = res[2] || [];
      window.CHILLSTIK = site;
      document.dispatchEvent(new Event("chillstik:ready"));
    })
    .catch(function (err) {
      console.error("[CHILLSTIK] content load failed:", err);
      document.dispatchEvent(new Event("chillstik:error"));
    });
})();
