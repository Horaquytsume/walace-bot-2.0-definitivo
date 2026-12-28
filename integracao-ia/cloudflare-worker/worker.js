const PROTO = "https:" + "//";
const GEMINI_HOST = PROTO + "generativelanguage.googleapis.com/v1beta/models/";
const GROQ_URL = PROTO + "api.groq.com/openai/v1/chat/completions";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Max-Age": "86400",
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
    new Set(["gemini-3.5-flash-lite", "gemini-3.8-flash", primary, "gemini-2.5-flash"])
  );

  const contents = [];
  if (Array.isArray(history)) {
    for (const item of history.slice(-8)) {
      const role = item.role === "assistant" || item.role === "model" ? "model" : "user";
      const text = String(item.content || item.text || item.mensagem || "").trim();
      if (text) contents.push({ role, parts: [{ text }] });
    }
  }
  contents.push({ role: "user", parts: [{ text: userPrompt }] });

  let lastErr = "Erro desconhecido no Gemini";
  for (const model of models) {
    const url = GEMINI_HOST + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(env.GEMINI_API_KEY);
    try {
      const res = await fetchWithTimeout(
        url,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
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
      const role = item.role === "assistant" || item.role === "model" ? "assistant" : "user";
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

const CHAT_SYSTEM_PROMPT = "Voce e o Walace Bot 2.0, um tutor de ingles amigavel e direto para brasileiros. Responda SEMPRE em JSON valido com as chaves: fala_pt (explicacao curta em portugues), frase_en (frase em ingles para praticar), pose (happy, thinking, celebrate ou wave), nivel_detectado (iniciante, intermediario ou avancado).";

const TUTOR_SYSTEM_PROMPT = "Voce e o Tutor Fonetico IA do Walace Bot 2.0 para brasileiros. Responda SEMPRE em JSON valido com as chaves: reply_en, reply_pt, correction, phonetic_tip, portungles_alert, formal_vs_native (objeto com formal e native), detected_cefr (A1, A2, B1 ou B2), recommended_rate (numero entre 0.75 e 1.0), new_flashcard (objeto com front, back, tip).";

async function handleChat(request, env) {
  const body = await request.json().catch(() => ({}));
  const mensagem = String(body.mensagem || body.message || body.prompt || "").trim();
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
    pose: (parsed && parsed.pose) || "happy",
    nivel_detectado: (parsed && parsed.nivel_detectado) || nivel || "iniciante",
    licao_indice: null,
    licao_titulo: "",
    provider: ai.provider,
    model: ai.model,
    fallback_used: Boolean(ai.fallback_used),
  });
}

async function handleTutorChat(request, env) {
  const body = await request.json().catch(() => ({}));
  const message = String(body.message || body.mensagem || "").trim();
  if (!message) return jsonResponse({ error: "Mensagem vazia." }, 400);
  const level = String(body.level || body.nivel || "A1").trim();
  const ai = await callAIWithFallback(env, TUTOR_SYSTEM_PROMPT, "Nivel: " + level + "\nAluno: " + message, []);
  const parsed = extractJson(ai.text) || {};
  return jsonResponse({
    reply_en: parsed.reply_en || ai.text,
    reply_pt: parsed.reply_pt || "",
    correction: parsed.correction || "",
    phonetic_tip: parsed.phonetic_tip || "",
    portungles_alert: parsed.portungles_alert || "",
    formal_vs_native: parsed.formal_vs_native || { formal: "", native: "" },
    detected_cefr: parsed.detected_cefr || level || "A1",
    recommended_rate: Number(parsed.recommended_rate) || 0.9,
    new_flashcard: parsed.new_flashcard || null,
    provider: ai.provider,
    model: ai.model,
    fallback_used: Boolean(ai.fallback_used),
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS_HEADERS });
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    try {
      if (path === "/" || path === "/health") {
        if (request.method === "HEAD") return new Response(null, { status: 200, headers: CORS_HEADERS });
        return jsonResponse({
          status: "ok",
          runtime: "cloudflare-worker",
          provider_configured: Boolean(env.GEMINI_API_KEY || env.GROQ_API_KEY),
          gemini_configured: Boolean(env.GEMINI_API_KEY),
          groq_configured: Boolean(env.GROQ_API_KEY),
          gemini_model: env.GEMINI_MODEL || "gemini-3.8-flash",
          groq_model: env.GROQ_MODEL || "llama-3.3-70b-versatile",
        });
      }
      if ((path === "/api/chat" || path === "/chat" || path === "/api/fala") && request.method === "POST") {
        return await handleChat(request, env);
      }
      if (path === "/api/tutor/chat" && request.method === "POST") {
        return await handleTutorChat(request, env);
      }
      if (path.startsWith("/api/tutor/mission/") && request.method === "GET") {
        const studentId = decodeURIComponent(path.split("/").pop() || "default");
        return jsonResponse({
          student_id: studentId,
          missions: [
            { id: "m1", title: "Apresentacao em 30s", prompt: "Tell me your name, where you live, and one hobby.", level: "A1" },
            { id: "m2", title: "Pedido no restaurante", prompt: "Order a meal and a drink politely in English.", level: "A2" },
            { id: "m3", title: "Rotina e planos", prompt: "Describe your day and one plan for tomorrow.", level: "B1" }
          ]
        });
      }
      if (path.startsWith("/api/tutor/flashcards/") && request.method === "GET") {
        const studentId = decodeURIComponent(path.split("/").pop() || "default");
        return jsonResponse({
          student_id: studentId,
          flashcards: [
            { front: "Actually", back: "Na verdade (falso cognato)", tip: "Para 'atualmente', use 'currently'." },
            { front: "I'm looking forward to it", back: "Estou ansioso por isso", tip: "Muito natural no dia a dia." },
            { front: "Could you repeat that, please?", back: "Voce poderia repetir, por favor?", tip: "Ligue 'Could you' como 'cudju'." }
          ]
        });
      }
      if (path.startsWith("/api/tutor/memory/") && request.method === "DELETE") {
        return jsonResponse({ status: "cleared" });
      }
      if (path === "/api/tts" && request.method === "POST") {
        return jsonResponse({ error: "Usando voz nativa do navegador." }, 503);
      }
      return jsonResponse({ error: "Rota nao encontrada", path }, 404);
    } catch (err) {
      return jsonResponse({ error: "Falha temporaria ao consultar a IA.", detail: String((err && err.message) || err).slice(0, 240) }, 502);
    }
  },
};
