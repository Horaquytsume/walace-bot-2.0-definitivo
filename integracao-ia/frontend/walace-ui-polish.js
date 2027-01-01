(function () {
  "use strict";

  if (window.__walaceUiPolishLoaded) return;
  window.__walaceUiPolishLoaded = true;

  var WELCOME_BANNER_SRC = "assets/img/banner-bem-vindo.jpg";
  var VOCAB_MASCOT_ICON_SRC = "assets/img/icon-vocab-walace-3d.png";
  var ICON_3D_SRCS = {
    vocabulario: VOCAB_MASCOT_ICON_SRC,
    ofensiva: "assets/img/icon-3d-ofensiva.png",
    meta: "assets/img/icon-3d-meta.png",
    licao: "assets/img/icon-3d-trilha.png",
    medalha: "assets/img/icon-3d-medalhas.png",
    aprendiz: "assets/img/icon-3d-aprendiz.png",
    tutor: "assets/img/icon-3d-tutor.png",
    resumo: "assets/img/icon-3d-resumo.png",
    lab: "assets/img/icon-3d-lab.png",
    foco: "assets/img/icon-3d-foco.png",
    ouvir: "assets/img/icon-3d-ouvir.png",
    imagens: "assets/img/icon-3d-imagens.png",
    praticar: "assets/img/icon-3d-praticar.png",
    mic: "assets/img/icon-3d-mic.png",
  };
  var VOCAB_CARD_CYCLE_ICONS = [
    "assets/img/icon-3d-trilha.png",
    "assets/img/icon-3d-tutor.png",
    "assets/img/icon-3d-lab.png",
    "assets/img/icon-3d-aprendiz.png",
    "assets/img/icon-3d-medalhas.png",
    "assets/img/icon-3d-praticar.png",
  ];
  var ENTRADA_BOT_ICONS = {
    Calmo: "assets/img/icon-3d-foco.png",
    Agitado: "assets/img/icon-word-health.png",
    Cansado: "assets/img/icon-word-sleep.png",
  };

  function makeStar3dSvg() {
    return (
      '<svg class="wup-star-svg" viewBox="0 0 48 48" width="42" height="42" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      "<defs>" +
      '<linearGradient id="wupGoldStar" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#fef9c3"/>' +
      '<stop offset="38%" stop-color="#facc15"/>' +
      '<stop offset="78%" stop-color="#f59e0b"/>' +
      '<stop offset="100%" stop-color="#b45309"/>' +
      "</linearGradient>" +
      '<radialGradient id="wupGoldSheen" cx="35%" cy="28%" r="55%">' +
      '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.85"/>' +
      '<stop offset="100%" stop-color="#facc15" stop-opacity="0"/>' +
      "</radialGradient>" +
      "</defs>" +
      '<path d="M24 3.5l6.1 12.4 13.7 2-9.9 9.6 2.3 13.6L24 34.7 11.8 41.1l2.3-13.6-9.9-9.6 13.7-2L24 3.5z" fill="url(#wupGoldStar)" stroke="#fef08a" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M24 5.5l5.4 11 12.1 1.8-8.8 8.5 2.1 12-10.8-5.7-10.8 5.7 2.1-12-8.8-8.5 12.1-1.8L24 5.5z" fill="url(#wupGoldSheen)"/>' +
      "</svg>"
    );
  }

  function escHtml(s) { return String(s || "").replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }

function make3dIcon(kind) {
    var src = ICON_3D_SRCS[kind] || ICON_3D_SRCS.aprendiz;
    var extra = kind === "vocabulario" ? " wup-ico-mascot" : " wup-ico-img3d";
    return (
      '<span class="wup-ico' + extra + '" aria-hidden="true">' +
      '<img src="' +
      src +
      '" alt="" loading="lazy" decoding="async">' +
      "</span>"
    );
  }

  function makeEntradaOptionIcon(val) {
    if (ENTRADA_BOT_ICONS[val]) {
      return (
        '<span class="wup-ent-ico wup-ent-ico-img" aria-hidden="true">' +
        '<img src="' +
        ENTRADA_BOT_ICONS[val] +
        '" alt="" decoding="async">' +
        "</span>"
      );
    }
    if (/ouvir/i.test(val)) return make3dIcon("ouvir").replace("wup-ico", "wup-ico wup-ent-ico"); if (/min/i.test(val)) return make3dIcon("meta").replace("wup-ico", "wup-ico wup-ent-ico");
    if (/imagen/i.test(val)) return make3dIcon("imagens").replace("wup-ico", "wup-ico wup-ent-ico");
    if (/pratic/i.test(val)) return make3dIcon("praticar").replace("wup-ico", "wup-ico wup-ent-ico");
    return make3dIcon("aprendiz").replace("wup-ico", "wup-ico wup-ent-ico");
  }

  function injectStyles() {
    if (document.getElementById("walaceUiPolishStyles")) return;
    var st = document.createElement("style");
    st.id = "walaceUiPolishStyles";
    st.textContent = [
      "img { image-rendering: auto !important; }",
      "html { scroll-padding-bottom: 142px !important; }",
      "#entrada .entrada-card { padding: 18px !important; background: linear-gradient(180deg, #0b1630 0%, #0f172a 100%) !important; border: 2px solid #38bdf8 !important; }",
      "#entrada #wupEntradaBanner { width: 100% !important; margin: 0 0 14px 0 !important; border-radius: 14px !important; overflow: hidden !important; background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%) !important; border: 2px solid #7dd3fc !important; box-shadow: 0 8px 20px rgba(14, 116, 144, 0.28) !important; line-height: 0 !important; }",
      "#entrada #wupEntradaBanner img { display: block !important; width: 100% !important; height: auto !important; aspect-ratio: 4 / 1 !important; object-fit: contain !important; background: #e0f2fe !important; }",
      "#entrada #entradaTitle.wup-sr-only { position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important; clip: rect(0,0,0,0) !important; white-space: nowrap !important; }",
      "#entrada .entrada-options { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px !important; margin: 14px 0 16px !important; }",
      "#entrada button.entrada-choice { display: flex !important; align-items: center !important; justify-content: flex-start !important; gap: 10px !important; min-height: 60px !important; padding: 8px 12px !important; border-radius: 15px !important; background: linear-gradient(180deg, #2563eb 0%, #1d4ed8 65%, #1e40af 100%) !important; border: 1.5px solid #60a5fa !important; box-shadow: 0 4px 0 #1e3a8a, 0 8px 16px rgba(2, 6, 23, 0.42), inset 0 1px 1px rgba(255,255,255,0.32) !important; color: #ffffff !important; font-weight: 800 !important; font-size: 0.96rem !important; text-align: left !important; transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.15s ease !important; }",
      "#entrada button.entrada-choice.is-selected, #entrada button.entrada-choice[aria-pressed='true'] { border-color: #fde047 !important; box-shadow: 0 4px 0 #1e3a8a, 0 0 14px rgba(250, 204, 21, 0.52), inset 0 1px 2px rgba(255,255,255,0.4) !important; }",
      "#entrada button.entrada-choice:active { transform: translateY(2px) !important; box-shadow: 0 2px 0 #1e3a8a, 0 4px 10px rgba(2, 6, 23, 0.35) !important; }",
      "#entrada .wup-ent-ico { width: 42px !important; height: 42px !important; min-width: 42px !important; min-height: 42px !important; border-radius: 11px !important; overflow: hidden !important; flex-shrink: 0 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; }",
      "#entrada .wup-ent-ico-img { background: linear-gradient(145deg, #0b2545, #1d4ed8) !important; border: 2px solid #f59e0b !important; box-shadow: 0 3px 8px rgba(2, 6, 23, 0.45) !important; }",
      "#entrada .wup-ent-ico-img img { width: 100% !important; height: 100% !important; object-fit: cover !important; display: block !important; }",
      "#entrada #entradaVoiceBtn { display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 9px !important; min-height: 50px !important; padding: 8px 20px !important; border-radius: 999px !important; background: linear-gradient(180deg, #0369a1 0%, #075985 60%, #0c4a6e 100%) !important; border: 1.5px solid #bae6fd !important; box-shadow: 0 4px 0 #075985, 0 8px 18px rgba(2, 132, 199, 0.45), inset 0 1px 2px rgba(255,255,255,0.45) !important; color: #ffffff !important; font-weight: 800 !important; }",
      "#entrada #entradaVoiceBtn:active { transform: translateY(2px) !important; box-shadow: 0 2px 0 #075985 !important; }",
      "#entrada .entrada-actions button#entradaSkip, #entrada button#entPular { min-width: 116px !important; min-height: 50px !important; padding: 10px 22px !important; border-radius: 15px !important; background: linear-gradient(180deg, #dc2626 0%, #b91c1c 55%, #991b1b 100%) !important; border: 2px solid #fca5a5 !important; color: #ffffff !important; font-weight: 900 !important; font-size: 0.98rem !important; letter-spacing: 0.01em !important; text-shadow: 0 1px 2px rgba(127, 29, 29, 0.75) !important; box-shadow: 0 5px 0 #991b1b, 0 10px 20px rgba(220, 38, 38, 0.45), inset 0 2px 2px rgba(255, 255, 255, 0.4) !important; transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.15s ease !important; }",
      "#entrada .entrada-actions button#entradaSkip:hover, #entrada button#entPular:hover { filter: brightness(1.07) !important; }",
      "#entrada .entrada-actions button#entradaSkip:active, #entrada button#entPular:active { transform: translateY(3px) !important; box-shadow: 0 2px 0 #991b1b, 0 4px 10px rgba(220, 38, 38, 0.4) !important; }",
      "#entrada .entrada-actions button#entradaNext, #entrada .entrada-actions button#entradaClose, #entrada button#entradaStartLesson { min-width: 126px !important; min-height: 50px !important; padding: 10px 22px !important; border-radius: 15px !important; background: linear-gradient(180deg, #15803d 0%, #166534 55%, #14532d 100%) !important; border: 2px solid #86efac !important; color: #ffffff !important; font-weight: 900 !important; font-size: 0.98rem !important; letter-spacing: 0.01em !important; text-shadow: 0 1px 2px rgba(20, 83, 45, 0.75) !important; box-shadow: 0 5px 0 #15803d, 0 10px 20px rgba(22, 163, 74, 0.45), inset 0 2px 2px rgba(255, 255, 255, 0.4) !important; transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.15s ease !important; }",
      "#entrada .entrada-actions button#entradaNext:hover, #entrada .entrada-actions button#entradaClose:hover, #entrada button#entradaStartLesson:hover { filter: brightness(1.07) !important; }",
      "#entrada .entrada-actions button#entradaNext:active, #entrada .entrada-actions button#entradaClose:active, #entrada button#entradaStartLesson:active { transform: translateY(3px) !important; box-shadow: 0 2px 0 #15803d, 0 4px 10px rgba(22, 163, 74, 0.4) !important; }",
      "#wuxStickyBar { background: linear-gradient(90deg, #071226 0%, #0b2545 50%, #071226 100%) !important; padding: 0 10px !important; gap: 8px !important; }",
      "#wuxStickyBar .wux-sticky-bg { display: none !important; }",
      "#wuxStickyBar::after { display: none !important; }",
      "#wuxStickyTitle { flex: 1 1 auto !important; min-width: 0 !important; justify-content: center !important; overflow: hidden !important; }",
      "#wuxStickyBadge { max-width: 100% !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }",
      "header.topbar { display: flex !important; flex-wrap: nowrap !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important; position: relative !important; top: auto !important; width: 100% !important; max-width: 1200px !important; min-height: 64px !important; height: auto !important; max-height: none !important; aspect-ratio: auto !important; padding: 10px 14px !important; margin: 4px auto 10px auto !important; border-radius: 16px !important; background: linear-gradient(135deg, #0b1f44 0%, #163b72 58%, #0f2952 100%) !important; border: 1.5px solid rgba(56, 189, 248, 0.42) !important; box-shadow: 0 8px 22px rgba(2, 6, 23, 0.35) !important; overflow: visible !important; }",
      "header.topbar img.topbar-bg { display: none !important; }",
      "header.topbar::before { display: none !important; }",
      "header.topbar > .brand { position: relative !important; left: auto !important; top: auto !important; width: auto !important; height: auto !important; clip: auto !important; clip-path: none !important; overflow: visible !important; white-space: normal !important; display: flex !important; align-items: center !important; gap: 10px !important; flex: 1 1 auto !important; min-width: 0 !important; z-index: 2 !important; }",
      "header.topbar > .brand > div { min-width: 0 !important; flex: 1 1 auto !important; }",
      "header.topbar .brand h1 { margin: 0 !important; padding: 0 !important; font-size: clamp(1rem, 4.1vw, 1.38rem) !important; font-weight: 800 !important; line-height: 1.2 !important; color: #ffffff !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; text-shadow: 0 1px 6px rgba(0,0,0,0.45) !important; }",
      "header.topbar .brand .brand-sub { display: block !important; font-size: clamp(0.72rem, 2.8vw, 0.86rem) !important; color: #bae6fd !important; line-height: 1.2 !important; margin-top: 2px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }",
      "header.topbar > .row { position: relative !important; inset: auto !important; display: flex !important; flex-wrap: nowrap !important; align-items: center !important; justify-content: flex-end !important; gap: 8px !important; flex-shrink: 0 !important; margin-left: auto !important; z-index: 2 !important; pointer-events: auto !important; }",
      "header.topbar button.calm-btn#bCalm, header.topbar button.icon-btn#bSet { position: relative !important; left: auto !important; top: auto !important; width: 44px !important; height: 44px !important; min-width: 44px !important; min-height: 44px !important; padding: 0 !important; border-radius: 12px !important; border: 1.5px solid rgba(125, 211, 252, 0.45) !important; background: rgba(15, 23, 42, 0.72) !important; color: #f8fafc !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; font-size: 18px !important; line-height: 1 !important; cursor: pointer !important; pointer-events: auto !important; box-shadow: 0 3px 10px rgba(2, 6, 23, 0.35) !important; transition: transform 0.16s ease, background 0.2s ease !important; }",
      "header.topbar button.calm-btn#bCalm::after { content: '\uD83E\uDDD8'; font-size: 19px; line-height: 1; }",
      "header.topbar button.icon-btn#bSet::after { content: '\u2699\uFE0F'; font-size: 19px; line-height: 1; }",
      "header.topbar button.calm-btn#bCalm:hover, header.topbar button.icon-btn#bSet:hover { background: #0369a1 !important; transform: translateY(-1px); }",
      "header.topbar .star-pill { position: relative !important; left: auto !important; top: auto !important; right: auto !important; bottom: auto !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 48px !important; height: 48px !important; min-width: 48px !important; min-height: 48px !important; padding: 0 !important; border-radius: 14px !important; background: linear-gradient(145deg, #0b2545, #1e3a8a) !important; border: 2px solid #f59e0b !important; box-shadow: inset 0 1px 2px rgba(255,255,255,0.35), 0 4px 14px rgba(245, 158, 11, 0.42) !important; overflow: visible !important; flex-shrink: 0 !important; pointer-events: auto !important; }",
      "header.topbar .star-pill .star-symbol { position: absolute !important; inset: 0 !important; display: flex !important; align-items: center !important; justify-content: center !important; margin: 0 !important; padding: 0 !important; pointer-events: none !important; z-index: 1 !important; }",
      "header.topbar .star-pill .wup-star-svg { width: 40px !important; height: 40px !important; display: block !important; filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45)); }",
      "header.topbar .star-pill b#stars { position: absolute !important; inset: 0 !important; display: flex !important; align-items: center !important; justify-content: center !important; z-index: 3 !important; font-size: 13px !important; font-weight: 900 !important; letter-spacing: -0.02em !important; color: #0f172a !important; text-shadow: 0 1px 0 rgba(255,255,255,0.92), 0 0 6px rgba(254, 240, 138, 0.95) !important; line-height: 1 !important; margin: 2px 0 0 0 !important; padding: 0 !important; background: transparent !important; pointer-events: none !important; }",
      "#wlab-streak-bar { grid-column: 1 / -1 !important; width: 100% !important; max-width: 1200px !important; box-sizing: border-box !important; display: flex !important; flex-direction: column !important; align-items: stretch !important; gap: 8px !important; padding: 12px !important; border-radius: 18px !important; }",
      "#wlab-streak-bar .wlab-stat-group { width: 100% !important; display: grid !important; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)) !important; align-items: stretch !important; gap: 8px !important; }",
      "#wlab-streak-bar .wlab-pill, #wlab-streak-bar .wlab-btn, #wlab-streak-bar .wlab-btn-ghost, #wlab-streak-bar button, #wlab-streak-bar a { width: 100% !important; max-width: 100% !important; margin: 0 !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: flex-start !important; gap: 10px !important; min-height: 50px !important; padding: 7px 14px 7px 8px !important; border-radius: 15px !important; background: linear-gradient(180deg, #bae6fd 0%, #7dd3fc 48%, #38bdf8 100%) !important; border: 2px solid #e0f2fe !important; color: #082f49 !important; font-weight: 800 !important; font-size: 14px !important; line-height: 1.2 !important; text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6) !important; box-shadow: 0 5px 0 #0284c7, 0 9px 18px rgba(2, 132, 199, 0.35), inset 0 2px 2px rgba(255, 255, 255, 0.72) !important; transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.15s ease !important; }",
      "#wlab-streak-bar .wlab-pill:hover, #wlab-streak-bar .wlab-btn:hover, #wlab-streak-bar .wlab-btn-ghost:hover, #wlab-streak-bar button:hover, #wlab-streak-bar a:hover { filter: brightness(1.04) !important; }",
      "#wlab-streak-bar .wlab-pill:active, #wlab-streak-bar .wlab-btn:active, #wlab-streak-bar .wlab-btn-ghost:active, #wlab-streak-bar button:active, #wlab-streak-bar a:active { transform: translateY(3px) !important; box-shadow: 0 2px 0 #0284c7, 0 4px 10px rgba(2, 132, 199, 0.3) !important; }",
      "#wlab-streak-bar .wup-txt { flex: 1 1 auto !important; min-width: 0 !important; text-align: left !important; }",
      "@media (max-width: 640px) { #wlab-streak-bar .wlab-stat-group { grid-template-columns: minmax(0, 1fr) !important; } }",
      ".wup-ico { display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 32px !important; height: 32px !important; min-width: 32px !important; min-height: 32px !important; border-radius: 10px !important; background: linear-gradient(145deg, #0b2545 0%, #1d4ed8 100%) !important; border: 2px solid #f59e0b !important; box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.38), 0 3px 8px rgba(2, 6, 23, 0.42) !important; flex-shrink: 0 !important; overflow: hidden !important; }",
      ".wup-ico svg { display: block !important; width: 20px !important; height: 20px !important; }",
      ".wup-ico.wup-ico-mascot { padding: 0 !important; background: linear-gradient(145deg, #0b2545 0%, #1d4ed8 100%) !important; }",
      ".wup-ico.wup-ico-mascot img, .wup-ico.wup-ico-img3d img { display: block !important; width: 100% !important; height: 100% !important; object-fit: cover !important; border-radius: 8px !important; }",
      ".wup-vocab-head-wrap { display: inline-flex !important; align-items: center !important; gap: 9px !important; }",
      ".wup-vocab-card-head { display: flex !important; align-items: center !important; gap: 9px !important; width: 100% !important; }",
      ".wup-vocab-card-meta { flex: 1 1 auto !important; min-width: 0 !important; display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 6px !important; }",
      ".wup-vocab-ico { width: 36px !important; height: 36px !important; min-width: 36px !important; min-height: 36px !important; border-radius: 10px !important; border: 2px solid #f59e0b !important; background: linear-gradient(145deg, #0b2545, #1d4ed8) !important; box-shadow: inset 0 1px 2px rgba(255,255,255,0.35), 0 3px 8px rgba(2,6,23,0.4) !important; overflow: hidden !important; flex-shrink: 0 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; }",
      ".wup-vocab-ico img { width: 100% !important; height: 100% !important; object-fit: cover !important; display: block !important; }",
      ".quick-bar { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; align-items: stretch !important; justify-content: center !important; gap: 10px !important; width: 100% !important; max-width: 680px !important; margin: 10px auto 0 !important; }",
      ".quick-bar button, .quick-bar .wc-btn, .quick-bar .q-pill, .quick-bar .action-art-button#qAudio { width: 100% !important; max-width: 100% !important; min-width: 0 !important; min-height: 48px !important; padding: 8px 12px !important; border-radius: 14px !important; border: 1.5px solid rgba(56, 189, 248, 0.55) !important; background: linear-gradient(180deg, rgba(15, 23, 42, 0.95), rgba(30, 58, 138, 0.92)) !important; color: #f8fafc !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; gap: 8px !important; font-weight: 800 !important; font-size: 0.9rem !important; line-height: 1.2 !important; box-sizing: border-box !important; box-shadow: 0 6px 16px rgba(2, 6, 23, 0.32) !important; transition: transform 0.16s ease, border-color 0.2s ease !important; }",
      ".quick-bar .q-pill:hover:not([disabled]), .quick-bar .action-art-button#qAudio:hover:not([disabled]) { transform: translateY(-2px) !important; border-color: #fde047 !important; }",
      ".quick-bar .wup-q-ico { width: 28px !important; height: 28px !important; flex: 0 0 28px !important; border-radius: 8px !important; object-fit: cover !important; display: inline-block !important; }",
      ".v30k-btn .wup-q-ico { width: 20px !important; height: 20px !important; flex: 0 0 20px !important; border-radius: 6px !important; object-fit: cover !important; vertical-align: middle !important; margin-right: 5px !important; }",
      "@media (max-width: 560px) { .quick-bar { grid-template-columns: 1fr !important; max-width: 360px !important; } }",
      ".menu button, .menu .lesson-card, .menu button.lesson-art-card { border-radius: 16px !important; overflow: hidden !important; transition: transform 0.2s ease, box-shadow 0.2s ease !important; }",
      ".menu button.lesson-art-card:hover, .menu .lesson-card:hover { transform: translateY(-3px) scale(1.015); box-shadow: 0 12px 26px rgba(2, 6, 23, 0.28) !important; }",
      ".menu button img, .menu .lesson-card img, .menu button.lesson-art-card img.lesson-art { display: block !important; width: 100% !important; height: auto !important; aspect-ratio: auto !important; max-height: none !important; object-fit: contain !important; border-radius: 12px !important; }",
      ".menu button .em, .menu button .emoji { display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 52px !important; height: 52px !important; border-radius: 14px !important; background: linear-gradient(145deg, #0b2545, #1d4ed8) !important; border: 2px solid #f59e0b !important; box-shadow: 0 4px 12px rgba(2, 6, 23, 0.35) !important; font-size: 28px !important; margin: 0 auto 6px !important; }",
      "body { padding-bottom: 0 !important; }",
      "main { padding-bottom: calc(130px + env(safe-area-inset-bottom, 0px)) !important; }",
      "#view { padding-bottom: 112px !important; }",
      ".foot-meta { margin-bottom: 24px !important; }",
      "@media (max-width: 480px) {",
      "  #entrada .entrada-options { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; }",
      "  #entrada button.entrada-choice { padding: 7px 9px !important; gap: 8px !important; font-size: 0.9rem !important; }",
      "  #entrada .wup-ent-ico { width: 38px !important; height: 38px !important; min-width: 38px !important; min-height: 38px !important; }",
      "  header.topbar { padding: 8px 10px !important; gap: 6px !important; }",
      "  header.topbar > .row { gap: 6px !important; }",
      "  header.topbar .star-pill { width: 44px !important; height: 44px !important; min-width: 44px !important; min-height: 44px !important; }",
      "  header.topbar .star-pill .wup-star-svg { width: 36px !important; height: 36px !important; }",
      "  header.topbar button.calm-btn#bCalm, header.topbar button.icon-btn#bSet { width: 44px !important; height: 44px !important; min-width: 44px !important; min-height: 44px !important; }",
      "  .quick-bar .action-art-button#qAudio { width: 100% !important; max-width: 100% !important; }",
      "  .quick-bar .action-art-button#qAudio .action-art { max-width: 140px !important; max-height: 54px !important; }",
      "}",
      "#panel .acts { flex-wrap: wrap !important; gap: 8px !important; }",
      "#wlab-toast { bottom: calc(108px + env(safe-area-inset-bottom, 0px)) !important; }",
      "@media (min-width: 900px) { main { width: min(96vw, 1360px) !important; max-width: 1360px !important; margin: 0 auto !important; grid-template-columns: 330px minmax(0, 1fr) !important; column-gap: 24px !important; } main > header.topbar, main > #panel, main > nav.tabs, main > #wlab-streak-bar, main > #lbar, main > #barw, main > #lessonCompanion, main > .foot-meta { grid-column: 1 / -1 !important; width: 100% !important; max-width: 100% !important; margin-left: 0 !important; margin-right: 0 !important; box-sizing: border-box !important; } }",
      "@media (max-width: 360px) { .wlab-mem-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }",
      "@media (min-width: 361px) and (max-width: 480px) { .wlab-mem-grid { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; } }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function upgradeEntradaModal() {
    var modal = document.getElementById("entrada");
    if (!modal) return;
    var card = modal.querySelector(".entrada-card");
    if (!card) return;

    if (!card.querySelector("#wupEntradaBanner")) {
      var banner = document.createElement("div");
      banner.id = "wupEntradaBanner";
      banner.innerHTML =
        '<img src="' +
        WELCOME_BANNER_SRC +
        '" alt="Bem-vindo ao Walace Bot — Seu Professor de Inglês 3D" decoding="async" fetchpriority="high">';
      card.insertBefore(banner, card.firstChild);
    }
    var title = card.querySelector("#entradaTitle");
    if (title) title.classList.add("wup-sr-only");

    var choices = card.querySelectorAll("button.entrada-choice[data-val]");
    for (var i = 0; i < choices.length; i++) {
      var btn = choices[i];
      if (btn.querySelector(".wup-ent-ico")) continue;
      var val = btn.getAttribute("data-val") || (btn.textContent || "").trim();
      btn.innerHTML = makeEntradaOptionIcon(val) + '<span class="wup-ent-lbl">' + escHtml(val) + "</span>";
    }

    var voiceBtn = card.querySelector("#entradaVoiceBtn");
    if (voiceBtn && !voiceBtn.querySelector(".wup-ico")) {
      var vTxt = (voiceBtn.textContent || "").replace(/^[\s\uD83C\uDFA4]+/, "").trim() || "Falar e Ir";
      voiceBtn.innerHTML = make3dIcon("mic") + "<span>" + escHtml(vTxt) + "</span>";
    }
  }

  function upgradeStarCounter() {
    var pill = document.querySelector("header.topbar .star-pill");
    if (!pill) return;
    var sym = pill.querySelector(".star-symbol");
    if (sym && !sym.querySelector(".wup-star-svg")) {
      sym.innerHTML = makeStar3dSvg();
    }
  }

  function applyIconToEl(el, kind, emojiRegex) {
    if (!el) return;
    var existing = el.querySelector(".wup-ico");
    var txtNode = el.querySelector(".wup-txt");
    if (existing && txtNode) {
      if (kind === "vocabulario" && !existing.classList.contains("wup-ico-mascot")) {
        existing.outerHTML = make3dIcon("vocabulario");
      }
      return;
    }
    var raw = (el.textContent || "").replace(emojiRegex, "").trim();
    el.innerHTML = make3dIcon(kind) + '<span class="wup-txt">' + escHtml(raw) + "</span>";
  }

  function upgradeStreakBar() {
    var bar = document.getElementById("wlab-streak-bar");
    if (!bar) return;

    var p1 = document.getElementById("wlab-streak-days");
    if (p1) applyIconToEl(p1, "ofensiva", /^[\s\uD83D\uDD25]+/);

    var p2 = document.getElementById("wlab-min-goal");
    if (p2) applyIconToEl(p2, "meta", /^[\s\u23F1\uFE0F\u23F0]+/);

    var p5 = document.getElementById("wlab-xp-pill");
    if (p5) applyIconToEl(p5, "aprendiz", /^[\s\u2B50\u2728]+/);

    var pills = bar.querySelectorAll(".wlab-pill");
    for (var i = 0; i < pills.length; i++) {
      var el = pills[i];
      if (el.id === "wlab-streak-days" || el.id === "wlab-min-goal" || el.id === "wlab-xp-pill") continue;
      var t = el.textContent || "";
      if (/trilha|liç/i.test(t)) applyIconToEl(el, "licao", /^[\s\uD83D\uDCDA\uD83D\uDCD6]+/);
      else if (/medalh/i.test(t)) applyIconToEl(el, "medalha", /^[\s\uD83C\uDFC5\uD83C\uDFC6]+/);
    }

    var btns = bar.querySelectorAll("button, a");
    for (var j = 0; j < btns.length; j++) {
      var b = btns[j];
      var bt = b.textContent || "";
      if (/resumo da aula/i.test(bt)) applyIconToEl(b, "resumo", /^[\s\uD83D\uDCCB\uD83D\uDCDD]+/);
      else if (/vocabul/i.test(bt)) applyIconToEl(b, "vocabulario", /^[\s\uD83D\uDCDA\uD83D\uDCD6]+/);
      else if (/tutor/i.test(bt)) applyIconToEl(b, "tutor", /^[\s\uD83C\uDFAF\uD83C\uDFA7]+/);
      else if (/lab de ingl/i.test(bt)) applyIconToEl(b, "lab", /^[\s\u2728\u2B50\uD83E\uDDEA]+/); else if (/modo foco/i.test(bt)) applyIconToEl(b, "foco", /^[\s\uD83E\uDDD8\uFE0F\u200D\u2642\u2640]+/);
    }

    if (!document.getElementById("wupVocabBtn") && !bar.querySelector("#walaceVocab30kOpenBtn")) {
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

  function pickVocabWordIcon(rawWord, index) {
    var w = String(rawWord || "").toLowerCase().trim();
    if (/\b(sleep|sleeping|slept|bed|night|dream|rest|nap|tired|pillow|wake|asleep|slumber|dormir|sono|cama|noite|sonho|descans|cansad|cochil)\b/.test(w)) return "assets/img/icon-word-sleep.png";
    if (/\b(clean|clear|cleaning|wash|tidy|pure|fresh|bath|soap|sweep|wipe|polish|neat|bright|shower|limp|claro|lavar|banho|sab[aã]o|varrer|organiza)\b/.test(w)) return "assets/img/icon-word-clean.png";
    if (/\b(eat|drink|food|water|coffee|tea|apple|bread|cook|meal|hungry|lunch|dinner|breakfast|fruit|milk|juice|snack|comer|beber|comida|alimento|[aá]gua|caf[eé]|ch[aá]|p[aã]o|cozinh|fome|almo[cç]o|jantar|fruta|leite|suco)\b/.test(w)) return "assets/img/icon-word-food.png";
    if (/\b(happy|smile|love|like|friend|fun|joy|glad|laugh|heart|family|nice|sweet|cute|enjoy|feel|feeling|feliz|sorri|amor|amar|gostar|amig|alegria|rir|cora[cç][aã]o|fam[ií]lia|sentir)\b/.test(w)) return "assets/img/icon-word-happy.png";
    if (/\b(home|house|room|door|live|apartment|garden|roof|wall|window|floor|kitchen|chair|table|stay|building|casa|lar|quarto|sala|porta|morar|apartamento|jardim|parede|janela|cozinha|cadeira|mesa)\b/.test(w)) return "assets/img/icon-word-home.png";
    if (/\b(buy|pay|money|shop|store|price|sell|bank|cost|cash|card|dollar|rich|cheap|expensive|market|bill|coin|comprar|pagar|dinheiro|loja|pre[cç]o|vender|banco|custo|cart[aã]o|barato|caro|mercado|conta|moeda)\b/.test(w)) return "assets/img/icon-word-money.png";
    if (/\b(phone|computer|app|internet|email|code|message|screen|video|online|website|laptop|digital|click|type|tech|software|celular|telefone|computador|aplicativo|mensagem|tela|v[ií]deo|site|tecnologia)\b/.test(w)) return "assets/img/icon-word-tech.png";
    if (/\b(gym|strong|health|doctor|exercise|sport|body|fit|jump|swim|muscle|energy|power|train|healthy|medicine|run|running|academia|forte|sa[uú]de|m[eé]dico|exerc[ií]cio|esporte|corpo|correr|nadar|energia|treino|saud[aá]vel)\b/.test(w)) return "assets/img/icon-word-health.png";
    if (/\b(sun|rain|weather|cold|hot|wind|sky|cloud|storm|snow|warm|cool|summer|winter|spring|autumn|season|outside|nature|sol|chuva|clima|frio|quente|vento|c[eé]u|nuvem|tempestade|neve|ver[aã]o|inverno|natureza)\b/.test(w)) return "assets/img/icon-word-weather.png";
    if (/\b(help|give|thank|please|welcome|hand|care|share|gift|present|support|kind|sorry|excuse|offer|bring|send|ajuda|dar|obrigad|por favor|bem-vindo|m[aã]o|cuidar|compartilhar|presente|apoio|desculp|enviar)\b/.test(w)) return "assets/img/icon-word-help.png";
    if (/\b(think|question|why|what|how|who|where|when|problem|solve|plan|remember|forget|wonder|decide|choose|guess|maybe|know|understand|idea|pensar|pergunta|por que|como|quem|onde|quando|problema|resolver|plano|lembrar|esquecer|decidir|escolher|talvez|saber|entender|ideia)\b/.test(w)) return "assets/img/icon-word-think.png";
    if (/\b(study|read|book|learn|school|class|work|write|teach|test|exam|word|english|lesson|page|paper|note|pen|estudar|ler|livro|aprender|escola|aula|trabalh|escrever|ensinar|prova|palavra|ingl[eê]s|li[cç][aã]o|papel|nota|caneta)\b/.test(w)) return "assets/img/icon-word-study.png";
    if (/\b(go|walk|travel|trip|move|come|leave|arrive|road|way|map|car|bus|plane|world|place|city|street|journey|visit|drive|fly|ir|andar|caminhar|viajar|viagem|mover|vir|sair|chegar|estrada|caminho|mapa|carro|[oô]nibus|avi[aã]o|mundo|lugar|cidade|rua|visitar|dirigir|voar)\b/.test(w)) return "assets/img/icon-word-travel.png";
    if (/\b(listen|hear|speak|talk|say|voice|sound|music|song|call|ask|answer|tell|chat|sing|loud|quiet|ouvir|escutar|falar|conversar|dizer|voz|som|m[uú]sica|can[cç][aã]o|ligar|perguntar|responder|cantar)\b/.test(w)) return "assets/img/icon-3d-ouvir.png";
    if (/\b(calm|focus|peace|relax|breathe|mind|slow|gentle|wait|meditat|still|zen|calmo|calma|foco|paz|relaxar|respirar|mente|devagar|esperar|meditar)\b/.test(w)) return "assets/img/icon-3d-foco.png";
    if (/\b(time|day|hour|minute|clock|week|month|year|today|tomorrow|yesterday|now|soon|late|early|always|never|morning|tempo|dia|hora|minuto|rel[oó]gio|semana|m[eê]s|ano|hoje|amanh[aã]|ontem|agora|cedo|tarde|sempre|nunca|manh[aã])\b/.test(w)) return "assets/img/icon-3d-meta.png";
    if (/\b(win|best|good|great|star|award|prize|top|success|champion|first|trophy|gold|vencer|ganhar|melhor|bom|[oó]timo|estrela|pr[eê]mio|sucesso|campe[aã]o|primeiro|trof[eé]u|ouro)\b/.test(w)) return "assets/img/icon-3d-medalhas.png";
    if (/\b(fire|fast|rush|active|burn|heat|fogo|r[aá]pido|pressa|ativo|queimar|calor)\b/.test(w)) return "assets/img/icon-3d-ofensiva.png";
    if (/\b(see|look|watch|picture|photo|image|color|view|light|tree|mountain|river|eye|ver|olhar|assistir|foto|imagem|cor|vista|luz|[aá]rvore|montanha|rio|olho)\b/.test(w)) return "assets/img/icon-3d-imagens.png";
    if (/\b(try|practice|aim|goal|play|game|hit|start|do|make|build|create|tentar|praticar|meta|jogar|jogo|come[cç]ar|fazer|construir|criar)\b/.test(w)) return "assets/img/icon-3d-praticar.png";
    var pool = [
      "assets/img/icon-word-study.png",
      "assets/img/icon-word-travel.png",
      "assets/img/icon-word-food.png",
      "assets/img/icon-word-clean.png",
      "assets/img/icon-word-sleep.png",
      "assets/img/icon-word-happy.png",
      "assets/img/icon-word-home.png",
      "assets/img/icon-word-money.png",
      "assets/img/icon-word-tech.png",
      "assets/img/icon-word-health.png",
      "assets/img/icon-word-weather.png",
      "assets/img/icon-word-help.png",
      "assets/img/icon-word-think.png",
      "assets/img/icon-3d-ouvir.png",
      "assets/img/icon-3d-foco.png"
    ];
    var h = 0;
    for (var i = 0; i < w.length; i++) h = (h * 31 + w.charCodeAt(i)) >>> 0;
    return pool[(h + (index || 0)) % pool.length];
  }

  function upgradeQuickBar() {
    var qSpeak = document.getElementById("qSpeak");
    if (qSpeak && !qSpeak.querySelector(".wup-q-ico")) {
      var sTxt = (qSpeak.textContent || "Ouvir fala").replace(/^[\s\uD83D\uDD0A\uD83D\uDD09\uD83C\uDFA7]+/, "").trim() || "Ouvir fala";
      qSpeak.innerHTML = '<img class="wup-q-ico" src="assets/img/icon-3d-ouvir.png" alt="" decoding="async"><span>' + escHtml(sTxt) + "</span>";
    }
    var qOops = document.getElementById("qOops");
    if (qOops && !qOops.querySelector(".wup-q-ico")) {
      var oTxt = (qOops.textContent || "Ver reação de erro").replace(/^[\s\uD83E\uDD14\u26A0\uFE0F]+/, "").trim() || "Ver reação de erro";
      qOops.innerHTML = '<img class="wup-q-ico" src="assets/img/icon-word-think.png" alt="" decoding="async"><span>' + escHtml(oTxt) + "</span>";
    }
    var qAudio = document.getElementById("qAudio");
    if (qAudio && !qAudio.querySelector(".wup-q-ico")) {
      var lblEl = document.getElementById("qAudioLabel");
      var aTxt = (lblEl && lblEl.textContent) || qAudio.getAttribute("aria-label") || "Ativar som";
      qAudio.innerHTML = '<img class="wup-q-ico" src="assets/img/icon-3d-ouvir.png" alt="" decoding="async"><span id="qAudioLabel">' + escHtml(aTxt.trim()) + "</span>";
    }
    var qButtons = document.querySelectorAll(".quick-bar button");
    for (var qi = 0; qi < qButtons.length; qi++) {
      var qb = qButtons[qi];
      if (!qb || qb.id === "qSpeak" || qb.id === "qOops" || qb.id === "qAudio" || qb.querySelector(".wup-q-ico")) continue;
      var qTxt = (qb.textContent || "").trim();
      if (/falar\s+com/i.test(qTxt)) {
        qb.innerHTML = '<img class="wup-q-ico" src="assets/img/icon-3d-mic.png" alt="" decoding="async"><span>Falar com Walace</span>';
      } else if (/modo/i.test(qTxt)) {
        qb.innerHTML = '<img class="wup-q-ico" src="assets/img/icon-3d-tutor.png" alt="" decoding="async"><span>Modo Walace</span>';
      }
    }
  }

  function upgradeVocabCards() {
    var LESSON_COVER_3D = {
"ações": "assets/img/cover-acoes.jpg",
"acoes": "assets/img/cover-acoes.jpg",
"tempo": "assets/img/cover-tempo.jpg",
"frases do dia": "assets/img/cover-frases.jpg",
"relacionamentos": "assets/img/cover-relacionamentos.jpg",
"bichos": "assets/img/cover-bichos.jpg",
"perguntas: what": "assets/img/cover-perguntas-what.jpg",
      "which e whose": "assets/img/cover-which-whose.jpg",
      "diálogo: a janela": "assets/img/cover-dialogo-janela.jpg",
      "dialogo: a janela": "assets/img/cover-dialogo-janela.jpg",
      "cheiro e gosto": "assets/img/cover-cheiro-gosto.jpg",
      "antônimos 1": "assets/img/cover-antonimos-1.jpg",
      "antonimos 1": "assets/img/cover-antonimos-1.jpg",
      "antônimos 2": "assets/img/cover-antonimos-2.jpg",
      "antonimos 2": "assets/img/cover-antonimos-2.jpg",
      "sinônimos 1": "assets/img/cover-sinonimos-1.jpg",
      "sinonimos 1": "assets/img/cover-sinonimos-1.jpg",
      "cumprimentos": "assets/img/cover-cumprimentos.jpg",
      "cores": "assets/img/cover-cores.jpg",
      "números 1-5": "assets/img/cover-numeros-1-5.jpg",
      "numeros 1-5": "assets/img/cover-numeros-1-5.jpg",
      "números 6-10": "assets/img/cover-numeros-6-10.jpg",
      "numeros 6-10": "assets/img/cover-numeros-6-10.jpg",
      "animais": "assets/img/cover-animais.jpg",
      "sentimentos": "assets/img/cover-sentimentos.jpg",
      "comidas": "assets/img/cover-comidas.jpg",
      "família": "assets/img/cover-familia.jpg",
      "familia": "assets/img/cover-familia.jpg",
      "corpo": "assets/img/cover-corpo.jpg",
      "casa": "assets/img/cover-casa.jpg",
      "this, that, these, those": "assets/img/cover-this-that.jpg",
      "sinônimos 2": "assets/img/cover-sinonimos-2.jpg",
      "sinonimos 2": "assets/img/cover-sinonimos-2.jpg",
      "phrasal verbs 1": "assets/img/cover-phrasal-verbs-1.jpg",
      "sem dizer very": "assets/img/cover-sem-dizer-very.jpg",
      "expressões do dia": "assets/img/cover-expressoes-dia.jpg",
      "expressoes do dia": "assets/img/cover-expressoes-dia.jpg",
      "already, yet e still": "assets/img/cover-already-yet-still.jpg",
      "verbos be, do e have": "assets/img/cover-be-do-have.jpg",
      "modal verbs 1": "assets/img/cover-modal-verbs-1.jpg",
      "preposições: at, in, on, to": "assets/img/cover-preposicoes.jpg",
      "preposicoes: at, in, on, to": "assets/img/cover-preposicoes.jpg",
      "reduções: gonna, wanna…": "assets/img/cover-reducoes.jpg",
      "reducoes: gonna, wanna...": "assets/img/cover-reducoes.jpg",
      "phrasal verbs 2": "assets/img/cover-phrasal-verbs-2.jpg",
      "uma palavra só": "assets/img/cover-uma-palavra-so.jpg",
      "uma palavra so": "assets/img/cover-uma-palavra-so.jpg",
      "modal verbs 2": "assets/img/cover-modal-verbs-2.jpg",
      "sotaque americano": "assets/img/cover-sotaque-americano.jpg",
      "expressões do dia 2": "assets/img/cover-expressoes-dia-2.jpg",
      "expressoes do dia 2": "assets/img/cover-expressoes-dia-2.jpg",
      "sons: -tion, -sion, -cial, -ic": "assets/img/cover-sons-finais.jpg",
      "monte frases: can e going to": "assets/img/cover-monte-frases.jpg",
};
var lessonCards = document.querySelectorAll(".menu button.lesson-art-card");
for (var lc = 0; lc < lessonCards.length; lc++) {
var lCard = lessonCards[lc];
var lImg = lCard.querySelector("img.lesson-art");
if (!lImg) continue;
var lSpans = lCard.querySelectorAll("span");
var lTitle = "";
for (var ls = 0; ls < lSpans.length; ls++) {
if (!lSpans[ls].classList.contains("done-mark") && !lSpans[ls].classList.contains("lesson-level")) {
lTitle = String(lSpans[ls].textContent || "").toLowerCase().trim();
if (lTitle) break;
}
}
if (lTitle && LESSON_COVER_3D[lTitle] && lImg.getAttribute("src") !== LESSON_COVER_3D[lTitle]) {
lImg.setAttribute("src", LESSON_COVER_3D[lTitle]);
}
}
    var pathH2 = document.querySelector(".path-intro h2");
    if (pathH2 && !pathH2.querySelector(".wup-ico")) {
      var pClean = (pathH2.textContent || "").replace(/^[\s\uD83E\uDDED]+/, "").trim();
      pathH2.innerHTML = '<span class="wup-vocab-head-wrap">' + make3dIcon("licao") + "<span>" + escHtml(pClean) + "</span></span>";
    }
    var titles = document.querySelectorAll(".v30k-plan-title");
    for (var t = 0; t < titles.length; t++) {
      var titleEl = titles[t];
      if (titleEl.querySelector(".wup-ico-mascot")) continue;
      var clean = (titleEl.textContent || "").replace(/^[\s\uD83D\uDCDA\uD83D\uDCD6]+/, "").trim();
      titleEl.innerHTML =
        '<span class="wup-vocab-head-wrap">' +
        make3dIcon("vocabulario") +
        "<span>" +
        clean +
        "</span></span>";
    }

    var cards = document.querySelectorAll(".v30k-plan-item, .v30k-card");
    for (var c = 0; c < cards.length; c++) {
      var card = cards[c];
      var wordNode = card.querySelector(".v30k-word, .v30k-plan-w"); var ptNode = card.querySelector(".v30k-pt, .v30k-plan-pt, .v30k-meaning");
      var wordTxt = ((wordNode ? wordNode.textContent : "") + " " + (ptNode ? ptNode.textContent : "")).trim() || card.textContent;
      var desiredSrc = pickVocabWordIcon(wordTxt, c);
      var existingIco = card.querySelector(".wup-vocab-ico img");
      if (existingIco) {
        if (existingIco.getAttribute("src") !== desiredSrc) existingIco.setAttribute("src", desiredSrc);
      } else {
        var row = card.querySelector(".v30k-plan-row, .v30k-top") || card.firstElementChild;
        if (row) {
          var ico = document.createElement("span");
          ico.className = "wup-vocab-ico";
          ico.setAttribute("aria-hidden", "true");
          ico.innerHTML = '<img src="' + desiredSrc + '" alt="" loading="lazy" decoding="async">';
          var head = document.createElement("div");
          head.className = "wup-vocab-card-head";
          row.parentNode.insertBefore(head, row);
          head.appendChild(ico);
          row.classList.add("wup-vocab-card-meta");
          head.appendChild(row);
        }
      }
      var audioBtns = card.querySelectorAll("button");
      for (var b = 0; b < audioBtns.length; b++) {
        var btn = audioBtns[b];
        if (btn.querySelector(".wup-q-ico")) continue;
        var bTxt = btn.textContent || "";
        if (/ouvir|som|áudio|audio|\uD83D\uDD0A|\uD83C\uDFA7/i.test(bTxt)) {
          var cleanBtn = bTxt.replace(/[\uD83D\uDD0A\uD83D\uDD09\uD83C\uDFA7]+/g, "").trim() || "Ouvir";
          btn.innerHTML = '<img class="wup-q-ico" src="assets/img/icon-3d-ouvir.png" alt="" decoding="async"><span>' + escHtml(cleanBtn) + "</span>";
        } else if (/ia|\uD83E\uDD16/i.test(bTxt)) {
          btn.innerHTML = '<img class="wup-q-ico" src="assets/img/icon-3d-tutor.png" alt="" decoding="async"><span>IA</span>';
        }
      }
    } var activeWordEl = document.querySelector("#view .card .w"); if (activeWordEl && activeWordEl.textContent) prefetchCloudTts(activeWordEl.textContent, "en-US");
  }

  function keepDynamicTextsWithIcons() {
    var ids = [
      { id: "wlab-streak-days", kind: "ofensiva", re: /^[\s\uD83D\uDD25]+/ },
      { id: "wlab-min-goal", kind: "meta", re: /^[\s\u23F1\uFE0F\u23F0]+/ },
      { id: "wlab-xp-pill", kind: "aprendiz", re: /^[\s\u2B50\u2728]+/ }
    ];
    for (var i = 0; i < ids.length; i++) {
      var item = ids[i];
      var el = document.getElementById(item.id);
      if (el && !el.querySelector(".wup-ico")) {
        applyIconToEl(el, item.kind, item.re);
      }
    }
  }

  function cleanSpeechText(raw) {
    return String(raw || "")
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ")
      .replace(/[*_`#~]+/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  var MALE_VOICE_RE = /antonio|daniel|felipe|fabio|ricardo|humberto|julio|donato|nicolau|valerio|tiago|duarte|joaquim|paulo|pedro|lucas|rafael|gustavo|andrew|brian|guy|christopher|davis|eric|alex|matthew|steffan|roger|tony|ryan|mark|george|arthur|david|james|thomas|oliver|william|liam|aaron|fred|reed|rocko|eddy|grandpa|male|masculin|pt-br-x-ptd|pt-br-x-pte|en-us-x-iol|en-us-x-iom|en-us-x-tpd|en-gb-x-gbb|en-gb-x-gbd|en-gb-x-rjs|en-au-x-aub|en-au-x-aud|google uk english male/i;
  var FEMALE_VOICE_RE = /maria|francisca|luciana|thalita|brenda|elza|giovanna|leila|leticia|manuela|yara|fernanda|raquel|vit[oó]ria|camila|aria|jenny|samantha|zira|michelle|ana|ava|emma|sara|sonia|libby|maisie|hazel|susan|victoria|karen|tessa|moira|fiona|kate|serena|shelley|sandy|flo|grandma|female|feminin|pt-br-x-afs|pt-br-x-ptb|pt-br-x-ptc|en-us-x-sfg|en-us-x-iob|en-us-x-iog|en-us-x-tpc|en-us-x-tpf|en-gb-x-gba|en-gb-x-gbc|en-gb-x-fis|google portugu[eê]s do brasil|google us english|google uk english female/i;

  function voiceIdentity(v) {
    return String((v && v.name) || "") + " " + String((v && v.voiceURI) || "");
  }

  function scoreNaturalVoice(v, targetLang) {
    if (!v) return -999;
    var ident = voiceIdentity(v);
    var lang = String(v.lang || "");
    var score = 0;
    var isPt = /^pt/i.test(targetLang);
    if (isPt) {
      if (/^pt[-_]BR$/i.test(lang)) score += 40;
      else if (/^pt/i.test(lang)) score += 15;
      else return -900;
    } else {
      if (/^en[-_]US$/i.test(lang)) score += 40;
      else if (/^en[-_]GB$/i.test(lang)) score += 28;
      else if (/^en/i.test(lang)) score += 12;
      else return -900;
    }
    if (/natural|neural|online|wavenet|studio|chirp|journey|multilingual/i.test(ident)) score += 140;
    if (v.localService === false) score += 60;
    if (/google/i.test(ident)) score += 45;
    if (/enhanced|premium|microsoft/i.test(ident)) score += 50;
    var isMale = MALE_VOICE_RE.test(ident);
    var isFemale = !isMale && FEMALE_VOICE_RE.test(ident);
    if (isMale) score += 550;
    if (isFemale) score -= 550;
    if (/espeak|compact|festival|pico|rhvoice|mbrola|eloquence/i.test(ident)) score -= 120;
    if (/samsung/i.test(ident) && v.localService !== false) score -= 45;
    return score;
  }

  function pickBestNaturalVoice(targetLang) {
    var ss = window.speechSynthesis;
    if (!ss || typeof ss.getVoices !== "function") return null;
    var voices = [];
    try { voices = ss.getVoices() || []; } catch (_) { voices = []; }
    if (!voices.length) return null;
    var best = null;
    var bestScore = -850;
    for (var i = 0; i < voices.length; i++) {
      var s = scoreNaturalVoice(voices[i], targetLang);
      if (s > bestScore) {
        bestScore = s;
        best = voices[i];
      }
    }
    return best;
  }

  var CLOUD_TTS_URL = "https:" + "//walace-bot-2-0-definitivo.walace-baieta2017.workers.dev/api/tts";
  var SILENT_WAV_URI = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
  var cloudTtsCache = new Map();
  var sharedCloudAudio = null;
  var activeCloudAbort = null;
  var cloudTtsSeq = 0;
  function getSharedAudio() {
    if (!sharedCloudAudio && typeof window.Audio === "function") {
      sharedCloudAudio = new Audio();
      sharedCloudAudio.setAttribute("playsinline", "true");
    }
    return sharedCloudAudio;
  }

  function unlockSharedAudio() {
    var a = getSharedAudio();
    if (!a || a.__wupUnlocked) return;
    try {
      a.src = SILENT_WAV_URI;
      a.volume = 0.01;
      var p = a.play();
      if (p && typeof p.then === "function") {
        p.then(function () {
          try { a.pause(); a.currentTime = 0; a.volume = 1; } catch (_) {}
          a.__wupUnlocked = true;
        }).catch(function () {});
      }
    } catch (_) {}
  }

  
  function stopCloudAudio() {
    cloudTtsSeq++;
    if (activeCloudAbort) {
      try { activeCloudAbort.abort(); } catch (_) {}
      activeCloudAbort = null;
    }
    if (sharedCloudAudio) {
      try {
        sharedCloudAudio.onplay = null; sharedCloudAudio.onended = null; sharedCloudAudio.onerror = null; sharedCloudAudio.pause();
        sharedCloudAudio.currentTime = 0;
      } catch (_) {}
      // sharedCloudAudio = null;
    }
  }

  function playCloudBlobUrl(blobUrl, utter, mySeq, startedRef, fallbackFn) {
    if (mySeq !== cloudTtsSeq) return;
    try {
      var audio = getSharedAudio(); if (!audio) { fallbackFn(); return; } audio.src = blobUrl;
      sharedCloudAudio = audio;
      var r = Number(utter.rate);
      if (isFinite(r) && r >= 0.6 && r <= 1.4) audio.playbackRate = Math.max(0.75, Math.min(1.15, r));
      audio.volume = typeof utter.volume === "number" ? Math.max(0, Math.min(1, utter.volume)) : 1;
      audio.onplay = function () {
        if (mySeq !== cloudTtsSeq) { try { audio.pause(); } catch (_) {} return; }
        if (!startedRef.done && typeof utter.onstart === "function") {
          startedRef.done = true;
          try { utter.onstart({}); } catch (_) {}
        }
      };
      audio.onended = function () {
         
        if (typeof utter.onend === "function") { try { utter.onend({}); } catch (_) {} }
      };
      audio.onerror = function () {
         
        if (mySeq === cloudTtsSeq) fallbackFn();
      };
      var p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(function () {
           
          if (mySeq === cloudTtsSeq) fallbackFn();
        });
      }
    } catch (_) {
      fallbackFn();
    }
  }

  var lastVoiceNavAt = 0; function syncSpeechWithLesson(spokenText) { try { var raw = String(spokenText || "").toLowerCase().trim(); if (!raw) return; var now = Date.now(); var nextBtn = document.getElementById("bN") || document.getElementById("bNextPending"); var isNextCmd = /\b(vamos\s+para\s+a\s+pr[oó]xima|pr[oó]xima\s+(palavra|li[cç][aã]o|ficha|etapa)|pr[oó]ximo\s+(card|passo|exerc[ií]cio)|vamos\s+avan[cç]ar|passar\s+para\s+a\s+pr[oó]xima|next\s+(word|card|lesson|step))\b/i.test(raw); if (isNextCmd && nextBtn && nextBtn.offsetParent !== null && now - lastVoiceNavAt > 2200) { lastVoiceNavAt = now; setTimeout(function () { try { nextBtn.click(); } catch (_) {} }, 250); return; } var curWordEl = document.querySelector("#view .card .w"); var curWord = curWordEl ? String(curWordEl.textContent || "").toLowerCase().trim() : ""; var phrases = ["good morning", "good night", "good afternoon", "good evening", "thank you", "excuse me", "how are you", "nice to meet you", "see you", "goodbye", "hello", "please", "sorry", "welcome"]; for (var i = 0; i < phrases.length; i++) { var ph = phrases[i]; if (raw.indexOf(ph) !== -1 && curWord && curWord.indexOf(ph) === -1 && nextBtn && nextBtn.id === "bN" && now - lastVoiceNavAt > 2200) { lastVoiceNavAt = now; (function seekPhrase(target, tries) { if (tries <= 0) return; var btn = document.getElementById("bN"); if (!btn || btn.offsetParent === null) return; btn.click(); setTimeout(function () { var wEl = document.querySelector("#view .card .w"); var wTxt = wEl ? String(wEl.textContent || "").toLowerCase().trim() : ""; if (wTxt && wTxt.indexOf(target) === -1) seekPhrase(target, tries - 1); }, 220); })(ph, 6); return; } } } catch (_) {} } function prefetchCloudTts(text, lang) { try { var txt = cleanSpeechText(text); if (!txt || txt.length > 180 || typeof window.fetch !== "function") return; var l = String(lang || "en-US"); var cacheKey = l.slice(0, 2).toLowerCase() + "|" + txt; if (cloudTtsCache.has(cacheKey)) return; fetch(CLOUD_TTS_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: txt, lang: l, voice: "Enceladus" }) }).then(function (r) { return r.ok ? r.blob() : null; }).then(function (blob) { if (blob && blob.size && !cloudTtsCache.has(cacheKey)) { cloudTtsCache.set(cacheKey, URL.createObjectURL(blob)); } }).catch(function () {}); } catch (_) {} } function installNaturalVoiceEngine() {
    var ss = window.speechSynthesis;
    if (!ss || typeof ss.speak !== "function" || ss.__wupNaturalVoiceInstalled) return;
    ss.__wupNaturalVoiceInstalled = true;
    ["pointerdown", "touchstart", "click"].forEach(function (ev) {
      document.addEventListener(ev, unlockSharedAudio, { passive: true });
    });
    var nativeSpeak = ss.speak.bind(ss);
    var nativeCancel = typeof ss.cancel === "function" ? ss.cancel.bind(ss) : function () {};
    function warmVoices() { try { ss.getVoices(); } catch (_) {} }
    warmVoices();
    if (typeof ss.addEventListener === "function") {
      try { ss.addEventListener("voiceschanged", warmVoices); } catch (_) {}
    }
    ss.cancel = function () {
      stopCloudAudio();
      return nativeCancel();
    };
    ss.speak = function (utter) {
      try {
        if (utter && typeof utter === "object") {
          if (typeof utter.text === "string") {
            var cleaned = cleanSpeechText(utter.text);
            if (cleaned) utter.text = cleaned;
          }
      if (window.WalaceAudioBus) { if (window.WalaceAudioBus.muted) return; window.WalaceAudioBus.pauseMusic(); }    
          var txt = String(utter.text || "").trim(); syncSpeechWithLesson(txt);
          var looksPt = /[áàâãéêíóôõúç]/i.test(txt) || /\b(você|voce|olá|ola|vamos|muito|bem|obrigado|obrigada|estudar|lição|licao|falar|agora|aqui)\b/i.test(txt);
          var lang = String(utter.lang || (looksPt ? "pt-BR" : "en-US"));

          var speakLocalMale = function () {
            try {
              var best = pickBestNaturalVoice(lang);
              if (best) {
                var curScore = utter.voice ? scoreNaturalVoice(utter.voice, lang) : -999;
                var bestScore = scoreNaturalVoice(best, lang);
                if (!utter.voice || bestScore > curScore) {
                  utter.voice = best;
                  utter.lang = best.lang || lang;
                }
              }
              var chosenIdent = voiceIdentity(utter.voice);
              var chosenIsMale = MALE_VOICE_RE.test(chosenIdent);
              utter.pitch = chosenIsMale ? 0.94 : 0.72;
              var r = Number(utter.rate);
              if (!isFinite(r) || (r >= 0.76 && r <= 0.91)) utter.rate = 0.98;
              else if (r > 0 && r < 0.76) utter.rate = 0.78;
            } catch (_) {}
            return nativeSpeak(utter);
          };

          if (txt && txt.length <= 500 && typeof window.fetch === "function" && typeof window.Audio === "function") {
       unlockSharedAudio();
     stopCloudAudio();
            var mySeq = cloudTtsSeq;
            var startedRef = { done: false };
            var cacheKey = lang.slice(0, 2).toLowerCase() + "|" + txt;
            if (cloudTtsCache.has(cacheKey)) {
              playCloudBlobUrl(cloudTtsCache.get(cacheKey), utter, mySeq, startedRef, speakLocalMale);
              return;
            }
            var ctrl = typeof AbortController === "function" ? new AbortController() : null;
            activeCloudAbort = ctrl;
            var keepAliveTimer = setTimeout(function () {
              if (mySeq === cloudTtsSeq && !startedRef.done && typeof utter.onstart === "function") {
                startedRef.done = true;
                try { utter.onstart({}); } catch (_) {}
              }
            }, 600);
            var timer = setTimeout(function () {
              if (ctrl) { try { ctrl.abort(); } catch (_) {} }
            }, 7000);
            fetch(CLOUD_TTS_URL, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ text: txt, lang: lang, voice: "Enceladus" }),
              signal: ctrl ? ctrl.signal : undefined,
            })
              .then(function (res) {
                clearTimeout(timer);
                if (!res.ok) throw new Error("tts_status_" + res.status);
                return res.blob();
              })
              .then(function (blob) {
                clearTimeout(keepAliveTimer);
                if (!blob || !blob.size) throw new Error("tts_empty");
                var blobUrl = URL.createObjectURL(blob);
                if (cloudTtsCache.size > 40) {
                  var oldestKey = cloudTtsCache.keys().next().value;
                  try { URL.revokeObjectURL(cloudTtsCache.get(oldestKey)); } catch (_) {}
                  cloudTtsCache.delete(oldestKey);
                }
                cloudTtsCache.set(cacheKey, blobUrl);
                playCloudBlobUrl(blobUrl, utter, mySeq, startedRef, speakLocalMale);
              })
              .catch(function () {
                clearTimeout(timer);
                clearTimeout(keepAliveTimer);
                if (mySeq === cloudTtsSeq) speakLocalMale();
              });
            return;
          }
          return speakLocalMale();
        }
      } catch (_) {}
      return nativeSpeak(utter);
    };
  }
  function installAudioBus() {
    if (window.WalaceAudioBus) return;
    var activeMedia = new Set();
    var isMusicUrl = function (u) {
      return /catch_the_rhythm_high\.mp3|home_built_of_bricks\.mp3/i.test(String(u || ""));
    };
    var isSfxUrl = function (u) {
      return /(?:d08ad60f7f89e3|2dfc35bca1b7ec|d2cb0ffb88c7df|df78b4237f3e83)\.wav/i.test(String(u || ""));
      };
    var bus = {
      muted: false,
      pauseMusic: function () {
        activeMedia.forEach(function (el) {
          try {
            if (isMusicUrl(el.currentSrc || el.src)) el.pause();
          } catch (_) {}
        });
      },
      stopAll: function () {
        activeMedia.forEach(function (el) {
          try { el.pause(); } catch (_) {}
        });
        try { stopCloudAudio(); } catch (_) {}
        try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
      },
      setMuted: function (flag) {
        bus.muted = !!flag;
        activeMedia.forEach(function (el) {
          try {
            el.muted = bus.muted;
            if (bus.muted) el.pause();
          } catch (_) {}
        });
        if (bus.muted) {
          try { stopCloudAudio(); } catch (_) {}
          try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
        }
      },
      toggleMute: function () {
        bus.setMuted(!bus.muted);
        return bus.muted;
      }
    };
    window.WalaceAudioBus = bus;
    window.__walaceGetSharedAudio = getSharedAudio;
    if (typeof HTMLMediaElement !== "undefined" && HTMLMediaElement.prototype && !HTMLMediaElement.prototype.__walaceBusWrapped) {
      HTMLMediaElement.prototype.__walaceBusWrapped = true;
      var origPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        var el = this;
        var u = String(el.currentSrc || el.src || "");
        var isSilentUnlock = u.indexOf("data:audio/wav;base64,UklGRigAAABXQVZF") === 0;
        if (!isSilentUnlock) {
          activeMedia.add(el);
          if (bus.muted) {
            try { el.muted = true; el.pause(); } catch (_) {}
            return Promise.resolve();
          }
          if (isMusicUrl(u)) {
            if (typeof el.volume === "number" && el.volume > 0.55 && !el.__walaceVolSet) {
              el.volume = 0.55;
              el.__walaceVolSet = true;
            }
          } else if (!isSfxUrl(u)) {
            bus.pauseMusic();
          }
        }
        return origPlay.apply(el, arguments);
      };
    }
  }

  function upgradeBackupPanel() {
    var panel = document.querySelector("#view .backup-panel");
    if (!panel || panel.getAttribute("data-wup-backup") === "1") return;
    if (!/Backups indispon/i.test(panel.textContent || "")) return;
    panel.setAttribute("data-wup-backup", "1");
    var KEYS = ["robi-cfg", "robi-stars", "walace-done", "walace-lesson-resume-v1", "walace-vocab-review-v1"];
    var starsNow = localStorage.getItem("robi-stars") || "0";
    var doneCount = 0;
    try {
      var d = JSON.parse(localStorage.getItem("walace-done") || "{}");
      if (d && typeof d === "object") doneCount = Object.keys(d).filter(function (k) { return d[k]; }).length;
    } catch (_) {}
    panel.innerHTML =
      '<span class="tag">Ferramenta local e offline</span>' +
      '<h2 style="margin:8px 0">Backup de configura\u00e7\u00f5es e progresso</h2>' +
      '<p>Exporte uma c\u00f3pia JSON ou restaure um arquivo salvo anteriormente. Tudo acontece no seu aparelho, sem enviar dados pela internet.</p>' +
      '<p style="font-size:.92em;opacity:.9">Progresso atual: <strong>' + escHtml(starsNow) + '</strong> estrela(s) e <strong>' + doneCount + '</strong> li\u00e7\u00e3o(\u00f5es) conclu\u00edda(s).</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;margin:14px 0">' +
        '<button type="button" id="wupExportBackup" class="btn">Baixar backup (.json)</button>' +
        '<label for="wupImportBackup" class="btn" style="cursor:pointer;display:inline-flex;align-items:center">Restaurar backup (.json)</label>' +
        '<input type="file" id="wupImportBackup" accept="application/json,.json" style="display:none">' +
      '</div>' +
      '<div id="wupBackupStatus" role="status" aria-live="polite" style="margin-top:8px;font-weight:600"></div>';
    var foot = document.getElementById("footInfo");
    if (foot && /indispon/i.test(foot.textContent || "")) foot.textContent = "Backup local e offline pronto";
    var statusEl = document.getElementById("wupBackupStatus");
    var expBtn = document.getElementById("wupExportBackup");
    var impInp = document.getElementById("wupImportBackup");
    if (expBtn) {
      expBtn.onclick = function () {
        try {
          var data = {};
          KEYS.forEach(function (k) {
            var v = localStorage.getItem(k);
            if (v !== null) data[k] = k === "robi-stars" ? String(v) : JSON.parse(v);
          });
          var payload = { format: "walace-bot-backup", version: 1, exportedAt: new Date().toISOString(), data: data };
          var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "walace-bot-backup-" + new Date().toISOString().slice(0, 10) + ".json";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { try { URL.revokeObjectURL(url); } catch (_) {} }, 1500);
          if (statusEl) statusEl.textContent = "Backup baixado com sucesso.";
        } catch (err) {
          if (statusEl) statusEl.textContent = "Erro ao exportar backup: " + String((err && err.message) || err);
        }
      };
    }
    if (impInp) {
      impInp.onchange = function () {
        var file = impInp.files && impInp.files[0];
        if (!file) return;
        if (file.size > 1048576) {
          if (statusEl) statusEl.textContent = "Arquivo muito grande (limite de 1 MB).";
          return;
        }
        var reader = new FileReader();
        reader.onload = function () {
          var before = {};
          KEYS.forEach(function (k) { before[k] = localStorage.getItem(k); });
          try {
            var obj = JSON.parse(String(reader.result || ""));
            if (!obj || typeof obj !== "object" || !obj.data || typeof obj.data !== "object") {
              throw new Error("Formato de backup inv\u00e1lido.");
            }
            var d = obj.data;
            if (d["robi-stars"] !== undefined && !/^\d{1,8}$/.test(String(d["robi-stars"]))) {
              throw new Error("Campo robi-stars inv\u00e1lido.");
            }
            if (d["walace-done"] !== undefined && (typeof d["walace-done"] !== "object" || Array.isArray(d["walace-done"]))) {
              throw new Error("Campo walace-done inv\u00e1lido.");
            }
            KEYS.forEach(function (k) {
              if (d[k] === undefined) return;
              localStorage.setItem(k, k === "robi-stars" ? String(d[k]) : JSON.stringify(d[k]));
            });
            if (statusEl) statusEl.textContent = "Backup restaurado! Recarregando...";
            setTimeout(function () { window.location.reload(); }, 600);
          } catch (err) {
            KEYS.forEach(function (k) {
              if (before[k] === null) localStorage.removeItem(k);
              else localStorage.setItem(k, before[k]);
            });
            if (statusEl) statusEl.textContent = "N\u00e3o foi poss\u00edvel restaurar: " + String((err && err.message) || err);
          }
        };
        reader.readAsText(file);
      };
    }
  }


  function boot() {
    installAudioBus();
    installNaturalVoiceEngine();
    upgradeBackupPanel();
    injectStyles();
    upgradeEntradaModal();
    upgradeStarCounter();
    upgradeStreakBar();
    upgradeQuickBar();
    upgradeVocabCards();
    keepDynamicTextsWithIcons();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("load", function () {
    setTimeout(boot, 150);
    setTimeout(boot, 800);
    setTimeout(boot, 2000);
  });
  if (typeof MutationObserver === "function" && document.body) {
    var wupObsTimer = null;
    new MutationObserver(function () {
      if (wupObsTimer) return;
      wupObsTimer = setTimeout(function () {
        wupObsTimer = null;
        upgradeQuickBar();
        upgradeVocabCards();
      }, 250);
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (window.MutationObserver) {
    var rafPending = false;
    var obs = new MutationObserver(function () {
      if (rafPending) return;
      rafPending = true;
      setTimeout(function () {
        rafPending = false;
        upgradeEntradaModal();
        upgradeStarCounter();
        upgradeStreakBar();
        upgradeQuickBar();
        upgradeVocabCards();
        keepDynamicTextsWithIcons();
        upgradeBackupPanel();
      }, 60);
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
