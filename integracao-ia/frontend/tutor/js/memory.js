import { CONFIG } from "./config.js";

function generateStudentId() {
  if (window.crypto && window.crypto.randomUUID) {
    return "stu_" + window.crypto.randomUUID().slice(0, 12);
  }
  return "stu_" + Math.random().toString(36).slice(2, 12);
}

export class LocalMemory {
  constructor(storageKey = CONFIG.STORAGE_KEY) {
    this.storageKey = storageKey;
    this.state = this.load();
  }

  _defaultState() {
    return {
      studentId: generateStudentId(),
      level: "iniciante",
      history: [],
      recurringErrors: []
    };
  }

  load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return this._defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...this._defaultState(),
        ...parsed,
        history: Array.isArray(parsed.history) ? parsed.history : [],
        recurringErrors: Array.isArray(parsed.recurringErrors)
          ? parsed.recurringErrors
          : []
      };
    } catch (_) {
      return this._defaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (_) {}
  }

  addTurn(role, text, meta = {}) {
    this.state.history.push({ role, text, meta, ts: new Date().toISOString() });
    if (this.state.history.length > CONFIG.MAX_LOCAL_HISTORY) {
      this.state.history = this.state.history.slice(-CONFIG.MAX_LOCAL_HISTORY);
    }
    this.save();
  }

  mergeServerMemory({ student_level, recurring_errors }) {
    if (student_level) this.state.level = student_level;
    if (Array.isArray(recurring_errors)) {
      this.state.recurringErrors = recurring_errors.slice(0, 12);
    }
    this.save();
  }

  clear() {
    const id = this.state.studentId;
    this.state = this._defaultState();
    this.state.studentId = id;
    this.save();
  }
}
