# Getting the US and UK pages indexed: action plan

Written 24 December 2026. On 14 December Google had indexed about 1,020 of the 3,654 pages in the sitemap, and had read 1,006 more without indexing them.

These steps help Google find and re-read the best pages. Nobody can promise that a page will be indexed or where it will rank. Google decides that.

The pages below were chosen by judgement (what people in each country commonly need to work out), not from search-volume figures.

## Deploy day

1. Before deploying, ask the developer to set the "last changed" dates to the deploy date if it is later than 24 December. They are `ANSWERS_UPDATED` and `PRIORITY_PAGES_UPDATED` in the code.
2. After deploying, open three pages from the lists below on the live site. Check that the new text is there.
3. In [Search Console](https://search.google.com/search-console), open **Sitemaps** and submit these three. Submitting again is fine.
   - `https://thecalculatorshouse.com/sitemap.xml`
   - `https://thecalculatorshouse.com/sitemaps/en-us.xml`
   - `https://thecalculatorshouse.com/sitemaps/en-gb.xml`
4. Ask the developer to tell Bing about the changed pages (IndexNow, see the README). This does nothing for Google.
5. Start the Day 1 list.

## Days 1 to 6: request indexing

Paste one address at a time into the search bar at the top of Search Console. Press **Test live URL**. If it says the page is available, press **Request indexing**. Do 10 a day at most, and ask once per page: repeating a request does not speed it up. If Google says you have reached the limit, continue the next day.

Every US address starts with `https://thecalculatorshouse.com/en-us` and every UK address with `https://thecalculatorshouse.com/en-gb`. Add the ending shown.

| Day 1: US | Day 2: UK |
|---|---|
| (nothing to add: the homepage) | (nothing to add: the homepage) |
| `/calculators` | `/calculators` |
| `/calculators/finance/mortgage` | `/calculators/finance/mortgage` |
| `/countries/us/income-tax` | `/countries/gb/income-tax` |
| `/countries/us/salary` | `/countries/gb/salary` |
| `/calculators/finance/loan` | `/calculators/finance/loan` |
| `/calculators/finance/auto-loan` | `/calculators/finance/auto-loan` |
| `/calculators/finance/vat` (sales tax) | `/calculators/finance/vat` |
| `/calculators/health/bmi` | `/calculators/health/bmi` |
| `/tools/number-math/percentage` | `/tools/number-math/percentage` |

| Day 3: US | Day 4: UK |
|---|---|
| `/tools/date-time/age` | `/tools/date-time/age` |
| `/tools/date-time/working-days` | `/tools/date-time/working-days` |
| `/tools/date-time/date-difference` | `/tools/date-time/date-difference` |
| `/countries/us/401k` | `/countries/gb/national-insurance` |
| `/calculators/finance/retirement` | `/countries/gb/stamp-duty` |
| `/calculators/finance/student-loan` | `/calculators/finance/pension` |
| `/calculators/health/tdee` | `/calculators/finance/student-loan` |
| `/calculators/everyday/discount` | `/calculators/health/tdee` |
| `/calculators/everyday/tip` | `/calculators/everyday/discount` |
| `/calculators/education/gpa` | `/calculators/everyday/fuel-cost` |

| Day 5: US | Day 6: UK |
|---|---|
| `/converters/length/centimeters-to-inches` | `/converters/weight/kilograms-to-stones` |
| `/converters/weight/kilograms-to-pounds` | `/converters/length/centimeters-to-inches` |
| `/converters/temperature/celsius-to-fahrenheit` | `/converters/length/miles-to-kilometers` |
| `/converters/length/kilometers-to-miles` | `/converters/temperature/fahrenheit-to-celsius` |
| `/guides/how-to-calculate/how-to-calculate-loan-payment` | `/guides/how-to-calculate/how-to-calculate-loan-payment` |
| `/guides/how-to-calculate/how-to-calculate-percentage` | `/guides/how-to-calculate/how-to-calculate-percentage` |
| `/guides/what-is/what-is-compound-interest` | `/guides/what-is/what-is-compound-interest` |

## Weeks 1 to 4: what to look at, once a week

| Week | Where in Search Console | What to look for |
|---|---|---|
| 1 | **Sitemaps** | All three say "Success" |
| 2 | **Pages**, then choose the en-us and en-gb sitemaps at the top | Write down the indexed count for each |
| 3 | **URL inspection** for the Day 1 and Day 2 pages | "Last crawl" is after deploy day |
| 4 | **Pages** again, then **Performance** filtered to `/en-us/` and `/en-gb/` | Compare with week 2; note which pages now get impressions |

Keep a simple note of the date, US indexed, UK indexed and total impressions. Reports can run several days behind.

## When to worry

- **Tell the developer the same day:** a sitemap says "Couldn't fetch", a page above tests as "not available to Google", or the report shows a sudden rise in server errors (5xx), 404s or "Excluded by noindex".
- **Look closer after 4 weeks:** most Day 1 and Day 2 pages have been read again since deploy day but still say "Crawled - currently not indexed". That points to the pages or the site's reputation, not to a sending problem.
- **Not a worry:** counts that move up and down, "Page with redirect", "Alternate page with proper canonical tag", or no change in the first two weeks.

## What will matter more than requests

Links and mentions from other sites, a named qualified reviewer for tax and health pages, and official brand profiles. Code cannot supply these. Avoid adding many new pages until more of the current ones are indexed.
