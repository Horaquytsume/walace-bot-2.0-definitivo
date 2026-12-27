(function () {
  "use strict";

  const NEURO_KEY = "walace_neuro_focus_v1";
  const ENTRADA_SESSION_KEY = "walace_entrada_done_v1";
  const BANNER_SRC = "assets/img/topbar-walace-2-0.png";
  const BANNER_FALLBACK_SRC = "assets/img/topbar-walace-2-0.webp";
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

  function injectRouterStyles() {
    if (document.getElementById("walace-router-styles")) return;
    const style = document.createElement("style");
    style.id = "walace-router-styles";
    style.textContent = [
      ".walace-voice-btn{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid rgba(56,189,248,.45);background:linear-gradient(135deg,rgba(14,165,233,.18),rgba(99,102,241,.22));color:inherit;font:600 13px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;transition:transform .15s ease,box-shadow .15s ease,border-color .15s ease}",
      ".walace-voice-btn:hover{border-color:rgba(56,189,248,.85);box-shadow:0 0 0 2px rgba(56,189,248,.2)}",
      ".walace-voice-btn.is-listening{background:linear-gradient(135deg,#0284c7,#4f46e5);color:#fff;border-color:#7dd3fc;box-shadow:0 0 0 3px rgba(56,189,248,.35)}",
      "body.walace-neuro-focus .walace-voice-btn,body.walace-neuro-focus #walaceRouteToast{transition:none!important;animation:none!important}",
      "#walaceRouteToast{position:fixed;left:50%;bottom:20px;transform:translateX(-50%) translateY(12px);z-index:99999;max-width:min(92vw,420px);padding:10px 16px;border-radius:12px;background:rgba(15,23,42,.94);color:#f8fafc;border:1px solid rgba(56,189,248,.45);box-shadow:0 10px 28px rgba(0,0,0,.35);font:500 13px/1.35 system-ui,-apple-system,sans-serif;opacity:0;pointer-events:none;transition:opacity .2s ease,transform .2s ease}",
      "#walaceRouteToast.is-visible{opacity:1;transform:translateX(-50%) translateY(0)}",
      "#walaceRouteToast.is-warn{border-color:rgba(251,191,36,.6)}",
      ".entrada-voice-row{margin:12px 0 6px;display:flex;flex-direction:column;gap:6px;align-items:center}",
      ".entrada-voice-hint{font-size:12px;opacity:.82;margin:0;text-align:center}"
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

  function setupMusicControls() {
    const tMusic = document.getElementById("tMusic");
    if (!tMusic) return;

    if (!document.getElementById("tNextMusic")) {
      const nextBtn = document.createElement("button");
      nextBtn.id = "tNextMusic";
      nextBtn.type = "button";
      nextBtn.title = "Trocar de música";
      nextBtn.setAttribute("aria-label", "Trocar de música");
      nextBtn.textContent = "⏭";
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

  function startPauseOneMin() {
    const bar = document.getElementById("walaceFocusBar");
    const pauseBtn = bar ? bar.querySelector("#btnPauseOneMin") : null;
    if (pauseBtn && !pauseTimer) {
      pauseBtn.click();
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

    if (!document.getElementById("btnVoiceRoute")) {
      const vBtn = document.createElement("button");
      vBtn.id = "btnVoiceRoute";
      vBtn.type = "button";
      vBtn.className = "walace-voice-btn";
      vBtn.textContent = "🎤 Falar e Ir";
      vBtn.title = "Fale ou digite para ir direto a uma lição, aba ou modo";
      vBtn.setAttribute("aria-label", "Falar e ir direto para o conteúdo");
      vBtn.addEventListener("click", () => {
        if (window.WalaceContentRouter) {
          window.WalaceContentRouter.listen(vBtn);
        }
      });
      const neuroBtn = document.getElementById("btnNeuroFocus");
      if (neuroBtn && neuroBtn.parentNode) {
        neuroBtn.insertAdjacentElement("afterend", vBtn);
      } else {
        targetBar.appendChild(vBtn);
      }
    }

    if (!document.getElementById("walaceFocusBar")) {
      const bar = document.createElement("div");
      bar.id = "walaceFocusBar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Controles de Foco");
      bar.innerHTML = [
        '<button type="button" id="btnPauseOneMin">⏸ Pausa 1 min</button>',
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
          pauseBtn.textContent = "⏸ Pausa 1 min";
          return;
        }
        let left = 60;
        countdown.textContent = "Respire fundo: " + left + "s";
        pauseBtn.textContent = "▶ Retomar";
        pauseTimer = setInterval(() => {
          left -= 1;
          if (left <= 0) {
            clearInterval(pauseTimer);
            pauseTimer = null;
            countdown.textContent = "Pausa concluída!";
            pauseBtn.textContent = "⏸ Pausa 1 min";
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
        '<div class="entrada-voice-row">' +
        '<button type="button" id="entradaVoiceBtn" class="walace-voice-btn">🎤 Falar e Ir</button>' +
        '<p class="entrada-voice-hint">Ou diga direto: "viagem", "fichas", "pronúncia", "estou cansado"...</p>' +
        "</div>" +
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
      const entradaVoiceBtn = overlay.querySelector("#entradaVoiceBtn");
      if (entradaVoiceBtn) {
        entradaVoiceBtn.addEventListener("click", () => {
          if (window.WalaceContentRouter) {
            window.WalaceContentRouter.listen(entradaVoiceBtn);
          }
        });
      }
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
      react(pose, opts) {
        const target = pose || "happy";
        if (typeof this[target] === "function" && target !== "react") {
          this[target](opts);
        } else {
          this.setPose(target, opts);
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

  function setupContentRouter() {
    let toastTimer = null;

    function normalize(text) {
      return String(text || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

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
        const hay = normalize(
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

    function getLessonEntries() {
      const entries = [];
      try {
        if (window.__walace && typeof window.__walace.lessons === "function") {
          const list = window.__walace.lessons();
          if (Array.isArray(list)) {
            list.forEach((item, idx) => {
              const title = typeof item === "string" ? item : (item && (item.title || item.name || item.label || item.topic)) || "";
              const desc = item && typeof item === "object" ? (item.desc || item.description || item.keywords || "") : "";
              entries.push({ idx, title: String(title), text: normalize(title + " " + desc), source: "api" });
            });
          }
        }
      } catch (_) {}

      const domButtons = document.querySelectorAll(".menu button, .lesson-card");
      domButtons.forEach((btn, idx) => {
        const label = (btn.textContent || "").trim();
        if (!label) return;
        entries.push({ idx, title: label.replace(/\s+/g, " "), text: normalize(label), el: btn, source: "dom" });
      });
      return entries;
    }

    function openLessonEntry(entry) {
      if (!entry) return false;
      if (entry.source === "api" && window.__walace && typeof window.__walace.start === "function") {
        try {
          window.__walace.start(entry.idx);
          return true;
        } catch (_) {}
      }
      if (entry.el && typeof entry.el.click === "function") {
        entry.el.click();
        return true;
      }
      const domButtons = document.querySelectorAll(".menu button, .lesson-card");
      if (domButtons[entry.idx]) {
        domButtons[entry.idx].click();
        return true;
      }
      return false;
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
      const pending = document.querySelector(".menu button:not(.done), .lesson-card:not(.done), [data-lesson-status='pending']");
      if (pending && typeof pending.click === "function") {
        pending.click();
        return pending.textContent ? pending.textContent.trim().slice(0, 48) : "próxima lição";
      }
      const entries = getLessonEntries();
      if (entries.length > 0) {
        openLessonEntry(entries[0]);
        return entries[0].title.slice(0, 48);
      }
      clickByMatch(".tabs button, [data-sec='lessons']", ["licoes", "lessons"]);
      return "próxima lição pendente";
    }

    function matchLesson(norm) {
      const entries = getLessonEntries();
      if (!entries.length) return null;

      const idxMatch = norm.match(/\b(?:licao|lesson|aula|unidade)\s*(\d+)\b/);
      if (idxMatch) {
        const targetNum = parseInt(idxMatch[1], 10) - 1;
        const byNum = entries.find((e) => e.idx === targetNum);
        if (byNum) return { entry: byNum, label: byNum.title || ("Lição " + (targetNum + 1)) };
      }

      for (const topic of LESSON_TOPICS) {
        if (topic.keys.some((k) => norm.includes(k))) {
          const found = entries.find((e) => topic.keys.some((k) => e.text.includes(k)));
          if (found) return { entry: found, label: found.title || topic.label };
        }
      }

      const stop = new Set(["abrir", "abre", "quero", "estudar", "vamos", "para", "com", "uma", "sobre", "ir", "vai", "licao", "aula", "lesson", "open", "study", "go", "the", "a", "o", "de", "do", "da", "em", "no", "na"]);
      const tokens = norm.split(" ").filter((t) => t.length >= 3 && !stop.has(t));
      if (tokens.length) {
        let best = null;
        let bestScore = 0;
        for (const e of entries) {
          let score = 0;
          for (const t of tokens) {
            if (e.text.includes(t)) score += 1;
          }
          if (score > bestScore) {
            bestScore = score;
            best = e;
          }
        }
        if (best && bestScore > 0) {
          return { entry: best, label: best.title || tokens.join(" ") };
        }
      }
      return null;
    }

    function isCommandLike(text) {
      const norm = normalize(text);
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
      const norm = normalize(text);
      if (!norm) return { routed: false, reason: "empty" };

      // 1) Estado emocional / Modo Neurodivergente / Pausa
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

      // 2) Controles de música
      if (/(proxima|trocar|mudar|pular|next|skip).*(musica|som|trilha|song|track)/.test(norm)) {
        const nextBtn = document.getElementById("tNextMusic");
        if (nextBtn) nextBtn.click();
        else if (typeof window.nextMusicTrack === "function") window.nextMusicTrack();
        else window.dispatchEvent(new CustomEvent("walace:next-music"));
        return confirmRoute("Próxima música", { type: "music" });
      }
      if (/(tocar|pausar|parar|ligar|desligar|play|pause).*(musica|som|trilha|music)/.test(norm) || norm === "musica") {
        const tMusic = document.getElementById("tMusic");
        if (tMusic) tMusic.click();
        return confirmRoute("Música (tocar/pausar)", { type: "music" });
      }

      // 3) Abas e Ferramentas específicas (incl. Lab e Tutor Fonético)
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
          // Mesmo se o botão específico ainda não estiver montado, notifica o evento e confirma a intenção
          window.dispatchEvent(new CustomEvent("walace:route", { detail: { target: route.label, query: text } }));
          return confirmRoute(route.label, { type: "tab" });
        }
      }

      // 4) Lições dinâmicas
      const lessonMatch = matchLesson(norm);
      if (lessonMatch && openLessonEntry(lessonMatch.entry)) {
        return confirmRoute(lessonMatch.label, { type: "lesson" });
      }

      if (!opts || !opts.silent) {
        showToast("🎤 Não encontrei um destino para: \"" + String(text).slice(0, 40) + "\"", true);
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
          triggerBtn.textContent = "🎙️ Ouvindo...";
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
      normalize,
      listen,
      showToast
    };

    // Listener de evento de voz existente
    window.addEventListener("walace:user-speech", (ev) => {
      const txt = typeof ev.detail === "string" ? ev.detail : (ev.detail && (ev.detail.text || ev.detail.transcript)) || "";
      if (txt && isCommandLike(txt)) {
        routeFromSpeech(txt, { silent: true });
      }
    });

    // Listener automático em formulários/inputs de chat (não bloqueia conversa normal em inglês)
    document.addEventListener("submit", (ev) => {
      const form = ev.target;
      if (!form || !form.querySelector) return;
      const input = form.querySelector("input[type='text'], input:not([type]), textarea");
      if (!input || !input.value) return;
      if (isCommandLike(input.value)) {
        routeFromSpeech(input.value, { silent: true });
      }
    }, true);

    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter" || ev.shiftKey) return;
      const el = ev.target;
      if (!el || (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA")) return;
      const hint = normalize((el.id || "") + " " + (el.className || "") + " " + (el.placeholder || ""));
      if (!/(chat|msg|mensagem|pergunta|falar|command|prompt|walace)/.test(hint)) return;
      if (el.value && isCommandLike(el.value)) {
        routeFromSpeech(el.value, { silent: true });
      }
    }, true);
  }

  function init() {
    injectRouterStyles();
    applyBannerAndTitle();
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
      tMusic.setAttribute("aria-label", "Tocar ou pausar música");
      tMusic.setAttribute("title", "Tocar ou pausar música");
    }
    const tNextMusic = document.getElementById("tNextMusic");
    if (tNextMusic) {
      tNextMusic.setAttribute("aria-label", "Trocar de música");
      tNextMusic.setAttribute("title", "Trocar de música");
      tNextMusic.innerHTML =
        '<span style="font-size:1.85rem;line-height:1" aria-hidden="true">⏭️</span>' +
        '<span style="font-size:10px;letter-spacing:.04em;margin-top:4px;font-weight:800;color:#fff">PRÓXIMA</span>';
    }
  }

  function stylePill(btn) {
    if (!btn) return;
    btn.style.display = "inline-flex";
    btn.style.alignItems = "center";
    btn.style.gap = "6px";
    btn.style.padding = "6px 12px";
    btn.style.borderRadius = "999px";
    btn.style.background = "#0f172a";
    btn.style.color = "#f8fafc";
    btn.style.border = "1px solid rgba(148, 163, 184, 0.45)";
    btn.style.fontWeight = "700";
    btn.style.fontSize = "0.85rem";
    btn.style.cursor = "pointer";
    btn.style.textDecoration = "none";
    btn.style.whiteSpace = "nowrap";
  }

  function placeActionButtons() {
    const neuroBtn = document.getElementById("btnNeuroFocus");
    const voiceBtn = document.getElementById("btnVoiceRoute");
    if (!neuroBtn && !voiceBtn) return false;

    if (neuroBtn) {
      if (!neuroBtn.textContent.trim()) neuroBtn.textContent = "🧩 Modo Foco";
      stylePill(neuroBtn);
    }
    if (voiceBtn) {
      if (!voiceBtn.textContent.trim()) voiceBtn.textContent = "🎤 Falar e Ir";
      stylePill(voiceBtn);
    }

    const streakBar = document.getElementById("wlab-streak-bar");
    if (streakBar) {
      if (neuroBtn && neuroBtn.parentElement !== streakBar) streakBar.appendChild(neuroBtn);
      if (voiceBtn && voiceBtn.parentElement !== streakBar) streakBar.appendChild(voiceBtn);
      return true;
    }

    const view = document.getElementById("view");
    if (view && view.parentElement) {
      let wrap = document.getElementById("walace-v2-toolbar-pills");
      if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "walace-v2-toolbar-pills";
        wrap.style.display = "flex";
        wrap.style.flexWrap = "wrap";
        wrap.style.alignItems = "center";
        wrap.style.gap = "8px";
        wrap.style.margin = "8px 0";
        view.parentElement.insertBefore(wrap, view);
      }
      if (neuroBtn && neuroBtn.parentElement !== wrap) wrap.appendChild(neuroBtn);
      if (voiceBtn && voiceBtn.parentElement !== wrap) wrap.appendChild(voiceBtn);
    }
    return false;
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
    placeActionButtons();
    dedupeSearchBars();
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
