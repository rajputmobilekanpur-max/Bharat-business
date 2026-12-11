/* Bharat Business shared back navigation */
(function () {
  "use strict";
  var path = (location.pathname || "").toLowerCase();
  var isHome = /(?:^|\/)home\.html$/.test(path) || path.endsWith("/");
  if (isHome || document.getElementById("bbBackButton")) return;

  function goBack() {
    var fixedBack = document.body && document.body.getAttribute("data-back-href");
    if (fixedBack) { window.location.href = fixedBack; return; }
    var ref = document.referrer;
    var sameSite = false;
    try { sameSite = !!ref && new URL(ref).origin === window.location.origin; } catch (e) {}
    if (sameSite && window.history.length > 1) window.history.back();
    else window.location.href = "./home.html";
  }

  var style = document.createElement("style");
  style.textContent = "#bbBackButton{position:fixed;z-index:99999;left:12px;top:calc(env(safe-area-inset-top,0px) + 12px);border:0;border-radius:999px;padding:10px 16px;background:#082b55;color:#fff;font:600 14px system-ui;box-shadow:0 2px 10px #0003;cursor:pointer}#bbBackButton:focus{outline:3px solid #f5b400;outline-offset:2px}";
  document.head.appendChild(style);

  var button = document.createElement("button");
  button.id = "bbBackButton";
  button.type = "button";
  button.textContent = "← वापस जाएँ";
  button.setAttribute("aria-label", "पिछले पेज पर वापस जाएँ");
  button.addEventListener("click", goBack);
  document.body.appendChild(button);
})();
