import siteShareImage from "@/lib/site-share-image";

export const dynamic = "force-static";

export async function GET() {
  return siteShareImage();
}
