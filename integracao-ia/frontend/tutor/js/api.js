import { CONFIG } from "./config.js";

export class ApiClient {
  constructor(baseUrl = CONFIG.API_BASE_URL) {
    this.baseUrl = baseUrl.replace(/\/+$/, ""); this._preWarmHealth();
  }

  _preWarmHealth() { try { fetch(this.baseUrl + (CONFIG.HEALTH_ENDPOINT || "/health"), { method: "GET", mode: "cors", cache: "no-store" }).catch(() => {}); } catch (_) {} } async _request(path, options = {}, retries = 2) { let lastErr; for (let attempt = 0; attempt <= retries; attempt++) { try { return await this._requestOnce(path, options); } catch (err) { lastErr = err; const msg = String((err && err.message) || ""); const retryableHttp = /^HTTP (502|503|504)\b/.test(msg); const retryableNet = !/^HTTP \d+/.test(msg); if (attempt < retries && (retryableHttp || retryableNet)) { this._preWarmHealth(); await new Promise((r) => setTimeout(r, 1500)); continue; } throw err; } } throw lastErr; } async _requestOnce(path, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), Math.max(CONFIG.REQUEST_TIMEOUT_MS || 0, 35000));
    try {
      const response = await fetch(this.baseUrl + path, {
        ...options,
        signal: controller.signal,
        headers: { "Content-Type": "application/json", ...(options.headers || {}) }
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        throw new Error(`HTTP ${response.status}: ${detail || response.statusText}`);
      }
      return await response.json();
    } catch (err) {
      if (err.name === "AbortError") {
        throw new Error("Tempo limite excedido (o servidor Render pode estar acordando).");
      }
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  checkHealth() {
    return this._request(CONFIG.HEALTH_ENDPOINT, { method: "GET" });
  }

  sendChat({ studentId, message, level }) {
    return this._request(CONFIG.CHAT_ENDPOINT, {
      method: "POST",
      body: JSON.stringify({ student_id: studentId, message, level })
    });
  }

  resetServerMemory(studentId) {
    return this._request(`${CONFIG.MEMORY_ENDPOINT}/${encodeURIComponent(studentId)}`, {
      method: "DELETE"
    });
  }

  fetchDailyMission(studentId) {
    return this._request(`/api/tutor/mission/${encodeURIComponent(studentId)}`, {
      method: "GET"
    });
  }

  fetchCustomFlashcards(studentId) {
    return this._request(`/api/tutor/flashcards/${encodeURIComponent(studentId)}`, {
      method: "GET"
    });
  }
}

export function fetchDailyMission(studentId) {
  return new ApiClient().fetchDailyMission(studentId);
}

export function fetchCustomFlashcards(studentId) {
  return new ApiClient().fetchCustomFlashcards(studentId);
}
