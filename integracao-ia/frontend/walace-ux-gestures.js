/* === WALACE BOT 2.0 - 10 MELHORIAS DE UX, GESTOS E NAVEGACAO MODERNA === */
(function () {
  if (window.__walaceUxGesturesLoaded) return;
  window.__walaceUxGesturesLoaded = true;

  var TAB_IDS = ['tLes', 'tCard', 'tRev', 'tBak', 'tMus', 'tGame'];
  var TAB_META = {
    tLes:  { icon: '📚', label: 'Lições',   shortcuts: [
      { label: '🌱 Ir para Iniciante (A1)', act: function () { scrollToLevel('iniciante'); } },
      { label: '🚀 Ir para Intermediário (B1)', act: function () { scrollToLevel('intermediario'); } },
      { label: '📚 Abrir Vocabulário 30K', act: function () { if (window.WalaceVocab30K) window.WalaceVocab30K.open(); } }
    ]},
    tCard: { icon: '🗂️', label: 'Fichas',   shortcuts: [
      { label: '🗂️ Abrir Fichas agora', act: function () { clickId('tCard'); } },
      { label: '📚 Vocabulário 30K', act: function () { if (window.WalaceVocab30K) window.WalaceVocab30K.open(); } }
    ]},
    tRev:  { icon: '🧠', label: 'Revisão',  shortcuts: [
      { label: '🧠 Iniciar Revisão', act: function () { clickId('tRev'); } },
      { label: '🎯 Abrir Tutor Fonético', act: function () { openTutor(); } }
    ]},
    tBak:  { icon: '💾', label: 'Backup',   shortcuts: [
      { label: '💾 Abrir Backup e Dados', act: function () { clickId('tBak'); } }
    ]},
    tMus:  { icon: '🎵', label: 'Músicas',  shortcuts: [
      { label: '🎵 Abrir/Fechar Player', act: function () { clickId('tMus'); } },
      { label: '⏯️ Tocar / Pausar', act: function () { clickId('walaceMusicPlay'); } },
      { label: '⏭️ Próxima Música', act: function () { clickId('walaceMusicNext'); } }
    ]},
    tGame: { icon: '🎮', label: 'Jogos',    shortcuts: [
      { label: '🐍 Jogar LingoGoat & Snake Pro', act: function () { clickId('tGame'); } },
      { label: '✋ Jogar Stop! Batalha de Inglês', act: function () { if (window.WalaceGamesSwitcher) window.WalaceGamesSwitcher.openStop(); else clickId('tGame'); } }
    ]}
  };

  function clickId(id) {
    var el = document.getElementById(id);
    if (el) el.click();
  }

  function openTutor() {
    var link = document.querySelector('a.wlab-btn-ghost[href*="tutor"]');
    if (link) window.open(link.href, '_blank', 'noopener');
  }

  function scrollToLevel(key) {
    clickId('tLes');
    setTimeout(function () {
      var hs = document.querySelectorAll('#view h2, #view h3');
      for (var i = 0; i < hs.length; i++) {
        var t = (hs[i].textContent || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (t.indexOf(key) !== -1) {
          hs[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
          break;
        }
      }
    }, 150);
  }

  function getCurrentTabIndex() {
    for (var i = 0; i < TAB_IDS.length; i++) {
      var el = document.getElementById(TAB_IDS[i]);
      if (el && (el.classList.contains('active') || el.getAttribute('aria-selected') === 'true' || el.getAttribute('aria-pressed') === 'true')) {
        return i;
      }
    }
    return 0;
  }

  function getCurrentTabLabel() {
    var id = TAB_IDS[getCurrentTabIndex()] || 'tLes';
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

  function ensureStyles() {
    if (document.getElementById('walace-ux-gestures-style')) return;
    var s = document.createElement('style');
    s.id = 'walace-ux-gestures-style';
    s.textContent = [
      'header.topbar { transition: transform 0.25s ease, opacity 0.25s ease, max-height 0.25s ease; }',
      'body.wux-scrolled header.topbar { transform: scale(0.96); opacity: 0.92; }',
      '#wuxStickyBar { position:fixed; top:0; left:0; right:0; z-index:9990; height:54px; padding:0 12px; background:rgba(15,23,42,0.94); backdrop-filter:blur(12px); border-bottom:1px solid rgba(56,189,248,0.3); display:flex; align-items:center; justify-content:space-between; gap:10px; transform:translateY(-110%); transition:transform 0.26s cubic-bezier(.22,1,.36,1); box-shadow:0 6px 20px rgba(2,6,23,0.45); }',
      'body.wux-scrolled #wuxStickyBar { transform:translateY(0); }',
      '#wuxStickyTitle { font-size:0.96rem; font-weight:800; color:#f8fafc; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; display:flex; align-items:center; gap:8px; }',
      '#wuxStickyBadge { font-size:0.75rem; font-weight:700; padding:3px 9px; border-radius:999px; background:#0369a1; color:#fff; }',
      '.wux-icon-btn { min-width:44px; min-height:44px; border-radius:12px; border:1px solid rgba(56,189,248,0.35); background:rgba(30,41,59,0.9); color:#f8fafc; font-size:1.15rem; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; transition:transform 0.16s ease, background 0.2s ease; }',
      '.wux-icon-btn:active { transform:scale(0.92); }',
      '@keyframes wuxPop { 0%{transform:scale(1)} 40%{transform:scale(1.18) rotate(-4deg)} 70%{transform:scale(0.95) rotate(2deg)} 100%{transform:scale(1)} }',
      '.tabs button img, .tabs button svg { transition:transform 0.22s cubic-bezier(.34,1.56,.64,1); }',
      '.tabs button:hover img, .tabs button:focus-visible img { transform:scale(1.08) translateY(-2px); }',
      '.wux-anim-pop { animation:wuxPop 0.36s cubic-bezier(.34,1.56,.64,1); }',
      'body { padding-bottom: 92px !important; }',
      '#walace-fab-group { bottom: 78px !important; }',
      '#wuxPillDock { position:fixed; left:50%; bottom:12px; transform:translateX(-50%); z-index:9992; width:min(94vw,430px); background:rgba(15,23,42,0.95); backdrop-filter:blur(14px); border:1.5px solid rgba(56,189,248,0.42); border-radius:999px; padding:6px 8px; box-shadow:0 12px 32px rgba(2,6,23,0.62); transition:border-radius 0.28s ease, padding 0.28s ease, width 0.28s ease; }',
      '#wuxPillDock.expanded { border-radius:22px; padding:12px; width:min(95vw,460px); }',
      '.wux-pill-bar { display:flex; align-items:center; justify-content:space-between; gap:6px; }',
      '.wux-pill-btn { min-width:44px; min-height:44px; flex:1; border-radius:999px; border:0; background:transparent; color:#e2e8f0; font-size:0.8rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; gap:5px; transition:background 0.2s ease, transform 0.16s ease; }',
      '.wux-pill-btn:hover { background:rgba(56,189,248,0.16); }',
      '.wux-pill-btn.active { background:#0369a1; color:#fff; }',
      '.wux-pill-expand { display:none; flex-direction:column; gap:10px; margin-top:10px; padding-top:10px; border-top:1px solid rgba(148,163,184,0.22); }',
      '#wuxPillDock.expanded .wux-pill-expand { display:flex; }',
      '#wuxBottomSearch { width:100%; min-height:44px; padding:10px 14px; border-radius:12px; border:1px solid rgba(56,189,248,0.45); background:#1e293b; color:#f8fafc; font-size:0.95rem; box-sizing:border-box; }',
      '.wux-quick-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }',
      '.wux-qitem { min-height:44px; padding:8px 6px; border-radius:12px; border:1px solid rgba(148,163,184,0.28); background:#1e293b; color:#f8fafc; font-size:0.8rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:5px; }',
      '.wux-qitem:hover { border-color:#38bdf8; background:#0369a1; }',
      '#wuxDrawerBackdrop { position:fixed; inset:0; z-index:9994; background:rgba(2,6,23,0.72); opacity:0; pointer-events:none; transition:opacity 0.24s ease; }',
      '#wuxDrawerBackdrop.open { opacity:1; pointer-events:auto; }',
      '#wuxDrawer { position:fixed; top:0; left:0; bottom:0; width:min(82vw,310px); z-index:9995; background:#0f172a; border-right:1px solid rgba(56,189,248,0.35); padding:16px; display:flex; flex-direction:column; gap:10px; transform:translateX(-105%); transition:transform 0.26s cubic-bezier(.22,1,.36,1); overflow-y:auto; box-shadow:14px 0 36px rgba(0,0,0,0.6); }',
      '#wuxDrawer.open { transform:translateX(0); }',
      '.wux-drawer-head { display:flex; align-items:center; justify-content:space-between; padding-bottom:10px; border-bottom:1px solid rgba(148,163,184,0.2); }',
      '.wux-drawer-head strong { color:#f8fafc; font-size:1.05rem; }',
      '.wux-drawer-item { min-height:44px; padding:10px 14px; border-radius:12px; border:1px solid rgba(148,163,184,0.22); background:#1e293b; color:#f8fafc; font-weight:700; font-size:0.92rem; text-align:left; cursor:pointer; display:flex; align-items:center; gap:10px; }',
      '.wux-drawer-item:hover { border-color:#38bdf8; background:#0369a1; }',
      '#wuxSheet { position:fixed; left:50%; bottom:84px; transform:translateX(-50%) translateY(20px); opacity:0; pointer-events:none; z-index:9996; width:min(92vw,340px); background:#0f172a; border:1.5px solid #38bdf8; border-radius:16px; padding:12px; box-shadow:0 18px 40px rgba(0,0,0,0.65); transition:opacity 0.2s ease, transform 0.2s ease; display:flex; flex-direction:column; gap:8px; }',
      '#wuxSheet.open { opacity:1; pointer-events:auto; transform:translateX(-50%) translateY(0); }',
      '.wux-sheet-title { font-size:0.85rem; font-weight:800; color:#7dd3fc; display:flex; justify-content:space-between; align-items:center; }',
      '.wux-sheet-btn { min-height:44px; padding:10px 12px; border-radius:10px; border:1px solid rgba(148,163,184,0.28); background:#1e293b; color:#f8fafc; font-weight:700; text-align:left; cursor:pointer; }',
      '.wux-sheet-btn:hover { background:#0369a1; border-color:#38bdf8; }',
      '#wuxBackHint { position:fixed; left:8px; top:50%; transform:translateY(-50%) translateX(-60px); z-index:9997; width:44px; height:44px; border-radius:999px; background:#0369a1; color:#fff; border:2px solid #38bdf8; display:flex; align-items:center; justify-content:center; font-size:1.2rem; font-weight:800; pointer-events:none; transition:transform 0.15s ease; box-shadow:0 6px 18px rgba(0,0,0,0.45); }',
      '#wuxBackHint.show { transform:translateY(-50%) translateX(4px); }',
      '#wuxToast { position:fixed; top:64px; left:50%; transform:translateX(-50%) translateY(-10px); opacity:0; pointer-events:none; z-index:9998; background:#0369a1; color:#fff; padding:8px 16px; border-radius:999px; font-size:0.85rem; font-weight:700; box-shadow:0 8px 20px rgba(0,0,0,0.45); transition:opacity 0.2s ease, transform 0.2s ease; }',
      '#wuxToast.show { opacity:1; transform:translateX(-50%) translateY(0); }',
      '@media (prefers-reduced-motion: reduce) { #wuxStickyBar, #wuxDrawer, #wuxPillDock, #wuxSheet, header.topbar, .tabs button img { transition:none !important; animation:none !important; } }'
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
      '<button type="button" class="wux-icon-btn" id="wuxMenuBtn" aria-label="Abrir menu lateral">☰</button>' +
      '<div id="wuxStickyTitle"><span>🤖 Walace Bot 2.0</span><span id="wuxStickyBadge">' + getCurrentTabLabel() + '</span></div>' +
      '<button type="button" class="wux-icon-btn" id="wuxTopSearchBtn" aria-label="Buscar">🔎</button>';
    document.body.appendChild(bar);
    document.getElementById('wuxMenuBtn').addEventListener('click', toggleDrawer);
    document.getElementById('wuxTopSearchBtn').addEventListener('click', function () {
      var dock = document.getElementById('wuxPillDock');
      if (dock) {
        dock.classList.add('expanded');
        var inp = document.getElementById('wuxBottomSearch');
        if (inp) setTimeout(function () { inp.focus(); }, 100);
      }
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
    dr.innerHTML =
      '<div class="wux-drawer-head"><strong>🤖 Walace Bot 2.0</strong><button type="button" class="wux-icon-btn" id="wuxDrawerClose" aria-label="Fechar menu lateral">×</button></div>' +
      '<button type="button" class="wux-drawer-item" data-act="tLes">📚 Lições & Plano de Estudo</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tCard">🗂️ Fichas de Estudo</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tRev">🧠 Revisão Inteligente</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tMus">🎵 Player de Músicas</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tGame">🎮 Jogos (Snake + Stop!)</button>' +
      '<button type="button" class="wux-drawer-item" data-act="vocab30k">📖 Vocabulário 30K</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tutor">🎯 Tutor Fonético IA</button>' +
      '<button type="button" class="wux-drawer-item" data-act="tBak">💾 Backup e Progresso</button>';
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
      else { clickId(act); updateStickyLabel(); }
    });
  }

  function openDrawer() {
    var bg = document.getElementById('wuxDrawerBackdrop');
    var dr = document.getElementById('wuxDrawer');
    if (bg) bg.classList.add('open');
    if (dr) dr.classList.add('open');
  }

  function closeDrawer() {
    var bg = document.getElementById('wuxDrawerBackdrop');
    var dr = document.getElementById('wuxDrawer');
    if (bg) bg.classList.remove('open');
    if (dr) dr.classList.remove('open');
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
      }, 150);
    }
  }

  function buildFloatingPill() {
    if (document.getElementById('wuxPillDock')) return;
    var dock = document.createElement('nav');
    dock.id = 'wuxPillDock';
    dock.setAttribute('aria-label', 'Barra flutuante rápida');
    dock.innerHTML =
      '<div class="wux-pill-bar">' +
        '<button type="button" class="wux-pill-btn" id="wuxPillMenu" aria-label="Menu lateral">☰ Menu</button>' +
        '<button type="button" class="wux-pill-btn" id="wuxPillSearchToggle" aria-label="Busca e atalhos">🔎 Buscar</button>' +
        '<button type="button" class="wux-pill-btn" id="wuxPillVocab" aria-label="Vocabulário 30K">📚 30K</button>' +
        '<button type="button" class="wux-pill-btn" id="wuxPillExpand" aria-label="Expandir menu rápido" aria-expanded="false">＋</button>' +
      '</div>' +
      '<div class="wux-pill-expand">' +
        '<input type="search" id="wuxBottomSearch" placeholder="🔎 Buscar lição ou palavra nos 30K (Enter)..." aria-label="Buscar lição ou palavra nos 30K" />' +
        '<div class="wux-quick-grid">' +
          '<button type="button" class="wux-qitem" data-go="tLes">📚 Lições</button>' +
          '<button type="button" class="wux-qitem" data-go="tCard">🗂️ Fichas</button>' +
          '<button type="button" class="wux-qitem" data-go="tRev">🧠 Revisão</button>' +
          '<button type="button" class="wux-qitem" data-go="tMus">🎵 Músicas</button>' +
          '<button type="button" class="wux-qitem" data-go="tGame">🎮 Jogos</button>' +
          '<button type="button" class="wux-qitem" data-go="stop">✋ Stop!</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(dock);

    var expandBtn = document.getElementById('wuxPillExpand');
    function toggleExpand(focusSearch) {
      var isOpen = dock.classList.toggle('expanded');
      expandBtn.textContent = isOpen ? '✕' : '＋';
      expandBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen && focusSearch) {
        var inp = document.getElementById('wuxBottomSearch');
        if (inp) setTimeout(function () { inp.focus(); }, 100);
      }
    }

    document.getElementById('wuxPillMenu').addEventListener('click', toggleDrawer);
    document.getElementById('wuxPillSearchToggle').addEventListener('click', function () { toggleExpand(true); });
    document.getElementById('wuxPillVocab').addEventListener('click', function () { if (window.WalaceVocab30K) window.WalaceVocab30K.open(); });
    expandBtn.addEventListener('click', function () { toggleExpand(false); });

    var searchInp = document.getElementById('wuxBottomSearch');
    searchInp.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        dock.classList.remove('expanded');
        expandBtn.textContent = '＋';
        runBottomSearch(searchInp.value);
      }
    });

    dock.addEventListener('click', function (ev) {
      var q = ev.target && ev.target.closest ? ev.target.closest('.wux-qitem') : null;
      if (!q) return;
      var go = q.getAttribute('data-go');
      dock.classList.remove('expanded');
      expandBtn.textContent = '＋';
      if (go === 'stop') {
        if (window.WalaceGamesSwitcher) window.WalaceGamesSwitcher.openStop(); else clickId('tGame');
      } else {
        clickId(go);
      }
      updateStickyLabel();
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
      '<button type="button" class="wux-icon-btn" id="wuxSheetClose" aria-label="Fechar atalhos">×</button></div>';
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
        }, 480);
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
      updateStickyLabel();
      showToast('◀ ' + getCurrentTabLabel());
      return true;
    }
    return false;
  }

  function bindSwipeGestures() {
    var hint = document.createElement('div');
    hint.id = 'wuxBackHint';
    hint.textContent = '‹';
    document.body.appendChild(hint);

    var sx = 0, sy = 0, active = false, fromEdge = false;
    document.addEventListener('touchstart', function (ev) {
      if (!ev.touches || ev.touches.length !== 1) return;
      var target = ev.target;
      if (target && target.closest && target.closest('.embedded-game-wrap, input, textarea, select')) {
        active = false;
        return;
      }
      sx = ev.touches[0].clientX;
      sy = ev.touches[0].clientY;
      fromEdge = sx < 42;
      active = true;
    }, { passive: true });

    document.addEventListener('touchmove', function (ev) {
      if (!active || !ev.touches || ev.touches.length !== 1) return;
      var dx = ev.touches[0].clientX - sx;
      var dy = Math.abs(ev.touches[0].clientY - sy);
      if (dx > 50 && dy < 45 && (fromEdge || dx > 95)) {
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
      if (dy > 60 || Math.abs(dx) < 75) return;

      if (dx > 0) {
        if (fromEdge || document.querySelector('#walaceVocab30kModal.open, #wuxDrawer.open, #wuxSheet.open')) {
          performSmartBack();
        } else {
          var prevIdx = Math.max(0, getCurrentTabIndex() - 1);
          if (prevIdx !== getCurrentTabIndex()) {
            clickId(TAB_IDS[prevIdx]);
            updateStickyLabel();
            showToast('◀ ' + getCurrentTabLabel());
          } else {
            performSmartBack();
          }
        }
      } else {
        var nextIdx = Math.min(TAB_IDS.length - 1, getCurrentTabIndex() + 1);
        if (nextIdx !== getCurrentTabIndex()) {
          clickId(TAB_IDS[nextIdx]);
          updateStickyLabel();
          showToast(getCurrentTabLabel() + ' ▶');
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
        document.body.classList.toggle('wux-scrolled', y > 110);
        ticking = false;
      });
    }, { passive: true });
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      closeDrawer();
      var sh = document.getElementById('wuxSheet');
      if (sh) sh.classList.remove('open');
      var dk = document.getElementById('wuxPillDock');
      if (dk) dk.classList.remove('expanded');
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
