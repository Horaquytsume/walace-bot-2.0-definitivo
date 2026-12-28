const RENDER_HOST = "walace-bot-2-0-definitivo.walace-baieta2017.workers.dev";
export const CONFIG = {
  API_BASE_URL:
    window.WALACE_API_URL ||
    localStorage.getItem("walace_api_url") ||
    ["https:", "", RENDER_HOST].join("/"),
  CHAT_ENDPOINT: "/api/tutor/chat",
  MEMORY_ENDPOINT: "/api/tutor/memory",
  HEALTH_ENDPOINT: "/health",
  RECOGNITION_LANG: "en-US",
  TTS_LANG: "en-US",
  STORAGE_KEY: "walace_voice_tutor_memory_v1",
  REQUEST_TIMEOUT_MS: 25000,
  MAX_LOCAL_HISTORY: 20
};
