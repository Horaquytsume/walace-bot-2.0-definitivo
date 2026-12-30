(function () {
  "use strict";

  if (window.__walaceUiPolishLoaded) return;
  window.__walaceUiPolishLoaded = true;

  function make3dIcon(kind) {
    var defs = {
      ofensiva:
        '<defs><linearGradient id="gOf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="55%" stop-color="#f97316"/><stop offset="100%" stop-color="#dc2626"/></linearGradient></defs>' +
        '<path d="M12 2.5C13.5 6 17.5 8 17.5 13a5.5 5.5 0 1 1-11 0c0-2.7 1.4-4.7 2.8-6.4.2 1.7 1.2 2.6 2.1 2.9-.4-2.5-.2-5 .6-7z" fill="url(#gOf)" stroke="#fef08a" stroke-width="1"/>' +
        '<path d="M12 11.2c1.4 1.3 2.3 2.5 2.3 4.1a2.3 2.3 0 1 1-4.6 0c0-1.6.9-2.8 2.3-4.1z" fill="#fef9c3"/>',
      meta:
        '<defs><linearGradient id="gMt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs>' +
        '<circle cx="12" cy="13" r="7.5" fill="url(#gMt)" stroke="#fde047" stroke-width="1.6"/>' +
        '<rect x="9.5" y="2.5" width="5" height="2.2" rx="1" fill="#fde047"/>' +
        '<path d="M12 9v4.2l2.8 1.8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
      licao:
        '<defs><linearGradient id="gLc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#1e40af"/></linearGradient></defs>' +
        '<path d="M3.5 6.5C3.5 5.4 4.4 4.5 5.5 4.5H11c1 0 1 .7 1 1.5v12.5c0-.6-.6-1.2-1.5-1.2H5.5a2 2 0 0 1-2-2V6.5z" fill="url(#gLc)" stroke="#fde047" stroke-width="1.2"/>' +
        '<path d="M20.5 6.5c0-1.1-.9-2-2-2H13c-1 0-1 .7-1 1.5v12.5c0-.6.6-1.2 1.5-1.2h5a2 2 0 0 0 2-2V6.5z" fill="#38bdf8" stroke="#fde047" stroke-width="1.2"/>' +
        '<line x1="6" y1="8.5" x2="9.5" y2="8.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>' +
        '<line x1="14.5" y1="8.5" x2="18" y2="8.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>',
      medalha:
        '<defs><linearGradient id="gMd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="60%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs>' +
        '<path d="M8 2.5h3.2l1 5.5H9.2L8 2.5zm8 0h-3.2l-1 5.5h3l1.2-5.5z" fill="#2563eb"/>' +
        '<circle cx="12" cy="14.5" r="6" fill="url(#gMd)" stroke="#fef9c3" stroke-width="1.4"/>' +
        '<polygon points="12,10.5 13.2,13 16,13.4 14,15.3 14.5,18 12,16.7 9.5,18 10,15.3 8,13.4 10.8,13" fill="#ffffff"/>',
      aprendiz:
        '<defs><linearGradient id="gAp" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs>' +
        '<polygon points="12,2.5 14.9,8.4 21.4,9.3 16.7,13.9 17.8,20.4 12,17.3 6.2,20.4 7.3,13.9 2.6,9.3 9.1,8.4" fill="url(#gAp)" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<circle cx="12" cy="12" r="2.2" fill="#fffbeb"/>',
      resumo:
        '<defs><linearGradient id="gRs" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs>' +
        '<rect x="5" y="4" width="14" height="17" rx="2.5" fill="url(#gRs)" stroke="#fde047" stroke-width="1.4"/>' +
        '<rect x="8.5" y="2.2" width="7" height="3.2" rx="1.2" fill="#fde047"/>' +
        '<line x1="8" y1="10" x2="16" y2="10" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>' +
        '<line x1="8" y1="13.5" x2="16" y2="13.5" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>' +
        '<line x1="8" y1="17" x2="13" y2="17" stroke="#fde047" stroke-width="1.7" stroke-linecap="round"/>',
      vocabulario:
        '<defs><linearGradient id="gVb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#a855f7"/><stop offset="100%" stop-color="#4f46e5"/></linearGradient></defs>' +
        '<rect x="4" y="3.5" width="13.5" height="17" rx="2.5" fill="url(#gVb)" stroke="#fde047" stroke-width="1.4"/>' +
        '<text x="10.7" y="13.5" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="8.5" font-weight="900">AZ</text>' +
        '<circle cx="17.5" cy="17" r="3.2" fill="#0ea5e9" stroke="#fef08a" stroke-width="1.3"/>' +
        '<line x1="19.8" y1="19.3" x2="21.8" y2="21.3" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>'
    };
    return (
      '<span class="wup-ico" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">' +
      (defs[kind] || defs.aprendiz) +
      "</svg></span>"
    );
  }

  function injectStyles() {
    if (document.getElementById("walaceUiPolishStyles")) return;
    var st = document.createElement("style");
    st.id = "walaceUiPolishStyles";
    st.textContent = [
      /* 1. Cabeçalho em ordem + imagem com proporção original sem perda de qualidade */
      "header.topbar { display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 10px !important; padding: 10px 14px !important; border-radius: 18px !important; overflow: hidden !important; position: relative !important; min-height: 76px !important; max-height: none !important; }",
      "header.topbar img.topbar-bg { width: 100% !important; height: 100% !important; object-fit: cover !important; object-position: center !important; image-rendering: -webkit-optimize-contrast; }",
      "#wuxStickyBar img, .wux-banner-img { width: 100% !important; height: auto !important; aspect-ratio: 1568 / 312 !important; object-fit: contain !important; max-height: 112px !important; image-rendering: auto !important; }",
      "header.topbar .brand { position: relative !important; z-index: 2 !important; display: flex !important; align-items: center !important; gap: 10px !important; }",
      "header.topbar .row { position: relative !important; z-index: 2 !important; display: flex !important; align-items: center !important; justify-content: flex-end !important; gap: 8px !important; margin-left: auto !important; }",

      /* 2. Zero integrado diretamente dentro da estrela (tira o zero solto!) */
      "header.topbar .star-pill { position: relative !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 48px !important; height: 48px !important; min-width: 48px !important; min-height: 48px !important; padding: 0 !important; border-radius: 14px !important; background: linear-gradient(135deg, #0b2545, #1e3a8a) !important; border: 2px solid #f59e0b !important; box-shadow: 0 4px 14px rgba(245,158,11,0.45) !important; overflow: visible !important; }",
      "header.topbar .star-pill .star-symbol { position: absolute !important; inset: 0 !important; display: flex !important; align-items: center !important; justify-content: center !important; font-size: 36px !important; line-height: 1 !important; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.45)); margin: 0 !important; }",
      "header.topbar .star-pill b#stars { position: relative !important; z-index: 3 !important; font-size: 13px !important; font-weight: 900 !important; color: #0f172a !important; text-shadow: 0 1px 0 rgba(255,255,255,0.85) !important; line-height: 1 !important; margin: 2px 0 0 0 !important; padding: 0 !important; background: transparent !important; }",

      /* 3. Barra de status (#wlab-streak-bar) organizada com ícones 3D padronizados */
      "#wlab-streak-bar { display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important; padding: 10px 12px !important; border-radius: 18px !important; }",
      "#wlab-streak-bar .wlab-stat-group { display: flex !important; flex-wrap: wrap !important; align-items: center !important; gap: 8px !important; }",
      "#wlab-streak-bar .wlab-pill, #wlab-streak-bar .wlab-btn, #wlab-streak-bar .wlab-btn-ghost { display: inline-flex !important; align-items: center !important; gap: 7px !important; min-height: 40px !important; padding: 5px 11px 5px 6px !important; border-radius: 13px !important; font-weight: 700 !important; font-size: 13px !important; line-height: 1.2 !important; }",
      ".wup-ico { display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 28px !important; height: 28px !important; min-width: 28px !important; border-radius: 9px !important; background: linear-gradient(135deg, #0f172a, #1e3a8a) !important; border: 1.5px solid #f59e0b !important; box-shadow: inset 0 1px 2px rgba(255,255,255,0.35), 0 2px 6px rgba(0,0,0,0.35) !important; flex-shrink: 0 !important; }",
      ".wup-ico svg { display: block !important; width: 20px !important; height: 20px !important; }",

      /* 4. Padronização visual dos cards de lições (sem distorção e com moldura uniforme) */
      ".menu button, .menu .lesson-card { border-radius: 16px !important; overflow: hidden !important; }",
      ".menu button img, .menu .lesson-card img { width: 100% !important; height: auto !important; aspect-ratio: 16 / 10 !important; object-fit: cover !important; border-radius: 12px !important; image-rendering: auto !important; }",
      ".menu button .em, .menu button .emoji { display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 52px !important; height: 52px !important; border-radius: 14px !important; background: linear-gradient(135deg, #0b2545, #1d4ed8) !important; border: 2px solid #f59e0b !important; box-shadow: 0 4px 12px rgba(2,6,23,0.35) !important; font-size: 28px !important; margin: 0 auto 6px !important; }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function applyIconToEl(el, kind, emojiRegex) {
    if (!el) return;
    var existing = el.querySelector(".wup-ico");
    var txtNode = el.querySelector(".wup-txt");
    if (existing && txtNode) return;
    var raw = (el.textContent || "").replace(emojiRegex, "").trim();
    el.innerHTML = make3dIcon(kind) + '<span class="wup-txt">' + raw + "</span>";
  }

  function upgradeStreakBar() {
    var bar = document.getElementById("wlab-streak-bar");
    if (!bar) return;

    var p1 = document.getElementById("wlab-streak-days");
    if (p1) applyIconToEl(p1, "ofensiva", /^[\s🔥]+/);

    var p2 = document.getElementById("wlab-min-goal");
    if (p2) applyIconToEl(p2, "meta", /^[\s⏱️⏰]+/);

    var p5 = document.getElementById("wlab-xp-pill");
    if (p5) applyIconToEl(p5, "aprendiz", /^[\s⭐✨]+/);

    var pills = bar.querySelectorAll(".wlab-pill");
    for (var i = 0; i < pills.length; i++) {
      var el = pills[i];
      if (el.id === "wlab-streak-days" || el.id === "wlab-min-goal" || el.id === "wlab-xp-pill") continue;
      var t = el.textContent || "";
      if (/trilha|liç/i.test(t)) applyIconToEl(el, "licao", /^[\s📚📖]+/);
      else if (/medalh/i.test(t)) applyIconToEl(el, "medalha", /^[\s🏅🏆]+/);
    }

    var btns = bar.querySelectorAll("button, a");
    for (var j = 0; j < btns.length; j++) {
      var b = btns[j];
      var bt = b.textContent || "";
      if (/resumo da aula/i.test(bt)) applyIconToEl(b, "resumo", /^[\s📋📝]+/);
      else if (/vocabul/i.test(bt)) applyIconToEl(b, "vocabulario", /^[\s📚📖]+/);
    }

    // Garante botão de Vocabulário 30K organizado na barra com ícone 3D
    if (!document.getElementById("wupVocabBtn")) {
      var groups = bar.querySelectorAll(".wlab-stat-group");
      var targetGroup = groups.length > 1 ? groups[1] : bar;
      var vBtn = document.createElement("button");
      vBtn.type = "button";
      vBtn.id = "wupVocabBtn";
      vBtn.className = "wlab-btn-ghost";
      vBtn.innerHTML = make3dIcon("vocabulario") + '<span class="wup-txt">Vocabulário 30K</span>';
      vBtn.addEventListener("click", function () {
        if (window.WalaceVocab30K && typeof window.WalaceVocab30K.open === "function") {
          window.WalaceVocab30K.open();
        } else {
          var pillV = document.getElementById("wuxPillVocab");
          if (pillV) pillV.click();
        }
      });
      targetGroup.insertBefore(vBtn, targetGroup.firstChild);
    }
  }

  function keepDynamicTextsWithIcons() {
    var ids = [
      { id: "wlab-streak-days", kind: "ofensiva", re: /^[\s🔥]+/ },
      { id: "wlab-min-goal", kind: "meta", re: /^[\s⏱️⏰]+/ },
      { id: "wlab-xp-pill", kind: "aprendiz", re: /^[\s⭐✨]+/ }
    ];
    for (var i = 0; i < ids.length; i++) {
      var item = ids[i];
      var el = document.getElementById(item.id);
      if (el && !el.querySelector(".wup-ico")) {
        applyIconToEl(el, item.kind, item.re);
      }
    }
  }

  function boot() {
    injectStyles();
    upgradeStreakBar();
    keepDynamicTextsWithIcons();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("load", function () {
    setTimeout(boot, 350);
    setTimeout(boot, 1400);
  });

  if (window.MutationObserver) {
    var obs = new MutationObserver(function () {
      upgradeStreakBar();
      keepDynamicTextsWithIcons();
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
