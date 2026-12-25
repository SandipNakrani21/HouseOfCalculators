import { OPERATOR } from "@/config/legal/definitions";
import { absoluteUrl } from "@/lib/routes";

export const dynamic = "force-static";

const VALID_DAYS = 180;

export function GET() {
  if (!OPERATOR.email) return new Response("Not found", { status: 404 });

  const expires = new Date(Date.now() + VALID_DAYS * 24 * 60 * 60 * 1000).toISOString();
  const body = [
    `Contact: mailto:${OPERATOR.email}`,
    `Expires: ${expires}`,
    "Preferred-Languages: en",
    `Canonical: ${absoluteUrl("/.well-known/security.txt")}`,
    `Policy: ${absoluteUrl("/en-us/terms")}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
