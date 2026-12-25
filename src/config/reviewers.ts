import type { LocaleCode } from "@/config/locales";

export type Reviewer = {
  name: string;
  qualification: string;
  profile: string;
  covers: readonly string[];
  locales: readonly LocaleCode[];
  reviewed: string;
};

export const REVIEWERS: readonly Reviewer[] = [];

export function reviewerFor(locale: LocaleCode, path: string): Reviewer | undefined {
  const page = path.slice(path.indexOf("/", 1));
  return REVIEWERS.find(
    (reviewer) => reviewer.locales.includes(locale)
      && reviewer.covers.some((prefix) => page === prefix || page.startsWith(`${prefix}/`)),
  );
}
