if (window.WalaceAI) { window.WalaceAI.configure({ enabled: true, endpoint: "https://walace-bot-2-0-definitivo.onrender.com/api/fala" }); }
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
    "integracao-ia/frontend/walace-chat.js",
    "integracao-ia/frontend/walace-enhancements.js",
    "integracao-ia/frontend/walace-3d-lipsync.js",
    "integracao-ia/frontend/walace-v2-upgrade.js"
  ];
  for (var i = 0; i < scripts.length; i++) {
    var src = scripts[i];
    if (!document.querySelector('script[src="' + src + '"]')) {
      var script = document.createElement("script");
      script.src = src;
      script.defer = true;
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
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
})();

(function () {
  var scripts = [
    "integracao-ia/frontend/walace-chat.js",
    "integracao-ia/frontend/walace-enhancements.js",
    "integracao-ia/frontend/walace-3d-lipsync.js"
  ];
  var target = document.head || document.body;
  for (var i = 0; i < scif (window.WalaceAI) { window.WalaceAI.configure({ enabled: true, endpoint: "https://walace-bot-2-0-definitivo.onrender.com/api/fala" }); }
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
    "integracao-ia/frontend/walace-chat.js",
    "integracao-ia/frontend/walace-enhancements.js",
    "integracao-ia/frontend/walace-3d-lipsync.js",
    "integracao-ia/frontend/walace-v2-upgrade.js"
  ];
  for (var i = 0; i < scripts.length; i++) {
    var src = scripts[i];
    if (!document.querySelector('script[src="' + src + '"]')) {
      var script = document.createElement("script");
      script.src = src;
      script.defer = true;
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
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
})();
ripts.length; i++) {
    var src = scripts[i];
    if (!document.querySelector('script[src="' + src + '"]')) {
      var script = document.createElement("script");
      script.src = src;
      script.defer = true;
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
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
})();
