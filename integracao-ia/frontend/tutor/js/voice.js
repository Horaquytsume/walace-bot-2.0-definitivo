import { CONFIG } from "./config.js";

export class VoiceController {
  constructor({ onInterim, onFinal, onStatus, onError } = {}) {
    this.onInterim = onInterim || (() => {});
    this.onFinal = onFinal || (() => {});
    this.onStatus = onStatus || (() => {});
    this.onError = onError || (() => {});
    this.isListening = false;
    this.recognition = null;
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

  speak(text, { lang = CONFIG.TTS_LANG, rate = 1.0 } = {}) {
    if (!window.speechSynthesis || !text) return;
    this.stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  }

  stopSpeaking() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }
}
