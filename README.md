# Walace Bot 2.0 — Professor de Inglês Interativo

Aplicação web PWA com avatar 3D, 39 lições, 598 fichas com fonética IPA, 406 áudios MP3 embutidos, vocabulário 30K, tutor fonético, jogos educativos e chat com IA (Cloudflare Worker + Gemini/Groq).

- **Site ao vivo:** https://horaquytsume.github.io/walace-bot-2.0-definitivo/
- **Frontend:** `index.html`, `assets/`, `integracao-ia/frontend/` e `sw.js` (PWA)
- **Backend / API:** `integracao-ia/cloudflare-worker/worker.js` e `integracao-ia/backend/`

## Validação rápida
```bash
for f in integracao-ia/frontend/*.js sw.js; do node --check "$f"; done
node --input-type=module --check < integracao-ia/cloudflare-worker/worker.js
node --test integracao-ia/frontend/walace-ai.test.cjs
```
