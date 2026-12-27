import { CONFIG } from "./config.js";

export class ApiClient {
  constructor(baseUrl = CONFIG.API_BASE_URL) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
  }

  async _request(path, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), CONFIG.REQUEST_TIMEOUT_MS);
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
