import { defineConfig, devices } from "@playwright/test";
import path from "path";
import { pagesServer } from "./pages-server";

/**
 * Checks for the artifact production serves: the STATIC_EXPORT=1 build in out/,
 * behind Cloudflare Pages (tests/pages).
 *
 * Without BASE_URL, out/ is served by `wrangler pages dev`, which applies
 * public/_headers and public/_redirects. Build it first:
 *   STATIC_EXPORT=1 npx next build
 * With BASE_URL (post-deploy.yml), the same checks run against the live site.
 */
const liveUrl = process.env.BASE_URL;
const localUrl = "http://127.0.0.1:8788";

export default defineConfig({
  testDir: "../tests/pages",
  testMatch: "**/*.spec.ts",
  fullyParallel: true,
  // One local wrangler serves every worker; more than this makes it stall.
  workers: 2,
  retries: process.env.CI ? 1 : 0,
  timeout: 90_000,
  // A cold client-side navigation can outlast Playwright's default 5 s.
  expect: { timeout: 20_000 },
  reporter: [["list"]],
  outputDir: path.resolve(__dirname, "../test-results/pages"),
  use: {
    baseURL: liveUrl || localUrl,
    // The service worker would answer requests the checks want from the server.
    serviceWorkers: "block",
    trace: "retain-on-failure",
  },
  projects: [{ name: "pages", use: { ...devices["Desktop Chrome"] } }],
  webServer: liveUrl ? undefined : pagesServer(8788),
});
