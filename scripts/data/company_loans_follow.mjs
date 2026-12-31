// Which part of companies' bank loans follows the rate of the central bank: United States, United Kingdom, Japan, Korea and Russia.
// The euro area, Brazil and Turkey come from running_loans*.mjs. See docs/research/running_loans.md.
// Every figure below was read by hand in the place that its record names. Run: node scripts/data/company_loans_follow.mjs
import { keep } from '../world/records.mjs';

/** The day the pages were read. */
const READ = '2026-12-31';
const ME = 'researcher-1';
const INDICATOR = 'company_loans_moving_rate';
const percent = share => `${(share * 100).toFixed(1)}%`;
const sum = numbers => numbers.reduce((all, one) => all + one, 0);

/** Loans of companies from large banks in March 2017, billions of dollars: at a rate that floats, and all. */
const USA = { floating: 2188, all: 2596 };

/**
 * What companies pay on running loans in the United Kingdom, percent, at the end of each month from October 2025 to September 2026:
 * on all loans (HSDC), on those with a floating rate (BI58) and on those with a fixed rate (BJ76). Then the same for small and
 * medium-sized companies (Z6LN, Z6LQ, Z6I6).
 */
const GBR = [
  [5.91, 6.06, 5.06, 5.83, 6.06, 4.92],
  [5.86, 6, 5.08, 5.76, 5.97, 4.98],
  [5.8, 5.91, 5.26, 5.8, 5.97, 5.31],
  [5.77, 5.87, 5.27, 5.79, 5.95, 5.32],
  [5.8, 5.9, 5.33, 5.81, 5.95, 5.4],
  [5.78, 5.86, 5.35, 5.83, 5.96, 5.44],
  [5.76, 5.83, 5.39, 5.84, 5.96, 5.49],
  [5.79, 5.87, 5.38, 5.83, 5.94, 5.48],
  [5.82, 5.85, 5.67, 5.94, 5.95, 5.89],
  [5.84, 5.87, 5.68, 5.95, 5.97, 5.91],
  [5.86, 5.89, 5.71, 5.96, 5.96, 5.94],
  [5.82, 5.84, 5.72, 5.96, 5.96, 5.98],
];
/** The rate on all loans is the mean of both kinds. So it says how much of each there is. Months in which both cost nearly the same count little. */
const floating = at => sum(GBR.map(month => month[at] - month[at + 2])) / sum(GBR.map(month => month[at + 1] - month[at + 2]));

/**
 * Japan at the end of March 2026: loans of companies tied to market rates, to the short-term and to the long-term prime rate, by group of banks,
 * measured in the chart. And what each group lends in all, November 2026, in 100 million yen.
 */
const JPN = [
  { banks: 'the largest banks', market: 0.594, prime: 0.035, long: 0, lends: 2_823_291 },
  { banks: 'regional banks', market: 0.317, prime: 0.219, long: 0.03, lends: 3_227_817 },
  { banks: 'cooperative (shinkin) banks', market: 0.086, prime: 0.361, long: 0.082, lends: 805_509 },
];
const together = part => sum(JPN.map(group => part(group) * group.lends)) / sum(JPN.map(({ lends }) => lends));
const japan = together(({ market, prime }) => market + prime);

const METHOD = 'm_company_loans_follow';
const COUNTRIES = [
  {
    iso3: 'USA',
    value: USA.floating / USA.all,
    year: '2017',
    source_id: 'fed_note_company_debt_2017',
    locator: 'Table 1: 2,188 of 2,596 billion dollars that companies owe large banks have a floating rate, March 2017',
    quality: 'estimated',
    note: 'From the register of loans of large banks. We take the same part for smaller banks, which may lend more at a fixed rate. The rates that such loans follow move about one for one with the rate of the Federal Reserve',
    check: {
      check: 'range',
      result: 'no_second_source',
      note: 'No second figure for companies alone. Of all loans of American banks but first loans on homes, 66.9% ended or got a new rate within a year in September 2026 (FDIC, sums of LNOT3LES and LNOT3T12 over the six groups). That counts loans on offices and cars too, which more often have a fixed rate',
    },
  },
  {
    iso3: 'GBR',
    value: floating(0),
    year: '2026',
    source_id: 'boe_bankstats_g14',
    locator: 'Table G1.4, private non-financial companies, stock rates: HSDC, BI58 and BJ76, October 2025 to September 2026',
    quality: 'estimated',
    note: 'Calculated from what companies pay on all loans, on those with a floating rate and on those with a fixed one. Loans in pounds, without overdrafts, which follow too',
    check: {
      check: 'second_source',
      result: 'agrees',
      second_source_id: 'boe_overground_small_2024',
      second_value: '0.8',
      second_year: '2024',
      compared_value: floating(3).toPrecision(3),
      difference_pct: ((floating(3) / 0.8 - 1) * 100).toFixed(1),
      note: `The Bank of England writes that over 80% of ordinary loans to small and medium-sized companies float. The same sum for these companies gives ${percent(floating(3))}, with the loans of the pandemic that all had a fixed rate`,
    },
  },
  {
    iso3: 'JPN',
    value: japan,
    year: '2026',
    source_id: 'boj_fsr_2026_10',
    locator: 'Chart III-1-12, end of March 2026, bars measured; weights: loans by group of banks (boj_principal_figures), November 2026',
    quality: 'estimated',
    note: `Loans tied to market rates or to the short-term prime rate: ${JPN.map(({ banks, market, prime }) => `${percent(market + prime)} at ${banks}`).join(', ')}. The weights are all loans, as those to companies alone aren’t published by group. Loans tied to the long-term prime rate aren’t counted. With them it would be ${percent(japan + together(({ long }) => long))}`,
    check: {
      check: 'second_source',
      result: 'agrees',
      second_source_id: 'boj_fsr_2024_10',
      second_value: '0.563',
      second_year: '2023',
      difference_pct: ((japan / 0.563 - 1) * 100).toFixed(1),
      note: 'An older report of the same bank, chart IV-1-15, measured: the part of loans with a floating rate at the largest and the regional banks together, fiscal 2023',
    },
  },
  {
    iso3: 'KOR',
    value: 0.705,
    year: '2026',
    source_id: 'money_today_korea_2026',
    locator: 'Loans of companies at deposit-taking banks, end of July 2026, from the Economic Statistics System of the Bank of Korea',
    quality: 'measured',
    note: 'A newspaper quotes the central bank, whose own tables need a key. A year before it was 60.8%. Fixed loans that run for less than a year aren’t counted, so by our measure it is at least this much',
    check: { check: 'second_source', result: 'no_second_source', note: 'The same article gives 29.5% with a fixed rate, and both add up to 100%' },
  },
  {
    iso3: 'RUS',
    value: 2 / 3,
    year: '2026',
    source_id: 'cbr_stability_2026_1',
    locator: 'Page 3: two thirds of the loans of companies were made at a floating rate',
    quality: 'measured',
    note: 'The central bank gives no decimals. It writes that a lower key rate therefore cuts what companies pay without anything else being done',
    check: { check: 'second_source', result: 'no_second_source', note: 'Only the central bank has this' },
  },
];

const facts = COUNTRIES.map(({ iso3, value, year, source_id, locator, quality, note }) => ({
  iso3,
  year,
  source_id,
  locator,
  quality,
  note,
  indicator: INDICATOR,
  category: '',
  value: value.toPrecision(3),
  unit: 'share',
  method_id: quality === 'estimated' ? METHOD : '',
}));
const checks = COUNTRIES.map(({ iso3, check }) => ({ iso3, indicator: INDICATOR, category: '', checked_by: ME, checked_on: READ, ...check }));
const JAPAN_LICENCE = 'quoted for a single figure; the central bank keeps all rights';

await keep({
  by: ME,
  mine: ({ iso3, indicator }) => indicator === INDICATOR && COUNTRIES.some(country => country.iso3 === iso3),
  facts,
  checks,
  sources: [
    { source_id: 'fed_note_company_debt_2017', title: 'Potential increase in corporate debt interest rate payments from changes in the federal funds rate, FEDS Notes, 15 November 2017', publisher: 'Board of Governors of the Federal Reserve System', url: 'https://www.federalreserve.gov/econres/notes/feds-notes/potential-increase-in-corporate-debt-interest-rate-payments-from-changes-in-the-federal-funds-rate-20171115.htm', accessed: READ, licence: 'Public domain (US government work)' },
    { source_id: 'boe_bankstats_g14', title: 'Bankstats, table G1.4: what banks pay and ask on average', publisher: 'Bank of England, Bankstats', url: 'https://www.bankofengland.co.uk/statistics/tables', accessed: READ, licence: 'Open Government Licence v3.0' },
    { source_id: 'boe_overground_small_2024', title: 'How are higher borrowing costs affecting debt-servicing pressures for small businesses? Bank Overground, 2024', publisher: 'Bank of England', url: 'https://www.bankofengland.co.uk/bank-overground/2024/how-are-higher-borrowing-costs-affecting-debt-servicing-pressures-for-small-businesses', accessed: READ, licence: 'quoted for a single figure; the central bank keeps all rights' },
    { source_id: 'boj_fsr_2026_10', title: 'Financial System Report, October 2026', publisher: 'Bank of Japan', url: 'https://www.boj.or.jp/en/research/brp/fsr/data/fsr261023a.pdf', accessed: READ, licence: JAPAN_LICENCE },
    { source_id: 'boj_fsr_2024_10', title: 'Financial System Report, October 2024', publisher: 'Bank of Japan', url: 'https://www.boj.or.jp/en/research/brp/fsr/data/fsr241024a.pdf', accessed: READ, licence: JAPAN_LICENCE },
    { source_id: 'boj_principal_figures', title: 'Principal figures of financial institutions, November 2026', publisher: 'Bank of Japan', url: 'https://www.boj.or.jp/en/statistics/dl/depo/kashi/kasi2611.pdf', accessed: READ, licence: 'quoted for figures; the central bank keeps all rights' },
    { source_id: 'money_today_korea_2026', title: 'Loans of companies in Korea, 31 August 2026', publisher: 'Money Today', url: 'https://www.mt.co.kr/en/living/2026/08/31/2026083114023347056', accessed: READ, licence: 'quoted for a single figure of the Bank of Korea' },
    { source_id: 'cbr_stability_2026_1', title: 'Financial stability review, fourth quarter of 2025 and first quarter of 2026 (in Russian)', publisher: 'Bank of Russia', url: 'https://www.cbr.ru/Collection/Collection/File/60978/4q_2025_1q_2026.pdf', accessed: READ, licence: 'quoted for a single figure; the central bank keeps all rights' },
  ],
  methods: [
    {
      method_id: METHOD,
      title: 'Which part of companies’ loans follows the bank’s rate, in three countries',
      explanation:
        'No table has this part in the same form for every country. So we take what each central bank has.\n\nUnited States\nLarge banks report every larger loan to the Federal Reserve. We divide what companies owe at a floating rate by all that they owe, and take the same part for smaller banks. The figure is from 2017, the newest that we found at an open place.\n\nUnited Kingdom\nThe Bank of England publishes what companies pay on average: on all loans, on those with a floating rate and on those with a fixed rate. The first is the mean of the other two, each counted by how much is owed. If all pay 5.9%, the floating ones 6.1% and the fixed ones 5.1%, then the floating ones are about 80%. We add up twelve months, since the rates are rounded.\n\nJapan\nThe Bank of Japan shows in a chart what the rate of loans is tied to, for three groups of banks. We measured the bars, add the loans tied to market rates and to the short-term prime rate, and count each group by how much it lends.\n\nFixed loans that run for less than a year would count too, but nobody says how many there are. So the true part can be higher.',
      formula: 'USA = floating / all loans; UK = sum(rate on all - rate on fixed) / sum(rate on floating - rate on fixed) over 12 months; Japan = sum((market + short-term prime) x loans of the group) / sum(loans of the group)',
      inputs: INDICATOR,
    },
  ],
  formulas: [
    { method_id: METHOD, formula_tex: String.raw`p = \dfrac{\sum_{m} (r_m - x_m)}{\sum_{m} (f_m - x_m)}`, where: 'p: part that follows, in the United Kingdom | m: each of twelve months | r: rate on all loans | f: rate on loans with a floating rate | x: rate on loans with a fixed rate', numbers_tex: '', values: '' },
  ],
});
console.log(facts.map(({ iso3, value, year }) => `${iso3} ${value} (${year})`).join(', '), '| small companies in the UK', percent(floating(3)));
