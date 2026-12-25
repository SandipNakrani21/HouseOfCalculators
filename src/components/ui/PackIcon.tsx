import Image from "next/image";

export type PackIconName =
  | "analytics" | "bolt" | "calculator" | "calendar" | "chart" | "coins"
  | "currency_exchange" | "facebook" | "gear" | "globe" | "graduation" | "gst"
  | "health_heart" | "heart" | "home" | "instagram" | "language_globe"
  | "linkedin" | "logo_house" | "math" | "percent" | "phone" | "search"
  | "shield_check" | "sync" | "users" | "x" | "youtube";

export function PackIcon({
  name,
  size = 48,
  className = "",
}: {
  name: PackIconName;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={`/landing/icons/${name}.svg`}
      alt=""
      aria-hidden
      width={size}
      height={size}
      unoptimized
      className={`inline-block shrink-0 ${className}`}
      style={{ width: size, height: "auto" }}
    />
  );
}
