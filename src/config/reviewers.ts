import type { LocaleCode } from "@/config/locales";

/**
 * Qualified people who have checked the content themselves and agreed to be
 * named. Empty until someone has: never add a person who did not do the
 * review, or a qualification that `profile` does not confirm.
 */
export type Reviewer = {
  name: string;
  /** As the reader should see it, e.g. "Chartered Accountant (ACCA)". */
  qualification: string;
  /** Public page that confirms who they are, e.g. a professional register. */
  profile: string;
  /** Path prefixes within the locale, e.g. "/calculators/finance". */
  covers: readonly string[];
  /** The versions they read. A UK accountant does not vouch for US pages. */
  locales: readonly LocaleCode[];
  /** ISO date of the review. */
  reviewed: string;
};

export const REVIEWERS: readonly Reviewer[] = [];

/** `path` includes the locale, e.g. `/en-gb/calculators/finance/vat`. */
export function reviewerFor(locale: LocaleCode, path: string): Reviewer | undefined {
  const page = path.slice(path.indexOf("/", 1));
  return REVIEWERS.find(
    (reviewer) => reviewer.locales.includes(locale)
      && reviewer.covers.some((prefix) => page === prefix || page.startsWith(`${prefix}/`)),
  );
}
