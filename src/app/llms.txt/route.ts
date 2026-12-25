import { DEFAULT_LOCALE } from "@/config/locales";
import { llmsResponse, llmsText } from "@/lib/llms";

export const dynamic = "force-static";

export function GET(): Response {
  return llmsResponse(llmsText(DEFAULT_LOCALE, { root: true }));
}
