# Indexing findings: what to change on the site

Written 25 December 2026. This adds to [INDEXING-ACTION-PLAN.md](INDEXING-ACTION-PLAN.md), which covers deploy day and Search Console.

**In short:** Google can reach every page checked, so access is not the problem. The weak point is that many pages say nearly the same thing, mostly the country tools and converter pairs. Write original text for the most important pages first.

Nobody can promise that these changes get a page indexed or ranked.

## How to read this

- **Measured:** counted in the local build of 25 December (build `lnUHlg8fdhFm3s1lHiQee`), for en-us, de-de and ja-jp. This is not the live site.
- **Judgement:** my opinion about what will help. The order of the list is judgement too.
- **Own text:** the share of a page's short word sequences (5 words, or 8 characters in Japanese) found on no other page in the same language. Numbers are ignored. It is a comparison tool, not a Google score.
- **Match:** how much two pages overlap by the same method. 1.00 means the same text.

Which page types Google left out is not known: the exported list of 1,000 addresses is no longer on this PC.

## No fault found (measured)

| Check | en-us | de-de | ja-jp |
|---|---:|---:|---:|
| Pages in the sitemap | 307 | 304 | 304 |
| Missing, noindex, or wrong canonical | 0 | 0 | 0 |
| Repeated titles | 0 | 0 | 0 |
| Most clicks from the homepage | 3 | 3 | 3 |
| Pages linked from fewer than 3 page bodies | 1 | 1 | 1 |

The one page with few links is `/guides/formulas`, with 2 (finding 7).

## Findings, most useful first

### 1. The US and UK country tools have no written text of their own

**Measured**
- Written answers exist for **0 of 81** country tools in en-us and 0 of 81 in en-gb. Across all 12 languages it is 31 of 972. The other tools show only an answer built from a template.
- In en-us, half of the country tools have 12% own text or less. Income tax tools: 4%. `/countries/us/income-tax`: 5%.
- Tools with written text do better. In de-de the middle value is 25% with it and 14% without. In ja-jp it is 25% and 8%.

**Change:** in `src/config/page-answers/en-us.json`, add entries for `/countries/us/income-tax`, `salary`, `401k`, `social-security`, `social-security-benefit` and `capital-gains`. In `en-gb.json`, do the same for the UK tools, starting with `income-tax`, `salary`, `national-insurance` and `stamp-duty`. Fill in `answer`, `method` and `faq`. No code change is needed.

**Risk:** medium. Wrong tax statements would do harm, so use official sources and have an expert check them.

### 2. Tools for the same country repeat each other

**Measured**

| Pair | en-us | de-de | ja-jp |
|---|---:|---:|---:|
| Canada: CPP and EI | 0.76 | 0.78 | 0.83 |
| Italy: income tax and salary | 0.67 | 0.69 | 0.74 |
| Spain: income tax and salary | 0.63 | 0.65 | 0.72 |

- On the two Italian pages in en-us, all 310 words of "How is this calculated?" are the same.
- On the Canadian pages, one long "Scope" text appears in four places per page, and it is the same text on both pages.

**Change**
- `src/config/calculators/provenance.ts`, line 16: give `cpp` and `ei` their own scope keys instead of the shared `review.scope.canadaContributions`. Add both texts to `src/lib/i18n/dictionaries/*.json`.
- `src/components/calculator/CalculatorPageBody.tsx`: show the full scope text once. Drop the `review-scope` question from the FAQ. The code already does this on pages that have a written FAQ.
- For income tax and salary, write a different `method` for each: yearly tax on one, monthly take-home pay on the other.

**Risk:** low to medium. The limits of each tool must stay visible once. Do not merge the pages or point one canonical at the other: they answer different questions.

### 3. Converter pairs are the deepest pages, with few outside links

**Measured**
- There are 61 pairs per language, 732 in all, or 20% of the sitemap. Half of them or more are 3 clicks from the homepage.
- Only 7 of 61 in en-us, and 4 of 61 in de-de and ja-jp, have a link from outside their own converter category.
- 30 of the 61 are linked from only 3 or 4 page bodies.
- The converters page links to only 4 pairs.

**Change:** in `src/app/[locale]/converters/page.tsx`, use the `groups` option of `ListingPage`, with one group per converter and its `featuredPairs` as links. Every pair is then at most 2 clicks away and gains one link.

**Risk:** low. The page gets longer, so check it on a phone.

### 4. Some converter pairs are close copies

**Measured**
- Litres to US gallons and litres to imperial gallons match at 0.65 (en-us), 0.67 (de-de) and 0.79 (ja-jp).
- Pairs that match another page at 0.60 or more: 4 of 61 in en-us and de-de, 38 of 61 in ja-jp. Scores in Japanese run higher because characters are counted, so do not compare languages directly.
- None of the 61 pairs has a written entry. Only 6 can show the extra note in `PairContext.tsx`, and that note is shared by each category.

**Change:** add written entries for about 10 common pairs to `src/config/page-answers/<language>.json`, for example `/converters/weight/kilograms-to-pounds`. Say when people use the conversion, a quick way to do it in the head, and a common mistake. Start with the two gallon pairs and the two mpg pairs.

**Risk:** low. Do not fill all 61 with the same sentence using different unit names, because that adds more repetition.

### 5. Ten languages do not put their own country's tools on the homepage

**Measured**
- The en-us homepage body links to 60 pages in the sitemap. The de-de and ja-jp homepages link to 44.
- The German homepage does not link to German income tax or salary, and the Japanese one does not link to the Japanese versions. Those pages are 2 clicks away. In en-us they are 1 click away.
- `src/config/priority-pages.ts` has lists for en-US and en-GB only.

**Change:** add lists for the other ten languages in that file. Put local income tax and salary first where they exist. Brazil, Turkey, China and Mexico use `income-tax` for both. The labels checked for the homepage already exist in all the languages; check any new quick link.

**Risk:** low. The header menu and the calculators page use the same list, so check those too.

### 6. Nearly every page has the same "last changed" date

**Measured**
- 254 of 307 en-us pages, and 249 of 304 in de-de and ja-jp, say 24 December 2026.
- 25 to 26 pages per language have no date. They are section and category pages.
- One setting, `ANSWERS_UPDATED`, dates almost all of them.

**Judgement:** one shared date is fair for this release, because the pages did change. If it moves on every small edit, Google may stop trusting the dates.

**Change:** after this release, add an optional `updated` date to each entry in `src/config/page-answers`, and read it in `answersUpdated()` in `index.ts`. In `src/lib/sitemap.ts`, give section and category pages a date when their list really changes.

**Risk:** low. Never use the build date.

### 7. Category pages are thin

**Measured**
- 20 section, category and country pages in en-us have fewer than 150 words. In de-de it is 21.
- The thinnest is `/guides/formulas`: 65 words in en-us and 48 in de-de, with one guide on it.

**Change:** add short, useful text by address in `src/config/page-learning.ts`. `ListingPage` already shows it. Explain which tool to choose and why. For `/guides/formulas`, add real formula guides later, or move its one guide to another category with a permanent redirect.

**Risk:** low for text. Medium for moving the guide, because its address changes.

### 8. More than a quarter of the sitemap is country tools, mostly for other countries

**Measured**
- 972 of 3,654 pages (27%) are country tools. In en-us and de-de, 75 of 81 are for another country. In ja-jp it is 78 of 81.
- 38 of 81 in en-us have less than 10% own text. In de-de it is 32, and in ja-jp 41.

**Judgement:** these may be taking Google's attention away from better pages, but this is not proven. Do not hide or delete them now.

**Change:** in `src/lib/sitemap.ts` and `src/app/sitemaps/[file]/route.ts`, split each language's sitemap by type: country tools, converters and the rest. Search Console can then show how many of each type are indexed. This only helps you measure. Decide 6 to 8 weeks after publishing, using those numbers.

**Risk:** low for the split. High for removing pages, so do not do that without data.

## Small fix

In the seven translated languages checked, five salary pages (Australia, Canada, India, UK and US) link to a student loan page that is set to noindex. In `CalculatorPageBody.tsx`, leave out related tools that are not offered in the page's language (`calculatorLocales` in `src/lib/seo.ts`). The effect will be small.

## Suggested order

1. **Before publishing, if time allows:** findings 3 and 5 and the small fix. They are quick and low risk.
2. **Next:** finding 1, then 2 and 4, a few pages at a time with checked facts.
3. **Later:** findings 6, 7 and 8.

Do not delay publishing for these. Most of the pages Google left out were last read in October or November, so it has not yet seen the newer work.
