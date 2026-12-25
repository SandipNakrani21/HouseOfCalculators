import type { NextConfig } from "next";

import { ANALYTICS_ON } from "./src/config/analytics";

const isDev = process.env.NODE_ENV === "development";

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
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
]
  .map((directive) => directive.replace(/\s+/g, " ").trim())
  .join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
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
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const EMBEDDABLE = ["/opengraph-image", "/icon.png", "/apple-icon.png", "/favicon.ico", "/logo.png"];

const nextConfig: NextConfig = {
  output: process.env.CALCULATOR_STANDALONE === "1" ? "standalone" : undefined,
  images: { deviceSizes: [640, 750, 828], imageSizes: [160, 256, 384] },
  poweredByHeader: false,
  experimental: { cpus: process.env.VERCEL ? undefined : 2 },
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
      { source: "/", headers: [{ key: "Vary", value: "Accept, Accept-Language, Cookie" }, { key: "Cache-Control", value: "private, no-store" }] },
      { source: "/:locale(en-us|en-gb|de-de|fr-fr|es-es|pt-br|ru-ru|tr-tr|ja-jp|zh-cn|it-it|nl-nl)", headers: [{ key: "Vary", value: "Accept" }, { key: "Cache-Control", value: "private, no-store" }] },
      {
        source: "/fonts/:file([a-z-]+\\.[0-9a-f]{16}\\.woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:folder(flags|landing|illustrations|videos)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, must-revalidate" }],
      },
      ...EMBEDDABLE.map((source) => ({
        source,
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }],
      })),
    ];
  },
};

export default nextConfig;
