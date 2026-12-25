# Phase 1 audit and optimization plan

Site: thecalculatorshouse.com. 25 December 2026. Audit only: no code, hosting or live setting was changed.

## 1. What was compared

| | Version |
|---|---|
| Live site | `b1214fa` on `main` |
| This PC | `15d1657` on `seo-upgrade` |
| Difference | None in the files. GitHub's comparison shows 0 changed files. Only two new audit reports are not committed |

## 2. Baseline scores

Every score is out of 100. **Tool** = given by a tool. **Measured** = counted by a script over the live pages. **Judged** = an estimate from evidence. A category score is the plain average of its parts.

| # | Category | Score | Basis |
|---:|---|---:|---|
| 1 | Technical SEO | 97 | Measured, partly judged |
| 2 | On-page SEO | 98 | Measured, partly judged |
| 3 | Content SEO | 90 | Measured, partly judged |
| 4 | E-E-A-T | 66 | Judged |
| 5 | Structured data | 95 | Judged; valid on every page |
| 6 | International SEO | 97 | Measured, partly judged |
| 7 | Image and video SEO | 94 | Measured, partly judged |
| 8 | Off-page SEO | 7 | Judged; backlinks not measured |
| 9 | AEO | 98 | Measured, partly judged |
| 10 | GEO | 65 | Measured, partly judged |
| 11 | AI agent readiness | 100 | Tool, 8 pages, local |
| 12 | Desktop performance | 100 | Tool, 3 pages, local |
| 13 | Mobile performance | 89 | Tool, 8 pages, local (79 to 96) |
| 14 | Accessibility | 100 | Tool, 8 pages, local. Automated checks only |
| 15 | Security checks | 95 | Tool and judged |
| 16 | **Overall website readiness** | **86** | Plain average of 1 to 15 |

This is a wider list than the 79 in [LIVE-SCORES-2026-12-25.md](LIVE-SCORES-2026-12-25.md). Do not compare the two numbers. Results in Google (indexing 28, search visibility 10) are not in this table, because they are results, not readiness.

### Parts of each score

| Category | Parts |
|---|---|
| Technical SEO | HTTPS 100, status codes 100, robots and crawling 100, canonicals and noindex 100, sitemaps 100, sitemap dates 80, redirects 90, broken links 100, wrong addresses 100, orphans and click depth 100, URL structure 95 |
| On-page SEO | Titles 100, descriptions 100, headings 100, link text 100, breadcrumbs 100, sharing tags 100, internal links 99, pages competing with each other 85 |
| Content SEO | Length 100, hub page text 70, own text on country pages 60, worked examples 92, tables 100, FAQs 100, sources 100, dates 100 |
| E-E-A-T | Experience 90, expertise 50, authority 40, trust 85 |
| International SEO | Language links 100, x-default 100, canonicals 100, page language 100, translation coverage 100, natural wording 86, US and UK difference 90 |
| Image and video SEO | Alt text 100, dimensions 100, formats 98, poster sizes 80, video schema 100, video text 85 |
| Off-page SEO | Brand 20, mentions 0, official profiles 0 |
| AEO | See LIVE-SCORES-2026-12-25.md |
| GEO | See LIVE-SCORES-2026-12-25.md |

## 3. Verified results

### Crawling, links and content (live, all 3,654 pages)

- Every page returns 200, has a correct canonical and is not blocked from indexing. Every page is at most 2 clicks from its homepage.
- About 282,000 internal links go to known pages.
- 1,153 different outside links: no 404. 25 could not be opened by an automated check (list in section 6).
- Own text (5-word sequences found on no other page of the same language), US English: calculators 54%, guides 62%, converter pairs 31%, **country tools 19%**. 33 of 81 country tools have less than 10%.
- Pages that are more than 60% alike: 2 pairs in US English, 5 in German, 6 in UK English, 8 in French. Mostly income tax and salary for Italy, Spain and Portugal.

### Server (live)

- Half of the pages answered within 182 ms and 95% within 254 ms, from one PC in India.
- TLS 1.3. Security headers are present. The certificate runs to 25 February 2027.
- Pages with a trailing slash or a capital language code redirect in one step. `http://www` needs two.

### Speed (Lighthouse 13.9.1, same source code, local production server)

The live site could not be tested: Hostinger answers automated Chrome with 403, and Google's PageSpeed limit was reached.

| Page | Phone | Largest text (LCP) | Blocking time |
|---|---:|---:|---:|
| Homepage, US (3 runs: 81, 82, 87) | 82 | 3.8 s | 300 ms |
| Homepage, German | 79 | 3.9 s | 380 ms |
| Loan calculator, US (3 runs: 90, 91, 92) | 91 | 1.1 s | 370 ms |
| Loan calculator, Japanese | 91 | 1.7 s | 330 ms |
| US salary | 91 | 1.1 s | 370 ms |
| Metres to feet | 91 | 1.1 s | 370 ms |
| Calculators list | 92 | 1.1 s | 360 ms |
| Loan guide | 96 | 1.1 s | 220 ms |

Layout shift is 0 everywhere. Desktop is 100 on three pages. The PC had little free memory, so blocking times may be somewhat high.

### Code checks

| Check | Result |
|---|---|
| `npm run security:check` | Passed: 0 known vulnerabilities, development packages included |
| TypeScript, ESLint | No errors |
| Translations, icons, metadata, dictionaries | Passed |
| Analytics consent | Passed |
| Tax rule cases | Passed: 26 fixtures and 7,207 Polish rounding cases |
| New production build | Not run in Phase 1; the existing build was used |

### Current design and behaviour

21 screenshots (7 pages at 1440, 768 and 390 px) are in `D:\Thecalculatorshouse-ui-baseline-2026-12-25`. No sideways scrolling and no console errors on these pages.

Recorded as working: card hover lift, button hover and ripple, cookie choice, skip link, phone menu, search, FAQ, loan result ($10,000 gives $210.02; $30,000 gives $630.06), error message for a value that is too high, 404 page, reduced motion.

## 4. Issues and plan

No critical issue was found.

### High

| ID | Issue and evidence | Affected | Proposed fix | Expected gain | Design impact | Approval | How to verify |
|---|---|---|---|---|---|---|---|
| H1 | Phone homepage scores 79 to 82. The largest text is the cookie notice. It is in the first HTML but near the end of it, and paints 0.05 to 0.1 s after the first text. Lighthouse's estimate turns this into 3.8 s | 12 homepages | Move the notice earlier in the HTML. It is fixed on screen, so it should look the same | Probably about 80 to 90; must be tested | None visible. Keyboard and screen reader users reach it earlier | Yes, small | 3 runs before and after; screenshots |
| H2 | JavaScript blocks phones for 150 to 410 ms. About 55 KB is unused at start | All pages | Find which interactive parts can load later, without removing any | Perhaps 91 to 95; not certain | None if done well | Yes, after I show the exact parts | Lighthouse, all interaction checks |
| H3 | Country tools share most of their text (19% own text; 33 of 81 under 10%) | 81 pages per language | Write own answers and methods for the most important ones first; separate the Italian, Spanish and Portuguese pairs | Better chance of indexing; no promise | More text in existing boxes | Yes. Tax text needs an expert check | Own-text script, source check |
| H4 | No named, qualified expert | Finance, tax, health | Add a real reviewer. The code is ready and the list is empty | Named expert from 50 | One line in an existing box | Your input | Visible name and schema match |
| H5 | No official profiles (0) and no mentions found (0) | Whole brand | Create profiles, then add links and `sameAs` | Profiles from 0 | Footer icons appear, as already designed | Your input | Links open; schema check |
| H6 | About 1,020 pages indexed on 14 December | All | Check sitemaps in Search Console, inspect key pages, send IndexNow | Depends on Google | None | Yes, plus your sign-in | Search Console |

### Medium

| ID | Issue and evidence | Affected | Proposed fix | Expected gain | Design impact | Approval | How to verify |
|---|---|---|---|---|---|---|---|
| M1 | `agent-tools.js` (3 KB) delays the first paint | All pages | Load it with `defer` | Up to about 0.1 s | None | No, safe; undo if the agent score drops | Agent score must stay 100 |
| M2 | About 30% of hub pages have under 150 words | About 15 of 49 per language | Add short "which tool to choose" text | Hub text from 70 to 95 or more | Uses an existing text box | Yes, new content | Word count |
| M3 | Most pages share one "last changed" date (24 December) | Sitemaps | Give a page its own date when its content really changes | Sitemap dates from 80 | None | No | Sitemap check |
| M4 | The About page says adverts fund the site, but no advertising code was found | About, 12 languages | Correct the text, or keep it if adverts are planned | Trust | Text only | Your decision | Read the page |
| M5 | Hostinger answers 429 to the names `GPTBot` (AI training) and Meta's AI crawler. ChatGPT's search and browsing crawlers get in | All pages | Check AI Audit in Hostinger, or ask support. Hostinger says Facebook link previews can also be affected | GEO access from 85 | None | Hosting: you | Repeat the test |
| M6 | On a phone the cookie notice covers almost half of the first screen | First visit | Leave as it is, or make it more compact | Easier first visit; no score promise | **Visible change** | Yes | Screenshots |

### Low

| ID | Issue | Proposed fix | Approval |
|---|---|---|---|
| L1 | 19 pages per language have no marked worked example | Add short, checked examples | Yes, new content |
| L2 | Video preview pictures are larger than needed on phones (about 29 KB) | Serve a smaller size with the same look | No |
| L3 | One footer button is 23 px high; the accessibility minimum is 24 | Enlarge the click area without moving anything | No |
| L4 | `http://www` takes two redirects | Hostinger setting | Hosting: you |
| L5 | Guides name the brand as author, although Sandip Patel is the named publisher | Name the person in the schema, if you agree | Yes |
| L6 | Four descriptions are short and one Turkish title is slightly long | Adjust them | No |

**Count:** 18 issues: 0 critical, 6 high, 6 medium, 6 low.

### Checked, no change advised

- **Animations, gradients, charts and videos:** they are not the main cause of the lower phone score. Nothing needs to be removed.
- **Old-browser code (12 KB):** it is reported inside a shared Next.js file. Changing it is riskier than the gain.
- **Security policy allows inline scripts:** the fixed, pre-built pages rely on it. Tightening it would be a large change.
- **llms.txt:** present and fine. Google says it does not help ranking.

## 5. Can everything reach 99?

- **Already at or close to 99:** desktop, accessibility, agent readiness, technical, on-page, international and AEO.
- **Possible with approved work:** content, image and video. Phone speed may reach about 95; 99 is unlikely without larger changes.
- **Not by code:** E-E-A-T, off-page and GEO need a real expert, real profiles and mentions on other sites.

## 6. Not measured or not verified

- Lighthouse on the live site, and visitors' real speed, including response to taps (INP).
- Clicks, impressions, current indexing and GA4 visits (need your sign-in).
- Backlinks, domain metrics and competitor gaps (need Ahrefs or a similar tool).
- Citations in ChatGPT, Gemini, Google AI answers, Copilot, Perplexity and Claude. In 6 web searches (2 for the brand, 4 general) the site did not appear. The search tool is not Google.
- Google's Rich Results Test, and a comparison of the page before and after JavaScript runs.
- Accuracy of tax, loan and health content. Only an expert can confirm it.
- A full manual accessibility test with a screen reader, and browsers other than Chrome.
- 25 outside links that did not open automatically, mainly because the site blocked the check or did not answer: legifrance.gouv.fr (2), diariodarepublica.pt (2), urssaf.fr (2), inegi.org.mx (2), imss.gob.mx, sat.gob.mx, sidof.segob.gob.mx, moneyhelper.org.uk, ejustice.just.fgov.be, bsi.bund.de, kbs.de, dbk.de, agirc-arrco.fr, nuffic.nl, elementy.ru, one Russian health site, sz.gov.cn, yantian.gov.cn, efsa.onlinelibrary.wiley.com, allaboutcookies.org and accademiadellacrusca.it (error 500). Open these in a normal browser.

## 7. Suggested order

| Step | Work | Needs |
|---|---|---|
| A | M1, M3, L2, L3, L6: safe, no visible change | Your go-ahead for Phase 3 |
| B | H1: phone homepage | Approval |
| C | H2: show the exact parts and the measured gain first | Approval after the test |
| D | H6, M5, L4: Search Console and Hostinger | Your sign-in or action |
| E | M2, L1, H3: new text, a few pages at a time | Approval and an expert for tax text |
| F | H4, H5, M4, L5: people, profiles and wording | Your input and decisions |

After each step: `npm run check`, a production build, the interaction checks above, and new screenshots compared with the baseline at 1440, 768 and 390 px. Nothing is pushed or published without permission.
