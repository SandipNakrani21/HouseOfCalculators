# Expert review pack

Prepared 25 December 2026, updated 26 December 2026. For the expert check in [PENDING-CHECKLIST.md](PENDING-CHECKLIST.md).

**No expert has checked anything here yet.** The claims were copied from the site on this PC. They are not confirmed by being in this file.

How to use it:

1. Pick a country. Find an expert (part 1) and check them in the register.
2. Send the email (part 3) with only that country's table (part 2) and its text files: the one from [expert-texts](expert-texts/) and the one from [country-tools](expert-texts/country-tools/).
3. The expert fills in the last column. Correct the site first.
4. Only then, and only with written consent, add the name (part 4).

**Newest tax text.** [country-tools](expert-texts/country-tools/) has one file for each of the 22 countries, with every tax and payroll tool on the site: 81 pages. It includes the UAE answers of 26 December, which are not published yet. The other pages were published on 25 December and have not been checked by an expert either.

**Native speakers.** [native-check](expert-texts/native-check/) has one file for each of the ten translated languages, with the text added on 26 December. It is not published yet.

Paths are shown without the domain. A claim marked **example** is a worked figure that depends on the assumptions written on the page.

## Fix or decide before sending

I compared the example figures with the calculator code.

| # | Where | Problem |
|---|---|---|
| 1 | `/pt-br/countries/pt/income-tax`, question about € 40.000 | **Fixed on 25 December 2026.** The text now matches the calculator: € 8.000,88 IRS, € 27.599,12 left and € 2.299,93 a month. |
| 2 | `/pt-br/calculators/health/bmi` | **Text and result can disagree.** The text gives 22 to 27 as the reference from age 60. The tool does not ask for age and always uses 18.5 to 25, so a 65-year-old with BMI 26 sees "Sobrepeso". |
| 3 | `/nl-nl/calculators/health/bmi` | **Same problem.** The text gives 22 to 28 for people over 70; the tool always uses 18.5 to 25. |
| 4 | `/calculators/health/water-intake`, several languages | **Languages disagree.** The tool uses 35 ml per kg everywhere. English (US) says this is "from all drinks". Japanese says it includes water in food. German says the same guide value counts water in food, with about 1.4 litres from drinks. |

Lower risk, but worth knowing:

- **Turkey, loans:** the text gives a maximum of 36 or 24 months, but the loan tool accepts up to 30 years without a warning.
- **BMI age limit:** most pages say "from 20 years", but the tool does not ask for or check age.
- **Japan and China, BMI:** the tool shows WHO categories, not the national ones. Both pages already say so.

No other mismatch was found in the salary, income tax, social security and mortgage examples that I recalculated. Not every figure on the site was recalculated, and matching the code does not prove that the law is right.

## 1. Which expert, and where they are registered

A link is given only where I opened the page. "Not opened" means the site refused or did not answer, so find the register through the body's own website.

| Pages | Expert needed | Where to check them |
|---|---|---|
| United States, tax and payroll | CPA or enrolled agent (EA) | IRS directory of tax return preparers with credentials: not opened, find it on irs.gov. Not everyone is listed, so also check the state licence |
| United States, Social Security and 401(k) | CPA or certified financial planner with retirement experience | Ask for the licence number and check it with the issuing body |
| United Kingdom, tax | Chartered Tax Adviser (CTA) or a tax-qualified accountant | Chartered Institute of Taxation: not opened, find the member search on its website |
| United Kingdom, Stamp Duty | Conveyancing solicitor or CTA | Ask for the registration number and check it with the regulator |
| Germany, tax | Steuerberater (tax adviser) | [Official tax adviser register](https://steuerberaterverzeichnis.berufs-org.de/), run by the Bundessteuerberaterkammer |
| Germany, mortgage | Licensed mortgage intermediary (Immobiliardarlehensvermittler) | [Vermittlerregister](https://www.vermittlerregister.info/) |
| France, net pay and tax | Expert-comptable, ideally with payroll work | [Directory of the Ordre des experts-comptables](https://annuaire.experts-comptables.org/) |
| France, mortgage | Registered banking intermediary (IOBSP) | [ORIAS register](https://www.orias.fr/) |
| Spain | Asesor fiscal with payroll knowledge | [AEDAF](https://www.aedaf.es/), an association with a member list. It is not a state register |
| Italy, IMU, INPS and 26% rate | Dottore commercialista; a consulente del lavoro for INPS | [Albo Unico search](https://ricerca.commercialisti.it/RicercaIscritti). The page does not name the profession, so confirm the person's local Ordine. Consulenti del lavoro: not opened |
| Netherlands, tax and property value | Register Belastingadviseur (RB) | [Find an RB](https://www.rb.nl/vind-een-rb), a professional body's search |
| Netherlands, early repayment | Licensed financial adviser | AFM licence register: not opened |
| Brazil | Contador registered with a CRC; a tax lawyer for ICMS if needed | [Conselho Federal de Contabilidade](https://www.cfc.org.br/), menu "Consulta ao cadastro" |
| Russia | Certified tax consultant | [Register of the Chamber of Tax Consultants](https://palata-nk.ru/reestr/reestr-nalogovyh-konsultantov/), members of that body |
| Turkey | Banking or consumer lawyer; or an accountant (SMMM) with loan knowledge | Local bar association, or TÜRMOB: not opened |
| Japan | Zeirishi (tax accountant) | [National Tax Agency page](https://www.nta.go.jp/taxes/zeirishi/search/search.htm), which links to the register of all zeirishi |
| China | Tax adviser (税务师) for tax; a bank mortgage specialist for loans; a pension specialist for retirement | No public personal register confirmed. Ask for the certificate number and check it with the issuing body |
| Health, UK | Dietitian | [HCPC register](https://www.hcpc-uk.org/check-the-register/) |
| Health, US | Registered dietitian (RDN) | [Academy of Nutrition and Dietetics directory](https://www.eatright.org/find-a-nutrition-expert), members only |
| Health, Germany | Diätassistent or doctor | [VDD](https://www.vdd.de/), professional body with a search |
| Health, Netherlands | Diëtist | [Quality Register for Paramedics](https://www.kwaliteitsregisterparamedici.nl/) |
| Health, Brazil | Nutricionista | [CFN national search](https://cnn.cfn.org.br/application/index/consulta-nacional) |
| Health, Japan | Kanri eiyōshi (registered dietitian) or doctor | [Japan Dietetic Association](https://www.dietitian.or.jp/), with regional associations. No personal search found |
| Health, France, Spain, Italy, Russia, Turkey, China | Dietitian or doctor licensed in that country | Register not confirmed. Ask for the registration number and check it with the national body |

## 2. Claims to confirm

"Source" is what the site itself uses. It was not opened again for this pack. **No source listed** means the page gives no source for that exact claim, so ask the expert for one.

### United States

Six pages: income-tax, salary, 401k, social-security, social-security-benefit and capital-gains. Federal rules for 2026 only. Attach that country's part of [US-and-UK.md](expert-texts/US-and-UK.md). The eight riskiest claims are below.

| # | Page | Claim on the site | What to confirm | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/en-us/countries/us/social-security-benefit` | "Claim at 62 and it drops to $1,828; wait until 70 and it rises to $3,239. These figures are for people who turn 62 in 2026" | Bend points $1,286 and $7,749, and the 30% cut and 24% increase (**example**, $70,000 a year) | SSA, bend points and benefit formula | |
| 2 | `/en-us/countries/us/social-security-benefit` | "You would be about 82 and a half before the higher payments catch up." | Break-even age of 70 against 67, ignoring yearly increases, tax and investment returns | Own calculation, no source listed | |
| 3 | `/en-us/countries/us/401k` | "If you are 50 or older, you can usually add another $8,000, or $11,250 at ages 60 to 63." | 2026 catch-up limits, and whether the Roth rule for higher earners should be mentioned | IRS, 401(k) limit for 2026 | |
| 4 | `/en-us/countries/us/capital-gains` | "In 2026 the 0% rate for long-term gains runs up to $49,450 of taxable income" | The 2026 limit for a single person | IRS bulletin 2025-45. The IRS Topic 409 page still showed 2025 limits | |
| 5 | `/en-us/countries/us/income-tax` | "On $85,000 of wages in 2026, a single filer owes about $9,870 in federal income tax." | Standard deduction $16,100 and bands at $12,400 and $50,400 (**example**) | IRS, 2026 tax rates and standard deduction | |
| 6 | `/en-us/countries/us/income-tax` | "the same pay costs a married couple with one earner $5,840 in income tax" | Joint return, standard deduction $32,200 (**example**) | IRS, 2026 tax rates and standard deduction | |
| 7 | `/en-us/countries/us/social-security` | "If you had two employers and paid more in total, you can claim the extra back on your tax return." | Wording of the excess Social Security credit | No source listed for this claim | |
| 8 | `/en-us/countries/us/salary` | "State tax, health insurance and 401(k) contributions come out on top of that, so your actual paycheck is usually smaller." | Whether this is clear enough, since pre-tax deductions also lower the tax | No source listed for this claim | |

### United Kingdom

Five pages: income-tax, salary, national-insurance, stamp-duty and capital-gains. Rules for 2026/27. Income Tax covers England, Wales and Northern Ireland; Stamp Duty covers England and Northern Ireland. Attach that country's part of [US-and-UK.md](expert-texts/US-and-UK.md). The eight riskiest claims are below.

| # | Page | Claim on the site | What to confirm | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/en-gb/countries/gb/stamp-duty` | "At £500,000 a first-time buyer pays £10,000; £1 more and the bill is about £15,000." | Relief is lost completely above £500,000 | GOV.UK, residential property rates | |
| 2 | `/en-gb/countries/gb/stamp-duty` | "An additional property adds 5% of the whole price, and buyers who live outside the UK usually pay another 2%." | Both surcharges, and that they can apply together | GOV.UK, additional property and non-UK residents | |
| 3 | `/en-gb/countries/gb/income-tax` | "Going from £100,000 to £110,000 adds £6,000 of Income Tax and £200 of National Insurance, so you keep £3,800 of the extra £10,000." | Loss of the Personal Allowance (**example**) | GOV.UK, Income Tax rates | |
| 4 | `/en-gb/countries/gb/income-tax` | "Pension contributions can bring your income back down" | Correct as a general statement about adjusted net income | No source listed for this claim | |
| 5 | `/en-gb/countries/gb/national-insurance` | "Employees stop paying National Insurance when they reach State Pension age, even if they carry on working." | Correct for employees; the self-employed rule differs | No source listed for this claim | |
| 6 | `/en-gb/countries/gb/income-tax` | "National Insurance is lower, at £1,945.80, because the main Class 4 rate is 6% instead of 8%." | Class 4 on £45,000 profit (**example**); voluntary Class 2 is not mentioned | GOV.UK, National Insurance: how much you pay | |
| 7 | `/en-gb/countries/gb/capital-gains` | "Enter taxable income after your Personal Allowance, not your salary." | £37,700 basic rate band, 18% and 24%, £3,000 allowance | GOV.UK, Capital Gains Tax rates and allowances | |
| 8 | `/en-gb/countries/gb/salary` | "From £45,000 to £46,000 you keep £720" | 20% Income Tax and 8% National Insurance on the extra £1,000 (**example**) | GOV.UK, Income Tax and National Insurance | |

### Germany

Reader page: `/de-de/countries/de/salary` unless another path is shown.

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | salary | "Eine Steuerklasse wählen Sie hier nicht aus. Gerechnet wird mit dem Grundtarif für das ganze Jahr, das entspricht ungefähr der Steuerklasse I." | No tax class is chosen; the basic yearly tariff is roughly tax class I | § 32a EStG | |
| 2 | `/de-de/countries/de/income-tax` | "Sie bestimmt, wie viel Lohnsteuer jeden Monat abgezogen wird. Wie hoch die Steuer für das Jahr ist, ergibt sich erst aus dem Steuerbescheid." | The tax class sets the monthly deduction; the yearly tax comes from the assessment | No source listed | |
| 3 | salary | "rund 846 € im Jahr bei 9 % oder 752 € bei 8 % in Bayern und Baden-Württemberg" | Church tax on € 60,000 gross: € 846 at 9%, or € 752 at 8% in two states (**example**) | EKD, DBK and § 51a EStG (church tax tool) | |
| 4 | salary | "Er beträgt 0,6 % des Bruttogehalts, bei 60.000 € also 360 € im Jahr." | The childless surcharge for care insurance is 0.6% of gross pay. Please check whether the text should mention the contribution ceiling | Federal Ministry of Health, care insurance | |
| 5 | salary | "bleiben davon netto rund 238 €. Der Rechner geht von Kinderlosen aus und zeigt Eltern deshalb zu wenig Netto." | Parents keep about € 238 more; the tool shows them too little (**example**). Are further child discounts missing? | As above | |
| 6 | income-tax | "Ab einem zu versteuernden Einkommen von mehr als 12.348 € für Alleinstehende." | Income tax starts above € 12,348 taxable income in 2026 | § 32a EStG | |
| 7 | `/de-de/calculators/finance/mortgage` | "Laut Verbraucherzentrale verlangen Banken oft 20 % der Gesamtkosten aus eigenen Mitteln." | Banks often want 20% of the total cost as own money | Verbraucherzentrale, house loan questions | |
| 8 | mortgage | "Sie brauchen dafür eine Anschlussfinanzierung oder zahlen den Rest zurück. Im Beispiel sind noch rund 225.800 € offen." | After the ten-year fixed rate, the rest must be refinanced or repaid (**example**) | Verbraucherzentrale | |

### France

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/fr-fr/countries/fr/salary` | "Le barème des revenus de 2026 est voté mais pas encore promulgué ; ses tranches sont un peu plus hautes, donc l’impôt réel devrait être légèrement plus faible." | The scale for 2026 income is passed but not yet law; real tax should be slightly lower. **Check the date: this goes out of date quickly** | Assemblée nationale, 2027 finance bill | |
| 2 | salary | "il reste 47 159 € net avant impôt (3 930 € par mois) et environ 40 761 € après impôt" | From € 60,000 gross in 2026: € 47,159 before tax and € 40,761 after (**example**) | Service Public, Agirc-Arrco, justice.fr | |
| 3 | salary | "les cotisations représentent environ 21,4 % du brut, mutuelle comprise" | Employee contributions are about 21.4% of gross, health cover included (**example**) | justice.fr, Agirc-Arrco | |
| 4 | salary | "une partie de la CSG et la CRDS ne sont pas déductibles, et que la part de la mutuelle payée par l’employeur est imposable" | Part of CSG and all CRDS are not deductible, and the employer's health premium is taxable | BOFiP, Service Public F1989 | |
| 5 | `/fr-fr/calculators/finance/mortgage` | "les charges d’emprunt, assurance comprise, ne doivent en principe pas dépasser 35 % des revenus nets avant impôt, et la durée 25 ans" | Loan costs up to 35% of net income before tax; term up to 25 years | No source listed for the HCSF rule | |
| 6 | mortgage | "Jusqu’à deux ans de différé peuvent s’y ajouter, par exemple pour un logement en construction." | Up to two years of deferred payment can be added | No source listed | |
| 7 | mortgage | "ne peuvent dépasser ni six mois d’intérêts sur le capital remboursé, ni 3 % du capital restant dû" | Early repayment fee: at most six months' interest and at most 3% of the balance | Service Public F1669 | |
| 8 | `/fr-fr/countries/fr/income-tax` | "Seule la part au-dessus de 29 579 € est imposée à ce taux" | The 30% rate applies only above € 29,579 | Service Public F1419 | |

### Spain

The regional scales are in the calculator, not in the text. They need their own check below.

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/es-es/countries/es/income-tax` | "Con el salario mínimo de 2026, 17.094 € brutos, la cuota sale a cero." | On the 2026 minimum wage, income tax is zero | BOE-A-2026-3815, BOE-A-2026-7296 | |
| 2 | income-tax | "La reducción por rendimientos del trabajo desaparece cuando el sueldo, ya sin cotizaciones, llega a 19.747,50 €." | The low-pay reduction ends at € 19,747.50 after contributions. The code starts at € 7,302 up to € 14,852 | Income tax law, BOE-A-2006-20764 | |
| 3 | income-tax | "Con 20.000 € son unos 1871 € al año en Madrid y con 25.000 €, unos 3298 €." | Tax in Madrid on € 20,000 and € 25,000 (**example**) | As above | |
| 4 | Calculator only | Extra 2026 deduction: € 590.89, falling by 20% of pay above € 17,094 | Low-pay tax credit used by the code | BOE-A-2026-7296 | |
| 5 | income-tax | "El IRPF se calcula sobre lo que ganas en todo el año, así que con el mismo bruto anual pagas lo mismo." (12 or 14 payments) | The yearly tax is the same with 12 or 14 payments | No source listed | |
| 6 | `/es-es/countries/es/salary` | "la paga extra suele ser algo mayor que una mensualidad normal, porque sus cotizaciones ya se descuentan mes a mes" | An extra payment is usually a bit larger, because its contributions are taken monthly | No source listed | |
| 7 | salary | "Con 30.000 € brutos te quedan unos 23.452 € al año en Madrid y unos 23.091 € en Cataluña" and the other regions fall in between | Net pay by region (**example**; matches the code) | Ministry of Finance, regional tax 2026 | |
| 8 | salary | "El País Vasco y Navarra tienen su propio impuesto y no están incluidos." | The Basque Country and Navarre are excluded | Ministry of Finance | |

**Regional scales, as used by the calculator.** Each entry is "up to this taxable income: rate". Source: Ministry of Finance, 2026 regional tax summary. Tax cuts passed in Andalucía and Canarias but not published by 24 December 2026, and the Galicia bill, are not applied.

| Region | Personal minimum (under 65) | Scale | Correct? / Change to |
|---|---|---|---|
| Andalucía | € 5,790 | 13,000: 9.5%; 21,100: 12%; 35,200: 15%; 60,000: 18.5%; above: 22.5% | |
| Aragón | € 5,550 | 13,072.50: 9.5%; 21,210: 12%; 36,960: 15%; 52,500: 18.5%; 60,000: 20.5%; 80,000: 23%; 90,000: 24%; 130,000: 25%; above: 25.5% | |
| Asturias | € 6,105 | 12,450: 9%; 17,707.20: 12%; 33,007.20: 14%; 53,407.20: 19.2%; 70,000: 21.5%; 90,000: 22.5%; 175,000: 25%; above: 26% | |
| Canarias | € 5,606 | 13,748: 9%; 19,422: 11.5%; 35,924: 14%; 57,566: 18.5%; 93,268: 23.5%; 123,745: 25%; above: 26% | |
| Cantabria | € 5,550 | 13,000: 8.5%; 21,000: 11%; 35,200: 14.5%; 60,000: 18%; 90,000: 22.5%; above: 24.5% | |
| Castilla y León | € 5,550 | 12,450: 9%; 20,200: 12%; 35,200: 14%; 53,407.20: 18.5%; above: 21.5% | |
| Castilla-La Mancha | € 5,550 | 12,450: 9.5%; 20,200: 12%; 35,200: 15%; 60,000: 18.5%; above: 22.5% | |
| Cataluña | € 5,550 | 12,500: 9.5%; 22,000: 12.5%; 33,000: 16%; 53,000: 19%; 90,000: 21.5%; 120,000: 23.5%; 175,000: 24.5%; above: 25.5% | |
| Extremadura | € 5,550 | 12,450: 7.75%; 20,200: 9.75%; 24,200: 16%; 35,200: 17.5%; 60,000: 21%; 80,200: 23.5%; 99,200: 24%; 120,200: 24.5%; above: 25% | |
| Galicia | € 5,789 | 12,985.35: 9%; 21,068.60: 11.65%; 35,200: 14.9%; 60,000: 18.4%; above: 22.5% | |
| Illes Balears | € 5,550 | 10,000: 9%; 18,000: 11.25%; 30,000: 14.25%; 48,000: 17.5%; 70,000: 19%; 90,000: 21.75%; 120,000: 22.75%; 175,000: 23.75%; above: 24.75% | |
| La Rioja | € 5,550 | 12,450: 8%; 20,200: 10.6%; 35,200: 13.6%; 40,000: 17.8%; 50,000: 18.3%; 60,000: 19%; 120,000: 24.5%; above: 27% | |
| Madrid | € 5,956.65 | 13,362.22: 8.5%; 19,004.63: 10.7%; 35,425.68: 12.8%; 57,320.40: 17.4%; above: 20.5% | |
| Murcia | € 5,550 | 12,450: 9.5%; 20,200: 11.2%; 34,000: 13.3%; 60,000: 17.9%; above: 22.5% | |
| Comunitat Valenciana | € 6,105 | 12,000: 8.8%; 22,000: 11.7%; 32,000: 14.6%; 42,000: 17%; 52,000: 19.4%; 62,000: 21.9%; 72,000: 24.4%; 100,000: 26.1%; 150,000: 27.35%; 200,000: 28.35%; above: 29.35% | |

### Italy

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/it-it/calculators/finance/property-tax` | "L’abitazione principale è esente, tranne quelle di lusso nelle categorie catastali A/1, A/8 e A/9." | The main home is exempt, except luxury categories | Dipartimento delle Finanze, IMU | |
| 2 | property-tax | "per gli altri fabbricati quella base è lo 0,86% e può arrivare in genere all’1,06%" | Base rate 0.86%, usually up to 1.06% | Dipartimento delle Finanze, IMU | |
| 3 | property-tax | "rivaluta la rendita catastale del 5% e moltiplica per 160" | Raise the cadastral income by 5% and multiply by 160 | Dipartimento delle Finanze, IMU | |
| 4 | property-tax | "l’acconto entro il 16 giugno e il saldo entro il 16 dicembre" | Payment dates: 16 June and 16 December | Dipartimento delle Finanze, IMU | |
| 5 | `/it-it/countries/it/social-security` | "oltre 56.224 € si aggiunge l’1%" (on top of 9.19%) | An extra 1% applies above € 56,224 in 2026 | INPS, 2026 pay limits | |
| 6 | social-security | "nel 2026 i contributi pensionistici si fermano a 122.295 € di retribuzione" only if first insured after 1995 | Pension contributions stop at € 122,295 | INPS, 2026 pay limits | |
| 7 | `/it-it/countries/it/capital-gains` | "Per le plusvalenze ordinarie su titoli l’aliquota è del 26%, qualunque sia la durata del possesso." | Ordinary securities gains: 26%, whatever the holding period | No source listed in the page answers; see the calculator notes | |
| 8 | capital-gains | "Le minusvalenze su titoli possono ridurre le plusvalenze della stessa natura realizzate nello stesso anno e nei quattro successivi." | Losses can reduce similar gains in the same year and the next four | No source listed in the page answers | |

### Netherlands

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/nl-nl/calculators/finance/retirement` | "In 2026 en 2027 is de AOW-leeftijd 67 jaar. Vanaf 2028 is dat 67 jaar en 3 maanden." | State pension age: 67 in 2026 and 2027; 67 years and 3 months from 2028 | Rijksoverheid, AOW | |
| 2 | `/nl-nl/calculators/finance/property-tax` | "binnen zes weken na de datum op de aanslag of beschikking" | Object to the property value within six weeks of the date on the notice | No source listed for this claim | |
| 3 | `/nl-nl/calculators/finance/auto-loan` | "hoogstens 1% van het bedrag dat je eerder aflost, of 0,5% als het contract nog een jaar of korter loopt" | Consumer loan early repayment fee: at most 1%, or 0.5% in the last year | AFM, loans | |
| 4 | `/nl-nl/guides/practical/how-to-compare-loan-offers` | "In 2026 mag een consumptieve lening hoogstens 12% per jaar kosten, vanaf 1 januari 2027 is dat 13%." | Maximum yearly credit cost: 12% in 2026, 13% from 1 January 2027. **Update in January** | Rijksoverheid, maximum loan interest | |
| 5 | `/nl-nl/calculators/finance/mortgage` | "Je mag de rente in 2026 aftrekken tegen hoogstens 37,56%, en voor een nieuwe hypotheek moet je binnen 30 jaar minstens annuïtair aflossen." | Interest is deductible at up to 37.56%; new loans must be repaid within 30 years | Rijksoverheid, mortgage interest | |
| 6 | mortgage | "Daarvoor moet je in 2026 onder meer 18 tot 35 jaar zijn, en de woning mag hoogstens € 555.000 waard zijn." | First-buyer tax exemption: age 18 to 35, home up to € 555,000 | No source listed for this claim | |
| 7 | mortgage | "Je mag hoogstens 100% van de woningwaarde lenen, met een uitzondering voor energiebesparende maatregelen." | Maximum loan is 100% of the home value, with an energy exception | AFM, mortgages | |
| 8 | property-tax | "0,0871%, het gemiddelde tarief voor eigenaren in 2026" | Average owner property tax rate in 2026 | COELO 2026 | |

### Brazil

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/pt-br/calculators/finance/vat` | "O ICMS real é cobrado por dentro, porque faz parte da própria base, e os mesmos R$ 1.000 viram R$ 1.219,51." | ICMS is part of its own base, so R$ 1,000 at 18% becomes R$ 1,219.51 | Lei Complementar 87/1996 | |
| 2 | vat | "Para simular isso aqui, digite 21,95% em vez de 18%." | To copy this, enter 21.95% instead of 18% | Calculated by the site | |
| 3 | `/pt-br/countries/br/social-security` | "Os salários são somados para achar a alíquota, respeitando o teto. Esta calculadora considera um só emprego, então avise as duas empresas para que o desconto seja feito corretamente." | With two jobs, salaries are added together up to the ceiling; tell both employers | The INSS table is listed; no source for this advice | |
| 4 | social-security | "É de R$ 988,09 por mês. Quem ganha mais do que o teto de R$ 8.475,55 paga esse mesmo valor" | Maximum INSS deduction in 2026: R$ 988.09 | INSS, monthly table | |
| 5 | `/pt-br/countries/br/income-tax` | "Quem recebe R$ 60.000 por ano, ou R$ 5.000 por mês, não paga Imposto de Renda em 2026." | No income tax on R$ 60,000 a year | Lei 15.270/2025 | |
| 6 | income-tax | "o imposto anual é de R$ 3.387,01, já com a redução parcial que vale entre R$ 60.000,01 e R$ 88.200" | Tax on R$ 72,000, after partial relief (**example**) | Receita Federal 2026; Lei 15.270/2025 | |
| 7 | income-tax | "O 13º tem tributação separada" | The 13th salary is taxed separately | Receita Federal 2026 | |

Portugal's income tax page is also in Portuguese. A Brazilian expert should **not** check it; it needs a Portuguese one, after problem 1 above is fixed.

### Russia

Page: `/ru-ru/calculators/finance/mortgage` unless another path is shown.

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | mortgage | "Имущественный вычет дают с расходов на жильё до 2 млн ₽ и с процентов по ипотеке до 3 млн ₽." | Deduction limits: 2 million roubles for the home and 3 million for interest | No source listed for this claim | |
| 2 | mortgage | "При ставке 13 % это возврат до 260 000 ₽ и до 390 000 ₽." | At 13%, up to 260,000 and 390,000 roubles back. What applies to income taxed at 15% or more? | Calculated by the site | |
| 3 | mortgage | "Да, если вы платите НДФЛ." | Yes, if you pay personal income tax. Is this condition enough? | No source listed | |
| 4 | `/ru-ru/countries/ru/income-tax` | "Вернуть можно не больше налога, который вы заплатили за год." | You cannot get back more than the tax paid that year. Can the rest be carried forward for a home? | No source listed | |
| 5 | income-tax | "до 2,4 млн ₽ — 13 %, от 2,4 до 5 млн — 15 %, от 5 до 20 млн — 18 %, от 20 до 50 млн — 20 %, свыше 50 млн — 22 %" | Income tax steps for 2026 | Tax Code, article 224 | |

### Turkey

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/tr-tr/calculators/finance/loan` | "BDDK’nin 17 Aralık 2026 kararına göre vade 250.000 TL’ye kadar en çok 36, üzerinde 24 aydır." | Consumer loan: at most 36 months up to 250,000 lira, 24 months above. Is exactly 250,000 in the first group? | The page does not link the decision. A code note names BDDK decision 11620 | |
| 2 | loan | Same claim | From which date does it apply, and does it also cover refinancing? | As above | |
| 3 | `/tr-tr/calculators/finance/mortgage` | "kalan vade 36 ayı aşmıyorsa erken ödenen anaparanın %1’i, aşıyorsa %2’sidir" | Early repayment fee: at most 1% if 36 months or less remain, otherwise 2% | Ministry of Trade, home finance contracts | |
| 4 | mortgage | "Değişken faizli kredide tazminat istenemez." | No fee on variable-rate loans | Ministry of Trade, home finance contracts | |
| 5 | loan | "KKDF ve BSMV dahil değildir." | The two taxes on consumer loan interest are not included | Ministry of Trade, consumer loans | |
| 6 | `/tr-tr/calculators/finance/auto-loan` | "BDDK, kredinin araç bedeline oranını ve en uzun vadeyi aracın fiyatına göre sınırlar." | The regulator limits car loan share and term by car price | No source listed for this claim | |
| 7 | mortgage | "oran evin değerine ve enerji sınıfına göre değişir" | The mortgage share limit depends on home value and energy class | No source listed for this claim | |

### Japan

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/ja-jp/calculators/finance/vat` | 「飲食料品の税率は、2027年4月から2年間は1%に下がります。」 | Tax on food falls to 1% for two years from April 2027. Does it also exclude alcohol and eating out? | National Tax Agency, rate cut page | |
| 2 | `/ja-jp/countries/jp/income-tax` | 「給与だけで、ほかの控除がない場合、年収178万円までは所得税がかかりません。」 | No income tax up to ¥1.78 million of salary | Tax Agency No. 1410 and 1199 | |
| 3 | income-tax | 「給与所得控除74万円と基礎控除104万円を合わせた額です。」 | Made of a ¥740,000 salary deduction and a ¥1,040,000 basic deduction | Tax Agency No. 1410 and 1199 | |
| 4 | Calculator only | Basic deduction: ¥1,040,000 up to ¥4.89 million of income; ¥670,000 up to ¥6.55 million; ¥620,000 up to ¥23.5 million | The steps used by the code | Tax Agency No. 1199 | |
| 5 | `/ja-jp/countries/jp/salary` | 「所得税等は147,534円になります。」 | Tax on ¥6 million with ¥900,000 of social insurance (**example**) | Tax Agency No. 2260 | |
| 6 | income-tax | 「2.1%の復興特別所得税を加え、1円未満を切り捨てる」 (shortened) | Add the 2.1% reconstruction tax and drop fractions of a yen | Tax Agency No. 2260 | |
| 7 | income-tax | 「住民税の基準はこれとは別です。」 | Resident tax has its own threshold | Ministry of Internal Affairs, resident tax | |

### China

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/zh-cn/calculators/finance/mortgage` | “商业性个人住房贷款不分首套、二套，最低首付比例不低于15%。各城市可以定得更高” | Minimum down payment is 15% for first and second homes; cities may set more | Guangming Net, 30 September 2024 (a news report) | |
| 2 | mortgage | “面积不超过120平方米、总价不超过150万元，可享年化1个百分点的贴息，最长5年，贴息贷款额最高100万元” | First-home subsidy from 1 October 2026: 1 point for up to 5 years, on up to ¥1 million | No source listed for this claim | |
| 3 | `/zh-cn/calculators/finance/property-tax` | “个人所有的非营业用房产免税。例外是上海、重庆的试点” | Homes for personal use are exempt, except for the Shanghai and Chongqing trials | Provisional Regulations on Property Tax; no source for the trials | |
| 4 | property-tax | “自用的按房产原值减除10%到30%后的余值，税率1.2%” and “出租的按租金收入计算，条例规定税率为12%” | Business property: 1.2% of the reduced original value; rented: 12% of rent | Provisional Regulations on Property Tax | |
| 5 | `/zh-cn/calculators/finance/retirement` | “从2025年起，法定退休年龄用15年逐步调整：男职工到63岁，女职工分别到55岁或58岁。” | Retirement age rises over 15 years: men to 63, women to 55 or 58 | State decision on retirement age | |
| 6 | `/zh-cn/calculators/finance/pension` | “上限是每年12,000元，存入的钱在限额内可以税前扣除，领取时单独按3%缴纳个人所得税。” | Personal pension: ¥12,000 a year, deductible, taxed at 3% when paid out | Jiangsu tax office | |
| 7 | pension | “单位缴费每年不超过参加年金职工工资总额的8%，单位和职工合计不超过12%。” | Company pension: employer up to 8%, both together up to 12% | State Council Gazette 2026 | |
| 8 | pension | “要看缴费年限、缴费基数、当地计发基数和个人账户余额，本工具算不出来。” | The basic pension depends on several records; this tool cannot work it out | No source listed | |

### Countries without their own table

United Arab Emirates, India, Canada, Australia, Austria, Switzerland, Belgium, Mexico, Portugal and Poland. Use their file in [country-tools](expert-texts/country-tools/). Ask for a tax adviser licensed in that country, and check the licence with the body that issued it. For the UAE, please check four points: no income tax on wages, the end-of-service gratuity (21 and 30 days of basic pay, limit of two years' pay), the cost of unemployment insurance (up to AED 5 or AED 10 a month) and who pays into the state pension scheme.

### Health, all languages

The tool always uses WHO limits: below 18.5, 18.5 to below 25, 25 to below 30, and 30 or more. It does not ask for age.

| # | Page | Claim on the site | English meaning | Source used by the site | Correct? / Change to |
|---|---|---|---|---|---|
| 1 | `/pt-br/calculators/health/bmi` | "A partir dos 60 anos, a referência do Ministério da Saúde é outra: entre 22 e 27." | From age 60 the Brazilian reference is 22 to 27. **The tool does not apply it** | Ministério da Saúde | |
| 2 | `/nl-nl/calculators/health/bmi` | "Voor 70-plussers houdt het Voedingscentrum 22 tot 28 aan." | For people over 70 the range is 22 to 28. **The tool does not apply it** | Voedingscentrum | |
| 3 | `/ja-jp/calculators/health/bmi` | 「25以上が肥満です。WHOは30以上を肥満とするため、国によって判定が異なります。」 | In Japan 25 or more is obesity; WHO uses 30 | Ministry of Health, e-HealthNet | |
| 4 | `/zh-cn/calculators/health/bmi` | “24至低于28为超重，28及以上为肥胖” | In China 24 is overweight and 28 is obesity | National Health Commission, 2024 | |
| 5 | `/en-gb/calculators/health/bmi` | "The NHS uses lower limits for some ethnic backgrounds, because health risks can start sooner." | The tool does not apply these lower limits | NHS BMI calculator | |
| 6 | BMI pages in de, fr, es, it, nl, pt, ru, tr, ja and zh | German example: "richtet sich an Personen ab 20 Jahren" | The categories are for people aged 20 or more. Is 20 right for your country, or 18? | WHO; the English page's calculator notes cite the CDC | |
| 7 | `/en-us/calculators/health/water-intake` | "35 ml of fluid per kilogram of body weight ... a day from all drinks" (shortened) | Does 35 ml per kg mean drinks only, or drinks and food? The languages disagree | No source listed for the US page; the German page uses the DGE | |
| 8 | Calorie tool, all languages (calculator only) | "Lose" takes 500 kcal a day off. It gives no result below 1,000 kcal or, for weight loss, with a BMI under 18.5 | Are these safety limits suitable? | No source listed | |

For the last checklist item, **native speaker**, no professional register is needed. Ask for someone who lives in the country, and give them the same pages.

## 3. Email for the owner to send

Send it yourself, to one expert at a time. Replace the words in square brackets.

> **Subject:** Paid check of [number] tax / loan / health statements on a calculator website
>
> Dear [name],
>
> I run The Calculators House, a free website with calculators. I found you through [name of the register].
>
> I am looking for a qualified person to check [number] short statements for [country]. They are in the attached table, with the page and the source we used. For each one, please write "correct" or tell us what to change. If you cannot judge a statement, please say so.
>
> The texts were prepared with AI help and checked against public sources. No qualified expert has checked them yet.
>
> Could you tell me your fee, how long it would take, and whether this is within your qualification?
>
> If you agree, we would like to show your name, qualification, a link to your public register entry and the review date on the pages you checked. **We will do this only with your written consent.** You can do the check without being named, and your fee does not depend on your answers or on being named.
>
> Kind regards,
> [your name]
> [your contact details]

Before sending, check that the sentence about how the texts were prepared is true, and change it if not. If you will not pay, remove "Paid" and say so clearly.

## 4. After the review

### Consent text

Ask the expert to complete this and send it back from their own email address, or signed. Keep the reply.

> I, [full name], checked the pages listed below on [date]. I checked them myself, in the language shown.
>
> Pages and languages: [list every page address]
>
> My qualification: [exact title]. My public register entry: [link].
>
> I agree that The Calculators House shows my name, my qualification, the link to my register entry and the date of my review on these pages. I understand that the same details are also placed in the page code for search engines.
>
> My name may be used only for these pages and for the version I checked. If the checked text changes in an important way, I must be asked again or my name must be removed.
>
> I can withdraw this consent at any time by writing to [email]. My name will then be removed from the website.
>
> Name, date, signature: ____________________

This is a simple text, not legal advice. Local privacy rules may ask for more.

### Fields in `src/config/reviewers.ts`

Add one entry to `REVIEWERS` only when **all** of these are true: the expert did the check, the corrections are on the site, the register link confirms the qualification, and you have the written consent.

| Field | What to write | Rule |
|---|---|---|
| `name` | Name exactly as in the register | Never invented or shortened without asking |
| `qualification` | The title readers will see | Must match the register entry |
| `profile` | Full link to the public page that confirms the person | Open it first. If the register has no direct link to a person, ask for another official page |
| `covers` | The pages checked, without the language part, for example `/countries/de/salary` | List exact pages. A short path such as `/calculators/finance` would put the name on **every** finance page |
| `locales` | The language versions checked, for example `de-DE` | Every page in `covers` is claimed for every language here. Use separate entries if they differ |
| `reviewed` | Date of the review, written as `YYYY-MM-DD` | The real date |

Empty form, to be filled in with real details only:

```ts
{
  name: "",
  qualification: "",
  profile: "",
  covers: [],
  locales: [],
  reviewed: "",
},
```

Good to know:

- The name appears under the quick answer on the page and in the page code for search engines.
- Only one reviewer is shown for each page. If two entries match, the first one is used.
- If the expert checked only the statements in this pack, and not the whole page, tell them that the name appears for the page. Ask them to read the full page before agreeing.
- After adding an entry, open each page on the local server and check the name, link and date.
