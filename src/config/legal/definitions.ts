import { ANALYTICS_ON, GA_SESSION_COOKIE } from "@/config/analytics";
import { CONSENT_COOKIE, COUNTRY_COOKIE, LOCALE_COOKIE } from "@/lib/preferences";

export const LEGAL_SLUGS = [
  "privacy",
  "terms",
  "cookies",
  "contact",
  "about",
  "disclaimer",
  "editorial-policy",
] as const;

export type LegalSlug = (typeof LEGAL_SLUGS)[number];

export type LegalSection = {
  id?: string;
  titleKey: string;
  body: string[];
  bullets?: string[];
  links?: { labelKey: string; href: string }[];
};

export type LegalPage = {
  slug: LegalSlug;
  icon: string;
  titleKey: string;
  descKey: string;
  introKey: string;
  sections: LegalSection[];
  updated: string;
};

export const OPERATOR: {
  entity: string | null;
  email: string | null;
  jurisdiction: string | null;
} = {
  entity: "Sandip Patel",
  email: "support@thecalculatorshouse.com",
  jurisdiction: "Gujarat, India",
};

export const OPERATOR_ENTITY_TYPE: "Person" | "Organization" = "Person";

export const OPERATOR_PROFILE_URLS: string[] = [];

export function missingOperatorDetails(): (keyof typeof OPERATOR)[] {
  return (Object.keys(OPERATOR) as (keyof typeof OPERATOR)[]).filter(
    (field) => field !== "email" && !OPERATOR[field],
  );
}

export function legalParams(): Record<string, string> {
  return {
    localeCookie: LOCALE_COOKIE,
    countryCookie: COUNTRY_COOKIE,
    consentCookie: CONSENT_COOKIE,
    analyticsCookie: GA_SESSION_COOKIE,
    entity: OPERATOR.entity ?? "[ENTITY NAME]",
    email: OPERATOR.email ?? "",
    jurisdiction: OPERATOR.jurisdiction ?? "[JURISDICTION]",
  };
}

const GOOGLE_PRIVACY = "https://business.safety.google/privacy/";
const ALL_ABOUT_COOKIES = "https://www.allaboutcookies.org";
const GA_OPTOUT = "https://tools.google.com/dlpage/gaoptout";

const whenAnalytics = (section: LegalSection): LegalSection[] => (ANALYTICS_ON ? [section] : []);

const privacy: LegalPage = {
  slug: "privacy",
  icon: "🔒",
  titleKey: "legal.privacy.title",
  descKey: "legal.privacy.desc",
  introKey: "legal.privacy.intro",
  updated: "2026-12-25",
  sections: [
    {
      titleKey: "legal.privacy.summary.title",
      body: [],
      bullets: [
        "legal.privacy.summary.b1",
        "legal.cookies.own.b1",
        "legal.cookies.own.b2",
        ...(ANALYTICS_ON ? ["legal.cookies.analytics.1"] : []),
      ],
    },
    {
      titleKey: "legal.privacy.stored.title",
      body: ["legal.privacy.stored.2"],
      bullets: ["legal.privacy.stored.b1", "legal.privacy.stored.b2"],
    },
    {
      titleKey: "legal.privacy.notCollected.title",
      body: ["legal.privacy.notCollected.1"],
      bullets: [
        "legal.privacy.notCollected.b1",
        "legal.privacy.notCollected.b2",
        "legal.privacy.notCollected.b3",
      ],
    },
    ...whenAnalytics({
      titleKey: "legal.privacy.analytics.title",
      body: ["legal.privacy.analytics.1", "legal.privacy.analytics.2", "legal.privacy.analytics.3"],
      links: [
        { labelKey: "legal.link.googlePrivacy", href: GOOGLE_PRIVACY },
        { labelKey: "legal.link.gaOptout", href: GA_OPTOUT },
      ],
    }),
    {
      titleKey: "legal.privacy.hosting.title",
      body: ["legal.privacy.hosting.1", "legal.privacy.hosting.2"],
    },
    {
      titleKey: "legal.privacy.rights.title",
      body: ["legal.privacy.rights.1"],
      bullets: [
        "legal.privacy.rights.b1",
        "legal.privacy.rights.b3",
      ],
    },
    {
      titleKey: "legal.privacy.children.title",
      body: ["legal.privacy.children.1"],
    },
    {
      titleKey: "legal.privacy.changes.title",
      body: [ANALYTICS_ON ? "legal.privacy.changes.withAnalytics" : "legal.privacy.changes.1"],
    },
    {
      titleKey: "legal.privacy.contact.title",
      body: ["legal.privacy.contact.1", "legal.contact.emailHandling"],
    },
  ],
};

const cookies: LegalPage = {
  slug: "cookies",
  icon: "🍪",
  titleKey: "legal.cookies.title",
  descKey: "legal.cookies.desc",
  introKey: "legal.cookies.intro",
  updated: "2026-12-25",
  sections: [
    {
      titleKey: "legal.cookies.own.title",
      body: [ANALYTICS_ON ? "legal.cookies.noTracking.withAnalytics" : "legal.cookies.noTracking.1"],
      bullets: ["legal.cookies.own.b1", "legal.cookies.own.b2", ...(ANALYTICS_ON ? ["legal.cookies.own.b3"] : [])],
    },
    ...whenAnalytics({
      titleKey: "legal.cookies.analytics.title",
      body: ["legal.cookies.analytics.1"],
      bullets: ["legal.cookies.analytics.b1", "legal.cookies.analytics.b2"],
      links: [{ labelKey: "legal.link.gaOptout", href: GA_OPTOUT }],
    }),
    {
      titleKey: "legal.cookies.noTracking.title",
      body: [ANALYTICS_ON ? "legal.cookies.noTracking.withAnalytics" : "legal.cookies.noTracking.1"],
    },
    {
      titleKey: "legal.cookies.control.title",
      body: ["legal.cookies.control.1"],
      links: [{ labelKey: "legal.link.allAboutCookies", href: ALL_ABOUT_COOKIES }],
    },
    {
      titleKey: "legal.cookies.changes.title",
      body: ["legal.cookies.changes.1"],
    },
  ],
};

const terms: LegalPage = {
  slug: "terms",
  icon: "📜",
  titleKey: "legal.terms.title",
  descKey: "legal.terms.desc",
  introKey: "legal.terms.intro",
  updated: "2026-10-25",
  sections: [
    {
      titleKey: "legal.terms.accept.title",
      body: ["legal.terms.accept.1"],
    },
    {
      titleKey: "legal.terms.notAdvice.title",
      body: [
        "legal.terms.notAdvice.1",
        "legal.terms.notAdvice.2",
        "legal.terms.notAdvice.3",
      ],
      links: [{ labelKey: "legal.disclaimer.title", href: "/disclaimer" }],
    },
    {
      titleKey: "legal.terms.accuracy.title",
      body: [
        "legal.terms.accuracy.1",
        "legal.terms.accuracy.2",
        "legal.terms.accuracy.3",
      ],
      links: [{ labelKey: "legal.editorial.title", href: "/editorial-policy" }],
    },
    {
      titleKey: "legal.terms.use.title",
      body: ["legal.terms.use.1"],
      bullets: [
        "legal.terms.use.b1",
        "legal.terms.use.b2",
        "legal.terms.use.b3",
      ],
    },
    {
      titleKey: "legal.terms.ip.title",
      body: ["legal.terms.ip.1", "legal.terms.ip.2"],
    },
    {
      titleKey: "legal.terms.links.title",
      body: ["legal.terms.links.1"],
    },
    {
      titleKey: "legal.terms.availability.title",
      body: ["legal.terms.availability.1"],
    },
    {
      titleKey: "legal.terms.liability.title",
      body: ["legal.terms.liability.1", "legal.terms.liability.2"],
    },
    {
      titleKey: "legal.terms.law.title",
      body: ["legal.terms.law.1"],
    },
    {
      titleKey: "legal.terms.changes.title",
      body: ["legal.terms.changes.1"],
    },
  ],
};

const contact: LegalPage = {
  slug: "contact",
  icon: "✉️",
  titleKey: "legal.contact.title",
  descKey: "legal.contact.desc",
  introKey: "legal.contact.intro",
  updated: "2026-10-24",
  sections: [
    {
      titleKey: "legal.contact.reach.title",
      body: ["legal.contact.reach.1", "legal.contact.reach.2", "legal.contact.emailHandling"],
    },
    {
      titleKey: "legal.contact.errors.title",
      body: ["legal.contact.errors.1"],
      bullets: [
        "legal.contact.errors.b1",
        "legal.contact.errors.b2",
        "legal.contact.errors.b3",
      ],
    },
    {
      titleKey: "legal.contact.cannot.title",
      body: ["legal.contact.cannot.1"],
    },
    {
      titleKey: "legal.contact.privacy.title",
      body: ["legal.contact.privacy.1"],
    },
  ],
};

const about: LegalPage = {
  slug: "about",
  icon: "🏛️",
  titleKey: "legal.about.title",
  descKey: "legal.about.desc",
  introKey: "legal.about.intro",
  updated: "2026-12-25",
  sections: [
    {
      titleKey: "legal.about.what.title",
      body: ["legal.about.what.1", "legal.about.what.2"],
    },
    {
        id: "how-we-check",
        titleKey: "legal.about.built.title",
      body: ["legal.about.built.1", "legal.about.built.2"],
      links: [{ labelKey: "legal.editorial.title", href: "/editorial-policy" }],
    },
    {
        id: "corrections",
        titleKey: "legal.about.numbers.title",
      body: ["legal.about.numbers.1", "legal.about.numbers.2"],
    },
    {
      titleKey: "legal.about.languages.title",
      body: ["legal.about.languages.1", "legal.about.languages.2"],
    },
    {
      titleKey: "legal.about.funding.title",
      body: ["legal.about.funding.1", "legal.about.funding.2"],
    },
    {
      titleKey: "legal.about.not.title",
      body: ["legal.about.not.1"],
      links: [{ labelKey: "legal.disclaimer.title", href: "/disclaimer" }],
    },
  ],
};

const disclaimer: LegalPage = {
  slug: "disclaimer",
  icon: "⚠️",
  titleKey: "legal.disclaimer.title",
  descKey: "legal.disclaimer.desc",
  introKey: "legal.disclaimer.intro",
  updated: "2026-12-25",
  sections: [
    {
      titleKey: "legal.disclaimer.estimates.title",
      body: ["legal.disclaimer.estimates.1", "legal.disclaimer.estimates.2"],
    },
    {
      titleKey: "legal.disclaimer.advice.title",
      body: ["legal.disclaimer.advice.1", "legal.disclaimer.advice.2"],
    },
    {
      titleKey: "legal.disclaimer.country.title",
      body: ["legal.disclaimer.country.1", "legal.disclaimer.country.2"],
    },
    {
      titleKey: "legal.disclaimer.health.title",
      body: ["legal.disclaimer.health.1"],
    },
    {
      titleKey: "legal.disclaimer.rights.title",
      body: ["legal.disclaimer.rights.1", "legal.disclaimer.rights.2"],
      links: [
        { labelKey: "legal.about.title", href: "/about" },
        { labelKey: "legal.contact.title", href: "/contact" },
        { labelKey: "legal.terms.title", href: "/terms" },
        { labelKey: "legal.editorial.title", href: "/editorial-policy" },
      ],
    },
  ],
};

const editorialPolicy: LegalPage = {
  slug: "editorial-policy",
  icon: "📝",
  titleKey: "legal.editorial.title",
  descKey: "legal.editorial.desc",
  introKey: "legal.editorial.intro",
  updated: "2026-12-25",
  sections: [
    {
      titleKey: "legal.editorial.who.title",
      body: ["legal.editorial.who.1", "legal.editorial.who.2"],
    },
    {
      titleKey: "legal.editorial.sources.title",
      body: ["legal.editorial.sources.1", "legal.editorial.sources.2"],
    },
    {
      titleKey: "legal.editorial.checks.title",
      body: ["legal.editorial.checks.1", "legal.editorial.checks.2"],
    },
    {
      titleKey: "legal.editorial.updates.title",
      body: ["legal.editorial.updates.1"],
    },
    {
      titleKey: "legal.editorial.corrections.title",
      body: ["legal.editorial.corrections.1"],
    },
    {
      titleKey: "legal.editorial.independence.title",
      body: ["legal.editorial.independence.1", "legal.editorial.independence.2"],
      links: [
        { labelKey: "legal.about.title", href: "/about" },
        { labelKey: "legal.contact.title", href: "/contact" },
        { labelKey: "legal.terms.title", href: "/terms" },
        { labelKey: "legal.disclaimer.title", href: "/disclaimer" },
      ],
    },
  ],
};

export const LEGAL_PAGES: LegalPage[] = [privacy, terms, cookies, contact, about, disclaimer, editorialPolicy];

export function getLegalPage(slug: string): LegalPage | undefined {
  return LEGAL_PAGES.find((page) => page.slug === slug);
}
