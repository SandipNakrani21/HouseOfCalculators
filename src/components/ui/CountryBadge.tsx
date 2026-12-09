/* eslint-disable @next/next/no-img-element -- Small same-origin decorative assets need no image optimizer. */
import type { CSSProperties } from "react";
import type { CountryCode } from "@/config/countries";

const SIZES = { sm: 20, md: 28, lg: 36, xl: 48 } as const;

export function CountryFlag({ code, pixels, className = "", loading = "lazy", style }: {
  code: CountryCode; pixels: number; className?: string;
  loading?: "eager" | "lazy"; style?: CSSProperties;
}) {
  return <img src={`/flags/${code}.${code === "es" || code === "mx" ? "webp" : "svg"}`}
    alt="" aria-hidden="true" width={pixels} height={pixels} loading={loading}
    decoding="async" className={className} style={style} />;
}

export function CountryBadge({ code, size = "sm", className = "" }: {
  code: CountryCode; size?: keyof typeof SIZES; className?: string;
}) {
  const pixels = SIZES[size];
  return <CountryFlag code={code} pixels={pixels}
    className={`inline-block shrink-0 rounded-full object-cover shadow-[0_0_0_1px_rgba(15,23,42,0.08)] ${className}`}
    style={{ width: pixels, height: pixels }} />;
}
