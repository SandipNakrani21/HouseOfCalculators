import type { GuideDefinition } from "@/config/guides/definitions";
import { localeFromPath } from "@/config/locales";
import { ANSWERS_UPDATED, pageAnswer } from "@/config/page-answers";
import { pageLearning } from "@/config/page-learning";

/** Share actual editorial dates across visible copy, metadata and sitemaps. */
export function guideDates(guide: Pick<GuideDefinition, "published" | "reviewed">, path: string) {
  const locale = localeFromPath(path.split("/")[1] ?? "");
  const dates = [
    pageLearning(path)?.reviewed ?? guide.reviewed,
    // The table and questions added to this market's version of the guide.
    ...(locale && pageAnswer(locale.code, path) ? [ANSWERS_UPDATED] : []),
  ];
  return {
    published: guide.published ?? guide.reviewed,
    modified: dates.sort().at(-1)!,
  };
}