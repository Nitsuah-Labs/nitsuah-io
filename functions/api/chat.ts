// Cloudflare Pages Function for /api/chat. Needs a Workers AI binding `AI` and
// a KV namespace binding `CHAT_KV`; without both, the chat stays hidden.
import { handleChat, type ChatEnv } from "../../src/lib/chat/handler";

export const onRequest = (context: { request: Request; env: ChatEnv }) =>
  handleChat(context.request, context.env);
