import { NextResponse, type NextRequest } from "next/server";

import { isCountryCode } from "@/config/countries";
import { canonicalCountryToolSlug } from "@/config/calculators/canonical-slug";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_CODES,
  isLocalePath,
  localeFromPath,
  matchAcceptLanguage,
  type LocaleCode,
} from "@/config/locales";
import { SITE_ORIGIN } from "@/config/site";
import { agentLinks, prefersMarkdown } from "@/lib/agent-discovery";
import { LOCALE_COOKIE } from "@/lib/preferences";
import { isLocaleReady } from "@/lib/seo";

export function proxy(request: NextRequest) {
  const publicHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? request.nextUrl.host;
  const host = publicHost.split(":")[0].toLowerCase();
  const scheme = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "");
  const at = (pathname: string) => {
    const url = new URL(`${scheme}://${publicHost}${pathname}`);
    url.search = request.nextUrl.search;
    return url;
  };

  if (
    process.env.NODE_ENV === "production" &&
    request.headers.get("x-forwarded-proto") === "http" &&
    !LOCAL_HOSTS.has(host)
  ) {
    const secure = request.nextUrl.clone();
    secure.protocol = "https:";
    secure.host = host;
    secure.port = "";
    return NextResponse.redirect(secure, 308);
  }

  const canonical = new URL(SITE_ORIGIN);
  if (
    process.env.NODE_ENV === "production" &&
    host !== canonical.hostname &&
    (host === `www.${canonical.hostname}` ||
      (host.endsWith(".vercel.app") && process.env.VERCEL_ENV !== "preview"))
  ) {
    const moved = request.nextUrl.clone();
    moved.protocol = canonical.protocol;
    moved.host = canonical.host;
    moved.port = "";
    return NextResponse.redirect(moved, 308);
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return new NextResponse(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  const { pathname } = request.nextUrl;
  const [first, ...rest] = pathname.split("/").filter(Boolean);

  const homeLocale = pathname === "/" ? pickLocale(request) : first && rest.length === 0 ? localeFromPath(first)?.code : undefined;
  if (homeLocale && isLocaleReady(homeLocale) && (pathname === "/" || first === LOCALES[homeLocale].path)) {
    const markdown = prefersMarkdown(request.headers.get("accept"));
    const target = request.nextUrl.clone();
    target.pathname = "/" + LOCALES[homeLocale].path + (markdown ? "/index.md" : "");
    const response = pathname === "/" && homeLocale !== DEFAULT_LOCALE && !markdown
      ? NextResponse.redirect(at("/" + LOCALES[homeLocale].path))
      : markdown || pathname === "/" ? NextResponse.rewrite(target) : NextResponse.next();
    response.headers.set("Link", agentLinks(homeLocale, markdown));
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.append("Vary", pathname === "/" ? "Accept, Accept-Language, Cookie" : "Accept");
    return response;
  }

  if (first && isLocalePath(first)) {
    const locale = localeFromPath(first)!;
    if (first !== locale.path) {
      return NextResponse.redirect(at(`/${locale.path}${rest.length ? `/${rest.join("/")}` : ""}`), 308);
    }
    if (isLocaleReady(locale.code)) {
      const [section, country, slug] = rest;
      if (rest.length === 3 && section === "countries" && isCountryCode(country)) {
        const canonicalSlug = canonicalCountryToolSlug(slug, country);
        if (canonicalSlug !== slug) {
          return NextResponse.redirect(at(`/${locale.path}/countries/${country}/${canonicalSlug}`), 308);
        }
      }
      return NextResponse.next();
    }

    return NextResponse.redirect(at(["", LOCALES[DEFAULT_LOCALE].path, ...rest].join("/")));
  }

  if (first && /^[a-z]{2}-[a-z]{2}$/i.test(first)) {
    const missing = request.nextUrl.clone();
    missing.pathname = `/${LOCALES[DEFAULT_LOCALE].path}${pathname}`;
    return NextResponse.rewrite(missing);
  }

  const locale = pickLocale(request);

  return NextResponse.redirect(at(`/${LOCALES[locale].path}${pathname === "/" ? "" : pathname}`));
}

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

function pickLocale(request: NextRequest): LocaleCode {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && (LOCALE_CODES as string[]).includes(saved) && isLocaleReady(saved as LocaleCode)) {
    return saved as LocaleCode;
  }

  const fromHeader = matchAcceptLanguage(request.headers.get("accept-language"));
  if (fromHeader && isLocaleReady(fromHeader)) return fromHeader;

  const geo = (
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    ""
  ).toLowerCase();
  if (isCountryCode(geo)) {
    const match = LOCALE_CODES.find(
      (code) => LOCALES[code].defaultCountry === geo && isLocaleReady(code),
    );
    if (match) return match;
  }

  return DEFAULT_LOCALE;
}

export const config = {
  matcher: [
    "/((?!_next|api|(?:opengraph-image|twitter-image|apple-icon|icon|manifest)(?:/|$)|.*\\.[\\w]+$).*)",
  ],
};

