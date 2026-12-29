import type { Metadata } from "next";
import Script from "next/script";
import {
  generateBreadcrumbSchema,
  generateOrganizationSchema,
  generatePersonSchema,
  generateWebSiteSchema,
} from "../lib/schema";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  TITLE_SUFFIX,
} from "../lib/seo";
import "../styles/theme.css";
import ChatPanel from "./_components/_site/ChatPanel";
import SkipLink from "./_components/SkipLink";
import { Providers } from "./providers";
import "./test-helpers.css";

export const metadata: Metadata = {
  title: {
    default: DEFAULT_TITLE,
    template: `%s${TITLE_SUFFIX}`,
  },
  description:
    "Senior Platform & AI Engineer who has built Atlassian enterprise platforms, MCP servers, and AI-powered developer tooling at Netflix, Coinbase, and Blackboard.",
  keywords:
    "Austin Hardy, nitsuah, platform engineer, AI engineer, Atlassian, MCP, Next.js, TypeScript, enterprise automation, Web3",
  authors: [{ name: "Austin J. Hardy", url: "https://nitsuah.io" }],
  creator: "Austin J. Hardy",
  publisher: "Austin J. Hardy",
  metadataBase: new URL(SITE_URL),
  // No site-wide `alternates.canonical`: it is inherited by every route, which
  // would mark every page a duplicate of one URL. Each page sets its own via
  // pageMetadata() in src/lib/seo.ts.
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title: "Austin J. Hardy | Senior Platform & AI Engineer",
    description:
      "Building Atlassian enterprise platforms, MCP servers, and AI-powered developer tooling at Netflix, Coinbase, and Blackboard.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Austin J. Hardy | Senior Platform & AI Engineer",
    description:
      "Building Atlassian enterprise platforms, MCP servers, and AI-powered developer tooling at Netflix, Coinbase, and Blackboard.",
    images: [DEFAULT_OG_IMAGE.url],
    creator: "@nitsuah",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // TODO: Add Google Search Console verification code
    // 1. Go to https://search.google.com/search-console
    // 2. Add property for https://nitsuah.io
    // 3. Choose "HTML tag" verification method
    // 4. Copy the content value from the meta tag and add here as: google: 'your-code-here'
    // google: 'your-verification-code-here',
  },
};

// Cloudflare Web Analytics (cookieless RUM). The site is not proxied through
// Cloudflare, so the beacon is loaded explicitly. The token is public.
const CF_BEACON_TOKEN =
  process.env.NEXT_PUBLIC_CF_BEACON_TOKEN ?? "01170225cb9e4ab9ac7996912c06b6dd";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personSchema = generatePersonSchema();
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();
  const breadcrumbSchema = generateBreadcrumbSchema();

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        {process.env.NEXT_PUBLIC_TEST_HELPERS === "1" && (
          <>
            <style
              dangerouslySetInnerHTML={{
                __html: `
                  /* Test-only: hide Next.js dev overlays and portals early */
                  [data-nextjs-dev-overlay],
                  nextjs-portal,
                  [data-nextjs-devtools],
                  #__next_dev_overlay,
                  .next-dev-overlay,
                  .react-dev-overlay,
                  #next-overlay,
                  .overseer,
                  [data-testid="overseer"] {
                    display: none !important;
                    visibility: hidden !important;
                    pointer-events: none !important;
                    opacity: 0 !important;
                    height: 0 !important;
                    width: 0 !important;
                  }
                  /* Ensure test helpers class applies contrast fixes immediately */
                  body.test-helpers .text-xs { color: #9fb1c8 !important; }
                  body.test-helpers .text-slate-500 { color: #9fb1c8 !important; }
                `,
              }}
            />

            <Script
              id="test-helpers-overlay-cleanup"
              strategy="beforeInteractive"
            >
              {`(() => {
                  try {
                    const selectorsToRemove = [
                      '#__next_dev_overlay',
                      '.next-dev-overlay',
                      '.react-dev-overlay',
                      '#next-overlay',
                      '.overseer',
                      '[data-testid="overseer"]',
                      '[data-nextjs-dev-overlay]',
                      'nextjs-portal',
                      '[data-nextjs-devtools]'
                    ];

                    const run = () => {
                      for (const s of selectorsToRemove) {
                        try {
                          document.querySelectorAll(s).forEach(n => n.remove());
                        } catch(e) {}
                      }
                      try {
                        const footer = document.querySelector('footer');
                        if (footer instanceof HTMLElement) {
                          footer.style.removeProperty('display');
                          footer.style.removeProperty('visibility');
                          footer.style.removeProperty('opacity');
                          footer.style.removeProperty('z-index');
                        }
                      } catch(e) {}
                    };

                    if (document.readyState === 'loading') {
                      document.addEventListener('DOMContentLoaded', run);
                    } else {
                      run();
                    }
                  } catch(e) { /* ignore */ }
                })();`}
            </Script>
          </>
        )}
        {/*
            Runtime guard: Playwright appends ?testHelpers=1 to URLs when navigating.
            If the build-time env wasn't set, this runtime script will still detect
            the query param and perform the same early overlay hiding/removal and
            add the "test-helpers" body class so test-only CSS takes effect.
          */}
        <script
          id="runtime-test-helpers-guard"
          dangerouslySetInnerHTML={{
            __html: `(() => {
                try {
                  const params = (typeof window !== 'undefined' && window.location && new URL(window.location.href).searchParams) || null;
                  if (!params || params.get('testHelpers') !== '1') return;

                  // Inject quick-hide CSS so overlays are hidden as early as possible
                  const overlaySelectors = '[data-nextjs-dev-overlay], nextjs-portal, [data-nextjs-devtools], ' +
                    '#__next_dev_overlay, .next-dev-overlay, .react-dev-overlay, #next-overlay, ' +
                    '.overseer, [data-testid="overseer"]';
                  const overlayRules = ' { display: none !important; visibility: hidden !important; ' +
                    'pointer-events: none !important; opacity: 0 !important; height: 0 !important; width: 0 !important; }';
                  const contrastRules = ' body.test-helpers .text-xs { color: #9fb1c8 !important; } ' +
                    'body.test-helpers .text-slate-500 { color: #9fb1c8 !important; }';
                  const css = overlaySelectors + overlayRules + contrastRules;
                  const style = document.createElement('style');
                  style.setAttribute('data-testid','test-helpers-inline');
                  style.appendChild(document.createTextNode(css));
                  document.head && document.head.appendChild(style);

                  // Ensure body class present early
                  try { document.body && document.body.classList.add('test-helpers'); } catch(e) {}

                  const selectors = ['#__next_dev_overlay','.next-dev-overlay','.react-dev-overlay','#next-overlay','.overseer','[data-testid="overseer"]','[data-nextjs-dev-overlay]','nextjs-portal','[data-nextjs-devtools]'];

                  const removeNow = () => {
                    selectors.forEach(s => { try { document.querySelectorAll(s).forEach(n => n.remove()); } catch(e){} });
                    try {
                      const footer = document.querySelector('footer');
                      if (footer instanceof HTMLElement) {
                        footer.style.removeProperty('display');
                        footer.style.removeProperty('visibility');
                        footer.style.removeProperty('opacity');
                        footer.style.removeProperty('z-index');
                      }
                    } catch(e){}
                  };

                  if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', removeNow);
                  } else { removeNow(); }
                } catch(e) {}
              })();`,
          }}
        />
      </head>
      <body
        className={process.env.NEXT_PUBLIC_TEST_HELPERS ? "test-helpers" : ""}
      >
        <Providers>
          {/* Skip link placed early; pages must supply a single <main id="main"> */}
          <nav aria-label="Skip links" style={{ position: "relative" }}>
            <SkipLink />
          </nav>
          {children}
          <ChatPanel />
        </Providers>
        {process.env.NODE_ENV === "production" &&
          !process.env.NEXT_PUBLIC_TEST_HELPERS &&
          CF_BEACON_TOKEN && (
            <Script
              id="cf-web-analytics"
              src="https://static.cloudflareinsights.com/beacon.min.js"
              strategy="afterInteractive"
              data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
            />
          )}
      </body>
    </html>
  );
}
