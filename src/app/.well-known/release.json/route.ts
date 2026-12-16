/** Public, non-sensitive marker for verifying which release the CDN serves. */
export const dynamic = "force-static";
export function GET() {
  const commit = process.env.CALCULATOR_BUILD_COMMIT || null;
  const builtAt = process.env.CALCULATOR_BUILD_TIME || null;
  return Response.json({
    release: commit && builtAt ? `${commit.slice(0, 12)}-${builtAt}` : "development-unversioned",
    commit,
    builtAt,
    sourceModified: ["true", "false"].includes(process.env.CALCULATOR_BUILD_DIRTY ?? "")
      ? process.env.CALCULATOR_BUILD_DIRTY === "true"
      : null,
  });
}
