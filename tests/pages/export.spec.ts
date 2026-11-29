/**
 * Golden paths and edge behaviour of the static export as Cloudflare Pages
 * serves it. Runs in CI against `wrangler pages dev out` and after each
 * production deploy against the live site (config/playwright.pages.config.ts).
 * Read-only: GETs and clicks.
 */
import { expect, test, type APIRequestContext } from "@playwright/test";
import resume from "../../src/data/resume.json";

const LIVE_HOST = "nitsuah.io";

const WALLET_GATED_LABS = ["ai", "dao", "lookup", "stake", "token"];

async function sitemapPaths(request: APIRequestContext): Promise<string[]> {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const xml = await response.text();
  return [
    ...new Set(
      [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(
        (m) => new URL(m[1]).pathname || "/",
      ),
    ),
  ];
}

// Third-party hosts can't make these checks pass or fail.
test.beforeEach(async ({ page, baseURL }) => {
  const own = new URL(baseURL!).hostname;
  await page.route(
    (url) => url.protocol.startsWith("http") && url.hostname !== own,
    (route) => route.abort(),
  );
});

test.describe("served by Pages", () => {
  test("every sitemap URL returns 200", async ({ request }) => {
    const paths = await sitemapPaths(request);
    expect(paths.length).toBeGreaterThan(5);
    for (const path of paths) {
      const response = await request.get(path);
      expect(response.status(), `${path} should return 200`).toBe(200);
    }
  });

  test("other public routes return 200", async ({ request }) => {
    for (const path of [
      "/tools",
      "/projects/clients",
      "/robots.txt",
      "/sw.js",
    ]) {
      const response = await request.get(path);
      expect(response.status(), `${path} should return 200`).toBe(200);
    }
  });

  test("an unknown path is a real 404", async ({ request }) => {
    const response = await request.get("/no-such-page-for-ci");
    expect(response.status()).toBe(404);
  });

  test("/clients permanently redirects to /projects/clients", async ({
    request,
  }) => {
    const response = await request.get("/clients", { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers()["location"]).toMatch(/\/projects\/clients$/);
  });

  test("security headers are set on / and /tools/", async ({ request }) => {
    for (const path of ["/", "/tools/"]) {
      const headers = (await request.get(path)).headers();
      expect(headers["strict-transport-security"], path).toContain("max-age=");
      expect(headers["x-content-type-options"], path).toContain("nosniff");
      expect(headers["x-frame-options"], path).toContain("DENY");
    }
    // Directives that <meta> cannot set come from public/_headers.
    for (const path of ["/", "/resume", "/tools"]) {
      const headers = (await request.get(path)).headers();
      expect(headers["content-security-policy"], path).toContain(
        "frame-ancestors 'none'",
      );
    }
  });

  test("every page restricts scripts to self and its own hashes", async ({
    request,
  }) => {
    const paths = [...(await sitemapPaths(request)), "/tools", "/tools/"];
    for (const path of paths) {
      const html = await (await request.get(path)).text();
      const policy = html.match(
        /<meta http-equiv="Content-Security-Policy" content="([^"]*)"/,
      )?.[1];
      expect(policy, `${path} should carry a policy`).toBeTruthy();
      const scripts = policy!.split("; ")[0];
      expect(scripts, path).toMatch(/^script-src 'self' /);
      expect(scripts, path).not.toMatch(/'unsafe-(inline|eval|hashes)'/);
    }
  });

  test("an injected inline script does not run", async ({ page }) => {
    await page.goto("/about");
    const ran = await page.evaluate(() => {
      const script = document.createElement("script");
      script.textContent = "window.__injected = true";
      document.body.appendChild(script);
      return "__injected" in window;
    });
    expect(ran).toBe(false);
  });

  test("pages load without blocking their own scripts", async ({ page }) => {
    await page.addInitScript(() => {
      const seen: string[] = [];
      Object.assign(window, { __violations: seen });
      document.addEventListener("securitypolicyviolation", (event) =>
        seen.push(`${event.violatedDirective} ${event.blockedURI}`),
      );
    });
    for (const path of [
      "/",
      "/about",
      "/resume",
      "/projects",
      "/3d",
      "/labs/mint",
      "/profile",
      "/tools/word-counter",
      "/no-such-page-for-ci",
    ]) {
      await page.goto(path, { waitUntil: "load" });
      await page.waitForTimeout(1500);
      expect(
        await page.evaluate(
          () => (window as unknown as { __violations: string[] }).__violations,
        ),
        path,
      ).toEqual([]);
    }
  });

  test("hashed build assets are cached as immutable", async ({ request }) => {
    const html = await (await request.get("/")).text();
    const asset = html.match(/\/_next\/static\/[^"'\\]+\.js/)?.[0];
    expect(asset, "homepage should reference a build asset").toBeTruthy();
    const response = await request.get(asset!);
    expect(response.status()).toBe(200);
    expect(response.headers()["cache-control"]).toContain("immutable");
    expect(response.headers()["cache-control"]).toContain("max-age=31536000");
  });

  test("www redirects to the apex domain", async ({ request, baseURL }) => {
    test.skip(
      new URL(baseURL!).hostname !== LIVE_HOST,
      "the www redirect is a Cloudflare zone rule, so only the live site has it",
    );
    const response = await request.get(`https://www.${LIVE_HOST}/`, {
      maxRedirects: 0,
    });
    expect(response.status()).toBe(301);
    expect(response.headers()["location"]).toBe(`https://${LIVE_HOST}/`);
  });
});

test.describe("golden paths", () => {
  for (const name of ["about", "resume"]) {
    test(`header nav ${name} is one link that navigates`, async ({ page }) => {
      await page.goto("/projects");
      const link = page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name, exact: true });
      await expect(link.locator("button")).toHaveCount(0);
      await link.click();
      await expect(page).toHaveURL(new RegExp(`/${name}/?$`));
    });
  }

  test("header nav Projects opens the projects page", async ({ page }) => {
    await page.goto("/about");
    const toggle = page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("button", { name: "Projects", exact: true });
    // First click expands the sub-links, the second goes to /projects.
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await toggle.click();
    await expect(page).toHaveURL(/\/projects\/?$/);
  });

  test("every blog post in the sitemap renders", async ({ page, request }) => {
    const posts = (await sitemapPaths(request)).filter((p) =>
      /^\/projects\/blogs\/[^/]+$/.test(p),
    );
    expect(posts.length).toBeGreaterThan(0);
    test.setTimeout(30_000 + posts.length * 10_000);
    for (const post of posts) {
      await page.goto(post);
      const heading = page.getByRole("heading", { level: 1 }).first();
      await expect(heading, post).toBeVisible();
      await expect(heading, post).not.toContainText("Well, this is awkward");
    }
  });

  test("/resume shows what src/data/resume.json says", async ({ page }) => {
    await page.goto("/resume");
    await expect(
      page.getByRole("heading", { name: resume.basics.name }),
    ).toBeVisible();
    await expect(page.getByTestId("resume-label")).toHaveText(
      resume.basics.label,
    );
    // The newest role is always expanded; older ones may sit behind a toggle.
    const latest = page.locator("#work .work-item").first();
    await expect(latest).toContainText(resume.work[0].position);
  });

  for (const lab of WALLET_GATED_LABS) {
    test(`/labs/${lab} tells a signed-out visitor what to do`, async ({
      page,
    }) => {
      await page.goto(`/labs/${lab}`);
      await expect(
        page.getByText("This lab needs a connected wallet to continue."),
      ).toBeVisible();
    });
  }

  test("/tools lists the free tools and opens one", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (/Content Security Policy/i.test(message.text()))
        errors.push(message.text());
    });
    await page.goto("/tools");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.locator('a[href*="contrast-checker"]').first().click();
    await expect(page).toHaveURL(/contrast-checker/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    // Cloudflare's injected beacon is third-party and blocked above.
    expect(errors.filter((e) => !/cloudflareinsights/.test(e))).toEqual([]);
  });
});
