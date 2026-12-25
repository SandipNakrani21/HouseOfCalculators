import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { WebMCP } from "@/components/search/WebMCP";
import { Analytics } from "@/components/consent/Analytics";
import { AnalyticsConsent, FirstVisitConsent } from "@/components/consent/ConsentBanner";
import { ConsentBootstrap, ConsentScript } from "@/components/consent/ConsentScript";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Interactions } from "@/components/motion/Interactions";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { RouteProgress } from "@/components/motion/RouteProgress";
import { ToastProvider } from "@/components/ui/Toast";
import { calculatorsFor } from "@/config/calculators";
import { COUNTRIES } from "@/config/countries";
import { LOCALES, localeFromPath } from "@/config/locales";
import { createFormatter } from "@/lib/format";
import { createTranslator } from "@/lib/i18n";
import { LocaleDictionaryProvider } from "@/lib/i18n/LocaleDictionaryProvider";
import { buildNavMenu } from "@/lib/nav-menu";
import { calculatorPath, siteUrl } from "@/lib/routes";
import { SITE_NAME, buildMetadata, readyLocales } from "@/lib/seo";

import "../globals.css";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

type LocaleParams = { locale: string };

export function generateStaticParams(): LocaleParams[] {
  return readyLocales().map((code) => ({ locale: LOCALES[code].path }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale: path } = await params;
  const locale = localeFromPath(path);
  if (!locale) return { metadataBase: new URL(siteUrl()) };

  const t = createTranslator(locale.language, locale.code);
  return {
    ...buildMetadata({
      locale: locale.code,
      path: `/${locale.path}`,
      title: `${SITE_NAME} - ${t("app.positioning")}`,
      description: t("app.tagline"),
    }),
    metadataBase: new URL(siteUrl()),
    title: {
      default: `${SITE_NAME} - ${t("app.positioning")}`,
      template: `%s | ${SITE_NAME}`,
    },
    applicationName: SITE_NAME,
    verification: { google: "shw6M3svbbELx2Vw6AVZkZftqV17U5BrlbgfEu8wMQw" },
    other: {
      "ahrefs-site-verification": "91753911f878be9114f279f406c0715f49b40029228f683a2cf8bb7818985e3b",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<LocaleParams>;
}) {
  const { locale: path } = await params;
  const locale = localeFromPath(path);
  if (!locale) notFound();

  const t = createTranslator(locale.language, locale.code);
  const ready = readyLocales();

  const country = locale.defaultCountry;
  const calcContext = {
    countryCode: country,
    country: COUNTRIES[country],
    t,
    fmt: createFormatter(country, locale.language, t),
  };
  const popular = calculatorsFor(country)
    .map((calc) => ({
      title: t(calc.titleKey, calc.params?.(calcContext)),
      href: calculatorPath(locale.code, calc, locale.defaultCountry),
    }))
    .filter((item, index, items) => items.findIndex(other => other.href === item.href) === index)
    .slice(0, 6);

  const navMenu = buildNavMenu({ locale: locale.code, country, t, calcContext });

  return (
    <html
      lang={locale.code}
      dir={locale.dir}
      className="h-full"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <ConsentBootstrap />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script id="public-agent-tools" src="/agent-tools.js?v=20261212" />
        <link rel="preload" href="/fonts/plus-jakarta-sans-latin.636a5ac981f94f8b.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/plus-jakarta-sans-latin-ext.9e7b0a821b9dfcb4.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <meta httpEquiv="Content-Security-Policy" content={process.env.CSP_META} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-contrast"
        >
          {t("a11y.skipToContent")}
        </a>

        <LocaleDictionaryProvider localeCode={locale.code}>
          <ToastProvider closeLabel={t("common.close")}>
            <RouteProgress />
            <WebMCP />
            <SiteHeader ready={ready} menu={navMenu} />
            <main id="main" className="relative isolate flex-1 overflow-x-clip">
              <div aria-hidden className="page-wash" />
              {children}
            </main>
            <SiteFooter ready={ready} popular={popular} />
            <FirstVisitConsent />
            <RevealObserver />
            <Interactions />
          </ToastProvider>
        </LocaleDictionaryProvider>

        <ConsentScript />
        <AnalyticsConsent />
        <Analytics />
      </body>
    </html>
  );
}
