import type { GuideDefinition } from "@/config/guides/definitions";
import { localeFromPath } from "@/config/locales";
import { ANSWERS_UPDATED, pageAnswer } from "@/config/page-answers";
import { pageLearning } from "@/config/page-learning";

export function guideDates(guide: Pick<GuideDefinition, "published" | "reviewed">, path: string) {
  const locale = localeFromPath(path.split("/")[1] ?? "");
  const dates = [
    pageLearning(path)?.reviewed ?? guide.reviewed,
    ...(locale && pageAnswer(locale.code, path) ? [ANSWERS_UPDATED] : []),
  ];
  return {
    published: guide.published ?? guide.reviewed,
    modified: dates.sort().at(-1)!,
  };
}