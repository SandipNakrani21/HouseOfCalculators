# US figures for 2027

Looked up on 26 December 2026 in the official documents listed below. **The live site still uses 2026, which is right until 1 January 2027.** Nothing here is in the calculators yet.

## Income tax

Standard deduction: single and married filing separately **$16,600**, joint **$33,200**, head of household **$24,925**.

| Rate | Single, taxable income over | Joint, over | Head of household, over |
|---:|---:|---:|---:|
| 10% | $0 | $0 | $0 |
| 12% | $12,800 | $25,600 | $18,250 |
| 22% | $52,025 | $104,050 | $69,650 |
| 24% | $109,125 | $218,250 | $109,100 |
| 32% | $208,325 | $416,650 | $208,300 |
| 35% | $264,550 | $529,100 | $264,550 |
| 37% | $661,375 | $793,650 | $661,350 |

## Long-term capital gains

| | Single | Joint | Head of household |
|---|---:|---:|---:|
| 0% up to taxable income of | $51,050 | $102,100 | $68,350 |
| 15% up to | $563,200 | $633,600 | $598,400 |

20% applies above the second line.

## Social Security and 401(k)

| Item | 2026 | 2027 |
|---|---:|---:|
| Social Security wage base | $184,500 | **$192,300** |
| Highest employee Social Security tax (6.2%, own calculation) | $11,439 | **$11,922.60** |
| Benefit formula, first and second limit | $1,286 and $7,749 | **$1,340 and $8,077** |
| Cost-of-living increase, paid from January | | **3.6%** |
| 401(k), your own contribution | $24,500 | **$25,500** |
| 401(k), extra from age 50 | $8,000 | **$8,500** |
| 401(k), extra at ages 60 to 63 | $11,250 | **$11,750** |
| 401(k), total with employer | $72,000 | **$75,000** |
| 401(k), pay that counts | $360,000 | **$375,000** |
| IRA limit | $7,500 | **$7,500** |

The IRA line comes from the IRS news page, not the notice itself.

## Where to change it in January

| Page | File |
|---|---|
| Income tax, salary, FICA | `src/lib/finance/tax/rules.ts`: `US_SINGLE`, `US_JOINT`, `US_HEAD`, `US_STANDARD_DEDUCTION` and the 184,500 ceiling |
| Capital gains | `src/config/calculators/reviewed/root.ts`: `usTax`, the 16,100 deduction and the 49,450 and 545,500 limits |
| 401(k) | `src/config/calculators/definitions/retirement.ts`: the yearly limits, and add 2027 to the year choice |
| Social Security benefit | same file: `PIA_BENDS` |
| Review periods and sources | `src/config/calculators/provenance.ts` |
| Written answers and examples | `src/config/page-answers/`, six US pages in every language that has them |

Every example changes too. For instance, the income tax on $85,000 for a single person goes from $9,870 to **$9,589.50** (own calculation).

## Check first in January

- Whether Congress changed anything after 5 November 2026. The IRS document says later laws can replace these numbers.
- The 0.9% extra Medicare tax starts at $200,000 (single) and $250,000 (joint). I did not look these up again for 2027.

## Sources

- IRS, [Revenue Procedure 2026-35](https://www.irs.gov/pub/irs-drop/rp-26-35.pdf): tax rates, standard deduction, capital gains
- IRS, [Notice 2026-66](https://www.irs.gov/pub/irs-drop/n-26-66.pdf) and [news page](https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500): retirement plan limits
- SSA, [Federal Register notice, 26 October 2026](https://www.federalregister.gov/documents/2026/10/26/2026-21796/cost-of-living-increase-and-other-determinations-for-2027): wage base, benefit formula, cost-of-living increase
