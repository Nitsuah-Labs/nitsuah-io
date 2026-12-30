// POST/GET /api/chat on Cloudflare Pages (functions/api/chat.ts). Public and
// unauthenticated, so every limit here protects the shared free Neuron pool.
import { systemPrompt } from "./context";

export const LIMITS = {
  messageChars: 500,
  replyChars: 2000,
  historyMessages: 6,
  bodyBytes: 20_000,
  outputTokens: 400,
  perIpPerHour: 10,
  // About 40 Neurons a reply with the default model, so ~4,000 of the
  // account's 10,000 a day; the rest stays free for other projects.
  perDay: 100,
};

const DEFAULT_MODEL = "@cf/meta/llama-3.1-8b-instruct-fp8-fast";

export interface ChatEnv {
  AI?: {
    run(
      model: string,
      input: unknown,
      options?: unknown,
    ): Promise<{ response?: string }>;
  };
  CHAT_KV?: {
    get(key: string): Promise<string | null>;
    put(
      key: string,
      value: string,
      options?: { expirationTtl: number },
    ): Promise<void>;
  };
  CHAT_MODEL?: string;
  AI_GATEWAY_ID?: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

export type ChatError =
  "unavailable" | "bad_request" | "rate_limited" | "resting" | "failed";

// The prompt asks for this too, but the small model still says it sometimes.
const PREAMBLE =
  /^(according to|based on) (the )?(provided |given )?(information|content|data)( provided)?,\s*/i;

function tidy(reply: string): string {
  const text = reply.trim().replace(PREAMBLE, "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

const fail = (error: ChatError, status: number) => json({ error }, status);

function parseMessages(body: unknown): Message[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0) return null;
  const recent: Message[] = [];
  for (const m of messages.slice(-LIMITS.historyMessages)) {
    const { role, content } = (m ?? {}) as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim()) return null;
    const max = role === "user" ? LIMITS.messageChars : LIMITS.replyChars;
    if (content.length > max) return null;
    recent.push({ role, content });
  }
  return recent[recent.length - 1].role === "user" ? recent : null;
}

async function hash(text: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return Array.from(new Uint8Array(digest).slice(0, 12), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

// KV is eventually consistent, so a burst can slightly overshoot a cap. Set
// AI_GATEWAY_ID to add an AI Gateway rate limit in front of the model.
async function takeQuota(
  kv: NonNullable<ChatEnv["CHAT_KV"]>,
  ip: string,
  now: Date,
): Promise<ChatError | null> {
  const stamp = now.toISOString();
  const dayKey = `chat:day:${stamp.slice(0, 10)}`;
  const ipKey = `chat:ip:${stamp.slice(0, 13)}:${await hash(ip)}`;
  const [day, mine] = await Promise.all([kv.get(dayKey), kv.get(ipKey)]);
  if (Number(mine) >= LIMITS.perIpPerHour) return "rate_limited";
  if (Number(day) >= LIMITS.perDay) return "resting";
  await kv.put(ipKey, String(Number(mine) + 1), { expirationTtl: 3600 });
  await kv.put(dayKey, String(Number(day) + 1), { expirationTtl: 172_800 });
  return null;
}

export async function handleChat(
  request: Request,
  env: ChatEnv,
  now = new Date(),
): Promise<Response> {
  const { AI, CHAT_KV } = env;
  // Without the rate-limit store the endpoint stays off rather than open.
  const available = Boolean(AI && CHAT_KV);
  if (request.method === "GET") return json({ available });
  if (request.method !== "POST") return fail("bad_request", 405);
  if (!AI || !CHAT_KV) return fail("unavailable", 503);

  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return fail("bad_request", 403);
  }

  let messages: Message[] | null = null;
  try {
    const raw = await request.text();
    if (raw.length <= LIMITS.bodyBytes) {
      messages = parseMessages(JSON.parse(raw));
    }
  } catch {
    messages = null;
  }
  if (!messages) return fail("bad_request", 400);

  try {
    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const limited = await takeQuota(CHAT_KV, ip, now);
    if (limited) return fail(limited, 429);

    const result = await AI.run(
      env.CHAT_MODEL || DEFAULT_MODEL,
      {
        messages: [{ role: "system", content: systemPrompt() }, ...messages],
        max_tokens: LIMITS.outputTokens,
      },
      env.AI_GATEWAY_ID ? { gateway: { id: env.AI_GATEWAY_ID } } : undefined,
    );
    const reply = tidy(result.response ?? "");
    return reply
      ? json({ reply: reply.slice(0, LIMITS.replyChars) })
      : fail("failed", 502);
  } catch (error) {
    // 3036: the account's daily free allocation is used up. 2003: AI Gateway
    // rate limit.
    const text = error instanceof Error ? error.message : String(error);
    if (/\b(3036|2003|429)\b|daily free allocation|rate limit/i.test(text)) {
      return fail("resting", 429);
    }
    console.error("chat failed:", text);
    return fail("failed", 502);
  }
}
