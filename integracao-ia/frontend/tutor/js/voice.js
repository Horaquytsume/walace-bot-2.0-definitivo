import { CONFIG } from "./config.js";

export class VoiceController {
  constructor({ onInterim, onFinal, onStatus, onError } = {}) {
    this.onInterim = onInterim || (() => {});
    this.onFinal = onFinal || (() => {});
    this.onStatus = onStatus || (() => {});
    this.onError = onError || (() => {});
    this.isListening = false;
    this.recognition = null;
    this.currentAudio = null;
    this.audioCache = new Map();
    this._initRecognition();
  }

  _initRecognition() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      this.supported = false;
      return;
    }
    this.supported = true;
    const rec = new SpeechRecognition();
    rec.lang = CONFIG.RECOGNITION_LANG;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;

    rec.onstart = () => {
      this.isListening = true;
      this.onStatus("listening");
    };
    rec.onresult = (event) => {
      let interim = "";
      let finalText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += transcript;
        else interim += transcript;
      }
      if (interim) this.onInterim(interim.trim());
      if (finalText) this.onFinal(finalText.trim());
    };
    rec.onerror = (event) => {
      this.isListening = false;
      this.onStatus("idle");
      this.onError(event.error || "speech_error");
    };
    rec.onend = () => {
      this.isListening = false;
      this.onStatus("idle");
    };
    this.recognition = rec;
  }

  start() {
    if (!this.supported || !this.recognition) {
      this.onError("not_supported");
      return false;
    }
    this.stopSpeaking();
    try {
      this.recognition.start();
      return true;
    } catch (_) {
      return false;
    }
  }

  stop() {
    if (this.recognition && this.isListening) this.recognition.stop();
  }

  async speakNeural(text, { rate = 1.0, voiceEn = "en-US-AndrewNeural" } = {}) {
    if (!text) return;
    this.stopSpeaking();
    const key = `${voiceEn}::${text}`;
    try {
      let src = this.audioCache.get(key);
      if (!src) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 7000);
        try {
          const res = await fetch(`${CONFIG.API_BASE_URL.replace(/\/+$/, "")}/api/fala`, {
            method: "POST",
            signal: ctrl.signal,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              texto_en: text,
              texto_pt: "",
              texto: text,
              voz_en: voiceEn
            })
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          const b64 = data.audio_en_b64 || data.audio_b64 || data.audio;
          if (!b64) throw new Error("audio_missing");
          src = b64.startsWith("data:") ? b64 : `data:audio/mpeg;base64,${b64}`;
          if (this.audioCache.size > 40) this.audioCache.clear();
          this.audioCache.set(key, src);
        } finally {
          clearTimeout(timer);
        }
      }
      const audio = new Audio(src);
      audio.playbackRate = rate;
      this.currentAudio = audio;
      await audio.play();
    } catch (_) {
      this.speak(text, { rate });
    }
  }

  speak(text, { lang = CONFIG.TTS_LANG, rate = 1.0 } = {}) {
    if (!window.speechSynthesis || !text) return;
    this.stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  }

  stopSpeaking() {
    if (this.currentAudio) {
      try { this.currentAudio.pause(); } catch (_) {}
      this.currentAudio = null;
    }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }
} 
