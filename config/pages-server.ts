import path from "path";

/**
 * Playwright webServer that serves the static export (out/) the way Cloudflare
 * Pages does, applying public/_headers and public/_redirects. The wrangler
 * version is pinned here, not in package.json: only these test servers need it.
 */
export function pagesServer(port: number) {
  return {
    command: `npx --yes wrangler@4.169.0 pages dev out --ip 127.0.0.1 --port ${port} --compatibility-date 2026-11-01`,
    cwd: path.resolve(__dirname, ".."),
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    env: { WRANGLER_SEND_METRICS: "false" },
  };
}
