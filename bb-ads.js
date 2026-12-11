/* Bharat Business — four reserved AdSense placements.
   Add the four real Ad Unit IDs from the AdSense account when available.
   Publisher ID is the site's existing verified publisher ID. */
(function(){
  "use strict";
  const CONFIG = {
    enabled: true,
    network: "adsense",
    publisherId: "ca-pub-7130432454387410",
    slots: {
      "home-after-banner": "",
      "products-after-search": "",
      "services-after-search": "",
      "blog-between-guides": ""
    }
  };
  const css = document.createElement("style");
  css.textContent = ".bb-ad-wrap{display:block;min-height:96px;margin:18px auto;padding:12px;border:1px dashed #c5cfdd;border-radius:14px;background:#f8fafc;text-align:center;color:#718096;font:12px/1.5 Arial,sans-serif;max-width:100%;}.bb-ad-label{display:block;margin-bottom:8px;font-weight:700;letter-spacing:.04em;color:#7b8798;}.bb-ad-placeholder{min-height:54px;display:flex;align-items:center;justify-content:center;color:#8491a3}.bb-ad-wrap ins.adsbygoogle{display:block;min-height:90px}";
  document.head.appendChild(css);
  const slots = Array.from(document.querySelectorAll("[data-bb-ad-slot]"));
  if (!slots.length) return;
  const canServe = CONFIG.enabled && CONFIG.network === "adsense" &&
    /^ca-pub-\d+$/.test(CONFIG.publisherId);
  let scriptReady = !!(window.adsbygoogle && window.adsbygoogle.loaded);
  function showPlaceholder(el) {
    el.classList.add("bb-ad-wrap");
    el.innerHTML = '<span class="bb-ad-label">विज्ञापन</span><div class="bb-ad-placeholder">विज्ञापन उपलब्ध होने पर यहाँ दिखेगा</div>';
  }
  slots.forEach(el => {
    const slotId = CONFIG.slots[el.dataset.bbAdSlot] || "";
    if (!canServe || !/^\d+$/.test(slotId)) { showPlaceholder(el); return; }
    el.classList.add("bb-ad-wrap");
    el.innerHTML = '<span class="bb-ad-label">विज्ञापन</span><ins class="adsbygoogle" data-ad-client="' +
      CONFIG.publisherId + '" data-ad-slot="' + slotId +
      '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); }
    catch (e) { console.warn("Ad slot unavailable", e); showPlaceholder(el); }
  });
})();