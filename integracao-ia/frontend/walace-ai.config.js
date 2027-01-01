if (window.WalaceAI) { window.WalaceAI.configure({ enabled: true, endpoint: "https://walace-bot-2-0-definitivo.walace-baieta2017.workers.dev/api/fala" }); }
(function () {
  var target = document.head || document.body;
  var themeHref = "assets/css/walace-theme.css?v=44";
  if (!document.querySelector('link[href="' + themeHref + '"]')) {
    var themeLink = document.createElement("link");
    themeLink.rel = "stylesheet";
    themeLink.href = themeHref;
    target.appendChild(themeLink);
  }
  var scripts = [
    "integracao-ia/frontend/walace-chat.js?v=44",
    "integracao-ia/frontend/walace-enhancements.js",
    "integracao-ia/frontend/walace-3d-lipsync.js?v=21",
    "integracao-ia/frontend/walace-v2-upgrade.js",
    "integracao-ia/frontend/walace-ux-gestures.js?v=44",
    "integracao-ia/frontend/walace-videos.js",
    "integracao-ia/frontend/walace-materiais.js?v=21",
    "integracao-ia/frontend/walace-ui-polish.js?v=44"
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
      navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then(function (reg) { document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") reg.update().catch(function () {}); }); }).catch(function () {});
    });
    var reloaded = false; navigator.serviceWorker.addEventListener("controllerchange", function () { if (!reloaded) { reloaded = true; window.location.reload(); } });
  }
})();
