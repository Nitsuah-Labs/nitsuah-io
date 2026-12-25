// STATIC_EXPORT=1 builds a fully static site into out/ for Cloudflare Pages.
// Every route is prerendered, so no server is needed. Without it, the build
// is the normal Next.js server build used by CI, e2e tests and `next start`.
const isStaticExport = process.env.STATIC_EXPORT === "1";

// Cloudflare Pages runs `next build` directly, so the Content-Security-Policy
// step hooks the build process itself. out/ is complete only once the main
// `next build` process exits; its workers load this file too and are skipped.
const isMainBuild =
  /[\\/]next(?:[\\/]dist[\\/]bin[\\/]next(?:\.js)?)?$/.test(
    process.argv[1] || "",
  ) && process.argv[2] === "build";

if (isStaticExport && isMainBuild && !global.__cspHookRegistered) {
  global.__cspHookRegistered = true;
  process.once("exit", (code) => {
    if (code !== 0) return;
    try {
      const { injectDirectory } = require("./scripts/inject-csp");
      const count = injectDirectory(require("path").join(__dirname, "out"));
      console.log(`Content-Security-Policy added to ${count} exported pages`);
    } catch (error) {
      // Never publish pages without their policy.
      console.error(`Content-Security-Policy step failed: ${error.message}`);
      process.exitCode = 1;
    }
  });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimize compilation
  compiler: {
    // Remove console.logs in production
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error", "warn"],
          }
        : false,
  },

  // Reduce bundle size by optimizing package imports
  experimental: {
    useTypeScriptCli: true,
    optimizePackageImports: [
      "@mui/material",
      "@mui/icons-material",
      "@emotion/react",
      "@emotion/styled",
      "wagmi",
      "viem",
    ],
  },

  // *.server.ts route handlers need a server, so the static export skips them.
  pageExtensions: [
    ...(isStaticExport ? [] : ["server.ts"]),
    "js",
    "jsx",
    "ts",
    "tsx",
  ],

  // Enable React strict mode for better development
  reactStrictMode: true,

  // Turbopack config (Next.js 16+ uses Turbopack by default)
  // Configure module resolution for problematic packages
  turbopack: {
    resolveAlias: {
      // Prevent issues with phosphor-icons dynamic imports in dev
      "@phosphor-icons/webcomponents":
        "@phosphor-icons/webcomponents/dist/index.js",
    },
  },

  // Webpack fallback for production builds (Turbopack is dev-only in Next.js 16)
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Optimize WalletConnect and related packages
      config.externals.push("pino-pretty", "lokijs", "encoding");
    }
    return config;
  },

  // Improve image optimization
  images: {
    // Static export has no image optimizer; serve the original files.
    unoptimized: isStaticExport,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "logo.clearbit.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "img.logo.dev",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },

  // Optimize production builds
  productionBrowserSourceMaps: false,

  // Disable powered-by header
  poweredByHeader: false,

  // Compress responses
  compress: true,

  // Generate standalone output for faster deployments
  output: isStaticExport
    ? "export"
    : process.env.BUILD_STANDALONE
      ? "standalone"
      : undefined,

  // Free browser tools are static pages in public/tools; serve them at
  // pretty URLs (/tools and /tools/<slug>) next to the rest of the site.
  // On Cloudflare Pages these pretty URLs come free: Pages serves
  // /tools/index.html at /tools and /tools/<slug>.html at /tools/<slug>.
  // Static export does not support rewrites, so skip them there.
  ...(isStaticExport ? {} : { rewrites }),
};

async function rewrites() {
  return [
    { source: "/tools", destination: "/tools/index.html" },
    {
      source: "/tools/:slug([a-z0-9-]+)",
      destination: "/tools/:slug.html",
    },
  ];
}

module.exports = nextConfig;
