import { ApiClient, fetchDailyMission } from "./api.js";
import { LocalMemory } from "./memory.js";
import { VoiceController } from "./voice.js";

const SRS_CUSTOM_CARDS_KEY = "walace_srs_custom_cards";

const els = {
  statusBadge: document.getElementById("statusBadge"),
  levelBadge: document.getElementById("levelBadge"),
  cefrBadge: document.getElementById("cefrBadge"),
  rateBadge: document.getElementById("rateBadge"),
  micBtn: document.getElementById("micBtn"),
  slowBtn: document.getElementById("slowBtn"),
  missionBtn: document.getElementById("missionBtn"),
  voiceSelect: document.getElementById("voiceSelect"),
  clearBtn: document.getElementById("clearBtn"),
  textForm: document.getElementById("textForm"),
  textInput: document.getElementById("textInput"),
  transcriptBox: document.getElementById("transcriptBox"),
  feedbackScore: document.getElementById("feedbackScore"),
  correctedBox: document.getElementById("correctedBox"),
  phoneticBox: document.getElementById("phoneticBox"),
  portuglishCard: document.getElementById("portuglishCard"),
  portuglishText: document.getElementById("portuglishText"),
  nativeCard: document.getElementById("nativeCard"),
  formalBox: document.getElementById("formalBox"),
  nativeBox: document.getElementById("nativeBox"),
  srsNotice: document.getElementById("srsNotice"),
  missionPanel: document.getElementById("missionPanel"),
  missionStatus: document.getElementById("missionStatus"),
  missionList: document.getElementById("missionList"),
  errorsList: document.getElementById("errorsList"),
  recurringList: document.getElementById("recurringList"),
  chatLog: document.getElementById("chatLog")
};

const api = new ApiClient();
const memory = new LocalMemory();
let lastReplyEn = "";
let recommendedRate = 1.0;
let busy = false;

function normalizeRate(raw) {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return 1.0;
  return Math.max(0.65, Math.min(1.25, n));
}

function updateCefrAndRate(data) {
  if (data && (data.cefr_level || data.cefr)) {
    const cefr = String(data.cefr_level || data.cefr).toUpperCase();
    if (els.cefrBadge) els.cefrBadge.textContent = `CEFR: ${cefr}`;
  }
  if (data && data.recommended_rate != null) {
    recommendedRate = normalizeRate(data.recommended_rate);
    if (els.rateBadge) els.rateBadge.textContent = `Velocidade: ${recommendedRate.toFixed(2)}x`;
  }
}

function saveSuggestedFlashcard(card) {
  if (!card || !card.en) return false;
  const enClean = String(card.en).trim();
  if (!enClean) return false;

  let stored = [];
  try {
    const raw = localStorage.getItem(SRS_CUSTOM_CARDS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) stored = parsed;
  } catch (_) {
    stored = [];
  }

  const exists = stored.some(
    (c) => String(c?.en || "").trim().toLowerCase() === enClean.toLowerCase()
  );
  if (exists) return false;

  const entry = {
    en: enClean,
    pt: String(card.pt || "").trim(),
    ipa: String(card.ipa || card.ipa_hint || "").trim(),
    tip_pt: String(card.tip_pt || "").trim(),
    source: "tutor-ai",
    created_at: new Date().toISOString(),
    interval_days: 1,
    due_at: new Date().toISOString()
  };
  stored.unshift(entry);
  try {
    localStorage.setItem(SRS_CUSTOM_CARDS_KEY, JSON.stringify(stored));
    return true;
  } catch (_) {
    return false;
  }
}

function showSrsNotice(message = "🃏 Nova ficha salva no SRS") {
  if (!els.srsNotice) return;
  els.srsNotice.textContent = message;
  els.srsNotice.hidden = false;
  clearTimeout(showSrsNotice._timer);
  showSrsNotice._timer = setTimeout(() => {
    if (els.srsNotice) els.srsNotice.hidden = true;
  }, 5000);
}

const voice = new VoiceController({
  onInterim: (text) => { els.transcriptBox.textContent = text + " ..."; },
  onFinal: (text) => {
    els.transcriptBox.textContent = text;
    handleUserUtterance(text);
  },
  onStatus: (status) => {
    const listening = status === "listening";
    els.micBtn.classList.toggle("listening", listening);
    els.micBtn.textContent = listening ? "⏹ Parar microfone" : "🎙 Falar em Inglês";
  },
  onError: (code) => {
    els.transcriptBox.textContent =
      code === "not_supported"
        ? "Web Speech API não suportada neste navegador. Use Chrome/Edge ou digite abaixo."
        : `Erro de microfone: ${code}`;
  }
});

function renderState() {
  els.levelBadge.textContent = `Nível: ${memory.state.level}`;
  els.chatLog.textContent = "";
  memory.state.history.forEach((item) => {
    const row = document.createElement("div");
    row.className = `msg ${item.role === "user" ? "msg-user" : "msg-bot"}`;
    const label = document.createElement("strong");
    label.textContent = item.role === "user" ? "Você: " : "Walace: ";
    const body = document.createElement("span");
    body.textContent = item.text;
    row.append(label, body);
    if (item.meta && item.meta.reply_pt) {
      const sub = document.createElement("div");
      sub.className = "msg-pt";
      sub.textContent = item.meta.reply_pt;
      row.appendChild(sub);
    }
    els.chatLog.appendChild(row);
  });
  els.chatLog.scrollTop = els.chatLog.scrollHeight;

  els.recurringList.textContent = "";
  if (!memory.state.recurringErrors.length) {
    const empty = document.createElement("li");
    empty.textContent = "Nenhum erro recorrente registrado ainda.";
    els.recurringList.appendChild(empty);
  } else {
    memory.state.recurringErrors.forEach((err) => {
      const li = document.createElement("li");
      li.textContent = `${err.word} (${err.count}x) — ${err.tip_pt}`;
      els.recurringList.appendChild(li);
    });
  }
}

function renderFeedback(data) {
  updateCefrAndRate(data);
  els.feedbackScore.textContent = `Pronúncia: ${data.pronunciation_score}%`;
  els.correctedBox.textContent = data.corrected_sentence || "Frase correta!";
  els.phoneticBox.textContent = data.phonetic_feedback_pt || "Boa pronúncia!";

  if (els.portuglishCard && els.portuglishText) {
    const alertVal = data.portuglish_alert;
    const hasAlert = Boolean(alertVal && (typeof alertVal === "string" ? alertVal.trim() : Object.keys(alertVal).length));
    els.portuglishCard.hidden = !hasAlert;
    if (hasAlert) {
      els.portuglishText.textContent =
        typeof alertVal === "string"
          ? alertVal.trim()
          : [alertVal.term, alertVal.explanation_pt || alertVal.tip_pt || alertVal.message].filter(Boolean).join(" — ");
    }
  }

  if (els.nativeCard && els.formalBox && els.nativeBox) {
    const formal = String(data.formal_version_en || "").trim();
    const native = String(data.native_version_en || "").trim();
    const showNative = Boolean(formal || native);
    els.nativeCard.hidden = !showNative;
    if (showNative) {
      els.formalBox.textContent = formal || "—";
      els.nativeBox.textContent = native || "—";
    }
  }

  if (data.suggested_flashcard && saveSuggestedFlashcard(data.suggested_flashcard)) {
    showSrsNotice(`🃏 Nova ficha salva no SRS: "${data.suggested_flashcard.en}"`);
  }

  els.errorsList.textContent = "";
  if (!data.errors || !data.errors.length) {
    const li = document.createElement("li");
    li.textContent = "Nenhum erro fonético destacado nesta frase.";
    els.errorsList.appendChild(li);
    return;
  }
  data.errors.forEach((e) => {
    const li = document.createElement("li");
    const ipa = e.ipa_hint ? ` [${e.ipa_hint}]` : "";
    li.textContent = `${e.word}${ipa}: ${e.issue} — ${e.tip_pt}`;
    els.errorsList.appendChild(li);
  });
}

function renderMissionItems(items) {
  if (!els.missionList) return;
  els.missionList.textContent = "";
  const list = Array.isArray(items) ? items.slice(0, 3) : [];
  if (!list.length) {
    const li = document.createElement("li");
    li.textContent = "Nenhum mini-desafio disponível no momento.";
    els.missionList.appendChild(li);
    return;
  }
  list.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = "mission-item";
    const phrase = String(item.phrase_en || item.en || item.sentence || item.prompt || "").trim();
    const goal = String(item.goal_pt || item.pt || item.focus || "").trim();
    const title = String(item.title || `Desafio ${idx + 1}`).trim();

    const textWrap = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = `${title}: `;
    textWrap.appendChild(strong);
    const span = document.createElement("span");
    span.textContent = phrase || goal || "Pratique uma frase curta em inglês.";
    textWrap.appendChild(span);
    if (goal && phrase) {
      const sub = document.createElement("div");
      sub.className = "msg-pt";
      sub.textContent = goal;
      textWrap.appendChild(sub);
    }
    li.appendChild(textWrap);

    if (phrase) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ghost mission-practice-btn";
      btn.textContent = "▶ Praticar";
      btn.addEventListener("click", () => {
        if (els.textInput) els.textInput.value = phrase;
        handleUserUtterance(phrase);
      });
      li.appendChild(btn);
    }
    els.missionList.appendChild(li);
  });
}

async function loadDailyMission() {
  if (!els.missionPanel) return;
  els.missionPanel.hidden = false;
  if (els.missionStatus) els.missionStatus.textContent = "Carregando mini-desafios da IA...";
  try {
    const res = await fetchDailyMission(memory.state.studentId);
    const items = res?.challenges || res?.missions || res?.items || (Array.isArray(res) ? res : []);
    renderMissionItems(items);
    if (els.missionStatus) {
      els.missionStatus.textContent = `Missão carregada (${Math.min(items.length, 3)} mini-desafios).`;
    }
  } catch (err) {
    if (els.missionStatus) {
      els.missionStatus.textContent = `Não foi possível carregar do servidor (${err.message}).`;
    }
  }
}

async function handleUserUtterance(message) {
  const clean = (message || "").trim();
  if (!clean || busy) return;
  busy = true;
  els.micBtn.disabled = true;
  els.transcriptBox.textContent = `Enviando: "${clean}"...`;
  memory.addTurn("user", clean);
  renderState();

  try {
    const data = await api.sendChat({
      studentId: memory.state.studentId,
      message: clean,
      level: memory.state.level
    });
    lastReplyEn = data.reply_en || "";
    memory.addTurn("assistant", lastReplyEn, { reply_pt: data.reply_pt });
    memory.mergeServerMemory(data);
    renderFeedback(data);
    renderState();
    els.transcriptBox.textContent = `Você disse: "${clean}"`;
    if (lastReplyEn) {
      voice.speakNeural(lastReplyEn, {
        rate: recommendedRate,
        voiceEn: els.voiceSelect?.value || "en-US-AndrewNeural"
      });
    }
  } catch (err) {
    els.transcriptBox.textContent = `Falha ao conectar: ${err.message}`;
  } finally {
    busy = false;
    els.micBtn.disabled = false;
  }
}

els.micBtn.addEventListener("click", () => {
  if (voice.isListening) voice.stop();
  else voice.start();
});
els.slowBtn.addEventListener("click", () => {
  if (lastReplyEn) {
    voice.speakNeural(lastReplyEn, {
      rate: 0.65,
      voiceEn: els.voiceSelect?.value || "en-US-AndrewNeural"
    });
  }
});
if (els.missionBtn) {
  els.missionBtn.addEventListener("click", () => {
    loadDailyMission();
  });
}
els.textForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = els.textInput.value.trim();
  if (!val) return;
  els.textInput.value = "";
  handleUserUtterance(val);
});
els.clearBtn.addEventListener("click", async () => {
  memory.clear();
  renderState();
  try { await api.resetServerMemory(memory.state.studentId); } catch (_) {}
});

(async function bootstrap() {
  renderState();
  try {
    await api.checkHealth();
    els.statusBadge.textContent = "Backend: Online";
    els.statusBadge.classList.add("online");
  } catch (_) {
    els.statusBadge.textContent = "Backend: Acordando...";
  }
})();
