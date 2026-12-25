export const SITE_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://thecalculatorshouse.com").replace(/\/$/, "");

export type SocialNetwork = "x" | "facebook" | "instagram" | "linkedin" | "youtube";

/**
 * Official profiles, shown as icons in the footer. Empty until the accounts
 * exist: add `{ network: "x", url: "https://x.com/..." }` entries here.
 */
export const SOCIAL_LINKS: { network: SocialNetwork; url: string }[] = [];

export const NEWSLETTER_ACTION = httpsOnly(process.env.NEXT_PUBLIC_NEWSLETTER_ACTION);

function httpsOnly(value: string | undefined): string {
  if (!value) return "";
  try {
    return new URL(value).protocol === "https:" ? value : "";
  } catch {
    return "";
  }
}
