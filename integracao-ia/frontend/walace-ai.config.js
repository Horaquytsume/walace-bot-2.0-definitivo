if (window.WalaceAI) { window.WalaceAI.configure({ enabled: true, endpoint: "https://walace-bot-2-0-definitivo.walace-baieta2017.workers.dev/api/fala" }); }
(function () {
  var target = document.head || document.body;
  var themeHref = "assets/css/walace-theme.css";
  if (!document.querySelector('link[href="' + themeHref + '"]')) {
    var themeLink = document.createElement("link");
    themeLink.rel = "stylesheet";
    themeLink.href = themeHref;
    target.appendChild(themeLink);
  }
  var scripts = [
    "integracao-ia/frontend/walace-chat.js?v=20",
    "integracao-ia/frontend/walace-enhancements.js",
    "integracao-ia/frontend/walace-3d-lipsync.js",
    "integracao-ia/frontend/walace-v2-upgrade.js",
    "integracao-ia/frontend/walace-ux-gestures.js",
    "integracao-ia/frontend/walace-videos.js",
    "integracao-ia/frontend/walace-materiais.js",
    "integracao-ia/frontend/walace-ui-polish.js?v=20"
  ];
  for (var i = 0; i < scripts.length; i++) {
    var src = scripts[i];
    if (!document.querySelector('script[src="' + src + '"]')) {
      var script = document.createElement("script");
      script.src = src;
      script.async = false;
      target.appendChild(script);
    }
  }
  if (!document.querySelector('link[rel="manifest"]')) {
    var manifest = document.createElement("link");
    manifest.rel = "manifest";
    manifest.href = "manifest.json";
    target.appendChild(manifest);
  }
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).catch(function () {});
    });
  }
})();
