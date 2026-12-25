/* eslint-disable @next/next/no-img-element -- the small standalone mark is served as supplied */

import Image from "next/image";

const LOGO = { width: 836, height: 240 };

export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return <img src="/brand/mark.png" alt="" width={96} height={96} loading="lazy" decoding="async" className={`shrink-0 ${className}`} />;
}

export function Logo({
  name,
  onDark = false,
  large = false,
  priority = false,
  className = "",
}: {
  name: string;
  onDark?: boolean;
  large?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={onDark ? "/brand/logo-on-dark.webp" : "/brand/logo.webp"}
      alt={name}
      width={LOGO.width}
      height={LOGO.height}
      sizes={large ? "(min-width: 640px) 14.805rem, 10.45rem" : "8.71rem"}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`block aspect-[836/240] w-auto ${large ? "h-12 sm:h-[4.25rem]" : "h-10"} ${className}`}
    />
  );
}
