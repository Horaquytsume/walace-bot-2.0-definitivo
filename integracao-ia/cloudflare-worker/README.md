# Walace Bot 2.0 — Cloudflare Worker (Gemini + Groq)

## Proteção padrão

As rotas públicas de IA (`/api/chat`, `/chat`, `/api/fala` e `/api/tutor/chat`) retornam **503 e não chamam provedores** quando o binding `API_RATE_LIMITER` não está configurado ou falha. Com o binding, cada IP tem um limite simples de **5 chamadas por período de 60 segundos em cada localidade Cloudflare**; a Cloudflare documenta o controle como aproximado, então tráfego pode exceder esse limite e não é um teto rígido de gastos. CORS e a lista de origens não autenticam chamadas; clientes fora do navegador ainda podem chamar as rotas. Como os clientes atuais chamam o Worker pelo navegador, não foi colocado um token secreto no frontend.

Sem autenticação confiável de servidor/usuário, o limitador é apenas mitigação de abuso. Para proteção mais forte contra uso/custo não autorizado, exponha a IA por um backend autenticado (ou Cloudflare Access para clientes compatíveis) e não coloque credenciais de servidor em JavaScript público.

## Configuração necessária no Cloudflare

1. Em Workers & Pages, abra o Worker e configure `CORS_ORIGINS` como variável de texto com origens exatas, separadas por vírgula, por exemplo `https://horaquytsume.github.io`. Inclua só origens realmente usadas (esquema e host, sem caminho); não use `*`. Requisições de navegador sem origem permitida recebem 403. CORS não é autenticação.
2. Crie um namespace de Rate Limiting e adicione o binding `API_RATE_LIMITER` ao Worker, com limite simples de 5 requisições/60 segundos. Via Wrangler, preencha no `wrangler.toml` o `namespace_id` numérico real e descomente:

   ```toml
   [[ratelimits]]
   name = "API_RATE_LIMITER"
   namespace_id = "ID_NUMERICO_REAL"
   simple = { limit = 5, period = 60 }
   ```

   O binding deve existir no ambiente publicado; se faltar ou falhar, as rotas de IA permanecem fechadas.
3. Configure `GEMINI_API_KEY` e, opcionalmente, `GROQ_API_KEY` como **Secrets** no Cloudflare. Nunca os coloque em `vars`, HTML ou JavaScript do frontend.
4. Faça deploy somente depois de verificar `GET /health`: `ai_rate_limiter_configured` e `cors_origins_configured` devem aparecer como `true`. Um status `ok` sozinho não significa que as rotas de IA estão habilitadas.

## Implantação e verificação

Use Wrangler na pasta deste projeto (`npx wrangler deploy`) ou publique pelo painel após inserir as mesmas configurações. A verificação automatizada local pode ser executada com `node --test worker.test.mjs`. Não faça deploy antes de configurar proteção e origens.

A rota `/discord` exige assinatura Ed25519 válida com timestamp dentro de cinco minutos. `/discord/register` exige `DISCORD_REGISTER_SECRET` e token de bot configurados como Secrets.
