import type { D1Database } from "@cloudflare/workers-types";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { drizzle } from "drizzle-orm/d1";
import { appRouter } from "./router";

type Env = {
  DB: D1Database;
};

// /api/* だけがここに来る。画面のファイルは Cloudflare が直接返す
export default {
  fetch(req: Request, env: Env): Response | Promise<Response> {
    if (!new URL(req.url).pathname.startsWith("/api/trpc/")) {
      return new Response("Not Found", { status: 404 });
    }
    return fetchRequestHandler({
      endpoint: "/api/trpc",
      req,
      router: appRouter,
      createContext: () => ({ db: drizzle(env.DB) }),
    });
  },
};
