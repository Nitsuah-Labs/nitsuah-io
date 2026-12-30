"use client";

import dynamic from "next/dynamic";
import * as React from "react";
import styles from "./ChatPanel.module.css";

const Markdown = dynamic(() => import("react-markdown"), { ssr: false });

const SUGGESTIONS = [
  "What has Austin built with Next.js?",
  "What's Vigil?",
  "Where have they worked?",
  "What do they know about MCP?",
];

const ERRORS: Record<string, string> = {
  resting: "Chat is resting. Please try again tomorrow.",
  rate_limited: "That's a lot of questions. Please try again in an hour.",
};

interface Message {
  role: "user" | "assistant";
  content: string;
}

const STORE = "chat-panel";

export default function ChatPanel() {
  const [available, setAvailable] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [draft, setDraft] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const input = React.useRef<HTMLInputElement>(null);
  const toggle = React.useRef<HTMLButtonElement>(null);
  const log = React.useRef<HTMLDivElement>(null);
  // Bumped by "Clear" so a reply to a cleared thread is dropped.
  const thread = React.useRef(0);

  React.useEffect(() => {
    let live = true;
    (async () => {
      try {
        const res = await fetch("/api/chat");
        const data = await res.json();
        if (!live || !data.available) return;
        const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
        setMessages(saved.messages ?? []);
        setOpen(Boolean(saved.open));
        setAvailable(true);
      } catch {
        // No chat backend here: leave the button hidden.
      }
    })();
    return () => {
      live = false;
    };
  }, []);

  React.useEffect(() => {
    if (!available) return;
    try {
      sessionStorage.setItem(STORE, JSON.stringify({ open, messages }));
    } catch {
      // Storage blocked: the thread just won't survive a reload.
    }
  }, [available, open, messages]);

  React.useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  // Keep the start of the newest message in view. Watching the DOM also covers
  // replies whose Markdown renders after the lazy chunk loads.
  React.useEffect(() => {
    const el = log.current;
    if (!open || !el) return;
    const show = () => {
      const last = el.lastElementChild;
      if (!last || !el.querySelector(`.${styles.user}`)) return;
      el.scrollTop +=
        last.getBoundingClientRect().top - el.getBoundingClientRect().top - 12;
    };
    show();
    const observer = new MutationObserver(show);
    observer.observe(el, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [available, open]);

  if (!available) return null;

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  const ask = async (question: string) => {
    const content = question.trim();
    if (!content || loading) return;
    const id = thread.current;
    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setDraft("");
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-6) }),
      });
      const data = await res.json();
      if (thread.current !== id) return;
      if (!res.ok || !data.reply) throw new Error(data.error);
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (e) {
      if (thread.current !== id) return;
      // Drop the unanswered question and put it back in the box.
      setMessages(messages);
      setDraft(content);
      setError(
        ERRORS[(e as Error).message] ?? "Something went wrong. Try again.",
      );
    } finally {
      if (thread.current === id) setLoading(false);
    }
  };

  const clear = () => {
    thread.current += 1;
    setMessages([]);
    setError("");
    setLoading(false);
    input.current?.focus();
  };

  return (
    <>
      <button
        ref={toggle}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="chat-panel"
        onClick={() => setOpen(!open)}
      >
        Ask about me
      </button>
      {open && (
        <div
          id="chat-panel"
          role="dialog"
          aria-label="Ask about me"
          className={styles.panel}
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <div className={styles.header}>
            <h2>Ask about me</h2>
            <button type="button" onClick={clear} disabled={!messages.length}>
              Clear
            </button>
            <button type="button" onClick={close} aria-label="Close chat">
              ✕
            </button>
          </div>
          <div ref={log} className={styles.thread} aria-live="polite">
            {!messages.length &&
              SUGGESTIONS.map((question) => (
                <button
                  key={question}
                  type="button"
                  className={styles.suggestion}
                  onClick={() => ask(question)}
                >
                  {question}
                </button>
              ))}
            {messages.map((message, i) => (
              <div key={i} className={styles[message.role]}>
                {message.role === "assistant" ? (
                  <Markdown disallowedElements={["img"]}>
                    {message.content}
                  </Markdown>
                ) : (
                  message.content
                )}
              </div>
            ))}
            {loading && <p>Thinking…</p>}
          </div>
          {error && (
            <p role="alert" className={styles.error}>
              {error}
            </p>
          )}
          <form
            className={styles.form}
            onSubmit={(e) => {
              e.preventDefault();
              ask(draft);
            }}
          >
            <input
              ref={input}
              value={draft}
              maxLength={500}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Your question"
              placeholder="Ask a question"
            />
            <button type="submit" disabled={loading || !draft.trim()}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
