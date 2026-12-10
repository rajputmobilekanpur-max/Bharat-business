/* Bharat Business ad manager.
   Ads stay disabled until an ad network approves the site and the owner adds
   the publisher ID and ad-unit IDs below. Never put private credentials here. */
(function(){
  "use strict";
  const CONFIG = {
    enabled: false,
    network: "adsense",
    publisherId: "",
    slots: {
      "home-after-banner": "",
      "products-after-search": "",
      "services-after-search": ""
    }
  };
  const css = document.createElement("style");
  css.textContent = ".bb-ad-wrap{margin:14px 0;padding:12px;border:1px dashed #aab6c8;border-radius:12px;background:#f8fafc;text-align:center;color:#64748b;font:12px/1.5 Arial,sans-serif}.bb-ad-label{display:block;margin-bottom:6px;font-weight:700;letter-spacing:.04em;color:#64748b}.bb-ad-placeholder{min-height:58px;display:flex;align-items:center;justify-content:center}.bb-ad-wrap ins{display:block}";
  document.head.appendChild(css);
  const slots = document.querySelectorAll("[data-bb-ad-slot]");
  if (!slots.length) return;
  const ready = CONFIG.enabled && CONFIG.network === "adsense" &&
    /^ca-pub-\d+$/.test(CONFIG.publisherId) &&
    Array.from(slots).some(el => /^\d+$/.test(CONFIG.slots[el.dataset.bbAdSlot] || ""));
  if (!ready) {
    slots.forEach(el => {
      el.className += " bb-ad-wrap";
      el.innerHTML = '<span class="bb-ad-label">विज्ञापन</span><div class="bb-ad-placeholder">विज्ञापन नेटवर्क की स्वीकृति के बाद यहाँ विज्ञापन दिखेंगे।<br>अभी कोई विज्ञापन सक्रिय नहीं है।</div>';
    });
    return;
  }
  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(CONFIG.publisherId);
  document.head.appendChild(script);
  slots.forEach(el => {
    const slotId = CONFIG.slots[el.dataset.bbAdSlot];
    if (!/^\d+$/.test(slotId || "")) { el.hidden = true; return; }
    el.className += " bb-ad-wrap";
    el.innerHTML = '<span class="bb-ad-label">विज्ञापन</span><ins class="adsbygoogle" style="display:block" data-ad-client="' +
      CONFIG.publisherId + '" data-ad-slot="' + slotId + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    script.addEventListener("load", () => { try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch(e) { console.warn("Ad slot unavailable", e); } }, {once:true});
  });
})();