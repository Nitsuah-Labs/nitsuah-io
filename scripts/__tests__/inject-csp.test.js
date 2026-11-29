/**
 * @jest-environment node
 */
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const {
  buildPolicy,
  inlineScriptHashes,
  injectPolicy,
  injectDirectory,
} = require("../inject-csp");

const hash = (text) =>
  `'sha256-${crypto.createHash("sha256").update(text, "utf8").digest("base64")}'`;
const page = (body) =>
  `<!DOCTYPE html><html><head><meta charSet="utf-8"/></head><body>${body}</body></html>`;
const scriptSrc = (policy) => policy.split("; ")[0];

describe("inline script hashes", () => {
  it("hashes executable inline scripts, once each", () => {
    const html = page(
      '<script>a()</script><script id="x" data-src="y">b()</script><script type="module">c()</script><script>a()</script>',
    );
    expect(inlineScriptHashes(html)).toEqual([
      hash("a()"),
      hash("b()"),
      hash("c()"),
    ]);
  });

  it("skips external scripts, data blocks and comments", () => {
    const html = page(
      '<script src="/a.js"></script><script type="application/ld+json">{}</script><!-- <script>old()</script> -->',
    );
    expect(inlineScriptHashes(html)).toEqual([]);
  });

  it("keeps a comment opener inside a script as part of it", () => {
    const html = page('<script>a("<!--")</script><script>b("-->")</script>');
    expect(inlineScriptHashes(html)).toEqual([
      hash('a("<!--")'),
      hash('b("-->")'),
    ]);
  });

  it("ends scripts and comments where a browser does", () => {
    const html =
      '<!-- a --!><script>a()</script\t\n bar><script>b("</scripts>")</script/>';
    expect(inlineScriptHashes(html)).toEqual([
      hash("a()"),
      hash('b("</scripts>")'),
    ]);
  });

  it("hashes text with the newlines the browser sees", () => {
    expect(inlineScriptHashes("<script>a()\r\nb()</script>")).toEqual([
      hash("a()\nb()"),
    ]);
  });
});

describe("policy", () => {
  it("allows no unsafe-inline or unsafe-eval script", () => {
    for (const isTool of [false, true]) {
      const directive = scriptSrc(
        buildPolicy(page("<script>a()</script>"), { isTool }),
      );
      expect(directive).toContain(hash("a()"));
      expect(directive).not.toMatch(/'unsafe-(inline|eval|hashes)'/);
    }
  });

  it("closes the free tools to all but the edge analytics beacon", () => {
    const policy = buildPolicy(page(""), { isTool: true });
    expect(policy).toContain("default-src 'self'");
    expect(policy.match(/https:\/\/[^\s;]+/g)).toEqual([
      "https://static.cloudflareinsights.com",
      "https://cloudflareinsights.com",
    ]);
  });

  it("goes after the charset and before any script", () => {
    const html = injectPolicy(page("<script>a()</script>"));
    expect(html).toMatch(
      /<meta charSet="utf-8"\/><meta http-equiv="Content-Security-Policy"/,
    );
  });

  it("refuses pages it cannot protect", () => {
    expect(() => injectPolicy("<p>no head</p>")).toThrow("no <head>");
    expect(() => injectPolicy(injectPolicy(page("")))).toThrow("already has");
  });
});

describe("export directory", () => {
  let out;
  beforeEach(() => {
    out = fs.mkdtempSync(path.join(os.tmpdir(), "csp-"));
  });
  afterEach(() => fs.rmSync(out, { recursive: true, force: true }));

  it("covers nested pages and treats tools/ as closed", () => {
    fs.mkdirSync(path.join(out, "tools"));
    fs.writeFileSync(path.join(out, "index.html"), page(""));
    fs.writeFileSync(path.join(out, "tools", "a.html"), page(""));
    expect(injectDirectory(out)).toBe(2);
    const read = (file) => fs.readFileSync(path.join(out, file), "utf8");
    expect(read("index.html")).not.toContain("default-src");
    expect(read("tools/a.html")).toContain("default-src 'self'");
  });

  it("fails on an empty export", () => {
    expect(() => injectDirectory(out)).toThrow("no HTML pages");
  });
});
