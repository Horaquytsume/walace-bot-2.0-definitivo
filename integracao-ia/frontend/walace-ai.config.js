if (window.WalaceAI) { window.WalaceAI.configure({ enabled: true, endpoint: "https://walace-bot-2-0-definitivo.walace-baieta2017.workers.dev/api/fala" }); }
(function () {
  var target = document.head || document.body;
  var themeHref = "assets/css/walace-theme.css?v=47";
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
    "integracao-ia/frontend/walace-ux-gestures.js?v=47",
    "integracao-ia/frontend/walace-videos.js",
    "integracao-ia/frontend/walace-ingles-pratico.js?v=48",
    "integracao-ia/frontend/walace-materiais.js?v=48",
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
  var hadController = !!navigator.serviceWorker.controller;
  var userRequestedUpdate = false;
  var reloaded = false;
  var lastUpdateCheck = Date.now();

  function showUpdateBanner(waitingWorker) {
    if (!waitingWorker || document.getElementById("walace-update-banner")) return;
    var bar = document.createElement("div");
    bar.id = "walace-update-banner";
    bar.setAttribute("role", "status");
    bar.setAttribute("aria-live", "polite");
    bar.style.cssText = "position:fixed;left:50%;top:72px;transform:translateX(-50%);z-index:10020;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 24px);padding:10px 14px;border-radius:14px;background:#0f172a;color:#f8fafc;border:1.5px solid #38bdf8;box-shadow:0 10px 28px rgba(2,6,23,.55);font:600 13px/1.3 system-ui,-apple-system,sans-serif;";
    var txt = document.createElement("span");
    txt.textContent = "Nova atualização do Walace Bot pronta.";
    var btnNow = document.createElement("button");
    btnNow.type = "button";
    btnNow.textContent = "Atualizar";
    btnNow.style.cssText = "min-height:36px;padding:6px 12px;border:0;border-radius:10px;background:#0284c7;color:#fff;font-weight:700;cursor:pointer;";
    btnNow.addEventListener("click", function () {
      userRequestedUpdate = true;
      btnNow.disabled = true;
      btnNow.textContent = "Atualizando...";
      try { waitingWorker.postMessage({ type: "SKIP_WAITING" }); } catch (_) {}
    });
    var btnLater = document.createElement("button");
    btnLater.type = "button";
    btnLater.textContent = "Depois";
    btnLater.style.cssText = "min-height:36px;padding:6px 10px;border:1px solid rgba(148,163,184,.45);border-radius:10px;background:transparent;color:#cbd5e1;font-weight:600;cursor:pointer;";
    btnLater.addEventListener("click", function () { bar.remove(); });
    bar.appendChild(txt);
    bar.appendChild(btnNow);
    bar.appendChild(btnLater);
    (document.body || document.documentElement).appendChild(bar);
  }

  function watchRegistration(reg) {
    if (!reg) return;
    if (hadController && reg.waiting) {
      showUpdateBanner(reg.waiting);
    }
    reg.addEventListener("updatefound", function () {
      var installing = reg.installing;
      if (!installing) return;
      installing.addEventListener("statechange", function () {
        if (installing.state === "installed" && hadController && navigator.serviceWorker.controller) {
          showUpdateBanner(reg.waiting || installing);
        }
      });
    });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && Date.now() - lastUpdateCheck > 300000) {
        lastUpdateCheck = Date.now();
        reg.update().catch(function () {});
      }
    });
  }

  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
      .then(watchRegistration)
      .catch(function () {});
  });

  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (hadController && userRequestedUpdate && !reloaded) {
      reloaded = true;
      window.location.reload();
    }
  });
}
})();
