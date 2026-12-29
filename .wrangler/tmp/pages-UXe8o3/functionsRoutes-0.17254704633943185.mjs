import { onRequest as __api_chat_ts_onRequest } from "/home/user/nitsuah-io/functions/api/chat.ts"

export const routes = [
    {
      routePath: "/api/chat",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_chat_ts_onRequest],
    },
  ]