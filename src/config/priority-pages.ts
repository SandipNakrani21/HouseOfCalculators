import type { CountryCode } from "@/config/countries";
import type { LocaleCode } from "@/config/locales";

/**
 * The pages each language version puts first: on the homepage, in the header
 * menus and on the calculators hub. Every id is a `ContentItem` id
 * (lib/content.ts).
 *
 * This is editorial judgement about what visitors in each country need, not
 * search-volume data. Revise it from Search Console once there is enough of
 * it.
 */
export type PriorityPages = {
  /** Homepage "Popular calculators" cards: six, to fill the 3 × 2 grid. */
  cards: string[];
  /** Quick links under the homepage search; each needs a `home.chip.*` label. */
  chips: string[];
  /** Short link groups under the cards, headed by an existing dictionary key. */
  groups: { headingKey: string; ids: string[] }[];
  /** The three calculators in the header's hover menu. */
  menu: string[];
  /** The three countries in the header's hover menu, the visitor's own first. */
  menuCountries: CountryCode[];
};

/** The day the homepage and calculators hub last changed because of this list. */
export const PRIORITY_PAGES_UPDATED = "2026-12-25";

const CARDS = [
  "calculator:mortgage",
  "calculator:income-tax",
  "calculator:loan",
  "calculator:vat",
  "calculator:bmi",
  "tool:percentage",
];
const CHIPS = [
  "calculator:mortgage",
  "calculator:loan",
  "tool:percentage",
  "calculator:bmi",
  "tool:age",
  "calculator:discount",
];
const MENU = ["calculator:mortgage", "calculator:loan", "calculator:bmi"];

/** Metric markets: their own tax and pay tools first, then the shared everyday ones. */
function localPages(finance: string[], menuCountries: CountryCode[]): PriorityPages {
  return {
    cards: CARDS,
    chips: CHIPS,
    groups: [
      { headingKey: "category.calculators.finance", ids: [...finance, "calculator:auto-loan", "calculator:retirement"] },
      { headingKey: "category.calculators.everyday", ids: ["tool:date-difference", "tool:working-days", "calculator:tdee", "calculator:fuel-cost"] },
      {
        headingKey: "home.popularConverters",
        ids: ["converter:length:centimeter-inch", "converter:weight:pound-kilogram", "converter:temperature:fahrenheit-celsius", "converter:length:mile-kilometer"],
      },
    ],
    menu: ["calculator:mortgage", "calculator:loan", "calculator:income-tax"],
    menuCountries,
  };
}

const PAY = ["calculator:salary", "calculator:social-security"];

const PRIORITY_PAGES: Partial<Record<LocaleCode, PriorityPages>> = {
  "en-US": {
    cards: CARDS,
    chips: CHIPS,
    groups: [
      {
        headingKey: "category.calculators.finance",
        ids: [
          "calculator:salary",
          "calculator:auto-loan",
          "calculator:401k",
          "calculator:retirement",
          "calculator:student-loan",
        ],
      },
      {
        headingKey: "category.calculators.everyday",
        ids: [
          "tool:date-difference",
          "tool:working-days",
          "calculator:tdee",
          "calculator:tip",
          "calculator:gpa",
        ],
      },
      {
        headingKey: "home.popularConverters",
        ids: [
          "converter:length:centimeter-inch",
          "converter:weight:kilogram-pound",
          "converter:temperature:celsius-fahrenheit",
          "converter:length:kilometer-mile",
        ],
      },
    ],
    menu: MENU,
    menuCountries: ["us", "gb", "ca"],
  },
  "en-GB": {
    cards: CARDS,
    chips: CHIPS,
    groups: [
      {
        headingKey: "category.calculators.finance",
        ids: [
          "calculator:salary",
          "calculator:national-insurance",
          "calculator:stamp-duty",
          "calculator:auto-loan",
          "calculator:pension",
          "calculator:student-loan",
        ],
      },
      {
        headingKey: "category.calculators.everyday",
        ids: ["tool:date-difference", "tool:working-days", "calculator:tdee", "calculator:fuel-cost"],
      },
      {
        headingKey: "home.popularConverters",
        ids: [
          "converter:weight:kilogram-stone",
          "converter:length:centimeter-inch",
          "converter:length:mile-kilometer",
          "converter:temperature:fahrenheit-celsius",
        ],
      },
    ],
    menu: MENU,
    menuCountries: ["gb", "us", "ca"],
  },
  "de-DE": localPages([...PAY, "calculator:church-tax"], ["de", "at", "ch"]),
  "fr-FR": localPages(PAY, ["fr", "be", "ch"]),
  "es-ES": localPages(PAY, ["es", "mx", "us"]),
  "it-IT": localPages(PAY, ["it", "ch", "de"]),
  "nl-NL": localPages([...PAY, "calculator:30-percent-ruling"], ["nl", "be", "de"]),
  "pt-BR": localPages(PAY, ["br", "pt", "us"]),
  "ru-RU": localPages(PAY, ["ru", "de", "us"]),
  "tr-TR": localPages([...PAY, "calculator:severance-pay"], ["tr", "de", "us"]),
  "ja-JP": localPages(PAY, ["jp", "us", "gb"]),
  "zh-CN": localPages(PAY, ["cn", "us", "gb"]),
};

export function priorityPages(locale: LocaleCode): PriorityPages | undefined {
  return PRIORITY_PAGES[locale];
}
