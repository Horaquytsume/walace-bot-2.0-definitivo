import { ApiClient } from "./api.js";
import { LocalMemory } from "./memory.js";
import { VoiceController } from "./voice.js";

const els = {
  statusBadge: document.getElementById("statusBadge"),
  levelBadge: document.getElementById("levelBadge"),
  micBtn: document.getElementById("micBtn"),
  slowBtn: document.getElementById("slowBtn"),
  voiceSelect: document.getElementById("voiceSelect"),
  clearBtn: document.getElementById("clearBtn"),
  textForm: document.getElementById("textForm"),
  textInput: document.getElementById("textInput"),
  transcriptBox: document.getElementById("transcriptBox"),
  feedbackScore: document.getElementById("feedbackScore"),
  correctedBox: document.getElementById("correctedBox"),
  phoneticBox: document.getElementById("phoneticBox"),
  errorsList: document.getElementById("errorsList"),
  recurringList: document.getElementById("recurringList"),
  chatLog: document.getElementById("chatLog")
};

const api = new ApiClient();
const memory = new LocalMemory();
let lastReplyEn = "";
let busy = false;

const voice = new VoiceController({
  onInterim: (text) => { els.transcriptBox.textContent = text + " ..."; },
  onFinal: (text) => {
    els.transcriptBox.textContent = text;
    handleUserUtterance(text);
  },
  onStatus: (status) => {
    const listening = status === "listening";
    els.micBtn.classList.toggle("listening", listening);
    els.micBtn.textContent = listening ? "⏹ Parar microfone" : "🎙️ Falar em Inglês";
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
  els.feedbackScore.textContent = `Pronúncia: ${data.pronunciation_score}%`;
  els.correctedBox.textContent = data.corrected_sentence || "Frase correta!";
  els.phoneticBox.textContent = data.phonetic_feedback_pt || "Boa pronúncia!";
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
    if (lastReplyEn) voice.speakNeural(lastReplyEn, { rate: 1.0, voiceEn: els.voiceSelect?.value || "en-US-AndrewNeural" });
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
  if (lastReplyEn) voice.speakNeural(lastReplyEn, { rate: 0.65, voiceEn: els.voiceSelect?.value || "en-US-AndrewNeural" });
});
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
