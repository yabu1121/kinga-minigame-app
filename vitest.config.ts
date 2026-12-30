import { defineConfig } from "vitest/config";

// vite.config.ts の Cloudflare のプラグインは、計算のテストには要らない
export default defineConfig({ test: { include: ["src/**/*.test.ts"] } });
