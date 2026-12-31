/**
 * How much of what a state owes pays the rate of the day: single figures from the debt offices and central banks themselves, each typed in
 * from the page that its locator names. Empty where nobody says it in a way that can be compared, no guess.
 * Not taken: the ECB's table of debt "at a variable rate". Italy counts bonds tied to prices in it and France doesn't.
 * Run: node scripts/data/state_floating.mjs
 */
import { keep } from '../world/records.mjs';

/** The day the pages were read. It changes when they are read again. */
const read = '2026-12-31';
const FACT = 'state_debt_floating';

/** Millions of dollars held by the public on 30 November 2026. */
const usa = { floating: 682_718.2768, all: 33_083_222.5792766 };
/** Parts of all debt of the State Treasury, September 2026. Coupons that follow prices are counted as floating there. */
const poland = { floating: 0.272, withPrices: 0.036 };
const turkey = 0.293;
/** What one point less for twelve months does to gross debt, and that debt, both against GDP, October 2026. */
const brazil = { onePoint: 0.49, debt: 83.7 };
/** The same in billions of reais, as a second way to the share. */
const inReais = { onePoint: 66.0, debt: 11_300 };
/** One point on all of the debt would be a hundredth of it. */
const follows = ({ onePoint, debt }) => onePoint / (debt / 100);
if (Math.abs(follows(brazil) - follows(inReais)) > 0.01) {
  throw new Error('Brazil: the share against GDP and the share in reais differ');
}

const same = { indicator: FACT, category: '', unit: 'share', year: 2026, quality: 'measured', method_id: 'm_state_debt_floating' };
const facts = [
  {
    ...same, iso3: 'USA', value: (usa.floating / usa.all).toFixed(3), source_id: 'us_treasury_mspd',
    locator: 'Summary of Treasury Securities Outstanding, 30 November 2026, held by the public: Floating Rate Notes against Total Public Debt Outstanding',
    note: 'Without bills. They are due within a year and are sold anew at the new rate, which the years until debt falls due already hold',
  },
  {
    ...same, iso3: 'POL', value: (poland.floating - poland.withPrices).toFixed(3), source_id: 'pl_mf_debt_newsletter',
    locator: 'September 2026, p. 9: floating rate instruments 27.2% of State Treasury debt, of which 3.6 points have coupons that follow prices',
    note: 'Debt of the State Treasury, without towns and funds',
  },
  {
    ...same, iso3: 'TUR', value: turkey.toFixed(3), source_id: 'tr_debt_report',
    locator: 'June 2026, p. 14, currency and interest composition of central government debt, end of May 2026: floating 29.3%, tied to prices 5.0%',
    note: 'Half of it is in foreign money or gold, where the rate is not that of the central bank of the country: 14.2 of the 29.3 points',
  },
  {
    ...same, iso3: 'BRA', value: follows(brazil).toFixed(3), source_id: 'bcb_fiscal_2026_11', quality: 'estimated', method_id: 'm_state_debt_floating_brazil',
    locator: 'Press note of 30 November 2026, p. 3: one point less on the Selic rate for twelve months takes 0.49% of GDP off gross debt of 83.7% of GDP',
    note: 'Worked out, not published. With what the central bank borrows from banks for a few days, which is part of gross debt in Brazil',
  },
];
const check = { indicator: FACT, category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: 'researcher-1', checked_on: read };
const checks = [
  { ...check, iso3: 'USA', note: 'We read no second source. Notes, bonds, bills and the rest add up to the total in the same table' },
  { ...check, iso3: 'POL', note: 'We read no second source that leaves out bonds tied to prices' },
  { ...check, iso3: 'TUR', note: 'We read no second source. Fixed, floating and tied to prices add up to 100%, and it was 29.6% at the end of 2025' },
  { ...check, iso3: 'BRA', note: 'We read no second source. The same table in reais gives 66.0 of 11,300 billion for one point, so 58.4%' },
];
await keep({
  by: 'researcher-1',
  mine: (row) => row.indicator === FACT,
  facts,
  checks,
  sources: [
    { source_id: 'us_treasury_mspd', title: 'Monthly Statement of the Public Debt: summary of Treasury securities outstanding', publisher: 'U.S. Department of the Treasury', url: 'https://fiscaldata.treasury.gov/datasets/monthly-statement-public-debt/summary-of-treasury-securities-outstanding', accessed: '2026-12-30', licence: 'Free for any use, also commercial (fiscaldata.treasury.gov, About)' },
    { source_id: 'pl_mf_debt_newsletter', title: 'State Treasury debt, newsletter, September 2026', publisher: 'Ministry of Finance of Poland', url: 'https://www.gov.pl/attachment/9ea6fa87-66f1-4118-a3a3-082eef413770', accessed: '2026-12-30', licence: 'quoted for a single figure; texts of gov.pl are under CC BY-SA 4.0' },
    { source_id: 'tr_debt_report', title: 'Public Debt Management Report, June 2026', publisher: 'Ministry of Treasury and Finance of Turkey', url: 'https://ms.hmb.gov.tr/uploads/sites/2/2026/07/Web_Public_Debt_Management_Report_June_2026-cd97c732d17a32a0.pdf', accessed: read, licence: 'quoted for a single figure; the ministry keeps all rights' },
    { source_id: 'bcb_fiscal_2026_11', title: 'Estatísticas fiscais, press note of 30 November 2026', publisher: 'Banco Central do Brasil', url: 'https://www.bcb.gov.br/content/estatisticas/hist_estatisticasfiscais/202611_Texto_de_estatisticas_fiscais.pdf', accessed: read, licence: 'quoted for a single figure; the central bank keeps all rights' },
  ],
  methods: [
    {
      method_id: 'm_state_debt_floating', title: 'How much of what the state owes pays the rate of the day',
      explanation: `Most states borrow at a rate that stays the same until the loan falls due. Some of the debt pays a rate that is set anew every few months or even every day. When the central bank moves its rate, that part costs more or less almost at once.

We take the figure of the debt office itself and leave out bonds whose interest follows prices, since that is another matter. Countries count different things as debt of the state, so the note at each number says what is in it.

Most countries have no number here. That doesn't mean zero: we found no figure that says the same thing.`,
      formula: 'share = debt with a rate that is set anew, without what follows prices / all debt', inputs: '',
    },
    {
      method_id: 'm_state_debt_floating_brazil', title: 'How much of the debt of Brazil pays the rate of the day',
      explanation: `The central bank of Brazil says what one point less on its rate, held for twelve months, takes off the debt of the state: 0.49% of GDP. If all debt paid the rate of the day it would be a hundredth of the debt, 0.84% of GDP. So 58.5% of it does.

This leaves out that some debt falls due within these twelve months and is replaced at the new rate. If the central bank counts that, the true share is somewhat lower.`,
      formula: 'share = what one point for a year does to the debt / one hundredth of the debt', inputs: '',
    },
  ],
  formulas: [
    { method_id: 'm_state_debt_floating', formula_tex: String.raw`f = \dfrac{V - P}{D}`, where: 'f: part that pays the rate of the day [state_debt_floating] | V: debt whose rate is set anew | P: of that, what follows prices | D: all debt counted', numbers_tex: '', values: '' },
    { method_id: 'm_state_debt_floating_brazil', formula_tex: String.raw`f = \dfrac{\Delta D}{0.01\,D}`, where: 'f: part that pays the rate of the day [state_debt_floating] | \\Delta D: what one point less for twelve months takes off the debt | D: the debt', numbers_tex: '', values: '' },
  ],
});
console.log(facts.map((row) => row.iso3 + ' ' + row.value).join(', '));
