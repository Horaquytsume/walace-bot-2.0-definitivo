(function () {
  "use strict";
  if (window.__WALACE_ENHANCEMENTS_LOADED__) return;
  window.__WALACE_ENHANCEMENTS_LOADED__ = true;

  var RENDER_HOST = "walace-bot-2-0-definitivo.onrender.com";
  var API_BASE = ["https:", "", RENDER_HOST].join("/");
  var BUILD_TAG = "v11.4-suite20";
  var LS_KEYS = {
    a11y: "walace_a11y_v1",
    srs: "walace_srs_v1",
    savedWords: "walace_saved_words_v1",
    streak: "walace_streak_v1",
    doneLessons: "walace_done_lessons_v1",
    badges: "walace_badges_v1", weeklyXp: "walace_weekly_xp_v1"
  };

  var SAMPLE_PHRASES = [
    { en: "Good morning, how are you today?", pt: "Bom dia, como você está hoje?", level: "Iniciante" },
    { en: "I would like a cup of coffee, please.", pt: "Eu gostaria de uma xícara de café, por favor.", level: "Iniciante" },
    { en: "Where is the boarding gate for my flight?", pt: "Onde fica o portão de embarque do meu voo?", level: "Intermediário" },
    { en: "Could you speak a little more slowly?", pt: "Você poderia falar um pouco mais devagar?", level: "Iniciante" },
    { en: "I have been studying English every day.", pt: "Eu tenho estudado inglês todos os dias.", level: "Intermediário" },
    { en: "Thank you for the opportunity to interview today.", pt: "Obrigado pela oportunidade de entrevista hoje.", level: "Avançado" },
    { en: "Excuse me, how much does this jacket cost?", pt: "Com licença, quanto custa esta jaqueta?", level: "Iniciante" },
    { en: "I have a reservation under my name.", pt: "Eu tenho uma reserva no meu nome.", level: "Intermediário" }
  ];

  var VOCAB_PAIRS = [
    { en: "Morning", pt: "Manhã" },
    { en: "Coffee", pt: "Café" },
    { en: "Airport", pt: "Aeroporto" },
    { en: "Ticket", pt: "Passagem" },
    { en: "Interview", pt: "Entrevista" },
    { en: "Water", pt: "Água" },
    { en: "Friend", pt: "Amigo" },
    { en: "Book", pt: "Livro" },
    { en: "Travel", pt: "Viagem" },
    { en: "Work", pt: "Trabalho" },
    { en: "House", pt: "Casa" },
    { en: "Time", pt: "Tempo" }
  ];

  var ROLEPLAYS = [
    { id: "airport", icon: "✈️", title: "Aeroporto e Imigração", goal: "Passar pelo check-in e responder à imigração.", prompt: "Vamos fazer um Roleplay de Aeroporto em inglês! Você é o atendente da imigração e eu sou o passageiro. Faça uma pergunta curta por vez em inglês (com tradução breve) e corrija minha resposta com gentileza." },
    { id: "interview", icon: "💼", title: "Entrevista de Emprego", goal: "Apresentar sua experiência e responder 3 perguntas.", prompt: "Vamos fazer um Roleplay de Entrevista de Emprego em inglês! Você é o recrutador. Comece me cumprimentando e pedindo para eu falar sobre mim em inglês, corrigindo cada resposta." },
    { id: "restaurant", icon: "🍽️", title: "Restaurante", goal: "Pedir prato principal, bebida e a conta.", prompt: "Vamos fazer um Roleplay em um Restaurante em inglês! Você é o garçom. Pergunte o que eu gostaria de beber e comer, uma etapa por vez." },
    { id: "hotel", icon: "🏨", title: "Check-in no Hotel", goal: "Confirmar reserva e perguntar sobre café da manhã e Wi-Fi.", prompt: "Vamos fazer um Roleplay de Check-in no Hotel em inglês! Você é o recepcionista. Peça meu nome e confirmação de reserva." },
    { id: "shopping", icon: "🛍️", title: "Compras e Preços", goal: "Perguntar preço, tamanho e forma de pagamento.", prompt: "Vamos fazer um Roleplay em uma Loja em inglês! Você é o vendedor. Pergunte como pode ajudar." }
  ];

  function readLS(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function writeLS(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  }

  var ttsDBPromise = null;
  function openTtsDB() {
    if (ttsDBPromise) return ttsDBPromise;
    ttsDBPromise = new Promise(function (resolve) {
      if (!window.indexedDB) return resolve(null);
      try {
        var req = indexedDB.open("walace_tts_cache_v1", 1);
        req.onupgradeneeded = function (e) {
          var db = e.target.result;
          if (!db.objectStoreNames.contains("clips")) {
            db.createObjectStore("clips", { keyPath: "k" });
          }
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { resolve(null); };
      } catch (_) { resolve(null); }
    });
    return ttsDBPromise;
  }

  function idbGet(key) {
    return openTtsDB().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction("clips", "readonly");
          var req = tx.objectStore("clips").get(key);
          req.onsuccess = function () { resolve(req.result ? req.result.v : null); };
          req.onerror = function () { resolve(null); };
        } catch (_) { resolve(null); }
      });
    });
  }

  function idbSet(key, val) {
    return openTtsDB().then(function (db) {
      if (!db) return;
      try {
        var tx = db.transaction("clips", "readwrite");
        tx.objectStore("clips").put({ k: key, v: val, ts: Date.now() });
      } catch (_) {}
    });
  }

  function idbCount() {
    return openTtsDB().then(function (db) {
      if (!db) return 0;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction("clips", "readonly");
          var req = tx.objectStore("clips").count();
          req.onsuccess = function () { resolve(req.result || 0); };
          req.onerror = function () { resolve(0); };
        } catch (_) { resolve(0); }
      });
    });
  }

  function showToast(msg, durationMs) {
    var el = document.getElementById("wlab-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "wlab-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("show"); }, durationMs || 3500);
  }

  function speakLocalFallback(text, lang, rate) {
    if (!window.speechSynthesis || !text) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang || "en-US";
      u.rate = rate || 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }
  var neuralAudioCache = Object.create(null); var activeNeuralAudio = null; function getNeuralApiBase() { var cfg = window.WALACE_AI_CONFIG || {}; var base = cfg.apiBase || cfg.baseUrl || cfg.backendUrl || cfg.url || API_BASE || ""; return String(base).replace(/\/+$/, ""); } function getPreferredEnVoice() { try { return String(localStorage.getItem("walace_voz_en") || "").trim() || "en-US-AndrewNeural"; } catch (_) { return "en-US-AndrewNeural"; } } function playNeuralBase64(b64, rate, onFail) { try { if (activeNeuralAudio) { try { activeNeuralAudio.pause(); } catch (_) {} activeNeuralAudio = null; } var src = b64.indexOf("data:") === 0 ? b64 : "data:audio/mp3;base64," + b64.trim(); var audio = new Audio(src); activeNeuralAudio = audio; audio.playbackRate = rate || 1.0; audio.onerror = function () { activeNeuralAudio = null; if (onFail) onFail(); }; var p = audio.play(); if (p && typeof p.catch === "function") { p.catch(function () { activeNeuralAudio = null; if (onFail) onFail(); }); } } catch (_) { if (onFail) onFail(); } } function speakNeural(text, lang, rate) { var clean = String(text || "").trim(); if (!clean) return; var targetLang = lang || "en-US"; var targetRate = rate || 1.0; if (typeof navigator !== "undefined" && navigator.onLine === false) { speakLocalFallback(clean, targetLang, targetRate); return; } var voice = targetLang.indexOf("en") === 0 ? getPreferredEnVoice() : "pt-BR-AntonioNeural"; var cacheKey = "lab_tts:" + voice + ":" + clean; var fallback = function () { speakLocalFallback(clean, targetLang, targetRate); }; if (neuralAudioCache[cacheKey]) { playNeuralBase64(neuralAudioCache[cacheKey], targetRate, fallback); return; } idbGet(cacheKey).then(function (cached) { if (cached) { neuralAudioCache[cacheKey] = cached; playNeuralBase64(cached, targetRate, fallback); return; } var controller = typeof AbortController !== "undefined" ? new AbortController() : null; var timer = setTimeout(function () { if (controller) { try { controller.abort(); } catch (_) {} } }, 5000); var payload = targetLang.indexOf("en") === 0 ? { texto_en: clean, voz_en: voice } : { texto_pt: clean, voz_pt: voice }; fetch(getNeuralApiBase() + "/api/fala", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: controller ? controller.signal : undefined }).then(function (res) { clearTimeout(timer); if (!res.ok) throw new Error("http_" + res.status); return res.json(); }).then(function (data) { var b64 = (data && (data.audio_en_b64 || data.audio_b64 || data.audio_en || data.audio_pt_b64 || data.audio)) || ""; if (!b64 || typeof b64 !== "string") { fallback(); return; } neuralAudioCache[cacheKey] = b64; idbSet(cacheKey, b64); playNeuralBase64(b64, targetRate, fallback); }).catch(function () { clearTimeout(timer); fallback(); }); }).catch(fallback); }
  
  function installFetchEnhancer() {
    if (!window.fetch || window.__WALACE_FETCH_WRAPPED__) return;
    window.__WALACE_FETCH_WRAPPED__ = true;
    var origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : (input && input.url) || "";
      var isRenderApi = url.indexOf(RENDER_HOST + "/api/") !== -1;
      if (!isRenderApi) return origFetch(input, init);

      var isFala = url.indexOf("/api/fala") !== -1;
      var bodyStr = (init && typeof init.body === "string") ? init.body : "";
      var cacheKey = isFala && bodyStr ? "fala:" + bodyStr : null;

      var coldTimer = setTimeout(function () {
        showToast("⚡ Acordando o servidor do Walace (Render)... aguarde alguns segundos.", 4500);
      }, 3500);

      var runNetwork = function () {
        return origFetch(input, init).then(function (res) {
          clearTimeout(coldTimer);
          if (cacheKey && res.ok) {
            res.clone().text().then(function (txt) { idbSet(cacheKey, txt); }).catch(function () {});
          }
          return res;
        }).catch(function (err) {
          clearTimeout(coldTimer);
          if (isFala && bodyStr) {
            try {
              var parsed = JSON.parse(bodyStr);
              var txt = parsed.texto_en || parsed.texto || parsed.texto_pt || "";
              if (txt) {
                showToast("🔊 Usando voz local enquanto o servidor desperta.", 3000);
                speakLocalFallback(txt, parsed.texto_en ? "en-US" : "pt-BR", 1.0);
              }
            } catch (_) {}
          }
          throw err;
        });
      };

      if (!cacheKey) return runNetwork();
      return idbGet(cacheKey).then(function (cachedText) {
        if (cachedText) {
          clearTimeout(coldTimer);
          return new Response(cachedText, {
            status: 200,
            headers: { "Content-Type": "application/json", "X-Walace-Cache": "HIT" }
          });
        }
        return runNetwork();
      });
    };
  }

  function injectStyles() {
    if (document.getElementById("wlab-styles")) return;
    var css = [
      "img.mv, img.mv.enter, img.mv.enter.fit { background: transparent !important; object-fit: cover !important; object-position: 50% 100% !important; }",
      "div#robot.avatar { overflow: hidden; border-radius: 18px; }",
      "body.walace-hc { filter: contrast(1.18) saturate(1.1); }",
      "body.walace-hc .bubble, body.walace-hc .ficha, body.walace-hc #wlab-modal { border: 2px solid #38bdf8 !important; }",
      "body.walace-rm *, body.walace-rm *::before, body.walace-rm *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }",
      "@media (min-width: 1080px) {",
      "  main { display: grid !important; grid-template-columns: 330px minmax(0, 1fr) !important; column-gap: 22px !important; align-items: start !important; max-width: 1360px !important; margin: 0 auto !important; padding: 10px 24px 96px !important; }",
      "  main > header.topbar, main > nav.tabs, #wlab-streak-bar { grid-column: 1 / -1 !important; }", "  header.topbar { position: relative !important; top: auto !important; }",
      "  main > section#stage.stage { grid-column: 1 !important; position: sticky !important; top: 12px !important; width: 100% !important; max-width: 330px !important; margin: 0 !important; padding: 14px !important; flex-direction: column !important; align-items: center !important; }",
      "  main > #view { grid-column: 2 !important; min-width: 0 !important; }",
      "  section#stage.stage div#bub.bubble { max-width: 100% !important; font-size: 0.92rem !important; }",
      "  div.menu { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 14px !important; }",
      "}",
      "@media (min-width: 1320px) {",
      "  div.menu { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }",
      "}",
      "#wlab-streak-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; max-width: 960px; width: 100%; margin: 4px auto 12px auto; padding: 10px 14px; border-radius: 16px; background: linear-gradient(135deg, rgba(15,23,42,0.92), rgba(30,41,59,0.88)); border: 1px solid rgba(56,189,248,0.28); color: #e2e8f0; font-family: system-ui, -apple-system, sans-serif; font-size: 13px; box-shadow: 0 8px 24px rgba(0,0,0,0.25); }",
      ".wlab-stat-group { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }",
      ".wlab-pill { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 999px; background: rgba(14,165,233,0.16); border: 1px solid rgba(56,189,248,0.3); font-weight: 600; color: #f8fafc; }",
      ".wlab-btn { cursor: pointer; border: 1px solid rgba(56,189,248,0.45); background: linear-gradient(135deg, #0284c7, #2563eb); color: #fff; font-weight: 700; padding: 6px 12px; border-radius: 10px; font-size: 13px; transition: transform 0.15s ease, filter 0.15s ease; }",
      ".wlab-btn:hover { filter: brightness(1.1); transform: translateY(-1px); }",
      ".wlab-btn-ghost { cursor: pointer; border: 1px solid rgba(148,163,184,0.35); background: rgba(30,41,59,0.75); color: #e2e8f0; font-weight: 600; padding: 5px 10px; border-radius: 10px; font-size: 12px; }",
      ".wlab-btn-ghost.active { background: #0284c7; border-color: #38bdf8; color: #fff; }",
      "#wlab-lesson-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 14px 0; padding: 10px 12px; border-radius: 14px; background: rgba(15,23,42,0.85); border: 1px solid rgba(56,189,248,0.22); }",
      "#wlab-lesson-search { flex: 1 1 200px; min-width: 160px; padding: 8px 12px; border-radius: 10px; border: 1px solid rgba(148,163,184,0.35); background: rgba(2,6,23,0.7); color: #f8fafc; font-size: 13px; outline: none; }",
      "#wlab-lesson-search:focus { border-color: #38bdf8; }",
      ".wlab-srs-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }",
      ".wlab-srs-btn { cursor: pointer; border: none; border-radius: 8px; padding: 4px 8px; font-size: 11px; font-weight: 700; color: #fff; }",
      ".wlab-srs-hard { background: #dc2626; } .wlab-srs-med { background: #d97706; } .wlab-srs-easy { background: #16a34a; }",
      "#wlab-srs-banner { margin-bottom: 10px; padding: 10px 14px; border-radius: 12px; background: rgba(14,165,233,0.14); border: 1px solid rgba(56,189,248,0.35); color: #e0f2fe; font-size: 13px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }",
      "#wlab-word-pop { position: fixed; z-index: 100001; max-width: 280px; padding: 12px; border-radius: 14px; background: #0f172a; border: 1px solid #38bdf8; color: #f8fafc; box-shadow: 0 12px 32px rgba(0,0,0,0.45); font-family: system-ui, sans-serif; font-size: 13px; display: none; }",
      ".wlab-clickable-word { cursor: pointer; border-bottom: 1px dotted rgba(56,189,248,0.65); padding: 0 1px; border-radius: 3px; }",
      ".wlab-clickable-word:hover { background: rgba(56,189,248,0.2); }",
      "#wlab-backdrop { position: fixed; inset: 0; z-index: 100000; background: rgba(2,6,23,0.72); backdrop-filter: blur(6px); display: none; align-items: center; justify-content: center; padding: 14px; }",
      "#wlab-backdrop.open { display: flex; }",
      "#wlab-modal { width: 100%; max-width: 740px; max-height: 88vh; overflow-y: auto; border-radius: 20px; background: #0f172a; border: 1px solid rgba(56,189,248,0.38); color: #f1f5f9; padding: 18px; font-family: system-ui, -apple-system, sans-serif; box-shadow: 0 24px 60px rgba(0,0,0,0.55); }",
      ".wlab-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin: 12px 0 14px 0; border-bottom: 1px solid rgba(148,163,184,0.2); padding-bottom: 10px; }",
      ".wlab-card { background: rgba(30,41,59,0.72); border: 1px solid rgba(148,163,184,0.22); border-radius: 14px; padding: 12px; margin-bottom: 10px; }",
      ".wlab-word-ok { color: #4ade80; font-weight: 700; margin-right: 5px; } .wlab-word-miss { color: #f87171; font-weight: 700; text-decoration: underline; margin-right: 5px; }",
      ".wlab-chip { display: inline-block; cursor: pointer; margin: 4px; padding: 6px 10px; border-radius: 10px; background: rgba(14,165,233,0.2); border: 1px solid rgba(56,189,248,0.4); color: #f8fafc; font-weight: 600; }",
      ".wlab-mem-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }",
      ".wlab-mem-card { cursor: pointer; min-height: 58px; border-radius: 10px; border: 1px solid rgba(56,189,248,0.35); background: #1e293b; color: #f8fafc; font-weight: 700; font-size: 13px; padding: 6px; }",
      ".wlab-mem-card.matched { background: #14532d; border-color: #4ade80; color: #bbf7d0; }",
      "#wlab-toast { position: fixed; bottom: 84px; left: 50%; transform: translateX(-50%) translateY(16px); z-index: 100002; background: #0f172a; color: #f8fafc; border: 1px solid #38bdf8; padding: 10px 16px; border-radius: 999px; font-size: 13px; font-weight: 600; opacity: 0; pointer-events: none; transition: opacity 0.25s, transform 0.25s; box-shadow: 0 10px 28px rgba(0,0,0,0.4); }",
      "#wlab-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }"
    ].join("\n");
    var style = document.createElement("style");
    style.id = "wlab-styles";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function applyA11y() {
    var cfg = readLS(LS_KEYS.a11y, { fontScale: 100, hc: false, rm: false });
    document.documentElement.style.fontSize = cfg.fontScale + "%";
    document.body.classList.toggle("walace-hc", !!cfg.hc);
    document.body.classList.toggle("walace-rm", !!cfg.rm);
  }

  function updateStreakOnVisit() {
    var today = new Date().toISOString().slice(0, 10);
    var data = readLS(LS_KEYS.streak, { days: 0, lastDate: "", minutesToday: 0, dateMin: today });
    if (data.lastDate !== today) {
      var yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      data.days = (data.lastDate === yest) ? (data.days + 1) : 1;
      data.lastDate = today;
      data.minutesToday = 0;
      data.dateMin = today;
      writeLS(LS_KEYS.streak, data);
    }
    if (data.days >= 3) unlockBadge("streak3", "🔥 3 Dias Seguidos");
    unlockBadge("first", "🌱 Primeiro Passo");
    return data;
  }

  function unlockBadge(id, label) {
    var badges = readLS(LS_KEYS.badges, {});
    if (!badges[id]) {
      badges[id] = { label: label, at: new Date().toISOString() };
      writeLS(LS_KEYS.badges, badges);
    }
  }

  function getWeeklyXp() { var now = new Date(); var d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())); var day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() - day + 1); var weekKey = d.toISOString().slice(0, 10); var data = readLS(LS_KEYS.weeklyXp, { week: weekKey, xp: 0 }); if (!data || data.week !== weekKey) { data = { week: weekKey, xp: 0 }; writeLS(LS_KEYS.weeklyXp, data); } return data; } function getXpRank(xp) { if (xp >= 160) return "Mestre"; if (xp >= 120) return "Fluente"; if (xp >= 80) return "Conversador"; if (xp >= 40) return "Explorador"; return "Aprendiz"; } function addWeeklyXp(amount) { var data = getWeeklyXp(); data.xp = (Number(data.xp) || 0) + (Number(amount) || 0); writeLS(LS_KEYS.weeklyXp, data); var el = document.getElementById("wlab-xp-pill"); if (el) el.textContent = "⭐ XP: " + data.xp + "/200 (" + getXpRank(data.xp) + ")"; return data; } function renderStreakBar() {
    var main = document.querySelector("main");
    if (!main || document.getElementById("wlab-streak-bar")) return;
    var streak = updateStreakOnVisit();
    var done = readLS(LS_KEYS.doneLessons, []);
    var badges = readLS(LS_KEYS.badges, {});
    var badgeCount = Object.keys(badges).length;

    var bar = document.createElement("section");
    bar.id = "wlab-streak-bar";
    bar.setAttribute("aria-label", "Progresso e Ferramentas do Walace Bot");

    var left = document.createElement("div");
    left.className = "wlab-stat-group";

    var p1 = document.createElement("span");
    p1.className = "wlab-pill";
    p1.id = "wlab-streak-days";
    p1.textContent = "🔥 Ofensiva: " + streak.days + " dia(s)";

    var p2 = document.createElement("span");
    p2.className = "wlab-pill";
    p2.id = "wlab-min-goal";
    p2.textContent = "⏱️ Meta: " + streak.minutesToday + "/15 min";

    var p3 = document.createElement("span");
    p3.className = "wlab-pill";
    p3.textContent = "📚 Trilha: " + done.length + "/39 lições";

    var p4 = document.createElement("span");
    p4.className = "wlab-pill";
    p4.textContent = "🏅 " + badgeCount + " medalha(s)";

    left.appendChild(p1);
    left.appendChild(p2);
    left.appendChild(p3);
    left.appendChild(p4); var xpData = getWeeklyXp(); var p5 = document.createElement("span"); p5.className = "wlab-pill"; p5.id = "wlab-xp-pill"; p5.textContent = "⭐ XP: " + xpData.xp + "/200 (" + getXpRank(xpData.xp) + ")"; left.appendChild(p5);

    var right = document.createElement("div");
    right.className = "wlab-stat-group";

    var btnLab = document.createElement("button");
    btnLab.type = "button";
    btnLab.className = "wlab-btn";
    btnLab.textContent = "✨ Lab de Inglês & Ferramentas";
    btnLab.addEventListener("click", function () { openLabModal("pronuncia"); });

    var btnResumo = document.createElement("button");
    btnResumo.type = "button";
    btnResumo.className = "wlab-btn-ghost";
    btnResumo.textContent = "📋 Resumo da Aula";
    btnResumo.addEventListener("click", function () { openLabModal("resumo"); });

    var btnTutor = document.createElement("a");
    btnTutor.href = "integracao-ia/frontend/tutor/";
    btnTutor.className = "wlab-btn-ghost";
    btnTutor.textContent = "🎯 Tutor Fonético";
    right.appendChild(btnTutor);
    right.appendChild(btnResumo);
    right.appendChild(btnLab);
    bar.appendChild(left);
    bar.appendChild(right);

    var tabs = main.querySelector("nav.tabs");
    if (tabs && tabs.nextSibling) {
      main.insertBefore(bar, tabs.nextSibling);
    } else {
      main.insertBefore(bar, main.firstChild);
    }

    setInterval(function () {
      if (document.hidden) return;
      var s = readLS(LS_KEYS.streak, { days: 1, lastDate: new Date().toISOString().slice(0, 10), minutesToday: 0 });
      s.minutesToday = (s.minutesToday || 0) + 1;
      writeLS(LS_KEYS.streak, s);
      var el = document.getElementById("wlab-min-goal");
      if (el) el.textContent = "⏱️ Meta: " + s.minutesToday + "/15 min";
    }, 60000);
  }

  function enhanceImagesAndDom() {
    var imgs = document.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      if (!imgs[i].getAttribute("loading")) imgs[i].setAttribute("loading", "lazy");
      if (!imgs[i].getAttribute("decoding")) imgs[i].setAttribute("decoding", "async");
    }
    injectLessonFilters();
    injectSrsOnFichas();
    makeWordsClickable();
  }

  function injectLessonFilters() {
    var menu = document.querySelector("#view div.menu");
    if (!menu || document.getElementById("wlab-lesson-filters")) return;

    var bar = document.createElement("div");
    bar.id = "wlab-lesson-filters";

    var input = document.createElement("input");
    input.id = "wlab-lesson-search";
    input.type = "search";
    input.placeholder = "🔎 Buscar lição por tema ou palavra...";
    bar.appendChild(input);

    var levels = ["Todas", "Iniciante", "Intermediário", "Avançado", "Concluídas", "Pendentes"];
    var activeFilter = "Todas";
    var btns = [];

    function applyFilter() {
      var q = (input.value || "").trim().toLowerCase();
      var done = readLS(LS_KEYS.doneLessons, []);
      var cards = document.querySelectorAll("#view div.menu button.lesson-art-card");
      cards.forEach(function (card, idx) {
        var txt = (card.textContent || card.getAttribute("aria-label") || card.getAttribute("title") || "").toLowerCase();
        var level = idx < 13 ? "Iniciante" : (idx < 26 ? "Intermediário" : "Avançado");
        var isDone = done.indexOf(idx) !== -1;
        var matchText = !q || txt.indexOf(q) !== -1;
        var matchLevel =
          activeFilter === "Todas" ||
          activeFilter === level ||
          (activeFilter === "Concluídas" && isDone) ||
          (activeFilter === "Pendentes" && !isDone);
        card.style.display = (matchText && matchLevel) ? "" : "none";
      });
    }

    levels.forEach(function (lvl) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "wlab-btn-ghost" + (lvl === "Todas" ? " active" : "");
      b.textContent = lvl;
      b.addEventListener("click", function () {
        activeFilter = lvl;
        btns.forEach(function (x) { x.classList.toggle("active", x === b); });
        applyFilter();
      });
      btns.push(b);
      bar.appendChild(b);
    });

    input.addEventListener("input", applyFilter);
    menu.parentNode.insertBefore(bar, menu);

    document.querySelectorAll("#view div.menu button.lesson-art-card").forEach(function (card, idx) {
      if (card.dataset.wlabTracked) return;
      card.dataset.wlabTracked = "1";
      card.addEventListener("click", function () {
        var done = readLS(LS_KEYS.doneLessons, []);
        if (done.indexOf(idx) === -1) {
          done.push(idx);
          writeLS(LS_KEYS.doneLessons, done); addWeeklyXp(10);
        }
      });
    });
  }

  function injectSrsOnFichas() {
    var list = document.querySelector("#libResults div.ficha-list");
    if (!list) return;
    var srs = readLS(LS_KEYS.srs, {});
    var now = Date.now();
    var dueCount = 0;
    Object.keys(srs).forEach(function (k) {
      if (srs[k] && srs[k].nextDue <= now) dueCount++;
    });

    if (!document.getElementById("wlab-srs-banner")) {
      var banner = document.createElement("div");
      banner.id = "wlab-srs-banner";
      banner.textContent = "🧠 Revisão Espaçada (SRS): " + dueCount + " ficha(s) vencida(s) hoje • " + Object.keys(srs).length + " agendada(s)";
      list.parentNode.insertBefore(banner, list);
    }

    var fichas = list.querySelectorAll("div.ficha");
    fichas.forEach(function (ficha) {
      if (ficha.querySelector(".wlab-srs-row")) return;
      var enEl = ficha.querySelector(".ficha-en");
      var key = enEl ? enEl.textContent.trim() : "";
      if (!key) return;

      var row = document.createElement("div");
      row.className = "wlab-srs-row";

      [
        { cls: "wlab-srs-hard", label: "Difícil (1d)", days: 1 },
        { cls: "wlab-srs-med", label: "Médio (3d)", days: 3 },
        { cls: "wlab-srs-easy", label: "Fácil (7d)", days: 7 }
      ].forEach(function (opt) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "wlab-srs-btn " + opt.cls;
        b.textContent = opt.label;
        b.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var map = readLS(LS_KEYS.srs, {});
          map[key] = { days: opt.days, nextDue: Date.now() + opt.days * 86400000 };
          writeLS(LS_KEYS.srs, map);
          unlockBadge("srs", "🧠 Mestre do SRS"); addWeeklyXp(10);
          showToast("✅ '" + key.slice(0, 24) + "' agendada para daqui a " + opt.days + " dia(s).");
        });
        row.appendChild(b);
      });

      var main = ficha.querySelector(".ficha-main") || ficha;
      main.appendChild(row);
    });
  }

  function makeWordsClickable() {
    var targets = document.querySelectorAll(".ficha-en, .walace-msg-bot");
    targets.forEach(function (el) {
      if (el.dataset.wlabWords) return;
      el.dataset.wlabWords = "1";
      var text = el.textContent || "";
      if (!text.trim() || el.children.length > 0) return;
      var frag = document.createDocumentFragment();
      text.split(/(\s+)/).forEach(function (tok) {
        if (/^[A-Za-z][A-Za-z'-]{1,}$/.test(tok)) {
          var sp = document.createElement("span");
          sp.className = "wlab-clickable-word";
          sp.textContent = tok;
          sp.addEventListener("click", function (ev) {
            ev.stopPropagation();
            openWordPopover(tok, ev.clientX, ev.clientY);
          });
          frag.appendChild(sp);
        } else {
          frag.appendChild(document.createTextNode(tok));
        }
      });
      el.textContent = "";
      el.appendChild(frag);
    });
  }

  function openWordPopover(word, x, y) {
    var pop = document.getElementById("wlab-word-pop");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "wlab-word-pop";
      document.body.appendChild(pop);
      document.addEventListener("click", function () { pop.style.display = "none"; });
    }
    pop.textContent = "";
    var title = document.createElement("div");
    title.style.fontWeight = "700";
    title.style.marginBottom = "6px";
    title.textContent = "🔤 " + word;

    var trans = document.createElement("div");
    trans.style.fontSize = "12px";
    trans.style.color = "#94a3b8";
    trans.style.marginBottom = "8px";
    trans.textContent = "Carregando tradução rápida...";

    var actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "6px";

    var btnSpeak = document.createElement("button");
    btnSpeak.type = "button";
    btnSpeak.className = "wlab-btn-ghost";
    btnSpeak.textContent = "🔊 Ouvir";
    btnSpeak.addEventListener("click", function (e) {
      e.stopPropagation();
      speakNeural(word, "en-US", 0.9);
    });

    var btnSave = document.createElement("button");
    btnSave.type = "button";
    btnSave.className = "wlab-btn";
    btnSave.textContent = "⭐ Salvar ficha";
    btnSave.addEventListener("click", function (e) {
      e.stopPropagation();
      var saved = readLS(LS_KEYS.savedWords, []);
      if (saved.indexOf(word) === -1) {
        saved.push(word);
        writeLS(LS_KEYS.savedWords, saved);
      }
      showToast("⭐ '" + word + "' salva nas suas fichas pessoais!");
      pop.style.display = "none";
    });

    actions.appendChild(btnSpeak);
    actions.appendChild(btnSave);
    pop.appendChild(title);
    pop.appendChild(trans);
    pop.appendChild(actions);

    pop.style.left = Math.min(window.innerWidth - 290, Math.max(10, x)) + "px";
    pop.style.top = Math.min(window.innerHeight - 150, Math.max(10, y + 12)) + "px";
    pop.style.display = "block";

    var pair = VOCAB_PAIRS.find(function (p) { return p.en.toLowerCase() === word.toLowerCase(); });
    if (pair) {
      trans.textContent = "Tradução: " + pair.pt;
    } else {
      fetch(API_BASE + "/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensagem: "Traduza apenas a palavra inglesa '" + word + "' para português em até 6 palavras." })
      }).then(function (r) { return r.json(); }).then(function (d) {
        trans.textContent = (d && (d.resposta || d.texto_pt)) ? (d.resposta || d.texto_pt).slice(0, 90) : "Toque em Ouvir para praticar.";
      }).catch(function () {
        trans.textContent = "Toque em Ouvir ou Salvar ficha.";
      });
    }
  }

  function openLabModal(initialTab) {
    var backdrop = document.getElementById("wlab-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "wlab-backdrop";
      var modal = document.createElement("div");
      modal.id = "wlab-modal";
      backdrop.appendChild(modal);
      document.body.appendChild(backdrop);
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) backdrop.classList.remove("open");
      });
    }
    backdrop.classList.add("open");
    renderLabContent(initialTab || "pronuncia");
  }

  function renderLabContent(activeTab) {
    var modal = document.getElementById("wlab-modal");
    if (!modal) return;
    modal.textContent = "";

    var head = document.createElement("div");
    head.style.display = "flex";
    head.style.justifyContent = "space-between";
    head.style.alignItems = "center";
    var h = document.createElement("h3");
    h.style.margin = "0";
    h.textContent = "✨ Lab de Inglês & Ferramentas — Walace Bot";
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "wlab-btn-ghost";
    closeBtn.textContent = "✕ Fechar";
    closeBtn.addEventListener("click", function () {
      document.getElementById("wlab-backdrop").classList.remove("open");
    });
    head.appendChild(h);
    head.appendChild(closeBtn);
    modal.appendChild(head);

    var tabs = [
      { id: "pronuncia", label: "🎙️ Pronúncia" },
      { id: "roleplay", label: "🎭 Roleplay" },
      { id: "ditado", label: "✍️ Ditado" },
      { id: "jogos", label: "🎮 Mini-Jogos" },
      { id: "resumo", label: "📋 Resumo IA" },
      { id: "adaptativa", label: "\uD83E\uDDE0 IA Adaptativa" }, { id: "a11y", label: "♿ Visual & Backup" },
      { id: "diag", label: "🩺 Diagnóstico" }
    ];

    var tabBar = document.createElement("div");
    tabBar.className = "wlab-tabs";
    tabs.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "wlab-btn-ghost" + (t.id === activeTab ? " active" : "");
      b.textContent = t.label;
      b.addEventListener("click", function () { renderLabContent(t.id); });
      tabBar.appendChild(b);
    });
    modal.appendChild(tabBar);

    var body = document.createElement("div");
    modal.appendChild(body);

    if (activeTab === "pronuncia") renderPronunciaTab(body);
    else if (activeTab === "roleplay") renderRoleplayTab(body);
    else if (activeTab === "ditado") renderDitadoTab(body);
    else if (activeTab === "jogos") renderMiniJogosTab(body);
    else if (activeTab === "resumo") renderResumoTab(body); else if (activeTab === "adaptativa") renderAdaptiveAiTab(body);
    else if (activeTab === "a11y") renderA11yBackupTab(body);
    else if (activeTab === "diag") renderDiagTab(body);
  }

  function renderPronunciaTab(container) {
    var idx = Math.floor(Math.random() * SAMPLE_PHRASES.length);
    var card = document.createElement("div");
    card.className = "wlab-card";

    var phraseEl = document.createElement("div");
    phraseEl.style.fontSize = "18px";
    phraseEl.style.fontWeight = "700";
    var ptEl = document.createElement("div");
    ptEl.style.fontSize = "13px";
    ptEl.style.color = "#94a3b8";
    ptEl.style.marginBottom = "10px";
    var resultEl = document.createElement("div");
    resultEl.style.marginTop = "12px";

    function loadPhrase() {
      var item = SAMPLE_PHRASES[idx % SAMPLE_PHRASES.length];
      phraseEl.textContent = item.en;
      ptEl.textContent = item.pt + " (" + item.level + ")";
      resultEl.textContent = "Toque em 'Falar agora' e leia a frase em inglês.";
    }
    loadPhrase();

    var row = document.createElement("div");
    row.style.display = "flex";
    row.style.flexWrap = "wrap";
    row.style.gap = "8px";

    var bListen = document.createElement("button");
    bListen.type = "button";
    bListen.className = "wlab-btn-ghost";
    bListen.textContent = "🔊 Ouvir Normal";
    bListen.addEventListener("click", function () { speakNeural(SAMPLE_PHRASES[idx % SAMPLE_PHRASES.length].en, "en-US", 1.0); });

    var bSlow = document.createElement("button");
    bSlow.type = "button";
    bSlow.className = "wlab-btn-ghost";
    bSlow.textContent = "🐢 Ouvir Lento";
    bSlow.addEventListener("click", function () { speakNeural(SAMPLE_PHRASES[idx % SAMPLE_PHRASES.length].en, "en-US", 0.65); });

    var bMic = document.createElement("button");
    bMic.type = "button";
    bMic.className = "wlab-btn";
    bMic.textContent = "🎙️ Falar agora";
    bMic.addEventListener("click", function () {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        resultEl.textContent = "Seu navegador não suporta reconhecimento de voz. Use o Chrome ou Edge.";
        return;
      }
      var rec = new SR();
      rec.lang = "en-US";
      rec.interimResults = false;
      resultEl.textContent = "🎧 Ouvindo sua pronúncia em inglês...";
      rec.onresult = function (ev) {
        var spoken = (ev.results[0][0].transcript || "").toLowerCase();
        var spokenWords = spoken.replace(/[^a-z0-9'\s]/g, "").split(/\s+/);
        var targetWords = SAMPLE_PHRASES[idx % SAMPLE_PHRASES.length].en.split(/\s+/);
        var hits = 0;
        resultEl.textContent = "";
        var line = document.createElement("div");
        targetWords.forEach(function (w) {
          var clean = w.toLowerCase().replace(/[^a-z0-9']/g, "");
          var ok = spokenWords.indexOf(clean) !== -1;
          if (ok) hits++;
          var sp = document.createElement("span");
          sp.className = ok ? "wlab-word-ok" : "wlab-word-miss";
          sp.textContent = w;
          line.appendChild(sp);
        });
        var pct = Math.round((hits / Math.max(1, targetWords.length)) * 100);
        if (pct >= 80) unlockBadge("pronuncia", "🎙️ Fala Fluente");
        var score = document.createElement("div");
        score.style.marginTop = "6px";
        score.textContent = "Precisão: " + pct + "% • Você disse: \"" + spoken + "\"";
        resultEl.appendChild(line);
        resultEl.appendChild(score);
      };
      rec.onerror = function () { resultEl.textContent = "Não foi possível captar o áudio. Verifique o microfone."; };
      rec.start();
    });

    var bNext = document.createElement("button");
    bNext.type = "button";
    bNext.className = "wlab-btn-ghost";
    bNext.textContent = "➡️ Próxima frase";
    bNext.addEventListener("click", function () { idx++; loadPhrase(); });

    row.appendChild(bListen);
    row.appendChild(bSlow);
    row.appendChild(bMic);
    row.appendChild(bNext);
    card.appendChild(phraseEl);
    card.appendChild(ptEl);
    card.appendChild(row);
    card.appendChild(resultEl);
    container.appendChild(card);
  }

  function renderRoleplayTab(container) {
    ROLEPLAYS.forEach(function (rp) {
      var card = document.createElement("div");
      card.className = "wlab-card";
      card.style.display = "flex";
      card.style.justifyContent = "space-between";
      card.style.alignItems = "center";
      card.style.gap = "10px";

      var info = document.createElement("div");
      var t = document.createElement("div");
      t.style.fontWeight = "700";
      t.textContent = rp.icon + " " + rp.title;
      var g = document.createElement("div");
      g.style.fontSize = "12px";
      g.style.color = "#94a3b8";
      g.textContent = "Objetivo: " + rp.goal;
      info.appendChild(t);
      info.appendChild(g);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wlab-btn";
      btn.textContent = "Iniciar";
      btn.addEventListener("click", function () {
        document.getElementById("wlab-backdrop").classList.remove("open");
        var fabChat = document.querySelector("#walace-fab-chat, #walace-fab-open");
        if (fabChat) fabChat.click();
        setTimeout(function () {
          var inp = document.querySelector("#walace-chat-input, #walace-chat-panel input, #walace-chat-panel textarea");
          var send = document.querySelector("#walace-chat-send, #walace-chat-panel button[type='submit']");
          if (inp) {
            inp.value = rp.prompt;
            inp.dispatchEvent(new Event("input", { bubbles: true }));
            if (send) send.click();
          } else {
            showToast("🎭 Abra o Chat do Walace e diga: " + rp.title);
          }
        }, 250);
      });

      card.appendChild(info);
      card.appendChild(btn);
      container.appendChild(card);
    });
  }

  function renderDitadoTab(container) {
    var idx = Math.floor(Math.random() * SAMPLE_PHRASES.length);
    var card = document.createElement("div");
    card.className = "wlab-card";
    var status = document.createElement("div");
    status.style.marginBottom = "10px";
    status.textContent = "Ouça a frase e monte com os blocos ou digite abaixo:";

    var controls = document.createElement("div");
    controls.style.display = "flex";
    controls.style.gap = "8px";
    controls.style.marginBottom = "10px";

    var chipsWrap = document.createElement("div");
    chipsWrap.style.marginBottom = "10px";

    var inp = document.createElement("input");
    inp.type = "text";
    inp.style.width = "100%";
    inp.style.padding = "8px 10px";
    inp.style.borderRadius = "10px";
    inp.style.border = "1px solid rgba(148,163,184,0.35)";
    inp.style.background = "#020617";
    inp.style.color = "#f8fafc";
    inp.placeholder = "Digite a frase em inglês aqui...";

    var feedback = document.createElement("div");
    feedback.style.marginTop = "10px";

    function loadRound() {
      var item = SAMPLE_PHRASES[idx % SAMPLE_PHRASES.length];
      inp.value = "";
      feedback.textContent = "";
      chipsWrap.textContent = "";
      var words = item.en.split(/\s+/).slice().sort(function () { return Math.random() - 0.5; });
      words.forEach(function (w) {
        var c = document.createElement("button");
        c.type = "button";
        c.className = "wlab-chip";
        c.textContent = w;
        c.addEventListener("click", function () {
          inp.value = (inp.value ? inp.value + " " : "") + w;
        });
        chipsWrap.appendChild(c);
      });
    }

    var bPlay = document.createElement("button");
    bPlay.type = "button";
    bPlay.className = "wlab-btn";
    bPlay.textContent = "🔊 Ouvir Frase";
    bPlay.addEventListener("click", function () { speakNeural(SAMPLE_PHRASES[idx % SAMPLE_PHRASES.length].en, "en-US", 1.0); });

    var bSlow = document.createElement("button");
    bSlow.type = "button";
    bSlow.className = "wlab-btn-ghost";
    bSlow.textContent = "🐢 Lento (0.65x)";
    bSlow.addEventListener("click", function () { speakNeural(SAMPLE_PHRASES[idx % SAMPLE_PHRASES.length].en, "en-US", 0.65); });

    var bCheck = document.createElement("button");
    bCheck.type = "button";
    bCheck.className = "wlab-btn";
    bCheck.textContent = "✅ Conferir";
    bCheck.addEventListener("click", function () {
      var target = SAMPLE_PHRASES[idx % SAMPLE_PHRASES.length].en;
      var norm = function (s) { return s.toLowerCase().replace(/[^a-z0-9'\s]/g, "").trim(); };
      if (norm(inp.value) === norm(target)) {
        unlockBadge("ditado", "✍️ Mestre do Ditado");
        feedback.textContent = "🎉 Perfeito! Tradução: " + SAMPLE_PHRASES[idx % SAMPLE_PHRASES.length].pt;
      } else {
        feedback.textContent = "Quase lá! Frase correta: " + target;
      }
    });

    var bNext = document.createElement("button");
    bNext.type = "button";
    bNext.className = "wlab-btn-ghost";
    bNext.textContent = "➡️ Próxima";
    bNext.addEventListener("click", function () { idx++; loadRound(); });

    controls.appendChild(bPlay);
    controls.appendChild(bSlow);
    controls.appendChild(bCheck);
    controls.appendChild(bNext);
    card.appendChild(status);
    card.appendChild(controls);
    card.appendChild(chipsWrap);
    card.appendChild(inp);
    card.appendChild(feedback);
    container.appendChild(card);
    loadRound();
  }

  function renderMiniJogosTab(container) {
    var memCard = document.createElement("div");
    memCard.className = "wlab-card";
    var memTitle = document.createElement("h4");
    memTitle.style.margin = "0 0 8px 0";
    memTitle.textContent = "🃏 Memória EN / PT";
    var grid = document.createElement("div");
    grid.className = "wlab-mem-grid";

    var sample = VOCAB_PAIRS.slice(0, 6);
    var deck = [];
    sample.forEach(function (p, i) {
      deck.push({ pair: i, text: p.en, lang: "en" });
      deck.push({ pair: i, text: p.pt, lang: "pt" });
    });
    deck.sort(function () { return Math.random() - 0.5; });

    var first = null;
    deck.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wlab-mem-card";
      btn.textContent = "?";
      btn.addEventListener("click", function () {
        if (btn.classList.contains("matched") || btn === first) return;
        btn.textContent = item.text;
        if (item.lang === "en") speakNeural(item.text, "en-US", 0.95);
        if (!first) {
          first = { btn: btn, item: item };
        } else {
          var prev = first;
          first = null;
          if (prev.item.pair === item.pair && prev.item.lang !== item.lang) {
            prev.btn.classList.add("matched");
            btn.classList.add("matched");
          } else {
            setTimeout(function () {
              prev.btn.textContent = "?";
              btn.textContent = "?";
            }, 650);
          }
        }
      });
      grid.appendChild(btn);
    });
    memCard.appendChild(memTitle);
    memCard.appendChild(grid);
    container.appendChild(memCard);

    var quizCard = document.createElement("div");
    quizCard.className = "wlab-card";
    var qTitle = document.createElement("h4");
    qTitle.style.margin = "0 0 8px 0";
    qTitle.textContent = "⚡ Quiz Relâmpago com Áudio";
    var qOut = document.createElement("div");
    qOut.style.marginBottom = "8px";
    var qOpts = document.createElement("div");
    qOpts.style.display = "flex";
    qOpts.style.flexWrap = "wrap";
    qOpts.style.gap = "8px";

    function loadQuiz() {
      var ans = VOCAB_PAIRS[Math.floor(Math.random() * VOCAB_PAIRS.length)];
      var opts = [ans];
      while (opts.length < 4) {
        var cand = VOCAB_PAIRS[Math.floor(Math.random() * VOCAB_PAIRS.length)];
        if (opts.indexOf(cand) === -1) opts.push(cand);
      }
      opts.sort(function () { return Math.random() - 0.5; });
      qOut.textContent = "Qual a tradução da palavra falada?";
      qOpts.textContent = "";
      var play = document.createElement("button");
      play.type = "button";
      play.className = "wlab-btn";
      play.textContent = "🔊 Ouvir palavra";
      play.addEventListener("click", function () { speakNeural(ans.en, "en-US", 0.9); });
      qOpts.appendChild(play);

      opts.forEach(function (o) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "wlab-btn-ghost";
        b.textContent = o.pt;
        b.addEventListener("click", function () {
          if (o === ans) {
            showToast("✅ Acertou! " + ans.en + " = " + ans.pt);
            loadQuiz();
          } else {
            showToast("❌ Tente novamente!");
          }
        });
        qOpts.appendChild(b);
      });
    }
    loadQuiz();
    quizCard.appendChild(qTitle);
    quizCard.appendChild(qOut);
    quizCard.appendChild(qOpts);
    container.appendChild(quizCard);

    var hangCard = document.createElement("div");
    hangCard.className = "wlab-card";
    var hTitle = document.createElement("h4");
    hTitle.style.margin = "0 0 8px 0";
    hTitle.textContent = "🎯 Forca em Inglês";
    var target = VOCAB_PAIRS[Math.floor(Math.random() * VOCAB_PAIRS.length)];
    var word = target.en.toUpperCase();
    var guessed = {};
    var hWord = document.createElement("div");
    hWord.style.fontSize = "20px";
    hWord.style.letterSpacing = "4px";
    hWord.style.marginBottom = "6px";
    var hHint = document.createElement("div");
    hHint.style.fontSize = "12px";
    hHint.style.color = "#94a3b8";
    hHint.textContent = "Dica (PT): " + target.pt;
    var hKeys = document.createElement("div");

    function updateHang() {
      var shown = word.split("").map(function (ch) { return guessed[ch] ? ch : "_"; }).join(" ");
      hWord.textContent = shown;
      if (shown.indexOf("_") === -1) showToast("🎉 Parabéns! Palavra: " + word);
    }
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(function (ch) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "wlab-chip";
      b.style.padding = "4px 7px";
      b.textContent = ch;
      b.addEventListener("click", function () {
        guessed[ch] = true;
        b.disabled = true;
        b.style.opacity = "0.4";
        updateHang();
      });
      hKeys.appendChild(b);
    });
    updateHang();
    hangCard.appendChild(hTitle);
    hangCard.appendChild(hWord);
    hangCard.appendChild(hHint);
    hangCard.appendChild(hKeys);
    container.appendChild(hangCard);
  }

  function renderResumoTab(container) {
    var card = document.createElement("div");
    card.className = "wlab-card";
    var out = document.createElement("div");
    out.style.whiteSpace = "pre-wrap";
    out.style.marginTop = "10px";
    out.textContent = "Clique abaixo para o Walace Bot gerar o resumo da sua sessão atual (3 frases-chave, pontos de atenção e próxima lição recomendada).";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wlab-btn";
    btn.textContent = "✨ Gerar Resumo da Aula";
    btn.addEventListener("click", function () {
      out.textContent = "⏳ Gerando resumo com o Walace Bot...";
      var done = readLS(LS_KEYS.doneLessons, []);
      var saved = readLS(LS_KEYS.savedWords, []);
      fetch(API_BASE + "/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mensagem: "Gere um resumo pós-aula curto em português com: 1) 3 frases-chave em inglês com tradução, 2) 1 dica prática de pronúncia, 3) próxima lição recomendada das 39 lições. Lições já vistas: " + done.length + ". Palavras salvas: " + saved.slice(-6).join(", ")
        })
      }).then(function (r) { return r.json(); }).then(function (d) {
        out.textContent = (d && (d.resposta || d.texto_pt)) || "Resumo indisponível no momento.";
      }).catch(function () {
        out.textContent = "Não foi possível conectar ao servidor agora. Tente novamente em alguns segundos.";
      });
    });

    card.appendChild(btn);
    card.appendChild(out);
    container.appendChild(card);
  }

  function renderA11yBackupTab(container) {
    var cfg = readLS(LS_KEYS.a11y, { fontScale: 100, hc: false, rm: false });
    var aCard = document.createElement("div");
    aCard.className = "wlab-card";
    var aTitle = document.createElement("h4");
    aTitle.style.margin = "0 0 8px 0";
    aTitle.textContent = "♿ Acessibilidade e Conforto Visual";

    var row = document.createElement("div");
    row.style.display = "flex";
    row.style.flexWrap = "wrap";
    row.style.gap = "8px";

    [
      { label: "A-", fn: function () { cfg.fontScale = Math.max(85, cfg.fontScale - 10); } },
      { label: "A (Padrão)", fn: function () { cfg.fontScale = 100; } },
      { label: "A+", fn: function () { cfg.fontScale = Math.min(130, cfg.fontScale + 10); } },
      { label: "Alto Contraste: " + (cfg.hc ? "ON" : "OFF"), fn: function () { cfg.hc = !cfg.hc; } },
      { label: "Reduzir Animações: " + (cfg.rm ? "ON" : "OFF"), fn: function () { cfg.rm = !cfg.rm; } }
    ].forEach(function (act) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "wlab-btn-ghost";
      b.textContent = act.label;
      b.addEventListener("click", function () {
        act.fn();
        writeLS(LS_KEYS.a11y, cfg);
        applyA11y();
        renderLabContent("a11y");
      });
      row.appendChild(b);
    });
    aCard.appendChild(aTitle);
    aCard.appendChild(row);
    container.appendChild(aCard);

    var bCard = document.createElement("div");
    bCard.className = "wlab-card";
    var bTitle = document.createElement("h4");
    bTitle.style.margin = "0 0 8px 0";
    bTitle.textContent = "💾 Backup & Transferência entre Celular e PC";

    var area = document.createElement("textarea");
    area.rows = 3;
    area.style.width = "100%";
    area.style.borderRadius = "10px";
    area.style.background = "#020617";
    area.style.color = "#e2e8f0";
    area.style.padding = "8px";
    area.placeholder = "Cole aqui um código de backup para restaurar...";

    var bRow = document.createElement("div");
    bRow.style.display = "flex";
    bRow.style.flexWrap = "wrap";
    bRow.style.gap = "8px";
    bRow.style.marginTop = "8px";

    var btnGen = document.createElement("button");
    btnGen.type = "button";
    btnGen.className = "wlab-btn";
    btnGen.textContent = "📋 Gerar e Copiar Código";
    btnGen.addEventListener("click", function () {
      var payload = {};
      Object.keys(LS_KEYS).forEach(function (k) { payload[k] = readLS(LS_KEYS[k], null); });
      var code = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
      area.value = code;
      if (navigator.clipboard) navigator.clipboard.writeText(code).catch(function () {});
      showToast("✅ Código de backup copiado!");
    });

    var btnRest = document.createElement("button");
    btnRest.type = "button";
    btnRest.className = "wlab-btn-ghost";
    btnRest.textContent = "📥 Restaurar Código";
    btnRest.addEventListener("click", function () {
      try {
        var obj = JSON.parse(decodeURIComponent(escape(atob(area.value.trim()))));
        Object.keys(LS_KEYS).forEach(function (k) {
          if (obj[k] !== undefined && obj[k] !== null) writeLS(LS_KEYS[k], obj[k]);
        });
        applyA11y();
        showToast("✅ Progresso restaurado com sucesso!");
      } catch (_) {
        showToast("❌ Código de backup inválido.");
      }
    });

    bRow.appendChild(btnGen);
    bRow.appendChild(btnRest);
    bCard.appendChild(bTitle);
    bCard.appendChild(area);
    bCard.appendChild(bRow);
    container.appendChild(bCard);
  }

  function renderDiagTab(container) {
    var card = document.createElement("div");
    card.className = "wlab-card";
    var info = document.createElement("div");
    info.style.lineHeight = "1.7";
    info.textContent = "Testando conexão com o servidor Render...";

    var t0 = performance.now();
    Promise.all([
      fetch(API_BASE + "/health").then(function (r) { return r.json(); }).catch(function () { return null; }),
      idbCount()
    ]).then(function (res) {
      var health = res[0];
      var cachedClips = res[1];
      var ms = Math.round(performance.now() - t0);
      info.textContent = "";
      [
        "Versão do módulo: " + BUILD_TAG,
        "Status da IA (Render): " + (health ? "Online (" + ms + " ms)" : "Acordando / Offline"),
        "Áudios neurais em cache local (IndexedDB): " + cachedClips,
        "PWA Service Worker: " + ("serviceWorker" in navigator ? "Ativo" : "Indisponível"),
        "Palavras salvas: " + readLS(LS_KEYS.savedWords, []).length, "Modelo 3D (walace.glb): " + ((window.Walace3D && typeof window.Walace3D.getReport === "function") ? (function (r) { return r.animations.length + " clipe(s) de animação • " + r.morphTargets.length + " Morph Target(s)"; })(window.Walace3D.getReport()) : "Aguardando Walace3D")
      ].forEach(function (line) {
        var d = document.createElement("div");
        d.textContent = "• " + line;
        info.appendChild(d);
      });
    });

    var btnClear = document.createElement("button");
    btnClear.type = "button";
    btnClear.className = "wlab-btn";
    btnClear.style.marginTop = "12px";
    btnClear.textContent = "🧹 Limpar cache e atualizar site";
    btnClear.addEventListener("click", function () {
      var tasks = [];
      if (window.caches) {
        tasks.push(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }));
      }
      if (window.indexedDB) {
        try { indexedDB.deleteDatabase("walace_tts_cache_v1"); } catch (_) {}
      }
      if ("serviceWorker" in navigator) {
        tasks.push(navigator.serviceWorker.getRegistrations().then(function (regs) {
          return Promise.all(regs.map(function (r) { return r.unregister(); }));
        }));
      }
      Promise.all(tasks).finally(function () {
        showToast("🧹 Cache limpo! Recarregando...");
        setTimeout(function () { window.location.reload(); }, 600);
      });
    });

    card.appendChild(info);
    card.appendChild(btnClear);
    container.appendChild(card);
  }

  function getLabStudentId() { try { var raw = localStorage.getItem("walace_tutor_memory_v1"); if (raw) { var parsed = JSON.parse(raw); if (parsed && parsed.studentId) return String(parsed.studentId); } } catch (_) {} return "walace-default"; } function loadLocalCustomSrsCards() { try { var raw = localStorage.getItem("walace_srs_custom_cards"); var parsed = raw ? JSON.parse(raw) : []; return Array.isArray(parsed) ? parsed : []; } catch (_) { return []; } } function saveLocalCustomSrsCards(cards) { try { localStorage.setItem("walace_srs_custom_cards", JSON.stringify(cards)); } catch (_) {} } function mergeSrsCards(localList, remoteList) { var map = Object.create(null); var out = []; [].concat(localList || [], remoteList || []).forEach(function (c) { if (!c || !c.en) return; var key = String(c.en).trim().toLowerCase(); if (!key || map[key]) return; map[key] = true; out.push(c); }); return out; } function scheduleSrsCard(card, days) { var list = loadLocalCustomSrsCards(); var key = String(card.en || "").trim().toLowerCase(); var now = Date.now(); var due = new Date(now + days * 86400000).toISOString(); var found = false; list = list.map(function (c) { if (String(c && c.en || "").trim().toLowerCase() === key) { found = true; return Object.assign({}, c, { interval_days: days, due_at: due, last_reviewed_at: new Date(now).toISOString() }); } return c; }); if (!found) { list.unshift(Object.assign({}, card, { interval_days: days, due_at: due, last_reviewed_at: new Date(now).toISOString() })); } saveLocalCustomSrsCards(list); } function renderAdaptiveAiTab(container) { var studentId = getLabStudentId(); var apiBase = getNeuralApiBase(); var missionCard = document.createElement("div"); missionCard.className = "wlab-card"; var mTitle = document.createElement("h3"); mTitle.textContent = "\uD83C\uDFAF Miss\u00E3o Di\u00E1ria IA"; var mStatus = document.createElement("div"); mStatus.className = "wlab-muted"; mStatus.textContent = "Carregando mini-desafios..."; var mList = document.createElement("div"); missionCard.appendChild(mTitle); missionCard.appendChild(mStatus); missionCard.appendChild(mList); container.appendChild(missionCard); var fallbackMissions = [ { title: "Desafio 1", phrase_en: "Could you speak a little slower, please?", goal_pt: "Pratique entona\u00E7\u00E3o educada." }, { title: "Desafio 2", phrase_en: "I think this movie is really interesting.", goal_pt: "Foco no som de TH em think e this." }, { title: "Desafio 3", phrase_en: "I actually work from home twice a week.", goal_pt: "Evite o falso cognato actually." } ]; function paintMissions(items, label) { mList.textContent = ""; mStatus.textContent = label; (items || []).slice(0, 3).forEach(function (item, idx) { var row = document.createElement("div"); row.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px;border:1px solid rgba(148,163,184,0.22);border-radius:10px;margin-top:6px;"; var txt = document.createElement("div"); var phrase = String(item.phrase_en || item.en || item.sentence || item.prompt || "").trim(); var goal = String(item.goal_pt || item.pt || item.focus || "").trim(); var titleEl = document.createElement("strong"); titleEl.textContent = (item.title || ("Desafio " + (idx + 1))) + ": "; txt.appendChild(titleEl); var pEl = document.createElement("span"); pEl.textContent = phrase; txt.appendChild(pEl); if (goal) { var gEl = document.createElement("div"); gEl.className = "wlab-muted"; gEl.textContent = goal; txt.appendChild(gEl); } var speakBtn = document.createElement("button"); speakBtn.type = "button"; speakBtn.className = "wlab-btn-ghost"; speakBtn.textContent = "\uD83D\uDD0A Ouvir"; speakBtn.addEventListener("click", function () { if (phrase) speakNeural(phrase, "en-US", 1.0); }); row.appendChild(txt); row.appendChild(speakBtn); mList.appendChild(row); }); } fetch(apiBase + "/api/tutor/mission/" + encodeURIComponent(studentId)).then(function (r) { if (!r.ok) throw new Error("http_" + r.status); return r.json(); }).then(function (data) { var items = data && (data.challenges || data.missions || data.items || (Array.isArray(data) ? data : [])); if (items && items.length) paintMissions(items, "Miss\u00E3o carregada da IA."); else paintMissions(fallbackMissions, "Modo local ativo (3 mini-desafios)."); }).catch(function () { paintMissions(fallbackMissions, "Backend indispon\u00EDvel — exibindo fallback local."); }); var srsCard = document.createElement("div"); srsCard.className = "wlab-card"; var sTitle = document.createElement("h3"); sTitle.textContent = "\uD83C\uDCCF Fichas SRS criadas pela IA"; var sStatus = document.createElement("div"); sStatus.className = "wlab-muted"; sStatus.textContent = "Carregando fichas..."; var sList = document.createElement("div"); srsCard.appendChild(sTitle); srsCard.appendChild(sStatus); srsCard.appendChild(sList); container.appendChild(srsCard); function paintSrs(cards) { sList.textContent = ""; if (!cards.length) { sStatus.textContent = "Nenhuma ficha SRS criada pela IA ainda. Pratique no Tutor por Voz!"; return; } sStatus.textContent = cards.length + " ficha(s) SRS dispon\u00EDvel(is)."; cards.forEach(function (card) { var row = document.createElement("div"); row.style.cssText = "padding:10px;border:1px solid rgba(148,163,184,0.22);border-radius:10px;margin-top:8px;display:grid;gap:6px;"; var head = document.createElement("div"); var enEl = document.createElement("strong"); enEl.textContent = String(card.en || ""); head.appendChild(enEl); if (card.pt) { var ptEl = document.createElement("div"); ptEl.className = "wlab-muted"; ptEl.textContent = String(card.pt); head.appendChild(ptEl); } if (card.tip_pt) { var tipEl = document.createElement("div"); tipEl.className = "wlab-muted"; tipEl.textContent = String(card.tip_pt); head.appendChild(tipEl); } var actions = document.createElement("div"); actions.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;"; var listenBtn = document.createElement("button"); listenBtn.type = "button"; listenBtn.className = "wlab-btn-ghost"; listenBtn.textContent = "\uD83D\uDD0A Ouvir"; listenBtn.addEventListener("click", function () { speakNeural(card.en, "en-US", 1.0); }); actions.appendChild(listenBtn); [ { label: "Dif\u00EDcil 1d", days: 1 }, { label: "M\u00E9dio 3d", days: 3 }, { label: "F\u00E1cil 7d", days: 7 } ].forEach(function (opt) { var b = document.createElement("button"); b.type = "button"; b.className = "wlab-btn-ghost"; b.textContent = opt.label; b.addEventListener("click", function () { scheduleSrsCard(card, opt.days); showToast("Revis\u00E3o agendada em " + opt.days + "d!"); }); actions.appendChild(b); }); row.appendChild(head); row.appendChild(actions); sList.appendChild(row); }); } var localCards = loadLocalCustomSrsCards(); paintSrs(localCards); fetch(apiBase + "/api/tutor/flashcards/" + encodeURIComponent(studentId)).then(function (r) { if (!r.ok) throw new Error("http_" + r.status); return r.json(); }).then(function (data) { var remoteCards = data && (data.flashcards || data.cards || data.items || (Array.isArray(data) ? data : [])); paintSrs(mergeSrsCards(localCards, remoteCards)); }).catch(function () {}); } function init() { document.title = "Walace Bot v11 — Professor de Inglês Interativo";
    installFetchEnhancer();
    injectStyles();
    applyA11y();
    renderStreakBar();
    enhanceImagesAndDom();

    var view = document.getElementById("view") || document.body;
    if (window.MutationObserver && view) {
      var obs = new MutationObserver(function () {
        clearTimeout(obs._t);
        obs._t = setTimeout(enhanceImagesAndDom, 150);
      });
      obs.observe(view, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
