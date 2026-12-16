/* eslint-disable @typescript-eslint/no-require-imports -- Tax-engine regression checks run in Node. */
const assert = require('node:assert/strict');
require('./load-typescript.cjs');
const { INCOME_TAX_RULES } = require('../src/lib/finance/tax/index.ts');
const { polishEmployeeContributions } = require('../src/lib/finance/tax/poland.ts');
const { CALCULATORS } = require('../src/config/calculators/index.ts');
const { COUNTRIES } = require('../src/config/countries.ts');
const { createFormatter } = require('../src/lib/format.ts');
const { ruleReview } = require('../src/config/calculators/provenance.ts');
const dictionary = require('../src/lib/i18n/dictionaries/en.json');
const t = (key, params = {}) => (dictionary[key] ?? key).replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`);
const close = (actual, expected, label) => assert.ok(Math.abs(actual - expected) < 0.000001, `${label}: ${actual} != ${expected}`);
let fixtures = 0;
function check(name, run) {
  try { run(); fixtures++; } catch (error) { error.message = `${name}: ${error.message}`; throw error; }
}
function calculator(slug, country, overrides = {}) {
  const definition = CALCULATORS.find(item => item.slug === slug);
  const ctx = { countryCode: country, country: COUNTRIES[country], t, fmt: createFormatter(country, 'en', t) };
  const fields = definition.fields(ctx);
  const values = { ...Object.fromEntries(fields.map(field => [field.id, field.default])), ...overrides };
  assert.equal(definition.validate?.(values, ctx) ?? null, null);
  return definition.compute(values, ctx);
}
function value(result, key) {
  const row = result.rows.find(item => item.labelKey === key);
  assert.ok(row, `Missing result ${key}`);
  return row.value;
}

// §5(2), https://eli.gov.pl/api/acts/DU/2017/1831/text.html:
// monthly half-grosz components round UP before annual amounts are summed.
check('PL: PLN4,809/month disability contribution is 72.14, not 72.13', () => {
  assert.deepEqual(polishEmployeeContributions(57_708), {
    pension: 5632.32, disability: 865.68, sickness: 1413.84,
    social: 7911.84, health: 4481.64,
  });
  const annual = INCOME_TAX_RULES.pl.compute({ grossIncome: 57_708 });
  close(annual.taxableIncome, 46_796, 'Rounded taxable base');
  close(annual.incomeTax, 2016, 'PIT');
  close(annual.netIncome, 43_298.52, 'Annual remainder');
});
check('PL: public income, salary and social tools use the corrected contributions', () => {
  const income = calculator('income-tax', 'pl', { income: 57_708 });
  const salary = calculator('salary', 'pl', { salary: 4809, period: 'month' });
  const social = calculator('social-security', 'pl', { salary: 57_708 });
  close(income.primary.value, 43_298.52, 'Income tax result');
  close(salary.primary.value, 43_298.52, 'Salary annual result');
  close(value(social, 'levy.zus'), 7911.84, 'Standalone ZUS');
});

// An exact rational oracle exercises every monthly component independently of
// JS floating point, with values spanning rounding ties and the ZUS annual cap.
function polishOracle(annualCents) {
  const total = BigInt(annualCents), monthly = total / 12n;
  let cap = 28260000n, pension = 0n, disability = 0n, sickness = 0n, health = 0n;
  const rate = (cents, points) => (cents * points + 5000n) / 10000n;
  for (let month = 0n; month < 12n; month++) {
    const wage = monthly + (month < total % 12n ? 1n : 0n);
    const base = wage < cap ? wage : cap;
    cap -= base;
    const p = rate(base, 976n), d = rate(base, 150n), s = rate(wage, 245n);
    pension += p; disability += d; sickness += s;
    health += rate(wage - p - d - s, 900n);
  }
  return Object.fromEntries(Object.entries({ pension, disability, sickness, health, social: pension + disability + sickness }).map(([key, cents]) => [key, Number(cents) / 100]));
}
const roundingCases = new Set([0, 1, 5767200, 5770789, 5770800, 9000000, 28259999, 28260000, 28260001, 100000000]);
for (const centre of [5770800, 28260000, 100000000]) for (let offset = -1200; offset <= 1200; offset++) roundingCases.add(centre + offset);
for (const cents of roundingCases) assert.deepEqual(polishEmployeeContributions(cents / 100), polishOracle(cents), `PL exact monthly rounding: ${cents / 100}`);

// CRA TD1-WS 2026 line 1 uses NET income for the BPA phase-out:
// https://www.canada.ca/content/dam/cra-arc/formspubs/pbg/td1-ws/td1-ws-26e.pdf
check('CA: entered RRSP deduction restores full basic personal amount', () => {
  const result = INCOME_TAX_RULES.ca.compute({ grossIncome: 200_000, deductions: 50_000 });
  close(result.taxableIncome, 150_000, 'Net/taxable wage-only income');
  close(result.credit, 2303.28, 'Full BPA credit: 16452 x 14%');
  close(result.incomeTax, 26455.25, 'Federal tax under the declared limited-credit model');
  close(value(calculator('income-tax', 'ca', { income: 200_000, deductions: 50_000 }), 'result.credit'), -2303.28, 'Public result credit');
});
for (const [net, amount] of [[181_440, 16_452], [219_961, 15_640.5], [258_482, 14_829], [300_000, 14_829]]) {
  check(`CA: net-income phase-out fixture ${net}`, () => {
    const withRRSP = INCOME_TAX_RULES.ca.compute({ grossIncome: net + 50_000, deductions: 50_000 });
    const without = INCOME_TAX_RULES.ca.compute({ grossIncome: net });
    close(withRRSP.credit, amount * 0.14, 'TD1-WS credit');
    close(withRRSP.credit, without.credit, 'Equal net income gives equal BPA');
  });
}

// Independent official-table anchors for the other important active models.
// IRS Rev Proc 2025-32, tables 1-3: https://www.irs.gov/irb/2025-45_IRB
for (const [regime, gross, taxable, tax] of [['single',121800,105700,17966], ['joint',243600,211400,35932], ['head',129850,105700,16155]]) {
  check(`US 2026 ${regime} bracket and standard deduction`, () => {
    const result = INCOME_TAX_RULES.us.compute({ grossIncome: gross, regime });
    assert.equal(result.taxYear, '2026');
    close(result.taxableIncome, taxable, 'Taxable income'); close(result.incomeTax, tax, 'Federal tax');
  });
}
check('US: itemised deduction replaces rather than adds to standard deduction', () => {
  close(INCOME_TAX_RULES.us.compute({grossIncome:85000,regime:'single',deductions:20000}).taxableIncome,65000,'Itemised taxable income');
});
// HMRC 2026/27 ordinary E/W/NI annual bands; NI is an annual approximation.
for (const [gross, tax, ni] of [[50270,7540,3016], [100000,27432,4010.6], [125140,42516,4513.4]]) {
  check(`UK 2026/27 personal-allowance boundary ${gross}`, () => {
    const result=INCOME_TAX_RULES.gb.compute({grossIncome:gross,regime:'employee'});
    assert.equal(result.taxYear,'2026/27'); close(result.incomeTax,tax,'Income tax'); close(result.social[0].amount,ni,'NI');
  });
}
// Income-tax Act 2025 ss19/156/202: ordinary salary-only new-regime scope.
for (const [gross, regime, tax] of [[1275000,'new',0], [1275001,'new',1.04], [1600000,'new',113100], [550000,'old',0]]) {
  check(`India TY2026-27 ${regime} salary ${gross}`, () => {
    const result=INCOME_TAX_RULES.in.compute({grossIncome:gross,regime});
    assert.equal(result.taxYear,'2026-27'); close(result.incomeTax,tax,'Tax including cess');
  });
}
// Belastingdienst 2026 employment/general-credit tables and combined Box 1 rates.
check('Netherlands 2026 wage-only credit-table anchor', () => {
  const result=INCOME_TAX_RULES.nl.compute({grossIncome:45000});
  assert.equal(result.taxYear,'2026'); close(result.credit,7811.93178,'Credits'); close(result.incomeTax,8386.28592,'Net Box1');
  for (const slug of ['income-tax','salary','30-percent-ruling']) {
    const sources=ruleReview(slug,'nl').sources;
    assert.ok(sources.some(url=>url.includes('/heffingskortingen/arbeidskorting/')),'Working employment-credit source path');
    assert.ok(sources.some(url=>url.includes('/heffingskortingen/algemene_heffingskorting/')),'Working general-credit source path');
  }
});
// Active reviewed Italy engine, not its retained historical 2025 fallback.
// 2026 IRPEF article 11: 23/33/43%; INPS ceiling122295, extra1% above56224.
check('Italy: active 2026 reviewed wage model and 33% middle bracket', () => {
  const result=calculator('income-tax','it',{income:60000,insuranceStart:'post1995',otherSocial:0,localTax:0});
  assert.match(ruleReview('income-tax','it').period,/^2026/);
  close(value(result,'result.taxableIncome'),54448.24,'Taxable wages');
  close(value(result,'result.incomeTax'),15612.74,'National IRPEF');
});
// Independent fixed expected answers, not generated by the worked-example engine.
// Article 13 credits use four-decimal ratios; local surtax is entered, not inferred.
for (const [gross, otherSocial, taxable, tax] of [
  [40000,8324,28000,3465],
  [40000,4324,32000,5132.43],
  [50000,5405,40000,9531.91],
  [60000,4448.24,50000,13700],
]) {
  check(`Italy: employment-credit boundary ${taxable}`, () => {
    const result=calculator('income-tax','it',{income:gross,insuranceStart:'post1995',otherSocial,localTax:0});
    close(value(result,'result.taxableIncome'),taxable,'Taxable wages');
    close(value(result,'result.incomeTax'),tax,'National IRPEF');
    const withLocal=calculator('income-tax','it',{income:gross,insuranceStart:'post1995',otherSocial,localTax:1000});
    close(value(withLocal,'result.incomeTax'),tax+1000,'Entered local surtax added once');
  });
}
for (const [insuranceStart, expected] of [['post1995',11899.62],['pre1996',14722.76]]) {
  check(`Italy: pension cap ${insuranceStart}`, () => {
    close(calculator('social-security','it',{salary:150000,insuranceStart,otherSocial:0}).primary.value,expected,'Employee contributions');
  });
}
for (const [country, year] of [['pl','2026'],['us','2026'],['gb','2026/27'],['in','2026-27'],['ca','2026'],['nl','2026']]) {
  assert.equal(INCOME_TAX_RULES[country].taxYear,year);
  assert.ok(ruleReview('income-tax',country).sources.length > 0);
}
console.log(`Tax rules passed: ${fixtures} reference/regression fixtures and ${roundingCases.size} exact Polish rounding cases across seven priority countries.`);
