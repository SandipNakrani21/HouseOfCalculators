import { LOCALES, localeFromPath } from "@/config/locales";
import { llmsText } from "@/lib/llms";
import { absoluteUrl, localeHome } from "@/lib/routes";
import { readyLocales } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() { return readyLocales().map(code => ({ locale: LOCALES[code].path })); }
export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const locale = localeFromPath((await params).locale);
  if (!locale || !readyLocales().includes(locale.code)) return new Response("Not found", { status: 404 });
  return new Response(llmsText(locale.code), { headers: {
    "Content-Type": "text/markdown; charset=utf-8",
    "Cache-Control": "private, no-store",
    "Link": "<" + absoluteUrl(localeHome(locale.code)) + '>; rel="canonical"',
    "Vary": "Accept, Accept-Language, Cookie",
    "Content-Location": "/" + locale.path + "/index.md",
  } });
}
