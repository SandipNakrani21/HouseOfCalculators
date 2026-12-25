"use client";

import { Globe } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { Select, type SelectOption } from "@/components/ui/Select";
import { LOCALES, type LocaleCode } from "@/config/locales";
import { useLocale } from "@/lib/locale-context";
import { storeLocale } from "@/lib/preferences";
import { swapLocale } from "@/lib/routes";

export function localeOptions(ready: LocaleCode[]): SelectOption<LocaleCode>[] {
  return ready.map((code) => ({
    value: code,
    label: LOCALES[code].native,
    hint: LOCALES[code].code,
    lang: LOCALES[code].language,
    dir: LOCALES[code].dir,
  }));
}

export function LocaleSelector({
  ready,
  size = "md",
  compact = false,
}: {
  ready: LocaleCode[];
  size?: "sm" | "md" | "lg" | "xl";
  compact?: boolean;
}) {
  const { t, localeCode } = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const choose = (next: LocaleCode) => {
    if (next === localeCode) return;
    storeLocale(next);
    router.push(swapLocale(pathname, next) + window.location.search + window.location.hash);
  };

  return (
    <Select
      variant="pill"
      size={size}
      align="end"
      menuWidth={220}
      label={t("header.language")}
      value={localeCode}
      onChange={choose}
      options={localeOptions(ready)}
      trigger={(selected) => (
        <>
          <Globe aria-hidden className={`h-4 w-4 shrink-0 text-primary ${size === "xl" ? "xl:h-5 xl:w-5" : ""}`} />
          <span
            className={`hidden whitespace-nowrap font-semibold text-heading sm:inline ${compact ? "xl:hidden!" : ""}`}
          >
            {selected?.label}
          </span>
        </>
      )}
    />
  );
}
