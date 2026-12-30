const PROTO = "https:" + "//";
const GEMINI_HOST = PROTO + "generativelanguage.googleapis.com/v1beta/models/";
const GROQ_URL = PROTO + "api.groq.com/openai/v1/chat/completions";
const DISCORD_API = PROTO + "discord.com/api/v10";

const CORS_HEADERS = {
  "Access-Control-Allow-Methods": "GET, POST, DELETE, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin",
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...CORS_HEADERS,
    },
  });
}

function allowedOrigins(env) {
  return new Set(String(env.CORS_ORIGINS || "").split(",").map((value) => value.trim()).filter(Boolean));
}

function originAllowed(origin, env) {
  if (!origin) return true;
  const allowed = allowedOrigins(env);
  if (!allowed.size || allowed.has("*")) return false;
  try {
    const parsed = new URL(origin);
    return parsed.origin === origin && allowed.has(origin) && (parsed.protocol === "https:" || parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");
  } catch (_) {
    return false;
  }
}

function withCors(response, request, env) {
  const headers = new Headers(response.headers);
  headers.set("Vary", "Origin");
  const origin = request.headers.get("Origin");
  if (origin && originAllowed(origin, env)) headers.set("Access-Control-Allow-Origin", origin);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

async function readRequestText(request, maxBytes = 16384) {
  const length = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(length) && length > maxBytes) return { error: { status: 413, message: "Corpo da requisicao excede o limite." } };
  if (!request.body) return { text: "" };
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return { error: { status: 413, message: "Corpo da requisicao excede o limite." } };
      }
      chunks.push(part.value);
    }
    const all = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { all.set(chunk, offset); offset += chunk.byteLength; }
    return { text: new TextDecoder("utf-8", { fatal: true }).decode(all) };
  } catch (_) {
    return { error: { status: 400, message: "Corpo da requisicao invalido." } };
  }
}

async function readJsonRequest(request) {
  const type = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  if (type !== "application/json") return { error: { status: 415, message: "Envie Content-Type: application/json." } };
  const body = await readRequestText(request);
  if (body.error) return body;
  try {
    const value = JSON.parse(body.text || "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) return { error: { status: 400, message: "O corpo JSON deve ser um objeto." } };
    return { value };
  } catch (_) { return { error: { status: 400, message: "JSON invalido." } }; }
}

async function enforceAiProtection(request, env) {
  if (!env.API_RATE_LIMITER || typeof env.API_RATE_LIMITER.limit !== "function") {
    return jsonResponse({ error: "IA desativada: configure o binding API_RATE_LIMITER no Cloudflare." }, 503);
  }
  const ip = request.headers.get("CF-Connecting-IP");
  if (!ip) return jsonResponse({ error: "IA desativada: nao foi possivel identificar a origem da requisicao." }, 503);
  try {
    const result = await env.API_RATE_LIMITER.limit({ key: "public-ai:" + ip });
    if (!result || result.success !== true) return jsonResponse({ error: "Limite de requisicoes atingido. Aguarde antes de tentar novamente." }, 429);
  } catch (_) {
    return jsonResponse({ error: "IA indisponivel: o controle de requisicoes falhou." }, 503);
  }
  return null;
}

function extractJson(text) {
  if (!text || typeof text !== "string") return null;
  const trimmed = text.trim();
  const fence = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fence ? fence[1].trim() : trimmed;
  try {
    return JSON.parse(candidate);
  } catch (_) {
    const start = candidate.indexOf("{");
    const end = candidate.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(candidate.slice(start, end + 1));
      } catch (__) {
        return null;
      }
    }
    return null;
  }
}

async function fetchWithTimeout(url, options, timeoutMs = 18000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function callGemini(env, systemPrompt, userPrompt, history = []) {
  if (!env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY nao configurada");
  const primary = (env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
  const models = Array.from(
    new Set([primary, "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-2.5-flash"])
  );

  const contents = [];
  if (Array.isArray(history)) {
    for (const item of history.slice(-8)) {
      const role = item.role === "assistant" || item.role === "model" || item.role === "bot" ? "model" : "user";
      const text = String(item.content || item.text || item.mensagem || "").trim();
      if (text) contents.push({ role, parts: [{ text }] });
    }
  }
  contents.push({ role: "user", parts: [{ text: userPrompt }] });

  let lastErr = "Erro desconhecido no Gemini";
  for (const model of models) {
    const url = GEMINI_HOST + encodeURIComponent(model) + ":generateContent";
    try {
      const res = await fetchWithTimeout(
        url,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents,
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 900,
              responseMimeType: "application/json",
            },
          }),
        },
        18000
      );
      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        lastErr = "Gemini " + model + " HTTP " + res.status + ": " + errBody.slice(0, 160);
        continue;
      }
      const data = await res.json();
      const text = (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts || [])
        .map((p) => p.text || "")
        .join("")
        .trim();
      if (text) return { text, provider: "gemini", model };
      lastErr = "Gemini " + model + " retornou resposta vazia";
    } catch (e) {
      lastErr = "Gemini " + model + " falhou: " + (e.message || e);
    }
  }
  throw new Error(lastErr);
}

async function callGroq(env, systemPrompt, userPrompt, history = []) {
  if (!env.GROQ_API_KEY) throw new Error("GROQ_API_KEY nao configurada");
  const primary = (env.GROQ_MODEL || "llama-3.3-70b-versatile").trim();
  const models = Array.from(
    new Set([primary, "llama-3.3-70b-versatile", "llama-3.1-8b-instant"])
  );

  const messages = [{ role: "system", content: systemPrompt }];
  if (Array.isArray(history)) {
    for (const item of history.slice(-8)) {
      const role = item.role === "assistant" || item.role === "model" || item.role === "bot" ? "assistant" : "user";
      const content = String(item.content || item.text || item.mensagem || "").trim();
      if (content) messages.push({ role, content });
    }
  }
  messages.push({ role: "user", content: userPrompt });

  let lastErr = "Erro desconhecido na Groq";
  for (const model of models) {
    try {
      const res = await fetchWithTimeout(
        GROQ_URL,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + env.GROQ_API_KEY,
          },
          body: JSON.stringify({
            model,
            messages,
            temperature: 0.6,
            max_tokens: 900,
            response_format: { type: "json_object" },
          }),
        },
        15000
      );
      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        lastErr = "Groq " + model + " HTTP " + res.status + ": " + errBody.slice(0, 160);
        continue;
      }
      const data = await res.json();
      const text = (data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content || "").trim();
      if (text) return { text, provider: "groq", model };
      lastErr = "Groq " + model + " retornou resposta vazia";
    } catch (e) {
      lastErr = "Groq " + model + " falhou: " + (e.message || e);
    }
  }
  throw new Error(lastErr);
}

async function callAIWithFallback(env, systemPrompt, userPrompt, history = []) {
  const errors = [];
  if (env.GEMINI_API_KEY) {
    try {
      return await callGemini(env, systemPrompt, userPrompt, history);
    } catch (e) {
      errors.push(e.message || String(e));
    }
  }
  if (env.GROQ_API_KEY) {
    try {
      const res = await callGroq(env, systemPrompt, userPrompt, history);
      return { ...res, fallback_used: Boolean(env.GEMINI_API_KEY) };
    } catch (e) {
      errors.push(e.message || String(e));
    }
  }
  throw new Error(errors.length ? errors.join(" | ") : "Defina GEMINI_API_KEY e/ou GROQ_API_KEY.");
}

const CHAT_SYSTEM_PROMPT = "Voce e o Walace Bot 2.0, um tutor de ingles amigavel e direto para brasileiros. Responda SEMPRE em JSON valido com as chaves: fala_pt (explicacao curta em portugues), frase_en (frase em ingles para praticar), pose (idle, happy, think, oops ou wave), nivel_detectado (iniciante, intermediario ou avancado).";

const TUTOR_SYSTEM_PROMPT = "Voce e o Tutor Fonetico IA do Walace Bot 2.0 para brasileiros. Responda SEMPRE em JSON valido com as chaves: reply_en, reply_pt, correction, phonetic_tip, portungles_alert, formal_vs_native (objeto com formal e native), detected_cefr (A1, A2, B1 ou B2), recommended_rate (numero entre 0.75 e 1.0), new_flashcard (objeto com front, back, tip).";

async function handleChat(request, env) {
  const parsedBody = await readJsonRequest(request);
  if (parsedBody.error) return jsonResponse({ error: parsedBody.error.message }, parsedBody.error.status);
  const body = parsedBody.value;
  const mensagem = String(body.mensagem || body.message || body.prompt || (body.acao || body.palavra ? "Acao: " + (body.acao || "falar") + " | Palavra: " + (body.palavra || "") + " | Contexto: " + (body.contexto || "") : "")).trim().slice(0, 800);
  if (!mensagem) return jsonResponse({ error: "Mensagem vazia." }, 400);
  const nivel = String(body.nivel_usuario || body.level || "").trim();
  const contexto = String(body.contexto_licao || "").trim();
  const historico = Array.isArray(body.historico) ? body.historico : Array.isArray(body.history) ? body.history : [];
  const userPrompt = [nivel ? "Nivel: " + nivel : "", contexto ? "Licao: " + contexto : "", "Aluno: " + mensagem].filter(Boolean).join("\n");

  const ai = await callAIWithFallback(env, CHAT_SYSTEM_PROMPT, userPrompt, historico);
  const parsed = extractJson(ai.text);
  const fala_pt = (parsed && (parsed.fala_pt || parsed.resposta || parsed.reply_pt)) || ai.text;
  return jsonResponse({
    fala_pt,
    resposta: fala_pt,
    frase_en: (parsed && (parsed.frase_en || parsed.reply_en)) || "",
    pose: (function (p) { const ok = ["idle", "happy", "think", "oops", "wave"]; const map = { thinking: "think", celebrate: "happy" }; const v = String(p || "happy").toLowerCase().trim(); return ok.indexOf(v) !== -1 ? v : (map[v] || "happy"); })(parsed && parsed.pose), audio_key: "", tem_audio_offline: false,
    nivel_detectado: (parsed && parsed.nivel_detectado) || nivel || "iniciante",
    licao_indice: null,
    licao_titulo: "",
    provider: ai.provider,
    model: ai.model,
    fallback_used: Boolean(ai.fallback_used),
  });
}

async function handleTutorChat(request, env) {
  const parsedBody = await readJsonRequest(request);
  if (parsedBody.error) return jsonResponse({ error: parsedBody.error.message }, parsedBody.error.status);
  const body = parsedBody.value;
  const message = String(body.message || body.mensagem || "").trim();
  if (!message) return jsonResponse({ error: "Mensagem vazia." }, 400);
  const level = String(body.level || body.nivel || "A1").trim();
  const history = Array.isArray(body.history) ? body.history : Array.isArray(body.historico) ? body.historico : [];
  const ai = await callAIWithFallback(env, TUTOR_SYSTEM_PROMPT, "Nivel: " + level + "\nAluno: " + message, history);
  const parsed = extractJson(ai.text) || {};
  return jsonResponse({
    reply_en: parsed.reply_en || ai.text,
    reply_pt: parsed.reply_pt || "",
    corrected_sentence: parsed.corrected_sentence || parsed.correction || "", correction: parsed.correction || "", pronunciation_score: Math.max(0, Math.min(100, Number(parsed.pronunciation_score) || 85)),
    phonetic_feedback_pt: parsed.phonetic_feedback_pt || parsed.phonetic_tip || "", phonetic_tip: parsed.phonetic_tip || "", errors: Array.isArray(parsed.errors) ? parsed.errors : [], student_level: parsed.student_level || parsed.detected_cefr || level || "A1", recurring_errors: [], history_count: history.length + 1,
    formal_version_en: parsed.formal_version_en || (parsed.formal_vs_native && parsed.formal_vs_native.formal) || "", native_version_en: parsed.native_version_en || (parsed.formal_vs_native && parsed.formal_vs_native.native) || "", portuglish_alert: parsed.portuglish_alert || parsed.portungles_alert || "", portungles_alert: parsed.portungles_alert || "",
    formal_vs_native: parsed.formal_vs_native || { formal: "", native: "" },
    cefr_level: parsed.cefr_level || parsed.detected_cefr || level || "A1", detected_cefr: parsed.detected_cefr || level || "A1", detected_topic: parsed.detected_topic || "",
    recommended_rate: Math.max(0.75, Math.min(1.0, Number(parsed.recommended_rate) || 0.9)),
    suggested_flashcard: parsed.suggested_flashcard || (parsed.new_flashcard ? { en: parsed.new_flashcard.en || parsed.new_flashcard.front || "", pt: parsed.new_flashcard.pt || parsed.new_flashcard.back || "", ipa: parsed.new_flashcard.ipa || "", tip_pt: parsed.new_flashcard.tip_pt || parsed.new_flashcard.tip || "" } : null), new_flashcard: parsed.new_flashcard || null,
    provider: ai.provider,
    model: ai.model,
    fallback_used: Boolean(ai.fallback_used),
  });
}

const DISCORD_COMMANDS = [
  { name: "falar", description: "Converse com o Walace Bot 2.0 em ingles e portugues", options: [{ name: "texto", description: "Sua mensagem ou duvida", type: 3, required: true }] },
  { name: "tutor", description: "Receba correcao, dica de pronuncia e alerta de portungles", options: [{ name: "frase", description: "Frase em ingles para avaliar", type: 3, required: true }, { name: "nivel", description: "Seu nivel (A1, A2, B1 ou B2)", type: 3, required: false }] },
  { name: "palavra", description: "Traducao, pronuncia e exemplo de uma palavra em ingles", options: [{ name: "termo", description: "Palavra em ingles (ou deixe vazio para sortear)", type: 3, required: false }, { name: "nivel", description: "Nivel CEFR (A1, A2, B1, B2, C1, C2)", type: 3, required: false }] },
  { name: "missao", description: "Receba uma missao pratica de ingles para fazer hoje" },
  { name: "stop", description: "Sorteia letra e categorias para uma rodada de Stop! em ingles" },
];

function hexToUint8Array(hex) {
  const clean = String(hex || "").trim();
  if (!clean || clean.length % 2 !== 0) return new Uint8Array(0);
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) out[i / 2] = parseInt(clean.slice(i, i + 2), 16);
  return out;
}

async function verifyDiscordSignature(request, rawBody, publicKeyHex) {
  try {
    const signature = request.headers.get("X-Signature-Ed25519");
    const timestamp = request.headers.get("X-Signature-Timestamp");
    if (!signature || !timestamp || !publicKeyHex) return false;
    const timestampSeconds = Number(timestamp);
    if (!Number.isFinite(timestampSeconds) || Math.abs(Date.now() / 1000 - timestampSeconds) > 300) return false;
    const keyBytes = hexToUint8Array(publicKeyHex);
    const sigBytes = hexToUint8Array(signature);
    if (keyBytes.length !== 32 || sigBytes.length !== 64) return false;
    const cryptoKey = await crypto.subtle.importKey("raw", keyBytes, { name: "Ed25519" }, false, ["verify"]);
    return await crypto.subtle.verify("Ed25519", cryptoKey, sigBytes, new TextEncoder().encode(timestamp + rawBody));
  } catch (_) {
    return false;
  }
}

function getDiscordOption(interaction, name) {
  const opts = interaction && interaction.data && interaction.data.options;
  if (!Array.isArray(opts)) return "";
  const found = opts.find((o) => o && o.name === name);
  return found && found.value != null ? String(found.value).trim() : "";
}

async function patchDiscordFollowup(appId, token, content) {
  const url = DISCORD_API + "/webhooks/" + encodeURIComponent(appId) + "/" + encodeURIComponent(token) + "/messages/@original";
  await fetch(url, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content: String(content || "Sem resposta.").slice(0, 1950),
      allowed_mentions: { parse: [] },
    }),
  });
}

async function handleDiscordInteraction(request, env, ctx) {
  const body = await readRequestText(request, 32768);
  if (body.error) return jsonResponse({ error: body.error.message }, body.error.status);
  const rawBody = body.text;
  const isValid = await verifyDiscordSignature(request, rawBody, env.DISCORD_PUBLIC_KEY);
  if (!isValid) return new Response("Assinatura Discord invalida", { status: 401 });
  const interaction = JSON.parse(rawBody || "{}");
  if (interaction.type === 1) return jsonResponse({ type: 1 });
  if (interaction.type !== 2) return jsonResponse({ type: 4, data: { content: "Tipo de interacao nao suportado." } });

  const cmd = String((interaction.data && interaction.data.name) || "").toLowerCase();
  if (cmd === "stop") {
    const letters = "ABCDEFGHIJKLMNOPRSTW";
    const letter = letters[Math.floor(Math.random() * letters.length)];
    const content = "✋ **STOP! Batalha de Inglês — Letra: `" + letter + "`**\nRespondam no chat com palavras **em inglês** começando com **" + letter + "**:\n1. 🐾 Animal\n2. 🍎 Food / Drink\n3. 🏠 Object\n4. 🌍 Place / City\n5. ⚡ Verb (Action)\n\n💡 Palavra única = **10 pts** · Repetida = **5 pts**";
    return jsonResponse({ type: 4, data: { content } });
  }
  if (cmd === "missao") {
    const missions = [
      "🎯 **Missão A1:** Escreva 3 frases em inglês dizendo seu nome, cidade e um hobby usando `/tutor`.",
      "🎯 **Missão A2:** Faça um pedido educado de comida e bebida em um restaurante em inglês usando `/tutor`.",
      "🎯 **Missão B1:** Conte em 3 linhas o que você fez hoje e um plano para amanhã usando `/tutor`.",
      "🎯 **Missão Vocabulário:** Use `/palavra` para aprender 3 palavras novas e crie uma frase com cada uma!",
    ];
    return jsonResponse({ type: 4, data: { content: missions[Math.floor(Math.random() * missions.length)] } });
  }

  const appId = interaction.application_id;
  const token = interaction.token;
  const task = (async () => {
    try {
      if (cmd === "tutor") {
        const frase = getDiscordOption(interaction, "frase");
        const nivel = getDiscordOption(interaction, "nivel") || "A1";
        const ai = await callAIWithFallback(env, TUTOR_SYSTEM_PROMPT, "Nivel: " + nivel + "\nAluno: " + frase, []);
        const p = extractJson(ai.text) || {};
        const lines = [
          "🤖 **Walace Tutor (" + (p.detected_cefr || nivel) + ")**",
          "🇺🇸 **Resposta:** " + (p.reply_en || ai.text),
          p.reply_pt ? "🇧🇷 **PT:** " + p.reply_pt : "",
          p.correction ? "✏️ **Correção:** " + p.correction : "",
          p.phonetic_tip ? "🗣️ **Pronúncia:** " + p.phonetic_tip : "",
          p.portungles_alert ? "⚠️ **Portunglês:** " + p.portungles_alert : "",
          p.formal_vs_native && p.formal_vs_native.native ? "💬 **Como nativo:** " + p.formal_vs_native.native : "",
        ].filter(Boolean);
        await patchDiscordFollowup(appId, token, lines.join("\n"));
        return;
      }
      if (cmd === "palavra") {
        const termo = getDiscordOption(interaction, "termo");
        const nivel = getDiscordOption(interaction, "nivel") || "A2";
        const prompt = termo
          ? 'Explique a palavra em ingles "' + termo + '" com traducao em portugues, dica de pronuncia e 1 frase de exemplo.'
          : 'Escolha uma palavra util em ingles de nivel ' + nivel + ', traduza para portugues, de dica de pronuncia e 1 frase de exemplo.';
        const ai = await callAIWithFallback(env, CHAT_SYSTEM_PROMPT, prompt, []);
        const p = extractJson(ai.text) || {};
        await patchDiscordFollowup(appId, token, "📚 **Vocabulário Walace Bot**\n" + (p.fala_pt || ai.text) + (p.frase_en ? "\n\n🇺🇸 **Exemplo:** *" + p.frase_en + "*" : ""));
        return;
      }
      const texto = getDiscordOption(interaction, "texto") || "Hello!";
      const ai = await callAIWithFallback(env, CHAT_SYSTEM_PROMPT, "Aluno no Discord: " + texto, []);
      const p = extractJson(ai.text) || {};
      await patchDiscordFollowup(appId, token, "🤖 **Walace Bot 2.0**\n" + (p.fala_pt || ai.text) + (p.frase_en ? "\n\n🇺🇸 **Pratique:** *" + p.frase_en + "*" : ""));
    } catch (e) {
      await patchDiscordFollowup(appId, token, "⚠️ Não consegui consultar a IA agora: " + String((e && e.message) || e).slice(0, 180));
    }
  })();

  if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(task);
  return jsonResponse({ type: 5 });
}

async function handleDiscordRegister(request, env) {
  if (!env.DISCORD_APP_ID || !env.DISCORD_BOT_TOKEN || !env.DISCORD_REGISTER_SECRET) {
    return jsonResponse({ error: "Configure DISCORD_APP_ID, DISCORD_BOT_TOKEN e DISCORD_REGISTER_SECRET nos Segredos do Worker." }, 503);
  }
  if ((request.headers.get("Authorization") || "") !== "Bearer " + env.DISCORD_REGISTER_SECRET) {
    return jsonResponse({ error: "Autorizacao invalida." }, 401);
  }
  const url = DISCORD_API + "/applications/" + encodeURIComponent(env.DISCORD_APP_ID) + "/commands";
  const res = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: "Bot " + env.DISCORD_BOT_TOKEN },
    body: JSON.stringify(DISCORD_COMMANDS),
  });
  const text = await res.text();
  return jsonResponse({ registered: res.ok, count: DISCORD_COMMANDS.length, discord_response: text.slice(0, 500) }, res.status);
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin");
    if (origin && !originAllowed(origin, env)) {
      return jsonResponse({ error: "Origem nao autorizada para CORS." }, 403);
    }

    let response;
    try {
      const url = new URL(request.url);
      const path = url.pathname.replace(/\/+$/, "") || "/";
      if (request.method === "OPTIONS") {
        response = new Response(null, { status: 204, headers: CORS_HEADERS });
      } else if ((path === "/" || path === "/health") && (request.method === "GET" || request.method === "HEAD")) {
        response = request.method === "HEAD"
          ? new Response(null, { status: 200 })
          : jsonResponse({
              status: "ok",
              runtime: "cloudflare-worker",
              provider_configured: Boolean(env.GEMINI_API_KEY || env.GROQ_API_KEY),
              gemini_configured: Boolean(env.GEMINI_API_KEY),
              groq_configured: Boolean(env.GROQ_API_KEY),
              gemini_model: env.GEMINI_MODEL || "gemini-3.5-flash-lite",
              groq_model: env.GROQ_MODEL || "llama-3.3-70b-versatile",
              discord_configured: Boolean(env.DISCORD_PUBLIC_KEY),
              ai_rate_limiter_configured: Boolean(env.API_RATE_LIMITER && typeof env.API_RATE_LIMITER.limit === "function"),
              cors_origins_configured: allowedOrigins(env).size > 0 && !allowedOrigins(env).has("*"),
            });
      } else if ((path === "/api/chat" || path === "/chat" || path === "/api/fala") && request.method === "POST") {
        const blocked = await enforceAiProtection(request, env);
        response = blocked || await handleChat(request, env);
      } else if (path === "/api/tutor/chat" && request.method === "POST") {
        const blocked = await enforceAiProtection(request, env);
        response = blocked || await handleTutorChat(request, env);
      } else if (path.startsWith("/api/tutor/mission/") && request.method === "GET") {
        const studentId = decodeURIComponent(path.split("/").pop() || "default");
        response = jsonResponse({
          student_id: studentId,
          missions: [
            { id: "m1", title: "Apresentacao em 30s", prompt: "Tell me your name, where you live, and one hobby.", level: "A1" },
            { id: "m2", title: "Pedido no restaurante", prompt: "Order a meal and a drink politely in English.", level: "A2" },
            { id: "m3", title: "Rotina e planos", prompt: "Describe your day and one plan for tomorrow.", level: "B1" }
          ]
        });
      } else if (path.startsWith("/api/tutor/flashcards/") && request.method === "GET") {
        const studentId = decodeURIComponent(path.split("/").pop() || "default");
        response = jsonResponse({
          student_id: studentId,
          flashcards: [
            { front: "Actually", back: "Na verdade (falso cognato)", tip: "Para 'atualmente', use 'currently'." },
            { front: "I'm looking forward to it", back: "Estou ansioso por isso", tip: "Muito natural no dia a dia." },
            { front: "Could you repeat that, please?", back: "Voce poderia repetir, por favor?", tip: "Ligue 'Could you' como 'cudju'." }
          ]
        });
      } else if (path.startsWith("/api/tutor/memory/") && request.method === "DELETE") {
        response = jsonResponse({ status: "cleared" });
      } else if (path === "/api/tts" && request.method === "POST") {
        response = jsonResponse({ error: "Usando voz nativa do navegador." }, 503);
      } else if (path === "/discord" && request.method === "POST") {
        response = await handleDiscordInteraction(request, env, ctx);
      } else if (path === "/discord/register" && request.method === "POST") {
        response = await handleDiscordRegister(request, env);
      } else {
        response = jsonResponse({ error: "Rota nao encontrada", path }, 404);
      }
    } catch (err) {
      console.error("Worker error:", err);
      response = jsonResponse({ error: "Falha temporaria ao consultar a IA." }, 502);
    }
    return withCors(response, request, env);
  },
};
