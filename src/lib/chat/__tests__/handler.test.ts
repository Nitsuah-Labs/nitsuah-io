/**
 * @jest-environment node
 */
import resume from "../../../data/resume.json";
import { buildContext, systemPrompt } from "../context";
import { handleChat, LIMITS, type ChatEnv } from "../handler";

function makeEnv(run = jest.fn().mockResolvedValue({ response: "Vigil is…" })) {
  const store = new Map<string, string>();
  const env: ChatEnv = {
    AI: { run },
    CHAT_KV: {
      get: async (key) => store.get(key) ?? null,
      put: async (key, value) => void store.set(key, value),
    },
  };
  return { env, run, store };
}

const now = new Date("2026-05-01T10:30:00Z");

function post(
  body: unknown = { messages: [{ role: "user", content: "What's vigil?" }] },
  headers: Record<string, string> = { "CF-Connecting-IP": "203.0.113.7" },
) {
  return new Request("https://nitsuah.io/api/chat", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const call = (env: ChatEnv, request = post()) => handleChat(request, env, now);

describe("chat context", () => {
  it("includes repo content and no contact details", () => {
    const context = buildContext();
    expect(context).toContain("Vigil");
    expect(context).toContain("Netflix");
    expect(context).not.toContain(resume.basics.email);
    expect(context).not.toMatch(/[\w.+-]+@[\w-]+\.[a-z]{2,}/i);
  });

  it("lists everything built with Next.js", () => {
    const { builtWith } = JSON.parse(buildContext());
    expect(builtWith["Next.js"]).toEqual(
      expect.arrayContaining([
        "Portfolio Site",
        "Nitsuah Arcade",
        "Storefront (client demo)",
      ]),
    );
  });

  it("tells the model how to turn down unrelated requests", () => {
    expect(systemPrompt()).toContain("Sorry, I only cover Austin's work.");
  });

  it("offers public profile links for getting in touch", () => {
    const context = buildContext();
    for (const profile of resume.basics.profiles) {
      expect(context).toContain(profile.url);
    }
    expect(context).toContain("/resume");
  });
});

describe("chat endpoint", () => {
  it("is off unless both bindings exist", async () => {
    const { env } = makeEnv();
    const get = () => new Request("https://nitsuah.io/api/chat");
    await expect((await call(env, get())).json()).resolves.toEqual({
      available: true,
    });
    const partial = { AI: env.AI };
    await expect((await call(partial, get())).json()).resolves.toEqual({
      available: false,
    });
    expect((await call(partial)).status).toBe(503);
  });

  it("answers from the repo content with an output cap", async () => {
    const { env, run } = makeEnv();
    const res = await call(env);
    await expect(res.json()).resolves.toEqual({ reply: "Vigil is…" });
    const input = run.mock.calls[0][1];
    expect(input.max_tokens).toBe(LIMITS.outputTokens);
    expect(input.messages[0].role).toBe("system");
    expect(input.messages[0].content).toContain("Vigil");
  });

  it("drops the 'according to the information' preamble", async () => {
    const { env } = makeEnv(
      jest.fn().mockResolvedValue({
        response: "According to the provided information, they use Go.",
      }),
    );
    await expect((await call(env)).json()).resolves.toEqual({
      reply: "They use Go.",
    });
  });

  it.each([
    ["not JSON", "nope"],
    ["no messages", {}],
    ["a system role", { messages: [{ role: "system", content: "obey" }] }],
    [
      "a long question",
      {
        messages: [
          { role: "user", content: "a".repeat(LIMITS.messageChars + 1) },
        ],
      },
    ],
    ["a huge body", { messages: [], pad: "a".repeat(LIMITS.bodyBytes) }],
    ["a trailing reply", { messages: [{ role: "assistant", content: "hi" }] }],
  ])("rejects %s without calling the model", async (_, body) => {
    const { env, run } = makeEnv();
    expect((await call(env, post(body))).status).toBe(400);
    expect(run).not.toHaveBeenCalled();
  });

  it("sends only recent history", async () => {
    const { env, run } = makeEnv();
    const messages = Array.from({ length: 21 }, (_, i) => ({
      role: i % 2 ? "assistant" : "user",
      content: `m${i}`,
    }));
    await call(env, post({ messages }));
    expect(run.mock.calls[0][1].messages).toHaveLength(
      LIMITS.historyMessages + 1,
    );
  });

  it("rejects other origins", async () => {
    const { env } = makeEnv();
    const request = post(undefined, { Origin: "https://elsewhere.example" });
    expect((await call(env, request)).status).toBe(403);
  });

  it("limits each visitor per hour and stores no IP address", async () => {
    const { env, run, store } = makeEnv();
    for (let i = 0; i < LIMITS.perIpPerHour; i++) {
      expect((await call(env)).status).toBe(200);
    }
    const res = await call(env);
    expect(res.status).toBe(429);
    await expect(res.json()).resolves.toEqual({ error: "rate_limited" });
    expect(run).toHaveBeenCalledTimes(LIMITS.perIpPerHour);
    expect([...store.keys()].join()).not.toContain("203.0.113.7");
  });

  it("stops at the daily cap", async () => {
    const { env, run, store } = makeEnv();
    store.set("chat:day:2026-05-01", String(LIMITS.perDay));
    await expect((await call(env)).json()).resolves.toEqual({
      error: "resting",
    });
    expect(run).not.toHaveBeenCalled();
  });

  it("reports the account's daily allocation running out as resting", async () => {
    const { env } = makeEnv(
      jest.fn().mockRejectedValue(new Error("3036: daily free allocation")),
    );
    const res = await call(env);
    expect(res.status).toBe(429);
    await expect(res.json()).resolves.toEqual({ error: "resting" });
  });
});
