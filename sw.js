const CACHE_NAME = "walace-bot-v11-cache-v48";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/js/app-c6895e2b3d4e.js",
  "./integracao-ia/frontend/walace-ai.js",
  "./integracao-ia/frontend/walace-ai.config.js?v=48",
  "./assets/css/walace-theme.css?v=47",
  "./integracao-ia/frontend/walace-v2-upgrade.js",
  "./integracao-ia/frontend/walace-ux-gestures.js?v=47",
  "./integracao-ia/frontend/walace-chat.js?v=44",
  "./integracao-ia/frontend/walace-enhancements.js",
  "./integracao-ia/frontend/walace-3d-lipsync.js?v=21",
  "./integracao-ia/frontend/walace-videos.js",
  "./assets/img/nav-videos.jpg",
  "./integracao-ia/frontend/walace-ingles-pratico.js?v=48",
  "./integracao-ia/frontend/walace-materiais.js?v=48",
  "./assets/img/nav-girias.jpg",
  "./assets/img/banner-musica.jpg",
  "./assets/img/banner-videos.jpg",
  "./assets/img/banner-girias.jpg",
  "./assets/img/banner-bem-vindo.jpg",
  "./assets/img/icon-vocab-walace-3d.png",
  "./assets/img/icon-bot-calmo.png",
  "./assets/img/icon-bot-agitado.png",
  "./assets/img/icon-bot-cansado.png",
  "./integracao-ia/frontend/walace-ui-polish.js?v=44",
  "./assets/img/icon-word-sleep.png",
  "./assets/img/icon-word-clean.png",
  "./assets/img/icon-word-food.png",
  "./assets/img/icon-word-study.png",
  "./assets/img/icon-word-travel.png",
  "./assets/img/icon-word-happy.png",
  "./assets/img/icon-word-home.png",
  "./assets/img/icon-word-money.png",
  "./assets/img/icon-word-tech.png",
  "./assets/img/icon-word-health.png",
  "./assets/img/icon-word-weather.png",
  "./assets/img/icon-word-help.png",
  "./assets/img/icon-word-think.png",
  "./assets/img/icon-3d-foco.png",
  "./assets/img/icon-3d-ouvir.png",
  "./assets/img/icon-3d-aprendiz.png",
"./assets/img/icon-3d-imagens.png",
"./assets/img/icon-3d-lab.png",
"./assets/img/icon-3d-medalhas.png",
"./assets/img/icon-3d-meta.png",
"./assets/img/icon-3d-mic.png",
"./assets/img/icon-3d-ofensiva.png",
"./assets/img/icon-3d-praticar.png",
"./assets/img/icon-3d-resumo.png",
"./assets/img/icon-3d-trilha.png",
"./assets/img/icon-3d-tutor.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS).catch((err) => console.warn("SW precache:", err)))
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  const isAsset = url.pathname.indexOf("/assets/img/") !== -1 || url.pathname.indexOf("/assets/audio/") !== -1;
  if (isAsset) {
    event.respondWith(
      caches.match(req).then((cached) => cached || fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      }))
    );
    return;
  }

  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
