import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { generateKeyPairSync, sign as signBytes } from "node:crypto";

const source = await readFile(new URL("./worker.js", import.meta.url), "utf8");
const worker = (await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`)).default;
const ORIGIN = "https://horaquytsume.github.io";
const allowOrigin = { CORS_ORIGINS: ORIGIN };

function request(path, { method = "POST", body = "{}", origin = ORIGIN, ip = "203.0.113.10", headers = {} } = {}) {
  const h = new Headers(headers);
  if (origin) h.set("Origin", origin);
  if (ip) h.set("CF-Connecting-IP", ip);
  if (method === "POST" && !h.has("Content-Type")) h.set("Content-Type", "application/json");
  return new Request(`https://worker.example${path}`, { method, headers: h, body: method === "GET" || method === "HEAD" || method === "OPTIONS" ? undefined : body });
}

const limiterOk = { API_RATE_LIMITER: { async limit() { return { success: true }; } } };

test("health reports disabled protections and allowlisted CORS is exact", async () => {
  const res = await worker.fetch(request("/health", { method: "GET" }), allowOrigin);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.ai_rate_limiter_configured, false);
  assert.equal(data.cors_origins_configured, true);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), ORIGIN);
  const denied = await worker.fetch(request("/health", { method: "GET", origin: "https://evil.example" }), allowOrigin);
  assert.equal(denied.status, 403);
  assert.equal(denied.headers.get("Access-Control-Allow-Origin"), null);
});

test("public AI fails closed without a limiter and does not call a provider", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => { calls++; throw new Error("must not call provider"); };
  try {
    const res = await worker.fetch(request("/api/chat", { body: JSON.stringify({ message: "hello" }) }), { ...allowOrigin, GEMINI_API_KEY: "test-only" });
    assert.equal(res.status, 503);
    assert.match((await res.json()).error, /API_RATE_LIMITER/);
    assert.equal(calls, 0);
  } finally { globalThis.fetch = originalFetch; }
});

test("missing client IP and limiter errors fail closed; denied quota returns 429", async () => {
  const noIp = await worker.fetch(request("/api/tutor/chat", { ip: null }), { ...allowOrigin, ...limiterOk });
  assert.equal(noIp.status, 503);
  const broken = await worker.fetch(request("/api/chat"), { ...allowOrigin, API_RATE_LIMITER: { async limit() { throw new Error("offline"); } } });
  assert.equal(broken.status, 503);
  const denied = await worker.fetch(request("/api/chat"), { ...allowOrigin, API_RATE_LIMITER: { async limit() { return { success: false }; } } });
  assert.equal(denied.status, 429);
});

test("rate-limited AI route remains usable with a configured binding", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify({ fala_pt: "Oi", frase_en: "Hello" }) }] } }] });
  };
  try {
    const res = await worker.fetch(request("/api/chat", { body: JSON.stringify({ message: "hello" }) }), {
      ...allowOrigin, ...limiterOk, GEMINI_API_KEY: "test-only", GEMINI_MODEL: "test-model",
    });
    assert.equal(res.status, 200);
    assert.equal((await res.json()).fala_pt, "Oi");
    assert.equal(calls, 1);
  } finally { globalThis.fetch = originalFetch; }
});

test("AI request bodies are bounded and JSON/content type are validated", async () => {
  const oversized = await worker.fetch(request("/api/chat", { body: JSON.stringify({ message: "x".repeat(17000) }) }), { ...allowOrigin, ...limiterOk });
  assert.equal(oversized.status, 413);
  const malformed = await worker.fetch(request("/api/chat", { body: "{" }), { ...allowOrigin, ...limiterOk });
  assert.equal(malformed.status, 400);
  const wrongType = await worker.fetch(request("/api/chat", { headers: { "Content-Type": "text/plain" } }), { ...allowOrigin, ...limiterOk });
  assert.equal(wrongType.status, 415);
});

test("stream byte limit rejects an oversized body despite a forged small Content-Length", async () => {
  const bytes = new TextEncoder().encode(JSON.stringify({ message: "x".repeat(17000) }));
  const headers = new Headers({
    "Content-Type": "application/json",
    "Content-Length": "1",
    Origin: ORIGIN,
    "CF-Connecting-IP": "203.0.113.10",
  });
  const streamed = new Request("https://worker.example/api/chat", {
    method: "POST",
    headers,
    duplex: "half",
    body: new ReadableStream({
      start(controller) {
        controller.enqueue(bytes);
        controller.close();
      },
    }),
  });
  const response = await worker.fetch(streamed, { ...allowOrigin, ...limiterOk });
  assert.equal(response.status, 413);
});

test("Discord signed AI followups suppress all mention parsing", async () => {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const publicKeyHex = publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("hex");
  const body = JSON.stringify({
    type: 2,
    application_id: "app-id",
    token: "interaction-token",
    data: { name: "tutor", options: [{ name: "frase", value: "hello" }] },
  });
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = signBytes(null, Buffer.from(timestamp + body), privateKey).toString("hex");
  const req = new Request("https://worker.example/discord", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Signature-Timestamp": timestamp,
      "X-Signature-Ed25519": signature,
      Origin: ORIGIN,
    },
    body,
  });

  const originalFetch = globalThis.fetch;
  let followupBody;
  globalThis.fetch = async (url, options) => {
    if (String(url).includes("generativelanguage.googleapis.com")) {
      return Response.json({ candidates: [{ content: { parts: [{ text: JSON.stringify({ reply_en: "@everyone hello" }) }] } }] });
    }
    followupBody = JSON.parse(options.body);
    return new Response("ok");
  };
  let backgroundTask;
  try {
    const response = await worker.fetch(req, { ...allowOrigin, DISCORD_PUBLIC_KEY: publicKeyHex, GEMINI_API_KEY: "test-only" }, { waitUntil(task) { backgroundTask = task; } });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).type, 5);
    await backgroundTask;
    assert.match(followupBody.content, /@everyone/);
    assert.deepEqual(followupBody.allowed_mentions, { parse: [] });
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Discord rejects missing/stale signatures before interaction processing", async () => {
  const missing = await worker.fetch(request("/discord", { body: "{}", headers: { "Content-Type": "application/json" } }), { ...allowOrigin, DISCORD_PUBLIC_KEY: "00".repeat(32) });
  assert.equal(missing.status, 401);
  const stale = await worker.fetch(request("/discord", { body: "{}", headers: { "X-Signature-Ed25519": "00".repeat(64), "X-Signature-Timestamp": "1" } }), { ...allowOrigin, DISCORD_PUBLIC_KEY: "00".repeat(32) });
  assert.equal(stale.status, 401);
});
