import "server-only";

import { LOCALES, type LocaleCode } from "@/config/locales";
import en from "./en.json";
import de from "./de.json";
import fr from "./fr.json";
import es from "./es.json";
import it from "./it.json";
import nl from "./nl.json";
import pt from "./pt.json";
import ru from "./ru.json";
import tr from "./tr.json";
import ja from "./ja.json";
import zh from "./zh.json";

/** Date (YYYY-MM-DD) the notes were last changed. */
export const HUB_NOTES_UPDATED = "2026-12-25";

type HubNotes = { title: string; notes: Record<string, string> };

const NOTES: Partial<Record<string, HubNotes>> = { en, de, fr, es, it, nl, pt, ru, tr, ja, zh };

/** British spelling for the few words that differ. */
const BRITISH: [RegExp, string][] = [[/\bmillimeters\b/g, "millimetres"], [/\bmilliliters\b/g, "millilitres"], [/\bmeters\b/g, "metres"], [/\bamortization\b/g, "amortisation"], [/\bwrench\b/g, "spanner"], [/\btoward\b/g, "towards"]];

export function hubNote(locale: LocaleCode, path?: string): { title: string; text: string } | undefined {
  const copy = NOTES[LOCALES[locale].language];
  const text = path && copy?.notes[path.slice(path.indexOf("/", 1))];
  if (!copy || !text) return undefined;
  return { title: copy.title, text: locale === "en-GB" ? BRITISH.reduce((value, [from, to]) => value.replace(from, to), text) : text };
}
