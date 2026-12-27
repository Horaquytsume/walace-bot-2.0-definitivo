(function () {
  "use strict";

  const NEURO_KEY = "walace_neuro_focus_v1";
  const ENTRADA_SESSION_KEY = "walace_entrada_done_v1";
  const BANNER_SRC = "assets/img/topbar-walace-2-0.png"; const BANNER_FALLBACK_SRC = "assets/img/topbar-walace-2-0.webp";
  let pauseTimer = null;
  let globalMuted = false;

  function isNeuroFocus() {
    try {
      return localStorage.getItem(NEURO_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function setNeuroFocus(enabled) {
    try {
      localStorage.setItem(NEURO_KEY, enabled ? "1" : "0");
    } catch (_) {}
    document.body.classList.toggle("walace-neuro-focus", enabled);
    document.body.dataset.motion = enabled ? "none" : "auto";
    const btn = document.getElementById("btnNeuroFocus");
    if (btn) btn.setAttribute("aria-pressed", enabled ? "true" : "false");
    if (enabled && window.WalaceRobotBridge) {
      window.WalaceRobotBridge.setPose("idle", { calm: true });
    }
  }

  function applyBannerAndTitle() {
    const bg = document.querySelector("img.topbar-bg");
    if (bg) {
      bg.onerror = () => { if (bg.dataset.fallbackApplied) return; bg.dataset.fallbackApplied = "1"; bg.src = BANNER_FALLBACK_SRC; }; bg.src = BANNER_SRC;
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

  function setupMusicControls() {
    const tMusic = document.getElementById("tMusic");
    if (!tMusic) return;

    if (!document.getElementById("tNextMusic")) {
      const nextBtn = document.createElement("button");
      nextBtn.id = "tNextMusic";
      nextBtn.type = "button";
      nextBtn.title = "Trocar de música";
      nextBtn.setAttribute("aria-label", "Trocar de música");
      nextBtn.textContent = "⏭️";
      nextBtn.addEventListener("click", () => {
        if (typeof window.nextMusicTrack === "function") {
          window.nextMusicTrack();
        } else {
          window.dispatchEvent(new CustomEvent("walace:next-music"));
        }
      });
      tMusic.insertAdjacentElement("afterend", nextBtn);
    }

    const syncMusicLabel = () => {
      const audio = document.querySelector("audio#bgMusic, audio[data-role='music']");
      const playing = audio ? !audio.paused : tMusic.dataset.playing === "true";
      tMusic.setAttribute("aria-pressed", playing ? "true" : "false");
      tMusic.title = playing ? "Pausar música" : "Tocar música";
    };

    tMusic.addEventListener("click", () => {
      setTimeout(syncMusicLabel, 60);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        const audio = document.querySelector("audio#bgMusic, audio[data-role='music']");
        if (audio && !audio.paused) {
          audio.pause();
          tMusic.dataset.playing = "false";
          syncMusicLabel();
        }
      }
    });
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

    const updateContext = (sec) => {
      view.dataset.sec = sec;
      const heading = view.querySelector("h2, h3, .lesson-title");
      window.__walaceActiveContext = {
        section: sec,
        lessonTitle: heading ? heading.textContent.trim() : "",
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

  function setupNeuroFocusUI() {
    const targetBar = document.querySelector(".streak, .topbar-actions, .topbar") || document.body;
    if (!document.getElementById("btnNeuroFocus")) {
      const btn = document.createElement("button");
      btn.id = "btnNeuroFocus";
      btn.type = "button";
      btn.textContent = "🧩 Modo Foco";
      btn.setAttribute("aria-pressed", isNeuroFocus() ? "true" : "false");
      btn.addEventListener("click", () => setNeuroFocus(!isNeuroFocus()));
      targetBar.appendChild(btn);
    }

    if (!document.getElementById("walaceFocusBar")) {
      const bar = document.createElement("div");
      bar.id = "walaceFocusBar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Controles de Foco");
      bar.innerHTML = [
        '<button type="button" id="btnPauseOneMin">⏸️ Pausa 1 min</button>',
        '<span id="pauseCountdown" aria-live="polite"></span>',
        '<button type="button" id="btnMuteAll">🔇 Silenciar tudo</button>'
      ].join(" ");
      document.body.insertBefore(bar, document.body.firstChild.nextSibling || document.body.firstChild);

      const pauseBtn = bar.querySelector("#btnPauseOneMin");
      const countdown = bar.querySelector("#pauseCountdown");
      const muteBtn = bar.querySelector("#btnMuteAll");

      pauseBtn.addEventListener("click", () => {
        if (pauseTimer) {
          clearInterval(pauseTimer);
          pauseTimer = null;
          countdown.textContent = "";
          pauseBtn.textContent = "⏸️ Pausa 1 min";
          return;
        }
        let left = 60;
        countdown.textContent = "Respire fundo: " + left + "s";
        pauseBtn.textContent = "▶️ Retomar";
        pauseTimer = setInterval(() => {
          left -= 1;
          if (left <= 0) {
            clearInterval(pauseTimer);
            pauseTimer = null;
            countdown.textContent = "Pausa concluída!";
            pauseBtn.textContent = "⏸️ Pausa 1 min";
          } else {
            countdown.textContent = "Respire fundo: " + left + "s";
          }
        }, 1000);
      });

      muteBtn.addEventListener("click", () => {
        globalMuted = !globalMuted;
        document.querySelectorAll("audio, video").forEach((m) => {
          m.muted = globalMuted;
          if (globalMuted && !m.paused) m.pause();
        });
        if (globalMuted && "speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
        muteBtn.textContent = globalMuted ? "🔊 Reativar áudio" : "🔇 Silenciar tudo";
        muteBtn.setAttribute("aria-pressed", globalMuted ? "true" : "false");
      });
    }

    setNeuroFocus(isNeuroFocus());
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

    const closeModal = () => {
      try {
        sessionStorage.setItem(ENTRADA_SESSION_KEY, "1");
      } catch (_) {}
      overlay.remove();
    };

    const renderStep = () => {
      let bodyHtml = "";
      if (state.step === 1) {
        bodyHtml =
          '<p><strong>Passo 1 de 3:</strong> Como você está agora?</p>' +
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
          '<p><strong>Passo 2 de 3:</strong> Quanto tempo você tem hoje?</p>' +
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
          '<p><strong>Passo 3 de 3:</strong> Qual jeito prefere estudar agora?</p>' +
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
          '<p><strong>Seu plano do dia está pronto!</strong></p>' +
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
            ? '<p><button type="button" id="entradaEnableFocus" class="entrada-choice is-selected">🧩 Ativar Modo Foco agora</button></p>'
            : "") +
          '<p><button type="button" id="entradaStartLesson" class="entrada-choice is-selected">🚀 Iniciar próxima lição</button></p>';
      }

      overlay.innerHTML =
        '<div class="entrada-card">' +
        '<h2 id="entradaTitle">Bem-vindo ao Walace Bot 2.0</h2>' +
        '<p class="entrada-disclaimer">Orientação de estudo para adaptar sua sessão — não é diagnóstico.</p>' +
        bodyHtml +
        '<div class="entrada-actions">' +
        '<button type="button" id="entradaSkip">Pular</button>' +
        (state.step <= 3 ? '<button type="button" id="entradaNext">Próximo</button>' : '<button type="button" id="entradaClose">Fechar</button>') +
        "</div>" +
        "</div>";

      overlay.querySelectorAll(".entrada-choice[data-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state[btn.dataset.key] = btn.dataset.val;
          renderStep();
        });
      });
      const skip = overlay.querySelector("#entradaSkip");
      if (skip) skip.addEventListener("click", closeModal);
      const closeBtn = overlay.querySelector("#entradaClose");
      if (closeBtn) closeBtn.addEventListener("click", closeModal);
      const next = overlay.querySelector("#entradaNext");
      if (next)
        next.addEventListener("click", () => {
          state.step += 1;
          renderStep();
        });
      const enableFocus = overlay.querySelector("#entradaEnableFocus");
      if (enableFocus)
        enableFocus.addEventListener("click", () => {
          setNeuroFocus(true);
          enableFocus.textContent = "✅ Modo Foco ativado";
        });
      const startLesson = overlay.querySelector("#entradaStartLesson");
      if (startLesson)
        startLesson.addEventListener("click", () => {
          closeModal();
          const nextLesson = document.querySelector(".lesson-card:not(.done), [data-lesson-status='pending'], .tabs button");
          if (nextLesson && typeof nextLesson.click === "function") nextLesson.click();
        });
    };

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
      happy() { this.setPose("happy"); },
      oops() { this.setPose("oops"); },
      think() { this.setPose("think"); },
      talk(active) {
        this.setPose(active ? "talk" : "idle");
        if (window.Walace3D && typeof window.Walace3D.setLipSync === "function") {
          window.Walace3D.setLipSync(!!active && !isNeuroFocus());
        }
      },
      idle() { this.setPose("idle"); },
      getContext() { return window.__walaceActiveContext || { section: "lessons", lessonTitle: "" }; }
    };

    window.addEventListener("walace:quiz-correct", () => window.WalaceRobotBridge.happy());
    window.addEventListener("walace:quiz-wrong", () => window.WalaceRobotBridge.oops());
    window.addEventListener("walace:ai-thinking", () => window.WalaceRobotBridge.think());
    window.addEventListener("walace:ai-audio-start", () => window.WalaceRobotBridge.talk(true));
    window.addEventListener("walace:ai-audio-end", () => window.WalaceRobotBridge.talk(false));
  }

  function init() {
    applyBannerAndTitle();
    setupMusicControls();
    setupSectionSync();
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
