const MEASUREMENT_ID = "G-2LC0N073S7";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID ?? (process.env.NODE_ENV === "production" ? MEASUREMENT_ID : "");

export const ANALYTICS_ON = /^G-[A-Z0-9]{4,}$/.test(GA_MEASUREMENT_ID);

export const GA_SESSION_COOKIE = `_ga_${GA_MEASUREMENT_ID.replace(/^G-/, "")}`;
