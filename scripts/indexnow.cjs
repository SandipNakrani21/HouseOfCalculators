/* eslint-disable @typescript-eslint/no-require-imports -- Plain Node script, run directly. */
/*
 * IndexNow: tells Bing and the other engines that support it (not Google)
 * which pages changed. Pages come from the site's own sitemaps, chosen by
 * their lastmod date.
 *
 *   npm run indexnow -- 2026-12-24                       dry run: count and sample
 *   npm run indexnow -- 2026-12-24 --locale=en-us        one language only
 *   npm run indexnow -- 2026-12-24 --origin=http://localhost:3000   read a local copy
 *   npm run indexnow -- 2026-12-24 --send                submit, after a deploy
 *
 * Nothing is submitted without --send. The key in public/<key>.txt is public
 * by design: it only proves that whoever submits controls the site.
 */
const { readdirSync, readFileSync } = require("node:fs");
const { join } = require("node:path");

const SITE = "https://thecalculatorshouse.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";
/** The most URLs the protocol accepts in one request. */
const BATCH = 10_000;
const PUBLIC_DIR = join(__dirname, "..", "public");

function options(argv) {
  const parsed = { origin: SITE, send: false };
  for (const arg of argv) {
    if (arg === "--send") parsed.send = true;
    else if (arg.startsWith("--origin=")) parsed.origin = new URL(arg.slice(9)).origin;
    else if (arg.startsWith("--locale=")) parsed.locale = arg.slice(9).toLowerCase();
    else if (/^\d{4}-\d{2}-\d{2}$/.test(arg) && !Number.isNaN(Date.parse(arg))) parsed.since = arg;
    else throw new Error(`Unknown argument: ${arg}`);
  }
  if (!parsed.since) throw new Error("Give a date, e.g. npm run indexnow -- 2026-12-24");
  if (parsed.send && parsed.origin !== SITE) throw new Error(`--send only works with the live site (${SITE}).`);
  return parsed;
}

function readKey() {
  const files = readdirSync(PUBLIC_DIR).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
  if (files.length !== 1) throw new Error(`Expected one IndexNow key file in public/, found ${files.length}.`);
  const key = files[0].slice(0, -4);
  if (readFileSync(join(PUBLIC_DIR, files[0]), "utf8").trim() !== key) throw new Error(`${files[0]} must contain its own name.`);
  return key;
}

async function getText(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}

const locOf = (block) => block.match(/<loc>([^<]+)<\/loc>/)?.[1].replace(/&amp;/g, "&");

async function changedUrls({ origin, since, locale }) {
  const index = await getText(`${origin}/sitemap.xml`);
  let sitemaps = (index.match(/<sitemap>[\s\S]*?<\/sitemap>/g) ?? []).map((block) => new URL(locOf(block)).pathname);
  if (locale) sitemaps = sitemaps.filter((path) => path === `/sitemaps/${locale}.xml`);
  if (!sitemaps.length) throw new Error(locale ? `No sitemap for ${locale}.` : "The sitemap index lists no sitemaps.");

  const urls = new Set();
  for (const path of sitemaps) {
    const xml = await getText(origin + path);
    for (const block of xml.match(/<url>[\s\S]*?<\/url>/g) ?? []) {
      const loc = locOf(block);
      const modified = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1].slice(0, 10);
      if (loc && modified && modified >= since && new URL(loc).origin === SITE) urls.add(loc);
    }
  }
  return [...urls];
}

async function submit(urls, key) {
  const keyLocation = `${SITE}/${key}.txt`;
  if ((await getText(keyLocation)).trim() !== key) throw new Error(`${keyLocation} is not live yet. Deploy first.`);
  for (let start = 0; start < urls.length; start += BATCH) {
    const urlList = urls.slice(start, start + BATCH);
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation, urlList }),
      signal: AbortSignal.timeout(60_000),
    });
    if (!response.ok) throw new Error(`IndexNow answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
    console.log(`Submitted ${urlList.length} URLs (${response.status}).`);
  }
}

async function main() {
  const chosen = options(process.argv.slice(2));
  const key = readKey();
  const urls = await changedUrls(chosen);
  console.log(`${urls.length} URLs changed on or after ${chosen.since} (read from ${chosen.origin}).`);
  for (const url of urls.slice(0, 10)) console.log(`  ${url}`);
  if (urls.length > 10) console.log(`  ... and ${urls.length - 10} more`);
  if (!chosen.send) console.log("Dry run: nothing was submitted. Add --send after the changes are live.");
  else if (urls.length) await submit(urls, key);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
