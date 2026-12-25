import type { NextConfig } from "next";

import { ANALYTICS_ON } from "./src/config/analytics";

/*
 * Security headers for every response.
 *
 * The Content Security Policy is the static "without nonces" form from the
 * Next.js guide: nonces would force every page to render per request and
 * give up static generation. Inline scripts are allowed because Next's own
 * hydration data is inline. Everything else is
 * locked down: no plugins, no framing by other sites, no foreign form posts,
 * no <base> hijacking.
 */

const isDev = process.env.NODE_ENV === "development";

/** The newsletter form may post to its provider, and nowhere else. */
function newsletterOrigin(): string {
  const action = process.env.NEXT_PUBLIC_NEWSLETTER_ACTION;
  if (!action) return "";
  try {
    const url = new URL(action);
    return url.protocol === "https:" ? url.origin : "";
  } catch {
    return "";
  }
}

// Google Analytics 4 (config/analytics): the gtag loader and its collection endpoints.
const GA = ANALYTICS_ON
  ? {
      script: "https://www.googletagmanager.com",
      img: "https://www.googletagmanager.com https://*.google-analytics.com",
      connect: "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
    }
  : { script: "", img: "", connect: "" };

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${GA.script}`,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data: ${GA.img}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws: wss:" : ""} ${GA.connect}`,
  "frame-src 'none'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  `form-action 'self' ${newsletterOrigin()}`,
  "frame-ancestors 'none'",
  // Upgrading would break plain-http localhost during development.
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
]
  .map((directive) => directive.replace(/\s+/g, " ").trim())
  .join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Browsers ignore HSTS over plain http, so this only takes effect in production.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: [
      "accelerometer=()",
      "autoplay=()",
      "camera=()",
      "display-capture=()",
      "geolocation=()",
      "gyroscope=()",
      "hid=()",
      "magnetometer=()",
      "microphone=()",
      "midi=()",
      "payment=()",
      "serial=()",
      "usb=()",
      "xr-spatial-tracking=()",
      "fullscreen=(self)",
    ].join(", "),
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Other sites may not load this site's scripts, styles or pages into theirs.
  // The share card and icons are the exception (below): previews embed them.
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

/** Meant to be shown on other sites: link previews, bookmarks, tabs. */
const EMBEDDABLE = ["/opengraph-image", "/icon.png", "/apple-icon.png", "/favicon.ico", "/logo.png"];

const nextConfig: NextConfig = {
  // Hostinger runs next start; only portable releases need the duplicate runtime.
  output: process.env.CALCULATOR_STANDALONE === "1" ? "standalone" : undefined,
  // Previously rendered pages and crawlers still request the 750px logo URL.
  // Keep that width valid across releases rather than returning a 400.
  images: { deviceSizes: [640, 750, 828], imageSizes: [160, 256, 384] },
  // Do not advertise the framework and version to scanners.
  poweredByHeader: false,
  // Shared hosting (Hostinger) limits how many processes an account may run,
  // and static generation starts one worker per CPU by default. Two workers
  // stay inside the limit and still build every page in a few minutes.
  experimental: { cpus: process.env.VERCEL ? undefined : 2 },
  // The same policy again as a <meta> tag in every page (app/[locale]/layout),
  // because Hostinger's CDN replaces the response header with its own.
  // frame-ancestors is not allowed in a meta policy; X-Frame-Options covers it.
  env: {
    CSP_META: csp
      .split("; ")
      .filter((directive) => !directive.startsWith("frame-ancestors"))
      .join("; "),
  },
  async redirects() {
    return [{
      source: "/:locale/guides/:category/:slug/twitter-image",
      destination: "/:locale/guides/:category/:slug/opengraph-image",
      permanent: true,
    }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // App Router owns HTML Vary; keep negotiated homepages out of shared caches.
      { source: "/", headers: [{ key: "Vary", value: "Accept, Accept-Language, Cookie" }, { key: "Cache-Control", value: "private, no-store" }] },
      { source: "/:locale(en-us|en-gb|de-de|fr-fr|es-es|pt-br|ru-ru|tr-tr|ja-jp|zh-cn|it-it|nl-nl)", headers: [{ key: "Vary", value: "Accept" }, { key: "Cache-Control", value: "private, no-store" }] },
      {
        // Bundled WOFF2 filenames change when the font bytes change.
        source: "/fonts/:file([a-z-]+\\.[0-9a-f]{16}\\.woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // These filenames are mutable: cache repeat visits, then revalidate.
        // Keep this limited to public artwork rather than HTML or ad routes.
        source: "/:folder(flags|landing|illustrations|videos)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, must-revalidate" }],
      },
      // Later rules override earlier ones for the same header.
      ...EMBEDDABLE.map((source) => ({
        source,
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }],
      })),
    ];
  },
};

export default nextConfig;
