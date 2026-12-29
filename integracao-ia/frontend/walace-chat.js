(function () {
  "use strict";

  if (window.__walaceChatLoaded) return;
  window.__walaceChatLoaded = true;

  var MAX_TURNOS = 8;
  var MAX_HIST_TEXT = 400;
  var TIMEOUT_MS = 35000; var LGPD_KEY = "walace_lgpd_ok"; var NIVEL_KEY = "walace_nivel_usuario"; function lerNivelUsuario() { try { var v = String(window.localStorage.getItem(NIVEL_KEY) || "").trim().toLowerCase(); return (v === "iniciante" || v === "intermediario" || v === "avancado") ? v : ""; } catch (_) { return ""; } } function salvarNivelUsuario(nivel) { try { var v = String(nivel || "").trim().toLowerCase(); if (v === "iniciante" || v === "intermediario" || v === "avancado") { window.localStorage.setItem(NIVEL_KEY, v); } else if (v === "") { window.localStorage.removeItem(NIVEL_KEY); } } catch (_) {} }
  var historico = []; var VOZ_PT_KEY = "walace_voz_pt"; var VOZ_EN_KEY = "walace_voz_en"; var SOM_IA_KEY = "walace_som_ia"; var VOZES_PT = [{ id: "pt-BR-AntonioNeural", label: "Antônio — Masculina natural" }, { id: "pt-BR-DonatoNeural", label: "Donato — Masculina firme" }, { id: "pt-BR-FabioNeural", label: "Fábio — Masculina jovem" }, { id: "pt-BR-HumbertoNeural", label: "Humberto — Masculina grave" }, { id: "pt-BR-FranciscaNeural", label: "Francisca — Feminina natural" }, { id: "pt-BR-ThalitaMultilingualNeural", label: "Thalita — Feminina multilíngue" }]; var VOZES_EN = [{ id: "en-US-AndrewNeural", label: "Andrew — Masculina natural" }, { id: "en-US-BrianNeural", label: "Brian — Masculina clara" }, { id: "en-US-GuyNeural", label: "Guy — Masculina expressiva" }, { id: "en-US-JennyNeural", label: "Jenny — Feminina natural" }]; function lerVozPt() { try { var v = String(window.localStorage.getItem(VOZ_PT_KEY) || "").trim(); return v || "pt-BR-AntonioNeural"; } catch (_) { return "pt-BR-AntonioNeural"; } } function lerVozEn() { try { var v = String(window.localStorage.getItem(VOZ_EN_KEY) || "").trim(); return v || "en-US-AndrewNeural"; } catch (_) { return "en-US-AndrewNeural"; } } function somIaAtivo() { try { var v = window.localStorage.getItem(SOM_IA_KEY); if (v === null || v === undefined || v === "") return true; return v === "1" || v === "true"; } catch (_) { return true; } } function salvarPreferenciasVoz(vozPt, vozEn, ativo) { try { if (vozPt) window.localStorage.setItem(VOZ_PT_KEY, String(vozPt).trim()); if (vozEn) window.localStorage.setItem(VOZ_EN_KEY, String(vozEn).trim()); window.localStorage.setItem(SOM_IA_KEY, ativo ? "1" : "0"); } catch (_) {} }
  var falando = false;
  var ouvindo = false;
  var recognition = null;
  var pulsoTimer = null;
  var bocaRoboTimer = null;
  var poseFinalTimer = null;
  var falaToken = 0;
  var falaTimer = null; var audioAtual = null; var audioCtxGlobal = null; var bocaRafId = null; var bocaAudioAtivo = false; var HEARTBEAT_MS = 240000; var heartbeatIniciado = false; var heartbeatTimer = null; function obterHealthUrl() { try { var ep = obterEndpointChat(); if (!ep) return ""; var h = ep.replace(/\/api\/chat\/?$/i, "/health"); return h && h !== ep ? h : ""; } catch (_) { return ""; } } function preAquecerBackend() { try { var healthUrl = obterHealthUrl(); if (healthUrl && typeof fetch === "function") { fetch(healthUrl, { method: "GET", mode: "cors", cache: "no-store" }).catch(function () {}); } } catch (_) {} } function iniciarHeartbeatBackend() { if (heartbeatIniciado) return; heartbeatIniciado = true; preAquecerBackend(); heartbeatTimer = setInterval(function () { if (!document.hidden && navigator.onLine !== false) { preAquecerBackend(); } }, HEARTBEAT_MS); document.addEventListener("visibilitychange", function () { if (!document.hidden && navigator.onLine !== false) { preAquecerBackend(); } }); window.addEventListener("online", function () { preAquecerBackend(); }); } function fetchWithRetry(url, options, cfg) { cfg = cfg || {}; var retries = typeof cfg.retries === "number" ? cfg.retries : 2; var timeoutMs = typeof cfg.timeoutMs === "number" ? cfg.timeoutMs : TIMEOUT_MS; var onRetry = typeof cfg.onRetry === "function" ? cfg.onRetry : function () { try { var st = document.querySelector(".wc-status"); if (st) st.textContent = "Acordando a IA..."; } catch (_) {} }; function attempt(remaining) { var ctrl = typeof AbortController === "function" ? new AbortController() : null; var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, timeoutMs); var opts = {}; if (options) { for (var k in options) { if (Object.prototype.hasOwnProperty.call(options, k)) opts[k] = options[k]; } } if (ctrl) opts.signal = ctrl.signal; return fetch(url, opts).then(function (resp) { clearTimeout(t); if ((resp.status === 502 || resp.status === 503 || resp.status === 504) && remaining > 0) { if (onRetry) { try { onRetry(resp.status); } catch (_) {} } preAquecerBackend(); return new Promise(function (resolve) { setTimeout(resolve, 1500); }).then(function () { return attempt(remaining - 1); }); } return resp; }).catch(function (err) { clearTimeout(t); if (remaining > 0) { if (onRetry) { try { onRetry(err); } catch (_) {} } preAquecerBackend(); return new Promise(function (resolve) { setTimeout(resolve, 1500); }).then(function () { return attempt(remaining - 1); }); } throw err; }); } return attempt(retries); } function obterContextoLicao() { try { var partes = []; var lname = document.getElementById("lname"); if (lname && lname.offsetParent !== null) { var titulo = (lname.innerText || lname.textContent || "").replace(/\s+/g, " ").trim(); if (titulo) partes.push("Lição: " + titulo); } var seletores = ["#stage .prompt", "#stage .question", "#stage .word", ".stage .prompt", ".stage .question", ".exercise-title", ".lesson-prompt", "#question", "#prompt", "#word"]; for (var i = 0; i < seletores.length; i++) { var els = document.querySelectorAll(seletores[i]); for (var j = 0; j < els.length; j++) { var el = els[j]; if (!el || el.offsetParent === null) continue; if (el.closest && el.closest("#walace-chat-panel, #walace-chat-msgs, .wc-panel, .wc-msgs")) continue; var txt = (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim(); if (txt && partes.indexOf(txt) === -1) partes.push(txt); } } var res = partes.join(" | ").replace(/\s+/g, " ").trim(); return res.length > 200 ? res.slice(0, 200).trim() : res; } catch (_) { return ""; } } function conectarBocaAoAudio(audioEl) { var parado = false; function parar() { if (parado) return; parado = true; bocaAudioAtivo = false; if (bocaRafId) { try { cancelAnimationFrame(bocaRafId); } catch (_) {} bocaRafId = null; } try { var bars = document.querySelectorAll(".wc-bar"); for (var bi = 0; bi < bars.length; bi++) bars[bi].style.height = ""; } catch (_) {} } try { var AC = window.AudioContext || window.webkitAudioContext; if (!AC || !audioEl || typeof requestAnimationFrame !== "function") return parar; if (!audioCtxGlobal) audioCtxGlobal = new AC(); if (audioCtxGlobal.state === "suspended" && typeof audioCtxGlobal.resume === "function") audioCtxGlobal.resume().catch(function () {}); var src = audioCtxGlobal.createMediaElementSource(audioEl); var analyser = audioCtxGlobal.createAnalyser(); analyser.fftSize = 256; src.connect(analyser); analyser.connect(audioCtxGlobal.destination); var data = new Uint8Array(analyser.fftSize); bocaAudioAtivo = true; var tick = function () { if (parado || !audioEl || audioEl.paused || audioEl.ended || !falando) { parar(); return; } analyser.getByteTimeDomainData(data); var soma = 0; for (var i = 0; i < data.length; i++) { var v = (data[i] - 128) / 128; soma += v * v; } var rms = Math.sqrt(soma / data.length); var poseAtual = rms > 0.03 ? "talk" : "talkc"; var els = obterElementosRobo(); if (els.robot) { els.robot.dataset.mood = ""; els.robot.classList.add("talk"); els.robot.dataset.pose = poseAtual; } if (els.companionRobot) { els.companionRobot.dataset.mood = ""; els.companionRobot.classList.add("talk"); els.companionRobot.dataset.pose = poseAtual; } var bars = document.querySelectorAll(".wc-bar"); for (var b = 0; b < bars.length; b++) { var fator = 0.65 + 0.35 * Math.sin(b * 1.4 + Date.now() / 70); var h = Math.max(4, Math.min(26, Math.round(5 + rms * 180 * fator))); bars[b].style.height = h + "px"; } bocaRafId = requestAnimationFrame(tick); }; bocaRafId = requestAnimationFrame(tick); return parar; } catch (_) { parar(); return parar; } }
  var vozesDisponiveis = [];
  var bocaAberta = false;
  var ultimaPoseResposta = "happy";
  var modoOuvindoSilencioso = false;

  // Modo contínuo por palavra-chave "Walace Bot"
  var modoContinuo = false;
  var conversaAtiva = false;
  var aguardandoResposta = false;
  var restartWakeTimer = null; var MIC_LANG_KEY = "walace_mic_lang"; var musicaPausadaPorMic = false; var volumeOriginalMusica = null; function lerIdiomaMic() { try { var v = window.localStorage.getItem(MIC_LANG_KEY); return (v === "en-US" || v === "pt-BR") ? v : "pt-BR"; } catch (_) { return "pt-BR"; } } function salvarIdiomaMic(lang) { try { window.localStorage.setItem(MIC_LANG_KEY, lang === "en-US" ? "en-US" : "pt-BR"); } catch (_) {} } function ehDispositivoMovel() { try { return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || ""); } catch (_) { return false; } } function traduzirErroMic(code) { var c = String(code || "desconhecido"); if (c === "not-allowed" || c === "service-not-allowed") return "Permita o acesso ao microfone no navegador"; if (c === "no-speech") return "Não consegui ouvir — fale um pouco mais perto e tente de novo"; if (c === "audio-capture") return "Microfone indisponível ou usado por outro app"; if (c === "network") return "Falha de rede no reconhecimento de voz"; return "Erro no microfone: " + c; } function pausarMusicaParaMic() { try { var mp = window.WalaceMusicPlayer; if (!mp) return; if ((typeof mp.getState === "function" ? Boolean(mp.getState().isPlaying) : (typeof mp.isPlaying === "function" ? mp.isPlaying() : false))) { if (typeof mp.pause === "function") { mp.pause(); musicaPausadaPorMic = true; } else if (typeof mp.setVolume === "function") { volumeOriginalMusica = typeof mp.getVolume === "function" ? mp.getVolume() : 1; mp.setVolume(0.08); musicaPausadaPorMic = true; } } } catch (_) {} } function restaurarMusicaAposMic() { if (!musicaPausadaPorMic) return; musicaPausadaPorMic = false; try { var mp = window.WalaceMusicPlayer; if (!mp) return; if (volumeOriginalMusica !== null && typeof mp.setVolume === "function") { mp.setVolume(volumeOriginalMusica); volumeOriginalMusica = null; } else if (typeof mp.play === "function") { mp.play(); } else if (typeof mp.resume === "function") { mp.resume(); } } catch (_) {} } function pararAudiosResposta() { try { if (audioAtual) { try { audioAtual.pause(); audioAtual.currentTime = 0; } catch (_) {} audioAtual = null; } } catch (_) {} try { var audios = document.querySelectorAll("audio"); for (var ai = 0; ai < audios.length; ai++) { var a = audios[ai]; if (a && !a.paused && (!a.id || a.id.indexOf("music") === -1)) { try { a.pause(); a.currentTime = 0; } catch (_) {} } } } catch (_) {} try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {} }

  var REGEX_VOZ_MASC_PT = /daniel|antonio|felipe|fabio|ricardo|humberto|julio|donato|nicolau|valerio|male|masculin|ptd|pte/i;
  var REGEX_VOZ_FEM_PT = /maria|francisca|luciana|thalita|brenda|elza|giovanna|leila|leticia|manuela|yara|female|feminin|afs|ptb/i;
  var REGEX_VOZ_MASC_EN = /andrew|brian|guy|christopher|daniel|davis|eric|alex|matthew|steffan|roger|tony|ryan|male/i;
  var REGEX_VOZ_FEM_EN = /samantha|aria|jenny|zira|michelle|ana|ava|emma|sara|female/i;
  var REGEX_WAKE_WORD = /\b(walace(\s+bot)?|wallace(\s+bot)?|u[aá]lace(\s+bot)?|valace(\s+bot)?|oi\s+rob[oô]|ei\s+rob[oô])\b/i;
  var REGEX_PARAR_CONVERSA = /\b(?:parar|encerrar|tchau)\b/i;

  function atualizarVozes() {
    try {
      if (window.speechSynthesis && typeof window.speechSynthesis.getVoices === "function") {
        vozesDisponiveis = window.speechSynthesis.getVoices() || [];
      }
    } catch (_) {
      vozesDisponiveis = [];
    }
  }

  atualizarVozes();
  try {
    if (window.speechSynthesis && typeof window.speechSynthesis.addEventListener === "function") {
      window.speechSynthesis.addEventListener("voiceschanged", atualizarVozes);
    } else if (window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = atualizarVozes;
    }
  } catch (_) {}

  function lerConfigVoz() {
    var fallback = { rate: 0.85, voice: true, vname: "" };
    try {
      var raw = window.localStorage.getItem("robi-cfg");
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return fallback;
      var rate = Number(parsed.rate);
      if (!isFinite(rate)) rate = fallback.rate;
      if (rate < 0.5) rate = 0.5;
      if (rate > 1.0) rate = 1.0;
      var voice = parsed.voice === false ? false : true;
      var vname = typeof parsed.vname === "string" ? parsed.vname : "";
      return { rate: rate, voice: voice, vname: vname };
    } catch (_) {
      return fallback;
    }
  }

  function ehVozMasculina(v, lang) {
    var name = String((v && v.name) || "");
    if (/^pt/i.test(lang)) return REGEX_VOZ_MASC_PT.test(name);
    if (/^en/i.test(lang)) return REGEX_VOZ_MASC_EN.test(name);
    return false;
  }

  function voiceScore(v, lang) {
    var score = 0;
    var vLang = String((v && v.lang) || "");
    var name = String((v && v.name) || "");
    if (/^pt/i.test(lang)) {
      if (/^pt[-_]BR$/i.test(vLang)) score += 30;
      else if (/^pt/i.test(vLang)) score += 10;
      if (REGEX_VOZ_MASC_PT.test(name)) score += 100;
      if (REGEX_VOZ_FEM_PT.test(name)) score -= 80;
    } else if (/^en/i.test(lang)) {
      if (/^en[-_]US$/i.test(vLang)) score += 20;
      else if (/^en[-_]GB$/i.test(vLang)) score += 12;
      if (REGEX_VOZ_MASC_EN.test(name)) score += 100;
      if (REGEX_VOZ_FEM_EN.test(name)) score -= 80;
    }
    if (/natural|neural/i.test(name)) score += 60;
    if (/enhanced|premium/i.test(name)) score += 45;
    if (/google/i.test(name)) score += 30;
    if (/compact|espeak/i.test(name)) score -= 30;
    return score;
  }

  function selecionarVoz(lang, vname) {
    atualizarVozes();
    var voices = vozesDisponiveis || [];
    if (!voices.length) return { voz: null, masculina: false };

    if (/^pt/i.test(lang)) {
      var ptVoices = voices.filter(function (v) {
        return v && /^pt/i.test(String(v.lang || ""));
      });
      if (!ptVoices.length) return { voz: null, masculina: false };
      ptVoices.sort(function (a, b) {
        return voiceScore(b, "pt-BR") - voiceScore(a, "pt-BR");
      });
      var melhorPt = ptVoices[0] || null;
      return { voz: melhorPt, masculina: ehVozMasculina(melhorPt, "pt-BR") };
    }

    if (/^en/i.test(lang)) {
      var enVoices = voices.filter(function (v) {
        return v && /^en/i.test(String(v.lang || ""));
      });
      if (!enVoices.length) return { voz: null, masculina: false };
      var preferredName = vname;
      if (!preferredName) {
        var cfg = lerConfigVoz();
        preferredName = cfg.vname;
      }
      if (preferredName) {
        for (var i = 0; i < enVoices.length; i++) {
          if (enVoices[i].name === preferredName && !REGEX_VOZ_FEM_EN.test(String(enVoices[i].name || ""))) {
            return { voz: enVoices[i], masculina: ehVozMasculina(enVoices[i], "en-US") };
          }
        }
      }
      enVoices.sort(function (a, b) {
        return voiceScore(b, "en-US") - voiceScore(a, "en-US");
      });
      var melhorEn = enVoices[0] || null;
      return { voz: melhorEn, masculina: ehVozMasculina(melhorEn, "en-US") };
    }

    return { voz: null, masculina: false };
  }

  function obterElementosRobo() {
    var robot = document.getElementById("robot");
    var stage = document.getElementById("stage");
    var moodBadge = document.getElementById("moodBadge");
    var bub = document.getElementById("bub");
    var companion = document.getElementById("lessonCompanion");
    var companionText = document.getElementById("companionText");
    var companionRobot = null;
    if (companion) {
      companionRobot =
        document.getElementById("companionRobot") ||
        companion.querySelector("#companionRobot, .robot, [data-pose]");
    }
    return {
      robot: robot,
      stage: stage,
      moodBadge: moodBadge,
      bub: bub,
      companion: companion,
      companionText: companionText,
      companionRobot: companionRobot
    };
  }

  function atualizarBalaoPrincipal(texto) {
    var msg = String(texto || "").trim();
    if (!msg) return;
    var els = obterElementosRobo();
    if (els.bub) {
      try { els.bub.textContent = msg; } catch (_) {}
    }
    if (els.companionText) {
      try { els.companionText.textContent = msg; } catch (_) {}
    }
  }

  function controlarBocaRobo(ativo, poseFinal) {
    var els = obterElementosRobo();

    if (poseFinalTimer) {
      clearTimeout(poseFinalTimer);
      poseFinalTimer = null;
    }

    if (ativo) {
      bocaAberta = true;
      if (els.robot) {
        els.robot.dataset.mood = "";
        els.robot.classList.add("talk");
        els.robot.dataset.pose = "talk";
      }
      if (els.stage) {
        els.stage.dataset.mood = "";
      }
      if (els.companionRobot) {
        els.companionRobot.dataset.mood = "";
        els.companionRobot.classList.add("talk");
        els.companionRobot.dataset.pose = "talk";
      }

      if (bocaRoboTimer) clearInterval(bocaRoboTimer);
      bocaRoboTimer = setInterval(function () {
        if (!falando || bocaAudioAtivo) return;
        var curr = obterElementosRobo();
        bocaAberta = !bocaAberta;
        var poseAtual = bocaAberta ? "talk" : "talkc";
        if (curr.robot) {
          curr.robot.dataset.mood = "";
          curr.robot.classList.add("talk");
          curr.robot.dataset.pose = poseAtual;
        }
        if (curr.stage) {
          curr.stage.dataset.mood = "";
        }
        if (curr.companionRobot) {
          curr.companionRobot.dataset.mood = "";
          curr.companionRobot.classList.add("talk");
          curr.companionRobot.dataset.pose = poseAtual;
        }
      }, 185);
      return;
    }

    if (bocaRoboTimer) {
      clearInterval(bocaRoboTimer);
      bocaRoboTimer = null;
    }
    bocaAberta = false;

    if (els.robot) {
      els.robot.classList.remove("talk");
    }
    if (els.companionRobot) {
      els.companionRobot.classList.remove("talk");
    }

    var pose = poseFinal || "";
    if (pose) {
      if (els.robot) els.robot.dataset.pose = pose;
      if (els.stage) els.stage.dataset.mood = pose;
      if (els.companionRobot) els.companionRobot.dataset.pose = pose;
      poseFinalTimer = setTimeout(function () {
        if (falando || ouvindo) return;
        var curr = obterElementosRobo();
        if (curr.robot) curr.robot.dataset.pose = "idle";
        if (curr.stage) curr.stage.dataset.mood = "";
        if (curr.companionRobot) curr.companionRobot.dataset.pose = "idle";
      }, 1600);
    } else {
      if (els.robot) els.robot.dataset.pose = "idle";
      if (els.companionRobot) els.companionRobot.dataset.pose = "idle";
    }
  }

  function aplicarEstadoOuvindo(ativo) {
    var els = obterElementosRobo();
    if (ativo) {
      if (poseFinalTimer) {
        clearTimeout(poseFinalTimer);
        poseFinalTimer = null;
      }
      if (bocaRoboTimer) {
        clearInterval(bocaRoboTimer);
        bocaRoboTimer = null;
      }
      if (els.robot) {
        els.robot.classList.remove("talk");
        els.robot.dataset.pose = "think";
      }
      if (els.companionRobot) {
        els.companionRobot.classList.remove("talk");
        els.companionRobot.dataset.pose = "think";
      }
      if (els.moodBadge) {
        els.moodBadge.textContent = "\ud83c\udfa4";
      }
      if (modoContinuo && !conversaAtiva) {
        var msgWake = "Aguardando você dizer \"Walace Bot\"...";
        if (els.bub) els.bub.textContent = msgWake;
        if (els.companionText) els.companionText.textContent = msgWake;
      } else {
        if (els.bub) els.bub.textContent = "Estou te ouvindo... pode falar!";
        if (els.companionText) els.companionText.textContent = "Estou te ouvindo... pode falar!";
      }
    } else if (!falando) {
      if (els.robot && els.robot.dataset.pose === "think") {
        els.robot.dataset.pose = "idle";
      }
      if (els.companionRobot && els.companionRobot.dataset.pose === "think") {
        els.companionRobot.dataset.pose = "idle";
      }
    }
  }

  function obterEndpointChat() {
    try {
      if (window.WalaceAI && typeof window.WalaceAI.getConfig === "function") {
        var cfg = window.WalaceAI.getConfig();
        if (cfg && typeof cfg.endpoint === "string" && cfg.endpoint.trim()) {
          return cfg.endpoint.trim().replace(/\/api\/fala\/?$/i, "/api/chat");
        }
      }
    } catch (_) {}
    return "";
  }

  function injetarEstilos() {
    if (document.getElementById("walace-chat-styles")) return;
    var style = document.createElement("style");
    style.id = "walace-chat-styles";
    style.textContent = ["#qOops, #qSpeak { display: none !important; }", 
      "#walace-fab-group{position:fixed;right:18px;bottom:18px;z-index:9998;display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end;transition:opacity .25s cubic-bezier(.22,1,.36,1),transform .25s cubic-bezier(.22,1,.36,1)}","#walace-fab-group.wc-hidden{display:none!important}",
      "#walace-fab-mic{display:flex;align-items:center;gap:8px;padding:12px 18px;border:none;border-radius:999px;background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff;font:700 14px/1 system-ui,-apple-system,sans-serif;box-shadow:0 8px 24px rgba(14,165,233,.45);cursor:pointer;transition:transform .2s,box-shadow .2s,background .2s}",
      "#walace-fab-mic:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(14,165,233,.55)}",
      "#walace-fab-mic.wc-active{background:linear-gradient(135deg,#e11d48,#be123c);box-shadow:0 8px 24px rgba(225,29,72,.5)}",
      "#walace-fab-mic:disabled{opacity:.55;cursor:not-allowed;transform:none}",
      "#walace-fab-wake{display:flex;align-items:center;gap:6px;padding:11px 14px;border:1px solid rgba(56,189,248,.45);border-radius:999px;background:rgba(15,23,42,.92);color:#e2e8f0;font:600 13px/1 system-ui,-apple-system,sans-serif;box-shadow:0 8px 20px rgba(0,0,0,.35);cursor:pointer;transition:transform .2s,background .2s,border-color .2s}",
      "#walace-fab-wake:hover{transform:translateY(-2px);background:rgba(30,41,59,.96);border-color:#38bdf8}",
      "#walace-fab-wake.wc-wake-active{background:linear-gradient(135deg,#10b981,#059669);border-color:#6ee7b7;color:#fff;box-shadow:0 8px 24px rgba(16,185,129,.45)}",
      "#walace-fab-wake:disabled{opacity:.55;cursor:not-allowed;transform:none}",
      "#walace-chat-toggle{display:flex;align-items:center;gap:6px;padding:11px 14px;border:1px solid rgba(56,189,248,.45);border-radius:999px;background:rgba(15,23,42,.92);color:#e2e8f0;font:600 13px/1 system-ui,-apple-system,sans-serif;box-shadow:0 8px 20px rgba(0,0,0,.35);cursor:pointer;transition:transform .2s,background .2s,border-color .2s}",
      "#walace-chat-toggle:hover{transform:translateY(-2px);background:rgba(30,41,59,.96);border-color:#38bdf8}",
      "#walace-quick-mic.wc-active{background:#e11d48!important;color:#fff!important;border-color:#fb7185!important}",
      "#walace-quick-wake.wc-wake-active{background:#059669!important;color:#fff!important;border-color:#6ee7b7!important}",
      "#walace-chat-panel{position:fixed;right:18px;bottom:76px;z-index:9999;width:330px;max-width:calc(100vw - 24px);max-height:72vh;display:none;flex-direction:column;background:rgba(15,23,42,.94);border:1px solid rgba(56,189,248,.35);border-radius:16px;color:#e2e8f0;font:14px/1.4 system-ui,-apple-system,sans-serif;box-shadow:0 16px 40px rgba(0,0,0,.55);overflow:hidden;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:opacity .26s cubic-bezier(.22,1,.36,1),transform .26s cubic-bezier(.22,1,.36,1)}","@keyframes wcPanelIn{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}",
      "#walace-chat-panel.wc-open{display:flex;animation:wcPanelIn .26s cubic-bezier(.22,1,.36,1)}",
      ".wc-header{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(2,132,199,.18);border-bottom:1px solid rgba(56,189,248,.2)}",
      ".wc-title{font-weight:700;font-size:14px;color:#7dd3fc}",
      ".wc-close{background:none;border:none;color:#94a3b8;font-size:20px;line-height:1;cursor:pointer;padding:0 4px}",
      ".wc-visor{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px;background:#020617;border-bottom:1px solid rgba(56,189,248,.18)}",
      ".wc-mouth{display:flex;align-items:center;justify-content:center;gap:4px;height:28px;padding:0 14px;border-radius:999px;border:1px solid rgba(56,189,248,.3);background:rgba(15,23,42,.9);transition:border-color .15s,box-shadow .15s}",
      ".wc-mouth .wc-bar{width:6px;height:6px;border-radius:4px;background:#38bdf8;opacity:.55;transition:height .08s ease,opacity .1s ease,background .1s ease}",
      ".wc-mouth.wc-speaking{border-color:#22d3ee;box-shadow:0 0 12px rgba(34,211,238,.55)}",
      ".wc-mouth.wc-speaking .wc-bar{opacity:1;background:#22d3ee}",
      ".wc-mouth.wc-pulse .wc-bar:nth-child(odd){height:20px}",
      ".wc-mouth.wc-pulse .wc-bar:nth-child(even){height:12px}",
      ".wc-mouth.wc-listening{border-color:#f43f5e;box-shadow:0 0 12px rgba(244,63,94,.45)}",
      ".wc-mouth.wc-listening .wc-bar{background:#fb7185;opacity:1;animation:wcListen .6s ease-in-out infinite alternate}",
      "@keyframes wcListen{from{height:6px}to{height:18px}}",
      ".wc-status{font-size:11px;color:#94a3b8;min-height:14px}",
      ".wc-msgs{flex:1;overflow-y:auto;padding:10px 12px;display:flex;flex-direction:column;gap:8px;min-height:150px;max-height:300px;scroll-behavior:smooth}",".wc-header-actions{display:flex;align-items:center;gap:6px}",".wc-btn-clear{background:rgba(51,65,85,.7);border:1px solid rgba(148,163,184,.28);color:#cbd5e1;font:600 11px/1 system-ui,sans-serif;padding:4px 8px;border-radius:6px;cursor:pointer;transition:background .2s cubic-bezier(.22,1,.36,1),color .2s cubic-bezier(.22,1,.36,1)}",".wc-btn-clear:hover{background:rgba(225,29,72,.28);color:#fecdd3;border-color:rgba(251,113,133,.5)}",".wc-btn-lang{background:rgba(14,165,233,.18);border:1px solid rgba(56,189,248,.42);color:#e0f2fe;font:700 11px/1 system-ui,sans-serif;padding:4px 7px;border-radius:6px;cursor:pointer;transition:background .2s ease,border-color .2s ease}",".wc-btn-lang:hover{background:rgba(14,165,233,.34);border-color:#7dd3fc}",".wc-en-row{margin-top:4px;display:flex;align-items:center;gap:6px;flex-wrap:wrap}",".wc-btn-slow{background:rgba(14,165,233,.16);border:1px solid rgba(56,189,248,.4);color:#7dd3fc;font:600 11px/1 system-ui,sans-serif;padding:3px 7px;border-radius:999px;cursor:pointer;transition:background .2s cubic-bezier(.22,1,.36,1),transform .15s cubic-bezier(.22,1,.36,1)}",".wc-btn-slow:hover{background:rgba(14,165,233,.32);transform:translateY(-1px)}",".wc-footer-lgpd{display:flex;align-items:center;justify-content:center;padding:4px 10px 6px;background:rgba(15,23,42,.95);border-top:1px solid rgba(56,189,248,.12)}",".wc-lgpd-link{background:none;border:none;color:#94a3b8;font:500 11px/1 system-ui,sans-serif;cursor:pointer;text-decoration:underline;padding:2px 4px;transition:color .2s cubic-bezier(.22,1,.36,1)}",".wc-lgpd-link:hover{color:#7dd3fc}",".wc-lgpd-overlay{position:fixed;inset:0;z-index:10050;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}",".wc-lgpd-overlay.wc-open{display:flex;animation:wcPanelIn .2s cubic-bezier(.22,1,.36,1)}",".wc-lgpd-modal{width:100%;max-width:380px;background:rgba(15,23,42,.97);border:1px solid rgba(56,189,248,.4);border-radius:14px;padding:18px;color:#e2e8f0;font:13px/1.45 system-ui,-apple-system,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.65)}",".wc-lgpd-modal h3{margin:0 0 8px;font-size:15px;color:#7dd3fc}",".wc-lgpd-modal ul{margin:0 0 14px;padding-left:18px;display:flex;flex-direction:column;gap:6px;color:#cbd5e1}",".wc-lgpd-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px}",".wc-btn-lgpd-revoke{background:#7f1d1d;color:#fee2e2;margin-right:auto}",
      ".wc-msg{padding:8px 10px;border-radius:10px;font-size:13px;word-break:break-word}",
      ".wc-msg-user{align-self:flex-end;background:#1d4ed8;color:#fff;max-width:85%}",
      ".wc-msg-bot{align-self:flex-start;background:#1e293b;border:1px solid rgba(56,189,248,.22);color:#e2e8f0;max-width:90%}",
      ".wc-en{margin-top:4px;font-size:12px;color:#7dd3fc;font-style:italic}",
      ".wc-controls{display:flex;gap:6px;padding:10px;border-top:1px solid rgba(56,189,248,.2);background:rgba(15,23,42,.95)}",
      ".wc-input{flex:1;min-width:0;padding:8px 10px;border:1px solid #334155;border-radius:8px;background:#0f172a;color:#f8fafc;font:inherit;outline:none}",
      ".wc-input:focus{border-color:#38bdf8}",
      ".wc-btn{padding:8px 10px;border:none;border-radius:8px;background:#0284c7;color:#fff;font:600 12px/1 system-ui,sans-serif;cursor:pointer;white-space:nowrap}",
      ".wc-btn:hover{background:#0369a1}",
      ".wc-btn:disabled{opacity:.5;cursor:not-allowed}",".wc-voice-overlay{position:fixed;inset:0;z-index:10055;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}",".wc-voice-overlay.wc-open{display:flex;animation:wcPanelIn .2s cubic-bezier(.22,1,.36,1)}",".wc-voice-modal{width:100%;max-width:380px;background:rgba(15,23,42,.97);border:1px solid rgba(56,189,248,.4);border-radius:14px;padding:18px;color:#e2e8f0;font:13px/1.45 system-ui,-apple-system,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.65)}",".wc-voice-modal h3{margin:0 0 12px;font-size:15px;color:#7dd3fc}",".wc-voice-field{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}",".wc-voice-field label{font-size:12px;color:#cbd5e1;font-weight:600}",".wc-voice-select{width:100%;padding:8px 10px;border-radius:8px;border:1px solid rgba(56,189,248,.35);background:rgba(30,41,59,.95);color:#e2e8f0;font:13px/1.3 system-ui,sans-serif;outline:none}",".wc-voice-select:focus{border-color:#38bdf8}",".wc-voice-toggle{display:flex;align-items:center;gap:8px;margin-bottom:14px;cursor:pointer;font-size:13px;color:#e2e8f0;font-weight:600}",".wc-voice-toggle input{width:16px;height:16px;accent-color:#0ea5e9;cursor:pointer}",".wc-voice-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin-top:4px}",
      ".wc-btn-mic{background:#334155}",
      ".wc-btn-mic.wc-active{background:#e11d48}",
      ".wc-btn-stop{background:#475569}", ".wc-level-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;padding:7px 10px;background:rgba(15,23,42,.78);border-bottom:1px solid rgba(56,189,248,.18);font:12px/1.3 system-ui,-apple-system,sans-serif;color:#cbd5e1}", ".wc-level-label{width:100%;text-align:center;color:#94a3b8;font-size:11px}", ".wc-level-btn{padding:4px 9px;border:1px solid rgba(56,189,248,.4);border-radius:999px;background:rgba(30,41,59,.92);color:#e2e8f0;font:600 11px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;transition:background .15s,border-color .15s}", ".wc-level-btn:hover{background:#0284c7;border-color:#38bdf8;color:#fff}", ".wc-level-badge{display:inline-flex;align-items:center;gap:6px;color:#e0f2fe;font-weight:600;font-size:12px}", ".wc-level-change{padding:2px 7px;border:1px solid rgba(148,163,184,.4);border-radius:999px;background:transparent;color:#94a3b8;font:500 11px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}", ".wc-level-change:hover{color:#fff;border-color:#38bdf8}", ".wc-lesson-btn{margin-top:8px;padding:6px 10px;border:1px solid rgba(34,211,238,.55);border-radius:8px;background:rgba(2,132,199,.28);color:#e0f2fe;font:600 12px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;display:inline-flex;align-items:center;gap:4px}", ".wc-lesson-btn:hover{background:#0284c7;color:#fff}",
      "model-viewer.walace-falando{animation:walaceGesticula 1.4s ease-in-out infinite alternate;transform-origin:center bottom}",
      "@keyframes walaceGesticula{0%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-4px) rotate(-1deg)}100%{transform:translateY(-2px) rotate(1deg)}}",
      "img { image-rendering: auto !important; } @media (min-width: 900px) { body { max-width: 100% !important; } main { max-width: 1180px !important; margin: 0 auto !important; padding: 8px 24px 96px !important; min-height: auto !important; } header.topbar { width: 100% !important; max-width: 820px !important; height: auto !important; max-height: none !important; aspect-ratio: 1568 / 312 !important; margin: 6px auto 12px auto !important; padding: 0 !important; overflow: hidden !important; } header.topbar img.topbar-bg { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; object-fit: cover !important; object-position: center !important; } nav.tabs { max-width: 820px !important; margin: 0 auto 14px auto !important; grid-template-columns: repeat(6, minmax(0, 1fr)) !important; gap: 12px !important; padding: 4px 0 !important; } nav.tabs button.image-tab { width: 100% !important; height: auto !important; aspect-ratio: 1 / 1 !important; max-height: 126px !important; padding: 0 !important; } nav.tabs button.image-tab img { width: 100% !important; height: 100% !important; max-width: 100% !important; max-height: none !important; object-fit: contain !important; } section#stage.stage { min-height: auto !important; height: auto !important; max-width: 960px !important; margin: 0 auto 18px auto !important; padding: 14px 20px !important; border-radius: 20px !important; } div#bub.bubble, div.quick-bar { max-width: 720px !important; margin-left: auto !important; margin-right: auto !important; } div.menu { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 16px !important; align-items: start !important; } div.menu button.lesson-art-card { width: 100% !important; height: auto !important; min-height: 0 !important; padding: 6px !important; } div.menu button.lesson-art-card img.lesson-art { width: 100% !important; height: auto !important; max-height: none !important; aspect-ratio: 3 / 4 !important; object-fit: contain !important; } div.ficha-list { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 12px !important; } #walace-fab-group { right: 84px !important; bottom: 18px !important; } #walace-chat-panel { right: 84px !important; bottom: 84px !important; } } @media (min-width: 1220px) { div.menu { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; } }",
      "@media (min-width: 600px) and (max-width: 899px){html,body{overflow-x:hidden;box-sizing:border-box}#walace-chat-panel{width:360px;max-width:calc(100vw - 24px);right:12px;bottom:76px}#walace-fab-group{right:12px;bottom:14px}#walace-fab-mic,#walace-fab-wake,#walace-chat-toggle{padding:10px 14px;font-size:13px}}",
      "@media (max-width: 599px){html,body{overflow-x:hidden;box-sizing:border-box}#walace-fab-group{left:10px;right:10px;bottom:10px;justify-content:center;gap:6px}#walace-fab-mic,#walace-fab-wake,#walace-chat-toggle{padding:10px 12px;font-size:12px;min-height:42px}#walace-chat-panel{left:8px;right:8px;bottom:10px;width:calc(100vw - 16px);max-width:calc(100vw - 16px);max-height:82vh;border-radius:14px}.wc-controls{flex-wrap:nowrap;gap:5px;padding:8px}.wc-btn{min-height:38px;min-width:38px;padding:8px}}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function criarUI() {
    if (document.getElementById("walace-chat-toggle")) return;
    injetarEstilos(); var qOops = document.getElementById("qOops"); if (qOops) qOops.remove(); var qSpeak = document.getElementById("qSpeak"); if (qSpeak) qSpeak.remove(); var bubInicial = document.getElementById("bub"); if (bubInicial && bubInicial.textContent.indexOf("reação de erro") !== -1) bubInicial.textContent = "Olá! Eu sou o Walace Bot. Escolha uma lição abaixo ou toque em Falar para conversar comigo!";

    var fabGroup = document.createElement("div");
    fabGroup.id = "walace-fab-group";

    var fabWake = document.createElement("button");
    fabWake.id = "walace-fab-wake";
    fabWake.type = "button";
    fabWake.title = "Ativar escuta contínua pela frase \"Walace Bot\"";
    fabWake.textContent = "\ud83c\udf99\ufe0f Modo 'Walace Bot'";

    var fabMic = document.createElement("button");
    fabMic.id = "walace-fab-mic";
    fabMic.type = "button";
    fabMic.title = "Falar diretamente com Walace sem abrir o chat";
    fabMic.textContent = "\ud83c\udfa4 Falar";

    var toggle = document.createElement("button");
    toggle.id = "walace-chat-toggle";
    toggle.type = "button";
    toggle.title = "Abrir histórico e chat por texto";
    toggle.textContent = "\ud83d\udcac Chat";

    fabGroup.appendChild(fabWake);
    fabGroup.appendChild(fabMic);
    fabGroup.appendChild(toggle);

    var quickMic = null;
    var quickWake = null;
    var quickBar = document.querySelector("div.quick-bar");
    if (quickBar) {
      var qSpeak = document.getElementById("qSpeak");
      if (!document.getElementById("walace-quick-mic")) {
        quickMic = document.createElement("button");
        quickMic.id = "walace-quick-mic";
        quickMic.type = "button";
        quickMic.className = (qSpeak && qSpeak.className) ? qSpeak.className : "wc-btn";
        quickMic.title = "Falar diretamente com Walace pelo microfone";
        quickMic.textContent = "\ud83c\udfa4 Falar com Walace";
        if (qSpeak && qSpeak.parentNode === quickBar) {
          quickBar.insertBefore(quickMic, qSpeak.nextSibling);
        } else {
          quickBar.appendChild(quickMic);
        }
      }
      if (!document.getElementById("walace-quick-wake")) {
        quickWake = document.createElement("button");
        quickWake.id = "walace-quick-wake";
        quickWake.type = "button";
        quickWake.className = (qSpeak && qSpeak.className) ? qSpeak.className : "wc-btn";
        quickWake.title = "Ativar escuta contínua pela frase \"Walace Bot\"";
        quickWake.textContent = "\ud83c\udf99\ufe0f Modo 'Walace Bot'";
        if (quickMic && quickMic.parentNode === quickBar) {
          quickBar.insertBefore(quickWake, quickMic.nextSibling);
        } else {
          quickBar.appendChild(quickWake);
        }
      }
    }

    var panel = document.createElement("div");
    panel.id = "walace-chat-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Conversa com Walace");

    var header = document.createElement("div");
    header.className = "wc-header";
    var title = document.createElement("span");
    title.className = "wc-title";
    title.textContent = "Walace IA";
    var closeBtn = document.createElement("button");
    closeBtn.className = "wc-close";
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Fechar conversa");
    closeBtn.textContent = "\u00d7";
    var headerActions = document.createElement("div"); headerActions.className = "wc-header-actions"; var langBtn = document.createElement("button"); langBtn.id = "walace-mic-lang"; langBtn.className = "wc-btn-lang"; langBtn.type = "button"; function atualizarBotaoIdiomaMic() { var lg = lerIdiomaMic(); langBtn.textContent = lg === "en-US" ? "🇺🇸 EN" : "🇧🇷 PT"; langBtn.title = lg === "en-US" ? "Microfone em Inglês (EN-US) — clique para mudar para Português" : "Microfone em Português (PT-BR) — clique para mudar para Inglês"; } atualizarBotaoIdiomaMic(); langBtn.addEventListener("click", function () { var novo = lerIdiomaMic() === "en-US" ? "pt-BR" : "en-US"; salvarIdiomaMic(novo); atualizarBotaoIdiomaMic(); statusEl.textContent = novo === "en-US" ? "Microfone: Inglês (EN-US)" : "Microfone: Português (PT-BR)"; }); headerActions.appendChild(langBtn); var clearBtn = document.createElement("button"); clearBtn.id = "walace-btn-clear"; clearBtn.className = "wc-btn-clear"; clearBtn.type = "button"; clearBtn.title = "Limpar histórico local"; clearBtn.textContent = "🗑️ Limpar"; headerActions.appendChild(clearBtn); headerActions.appendChild(closeBtn); header.appendChild(title);
    header.appendChild(headerActions);

    var visor = document.createElement("div");
    visor.className = "wc-visor";
    var mouth = document.createElement("div");
    mouth.className = "wc-mouth";
    for (var i = 0; i < 7; i++) {
      var bar = document.createElement("span");
      bar.className = "wc-bar";
      mouth.appendChild(bar);
    }
    var statusEl = document.createElement("div");
    statusEl.className = "wc-status";
    statusEl.textContent = "Pronto para conversar";
    visor.appendChild(mouth);
    visor.appendChild(statusEl);

    var msgs = document.createElement("div");
    msgs.className = "wc-msgs";

    var controls = document.createElement("form");
    controls.className = "wc-controls";
    var input = document.createElement("input");
    input.className = "wc-input";
    input.type = "text";
    input.placeholder = "Digite aqui...";
    input.autocomplete = "off";

    var micBtn = document.createElement("button");
    micBtn.className = "wc-btn wc-btn-mic";
    micBtn.type = "button";
    micBtn.title = "Falar pelo microfone";
    micBtn.textContent = "\ud83c\udfa4";

    var sendBtn = document.createElement("button");
    sendBtn.className = "wc-btn";
    sendBtn.type = "submit";
    sendBtn.setAttribute("aria-label", "Enviar"); sendBtn.title = "Enviar"; sendBtn.textContent = "➤";

    var stopBtn = document.createElement("button");
    stopBtn.className = "wc-btn wc-btn-stop";
    stopBtn.type = "button";
    stopBtn.title = "Parar fala";
    stopBtn.setAttribute("aria-label", "Parar fala"); stopBtn.textContent = "⏹";

    controls.appendChild(micBtn);
    controls.appendChild(input);
    controls.appendChild(sendBtn);
    controls.appendChild(stopBtn);

    panel.appendChild(header);
    panel.appendChild(visor); var levelBar = document.createElement("div"); levelBar.className = "wc-level-bar"; var NIVEL_NOMES = { iniciante: "Iniciante", intermediario: "Intermediário", avancado: "Avançado" }; function renderizarBarraNivel() { levelBar.innerHTML = ""; var nivelAtual = lerNivelUsuario(); if (!nivelAtual) { var lbl = document.createElement("span"); lbl.className = "wc-level-label"; lbl.textContent = "Avaliação inicial — escolha seu nível:"; levelBar.appendChild(lbl); var opcoes = [{ id: "iniciante", rotulo: "🌱 Iniciante", msg: "Quero começar no nível iniciante, me leve para a lição ideal" }, { id: "intermediario", rotulo: "🚀 Intermediário", msg: "Quero começar no nível intermediário, me leve para a lição ideal" }, { id: "avancado", rotulo: "🏆 Avançado", msg: "Quero começar no nível avançado, me leve para a lição ideal" }]; opcoes.forEach(function (op) { var btn = document.createElement("button"); btn.type = "button"; btn.className = "wc-level-btn"; btn.textContent = op.rotulo; btn.addEventListener("click", function () { garantirConsentimentoLgpd(function () { enviarMensagem(op.msg); }); }); levelBar.appendChild(btn); }); } else { var badge = document.createElement("span"); badge.className = "wc-level-badge"; badge.textContent = "🎯 Nível: " + (NIVEL_NOMES[nivelAtual] || nivelAtual); var trocarBtn = document.createElement("button"); trocarBtn.type = "button"; trocarBtn.className = "wc-level-change"; trocarBtn.textContent = "Trocar"; trocarBtn.addEventListener("click", function () { salvarNivelUsuario(""); renderizarBarraNivel(); }); levelBar.appendChild(badge); levelBar.appendChild(trocarBtn); } } function abrirLicaoNoApp(indice, titulo) { try { var fechandoChat = function () { panel.classList.remove("wc-open"); fabGroup.classList.remove("wc-hidden"); }; if (typeof window.start === "function") { window.start(indice); fechandoChat(); return; } var tabLessons = document.getElementById("tLessons"); if (tabLessons && typeof tabLessons.click === "function") { tabLessons.click(); } var tituloNorm = String(titulo || "").trim().toLowerCase(); var candidatos = document.querySelectorAll("#lessons button, #lessons .card, #lessons .lesson, .lesson-card, [data-lesson], [data-index], main button, .lessons button, .lessons .card"); var alvo = null; if (tituloNorm) { for (var k = 0; k < candidatos.length; k++) { var el = candidatos[k]; if (el.closest && el.closest("#walace-chat-panel, #walace-fab-group")) continue; var txt = String(el.innerText || el.textContent || "").trim().toLowerCase(); if (txt && txt.indexOf(tituloNorm) !== -1) { alvo = el; break; } } } if (!alvo && typeof indice === "number" && indice >= 0) { var filtrados = []; for (var m = 0; m < candidatos.length; m++) { var c = candidatos[m]; if (c.closest && c.closest("#walace-chat-panel, #walace-fab-group")) continue; filtrados.push(c); } if (filtrados[indice]) alvo = filtrados[indice]; } if (alvo && typeof alvo.click === "function") { alvo.click(); } fechandoChat(); } catch (_) {} } renderizarBarraNivel(); panel.appendChild(levelBar);
    panel.appendChild(msgs);
    var footerLgpd = document.createElement("div"); footerLgpd.className = "wc-footer-lgpd"; var lgpdLink = document.createElement("button"); lgpdLink.id = "walace-lgpd-link"; lgpdLink.className = "wc-lgpd-link"; lgpdLink.type = "button"; lgpdLink.textContent = "Privacidade (LGPD)"; footerLgpd.appendChild(lgpdLink); panel.appendChild(controls); panel.appendChild(footerLgpd); var lgpdOverlay = document.createElement("div"); lgpdOverlay.id = "walace-lgpd-overlay"; lgpdOverlay.className = "wc-lgpd-overlay"; lgpdOverlay.setAttribute("role", "dialog"); lgpdOverlay.setAttribute("aria-modal", "true"); lgpdOverlay.setAttribute("aria-label", "Aviso de Privacidade LGPD"); var lgpdModal = document.createElement("div"); lgpdModal.className = "wc-lgpd-modal"; var lgpdTitle = document.createElement("h3"); lgpdTitle.textContent = "Privacidade e Consentimento (LGPD)"; var lgpdList = document.createElement("ul"); var lgpdItems = ["O áudio e o texto enviados são processados apenas em tempo real para gerar a resposta educacional da IA (Gemini) e o áudio de voz.", "Não há cadastro nem armazenamento permanente de conversas no servidor; evite informar dados pessoais sensíveis (CPF, senhas, dados bancários ou de saúde).", "Você pode apagar o histórico local ou revogar o consentimento a qualquer momento (art. 8º e 18 da LGPD — Lei nº 13.709/2018)."]; lgpdItems.forEach(function (txt) { var li = document.createElement("li"); li.textContent = txt; lgpdList.appendChild(li); }); var lgpdActions = document.createElement("div"); lgpdActions.className = "wc-lgpd-actions"; var lgpdRevokeBtn = document.createElement("button"); lgpdRevokeBtn.type = "button"; lgpdRevokeBtn.className = "wc-btn wc-btn-lgpd-revoke"; lgpdRevokeBtn.textContent = "Revogar consentimento"; lgpdRevokeBtn.style.display = "none"; var lgpdCancelBtn = document.createElement("button"); lgpdCancelBtn.type = "button"; lgpdCancelBtn.className = "wc-btn wc-btn-stop"; lgpdCancelBtn.textContent = "Cancelar"; var lgpdAcceptBtn = document.createElement("button"); lgpdAcceptBtn.type = "button"; lgpdAcceptBtn.className = "wc-btn"; lgpdAcceptBtn.textContent = "Aceitar e continuar"; lgpdActions.appendChild(lgpdRevokeBtn); lgpdActions.appendChild(lgpdCancelBtn); lgpdActions.appendChild(lgpdAcceptBtn); lgpdModal.appendChild(lgpdTitle); lgpdModal.appendChild(lgpdList); lgpdModal.appendChild(lgpdActions); lgpdOverlay.appendChild(lgpdModal); document.body.appendChild(lgpdOverlay); var acaoPendenteLgpd = null; function temConsentimentoLgpd() { try { return window.localStorage.getItem(LGPD_KEY) === "1"; } catch (_) { return false; } } function salvarConsentimentoLgpd(ativo) { try { if (ativo) { window.localStorage.setItem(LGPD_KEY, "1"); } else { window.localStorage.removeItem(LGPD_KEY); } } catch (_) {} } function abrirModalLgpd(aoAceitar) { acaoPendenteLgpd = typeof aoAceitar === "function" ? aoAceitar : null; lgpdRevokeBtn.style.display = temConsentimentoLgpd() ? "inline-block" : "none"; lgpdOverlay.classList.add("wc-open"); } function fecharModalLgpd() { lgpdOverlay.classList.remove("wc-open"); acaoPendenteLgpd = null; } function garantirConsentimentoLgpd(aoAceitar) { if (temConsentimentoLgpd()) { aoAceitar(); return; } abrirModalLgpd(aoAceitar); } lgpdAcceptBtn.addEventListener("click", function () { salvarConsentimentoLgpd(true); var cb = acaoPendenteLgpd; fecharModalLgpd(); if (cb) cb(); }); lgpdCancelBtn.addEventListener("click", function () { fecharModalLgpd(); }); lgpdRevokeBtn.addEventListener("click", function () { salvarConsentimentoLgpd(false); fecharModalLgpd(); statusEl.textContent = "Consentimento LGPD revogado."; }); lgpdOverlay.addEventListener("click", function (ev) { if (ev.target === lgpdOverlay) fecharModalLgpd(); }); lgpdLink.addEventListener("click", function () { abrirModalLgpd(null); });

    document.body.appendChild(fabGroup);
    document.body.appendChild(panel);

    function atualizarBotoesMic(ativo) {
      if (ativo) {
        micBtn.classList.add("wc-active");
        fabMic.classList.add("wc-active");
        fabMic.textContent = "\ud83d\udd34 Ouvindo...";
        quickMic = document.getElementById("walace-quick-mic") || quickMic; if (quickMic) {
          quickMic.classList.add("wc-active");
          quickMic.textContent = "\ud83d\udd34 Ouvindo...";
        }
        mouth.classList.add("wc-listening");
      } else {
        micBtn.classList.remove("wc-active");
        fabMic.classList.remove("wc-active");
        fabMic.textContent = "\ud83c\udfa4 Falar";
        quickMic = document.getElementById("walace-quick-mic") || quickMic; if (quickMic) {
          quickMic.classList.remove("wc-active");
          quickMic.textContent = "\ud83c\udfa4 Falar com Walace";
        }
        mouth.classList.remove("wc-listening");
      }
    }

    function atualizarBotoesWake() {
      var label = modoContinuo
        ? (conversaAtiva ? "\ud83d\udfe2 Conversa ativa (Parar)" : "\ud83d\udfe2 Ouvindo 'Walace Bot'")
        : "\ud83c\udf99\ufe0f Modo 'Walace Bot'";
      if (modoContinuo) {
        fabWake.classList.add("wc-wake-active");
        if (quickWake) quickWake.classList.add("wc-wake-active");
      } else {
        fabWake.classList.remove("wc-wake-active");
        if (quickWake) quickWake.classList.remove("wc-wake-active");
      }
      fabWake.textContent = label;
      if (quickWake) quickWake.textContent = label;
    }

    function setGesticulacao(ativo) {
      var viewers = document.querySelectorAll("model-viewer");
      for (var j = 0; j < viewers.length; j++) {
        if (ativo) {
          viewers[j].classList.add("walace-falando");
        } else {
          viewers[j].classList.remove("walace-falando");
        }
      }
    }

    function iniciarPulsoBoca() {
      falando = true;
      mouth.classList.add("wc-speaking");
      setGesticulacao(true);
      controlarBocaRobo(true);
      if (pulsoTimer) clearInterval(pulsoTimer);
      pulsoTimer = setInterval(function () {
        if (falando) mouth.classList.toggle("wc-pulse");
      }, 160);
    }

    function pararPulsoBoca(poseFinal) {
      falando = false;
      bocaAudioAtivo = false; if (bocaRafId) { try { cancelAnimationFrame(bocaRafId); } catch (_) {} bocaRafId = null; } try { var _bars = document.querySelectorAll(".wc-bar"); for (var _bi = 0; _bi < _bars.length; _bi++) _bars[_bi].style.height = ""; } catch (_) {} mouth.classList.remove("wc-speaking", "wc-pulse");
      setGesticulacao(false);
      controlarBocaRobo(false, poseFinal);
      if (pulsoTimer) {
        clearInterval(pulsoTimer);
        pulsoTimer = null;
      }
    }

    function pararFala() {
      falaToken++;
      if (falaTimer) {
        clearTimeout(falaTimer);
        falaTimer = null;
      }
      try {
        pararAudiosResposta();
      } catch (_) {}
      pararPulsoBoca("");
      statusEl.textContent = ouvindo ? "Ouvindo..." : "Pronto para conversar";
    }

    function agendarRetomadaEscuta(atrasoMs) {
      if (restartWakeTimer) {
        clearTimeout(restartWakeTimer);
        restartWakeTimer = null;
      }
      if (!modoContinuo) return;
      restartWakeTimer = setTimeout(function () {
        restartWakeTimer = null;
        if (!modoContinuo || falando || aguardandoResposta || ouvindo) return;
        iniciarEscutaContinua();
      }, typeof atrasoMs === "number" ? atrasoMs : 350);
    }

    function falarResposta(falaPt, fraseEn, pose, aoTerminar, audioPtB64, audioEnB64) {
      pararFala();
      var token = falaToken;
      var cfg = lerConfigVoz();
      ultimaPoseResposta = pose || "happy";

      if (falaPt) {
        atualizarBalaoPrincipal(falaPt);
        if (typeof window.talk === "function") {
          /* sem TTS concorrente */
        }
      }

      function concluirFala() {
        pararPulsoBoca(ultimaPoseResposta);
        if (modoContinuo) {
          statusEl.textContent = conversaAtiva ? "Conversa ativa - ouvindo..." : "Aguardando 'Walace Bot'..."; if (conversaAtiva) atualizarBalaoPrincipal("\ud83c\udfa4 Estou ouvindo... pode falar!");
        } else {
          statusEl.textContent = ouvindo ? "Ouvindo..." : "Pronto para conversar";
        }
        if (typeof aoTerminar === "function") {
          aoTerminar();
        } else if (modoContinuo && conversaAtiva) {
          agendarRetomadaEscuta(300);
        }
      }

      if (!somIaAtivo() || cfg.voice === false) {
        iniciarPulsoBoca();
        statusEl.textContent = "Respondido (voz desativada)";
        falaTimer = setTimeout(function () {
          if (token !== falaToken) return;
          concluirFala();
        }, 1200);
        return;
      }

      function iniciarFallbackSpeech(somenteEn) { var ssFb = window.speechSynthesis; if (!ssFb) { concluirFala(); return; } var filaFb = []; if (!somenteEn && falaPt) filaFb.push({ texto: String(falaPt), lang: "pt-BR" }); if (fraseEn) filaFb.push({ texto: String(fraseEn), lang: "en-US" }); if (!filaFb.length) { concluirFala(); return; } var idxFb = 0; function falarProximoFb() { if (token !== falaToken) return; if (idxFb >= filaFb.length) { concluirFala(); return; } var itemFb = filaFb[idxFb++]; var utterFb = new SpeechSynthesisUtterance(itemFb.texto); var selFb = selecionarVoz(itemFb.lang, cfg.vname); var vozFb = selFb ? selFb.voz : null; utterFb.lang = vozFb ? vozFb.lang : itemFb.lang; if (vozFb) utterFb.voice = vozFb; utterFb.rate = cfg.rate; utterFb.volume = 1; utterFb.pitch = (selFb && selFb.masculina) ? 0.90 : 0.65; utterFb.onstart = function () { if (token !== falaToken) return; statusEl.textContent = itemFb.lang === "en-US" ? "Falando (EN)..." : "Falando..."; iniciarPulsoBoca(); }; utterFb.onboundary = function () { if (token !== falaToken) return; mouth.classList.toggle("wc-pulse"); }; utterFb.onerror = function () { if (token !== falaToken) return; falarProximoFb(); }; utterFb.onend = function () { if (token !== falaToken) return; falarProximoFb(); }; try { ssFb.cancel(); if (ssFb.paused) ssFb.resume(); } catch (_) {} falaTimer = setTimeout(function () { if (token !== falaToken) return; try { ssFb.resume(); ssFb.speak(utterFb); } catch (_) { falarProximoFb(); } }, 50); } falarProximoFb(); } function tocarAudioEn() { if (typeof audioEnB64 === "string" && audioEnB64.trim()) { try { var audioEn = new Audio("data:audio/mp3;base64," + audioEnB64.trim()); audioAtual = audioEn; var limparEn = function () {}; audioEn.onplay = function () { if (token !== falaToken) return; statusEl.textContent = "Falando (EN)..."; controlarBocaRobo(true); iniciarPulsoBoca(); limparEn = conectarBocaAoAudio(audioEn); }; audioEn.onended = function () { limparEn(); if (token !== falaToken) return; audioAtual = null; concluirFala(); }; audioEn.onerror = function () { limparEn(); if (token !== falaToken) return; audioAtual = null; if (fraseEn) { iniciarFallbackSpeech(true); } else { concluirFala(); } }; var playEnPromise = audioEn.play(); if (playEnPromise && typeof playEnPromise.catch === "function") { playEnPromise.catch(function () { limparEn(); if (token !== falaToken) return; audioAtual = null; if (fraseEn) { iniciarFallbackSpeech(true); } else { concluirFala(); } }); } return; } catch (_) { audioAtual = null; } } if (fraseEn) { iniciarFallbackSpeech(true); } else { concluirFala(); } } if (typeof audioPtB64 === "string" && audioPtB64.trim()) { try { var audio = new Audio("data:audio/mp3;base64," + audioPtB64.trim()); audioAtual = audio; var limparPt = function () {}; audio.onplay = function () { if (token !== falaToken) return; statusEl.textContent = "Falando..."; controlarBocaRobo(true); iniciarPulsoBoca(); limparPt = conectarBocaAoAudio(audio); }; audio.onended = function () { limparPt(); if (token !== falaToken) return; audioAtual = null; tocarAudioEn(); }; audio.onerror = function () { limparPt(); if (token !== falaToken) return; audioAtual = null; iniciarFallbackSpeech(false); }; var playPromise = audio.play(); if (playPromise && typeof playPromise.catch === "function") { playPromise.catch(function () { limparPt(); if (token !== falaToken) return; audioAtual = null; iniciarFallbackSpeech(false); }); } return; } catch (_) { audioAtual = null; } } var ss = window.speechSynthesis;
      if (!ss) {
        concluirFala();
        return;
      }

      var fila = [];
      if (falaPt) fila.push({ texto: String(falaPt), lang: "pt-BR" });
      if (fraseEn) fila.push({ texto: String(fraseEn), lang: "en-US" });
      if (!fila.length) {
        concluirFala();
        return;
      }

      var idx = 0;
      function falarProximo() {
        if (token !== falaToken) return;
        if (idx >= fila.length) {
          concluirFala();
          return;
        }
        var item = fila[idx++];
        var utter = new SpeechSynthesisUtterance(item.texto);
        var sel = selecionarVoz(item.lang, cfg.vname);
        var voz = sel ? sel.voz : null;
        utter.lang = voz ? voz.lang : item.lang;
        if (voz) utter.voice = voz;
        utter.rate = cfg.rate;
        utter.volume = 1;
        utter.pitch = (sel && sel.masculina) ? 0.90 : 0.65;

        utter.onstart = function () {
          if (token !== falaToken) return;
          statusEl.textContent = item.lang === "en-US" ? "Falando (EN)..." : "Falando...";
          iniciarPulsoBoca();
        };
        utter.onboundary = function () {
          if (token !== falaToken) return;
          mouth.classList.toggle("wc-pulse");
        };
        utter.onerror = function () {
          if (token !== falaToken) return;
          falarProximo();
        };
        utter.onend = function () {
          if (token !== falaToken) return;
          falarProximo();
        };

        try {
          ss.cancel();
          if (ss.paused) ss.resume();
        } catch (_) {}

        falaTimer = setTimeout(function () {
          if (token !== falaToken) return;
          try {
            ss.resume();
            ss.speak(utter);
          } catch (_) {
            falarProximo();
          }
        }, 50);
      }

      falarProximo();
    }

    function adicionarMensagem(autor, textoPt, fraseEn, licaoIndice, licaoTitulo) {
      var box = document.createElement("div");
      box.className = "wc-msg " + (autor === "user" ? "wc-msg-user" : "wc-msg-bot");
      var p = document.createElement("div");
      p.textContent = textoPt || "";
      box.appendChild(p);
      if (fraseEn) {
        var en = document.createElement("div");
        en.className = "wc-en";
        en.textContent = fraseEn;
        var enRow = document.createElement("div"); enRow.className = "wc-en-row"; var slowBtn = document.createElement("button"); slowBtn.type = "button"; slowBtn.className = "wc-btn-slow"; slowBtn.textContent = "🐢 Lento"; slowBtn.title = "Ouvir frase em inglês mais devagar (0.65x)"; slowBtn.addEventListener("click", function () { if (!window.speechSynthesis) return; pararFala(); atualizarVozes(); var cfgSlow = lerConfigVoz(); var uSlow = new SpeechSynthesisUtterance(fraseEn); uSlow.lang = "en-US"; uSlow.rate = 0.65; uSlow.pitch = typeof cfgSlow.pitch === "number" ? cfgSlow.pitch : 0.92; var selEnSlow = selecionarVoz("en-US", cfgSlow.vname); if (selEnSlow && selEnSlow.voz) { uSlow.voice = selEnSlow.voz; } else { var todas = vozesDisponiveis.length ? vozesDisponiveis : (window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : []); var mascEn = todas.filter(function (v) { return /^en(-|_|$)/i.test(v.lang || "") && ehVozMasculina(v, "en-US"); })[0]; if (mascEn) uSlow.voice = mascEn; } uSlow.onstart = function () { falando = true; statusEl.textContent = "Falando lento (0.65x)..."; iniciarPulsoBoca(); }; uSlow.onend = function () { falando = false; statusEl.textContent = "Pronto para conversar"; pararPulsoBoca("happy"); }; uSlow.onerror = function () { falando = false; statusEl.textContent = "Pronto para conversar"; pararPulsoBoca("neutral"); }; window.speechSynthesis.speak(uSlow); }); enRow.appendChild(en); enRow.appendChild(slowBtn); box.appendChild(enRow);
      }
      if (autor === "bot" && typeof licaoIndice === "number" && licaoTitulo) { var licaoBtn = document.createElement("button"); licaoBtn.type = "button"; licaoBtn.className = "wc-lesson-btn"; licaoBtn.textContent = "▶ Começar lição: " + licaoTitulo; licaoBtn.addEventListener("click", function () { abrirLicaoNoApp(licaoIndice, licaoTitulo); }); box.appendChild(licaoBtn); } msgs.appendChild(box);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function registrarHistorico(role, text) {
      var r = role === "user" ? "user" : "bot";
      var t = String(text || "").trim().slice(0, MAX_HIST_TEXT);
      if (!t) return;
      historico.push({ role: r, text: t });
      if (historico.length > MAX_TURNOS) {
        historico = historico.slice(historico.length - MAX_TURNOS);
      }
    }

    function enviarMensagem(texto) {
      var msg = String(texto || "").trim();
      if (!msg) return;

      var endpoint = obterEndpointChat();
      if (!endpoint) {
        var erroCfg = "Endpoint do chat não configurado.";
        adicionarMensagem("bot", erroCfg);
        atualizarBalaoPrincipal(erroCfg);
        controlarBocaRobo(false, "oops");
        return;
      }

      adicionarMensagem("user", msg);
      var historicoEnvio = historico.slice(-MAX_TURNOS).map(function (item) {
        return {
          role: item.role === "user" ? "user" : "bot",
          text: String(item.text || "").trim().slice(0, MAX_HIST_TEXT)
        };
      }).filter(function (item) {
        return item.text.length > 0;
      });
      registrarHistorico("user", msg);

      input.value = "";
      sendBtn.disabled = true;
      aguardandoResposta = true;
      statusEl.textContent = "Pensando... (pode levar alguns segundos)";
      if (modoOuvindoSilencioso || modoContinuo) {
        atualizarBalaoPrincipal("\ud83e\udd14 Pensando...");
      }

      var controller = typeof AbortController === "function" ? new AbortController() : null;
      var timer = setTimeout(function () {
        if (controller) controller.abort();
      }, TIMEOUT_MS);

      fetchWithRetry(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensagem: msg, historico: historicoEnvio, contexto_licao: obterContextoLicao(), voz_pt: lerVozPt(), voz_en: lerVozEn(), nivel_usuario: lerNivelUsuario() }),
        signal: controller ? controller.signal : undefined
      })
        .then(function (resp) {
          if (!resp.ok) throw new Error("HTTP " + resp.status);
          return resp.json();
        })
        .then(function (data) {
          var falaPt = (data && (data.fala_pt || data.resposta || data.mensagem)) || "Recebi sua mensagem!";
          var fraseEn = (data && data.frase_en) ? String(data.frase_en) : "";
          var pose = (data && data.pose) ? String(data.pose) : "happy";
          if (data && data.nivel_detectado) { salvarNivelUsuario(data.nivel_detectado); renderizarBarraNivel(); } var licaoIdx = (data && typeof data.licao_indice === "number") ? data.licao_indice : null; var licaoTit = (data && data.licao_titulo) ? String(data.licao_titulo) : ""; adicionarMensagem("bot", falaPt, fraseEn, licaoIdx, licaoTit);
          registrarHistorico("bot", fraseEn ? falaPt + " " + fraseEn : falaPt);
          atualizarBalaoPrincipal(falaPt);
          var aoTerminarFala = (licaoIdx !== null && licaoTit) ? function () { abrirLicaoNoApp(licaoIdx, licaoTit); } : null; falarResposta(falaPt, fraseEn, pose, aoTerminarFala, data && data.audio_pt_b64, data && data.audio_en_b64);
        })
        .catch(function (err) {
          var isAbort = err && err.name === "AbortError";
          var aviso = isAbort
            ? "O servidor demorou para responder. Tente novamente em instantes."
            : "Não foi possível conectar ao Walace agora.";
          adicionarMensagem("bot", aviso);
          atualizarBalaoPrincipal(aviso);
          controlarBocaRobo(false, "oops");
          statusEl.textContent = "Erro de conexão";
          if (modoContinuo && conversaAtiva) {
            agendarRetomadaEscuta(900);
          }
        })
        .finally(function () {
          clearTimeout(timer);
          sendBtn.disabled = false;
          aguardandoResposta = false;
          modoOuvindoSilencioso = false;
        });
    }

    function processarFalaContinua(transcript) {
      var texto = String(transcript || "").trim();
      if (!texto) return;

      if (conversaAtiva) {
        if (REGEX_PARAR_CONVERSA.test(texto)) {
          conversaAtiva = false;
          atualizarBotoesWake();
          var despedida = "Tudo bem! Quando quiser conversar de novo, é só dizer Walace Bot.";
          adicionarMensagem("bot", despedida);
          falarResposta(despedida, "", "happy", function () {
            if (modoContinuo) agendarRetomadaEscuta(350);
          });
          return;
        }
        input.value = texto;
        enviarMensagem(texto);
        return;
      }

      var matchWake = texto.match(REGEX_WAKE_WORD);
      if (!matchWake) { var trecho = texto.slice(0, 60); atualizarBalaoPrincipal("\ud83c\udf99\ufe0f Ouvi: \"" + trecho + "\" \u2014 diga 'Walace Bot' para ativar."); return; }

      conversaAtiva = true;
      atualizarBotoesWake();
      var restante = texto.slice(matchWake.index + matchWake[0].length)
        .replace(/^[\s,.:;!?-]+/, "")
        .trim();

      if (restante) {
        input.value = restante;
        enviarMensagem(restante);
      } else {
        var saudacao = "Oi! Walace Bot ativado, pode falar!";
        adicionarMensagem("bot", saudacao);
        falarResposta(saudacao, "", "happy", function () {
          if (modoContinuo && conversaAtiva) {
            agendarRetomadaEscuta(250);
          }
        });
      }
    }

    function iniciarEscutaContinua() {
      var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec || !modoContinuo || falando || aguardandoResposta) return;

      if (recognition) {
        try { recognition.abort(); } catch (_) {}
        recognition = null;
      }

      recognition = new SpeechRec();
      recognition.lang = lerIdiomaMic();
      recognition.interimResults = true;
      recognition.maxAlternatives = 3; recognition.continuous = false;

      recognition.onstart = function () {
        ouvindo = true;
        atualizarBotoesMic(true);
        aplicarEstadoOuvindo(true);
        statusEl.textContent = conversaAtiva ? "Conversa ativa - ouvindo..." : "Aguardando 'Walace Bot'..."; if (conversaAtiva) atualizarBalaoPrincipal("\ud83c\udfa4 Estou ouvindo... pode falar!");
      };

      recognition.onresult = function (event) {
        var transcript = "";
        if (event.results && event.results.length) {
          var last = event.results[event.results.length - 1];
          if (last && last[0]) transcript = last[0].transcript;
        }
        if (transcript) {
          if (last && last.isFinal) { processarFalaContinua(transcript); } else if (conversaAtiva) { atualizarBalaoPrincipal("\ud83c\udfa4 " + transcript); }
        }
      };

      recognition.onerror = function (event) {
        var errCode = (event && event.error) ? String(event.error) : "desconhecido"; var msgErr = (errCode === "no-speech" && !conversaAtiva) ? "" : traduzirErroMic(errCode); if (msgErr) { statusEl.textContent = msgErr; atualizarBalaoPrincipal(msgErr); } if (!modoContinuo) {
          statusEl.textContent = "Não consegui ouvir. Tente de novo.";
        }
      };

      recognition.onend = function () {
        ouvindo = false;
        atualizarBotoesMic(false);
        aplicarEstadoOuvindo(false);
        if (modoContinuo && !falando && !aguardandoResposta) {
          agendarRetomadaEscuta(350);
        } else if (!falando && !modoContinuo) {
          statusEl.textContent = "Pronto para conversar";
        }
      };

      try {
        recognition.start();
      } catch (_) {
        ouvindo = false;
        atualizarBotoesMic(false);
        aplicarEstadoOuvindo(false);
        atualizarBalaoPrincipal("Permita o acesso ao microfone no navegador para falar com o Walace."); if (modoContinuo) agendarRetomadaEscuta(800);
      }
    }

    function alternarModoContinuo() {
      var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) return;

      if (modoContinuo) {
        modoContinuo = false;
        conversaAtiva = false;
        if (restartWakeTimer) {
          clearTimeout(restartWakeTimer);
          restartWakeTimer = null;
        }
        atualizarBotoesWake();
        if (recognition) {
          try { recognition.stop(); } catch (_) {}
          recognition = null;
        }
        statusEl.textContent = "Modo 'Walace Bot' desativado";
        atualizarBalaoPrincipal("Modo 'Walace Bot' desativado.");
        return;
      }

      modoContinuo = true;
      conversaAtiva = false;
      pararFala();
      atualizarBotoesWake();
      statusEl.textContent = "Aguardando 'Walace Bot'...";
      atualizarBalaoPrincipal("Escuta contínua ativada! Diga \"Walace Bot\" para começar.");
      iniciarEscutaContinua();
    }

    function iniciarReconhecimentoVoz(silenciosoForaDoChat) {
      var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) return;

      if (modoContinuo) {
        modoContinuo = false;
        conversaAtiva = false;
        if (restartWakeTimer) {
          clearTimeout(restartWakeTimer);
          restartWakeTimer = null;
        }
        atualizarBotoesWake();
      }

      if (ouvindo && recognition) {
        try { recognition.stop(); } catch (_) {}
        return;
      }

      modoOuvindoSilencioso = !!silenciosoForaDoChat; if (recognition) { try { recognition.abort(); } catch (_) {} recognition = null; } pausarMusicaParaMic(); var ultimoTextoParcial = ""; var jaEnviouFinal = false;
      pararFala();
      recognition = new SpeechRec();
      recognition.lang = lerIdiomaMic();
      recognition.interimResults = true;
      recognition.maxAlternatives = 3; recognition.continuous = false;

      recognition.onstart = function () {
        ouvindo = true;
        atualizarBotoesMic(true);
        aplicarEstadoOuvindo(true);
        statusEl.textContent = "Ouvindo..."; if (modoOuvindoSilencioso) atualizarBalaoPrincipal("\ud83c\udfa4 Estou ouvindo... pode falar!");
      };
      recognition.onresult = function (event) {
        var transcript = "";
        if (event.results && event.results[0] && event.results[0][0]) {
          transcript = event.results[0][0].transcript;
        }
        if (transcript) {
          input.value = transcript;
          ultimoTextoParcial = transcript; statusEl.textContent = "\ud83c\udfa4 Ouvindo: \"" + transcript + "\""; if (event.results && event.results[event.results.length - 1] && event.results[event.results.length - 1].isFinal) { jaEnviouFinal = true; atualizarBalaoPrincipal("\ud83e\udd14 Pensando..."); enviarMensagem(transcript); } else if (modoOuvindoSilencioso) { atualizarBalaoPrincipal("\ud83c\udfa4 " + transcript); }
        }
      };
      recognition.onerror = function (event) {
        var code = (event && event.error) ? String(event.error) : "desconhecido"; var aviso = traduzirErroMic(code); atualizarBalaoPrincipal(aviso);
        statusEl.textContent = aviso;
        if (modoOuvindoSilencioso) {
          atualizarBalaoPrincipal(aviso);
          controlarBocaRobo(false, "oops");
        }
      };
      recognition.onend = function () {
        ouvindo = false;
        atualizarBotoesMic(false);
        aplicarEstadoOuvindo(false);
        restaurarMusicaAposMic(); if (!jaEnviouFinal && ultimoTextoParcial && String(ultimoTextoParcial).trim()) { var textoAproveitado = String(ultimoTextoParcial).trim(); jaEnviouFinal = true; input.value = textoAproveitado; atualizarBalaoPrincipal("\ud83e\udd14 Pensando..."); enviarMensagem(textoAproveitado); return; } if (!falando) statusEl.textContent = "Pronto para conversar";
      };

      try {
        recognition.start();
      } catch (_) {
        ouvindo = false;
        atualizarBotoesMic(false);
        aplicarEstadoOuvindo(false);
      }
    }

    function configurarMicrofone() {
      var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        var msgIndisp = "Reconhecimento de voz não suportado neste navegador";
        micBtn.disabled = true;
        micBtn.title = msgIndisp;
        fabMic.disabled = true;
        fabMic.title = msgIndisp;
        fabWake.disabled = true;
        fabWake.title = msgIndisp;
        quickMic = document.getElementById("walace-quick-mic") || quickMic; if (quickMic) {
          quickMic.disabled = true;
          quickMic.title = msgIndisp;
        }
        quickWake = document.getElementById("walace-quick-wake") || quickWake; if (quickWake) {
          quickWake.disabled = true;
          quickWake.title = msgIndisp;
        }
        return;
      }

      micBtn.addEventListener("click", function () {
        garantirConsentimentoLgpd(function () { iniciarReconhecimentoVoz(false); });
      });
      (document.getElementById("walace-fab-mic") || fabMic).addEventListener("click", function () {
        garantirConsentimentoLgpd(function () { iniciarReconhecimentoVoz(true); });
      });
      (document.getElementById("walace-fab-wake") || fabWake).addEventListener("click", function () {
        garantirConsentimentoLgpd(function () { alternarModoContinuo(); });
      });
      quickMic = document.getElementById("walace-quick-mic") || quickMic; if (quickMic) {
        quickMic.addEventListener("click", function () {
          garantirConsentimentoLgpd(function () { iniciarReconhecimentoVoz(true); });
        });
      }
      quickWake = document.getElementById("walace-quick-wake") || quickWake; if (quickWake) {
        quickWake.addEventListener("click", function () {
          garantirConsentimentoLgpd(function () { alternarModoContinuo(); });
        });
      }
    }

    toggle.addEventListener("click", function () {
      panel.classList.toggle("wc-open"); fabGroup.classList.toggle("wc-hidden", panel.classList.contains("wc-open"));
      if (panel.classList.contains("wc-open")) input.focus();
    });
    closeBtn.addEventListener("click", function () {
      panel.classList.remove("wc-open"); fabGroup.classList.remove("wc-hidden");
    });
    stopBtn.addEventListener("click", pararFala); clearBtn.addEventListener("click", function () { historico = []; msgs.innerHTML = ""; });
    controls.addEventListener("submit", function (e) {
      e.preventDefault();
      modoOuvindoSilencioso = false;
      garantirConsentimentoLgpd(function () { enviarMensagem(input.value); });
    });
    var voiceOverlay = document.createElement("div"); voiceOverlay.id = "walace-voice-overlay"; voiceOverlay.className = "wc-voice-overlay"; voiceOverlay.setAttribute("role", "dialog"); voiceOverlay.setAttribute("aria-modal", "true"); voiceOverlay.setAttribute("aria-label", "Vozes da IA"); var voiceModal = document.createElement("div"); voiceModal.className = "wc-voice-modal"; var voiceTitle = document.createElement("h3"); voiceTitle.textContent = "🔊 Vozes da IA"; var voiceToggleLabel = document.createElement("label"); voiceToggleLabel.className = "wc-voice-toggle"; var voiceCheck = document.createElement("input"); voiceCheck.type = "checkbox"; voiceCheck.id = "wc-voice-enabled"; var voiceToggleSpan = document.createElement("span"); voiceToggleSpan.textContent = "Som da IA ativado"; voiceToggleLabel.appendChild(voiceCheck); voiceToggleLabel.appendChild(voiceToggleSpan); var voicePtField = document.createElement("div"); voicePtField.className = "wc-voice-field"; var voicePtLabel = document.createElement("label"); voicePtLabel.htmlFor = "wc-voice-pt"; voicePtLabel.textContent = "Voz em Português (PT-BR)"; var voicePtSelect = document.createElement("select"); voicePtSelect.id = "wc-voice-pt"; voicePtSelect.className = "wc-voice-select"; VOZES_PT.forEach(function (v) { var opt = document.createElement("option"); opt.value = v.id; opt.textContent = v.label; voicePtSelect.appendChild(opt); }); voicePtField.appendChild(voicePtLabel); voicePtField.appendChild(voicePtSelect); var voiceEnField = document.createElement("div"); voiceEnField.className = "wc-voice-field"; var voiceEnLabel = document.createElement("label"); voiceEnLabel.htmlFor = "wc-voice-en"; voiceEnLabel.textContent = "Voz em Inglês (EN-US)"; var voiceEnSelect = document.createElement("select"); voiceEnSelect.id = "wc-voice-en"; voiceEnSelect.className = "wc-voice-select"; VOZES_EN.forEach(function (v) { var opt = document.createElement("option"); opt.value = v.id; opt.textContent = v.label; voiceEnSelect.appendChild(opt); }); voiceEnField.appendChild(voiceEnLabel); voiceEnField.appendChild(voiceEnSelect); var voiceActions = document.createElement("div"); voiceActions.className = "wc-voice-actions"; var voiceCloseBtn = document.createElement("button"); voiceCloseBtn.type = "button"; voiceCloseBtn.className = "wc-btn wc-btn-stop"; voiceCloseBtn.textContent = "Fechar"; var voiceTestBtn = document.createElement("button"); voiceTestBtn.type = "button"; voiceTestBtn.className = "wc-btn wc-btn-mic"; voiceTestBtn.textContent = "▶ Testar voz"; var voiceSaveBtn = document.createElement("button"); voiceSaveBtn.type = "button"; voiceSaveBtn.className = "wc-btn wc-btn-send"; voiceSaveBtn.textContent = "Salvar"; voiceActions.appendChild(voiceCloseBtn); voiceActions.appendChild(voiceTestBtn); voiceActions.appendChild(voiceSaveBtn); voiceModal.appendChild(voiceTitle); voiceModal.appendChild(voiceToggleLabel); voiceModal.appendChild(voicePtField); voiceModal.appendChild(voiceEnField); voiceModal.appendChild(voiceActions); voiceOverlay.appendChild(voiceModal); document.body.appendChild(voiceOverlay); function abrirModalVozes() { voiceCheck.checked = somIaAtivo(); voicePtSelect.value = lerVozPt(); voiceEnSelect.value = lerVozEn(); voiceOverlay.classList.add("wc-open"); } function fecharModalVozes() { voiceOverlay.classList.remove("wc-open"); } voiceOverlay.addEventListener("click", function (e) { if (e.target === voiceOverlay) fecharModalVozes(); }); voiceCloseBtn.addEventListener("click", fecharModalVozes); voiceSaveBtn.addEventListener("click", function () { salvarPreferenciasVoz(voicePtSelect.value, voiceEnSelect.value, voiceCheck.checked); fecharModalVozes(); statusEl.textContent = voiceCheck.checked ? "Vozes salvas!" : "Som da IA desativado"; }); voiceTestBtn.addEventListener("click", function () { salvarPreferenciasVoz(voicePtSelect.value, voiceEnSelect.value, voiceCheck.checked); fecharModalVozes(); garantirConsentimentoLgpd(function () { enviarMensagem("Olá, teste de voz!"); }); }); var qAudioBtn = document.getElementById("qAudio"); if (qAudioBtn) { qAudioBtn.addEventListener("click", function (e) { setTimeout(abrirModalVozes, 60); }, true); }
    configurarMicrofone(); iniciarHeartbeatBackend();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", criarUI);
  } else {
    criarUI();
  }
})();
