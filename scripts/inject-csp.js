// Adds a <meta> Content-Security-Policy to every page of the static export.
//
// Cloudflare Pages serves files, so there is no server to mint a nonce, and
// _headers is too small for per-page hashes. Instead each exported page lists
// the SHA-256 of its own inline scripts. next.config.js runs this at the end of
// a STATIC_EXPORT=1 build. frame-ancestors cannot be set from <meta>, so it
// stays in public/_headers.
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

// Cloudflare injects its Web Analytics beacon into pages at the edge, so it is
// never in the export.
const ANALYTICS_SCRIPT_HOST = "https://static.cloudflareinsights.com";

const SCRIPT_HOSTS = [
  "https://prod.spline.design",
  "https://challenges.cloudflare.com",
  ANALYTICS_SCRIPT_HOST,
];

// Applied to every page. App pages reach wallet and RPC hosts that are not
// enumerated, so connections, frames and images are not restricted here.
const BASE_DIRECTIVES = [
  "object-src 'none'",
  "base-uri 'self'",
  "worker-src 'self' blob:",
];

// The free tools are self-contained, so apart from the edge analytics beacon
// they can be closed to other origins.
const TOOLS_DIRECTIVES = [
  "default-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "form-action 'self'",
];

// Comments and scripts are matched in one left-to-right pass, so a <script>
// inside a comment is skipped and a "<!--" inside a script stays part of it.
// As in browsers, a comment may end "--!>" and an end tag may carry junk.
const COMMENT_OR_SCRIPT =
  /<!--[\s\S]*?--!?>|<script\b([^>]*)>([\s\S]*?)<\/script(?=[\s/>])[^>]*>/gi;
const ATTRIBUTE = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
const EXECUTABLE_TYPES = new Set([
  "",
  "module",
  "text/javascript",
  "application/javascript",
  "importmap",
]);

function attributes(source) {
  const found = new Map();
  for (const [, name, double, single, bare] of source.matchAll(ATTRIBUTE)) {
    found.set(name.toLowerCase(), double ?? single ?? bare ?? "");
  }
  return found;
}

function inlineScriptHashes(html) {
  const hashes = new Set();
  for (const [, attributeSource, body] of html.matchAll(COMMENT_OR_SCRIPT)) {
    if (attributeSource === undefined) continue; // a comment
    const found = attributes(attributeSource);
    if (found.has("src")) continue;
    const type = (found.get("type") || "").trim().toLowerCase();
    if (!EXECUTABLE_TYPES.has(type)) continue;
    // The HTML parser normalises newlines before the browser hashes the text.
    const text = body.replace(/\r\n?/g, "\n");
    const digest = crypto.createHash("sha256").update(text, "utf8");
    hashes.add(`'sha256-${digest.digest("base64")}'`);
  }
  return [...hashes];
}

function buildPolicy(html, { isTool = false } = {}) {
  const scriptSrc = [
    "script-src",
    "'self'",
    // WebAssembly (the Spline runtime) without allowing eval().
    "'wasm-unsafe-eval'",
    ...inlineScriptHashes(html),
    ...(isTool ? [ANALYTICS_SCRIPT_HOST] : SCRIPT_HOSTS),
  ].join(" ");
  return [
    scriptSrc,
    ...BASE_DIRECTIVES,
    ...(isTool ? TOOLS_DIRECTIVES : []),
  ].join("; ");
}

function injectPolicy(html, options) {
  if (/http-equiv=["']Content-Security-Policy["']/i.test(html)) {
    throw new Error("page already has a Content-Security-Policy meta tag");
  }
  // A policy only governs what follows it, so it goes right after the charset
  // declaration (which must stay near the top), before any script.
  const anchor =
    /<head\b[^>]*>(\s*<meta\s+charset=["']?[\w-]+["']?\s*\/?>)?/i.exec(html);
  if (!anchor) throw new Error("page has no <head>");
  const at = anchor.index + anchor[0].length;
  if (/<script\b/i.test(html.slice(0, at))) {
    throw new Error("a script appears before the policy");
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="${buildPolicy(html, options)}">`;
  return html.slice(0, at) + meta + html.slice(at);
}

function htmlFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith(".html") ? [full] : [];
  });
}

function injectDirectory(outDirectory) {
  const files = htmlFiles(outDirectory);
  if (files.length === 0) {
    throw new Error(`no HTML pages found in ${outDirectory}`);
  }
  for (const file of files) {
    const relative = path.relative(outDirectory, file).split(path.sep);
    const html = fs.readFileSync(file, "utf8");
    try {
      fs.writeFileSync(
        file,
        injectPolicy(html, { isTool: relative[0] === "tools" }),
      );
    } catch (error) {
      throw new Error(`${relative.join("/")}: ${error.message}`);
    }
  }
  return files.length;
}

module.exports = {
  buildPolicy,
  inlineScriptHashes,
  injectPolicy,
  injectDirectory,
};
