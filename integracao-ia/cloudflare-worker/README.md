# Walace Bot 2.0 — Cloudflare Worker (Gemini + Groq Fallback)

Gateway serverless gratuito na Cloudflare (100.000 requisições/dia, sem *spin-down* de 15 minutos) com fallback automático **Gemini → Groq**.

## Como publicar em 3 minutos

1. Acesse o painel da Cloudflare (`dash.cloudflare.com`) → **Workers & Pages** → **Create** → **Create Worker** (nome sugerido: `walace-bot-ai-gateway`).
2. Clique em **Deploy**, depois em **Edit code**, cole o conteúdo de `worker.js` e clique em **Deploy**.
   - *(Opcional via terminal)*: na pasta `integracao-ia/cloudflare-worker`, rode `npx wrangler deploy`.
3. Em **Settings → Variables and Secrets**, adicione os segredos (tipo **Secret**):
   - `GEMINI_API_KEY`: sua chave gratuita do Google AI Studio (`aistudio.google.com`)
   - `GROQ_API_KEY`: sua chave gratuita da Groq (`console.groq.com`) — entra automaticamente se o Gemini falhar ou atingir cota
4. Teste abrindo `https://SEU-WORKER.workers.dev/health` — deve retornar `"status": "ok"`.
5. Atualize a URL do endpoint em `integracao-ia/frontend/walace-ai.config.js` e `integracao-ia/frontend/tutor/js/config.js`.
