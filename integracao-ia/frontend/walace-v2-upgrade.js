(function () {
  "use strict";

  const NEURO_KEY = "walace_neuro_focus_v1";
  const ENTRADA_SESSION_KEY = "walace_entrada_done_v1";
  const BANNER_SRC = "assets/img/d19db64a2d043b.webp";
  const BANNER_FALLBACK_SRC = "assets/img/d19db64a2d043b.webp";
  const MUSIC_TRACKS = [
    { title: "Aprendendo o ABC", src: "assets/catch_the_rhythm_high.mp3" },
    { title: "Os Três Porquinhos", src: "assets/home_built_of_bricks.mp3" }
  ];

  let pauseTimer = null;
  let globalMuted = false;

  function normalizeText(text) {
    return String(text || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function isNeuroFocus() {
    try {
      return localStorage.getItem(NEURO_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function syncFocusStreakButton(forceEnabled) {
    const enabled = typeof forceEnabled === "boolean" ? forceEnabled : isNeuroFocus();
    const host = document.getElementById("wlab-streak-bar");
    let btn = document.getElementById("btnFocusStreakToggle");
    if (!host) {
      if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
      return;
    }
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btnFocusStreakToggle";
      btn.className = "walace-focus-streak-btn";
      btn.addEventListener("click", () => {
        setNeuroFocus(!isNeuroFocus());
      });
      host.appendChild(btn);
    }
    btn.hidden = !enabled;
    btn.setAttribute("aria-pressed", enabled ? "true" : "false");
    btn.textContent = enabled ? "🧘 Modo Foco: Ativo (Desativar)" : "🧘 Modo Foco";
  }

  function setNeuroFocus(enabled) {
    try {
      localStorage.setItem(NEURO_KEY, enabled ? "1" : "0");
    } catch (_) {}
    document.body.classList.toggle("walace-neuro-focus", enabled);
    document.body.dataset.motion = enabled ? "none" : "full";
    if (enabled) {
      if (window.WalaceMusicPlayer && typeof window.WalaceMusicPlayer.pause === "function") {
        window.WalaceMusicPlayer.pause();
      }
      document.querySelectorAll("audio, video").forEach((m) => {
        if (!m.paused) m.pause();
      });
      if (window.WalaceRobotBridge) {
        window.WalaceRobotBridge.setPose("idle", { calm: true });
      }
    }
    syncFocusStreakButton(enabled);
  }

  function injectRouterStyles() {
    if (document.getElementById("walace-router-styles")) return;
    const style = document.createElement("style");
    style.id = "walace-router-styles";
    style.textContent = [
      ".walace-voice-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid rgba(56,189,248,.45);background:linear-gradient(135deg,rgba(14,165,233,.18),rgba(99,102,241,.22));color:inherit;font:600 13px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;transition:transform .15s ease,box-shadow .15s ease,border-color .15s ease}",
      ".walace-voice-btn:hover{border-color:rgba(56,189,248,.85);box-shadow:0 0 0 2px rgba(56,189,248,.2)}",
      ".walace-voice-btn.is-listening{background:linear-gradient(135deg,#0284c7,#4f46e5);color:#fff;border-color:#7dd3fc;box-shadow:0 0 0 3px rgba(56,189,248,.35)}",
      "body.walace-neuro-focus .walace-voice-btn,body.walace-neuro-focus #walaceRouteToast,body.walace-neuro-focus #walaceMusicPanel{transition:none!important;animation:none!important}",
      ".walace-focus-streak-btn{display:inline-flex;align-items:center;gap:6px;margin-left:auto;padding:4px 10px;border-radius:999px;border:1px solid rgba(56,189,248,.55);background:rgba(14,165,233,.18);color:inherit;font:700 12px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;position:relative;z-index:2;pointer-events:auto}",
      ".walace-focus-streak-btn[hidden]{display:none!important}",
      ".walace-focus-streak-btn:hover{background:rgba(14,165,233,.3)}",
      "#walaceRouteToast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%) translateY(12px);z-index:99999;max-width:min(92vw,420px);padding:10px 16px;border-radius:12px;background:rgba(15,23,42,.94);color:#f8fafc;border:1px solid rgba(56,189,248,.45);box-shadow:0 10px 28px rgba(0,0,0,.35);font:500 13px/1.35 system-ui,-apple-system,sans-serif;opacity:0;pointer-events:none;transition:opacity .2s ease,transform .2s ease}",
      "#walaceRouteToast.is-visible{opacity:1;transform:translateX(-50%) translateY(0)}",
      "#walaceRouteToast.is-warn{border-color:rgba(251,191,36,.6)}",
      ".entrada-voice-row{margin:12px 0 6px;display:flex;flex-direction:column;gap:6px;align-items:center}",
      ".entrada-voice-hint{font-size:12px;opacity:.82;margin:0;text-align:center}",
      "#walaceMusicPanel{position:relative;max-width:720px;width:100%;margin:10px auto;box-sizing:border-box;padding:14px;border-radius:16px;background:rgba(15,23,42,.96);color:#f8fafc;border:1px solid rgba(148,163,184,.35);box-shadow:0 18px 42px rgba(0,0,0,.45);backdrop-filter:blur(10px);font:500 14px/1.35 system-ui,-apple-system,sans-serif}",
      "#walaceMusicPanel[hidden]{display:none!important}",
      ".wmp-header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}",
      ".wmp-title{margin:0;font-size:15px;font-weight:800;letter-spacing:.01em}",
      ".wmp-close{border:1px solid rgba(148,163,184,.35);background:rgba(30,41,59,.9);color:#e2e8f0;border-radius:8px;padding:4px 8px;cursor:pointer;font-size:12px;font-weight:700}",
      ".wmp-list{display:flex;flex-direction:column;gap:6px;margin:0 0 12px}",
      ".wmp-track{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;text-align:left;padding:9px 11px;border-radius:10px;border:1px solid rgba(148,163,184,.25);background:rgba(30,41,59,.75);color:#f1f5f9;cursor:pointer;font:600 13px/1.25 system-ui,-apple-system,sans-serif}",
      ".wmp-track:hover{border-color:rgba(56,189,248,.6)}",
      ".wmp-track.is-active{background:linear-gradient(135deg,rgba(14,165,233,.32),rgba(99,102,241,.36));border-color:#7dd3fc;color:#fff}",
      ".wmp-controls{display:flex;align-items:center;gap:8px;margin-bottom:10px}",
      ".wmp-btn{flex:1;padding:8px 10px;border-radius:10px;border:1px solid rgba(148,163,184,.35);background:rgba(30,41,59,.9);color:#f8fafc;font:700 13px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}",
      ".wmp-btn:hover{border-color:#7dd3fc}",
      ".wmp-btn.is-primary{background:linear-gradient(135deg,#0284c7,#4f46e5);border-color:#7dd3fc}",
      ".wmp-vol{display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1}",
      ".wmp-vol input[type='range']{flex:1;accent-color:#38bdf8;cursor:pointer}",
      ".wmp-status{margin:8px 0 0;font-size:12px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function applyBannerAndTitle() {
    const bg = document.querySelector("img.topbar-bg");
    if (bg) {
      bg.onerror = () => {
        if (bg.dataset.fallbackApplied) return;
        bg.dataset.fallbackApplied = "1";
        bg.src = BANNER_FALLBACK_SRC;
      };
      bg.src = BANNER_SRC;
      bg.alt = "Walace Bot 2.0";
    }
    const titleEl = document.querySelector(".topbar h1, .topbar .topbar-title");
    if (titleEl && !titleEl.textContent.includes("2.0")) {
      titleEl.textContent = "Walace Bot 2.0";
    }
    if (document.title && !document.title.includes("Walace Bot 2.0")) {
      document.title = "Walace Bot 2.0";
    }
    const lock = document.getElementById("tabLockNotice");
    if (lock) {
      lock.style.display = "none";
      lock.hidden = true;
    }
  }

  function setupAppBridge() {
    function listLessonsFromDOM() {
      const nodes = document.querySelectorAll("#view .menu button, #view .lesson-card");
      const list = [];
      nodes.forEach((el, idx) => {
        const title = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (!title) return;
        list.push({
          idx,
          title,
          done: el.classList.contains("done") || el.dataset.lessonStatus === "done",
          el
        });
      });
      return list;
    }

    function ensureLessonsTab(cb) {
      const view = document.getElementById("view");
      const hasLessons = view && view.querySelectorAll(".menu button, .lesson-card").length > 0;
      const tLessons = document.getElementById("tLessons");
      if (!hasLessons && tLessons && typeof tLessons.click === "function") {
        tLessons.click();
        setTimeout(() => {
          if (typeof cb === "function") cb();
        }, 120);
        return;
      }
      if (typeof cb === "function") cb();
    }

    function activateLessonEntry(entry) {
      if (!entry || !entry.el || typeof entry.el.click !== "function") return false;
      window.__walaceActiveContext = {
        section: "lessons",
        lessonTitle: entry.title,
        updatedAt: Date.now()
      };
      entry.el.click();
      if (window.WalaceRobotBridge && typeof window.WalaceRobotBridge.react === "function") {
        window.WalaceRobotBridge.react("happy");
      }
      return true;
    }

    function openLessonByIndex(idx) {
      const targetIdx = typeof idx === "number" && idx >= 0 ? idx : 0;
      const currentList = listLessonsFromDOM();
      if (currentList.length > 0) {
        const pick = currentList[targetIdx] || currentList.find((item) => !item.done) || currentList[0];
        return activateLessonEntry(pick);
      }
      ensureLessonsTab(() => {
        const afterList = listLessonsFromDOM();
        if (!afterList.length) return;
        const pick = afterList[targetIdx] || afterList.find((item) => !item.done) || afterList[0];
        activateLessonEntry(pick);
      });
      return true;
    }

    function openLessonByName(name) {
      const q = normalizeText(name);
      if (!q) return openLessonByIndex(0);

      const findAndOpen = () => {
        const list = listLessonsFromDOM();
        if (!list.length) return false;
        let match = list.find((item) => normalizeText(item.title).includes(q));
        if (!match) {
          const tokens = q.split(" ").filter((t) => t.length >= 3);
          let bestScore = 0;
          for (const item of list) {
            const hay = normalizeText(item.title);
            let score = 0;
            for (const tok of tokens) {
              if (hay.includes(tok)) score += 1;
            }
            if (score > bestScore) {
              bestScore = score;
              match = item;
            }
          }
        }
        return match ? activateLessonEntry(match) : false;
      };

      if (findAndOpen()) return true;
      ensureLessonsTab(findAndOpen);
      return false;
    }

    window.WalaceAppBridge = {
      openLessonByIndex,
      openLessonByName,
      listLessonsFromDOM
    };
  }

  function setupMusicControls() {
    const rawTMusic = document.getElementById("tMusic");
    if (!rawTMusic) return;

    // Remove completamente qualquer listener antigo de #tMusic
    rawTMusic.onclick = null;
    const tMusic = rawTMusic.cloneNode(true);
    if (rawTMusic.parentNode) {
      rawTMusic.parentNode.replaceChild(tMusic, rawTMusic);
    }

    const legacyNextBtn = document.getElementById("tNextMusic");
    if (legacyNextBtn && legacyNextBtn.parentNode) {
      legacyNextBtn.parentNode.removeChild(legacyNextBtn);
    }

    const audio = new Audio();
    audio.id = "walaceBgMusic";
    audio.preload = "metadata";
    audio.loop = true;
    audio.volume = 0.55;
    audio.dataset.role = "music";
    audio.style.display = "none";
    document.body.appendChild(audio);

    let currentIdx = 0;
    let isPlaying = false;
    audio.src = MUSIC_TRACKS[currentIdx].src;

    function pauseLegacyAudios() {
      document.querySelectorAll("audio#bgMusic").forEach((el) => {
        if (el !== audio && !el.paused) {
          try {
            el.pause();
          } catch (_) {}
        }
      });
    }

    function positionPanel(panel) {
      const tabs = document.querySelector(".tabs");
      if (tabs) {
        panel.style.position = "relative"; panel.style.top = ""; panel.style.right = ""; panel.style.left = "";
        if (tabs.parentNode && tabs.nextSibling !== panel) { tabs.parentNode.insertBefore(panel, tabs.nextSibling); }
      }
    }

    let panel = document.getElementById("walaceMusicPanel");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "walaceMusicPanel";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-label", "Player de Música");
      panel.hidden = true;
      panel.innerHTML = [
        '<div class="wmp-header">',
        '  <h3 class="wmp-title">🎵 Player de Música</h3>',
        '  <button type="button" id="walaceMusicClose" class="wmp-close" aria-label="Fechar player">✖ Fechar</button>',
        "</div>",
        '<div class="wmp-list" role="list"></div>',
        '<div class="wmp-controls">',
        '  <button type="button" id="walaceMusicToggle" class="wmp-btn is-primary">▶️ Tocar</button>',
        '  <button type="button" id="walaceMusicNext" class="wmp-btn">⏭️ Próxima</button>',
        "</div>",
        '<label class="wmp-vol" for="walaceMusicVolume">',
        "  <span>🔊 Volume</span>",
        '  <input type="range" id="walaceMusicVolume" min="0" max="1" step="0.05" value="0.7">',
        "</label>",
        '<p class="wmp-status" id="walaceMusicStatus" aria-live="polite"></p>'
      ].join("\n");
      positionPanel(panel);
    }

    const listEl = panel.querySelector(".wmp-list");
    const toggleBtn = panel.querySelector("#walaceMusicToggle");
    const panelNextBtn = panel.querySelector("#walaceMusicNext");
    const closeBtn = panel.querySelector("#walaceMusicClose");
    const volInput = panel.querySelector("#walaceMusicVolume");
    const statusEl = panel.querySelector("#walaceMusicStatus");

    function renderPanel() {
      const track = MUSIC_TRACKS[currentIdx];
      listEl.innerHTML = MUSIC_TRACKS.map((t, idx) => {
        const active = idx === currentIdx;
        return (
          '<button type="button" role="listitem" class="wmp-track' +
          (active ? " is-active" : "") +
          '" data-track-idx="' +
          idx +
          '" aria-current="' +
          (active ? "true" : "false") +
          '">' +
          "<span>" +
          (active ? (isPlaying ? "🔊 " : "🎵 ") : "♪ ") +
          t.title +
          "</span>" +
          "<span>" +
          (active ? (isPlaying ? "Tocando" : "Ativa") : "Selecionar") +
          "</span>" +
          "</button>"
        );
      }).join("");

      if (toggleBtn) {
        toggleBtn.textContent = isPlaying ? "⏸️ Pausar" : "▶️ Tocar";
        toggleBtn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
      }
      if (statusEl) {
        statusEl.textContent = (isPlaying ? "Tocando agora: " : "Faixa pronta: ") + track.title;
      }
      tMusic.dataset.playing = isPlaying ? "true" : "false";
      tMusic.setAttribute("aria-pressed", isPlaying ? "true" : "false");
      tMusic.setAttribute("aria-label", "Abrir player de música (" + track.title + ")");
      tMusic.title = isPlaying ? "Player de Música — Tocando: " + track.title : "Abrir Player de Música";
    }

    function playCurrent() {
      pauseLegacyAudios();
      audio.muted = globalMuted;
      if (globalMuted) {
        isPlaying = false;
        renderPanel();
        return;
      }
      isPlaying = true;
      renderPanel();
      try {
        const p = audio.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            // Em ambientes headless/autoplay bloqueado mantém o estado visual controlável
          });
        }
      } catch (_) {}
    }

    function pauseCurrent() {
      isPlaying = false;
      try {
        audio.pause();
      } catch (_) {}
      renderPanel();
    }

    function togglePlay() {
      if (isPlaying) {
        pauseCurrent();
      } else {
        playCurrent();
      }
    }

    function selectTrack(idx, autoPlay) {
      const target = ((idx % MUSIC_TRACKS.length) + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
      currentIdx = target;
      audio.src = MUSIC_TRACKS[currentIdx].src;
      if (autoPlay) {
        playCurrent();
      } else {
        renderPanel();
      }
    }

    function nextTrack() {
      selectTrack(currentIdx + 1, true);
    }

    function togglePanel(forceOpen) {
      const open = typeof forceOpen === "boolean" ? forceOpen : panel.hidden;
      panel.hidden = !open; panel.style.display = open ? "" : "none";
      if (open) {
        positionPanel(panel);
        renderPanel();
      }
    }

    tMusic.addEventListener(
      "click",
      (ev) => {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        pauseLegacyAudios();
        togglePanel();
      },
      true
    );

    panel.addEventListener("click", (ev) => {
      const trackBtn = ev.target.closest(".wmp-track[data-track-idx]");
      if (trackBtn) {
        const idx = parseInt(trackBtn.dataset.trackIdx, 10);
        if (!Number.isNaN(idx)) {
          selectTrack(idx, isPlaying);
        }
        return;
      }
      if (ev.target.closest("#walaceMusicToggle")) {
        togglePlay();
        return;
      }
      if (ev.target.closest("#walaceMusicNext")) {
        nextTrack();
        return;
      }
      if (ev.target.closest("#walaceMusicClose")) {
        togglePanel(false);
      }
    });

    if (volInput) {
      volInput.addEventListener("input", () => {
        const v = Math.min(1, Math.max(0, parseFloat(volInput.value) || 0));
        audio.volume = v;
      });
    }

    audio.addEventListener("ended", () => {
      if (!audio.loop) nextTrack();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && isPlaying) {
        pauseCurrent();
      }
    });

    window.addEventListener("resize", () => {
      if (!panel.hidden) positionPanel(panel);
    });

    ["tGame", "tLessons", "tCards", "tReview", "tBackup"].forEach((tabId) => { const tabBtn = document.getElementById(tabId); if (tabBtn) tabBtn.addEventListener("click", () => { if (!panel.hidden) togglePanel(false); }); }); window.addEventListener("walace:next-music", nextTrack);
    window.addEventListener("walace:mute-all", (ev) => {
      const muted = !!(ev.detail && ev.detail.muted);
      audio.muted = muted;
      if (muted && isPlaying) pauseCurrent();
    });

    window.nextMusicTrack = nextTrack;
    window.WalaceMusicPlayer = {
      togglePanel,
      play: playCurrent,
      pause: pauseCurrent,
      togglePlay,
      selectTrack,
      nextTrack,
      setVolume(v) {
        const safe = Math.min(1, Math.max(0, Number(v) || 0));
        audio.volume = safe;
        if (volInput) volInput.value = String(safe);
      },
      getState() {
        return {
          currentIndex: currentIdx,
          track: MUSIC_TRACKS[currentIdx],
          isPlaying,
          volume: audio.volume,
          panelOpen: !panel.hidden
        };
      }
    };

    renderPanel();
  }

  function inferSectionName(el) {
    if (!el) return "lessons";
    const raw = (el.dataset.sec || el.dataset.tab || el.id || el.textContent || "").toLowerCase();
    if (raw.includes("card") || raw.includes("ficha")) return "cards";
    if (raw.includes("review") || raw.includes("revis")) return "review";
    if (raw.includes("backup")) return "backup";
    if (raw.includes("game") || raw.includes("jogo")) return "game";
    return "lessons";
  }

  function setupSectionSync() {
    const view = document.getElementById("view");
    const tabs = document.querySelector(".tabs");
    if (!view) return;

    const updateContext = (sec, titleOverride) => {
      view.dataset.sec = sec;
      const heading = view.querySelector("h2, h3, .lesson-title");
      window.__walaceActiveContext = {
        section: sec,
        lessonTitle: typeof titleOverride === "string" ? titleOverride : heading ? heading.textContent.trim() : "",
        updatedAt: Date.now()
      };
    };

    if (!view.dataset.sec) updateContext("lessons");

    if (tabs) {
      tabs.addEventListener("click", (ev) => {
        const btn = ev.target.closest("button, .tab");
        if (!btn || btn.id === "tMusic" || btn.id === "tNextMusic") return;
        updateContext(inferSectionName(btn));
      });
    }
  }

  function startPauseOneMin() {
    setNeuroFocus(true);
  }

  function setupNeuroFocusUI() {
    ["btnNeuroFocus", "btnVoiceRoute", "tNextMusic", "walaceFocusBar"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });
    window.WalaceSyncFocusButton = syncFocusStreakButton;
    setNeuroFocus(isNeuroFocus());
  }

  function closeEntradaIfOpen() {
    const overlay = document.getElementById("entrada");
    if (!overlay) return;
    try {
      sessionStorage.setItem(ENTRADA_SESSION_KEY, "1");
    } catch (_) {}
    overlay.remove();
  }

  function buildEntradaModal() {
    try {
      if (sessionStorage.getItem(ENTRADA_SESSION_KEY) === "1") return;
    } catch (_) {}
    if (document.getElementById("entrada")) return;

    const state = { humor: "Calmo", tempo: "10 min", jeito: "Praticar", step: 1 };
    const overlay = document.createElement("div");
    overlay.id = "entrada";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "entradaTitle");

    const closeModal = () => closeEntradaIfOpen();

    const renderStep = () => {
      let bodyHtml = "";
      if (state.step === 1) {
        bodyHtml =
          "<p><strong>Passo 1 de 3:</strong> Como você está agora?</p>" +
          '<div class="entrada-options">' +
          ["Calmo", "Agitado", "Cansado"]
            .map(
              (opt) =>
                '<button type="button" class="entrada-choice ' +
                (state.humor === opt ? "is-selected" : "") +
                '" data-key="humor" data-val="' +
                opt +
                '" aria-pressed="' +
                (state.humor === opt) +
                '">' +
                opt +
                "</button>"
            )
            .join("") +
          "</div>";
      } else if (state.step === 2) {
        bodyHtml =
          "<p><strong>Passo 2 de 3:</strong> Quanto tempo você tem hoje?</p>" +
          '<div class="entrada-options">' +
          ["5 min", "10 min", "20 min"]
            .map(
              (opt) =>
                '<button type="button" class="entrada-choice ' +
                (state.tempo === opt ? "is-selected" : "") +
                '" data-key="tempo" data-val="' +
                opt +
                '" aria-pressed="' +
                (state.tempo === opt) +
                '">' +
                opt +
                "</button>"
            )
            .join("") +
          "</div>";
      } else if (state.step === 3) {
        bodyHtml =
          "<p><strong>Passo 3 de 3:</strong> Qual jeito prefere estudar agora?</p>" +
          '<div class="entrada-options">' +
          ["Ouvir", "Ver imagens", "Praticar"]
            .map(
              (opt) =>
                '<button type="button" class="entrada-choice ' +
                (state.jeito === opt ? "is-selected" : "") +
                '" data-key="jeito" data-val="' +
                opt +
                '" aria-pressed="' +
                (state.jeito === opt) +
                '">' +
                opt +
                "</button>"
            )
            .join("") +
          "</div>";
      } else {
        const suggestFocus = state.humor === "Agitado" || state.humor === "Cansado";
        bodyHtml =
          "<p><strong>Seu plano de hoje</strong> está pronto!</p>" +
          "<ul>" +
          "<li>Humor: <b>" +
          state.humor +
          "</b></li>" +
          "<li>Tempo: <b>" +
          state.tempo +
          "</b></li>" +
          "<li>Preferência: <b>" +
          state.jeito +
          "</b></li>" +
          "</ul>" +
          (suggestFocus
            ? '<p><button type="button" id="entradaEnableFocus" class="entrada-choice is-selected">🧩 Ativar Modo Foco</button></p>'
            : "") +
          '<p><button type="button" id="entradaStartLesson" class="entrada-choice is-selected">🚀 Começar próxima lição</button></p>';
      }

      overlay.innerHTML =
        '<div class="entrada-card">' +
        '<h2 id="entradaTitle">Bem-vindo ao Walace Bot 2.0</h2>' +
        '<p class="entrada-disclaimer">Orientação de estudo para adaptar sua sessão — não é diagnóstico.</p>' +
        bodyHtml +
        '<div class="entrada-voice-row">' +
        '<button type="button" id="entradaVoiceBtn" class="walace-voice-btn">🎤 Falar e Ir</button>' +
        '<p class="entrada-voice-hint">Ou diga direto: "viagem", "fichas", "pronúncia", "estou cansado"...</p>' +
        "</div>" +
        '<div class="entrada-actions">' +
        '<button type="button" id="entradaSkip">Pular</button>' +
        (state.step <= 3 ? '<button type="button" id="entradaNext">Próximo</button>' : '<button type="button" id="entradaClose">Fechar</button>') +
        "</div>" +
        "</div>";
    };

    // Delegação única diretamente no container #entrada
    overlay.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button");
      if (!btn || !overlay.contains(btn)) return;

      if (btn.matches(".entrada-choice[data-key]")) {
        const key = btn.dataset.key;
        const val = btn.dataset.val;
        if (key && val) {
          state[key] = val;
          state.step = Math.min(4, state.step + 1);
          renderStep();
        }
        return;
      }

      if (btn.id === "entradaSkip" || btn.id === "entradaClose") {
        closeModal();
        return;
      }

      if (btn.id === "entradaNext") {
        state.step = Math.min(4, state.step + 1);
        renderStep();
        return;
      }

      if (btn.id === "entradaEnableFocus") {
        setNeuroFocus(true);
        closeModal();
        return;
      }

      if (btn.id === "entradaStartLesson") {
        closeModal();
        if (window.WalaceAppBridge && typeof window.WalaceAppBridge.openLessonByIndex === "function") {
          window.WalaceAppBridge.openLessonByIndex(0);
        } else {
          const tLessons = document.getElementById("tLessons");
          if (tLessons) tLessons.click();
          const firstLesson = document.querySelector("#view .menu button, #view .lesson-card");
          if (firstLesson && typeof firstLesson.click === "function") firstLesson.click();
        }
        return;
      }

      if (btn.id === "entradaVoiceBtn") {
        if (window.WalaceContentRouter) {
          window.WalaceContentRouter.listen(btn);
        }
      }
    });

    const onKeyDown = (ev) => {
      if (ev.key === "Escape") {
        closeModal();
        document.removeEventListener("keydown", onKeyDown);
      }
    };
    document.addEventListener("keydown", onKeyDown);

    renderStep();
    document.body.appendChild(overlay);
  }

  function setupRobotBridge() {
    let talkFallbackTimer = null;

    window.WalaceRobotBridge = {
      setPose(pose, opts) {
        const calm = isNeuroFocus() || (opts && opts.calm);
        const safePose = calm && pose !== "talk" ? "idle" : pose || "idle";
        document.querySelectorAll(".avatar").forEach((av) => {
          av.setAttribute("data-pose", safePose);
        });
        if (window.Walace3D && typeof window.Walace3D.setPose === "function") {
          window.Walace3D.setPose(safePose, { calm: !!calm });
        }
      },
      react(pose, opts) {
        const target = pose || "happy";
        if (target === "talk") {
          this.talk(true);
          return;
        }
        if (typeof this[target] === "function" && target !== "react") {
          this[target](opts);
        } else {
          this.setPose(target, opts);
        }
      },
      happy() {
        this.setPose("happy");
      },
      oops() {
        this.setPose("oops");
      },
      think() {
        this.setPose("think");
      },
      talk(active) {
        const on = !!active;
        this.setPose(on ? "talk" : "idle");
        if (window.Walace3D && typeof window.Walace3D.setLipSync === "function") {
          window.Walace3D.setLipSync(on && !isNeuroFocus());
        }
      },
      idle() {
        this.setPose("idle");
      },
      getContext() {
        return window.__walaceActiveContext || { section: "lessons", lessonTitle: "" };
      }
    };

    const pulseTalk = (ms) => {
      if (talkFallbackTimer) clearTimeout(talkFallbackTimer);
      window.WalaceRobotBridge.talk(true);
      talkFallbackTimer = setTimeout(() => {
        window.WalaceRobotBridge.talk(false);
        talkFallbackTimer = null;
      }, ms || 2200);
    };

    window.addEventListener("walace:quiz-correct", () => window.WalaceRobotBridge.happy());
    window.addEventListener("walace:quiz-wrong", () => window.WalaceRobotBridge.oops());
    window.addEventListener("walace:ai-thinking", () => window.WalaceRobotBridge.think());
    window.addEventListener("walace:ai-audio-start", () => window.WalaceRobotBridge.talk(true));
    window.addEventListener("walace:ai-audio-end", () => window.WalaceRobotBridge.talk(false));

    // Delegação global no #view para cards de lição e botões de áudio
    const view = document.getElementById("view");
    if (view) {
      view.addEventListener("click", (ev) => {
        const lessonCard = ev.target.closest(".menu button, .lesson-card");
        if (lessonCard) {
          const title = (lessonCard.textContent || "").replace(/\s+/g, " ").trim();
          window.__walaceActiveContext = {
            section: view.dataset.sec || "lessons",
            lessonTitle: title,
            updatedAt: Date.now()
          };
          window.WalaceRobotBridge.react("happy");
          return;
        }

        const audioBtn = ev.target.closest(
          "button[data-audio], .btn-audio, .speak-btn, [aria-label*='ouvir' i], [aria-label*='áudio' i], [aria-label*='audio' i], [aria-label*='pronúncia' i]"
        );
        if (audioBtn) {
          pulseTalk(2400);
        }
      });

      // Observa feedback de acerto/erro no DOM dentro de #view
      let lastFeedbackAt = 0;
      const observer = new MutationObserver((mutations) => {
        const now = Date.now();
        if (now - lastFeedbackAt < 350) return;
        for (const m of mutations) {
          for (const node of m.addedNodes) {
            if (!node || node.nodeType !== 1) continue;
            const cls = (node.className && String(node.className)) || "";
            const txt = normalizeText(node.textContent || "");
            if (
              /\b(correct|ok|acerto|success|right)\b/i.test(cls) ||
              /\b(muito bem|acertou|correto|parabens|excelente|correct)\b/.test(txt)
            ) {
              lastFeedbackAt = now;
              window.WalaceRobotBridge.react("happy");
              return;
            }
            if (
              /\b(wrong|erro|error|oops|fail|incorrect)\b/i.test(cls) ||
              /\b(tente novamente|errou|incorreto|ops|quase|wrong)\b/.test(txt)
            ) {
              lastFeedbackAt = now;
              window.WalaceRobotBridge.react("oops");
              return;
            }
          }
        }
      });
      observer.observe(view, { childList: true, subtree: true });
    }

    // Intercepta qualquer reprodução de <audio> (exceto música de fundo)
    document.addEventListener(
      "play",
      (ev) => {
        const el = ev.target;
        if (!el || el.tagName !== "AUDIO") return;
        if (el.dataset && el.dataset.role === "music") return;
        if (el.id === "bgMusic" || el.id === "walaceBgMusic") return;
        window.WalaceRobotBridge.talk(true);
      },
      true
    );

    ["ended", "pause"].forEach((evtName) => {
      document.addEventListener(
        evtName,
        (ev) => {
          const el = ev.target;
          if (!el || el.tagName !== "AUDIO") return;
          if (el.dataset && el.dataset.role === "music") return;
          if (el.id === "bgMusic" || el.id === "walaceBgMusic") return;
          window.WalaceRobotBridge.talk(false);
        },
        true
      );
    });

    // Hook automático para speakNeural quando presente
    const wrapSpeakNeural = () => {
      if (typeof window.speakNeural === "function" && !window.speakNeural.__walaceWrapped) {
        const orig = window.speakNeural;
        const wrapped = function () {
          pulseTalk(2600);
          try {
            const res = orig.apply(this, arguments);
            if (res && typeof res.finally === "function") {
              res.finally(() => window.WalaceRobotBridge.talk(false));
            }
            return res;
          } catch (err) {
            window.WalaceRobotBridge.talk(false);
            throw err;
          }
        };
        wrapped.__walaceWrapped = true;
        window.speakNeural = wrapped;
      }
    };
    wrapSpeakNeural();
    setTimeout(wrapSpeakNeural, 1200);
  }

  function setupContentRouter() {
    let toastTimer = null;

    function showToast(msg, isWarn) {
      let el = document.getElementById("walaceRouteToast");
      if (!el) {
        el = document.createElement("div");
        el.id = "walaceRouteToast";
        el.setAttribute("role", "status");
        el.setAttribute("aria-live", "polite");
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.toggle("is-warn", !!isWarn);
      el.classList.add("is-visible");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.remove("is-visible");
      }, 3200);
    }

    function confirmRoute(label, opts) {
      closeEntradaIfOpen();
      showToast("🎤 Indo direto para: " + label, false);
      if (window.WalaceRobotBridge) {
        if (opts && opts.calm) {
          window.WalaceRobotBridge.setPose("idle", { calm: true });
        } else if (typeof window.WalaceRobotBridge.react === "function") {
          window.WalaceRobotBridge.react("happy");
        } else {
          window.WalaceRobotBridge.happy();
        }
      }
      return { routed: true, target: label, type: (opts && opts.type) || "route" };
    }

    function clickByMatch(selectorList, keywords) {
      const candidates = document.querySelectorAll(selectorList);
      for (const el of candidates) {
        const hay = normalizeText(
          [
            el.id,
            el.dataset && el.dataset.sec,
            el.dataset && el.dataset.tab,
            el.dataset && el.dataset.labTab,
            el.getAttribute("aria-label"),
            el.title,
            el.textContent
          ].join(" ")
        );
        if (!hay) continue;
        if (keywords.some((kw) => hay.includes(kw))) {
          if (typeof el.click === "function") {
            el.click();
            return el;
          }
        }
      }
      return null;
    }

    const LESSON_TOPICS = [
      { label: "Cumprimentos / Greetings", keys: ["cumprimento", "cumprimentos", "saudacao", "saudacoes", "greeting", "greetings", "hello", "apresentacao", "apresentar"] },
      { label: "Números / Numbers", keys: ["numero", "numeros", "number", "numbers", "contar", "count"] },
      { label: "Cores / Colors", keys: ["cor", "cores", "color", "colors", "colour"] },
      { label: "Família / Family", keys: ["familia", "family", "parente", "pais", "irmaos", "irmao", "irma"] },
      { label: "Comida e Restaurante / Food", keys: ["comida", "restaurante", "food", "restaurant", "bebida", "drink", "almoco", "jantar", "cafe", "cardapio", "menu"] },
      { label: "Viagem e Aeroporto / Travel", keys: ["viagem", "viajar", "aeroporto", "travel", "airport", "trip", "hotel", "passagem", "voo", "flight"] },
      { label: "Trabalho e Entrevista / Job", keys: ["trabalho", "entrevista", "job", "work", "interview", "office", "emprego", "escritorio", "carreira"] },
      { label: "Horas e Tempo / Time", keys: ["hora", "horas", "tempo", "time", "relogio", "clock", "clima", "weather", "data", "calendario"] },
      { label: "Compras / Shopping", keys: ["compra", "compras", "shopping", "loja", "store", "comprar", "buy", "preco", "price", "dinheiro", "money"] },
      { label: "Rotina / Routine", keys: ["rotina", "routine", "daily", "dia a dia", "acordar", "dormir", "morning", "manha"] },
      { label: "Casa / Home", keys: ["casa", "home", "house", "quarto", "cozinha", "sala", "banheiro", "moveis", "furniture"] },
      { label: "Saúde / Health", keys: ["saude", "health", "medico", "doctor", "hospital", "clinica", "remedio", "corpo", "body"] }
    ];

    function openNextPendingLesson() {
      if (window.WalaceAppBridge) {
        const list = window.WalaceAppBridge.listLessonsFromDOM();
        const pendingIdx = list.findIndex((item) => !item.done);
        if (pendingIdx >= 0) {
          window.WalaceAppBridge.openLessonByIndex(pendingIdx);
          return list[pendingIdx].title.slice(0, 48);
        }
        window.WalaceAppBridge.openLessonByIndex(0);
        return list[0] ? list[0].title.slice(0, 48) : "próxima lição";
      }
      clickByMatch(".tabs button, [data-sec='lessons']", ["licoes", "lessons"]);
      return "próxima lição pendente";
    }

    function matchAndOpenLesson(norm) {
      if (!window.WalaceAppBridge) return null;
      const entries = window.WalaceAppBridge.listLessonsFromDOM();
      const idxMatch = norm.match(/\b(?:licao|lesson|aula|unidade)\s*(\d+)\b/);
      if (idxMatch) {
        const targetNum = parseInt(idxMatch[1], 10) - 1;
        if (window.WalaceAppBridge.openLessonByIndex(targetNum)) {
          return entries[targetNum] ? entries[targetNum].title : "Lição " + (targetNum + 1);
        }
      }

      for (const topic of LESSON_TOPICS) {
        if (topic.keys.some((k) => norm.includes(k))) {
          const found = entries.find((e) => topic.keys.some((k) => normalizeText(e.title).includes(k)));
          if (found) {
            window.WalaceAppBridge.openLessonByIndex(found.idx);
            return found.title || topic.label;
          }
          window.WalaceAppBridge.openLessonByName(topic.keys[0]);
          return topic.label;
        }
      }

      const stop = new Set(["abrir", "abre", "quero", "estudar", "vamos", "para", "com", "uma", "sobre", "ir", "vai", "licao", "aula", "lesson", "open", "study", "go", "the", "a", "o", "de", "do", "da", "em", "no", "na"]);
      const tokens = norm.split(" ").filter((t) => t.length >= 3 && !stop.has(t));
      if (tokens.length && window.WalaceAppBridge.openLessonByName(tokens.join(" "))) {
        return tokens.join(" ");
      }
      return null;
    }

    function isCommandLike(text) {
      const norm = normalizeText(text);
      if (!norm) return false;
      const prefixes = [
        "abrir ", "abre ", "ir para", "vai para", "quero estudar", "estudar ",
        "modo foco", "sem animacao", "estou cansado", "to cansado", "to agitado",
        "estou agitado", "pausa", "tocar musica", "pausar musica", "proxima musica",
        "trocar musica", "ativar modo", "desativar modo", "me leva", "leva para"
      ];
      if (prefixes.some((p) => norm.includes(p))) return true;
      const exactTargets = [
        "fichas", "revisao", "jogos", "cobrinha", "backup", "licoes",
        "pronuncia", "ditado", "roleplay", "mini jogos", "minijogos",
        "missao diaria", "ia adaptativa", "resumo ia", "tutor fonetico"
      ];
      return exactTargets.some((t) => norm === t || norm.includes(" " + t) || norm.startsWith(t + " "));
    }

    function routeFromSpeech(text, opts) {
      const norm = normalizeText(text);
      if (!norm) return { routed: false, reason: "empty" };

      if (/(desativar|sair|tirar).*(modo foco|neurodivergente)/.test(norm)) {
        setNeuroFocus(false);
        return confirmRoute("Modo normal (animações reativadas)", { type: "mode" });
      }
      if (/(^|\b)(pausa|pausar estudo|respirar|descansar|um minuto|1 min)(\b|$)/.test(norm) && !norm.includes("musica")) {
        setNeuroFocus(true);
        startPauseOneMin();
        return confirmRoute("Pausa de 1 min + Modo Foco", { type: "neuro", calm: true });
      }
      if (/(estou cansad|to cansad|cansad|exaust|estou agitad|to agitad|agitad|ansios|sobrecarreg|modo foco|neurodivergente|sem animac|menos estimulo|ritmo calmo)/.test(norm)) {
        setNeuroFocus(true);
        const lessonLabel = openNextPendingLesson();
        return confirmRoute("Modo Foco + " + lessonLabel, { type: "neuro", calm: true });
      }

      if (/(proxima|trocar|mudar|pular|next|skip).*(musica|som|trilha|song|track)/.test(norm)) {
        if (window.WalaceMusicPlayer) window.WalaceMusicPlayer.nextTrack();
        else if (typeof window.nextMusicTrack === "function") window.nextMusicTrack();
        return confirmRoute("Próxima música", { type: "music" });
      }
      if (/(tocar|pausar|parar|ligar|desligar|play|pause).*(musica|som|trilha|music)/.test(norm) || norm === "musica") {
        if (window.WalaceMusicPlayer) {
          window.WalaceMusicPlayer.togglePanel(true);
          window.WalaceMusicPlayer.togglePlay();
        } else {
          const tMusic = document.getElementById("tMusic");
          if (tMusic) tMusic.click();
        }
        return confirmRoute("Música (tocar/pausar)", { type: "music" });
      }

      const toolRoutes = [
        { label: "Tutor Fonético", keys: ["tutor fonetico", "fonetica", "fonetico", "phonetic"], sel: "button, a, [role='tab']" },
        { label: "Pronúncia (Lab)", keys: ["pronuncia", "pronunciation"], sel: "button, a, [role='tab']" },
        { label: "Ditado (Lab)", keys: ["ditado", "dictation"], sel: "button, a, [role='tab']" },
        { label: "Roleplay (Lab)", keys: ["roleplay", "role play", "encenacao", "simulacao"], sel: "button, a, [role='tab']" },
        { label: "Mini-Jogos (Lab)", keys: ["mini jogo", "mini jogos", "minijogo", "minijogos", "mini game"], sel: "button, a, [role='tab']" },
        { label: "Missão Diária / IA Adaptativa", keys: ["missao diaria", "missao", "ia adaptativa", "adaptativa", "adaptive"], sel: "button, a, [role='tab']" },
        { label: "Resumo IA", keys: ["resumo ia", "resumo da ia", "resumo inteligente"], sel: "button, a, [role='tab']" },
        { label: "Fichas", keys: ["ficha", "fichas", "flashcard", "flashcards", "card"], sel: ".tabs button, .tab, button, [role='tab']" },
        { label: "Revisão", keys: ["revisao", "revisar", "review"], sel: ".tabs button, .tab, button, [role='tab']" },
        { label: "Jogos / Cobrinha", keys: ["jogo", "jogos", "cobrinha", "snake", "game"], sel: ".tabs button, .tab, button, [role='tab']" },
        { label: "Backup", keys: ["backup", "exportar", "salvar progresso"], sel: ".tabs button, .tab, button, [role='tab']" },
        { label: "Lições", keys: ["licoes", "lessons", "menu de licoes", "todas as licoes"], sel: ".tabs button, .tab, button, [role='tab']" }
      ];

      for (const route of toolRoutes) {
        if (route.keys.some((k) => norm.includes(k))) {
          const hit = clickByMatch(route.sel, route.keys);
          if (hit) return confirmRoute(route.label, { type: "tab" });
          window.dispatchEvent(new CustomEvent("walace:route", { detail: { target: route.label, query: text } }));
          return confirmRoute(route.label, { type: "tab" });
        }
      }

      const lessonLabel = matchAndOpenLesson(norm);
      if (lessonLabel) {
        return confirmRoute(lessonLabel, { type: "lesson" });
      }

      if (!opts || !opts.silent) {
        showToast('🎤 Não encontrei um destino para: "' + String(text).slice(0, 40) + '"', true);
      }
      return { routed: false, reason: "no_match", query: text };
    }

    function promptTextFallback() {
      const typed = window.prompt(
        "Para onde você quer ir?\nEx.: viagem, fichas, revisão, pronúncia, cobrinha, modo foco, estou cansado:"
      );
      if (typed && typed.trim()) {
        routeFromSpeech(typed.trim());
      }
    }

    function listen(triggerBtn) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        promptTextFallback();
        return;
      }

      try {
        const rec = new SR();
        rec.lang = "pt-BR";
        rec.interimResults = false;
        rec.maxAlternatives = 1;

        const origText = triggerBtn ? triggerBtn.textContent : "";
        if (triggerBtn) {
          triggerBtn.classList.add("is-listening");
          triggerBtn.textContent = "🎙 Ouvindo...";
        }

        const restore = () => {
          if (triggerBtn) {
            triggerBtn.classList.remove("is-listening");
            triggerBtn.textContent = origText || "🎤 Falar e Ir";
          }
        };

        rec.onresult = (ev) => {
          const transcript = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
          restore();
          if (transcript) routeFromSpeech(transcript);
        };
        rec.onerror = () => {
          restore();
          promptTextFallback();
        };
        rec.onend = restore;
        rec.start();
      } catch (_) {
        promptTextFallback();
      }
    }

    window.WalaceContentRouter = {
      routeFromSpeech,
      isCommandLike,
      normalize: normalizeText,
      listen,
      showToast
    };

    window.addEventListener("walace:user-speech", (ev) => {
      const txt = typeof ev.detail === "string" ? ev.detail : (ev.detail && (ev.detail.text || ev.detail.transcript)) || "";
      if (txt && isCommandLike(txt)) {
        routeFromSpeech(txt, { silent: true });
      }
    });

    document.addEventListener(
      "submit",
      (ev) => {
        const form = ev.target;
        if (!form || !form.querySelector) return;
        const input = form.querySelector("input[type='text'], input:not([type]), textarea");
        if (!input || !input.value) return;
        if (isCommandLike(input.value)) {
          routeFromSpeech(input.value, { silent: true });
        }
      },
      true
    );

    document.addEventListener(
      "keydown",
      (ev) => {
        if (ev.key !== "Enter" || ev.shiftKey) return;
        const el = ev.target;
        if (!el || (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA")) return;
        const hint = normalizeText((el.id || "") + " " + (el.className || "") + " " + (el.placeholder || ""));
        if (!/(chat|msg|mensagem|pergunta|falar|command|prompt|walace)/.test(hint)) return;
        if (el.value && isCommandLike(el.value)) {
          routeFromSpeech(el.value, { silent: true });
        }
      },
      true
    );
  }

  function init() {
    injectRouterStyles();
    applyBannerAndTitle();
    setupAppBridge();
    setupMusicControls();
    setupSectionSync();
    setupContentRouter();
    setupNeuroFocusUI();
    setupRobotBridge();
    buildEntradaModal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* === Patch visual v2.0: titulo, rotulos de musica, botoes Modo Foco / Falar e Ir e busca duplicada === */
(function () {
  "use strict";

  document.title = "Walace Bot 2.0 — Professor de Inglês Interativo";

  function applyMusicLabels() {
    const tMusic = document.getElementById("tMusic");
    if (tMusic) {
      tMusic.setAttribute("aria-label", "Abrir player de música");
      tMusic.setAttribute("title", "Abrir Player de Música");
    }
  }

  function removeExtraButtons() {
    ["tNextMusic", "btnNeuroFocus", "btnVoiceRoute", "walace-v2-toolbar-pills", "walaceFocusBar"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.parentNode) {
        el.parentNode.removeChild(el);
      }
    });
  }

  function dedupeSearchBars() {
    const inputs = Array.from(
      document.querySelectorAll('input[type="search"], input[placeholder*="Buscar" i], input[placeholder*="buscar" i]')
    ).filter((el) => {
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
    });
    if (inputs.length > 1) {
      for (let i = 1; i < inputs.length; i++) {
        const container = inputs[i].closest(".search-bar, .search-wrap, .search-box, form") || inputs[i];
        container.style.display = "none";
      }
    }
  }

  function applyAll() {
    document.title = "Walace Bot 2.0 — Professor de Inglês Interativo";
    applyMusicLabels();
    removeExtraButtons();
    dedupeSearchBars();
    if (typeof window.WalaceSyncFocusButton === "function") {
      window.WalaceSyncFocusButton();
    }
  }

  let attempts = 0;
  function retryLoop() {
    applyAll();
    attempts += 1;
    const done = Boolean(document.getElementById("wlab-streak-bar"));
    if (!done && attempts < 20) {
      setTimeout(retryLoop, 250);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", retryLoop);
  } else {
    retryLoop();
  }
})();

/* === WALACE BOT 2.0 - SELETOR DE JOGOS (LingoGoat & Snake Pro + Stop! Batalha de Ingles) === */
(function () {
  if (window.__walaceGamesSwitcherLoaded) return;
  window.__walaceGamesSwitcherLoaded = true;

  var STOP_GAME_URL = 'assets/walace-bot-stop.html';
  var pendingOpenStop = false;

  function ensureStyles() {
    if (document.getElementById('walace-games-switcher-style')) return;
    var style = document.createElement('style');
    style.id = 'walace-games-switcher-style';
    style.textContent = [
      '#walaceGamesSwitcher {',
      '  display: flex;',
      '  flex-wrap: wrap;',
      '  align-items: center;',
      '  gap: 10px;',
      '  padding: 10px 14px;',
      '  background: rgba(15, 23, 42, 0.92);',
      '  border-bottom: 1px solid rgba(56, 189, 248, 0.28);',
      '}',
      '#walaceGamesSwitcher .wg-pill {',
      '  flex: 1 1 180px;',
      '  min-height: 44px;',
      '  padding: 10px 14px;',
      '  border-radius: 12px;',
      '  border: 1px solid rgba(148, 163, 184, 0.35);',
      '  background: rgba(30, 41, 59, 0.88);',
      '  color: #e2e8f0;',
      '  font-family: inherit;',
      '  font-weight: 700;',
      '  font-size: 0.95rem;',
      '  cursor: pointer;',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 8px;',
      '  transition: transform 0.15s ease, background 0.2s ease, border-color 0.2s ease;',
      '}',
      '#walaceGamesSwitcher .wg-pill:hover {',
      '  border-color: rgba(56, 189, 248, 0.75);',
      '  transform: translateY(-1px);',
      '}',
      '#walaceGamesSwitcher .wg-pill.active {',
      '  background: linear-gradient(135deg, #0284c7, #2563eb);',
      '  border-color: #38bdf8;',
      '  color: #ffffff;',
      '  box-shadow: 0 4px 14px rgba(56, 189, 248, 0.35);',
      '}',
      '#walaceGamesSwitcher .wg-ext {',
      '  padding: 9px 12px;',
      '  border-radius: 10px;',
      '  border: 1px solid rgba(56, 189, 248, 0.4);',
      '  background: rgba(2, 132, 199, 0.18);',
      '  color: #bae6fd;',
      '  font-size: 0.85rem;',
      '  font-weight: 700;',
      '  text-decoration: none;',
      '  white-space: nowrap;',
      '  display: none;',
      '}',
      '#walaceGamesSwitcher .wg-ext.visible {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  gap: 6px;',
      '}',
      'iframe.embedded-game-frame.wg-stop-mode {',
      '  width: 100%;',
      '  min-height: 760px;',
      '  height: 82vh;',
      '  max-height: 980px;',
      '  border: 0;',
      '  background: #0b1220;',
      '}',
      '@media (max-width: 768px) {',
      '  iframe.embedded-game-frame.wg-stop-mode {',
      '    min-height: 480px;',
      '    height: calc(100dvh - 180px); max-height: 760px;',
      '  }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function switchGame(wrap, gameId) {
    if (!wrap) return;
    var frame = wrap.querySelector('iframe.embedded-game-frame');
    var bar = wrap.querySelector('#walaceGamesSwitcher');
    var titleEl = wrap.querySelector('.embedded-game-title');
    if (!frame || !bar) return;

    var btns = bar.querySelectorAll('.wg-pill');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-game') === gameId);
    }
    var extLink = bar.querySelector('.wg-ext');

    if (gameId === 'stop') {
      frame.classList.add('wg-stop-mode');
      frame.removeAttribute('srcdoc');
      frame.setAttribute('src', STOP_GAME_URL);
      if (titleEl) titleEl.textContent = '✋ Stop! Batalha de Inglês';
      if (extLink) extLink.classList.add('visible');
    } else {
      frame.classList.remove('wg-stop-mode');
      if (frame.dataset.origSrcdoc) {
        frame.removeAttribute('src');
        frame.setAttribute('srcdoc', frame.dataset.origSrcdoc);
      } else if (frame.dataset.origSrc) {
        frame.setAttribute('src', frame.dataset.origSrc);
      }
      if (titleEl && wrap.dataset.origTitle) {
        titleEl.textContent = wrap.dataset.origTitle;
      }
      if (extLink) extLink.classList.remove('visible');
    }
  }

  function enhanceGameWrap() {
    var wrap = document.querySelector('#view .embedded-game-wrap');
    if (!wrap) return;
    var frame = wrap.querySelector('iframe.embedded-game-frame');
    if (!frame) return;

    ensureStyles();

    if (!wrap.querySelector('#walaceGamesSwitcher')) {
      if (frame.hasAttribute('srcdoc')) {
        frame.dataset.origSrcdoc = frame.getAttribute('srcdoc') || '';
      }
      if (frame.hasAttribute('src')) {
        frame.dataset.origSrc = frame.getAttribute('src') || '';
      }
      var titleEl = wrap.querySelector('.embedded-game-title');
      if (titleEl) {
        wrap.dataset.origTitle = titleEl.textContent || '🎮 LingoGoat & Snake Pro';
      }

      var bar = document.createElement('div');
      bar.id = 'walaceGamesSwitcher';
      bar.setAttribute('role', 'tablist');
      bar.setAttribute('aria-label', 'Escolher jogo');
      bar.innerHTML =
        '<button type="button" class="wg-pill active" data-game="arcade">🐍 LingoGoat &amp; Snake Pro</button>' +
        '<button type="button" class="wg-pill" data-game="stop">✋ Stop! Batalha de Inglês</button>' +
        '<a class="wg-ext" href="' + STOP_GAME_URL + '" target="_blank" rel="noopener">↗ Tela cheia</a>';

      bar.addEventListener('click', function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest('.wg-pill') : null;
        if (!btn) return;
        switchGame(wrap, btn.getAttribute('data-game'));
      });

      frame.parentNode.insertBefore(bar, frame);
    }

    if (pendingOpenStop) {
      pendingOpenStop = false;
      switchGame(wrap, 'stop');
    }
  }

  function openStopGame() {
    pendingOpenStop = true;
    var tab = document.getElementById('tGame');
    if (tab) tab.click();
    setTimeout(enhanceGameWrap, 120);
    setTimeout(enhanceGameWrap, 350);
  }

  window.WalaceGamesSwitcher = {
    openStop: openStopGame,
    enhance: enhanceGameWrap
  };

  function startObserver() {
    var view = document.getElementById('view');
    if (view && typeof MutationObserver !== 'undefined') {
      var obs = new MutationObserver(function () {
        enhanceGameWrap();
      });
      obs.observe(view, { childList: true, subtree: true });
    }
    var tab = document.getElementById('tGame');
    if (tab) {
      tab.addEventListener('click', function () {
        setTimeout(enhanceGameWrap, 80);
        setTimeout(enhanceGameWrap, 250);
      });
    }
    enhanceGameWrap();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver);
  } else {
    startObserver();
  }
})();
/* === WALACE BOT 2.0 - MELHORIAS DE ACESSIBILIDADE WCAG 2.1 AA === */
(function () {
  if (window.__walaceA11yLoaded) return;
  window.__walaceA11yLoaded = true;

  function applyA11y() {
    var chatInput = document.querySelector('#walace-chat-panel input.wc-input');
    if (chatInput) {
      if (!chatInput.id) chatInput.id = 'walace-chat-input';
      if (!chatInput.getAttribute('aria-label')) {
        chatInput.setAttribute('aria-label', 'Digite sua mensagem para o Walace');
      }
    }
    var lessonSearch = document.getElementById('wlab-lesson-search');
    if (lessonSearch && !lessonSearch.getAttribute('aria-label')) {
      lessonSearch.setAttribute('aria-label', 'Buscar licao por tema ou palavra');
    }
    var chatPanel = document.getElementById('walace-chat-panel');
    if (chatPanel) {
      chatPanel.setAttribute('aria-modal', 'true');
      var micBtn = chatPanel.querySelector('.wc-btn-mic');
      if (micBtn && !micBtn.getAttribute('aria-label')) {
        micBtn.setAttribute('aria-label', 'Falar pelo microfone');
      }
      var closeBtn = chatPanel.querySelector('.wc-close');
      if (closeBtn && !closeBtn.getAttribute('aria-label')) {
        closeBtn.setAttribute('aria-label', 'Fechar conversa com Walace');
      }
      var sendBtn = chatPanel.querySelector('.wc-btn:not(.wc-btn-mic):not(.wc-btn-stop)');
      if (sendBtn && !sendBtn.getAttribute('aria-label')) {
        sendBtn.setAttribute('aria-label', 'Enviar mensagem');
      }
      var stopBtn = chatPanel.querySelector('.wc-btn-stop');
      if (stopBtn && !stopBtn.getAttribute('aria-label')) {
        stopBtn.setAttribute('aria-label', 'Parar fala do Walace');
      }
      var msgs = chatPanel.querySelector('.wc-msgs, .wc-messages, .wc-body');
      if (msgs && !msgs.getAttribute('aria-live')) {
        msgs.setAttribute('role', 'log');
        msgs.setAttribute('aria-live', 'polite');
        msgs.setAttribute('aria-relevant', 'additions');
      }
      var statusEl = chatPanel.querySelector('.wc-status');
      if (statusEl && !statusEl.getAttribute('aria-live')) {
        statusEl.setAttribute('role', 'status');
        statusEl.setAttribute('aria-live', 'polite');
      }
    }
    var musicPanel = document.getElementById('walaceMusicPanel');
    if (musicPanel && musicPanel.getAttribute('role') === 'dialog') {
      musicPanel.setAttribute('role', 'region');
    }
    var emptyImgs = document.querySelectorAll('img.mv');
    for (var i = 0; i < emptyImgs.length; i++) {
      if (!emptyImgs[i].getAttribute('src')) {
        emptyImgs[i].setAttribute('aria-hidden', 'true');
      }
    }
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      var chatPanel = document.getElementById('walace-chat-panel');
      if (chatPanel && window.getComputedStyle(chatPanel).display !== 'none') {
        var closeBtn = chatPanel.querySelector('.wc-close');
        if (closeBtn) closeBtn.click();
      }
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyA11y);
  } else {
    applyA11y();
  }
  if (typeof MutationObserver !== 'undefined') {
    var obs = new MutationObserver(function () { applyA11y(); });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
/* === WALACE BOT 2.0 - EXPLORADOR DE VOCABULARIO 30K (Compartilhado com Stop!) === */
(function () {
  if (window.__walaceVocab30kLoaded) return;
  window.__walaceVocab30kLoaded = true;
  
  var VOCAB_URL = 'assets/vocab-30k.txt';
  var SAVED_KEY = 'walace_vocab30k_saved_v1';
  var PAGE_SIZE = 24;
  var FALLBACK_CHAT_URL = 'https:' + '//walace-bot-2-0-definitivo.walace-baieta2017.workers.dev/api/chat';
  var BANDS = [
    { id: 'all', label: 'Todos (30K)', min: 0, max: 30000 },
    { id: 'A1', label: 'A1 (1-1K)', min: 0, max: 1000 },
    { id: 'A2', label: 'A2 (1K-2.5K)', min: 1000, max: 2500 },
    { id: 'B1', label: 'B1 (2.5K-5K)', min: 2500, max: 5000 },
    { id: 'B2', label: 'B2 (5K-10K)', min: 5000, max: 10000 },
    { id: 'C1', label: 'C1 (10K-20K)', min: 10000, max: 20000 },
    { id: 'C2', label: 'C2 (20K-30K)', min: 20000, max: 30000 },
    { id: 'saved', label: '⭐ Salvas', min: 0, max: 30000 }
  ];

  var words = null;
  var loading = false;
  var activeBand = 'all';
  var query = '';
  var page = 0;

  function getSavedSet() {
    try { return new Set(JSON.parse(localStorage.getItem(SAVED_KEY) || '[]')); }
    catch (_) { return new Set(); }
  }
  function saveSet(set) {
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(Array.from(set))); } catch (_) {}
  }
  function getCefr(idx) {
    if (idx < 1000) return 'A1';
    if (idx < 2500) return 'A2';
    if (idx < 5000) return 'B1';
    if (idx < 10000) return 'B2';
    if (idx < 20000) return 'C1';
    return 'C2';
  }
  function speakWord(w) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(w);
      u.lang = 'en-US';
      u.rate = 0.88;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }
  function getChatEndpoint() {
    try {
      var ep = window.WalaceAI && window.WalaceAI.getConfig && window.WalaceAI.getConfig().endpoint;
      if (ep) return ep.replace(/\/api\/fala\/?$/i, '/api/chat');
    } catch (_) {}
    return FALLBACK_CHAT_URL;
  }
  function askAIForWord(word, outEl) {
    outEl.textContent = 'Consultando IA...';
    outEl.style.display = 'block';
    fetch(getChatEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mensagem: 'Traduza a palavra em ingles "' + word + '" para portugues e de 1 frase curta de exemplo em ingles com traducao.',
        nivel_usuario: 'iniciante'
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var pt = (d && (d.fala_pt || d.resposta)) || 'Sem resposta no momento.';
        var en = (d && d.frase_en) ? ('\nExemplo: ' + d.frase_en) : '';
        outEl.textContent = pt + en;
      })
      .catch(function () { outEl.textContent = 'Nao foi possivel consultar a IA agora.'; });
  }
  function ensureStyles() {
    if (document.getElementById('walace-vocab30k-style')) return;
    var s = document.createElement('style');
    s.id = 'walace-vocab30k-style';
    s.textContent = [
      '#walaceVocab30kOpenBtn { min-height:44px; padding:10px 16px; border-radius:12px; border:1px solid rgba(56,189,248,0.45); background:linear-gradient(135deg,#0f172a,#1e3a8a); color:#e0f2fe; font-weight:700; font-size:0.95rem; cursor:pointer; display:inline-flex; align-items:center; gap:8px; margin:6px 4px; }',
      '#walaceVocab30kModal { position:fixed; inset:0; z-index:9999; background:rgba(2,6,23,0.82); display:none; align-items:center; justify-content:center; padding:12px; }',
      '#walaceVocab30kModal.open { display:flex; }',
      '.v30k-box { width:min(96vw,880px); max-height:90dvh; background:#0f172a; color:#f8fafc; border:1px solid rgba(56,189,248,0.35); border-radius:18px; display:flex; flex-direction:column; overflow:hidden; box-shadow:0 20px 50px rgba(0,0,0,0.6); }',
      '.v30k-head { display:flex; align-items:center; justify-content:space-between; padding:14px 16px; border-bottom:1px solid rgba(148,163,184,0.2); gap:10px; }',
      '.v30k-head h2 { margin:0; font-size:1.1rem; }',
      '.v30k-close { min-width:44px; min-height:44px; border-radius:10px; border:1px solid rgba(148,163,184,0.35); background:#1e293b; color:#fff; font-size:1.25rem; cursor:pointer; }',
      '.v30k-controls { padding:12px 16px; display:flex; flex-direction:column; gap:10px; border-bottom:1px solid rgba(148,163,184,0.18); }',
      '.v30k-search { width:100%; min-height:44px; padding:10px 14px; border-radius:12px; border:1px solid rgba(56,189,248,0.4); background:#1e293b; color:#fff; font-size:1rem; box-sizing:border-box; }',
      '.v30k-bands { display:flex; flex-wrap:wrap; gap:6px; }',
      '.v30k-band { min-height:44px; padding:6px 12px; border-radius:10px; border:1px solid rgba(148,163,184,0.3); background:#1e293b; color:#cbd5e1; font-weight:700; font-size:0.85rem; cursor:pointer; }',
      '.v30k-band.active { background:#0284c7; border-color:#38bdf8; color:#fff; }',
      '.v30k-meta { font-size:0.85rem; color:#94a3b8; }',
      '.v30k-grid { padding:14px 16px; overflow-y:auto; display:grid; grid-template-columns:repeat(auto-fill,minmax(220px,1fr)); gap:10px; flex:1; }',
      '.v30k-card { background:#1e293b; border:1px solid rgba(148,163,184,0.22); border-radius:12px; padding:10px 12px; display:flex; flex-direction:column; gap:8px; }',
      '.v30k-top { display:flex; align-items:center; justify-content:space-between; gap:6px; }',
      '.v30k-word { font-size:1.05rem; font-weight:800; color:#f8fafc; word-break:break-word; }',
      '.v30k-tag { font-size:0.72rem; font-weight:700; padding:2px 7px; border-radius:999px; background:rgba(56,189,248,0.2); color:#7dd3fc; }',
      '.v30k-actions { display:flex; gap:6px; }',
      '.v30k-btn { min-width:44px; min-height:44px; flex:1; border-radius:10px; border:1px solid rgba(148,163,184,0.28); background:#0f172a; color:#e2e8f0; font-size:0.85rem; font-weight:700; cursor:pointer; }',
      '.v30k-ai-out { display:none; font-size:0.82rem; color:#bae6fd; background:rgba(2,132,199,0.14); padding:8px; border-radius:8px; white-space:pre-line; }',
      '.v30k-foot { display:flex; align-items:center; justify-content:space-between; padding:10px 16px; border-top:1px solid rgba(148,163,184,0.2); gap:8px; }',
      '.v30k-pager { min-height:44px; padding:8px 14px; border-radius:10px; border:1px solid rgba(56,189,248,0.4); background:#1e293b; color:#fff; font-weight:700; cursor:pointer; }',
      '.v30k-pager:disabled { opacity:0.4; cursor:not-allowed; }'
    ].join('\n');
    document.head.appendChild(s);
  }
  function getFiltered() {
    if (!words) return [];
    var q = query.trim().toLowerCase();
    var band = BANDS.find(function (b) { return b.id === activeBand; }) || BANDS[0];
    var saved = activeBand === 'saved' ? getSavedSet() : null;
    var out = [];
    var start = activeBand === 'saved' ? 0 : band.min;
    var end = activeBand === 'saved' ? words.length : Math.min(band.max, words.length);
    for (var i = start; i < end; i++) {
      var w = words[i];
      if (saved && !saved.has(w)) continue;
      if (q && w.indexOf(q) === -1) continue;
      out.push({ w: w, idx: i });
    }
    return out;
  }
  function renderList() {
    var grid = document.getElementById('v30kGrid');
    var meta = document.getElementById('v30kMeta');
    var prev = document.getElementById('v30kPrev');
    var next = document.getElementById('v30kNext');
    var pageInfo = document.getElementById('v30kPageInfo');
    if (!grid) return;
    if (!words) { grid.innerHTML = '<p style="color:#94a3b8">Carregando 30.000 palavras...</p>'; return; }
    var list = getFiltered();
    var totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (page >= totalPages) page = totalPages - 1;
    var slice = list.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    var saved = getSavedSet();
    if (meta) meta.textContent = list.length.toLocaleString('pt-BR') + ' palavras encontradas (base total: ' + words.length.toLocaleString('pt-BR') + ')';
    if (pageInfo) pageInfo.textContent = 'Pagina ' + (page + 1) + ' de ' + totalPages;
    if (prev) prev.disabled = page <= 0;
    if (next) next.disabled = page >= totalPages - 1;
    grid.innerHTML = '';
    if (!slice.length) { grid.innerHTML = '<p style="color:#94a3b8">Nenhuma palavra encontrada para este filtro.</p>'; return; }
    var frag = document.createDocumentFragment();
    slice.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'v30k-card';
      var isSaved = saved.has(item.w);
      card.innerHTML =
        '<div class="v30k-top"><span class="v30k-word">' + item.w + '</span><span class="v30k-tag">' + getCefr(item.idx) + ' #' + (item.idx + 1) + '</span></div>' +
        '<div class="v30k-actions">' +
          '<button type="button" class="v30k-btn v30k-speak" aria-label="Ouvir pronuncia de ' + item.w + '">🔊 Ouvir</button>' +
          '<button type="button" class="v30k-btn v30k-ai" aria-label="Traduzir e ver exemplo de ' + item.w + '">🤖 IA</button>' +
          '<button type="button" class="v30k-btn v30k-fav" aria-label="Salvar ' + item.w + '">' + (isSaved ? '★' : '☆') + '</button>' +
        '</div>' +
        '<div class="v30k-ai-out" role="status" aria-live="polite"></div>';
      card.querySelector('.v30k-speak').addEventListener('click', function () { speakWord(item.w); });
      var outEl = card.querySelector('.v30k-ai-out');
      card.querySelector('.v30k-ai').addEventListener('click', function () { askAIForWord(item.w, outEl); });
      var favBtn = card.querySelector('.v30k-fav');
      favBtn.addEventListener('click', function () {
        var s = getSavedSet();
        if (s.has(item.w)) s.delete(item.w); else s.add(item.w);
        saveSet(s);
        favBtn.textContent = s.has(item.w) ? '★' : '☆';
        if (activeBand === 'saved') renderList();
      });
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }
  function loadWords() {
    if (words || loading) return;
    loading = true;
    fetch(VOCAB_URL)
      .then(function (r) { return r.text(); })
      .then(function (txt) {
        words = txt.split(/\r?\n/).map(function (w) { return w.trim(); }).filter(Boolean);
        loading = false;
        renderList();
      })
      .catch(function () {
        loading = false;
        var grid = document.getElementById('v30kGrid');
        if (grid) grid.innerHTML = '<p style="color:#fca5a5">Erro ao carregar vocab-30k.txt.</p>';
      });
  }
  function ensureModal() {
    if (document.getElementById('walaceVocab30kModal')) return;
    ensureStyles();
    var m = document.createElement('div');
    m.id = 'walaceVocab30kModal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-label', 'Vocabulario 30.000 Palavras');
    m.innerHTML =
      '<div class="v30k-box">' +
        '<div class="v30k-head">' +
          '<h2>📚 Vocabulario 30K (Ingles)</h2>' +
          '<button type="button" class="v30k-close" id="v30kClose" aria-label="Fechar Vocabulario 30K">×</button>' +
        '</div>' +
        '<div class="v30k-controls">' +
          '<input type="search" id="v30kSearch" class="v30k-search" placeholder="Buscar entre 30.000 palavras em ingles..." aria-label="Buscar entre 30.000 palavras em ingles" />' +
          '<div class="v30k-bands" id="v30kBands"></div>' +
          '<div class="v30k-meta" id="v30kMeta" aria-live="polite">Carregando...</div>' +
        '</div>' +
        '<div class="v30k-grid" id="v30kGrid"></div>' +
        '<div class="v30k-foot">' +
          '<button type="button" class="v30k-pager" id="v30kPrev">◀ Anterior</button>' +
          '<span id="v30kPageInfo" style="font-size:0.85rem;color:#cbd5e1"></span>' +
          '<button type="button" class="v30k-pager" id="v30kNext">Proxima ▶</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
    var bandsWrap = document.getElementById('v30kBands');
    BANDS.forEach(function (b) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'v30k-band' + (b.id === activeBand ? ' active' : '');
      btn.textContent = b.label;
      btn.addEventListener('click', function () {
        activeBand = b.id;
        page = 0;
        var all = bandsWrap.querySelectorAll('.v30k-band');
        for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
        btn.classList.add('active');
        renderList();
      });
      bandsWrap.appendChild(btn);
    });
    document.getElementById('v30kClose').addEventListener('click', function () { m.classList.remove('open'); });
    m.addEventListener('click', function (ev) { if (ev.target === m) m.classList.remove('open'); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && m.classList.contains('open')) m.classList.remove('open'); });
    document.getElementById('v30kSearch').addEventListener('input', function (ev) { query = ev.target.value || ''; page = 0; renderList(); });
    document.getElementById('v30kPrev').addEventListener('click', function () { if (page > 0) { page--; renderList(); } });
    document.getElementById('v30kNext').addEventListener('click', function () { page++; renderList(); });
  }
  function openVocab30k() {
    ensureModal();
    document.getElementById('walaceVocab30kModal').classList.add('open');
    loadWords();
    renderList();
  }
  function mountButton() {
    if (document.getElementById('walaceVocab30kOpenBtn')) return;
    ensureStyles();
    var anchor = document.querySelector('a.wlab-btn-ghost') || document.querySelector('.wlab-actions');
    if (!anchor || !anchor.parentNode) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'walaceVocab30kOpenBtn';
    btn.textContent = '📚 Vocabulario 30K';
    btn.addEventListener('click', openVocab30k);
    anchor.parentNode.insertBefore(btn, anchor.nextSibling);
  }
  window.WalaceVocab30K = { open: openVocab30k };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', mountButton); }
  else { mountButton(); }
  setTimeout(mountButton, 800);
  setTimeout(mountButton, 2000);
})();
/* === WALACE BOT 2.0 - INTEGRACAO VOCABULARIO 30K NO PLANO DE ESTUDO E LICOES === */
(function () {
  if (window.__walaceVocabPlanBridgeLoaded) return;
  window.__walaceVocabPlanBridgeLoaded = true;

  var VOCAB_URL = 'assets/vocab-30k.txt';
  var FALLBACK_CHAT_URL = 'https:' + '//walace-bot-2-0-definitivo.walace-baieta2017.workers.dev/api/chat';
  var planWords = null;
  var planLoading = false;

  var LEVEL_MAP = {
    iniciante: { label: 'Iniciante (A1 · 1–1.000)', band: 'A1', min: 0, max: 1000 },
    basico: { label: 'Básico (A2 · 1.001–2.500)', band: 'A2', min: 1000, max: 2500 },
    intermediario: { label: 'Intermediário (B1/B2 · 2.501–10.000)', band: 'B1', min: 2500, max: 10000 },
    avancado: { label: 'Avançado (C1/C2 · 10.001–30.000)', band: 'C1', min: 10000, max: 30000 }
  };

  function norm(txt) {
    return String(txt || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function detectLevelKey(text) {
    var t = norm(text);
    if (t.indexOf('avancad') !== -1 || t.indexOf('c1') !== -1 || t.indexOf('c2') !== -1) return 'avancado';
    if (t.indexOf('intermediar') !== -1 || t.indexOf('b1') !== -1 || t.indexOf('b2') !== -1) return 'intermediario';
    if (t.indexOf('basic') !== -1 || t.indexOf('a2') !== -1) return 'basico';
    return 'iniciante';
  }
  function speakWord(w) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(w);
      u.lang = 'en-US';
      u.rate = 0.88;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }
  function getChatEndpoint() {
    try {
      var ep = window.WalaceAI && window.WalaceAI.getConfig && window.WalaceAI.getConfig().endpoint;
      if (ep) return ep.replace(/\/api\/fala\/?$/i, '/api/chat');
    } catch (_) {}
    return FALLBACK_CHAT_URL;
  }
  function askWordAI(word, levelKey, outEl) {
    outEl.textContent = 'Consultando IA...';
    outEl.style.display = 'block';
    fetch(getChatEndpoint(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mensagem: 'Traduza "' + word + '" para portugues e crie 1 exemplo curto adequado ao nivel ' + levelKey + '.',
        nivel_usuario: levelKey === 'basico' ? 'iniciante' : levelKey
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var pt = (d && (d.fala_pt || d.resposta)) || 'Sem resposta no momento.';
        var en = (d && d.frase_en) ? ('\nExemplo: ' + d.frase_en) : '';
        outEl.textContent = pt + en;
      })
      .catch(function () { outEl.textContent = 'Nao foi possivel consultar a IA agora.'; });
  }
  function pickWordsFor(levelKey, seedText, count) {
    if (!planWords || !planWords.length) return [];
    var cfg = LEVEL_MAP[levelKey] || LEVEL_MAP.iniciante;
    var start = Math.min(cfg.min, planWords.length - 1);
    var end = Math.min(cfg.max, planWords.length);
    var span = Math.max(1, end - start);
    var hash = 0;
    var s = String(seedText || levelKey);
    for (var i = 0; i < s.length; i++) hash = ((hash * 31) + s.charCodeAt(i)) >>> 0;
    var picked = [];
    var used = {};
    var step = Math.max(1, Math.floor(span / (count + 3)));
    for (var k = 0; k < count * 3 && picked.length < count; k++) {
      var idx = start + ((hash + k * step) % span);
      var w = planWords[idx];
      if (w && w.length >= 3 && !used[w]) {
        used[w] = true;
        picked.push({ w: w, rank: idx + 1 });
      }
    }
    return picked;
  }
  function openVocabAtBand(bandId) {
    if (window.WalaceVocab30K && typeof window.WalaceVocab30K.open === 'function') {
      window.WalaceVocab30K.open();
      setTimeout(function () {
        var btns = document.querySelectorAll('#v30kBands .v30k-band');
        for (var i = 0; i < btns.length; i++) {
          if ((btns[i].textContent || '').indexOf(bandId) === 0) {
            btns[i].click();
            break;
          }
        }
      }, 120);
    }
  }
  function ensurePlanStyles() {
    if (document.getElementById('walace-vocab-plan-style')) return;
    var st = document.createElement('style');
    st.id = 'walace-vocab-plan-style';
    st.textContent = [
      '.v30k-plan-box { margin: 14px 0; padding: 14px; border-radius: 14px; background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(56, 189, 248, 0.35); color: #f8fafc; }',
      '.v30k-plan-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }',
      '.v30k-plan-title { font-size: 0.98rem; font-weight: 800; color: #e0f2fe; margin: 0; }',
      '.v30k-plan-more { min-height: 44px; padding: 8px 14px; border-radius: 10px; border: 1px solid #38bdf8; background: #0369a1; color: #ffffff; font-weight: 700; font-size: 0.85rem; cursor: pointer; }',
      '.v30k-plan-chips { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 8px; }',
      '.v30k-plan-item { background: #1e293b; border: 1px solid rgba(148, 163, 184, 0.25); border-radius: 10px; padding: 8px 10px; display: flex; flex-direction: column; gap: 6px; }',
      '.v30k-plan-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }',
      '.v30k-plan-w { font-weight: 800; color: #ffffff; font-size: 0.95rem; }',
      '.v30k-plan-r { font-size: 0.72rem; color: #7dd3fc; font-weight: 700; }',
      '.v30k-plan-btns { display: flex; gap: 6px; }',
      '.v30k-plan-btn { min-width: 44px; min-height: 44px; flex: 1; border-radius: 8px; border: 1px solid rgba(148, 163, 184, 0.3); background: #0f172a; color: #e2e8f0; font-size: 0.82rem; font-weight: 700; cursor: pointer; }',
      '.v30k-plan-out { display: none; font-size: 0.8rem; color: #bae6fd; background: rgba(3, 105, 161, 0.22); padding: 6px 8px; border-radius: 8px; white-space: pre-line; }'
    ].join('\n');
    document.head.appendChild(st);
  }
  function buildVocabBox(levelKey, titleText, seedText, count) {
    ensurePlanStyles();
    var cfg = LEVEL_MAP[levelKey] || LEVEL_MAP.iniciante;
    var box = document.createElement('section');
    box.className = 'v30k-plan-box';
    box.setAttribute('data-v30k-box', '1');
    box.setAttribute('aria-label', titleText);
    var items = pickWordsFor(levelKey, seedText, count);
    box.innerHTML =
      '<div class="v30k-plan-head">' +
        '<h3 class="v30k-plan-title">📚 ' + titleText + ' — ' + cfg.label + '</h3>' +
        '<button type="button" class="v30k-plan-more">Explorar nível ' + cfg.band + ' (30K) →</button>' +
      '</div>' +
      '<div class="v30k-plan-chips"></div>';
    box.querySelector('.v30k-plan-more').addEventListener('click', function () { openVocabAtBand(cfg.band); });
    var grid = box.querySelector('.v30k-plan-chips');
    items.forEach(function (it) {
      var card = document.createElement('div');
      card.className = 'v30k-plan-item';
      card.innerHTML =
        '<div class="v30k-plan-row"><span class="v30k-plan-w">' + it.w + '</span><span class="v30k-plan-r">#' + it.rank + '</span></div>' +
        '<div class="v30k-plan-btns">' +
          '<button type="button" class="v30k-plan-btn v-spk" aria-label="Ouvir ' + it.w + '">🔊</button>' +
          '<button type="button" class="v30k-plan-btn v-ai" aria-label="Traduzir ' + it.w + '">🤖 IA</button>' +
        '</div>' +
        '<div class="v30k-plan-out" role="status" aria-live="polite"></div>';
      card.querySelector('.v-spk').addEventListener('click', function () { speakWord(it.w); });
      var out = card.querySelector('.v30k-plan-out');
      card.querySelector('.v-ai').addEventListener('click', function () { askWordAI(it.w, levelKey, out); });
      grid.appendChild(card);
    });
    return box;
  }
  function injectIntoStudyContent() {
    if (!planWords) return;
    var view = document.getElementById('view');
    if (!view) return;
    if (view.querySelector('.embedded-game-wrap')) return;
    var headings = view.querySelectorAll('h2, h3');
    var injectedAnyTrack = false;
    for (var i = 0; i < headings.length; i++) {
      var h = headings[i];
      if (h.getAttribute('data-v30k-done') === '1') { injectedAnyTrack = true; continue; }
      var txt = norm(h.textContent);
      if (txt.indexOf('licoes') !== -1 && (txt.indexOf('iniciante') !== -1 || txt.indexOf('basico') !== -1 || txt.indexOf('intermediario') !== -1 || txt.indexOf('avancado') !== -1)) {
        var lvl = detectLevelKey(txt);
        h.setAttribute('data-v30k-done', '1');
        var box = buildVocabBox(lvl, 'Vocabulário do Plano', lvl + '-' + new Date().toDateString(), 6);
        var anchor = (h.parentNode && h.parentNode !== view && h.parentNode.parentNode) ? h.parentNode : h; 
        anchor.parentNode.insertBefore(box, anchor.nextSibling);
        injectedAnyTrack = true;
      }
    }
    if (!injectedAnyTrack && !view.querySelector('[data-v30k-box="1"]')) {
      var fullText = (view.textContent || '').trim();
      if (fullText.length > 40) {
        var activeTitleEl = view.querySelector('h2, h3, .lesson-title, .ficha-title');
        var titleStr = activeTitleEl ? activeTitleEl.textContent.trim() : 'Vocabulário 30K desta Etapa';
        var detectedLvl = detectLevelKey(titleStr + ' ' + fullText.slice(0, 300));
        var lessonBox = buildVocabBox(detectedLvl, 'Vocabulário 30K desta Lição', titleStr, 8);
        view.appendChild(lessonBox);
      }
    }
  }
  function loadPlanVocab() {
    if (planWords) { injectIntoStudyContent(); return; }
    if (planLoading) return;
    planLoading = true;
    fetch(VOCAB_URL)
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (txt) {
        planLoading = false;
        if (!txt) return;
        planWords = txt.split(/\r?\n/).map(function (w) { return w.trim(); }).filter(Boolean);
        injectIntoStudyContent();
      })
      .catch(function () { planLoading = false; });
  }
  var __planBooted = false; function boot() { if (__planBooted) return; __planBooted = true;
    loadPlanVocab();
    var view = document.getElementById('view');
    if (view && typeof MutationObserver !== 'undefined') {
      var timer = null;
      var obs = new MutationObserver(function () {
        clearTimeout(timer);
        timer = setTimeout(injectIntoStudyContent, 180);
      });
      obs.observe(view, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
  setTimeout(boot, 1000);
})();
