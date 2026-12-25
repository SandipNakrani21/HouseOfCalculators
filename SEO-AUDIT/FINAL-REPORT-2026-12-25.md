# Final report: SEO, AEO and GEO

25 December 2026. Last production build on this PC. **Nothing is committed, pushed or published.** The live site is still the version published this morning.

"Before" is that published version. Scores are out of 100 and totals are plain averages. **Count** = counted by script on all 3,678 pages (3,654 before). **Tool** = Lighthouse. **Judged** = an estimate from evidence. None of these are Google scores.

## SEO: 76 before, 76 after (US English)

| Criterion | Before | After | Basis | Remaining work |
|---|---:|---:|---|---|
| Shows up in searches | 10 | 10 | Judged | Publish, then time |
| Brand known on other sites | 20 | 20 | Judged | Real mentions |
| Pages indexed by Google | 28 | 28 | Search Console, 14 December | Publish, check the sitemaps |
| US and UK pages differ | 90 | 90 | Judged | - |
| Server speed | 90 | 90 | Judged, live site | - |
| Enough content | 100 | 100 | Count | - |
| Titles | 100 | 100 | Count | - |
| Descriptions | 100 | 100 | Count (99.4 in US English: 2 are slightly long) | Shorten 2 |
| Pages open and work | 100 | 100 | Count | - |
| Headings | 100 | 100 | Count | - |
| Language setup | 100 | 100 | Count | - |

## AEO: 98 before, 98 after

| Criterion | Before | After | Basis | Remaining work |
|---|---:|---:|---|---|
| Worked examples | 92 | 92 | Count; the other 19 pages have one in the quick answer or a table | - |
| Structured data | 95 | 95 | Judged; 10,527 blocks valid, 8,610 FAQ items match the visible text | Google's Rich Results Test |
| Answer at the top | 100 | 100 | Count | - |
| FAQs | 100 (99.6) | 100 | Count | - |
| Question headings | 100 | 100 | Count | - |
| Tables | 100 | 100 | Count | - |
| Review or update date | 100 | 100 | Count | - |

## GEO: 65 before, 65 after

| Criterion | Before | After | Basis | Remaining work |
|---|---:|---:|---|---|
| Official brand profiles | 0 | 0 | Checked | Create them |
| Mentions on other sites | 0 | 0 | Checked | Outreach |
| Named expert | 50 | 50 | Judged | A real reviewer |
| Images and video | 85 | 85 | Judged; charts on 94% of content pages, video on 11 to 13 pages per language | - |
| AI tools can read the site | 85 | 85 | Live test; two training crawlers get error 429 | Hostinger |
| Easy to quote | 97 | 97 | Count | - |
| Links to sources | 100 | 100 | Count | - |
| Clear structure | 100 | 100 | Count | - |

## All 16 categories

| Category | Before | After | What changed |
|---|---:|---:|---|
| Technical SEO | 97 | 97 | Pages can have their own dates; the main script no longer blocks |
| On-page SEO | 98 | 98 | Clearer descriptions; general language labels (de, fr and others) |
| Content SEO | 90 | 95 | Category text 70 to 100; own text on country tools |
| E-E-A-T (judged) | 66 | 68 | Disclaimer and Editorial Policy pages |
| Structured data (judged) | 95 | 95 | Guide author and policy page dates added |
| International SEO | 97 | 97 | - |
| Images and video | 94 | 94 | - |
| Off-page SEO (judged) | 7 | 7 | - |
| AEO | 98 | 98 | More FAQs |
| GEO | 65 | 65 | - |
| AI agent readiness (tool) | 100 | 100 | - |
| Desktop speed (tool) | 100 | 100 | 3 pages |
| Phone speed (tool) | 99 | 100 | 8 pages: seven at 100, one at 98 |
| Accessibility (tool) | 100 | 100 | Search labels and keyboard focus improved |
| Security | 95 | 95 | 0 known vulnerabilities |
| **Overall** | **87** | **87** | 86.7 to 87.3 |

## Independent scores from the SEO plugin reviewers

They judged the build before the last wording fixes, from measurements and 16 sample pages, and are stricter on quality.

| Reviewer | Score | Parts |
|---|---:|---|
| Technical SEO | 94 | Crawlability 97, indexability 97, URLs 94, security 92, mobile 95, speed 98, structured data 94, rendering 96, international 95, IndexNow 80 |
| AEO | 89 | Direct answers 92, question headings 82, FAQs 93, tables 95, examples 92, structured data 90, dates 85, voice-style reading 80 |
| GEO | 70 | Easy to quote 86, structure 90, media 65, authority 30, technical access 88, clear identity 62 |
| Content | 68 | Helpfulness 78, depth 70, originality 50, readability 64, answer first 78, FAQs 66, examples 72 |
| E-E-A-T | 41 | Experience 25, expertise 55, authority 12, trust 72 |

The gap is real: my method mostly counts whether something is on the page, and the reviewers judge how good it is.

## What was done in sections 1 to 3

- Old cookie notice restored on phones.
- All category pages now have at least 150 words in all 12 languages.
- Original text for country tools in US and UK English. Own text (US English, middle value) went from 19% to 31%, and pages under 10% from 33 to 0. In the other languages it is still about 20%.
- VAT calculator: 4 questions instead of 1, in 12 languages. Nine more common questions answered in English.
- Disclaimer and Editorial Policy pages in 12 languages, linked from the About and Terms text.
- Tool count for China and Brazil corrected on the country list.
- Wording fixed after the reviews: salary description, "three things" on the US salary page, an unanswered question about states, and the "exact factor" claim.

Left out on purpose: less JavaScript on phones (a first attempt moved content out of the main HTML and made calculators jump).

## Design check

| Check | Result |
|---|---|
| Animation, shared button, link and footer files | No changes left |
| Style files | One rule added in `base.css`: a field reached by keyboard scrolls clear of the cookie notice |
| Screenshots, 7 pages at 3 widths | 19 of 21 match at 99.98% or better. The calculators list differs by about 1.3% on tablet and desktop; the difference examined earlier was a heading caught in the middle of its scroll animation |
| Page heights | Same as the original, except the German salary page, which has the new table |
| Card lift, button lift, ripple, scroll reveal | Work as before |
| Menu, search, chart, video, calculators, 404 page | Work as before |

Visible additions: results table on country tools, one text box on category pages, two policy pages, and new or corrected text. Policy pages also list the two new pages under "Related pages".

## Still open

**Found, not fixed**
- Three "view all" links on the phone homepage are 22.5 px high; the accessibility guideline is 24. Fixing it changes their size, so it was left.
- The US sales tax example shows 0% until a rate is entered.
- Tax tool notes are long and appear more than once on a page.
- Tool pages load the calculator form just after the main HTML. This was already so.
- 8 official links did not answer from this PC (France, Mexico, Germany). Open them from another network.
- The site says translations are "not certified". A reviewer suggests saying that new text was written by AI. That is the owner's decision.

**Not tested:** Firefox, a real iPhone or Mac, Google's Rich Results Test, Google's speed test on the live site, visitors' real speed, backlinks, and real AI citations. In 27 web searches today the site did not appear; the search tool is not Google.

**Not verified:** new text in ten languages has not been read by a native speaker. Tax text was checked only against the site's own calculators, not by an expert.

**For later:** section 4 (profiles, mentions, expert, Search Console, Hostinger) and section 5 (after publishing).
