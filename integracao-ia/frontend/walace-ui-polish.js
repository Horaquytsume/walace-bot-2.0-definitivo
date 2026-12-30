(function () {
  "use strict";

  if (window.__walaceUiPolishLoaded) return;
  window.__walaceUiPolishLoaded = true;

  var WELCOME_BANNER_SRC = "assets/img/banner-bem-vindo.jpg";
  var VOCAB_MASCOT_ICON_SRC = "assets/img/icon-vocab-walace-3d.png";
  var ENTRADA_BOT_ICONS = {
    Calmo: "assets/img/icon-bot-calmo.png",
    Agitado: "assets/img/icon-bot-agitado.png",
    Cansado: "assets/img/icon-bot-cansado.png",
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

  function make3dIcon(kind) {
    if (kind === "vocabulario") {
      return (
        '<span class="wup-ico wup-ico-mascot" aria-hidden="true">' +
        '<img src="' +
        VOCAB_MASCOT_ICON_SRC +
        '" alt="" loading="lazy" decoding="async">' +
        "</span>"
      );
    }
    var defs = {
      ofensiva:
        '<defs><linearGradient id="gOf" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="45%" stop-color="#f97316"/><stop offset="100%" stop-color="#dc2626"/></linearGradient></defs>' +
        '<path d="M12 2.2C13.7 5.8 17.8 8 17.8 13.1a5.8 5.8 0 1 1-11.6 0c0-2.8 1.5-4.9 3-6.6.2 1.8 1.2 2.7 2.2 3-.4-2.6-.2-5.1.6-7.3z" fill="url(#gOf)" stroke="#fef9c3" stroke-width="1.1"/>' +
        '<path d="M12 11.2c1.5 1.3 2.4 2.6 2.4 4.2a2.4 2.4 0 1 1-4.8 0c0-1.6.9-2.9 2.4-4.2z" fill="#fef9c3"/>',
      meta:
        '<defs><linearGradient id="gMt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs>' +
        '<circle cx="12" cy="13.2" r="7.5" fill="url(#gMt)" stroke="#fde047" stroke-width="1.7"/>' +
        '<rect x="9.3" y="2.3" width="5.4" height="2.4" rx="1.1" fill="#fde047"/>' +
        '<path d="M12 9v4.3l3 1.9" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
      licao:
        '<defs><linearGradient id="gLc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#1e40af"/></linearGradient></defs>' +
        '<path d="M3.4 6.5C3.4 5.4 4.3 4.5 5.4 4.5H11c1 0 1 .7 1 1.5v12.6c0-.6-.6-1.2-1.5-1.2H5.4a2 2 0 0 1-2-2V6.5z" fill="url(#gLc)" stroke="#fde047" stroke-width="1.3"/>' +
        '<path d="M20.6 6.5c0-1.1-.9-2-2-2H13c-1 0-1 .7-1 1.5v12.6c0-.6.6-1.2 1.5-1.2h5.1a2 2 0 0 0 2-2V6.5z" fill="#38bdf8" stroke="#fde047" stroke-width="1.3"/>' +
        '<line x1="6" y1="8.6" x2="9.6" y2="8.6" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>' +
        '<line x1="14.4" y1="8.6" x2="18" y2="8.6" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>',
      medalha:
        '<defs><linearGradient id="gMd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef9c3"/><stop offset="55%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs>' +
        '<path d="M7.8 2.4h3.4l1 5.6H9L7.8 2.4zm8.4 0h-3.4l-1 5.6h3.2l1.2-5.6z" fill="#38bdf8"/>' +
        '<circle cx="12" cy="14.6" r="6.2" fill="url(#gMd)" stroke="#fef9c3" stroke-width="1.5"/>' +
        '<polygon points="12,10.4 13.3,13 16.1,13.4 14,15.4 14.5,18.2 12,16.8 9.5,18.2 10,15.4 7.9,13.4 10.7,13" fill="#ffffff"/>',
      aprendiz:
        '<defs><linearGradient id="gAp" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef9c3"/><stop offset="55%" stop-color="#facc15"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>' +
        '<polygon points="12,2.4 15,8.4 21.6,9.4 16.8,14 17.9,20.6 12,17.5 6.1,20.6 7.2,14 2.4,9.4 9,8.4" fill="url(#gAp)" stroke="#ffffff" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<circle cx="12" cy="12.1" r="2.2" fill="#fffbeb"/>',
      resumo:
        '<defs><linearGradient id="gRs" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs>' +
        '<rect x="4.8" y="4" width="14.4" height="17" rx="2.6" fill="url(#gRs)" stroke="#fde047" stroke-width="1.5"/>' +
        '<rect x="8.4" y="2.1" width="7.2" height="3.3" rx="1.2" fill="#fde047"/>' +
        '<line x1="8" y1="10" x2="16" y2="10" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>' +
        '<line x1="8" y1="13.6" x2="16" y2="13.6" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>' +
        '<line x1="8" y1="17.1" x2="13.2" y2="17.1" stroke="#fde047" stroke-width="1.7" stroke-linecap="round"/>',
      imagens:
        '<defs><linearGradient id="gIm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs>' +
        '<rect x="3.5" y="4.5" width="17" height="15" rx="2.8" fill="url(#gIm)" stroke="#fde047" stroke-width="1.5"/>' +
        '<circle cx="8.8" cy="9.5" r="2" fill="#fef08a"/>' +
        '<path d="M5.5 17.5l4.2-4.6 3.1 3.1 2.4-2.5 3.3 4H5.5z" fill="#e0f2fe"/>',
      praticar:
        '<defs><linearGradient id="gPr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs>' +
        '<circle cx="12" cy="12" r="8" fill="#1d4ed8" stroke="#fde047" stroke-width="1.6"/>' +
        '<circle cx="12" cy="12" r="4.6" fill="#38bdf8" stroke="#ffffff" stroke-width="1.3"/>' +
        '<circle cx="12" cy="12" r="2" fill="url(#gPr)"/>',
      mic:
        '<defs><linearGradient id="gMc" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs>' +
        '<rect x="9" y="3.5" width="6" height="10" rx="3" fill="url(#gMc)" stroke="#ffffff" stroke-width="1.2"/>' +
        '<path d="M6.5 11.5a5.5 5.5 0 0 0 11 0" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round"/>' +
        '<line x1="12" y1="17" x2="12" y2="20.5" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>' +
        '<line x1="9" y1="20.5" x2="15" y2="20.5" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>', tutor: '<defs><linearGradient id="gTt" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#1e40af"/></linearGradient></defs>' + '<path d="M5 13a7 7 0 0 1 14 0v4a2 2 0 0 1-2 2h-1.2v-5.5H19" fill="none" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>' + '<rect x="4.5" y="13" width="3.2" height="5.8" rx="1.4" fill="url(#gTt)" stroke="#ffffff" stroke-width="1"/>' + '<rect x="16.3" y="13" width="3.2" height="5.8" rx="1.4" fill="url(#gTt)" stroke="#ffffff" stroke-width="1"/>' + '<path d="M10.2 11.2a2.6 2.6 0 0 1 3.6 0" fill="none" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/>', lab: '<defs><linearGradient id="gLb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#67e8f9"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs>' + '<path d="M9.5 3.5h5M10.5 3.5v5.2L5.6 18a2 2 0 0 0 1.8 2.9h9.2a2 2 0 0 0 1.8-2.9l-4.9-9.3V3.5" fill="url(#gLb)" stroke="#fde047" stroke-width="1.5" stroke-linejoin="round"/>' + '<circle cx="10.2" cy="15.8" r="1.2" fill="#fef08a"/>' + '<circle cx="14.1" cy="14.2" r="1" fill="#ffffff"/>', foco: '<defs><linearGradient id="gFc" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a7f3d0"/><stop offset="100%" stop-color="#059669"/></linearGradient></defs>' + '<path d="M12 4.2c2.2 2.8 3 5.8 3 8.2a3 3 0 0 1-6 0c0-2.4.8-5.4 3-8.2z" fill="url(#gFc)" stroke="#fef08a" stroke-width="1.3"/>' + '<path d="M4.5 13.5c2.2-1 4.8-.6 6.7 1.3-1.6 2.6-4.5 3.2-6.7 1.8v-3.1zm15 0c-2.2-1-4.8-.6-6.7 1.3 1.6 2.6 4.5 3.2 6.7 1.8v-3.1z" fill="#34d399" stroke="#fef08a" stroke-width="1.1"/>' + '<line x1="6" y1="19.5" x2="18" y2="19.5" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/>', ouvir: '<defs><linearGradient id="gOv" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#2563eb"/></linearGradient></defs>' + '<path d="M4.5 10.5h3.2L12.5 6v12l-4.8-4.5H4.5z" fill="url(#gOv)" stroke="#fde047" stroke-width="1.3" stroke-linejoin="round"/>' + '<path d="M15.4 9a4.2 4.2 0 0 1 0 6M18 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="#fef08a" stroke-width="1.7" stroke-linecap="round"/>'
    };
    return (
      '<span class="wup-ico" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">' +
      (defs[kind] || defs.aprendiz) +
      "</svg></span>"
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
      ".wup-ico.wup-ico-mascot img { display: block !important; width: 100% !important; height: 100% !important; object-fit: cover !important; border-radius: 8px !important; }",
      ".wup-vocab-head-wrap { display: inline-flex !important; align-items: center !important; gap: 9px !important; }",
      ".wup-vocab-card-head { display: flex !important; align-items: center !important; gap: 9px !important; width: 100% !important; }",
      ".wup-vocab-card-meta { flex: 1 1 auto !important; min-width: 0 !important; display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 6px !important; }",
      ".wup-vocab-ico { width: 36px !important; height: 36px !important; min-width: 36px !important; min-height: 36px !important; border-radius: 10px !important; border: 2px solid #f59e0b !important; background: linear-gradient(145deg, #0b2545, #1d4ed8) !important; box-shadow: inset 0 1px 2px rgba(255,255,255,0.35), 0 3px 8px rgba(2,6,23,0.4) !important; overflow: hidden !important; flex-shrink: 0 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; }",
      ".wup-vocab-ico img { width: 100% !important; height: 100% !important; object-fit: cover !important; display: block !important; }",
      ".quick-bar { display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: center !important; gap: 10px !important; }",
      ".quick-bar .action-art-button#qAudio { width: auto !important; max-width: 162px !important; min-height: 44px !important; padding: 2px !important; border-radius: 16px !important; overflow: visible !important; transition: transform 0.18s ease, filter 0.2s ease !important; }",
      ".quick-bar .action-art-button#qAudio .action-art { display: block !important; width: 100% !important; max-width: 158px !important; height: auto !important; max-height: 62px !important; aspect-ratio: 780 / 315 !important; object-fit: contain !important; filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.58)) drop-shadow(0 3px 8px rgba(15, 23, 42, 0.35)) !important; }",
      ".quick-bar .action-art-button#qAudio:hover:not([disabled]) { transform: translateY(-1px) scale(1.03) !important; filter: brightness(1.07) drop-shadow(0 0 14px rgba(250, 204, 21, 0.65)) !important; }",
      ".menu button, .menu .lesson-card, .menu button.lesson-art-card { border-radius: 16px !important; overflow: hidden !important; transition: transform 0.2s ease, box-shadow 0.2s ease !important; }",
      ".menu button.lesson-art-card:hover, .menu .lesson-card:hover { transform: translateY(-3px) scale(1.015); box-shadow: 0 12px 26px rgba(2, 6, 23, 0.28) !important; }",
      ".menu button img, .menu .lesson-card img, .menu button.lesson-art-card img.lesson-art { display: block !important; width: 100% !important; height: auto !important; aspect-ratio: auto !important; max-height: none !important; object-fit: contain !important; border-radius: 12px !important; }",
      ".menu button .em, .menu button .emoji { display: inline-flex !important; align-items: center !important; justify-content: center !important; width: 52px !important; height: 52px !important; border-radius: 14px !important; background: linear-gradient(145deg, #0b2545, #1d4ed8) !important; border: 2px solid #f59e0b !important; box-shadow: 0 4px 12px rgba(2, 6, 23, 0.35) !important; font-size: 28px !important; margin: 0 auto 6px !important; }",
      "body { padding-bottom: 0 !important; }",
      "main { padding-bottom: calc(130px + env(safe-area-inset-bottom, 0px)) !important; }",
      "#view { padding-bottom: 20px !important; }",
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
      "  .quick-bar .action-art-button#qAudio { max-width: 144px !important; }",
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
      btn.innerHTML = makeEntradaOptionIcon(val) + '<span class="wup-ent-lbl">' + val + "</span>";
    }

    var voiceBtn = card.querySelector("#entradaVoiceBtn");
    if (voiceBtn && !voiceBtn.querySelector(".wup-ico")) {
      var vTxt = (voiceBtn.textContent || "").replace(/^[\s\uD83C\uDFA4]+/, "").trim() || "Falar e Ir";
      voiceBtn.innerHTML = make3dIcon("mic") + "<span>" + vTxt + "</span>";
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
    el.innerHTML = make3dIcon(kind) + '<span class="wup-txt">' + raw + "</span>";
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

  function upgradeVocabCards() {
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
      if (card.querySelector(".wup-vocab-ico")) continue;
      var row = card.querySelector(".v30k-plan-row, .v30k-top") || card.firstElementChild;
      if (!row) continue;
      var ico = document.createElement("span");
      ico.className = "wup-vocab-ico";
      ico.setAttribute("aria-hidden", "true");
      ico.innerHTML =
        '<img src="' +
        VOCAB_MASCOT_ICON_SRC +
        '" alt="" loading="lazy" decoding="async">';
      var head = document.createElement("div");
      head.className = "wup-vocab-card-head";
      row.parentNode.insertBefore(head, row);
      head.appendChild(ico);
      row.classList.add("wup-vocab-card-meta");
      head.appendChild(row);
    }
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

  function scoreNaturalVoice(v, targetLang) {
    if (!v) return -999;
    var name = String(v.name || "");
    var lang = String(v.lang || "");
    var score = 0;
    var isPt = /^pt/i.test(targetLang);
    if (isPt) {
      if (/^pt[-_]BR$/i.test(lang)) score += 40;
      else if (/^pt/i.test(lang)) score += 15;
      else return -500;
    } else {
      if (/^en[-_]US$/i.test(lang)) score += 40;
      else if (/^en[-_]GB$/i.test(lang)) score += 24;
      else if (/^en/i.test(lang)) score += 12;
      else return -500;
    }
    if (/natural|neural|online|wavenet|studio|chirp|journey|multilingual/i.test(name)) score += 140;
    if (v.localService === false) score += 90;
    if (/google/i.test(name)) score += 65;
    if (/enhanced|premium|microsoft/i.test(name)) score += 50;
    var isMaleVoice = /antonio|daniel|felipe|fabio|ricardo|humberto|julio|donato|nicolau|valerio|andrew|brian|guy|christopher|davis|eric|alex|matthew|steffan|roger|tony|ryan|mark|male|masculin|ptd|pte/i.test(name); var isFemaleVoice = /maria|francisca|luciana|thalita|brenda|elza|giovanna|leila|leticia|manuela|yara|aria|jenny|samantha|zira|michelle|ana|ava|emma|sara|female|feminin|ptb/i.test(name); if (isMaleVoice) score += 220; if (isFemaleVoice) score -= 240;
    if (/espeak|compact|festival|pico|rhvoice|mbrola|eloquence/i.test(name)) score -= 120;
    if (/samsung/i.test(name) && v.localService !== false) score -= 45;
    return score;
  }

  function pickBestNaturalVoice(targetLang) {
    var ss = window.speechSynthesis;
    if (!ss || typeof ss.getVoices !== "function") return null;
    var voices = [];
    try { voices = ss.getVoices() || []; } catch (_) { voices = []; }
    if (!voices.length) return null;
    var best = null;
    var bestScore = -400;
    for (var i = 0; i < voices.length; i++) {
      var s = scoreNaturalVoice(voices[i], targetLang);
      if (s > bestScore) {
        bestScore = s;
        best = voices[i];
      }
    }
    return best;
  }

  function installNaturalVoiceEngine() {
    var ss = window.speechSynthesis;
    if (!ss || typeof ss.speak !== "function" || ss.__wupNaturalVoiceInstalled) return;
    ss.__wupNaturalVoiceInstalled = true;
    var nativeSpeak = ss.speak.bind(ss);
    try { ss.getVoices(); } catch (_) {}
    ss.speak = function (utter) {
      try {
        if (utter && typeof utter === "object") {
          if (typeof utter.text === "string") {
            var cleaned = cleanSpeechText(utter.text);
            if (cleaned) utter.text = cleaned;
          }
          var txt = String(utter.text || "");
          var looksPt = /[áàâãéêíóôõúç]/i.test(txt) || /\b(você|voce|olá|ola|vamos|muito|bem|obrigado|obrigada|estudar|lição|licao|falar|agora|aqui)\b/i.test(txt);
          var lang = String(utter.lang || (looksPt ? "pt-BR" : "en-US"));
          var best = pickBestNaturalVoice(lang);
          if (best) {
            var curScore = utter.voice ? scoreNaturalVoice(utter.voice, lang) : -999;
            var bestScore = scoreNaturalVoice(best, lang);
            if (!utter.voice || bestScore > curScore + 15) {
              utter.voice = best;
              utter.lang = best.lang || lang;
            }
          }
          var p = Number(utter.pitch);
          var chosenName = String((utter.voice && utter.voice.name) || ""); var chosenIsMale = /antonio|daniel|felipe|fabio|ricardo|andrew|brian|guy|christopher|davis|eric|alex|matthew|steffan|male|masculin|ptd|pte/i.test(chosenName); utter.pitch = chosenIsMale ? 0.96 : 0.90;
          var r = Number(utter.rate);
          if (!isFinite(r) || (r >= 0.76 && r <= 0.91)) utter.rate = 0.98;
          else if (r > 0 && r < 0.76) utter.rate = 0.78;
        }
      } catch (_) {}
      return nativeSpeak(utter);
    };
  }

  function boot() {
    installNaturalVoiceEngine();
    injectStyles();
    upgradeEntradaModal();
    upgradeStarCounter();
    upgradeStreakBar();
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
        upgradeVocabCards();
        keepDynamicTextsWithIcons();
      }, 60);
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
