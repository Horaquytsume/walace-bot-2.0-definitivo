/* === WALACE BOT 2.0 - 10 MELHORIAS DE UX, GESTOS, LARGURAS E NAVEGACAO MODERNA === */
(function () {
  if (window.__walaceUxGesturesLoaded) return;
  window.__walaceUxGesturesLoaded = true;

  var TAB_IDS = ['tLessons', 'tCards', 'tReview', 'tBackup', 'tGame'];
  var TAB_META = {
    tLessons: {
      icon: '📚',
      label: 'Lições',
      shortcuts: [
        { label: '🌱 Ir para Iniciante (A1)', act: function () { scrollToLevel('iniciante'); } },
        { label: '📘 Ir para Básico (A2)', act: function () { scrollToLevel('basico'); } },
        { label: '🚀 Ir para Intermediário (B1)', act: function () { scrollToLevel('intermediario'); } },
        { label: '📚 Abrir Vocabulário 30K', act: function () { if (window.WalaceVocab30K) window.WalaceVocab30K.open(); } }
      ]
    },
    tCards: {
      icon: '🗂️',
      label: 'Fichas',
      shortcuts: [
        { label: '🗂️ Abrir Fichas agora', act: function () { clickId('tCards'); } },
        { label: '📚 Vocabulário 30K', act: function () { if (window.WalaceVocab30K) window.WalaceVocab30K.open(); } }
      ]
    },
    tReview: {
      icon: '🧠',
      label: 'Revisão',
      shortcuts: [
        { label: '🧠 Iniciar Revisão', act: function () { clickId('tReview'); } },
        { label: '🎯 Abrir Tutor Fonético', act: function () { openTutor(); } }
      ]
    },
    tBackup: {
      icon: '💾',
      label: 'Backup',
      shortcuts: [
        { label: '💾 Abrir Backup e Dados', act: function () { clickId('tBackup'); } }
      ]
    },
    tMusic: {
      icon: '🎵',
      label: 'Músicas',
      shortcuts: [
        { label: '🎵 Abrir/Fechar Player', act: function () { clickId('tMusic'); } },
        { label: '⏯️ Tocar / Pausar', act: function () { if (window.WalaceMusicPlayer) window.WalaceMusicPlayer.togglePlay(); else clickId('tMusic'); } },
        { label: '⏭️ Próxima Música', act: function () { clickId('walaceMusicNext'); } }
      ]
    },
    tGame: {
      icon: '🎮',
      label: 'Jogos',
      shortcuts: [
        { label: '🐍 Jogar LingoGoat & Snake Pro', act: function () { clickId('tGame'); } },
        { label: '✋ Jogar Stop! Batalha de Inglês', act: function () { if (window.WalaceGamesSwitcher) window.WalaceGamesSwitcher.openStop(); else clickId('tGame'); } }
      ]
    }
  };

  var SVG_MENU = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  var SVG_SEARCH = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.65" y2="16.65"/></svg>';
  var SVG_CLOSE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';
  var SVG_PLUS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
  var SVG_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>';

  function clickId(id) {
    var el = document.getElementById(id);
    if (el) el.click();
  }

  function openTutor() {
    var link = document.querySelector('a.wlab-btn-ghost[href*="tutor"], a[href*="tutor"]');
    if (link) window.open(link.href, '_blank', 'noopener');
  }

  function scrollToLevel(key) {
    clickId('tLessons');
    setTimeout(function () {
      var hs = document.querySelectorAll('#view h2, #view h3, #view .lvl-title, #view summary');
      for (var i = 0; i < hs.length; i++) {
        var t = (hs[i].textContent || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (t.indexOf(key) !== -1) {
          hs[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
          break;
        }
      }
    }, 180);
  }

  function getCurrentTabIndex() {
    for (var i = 0; i < TAB_IDS.length; i++) {
      var el = document.getElementById(TAB_IDS[i]);
      if (el && (el.classList.contains('active') || el.classList.contains('on') || el.getAttribute('aria-selected') === 'true' || el.getAttribute('aria-pressed') === 'true')) {
        return i;
      }
    }
    return 0;
  }

  function getCurrentTabLabel() {
    var id = TAB_IDS[getCurrentTabIndex()] || 'tLessons';
    return (TAB_META[id] && TAB_META[id].label) || 'Lições';
  }

  function showToast(text) {
    var t = document.getElementById('wuxToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'wuxToast';
      t.setAttribute('role', 'status');
      t.setAttribute('aria-live', 'polite');
      document.body.appendChild(t);
    }
    t.textContent = text;
    t.classList.add('show');
    clearTimeout(t.__tm);
    t.__tm = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }

  function adjustFabGroup() {
    var fab = document.getElementById('walace-fab-group');
    if (fab) {
      fab.style.setProperty('bottom', 'calc(84px + env(safe-area-inset-bottom, 0px))', 'important');
      fab.style.setProperty('right', '14px', 'important');
      fab.style.setProperty('z-index', '9991', 'important');
      fab.style.setProperty('max-width', 'calc(100vw - 28px)', 'important');
    }
  }

  function ensureStyles() {
    if (document.getElementById('walace-ux-gestures-style')) return;
    var s = document.createElement('style');
    s.id = 'walace-ux-gestures-style';
    s.textContent = [
      '*, *::before, *::after { box-sizing: border-box; }',
      'html, body { max-width: 100% !important; overflow-x: clip !important; }',
      'body { padding-top: calc(72px + env(safe-area-inset-top, 0px)) !important; padding-bottom: calc(112px + env(safe-area-inset-bottom, 0px)) !important; }',
      'header.topbar, nav.tabs, main { width: min(100% - 24px, 1200px) !important; max-width: 1200px !important; margin-left: auto !important; margin-right: auto !important; }',
      '#view, #view > *, .card, .panel, .wlab-card, .wlab-vocab-card, .wlab-plan-vocab { max-width: 100% !important; min-width: 0 !important; }',
      '.wlab-plan-vocab, .wlab-vocab-card { width: 100% !important; margin-left: 0 !important; margin-right: 0 !important; overflow-wrap: anywhere; }',
      '#walace-fab-group { bottom: 84px !important; right: 14px !important; z-index: 9991 !important; max-width: calc(100vw - 28px) !important; flex-wrap: wrap !important; justify-content: flex-end !important; }',
      '@media (max-width: 720px) { header.topbar, nav.tabs, main { width: calc(100% - 16px) !important; } #walace-fab-group { bottom: 82px !important; right: 10px !important; } }',
      'header.topbar img.topbar-bg { display: none !important; }',
      'header.topbar { min-height: 48px !important; padding: 8px 14px !important; background: rgba(15, 23, 42, 0.92) !important; border: 1px solid rgba(56, 189, 248, 0.28) !important; border-radius: 16px !important; margin-bottom: 10px !important; transition: transform 0.24s ease, opacity 0.24s ease, padding 0.24s ease; transform-origin: top center; }',
      'body.wux-scrolled header.topbar { transform: scale(0.96); opacity: 0.8; }',
      '#wuxStickyBar { position:fixed; top:0; left:0; right:0; width:100%; z-index:9992; height:64px; padding:0 12px; background:#071226; border-bottom:1.5px solid rgba(56,189,248,0.45); display:flex; align-items:center; justify-content:space-between; gap:8px; overflow:hidden; transition:height 0.24s ease, box-shadow 0.24s ease; box-shadow:0 6px 22px rgba(2,6,23,0.55); }',
      'body.wux-scrolled #wuxStickyBar { height:54px; box-shadow:0 8px 26px rgba(2,6,23,0.7); }',
      '#wuxStickyBar .wux-sticky-bg { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:center 30%; z-index:0; pointer-events:none; }', '@media (min-width: 768px) { #wuxStickyBar .wux-sticky-bg { object-fit:contain; } }',
      '#wuxStickyBar::after { content:""; position:absolute; inset:0; z-index:1; pointer-events:none; background:linear-gradient(90deg, rgba(7,18,38,0.72) 0%, rgba(7,18,38,0.12) 22%, rgba(7,18,38,0.12) 78%, rgba(7,18,38,0.78) 100%); }',
      '#wuxStickyBar > *:not(.wux-sticky-bg) { position:relative; z-index:2; }',
      '#wuxStickyTitle { flex:1; min-width:0; display:flex; align-items:center; justify-content:flex-end; gap:8px; }',
      '#wuxStickyBadge { font-size:0.76rem; font-weight:800; padding:5px 11px; border-radius:999px; background:rgba(3,105,161,0.92); color:#ffffff; border:1px solid rgba(125,211,252,0.65); flex-shrink:0; box-shadow:0 2px 10px rgba(2,6,23,0.5); }',
      '.wux-icon-btn { min-width:44px; min-height:44px; width:44px; height:44px; flex-shrink:0; padding:0; border-radius:12px; border:1px solid rgba(56,189,248,0.4); background:#1e293b; color:#f8fafc; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; transition:transform 0.16s ease, background 0.2s ease; }',
      '.wux-icon-btn:hover { background:#0369a1; }',
      '.wux-icon-btn:active { transform:scale(0.92); }',
      '.wux-icon-btn:focus-visible, .wux-pill-btn:focus-visible, .wux-qitem:focus-visible, .wux-drawer-item:focus-visible, .wux-sheet-btn:focus-visible { outline:3px solid #38bdf8; outline-offset:2px; }',
      '@keyframes wuxPop { 0%{transform:scale(1)} 38%{transform:scale(1.14) rotate(-3deg)} 70%{transform:scale(0.95) rotate(2deg)} 100%{transform:scale(1)} }',
      'nav.tabs button, nav.tabs button img, nav.tabs button svg { transition:transform 0.22s cubic-bezier(.34,1.56,.64,1); }',
      'nav.tabs button:hover img, nav.tabs button:focus-visible img { transform:scale(1.08) translateY(-2px); }',
      '.wux-anim-pop, .wux-anim-pop img { animation:wuxPop 0.38s cubic-bezier(.34,1.56,.64,1); }',
      '#wuxPillDock { position:fixed; left:50%; bottom:calc(12px + env(safe-area-inset-bottom, 0px)); transform:translateX(-50%); z-index:9993; width:min(calc(100vw - 20px), 420px); background:rgba(15,23,42,0.97); backdrop-filter:blur(14px); border:1.5px solid rgba(56,189,248,0.48); border-radius:28px; padding:6px 8px; box-shadow:0 12px 32px rgba(2,6,23,0.62); transition:border-radius 0.26s ease, padding 0.26s ease, width 0.26s ease; overflow:visible; }',
      '#wuxPillDock.expanded { z-index:9996; border-radius:20px; padding:12px 14px; width:min(calc(100vw - 20px), 460px); }',
      '@media (min-width: 768px) { #wuxPillDock:not(.expanded) { display:none !important; } }',
      '@media (max-width: 767px) { body { padding-bottom: calc(150px + env(safe-area-inset-bottom, 0px)) !important; } }',
      '.wux-pill-bar { display:flex; align-items:center; justify-content:space-between; gap:6px; width:100%; }',
      '.wux-pill-btn { min-width:44px; min-height:44px; flex:1 1 auto; padding:0 10px; border-radius:22px; border:0; background:transparent; color:#f1f5f9; font-size:0.84rem; font-weight:700; white-space:nowrap; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:6px; transition:background 0.2s ease, transform 0.16s ease; }',
      '#wuxPillExpand { flex:0 0 44px; width:44px; padding:0; background:#0369a1; color:#ffffff; }',
      '.wux-pill-btn:hover { background:rgba(56,189,248,0.2); }',
      '#wuxPillExpand:hover { background:#0284c7; }',
      '.wux-pill-expand { display:none; flex-direction:column; gap:10px; margin-top:10px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.25); width:100%; }',
      '#wuxPillDock.expanded .wux-pill-expand { display:flex; }',
      '#wuxBottomSearch { width:100%; min-height:44px; padding:10px 14px; border-radius:12px; border:1px solid rgba(56,189,248,0.5); background:#1e293b; color:#f8fafc; font-size:0.95rem; }',
      '#wuxBottomSearch::placeholder { color:#94a3b8; }',
      '.wux-quick-grid { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px; width:100%; }',
      '.wux-qitem { min-height:44px; padding:8px 6px; border-radius:12px; border:1px solid rgba(148,163,184,0.3); background:#1e293b; color:#f8fafc; font-size:0.8rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }',
      '.wux-qitem:hover { border-color:#38bdf8; background:#0369a1; }',
      '#wuxDrawerBackdrop { position:fixed; inset:0; z-index:9997; background:rgba(2,6,23,0.72); opacity:0; pointer-events:none; transition:opacity 0.24s ease; }',
      '#wuxDrawerBackdrop.open { opacity:1; pointer-events:auto; }',
      '#wuxDrawer { position:fixed; top:0; left:0; bottom:0; width:min(84vw, 310px); z-index:9998; background:#0f172a; border-right:1px solid rgba(56,189,248,0.4); padding:18px 16px; display:flex; flex-direction:column; gap:10px; transform:translateX(-105%); visibility:hidden; pointer-events:none; transition:transform 0.26s cubic-bezier(.22,1,.36,1), visibility 0s linear 0.26s; overflow-y:auto; box-shadow:14px 0 36px rgba(0,0,0,0.6); }',
      '#wuxDrawer.open { transform:translateX(0); visibility:visible; pointer-events:auto; transition:transform 0.26s cubic-bezier(.22,1,.36,1), visibility 0s linear 0s; }',
      '.wux-drawer-head { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:0 0 12px 2px; border-bottom:1px solid rgba(148,163,184,0.22); }',
      '.wux-drawer-head strong { color:#f8fafc; font-size:1.05rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }',
      '.wux-drawer-item { width:100%; min-height:44px; padding:10px 14px; border-radius:12px; border:1px solid rgba(148,163,184,0.24); background:#1e293b; color:#f8fafc; font-weight:700; font-size:0.92rem; text-align:left; cursor:pointer; display:flex; align-items:center; gap:10px; }',
      '.wux-drawer-item:hover { border-color:#38bdf8; background:#0369a1; }',
      '#wuxSheet { position:fixed; left:50%; bottom:calc(84px + env(safe-area-inset-bottom, 0px)); transform:translateX(-50%) translateY(20px); opacity:0; pointer-events:none; z-index:9998; width:min(calc(100vw - 24px), 350px); background:#0f172a; border:1.5px solid #38bdf8; border-radius:16px; padding:14px; box-shadow:0 18px 40px rgba(0,0,0,0.65); transition:opacity 0.2s ease, transform 0.2s ease; display:flex; flex-direction:column; gap:8px; }',
      '#wuxSheet.open { opacity:1; pointer-events:auto; transform:translateX(-50%) translateY(0); }',
      '.wux-sheet-title { font-size:0.88rem; font-weight:800; color:#7dd3fc; display:flex; justify-content:space-between; align-items:center; gap:8px; }',
      '.wux-sheet-btn { width:100%; min-height:44px; padding:10px 12px; border-radius:10px; border:1px solid rgba(148,163,184,0.28); background:#1e293b; color:#f8fafc; font-weight:700; text-align:left; cursor:pointer; }',
      '.wux-sheet-btn:hover { background:#0369a1; border-color:#38bdf8; }',
      '#wuxBackHint { position:fixed; left:8px; top:50%; transform:translateY(-50%) translateX(-64px); z-index:9999; width:44px; height:44px; border-radius:999px; background:#0369a1; color:#ffffff; border:2px solid #38bdf8; display:flex; align-items:center; justify-content:center; pointer-events:none; transition:transform 0.15s ease; box-shadow:0 6px 18px rgba(0,0,0,0.45); }',
      '#wuxBackHint.show { transform:translateY(-50%) translateX(4px); }',
      '#wuxToast { position:fixed; top:66px; left:50%; transform:translateX(-50%) translateY(-10px); opacity:0; pointer-events:none; z-index:9999; background:#0369a1; color:#ffffff; padding:8px 16px; border-radius:999px; font-size:0.85rem; font-weight:700; box-shadow:0 8px 20px rgba(0,0,0,0.45); transition:opacity 0.2s ease, transform 0.2s ease; max-width:calc(100vw - 32px); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }',
      '#wuxToast.show { opacity:1; transform:translateX(-50%) translateY(0); }',
      '@media (prefers-reduced-motion: reduce) { #wuxStickyBar, #wuxDrawer, #wuxPillDock, #wuxSheet, header.topbar, nav.tabs button, nav.tabs button img { transition:none !important; animation:none !important; } }'
    ].join('\n');
    document.head.appendChild(s);
  }

  function updateStickyLabel() {
    var b = document.getElementById('wuxStickyBadge');
    if (b) b.textContent = getCurrentTabLabel();
  }

  function buildStickyTopBar() {
    if (document.getElementById('wuxStickyBar')) return;
    var bar = document.createElement('div');
    bar.id = 'wuxStickyBar';
    bar.setAttribute('aria-label', 'Barra superior compacta');
    bar.innerHTML =
      '<img class="wux-sticky-bg" src="assets/img/d19db64a2d043b.webp" alt="" aria-hidden="true">' +
      '<button type="button" class="wux-icon-btn" id="wuxMenuBtn" aria-label="Abrir menu lateral">' + SVG_MENU + '</button>' +
      '<div id="wuxStickyTitle"><span id="wuxStickyBadge">' + getCurrentTabLabel() + '</span></div>' +
      '<button type="button" class="wux-icon-btn" id="wuxTopSearchBtn" aria-label="Buscar">' + SVG_SEARCH + '</button>';
    document.body.appendChild(bar);
    document.getElementById('wuxMenuBtn').addEventListener('click', toggleDrawer);
    document.getElementById('wuxTopSearchBtn').addEventListener('click', function () {
      setPillExpanded(true, true);
    });
  }

  function buildDrawer() {
    if (document.getElementById('wuxDrawer')) return;
    var bg = document.createElement('div');
    bg.id = 'wuxDrawerBackdrop';
    var dr = document.createElement('aside');
    dr.id = 'wuxDrawer';
    dr.setAttribute('role', 'dialog');
    dr.setAttribute('aria-modal', 'true');
    dr.setAttribute('aria-label', 'Menu lateral Walace Bot');
    dr.inert = true;
    dr.innerHTML =
      '<div class="wux-drawer-head"><strong>🤖 Walace Bot 2.0</strong><button type="button" class="wux-icon-btn" id="wuxDrawerClose" aria-label="Fechar menu lateral">' + SVG_CLOSE + '</button></div>' +
      '<button type="button" class="wux-drawer-item" data-act="tLessons">📚 Lições & Plano de Estudo</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tCards">🗂️ Fichas de Estudo</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tReview">🧠 Revisão Inteligente</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tMusic">🎵 Player de Músicas</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tGame">🎮 Jogos (Snake + Stop!)</button>' +
      '<button type="button" class="wux-drawer-item" data-act="vocab30k">📖 Vocabulário 30K</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tutor">🎯 Tutor Fonético IA</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tBackup">💾 Backup e Progresso</button>';
    document.body.appendChild(bg);
    document.body.appendChild(dr);

    bg.addEventListener('click', closeDrawer);
    document.getElementById('wuxDrawerClose').addEventListener('click', closeDrawer);
    dr.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('.wux-drawer-item') : null;
      if (!btn) return;
      var act = btn.getAttribute('data-act');
      closeDrawer();
      if (act === 'vocab30k') { if (window.WalaceVocab30K) window.WalaceVocab30K.open(); }
      else if (act === 'tutor') { openTutor(); }
      else { clickId(act); setTimeout(updateStickyLabel, 80); }
    });
  }

  function openDrawer() {
    var bg = document.getElementById('wuxDrawerBackdrop');
    var dr = document.getElementById('wuxDrawer');
    if (bg) bg.classList.add('open');
    if (dr) { dr.inert = false; dr.classList.add('open'); }
  }

  function closeDrawer() {
    var bg = document.getElementById('wuxDrawerBackdrop');
    var dr = document.getElementById('wuxDrawer');
    if (bg) bg.classList.remove('open');
    if (dr) { dr.classList.remove('open'); dr.inert = true; }
  }

  function toggleDrawer() {
    var dr = document.getElementById('wuxDrawer');
    if (dr && dr.classList.contains('open')) closeDrawer(); else openDrawer();
  }

  function runBottomSearch(val) {
    var q = String(val || '').trim();
    if (!q) return;
    var labSearch = document.getElementById('wlab-lesson-search');
    if (labSearch) {
      labSearch.value = q;
      labSearch.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (window.WalaceVocab30K) {
      window.WalaceVocab30K.open();
      setTimeout(function () {
        var inp = document.getElementById('v30kSearch');
        if (inp) {
          inp.value = q;
          inp.dispatchEvent(new Event('input', { bubbles: true }));
        }
      }, 160);
    }
  }

  function setPillExpanded(open, focusSearch) {
    var dock = document.getElementById('wuxPillDock');
    var expandBtn = document.getElementById('wuxPillExpand');
    if (!dock || !expandBtn) return;
    dock.classList.toggle('expanded', !!open);
    expandBtn.innerHTML = open ? SVG_CLOSE : SVG_PLUS;
    expandBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && focusSearch) {
      var inp = document.getElementById('wuxBottomSearch');
      if (inp) setTimeout(function () { inp.focus(); }, 100);
    }
  }

  function buildFloatingPill() {
    if (document.getElementById('wuxPillDock')) return;
    var dock = document.createElement('nav');
    dock.id = 'wuxPillDock';
    dock.setAttribute('aria-label', 'Barra flutuante rápida');
    dock.innerHTML =
      '<div class="wux-pill-bar">' +
        '<button type="button" class="wux-pill-btn" id="wuxPillMenu" aria-label="Menu lateral">' + SVG_MENU + '<span>Menu</span></button>' +
        '<button type="button" class="wux-pill-btn" id="wuxPillSearchToggle" aria-label="Busca e atalhos">' + SVG_SEARCH + '<span>Buscar</span></button>' +
        '<button type="button" class="wux-pill-btn" id="wuxPillVocab" aria-label="Vocabulário 30K">📚 <span>30K</span></button>' +
        '<button type="button" class="wux-pill-btn" id="wuxPillExpand" aria-label="Expandir menu rápido" aria-expanded="false">' + SVG_PLUS + '</button>' +
      '</div>' +
      '<div class="wux-pill-expand">' +
        '<input type="search" id="wuxBottomSearch" placeholder="🔎 Buscar lição ou palavra nos 30K (Enter)..." aria-label="Buscar lição ou palavra nos 30K" />' +
        '<div class="wux-quick-grid">' +
          '<button type="button" class="wux-qitem" data-go="tLessons">📚 Lições</button>' +
          '<button type="button" class="wux-qitem" data-go="tCards">🗂️ Fichas</button>' +
          '<button type="button" class="wux-qitem" data-go="tReview">🧠 Revisão</button>' +
          '<button type="button" class="wux-qitem" data-go="tMusic">🎵 Músicas</button>' +
          '<button type="button" class="wux-qitem" data-go="tGame">🎮 Jogos</button>' +
          '<button type="button" class="wux-qitem" data-go="stop">✋ Stop!</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(dock);

    document.getElementById('wuxPillMenu').addEventListener('click', toggleDrawer);
    document.getElementById('wuxPillSearchToggle').addEventListener('click', function () {
      var isOpen = dock.classList.contains('expanded');
      setPillExpanded(!isOpen, !isOpen);
    });
    document.getElementById('wuxPillVocab').addEventListener('click', function () {
      if (window.WalaceVocab30K) window.WalaceVocab30K.open();
    });
    document.getElementById('wuxPillExpand').addEventListener('click', function () {
      setPillExpanded(!dock.classList.contains('expanded'), false);
    });

    var searchInp = document.getElementById('wuxBottomSearch');
    searchInp.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        setPillExpanded(false, false);
        runBottomSearch(searchInp.value);
      }
    });

    dock.addEventListener('click', function (ev) {
      var q = ev.target && ev.target.closest ? ev.target.closest('.wux-qitem') : null;
      if (!q) return;
      var go = q.getAttribute('data-go');
      setPillExpanded(false, false);
      if (go === 'stop') {
        if (window.WalaceGamesSwitcher) window.WalaceGamesSwitcher.openStop(); else clickId('tGame');
      } else {
        clickId(go);
      }
      setTimeout(updateStickyLabel, 80);
    });
  }

  function openShortcutSheet(tabId) {
    var meta = TAB_META[tabId];
    if (!meta) return;
    var sheet = document.getElementById('wuxSheet');
    if (!sheet) {
      sheet = document.createElement('div');
      sheet.id = 'wuxSheet';
      sheet.setAttribute('role', 'dialog');
      sheet.setAttribute('aria-modal', 'true');
      document.body.appendChild(sheet);
    }
    sheet.innerHTML =
      '<div class="wux-sheet-title"><span>' + meta.icon + ' Atalhos — ' + meta.label + '</span>' +
      '<button type="button" class="wux-icon-btn" id="wuxSheetClose" aria-label="Fechar atalhos">' + SVG_CLOSE + '</button></div>';
    meta.shortcuts.forEach(function (sc) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'wux-sheet-btn';
      b.textContent = sc.label;
      b.addEventListener('click', function () {
        sheet.classList.remove('open');
        sc.act();
      });
      sheet.appendChild(b);
    });
    document.getElementById('wuxSheetClose').addEventListener('click', function () { sheet.classList.remove('open'); });
    sheet.classList.add('open');
  }

  function bindTabAnimationsAndLongPress() {
    TAB_IDS.forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn || btn.getAttribute('data-wux-bound') === '1') return;
      btn.setAttribute('data-wux-bound', '1');

      var pressTimer = null;
      var longPressed = false;

      btn.addEventListener('click', function (ev) {
        if (longPressed) {
          ev.preventDefault();
          ev.stopPropagation();
          longPressed = false;
          return;
        }
        btn.classList.remove('wux-anim-pop');
        if (window.innerWidth <= 768) {
          setTimeout(function () {
            var v = document.getElementById('view');
            if (v && typeof v.scrollIntoView === 'function') {
              v.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            }, 90);
        }  
        void btn.offsetWidth;
        btn.classList.add('wux-anim-pop');
        setTimeout(updateStickyLabel, 80);
      });

      function startHold() {
        longPressed = false;
        clearTimeout(pressTimer);
        pressTimer = setTimeout(function () {
          longPressed = true;
          openShortcutSheet(id);
        }, 450);
      }
      function cancelHold() { clearTimeout(pressTimer); }

      btn.addEventListener('touchstart', startHold, { passive: true });
      btn.addEventListener('touchend', cancelHold);
      btn.addEventListener('touchmove', cancelHold);
      btn.addEventListener('mousedown', startHold);
      btn.addEventListener('mouseup', cancelHold);
      btn.addEventListener('mouseleave', cancelHold);
      btn.addEventListener('contextmenu', function (ev) {
        ev.preventDefault();
        openShortcutSheet(id);
      });
    });
  }

  function performSmartBack() {
    var sheet = document.getElementById('wuxSheet');
    if (sheet && sheet.classList.contains('open')) { sheet.classList.remove('open'); return true; }
    var dr = document.getElementById('wuxDrawer');
    if (dr && dr.classList.contains('open')) { closeDrawer(); return true; }
    var dock = document.getElementById('wuxPillDock');
    if (dock && dock.classList.contains('expanded')) { setPillExpanded(false, false); return true; }
    var v30 = document.getElementById('walaceVocab30kModal');
    if (v30 && v30.classList.contains('open')) { v30.classList.remove('open'); return true; }
    var chat = document.getElementById('walace-chat-panel');
    if (chat && window.getComputedStyle(chat).display !== 'none') {
      var cBtn = chat.querySelector('.wc-close');
      if (cBtn) { cBtn.click(); return true; }
    }
    var backBtn = document.querySelector('#view button[id*="back" i], #view button[class*="back" i], #view .btn-voltar');
    if (backBtn) { backBtn.click(); return true; }
    var cur = getCurrentTabIndex();
    if (cur > 0) {
      clickId(TAB_IDS[cur - 1]);
      setTimeout(function () {
        updateStickyLabel();
        showToast('◀ ' + getCurrentTabLabel());
      }, 60);
      return true;
    }
    return false;
  }

  function bindSwipeGestures() {
    if (document.getElementById('wuxBackHint')) return;
    var hint = document.createElement('div');
    hint.id = 'wuxBackHint';
    hint.innerHTML = SVG_BACK;
    document.body.appendChild(hint);

    var sx = 0, sy = 0, active = false, fromEdge = false;
    document.addEventListener('touchstart', function (ev) {
      if (!ev.touches || ev.touches.length !== 1) return;
      var target = ev.target;
      if (target && target.closest && target.closest('.embedded-game-wrap, #walace-chat-panel, #walaceVocab30kModal, #wlab-modal, #wuxDrawer, input, textarea, select')) {
        active = false;
        return;
      }
      sx = ev.touches[0].clientX;
      sy = ev.touches[0].clientY;
      fromEdge = sx < 44;
      active = true;
    }, { passive: true });

    document.addEventListener('touchmove', function (ev) {
      if (!active || !ev.touches || ev.touches.length !== 1) return;
      var dx = ev.touches[0].clientX - sx;
      var dy = Math.abs(ev.touches[0].clientY - sy);
      if (dx > 48 && dy < 45 && (fromEdge || dx > 90)) {
        hint.classList.add('show');
      } else {
        hint.classList.remove('show');
      }
    }, { passive: true });

    document.addEventListener('touchend', function (ev) {
      hint.classList.remove('show');
      if (!active || !ev.changedTouches || ev.changedTouches.length !== 1) return;
      active = false;
      var dx = ev.changedTouches[0].clientX - sx;
      var dy = Math.abs(ev.changedTouches[0].clientY - sy);
      if (dy > 60 || Math.abs(dx) < 70) return;

      if (dx > 0) {
        if (fromEdge || document.querySelector('#walaceVocab30kModal.open, #wuxDrawer.open, #wuxSheet.open, #wuxPillDock.expanded')) {
          performSmartBack();
        } else {
          var prevIdx = Math.max(0, getCurrentTabIndex() - 1);
          if (prevIdx !== getCurrentTabIndex()) {
            clickId(TAB_IDS[prevIdx]);
            setTimeout(function () {
              updateStickyLabel();
              showToast('◀ ' + getCurrentTabLabel());
            }, 60);
          } else {
            performSmartBack();
          }
        }
      } else {
        var nextIdx = Math.min(TAB_IDS.length - 1, getCurrentTabIndex() + 1);
        if (nextIdx !== getCurrentTabIndex()) {
          clickId(TAB_IDS[nextIdx]);
          setTimeout(function () {
            updateStickyLabel();
            showToast(getCurrentTabLabel() + ' ▶');
          }, 60);
        }
      }
    }, { passive: true });
  }

  function bindScrollCollapse() {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY || document.documentElement.scrollTop || 0;
        document.body.classList.toggle('wux-scrolled', y > 100);
        ticking = false;
      });
    }, { passive: true });
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      closeDrawer();
      var sh = document.getElementById('wuxSheet');
      if (sh) sh.classList.remove('open');
      setPillExpanded(false, false);
    }
  });

  function init() {
    ensureStyles();
    buildStickyTopBar();
    buildDrawer();
    buildFloatingPill();
    bindTabAnimationsAndLongPress();
    bindSwipeGestures();
    bindScrollCollapse();
    updateStickyLabel();
    adjustFabGroup();
    setTimeout(adjustFabGroup, 800);
    setTimeout(adjustFabGroup, 2000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
