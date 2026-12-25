import type { LanguageCode } from "@/config/languages";

const FAMILY: Partial<Record<LanguageCode, string>> = {
  ja: "Noto Sans JP",
  zh: "Noto Sans SC",
};

export async function ogFont(language: LanguageCode, text: string): Promise<{ name: string; data: ArrayBuffer } | null> {
  const family = FAMILY[language] ?? "Noto Sans";
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@700&text=${encodeURIComponent(text)}`,
        { cache: "force-cache" },
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const response = await fetch(url, { cache: "force-cache" });
    if (!response.ok) return null;
    return { name: family, data: await response.arrayBuffer() };
  } catch {
    return null;
  }
}
