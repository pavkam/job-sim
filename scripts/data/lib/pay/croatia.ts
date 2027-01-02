/**
 * One ordinary job in Croatia in 2025, for a single worker without children who lives in Zagreb. Amounts are euros. The app doesn't use it
 * yet, see CROATIA.missing. docs/research/european_pay_checks.md explains the rules.
 */
import { amountOf, type Pending, type Read } from './slices.ts';

export const CROATIA_SOURCES = {
  tax: {
    title: 'Act amending the Income Tax Act, NN 152/2024',
    url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/full/2024_12_152_2505.html',
    place:
      'Art. 2 to 5: relief of €600, limit of €60,000, local ranges. Art. 14 (3) and (4): new local rates for prepayments from 1 March 2025 and for the settlement of all of 2025',
    read: '2027-01-02',
  },
  zagreb: {
    title: 'Decision on the rates of annual income tax, City of Zagreb, NN 28/2025',
    url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/full/2025_02_28_291.html',
    place: 'Art. 2 and 3: 23% and 33%, from 1 March 2025',
    read: '2027-01-02',
  },
  before: {
    title: 'Short guide to the budget of Zagreb for 2025',
    url: 'https://www.zagreb.hr/UserDocsImages/arhiva/financije/proracun%202025/Kratki%20vodi%C4%8D.pdf',
    place: 'Page 4: rates of 23.6% and 35.4% until then',
    read: '2027-01-02',
  },
  relief: {
    title: 'Act amending the Contributions Act, NN 114/2023',
    url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/full/2023_10_114_1611.html',
    place:
      'Art. 4, new art. 21.a: €300 off up to €700 a month, then half of what is missing to €1,300',
    read: '2027-01-02',
  },
  limits: {
    title: 'Order on the bases for contributions in 2025, NN 137/2024',
    url: 'https://narodne-novine.nn.hr/clanci/sluzbeni/full/2024_11_137_2266.html',
    place: 'Art. 4 and 5: €10,788 a month, €129,456 a year',
    read: '2027-01-02',
  },
  pillars: {
    title: 'Invest Croatia: salaries',
    url: 'https://investcroatia.gov.hr/zaposljavanje/place/',
    place: 'Pension 15% and 5%, health 16.5%',
    read: '2027-01-02',
  },
} as const satisfies Readonly<Record<string, Read>>;

export const CROATIA: Pending = {
  active: false,
  worker:
    'One employee in both pension pillars with one job all year, no dependants, older than 30, living in Zagreb',
  leavesOut: [
    'Young workers and people who return from abroad, who pay less or no tax',
    'First jobs without the health contribution of the employer',
    'Several jobs at once, pay below the minimum wage, and payments with a tax of their own',
  ],
  missing: [
    'Weights of all municipalities with both of their rates, for a national schedule. 22.4% is only what six levels of pay at Eurostat imply, and they say nothing about the higher rate',
  ],
};

export interface Rates {
  readonly lower: number;
  readonly higher: number;
}
/** What Zagreb asks. The rates from March also settle the whole year, so those before only matter for what is withheld. */
export const ZAGREB = {
  withheldBeforeMarch: { lower: 0.236, higher: 0.354 },
  year: { lower: 0.23, higher: 0.33 },
} as const satisfies Readonly<Record<string, Rates>>;
/** What the six levels at Eurostat imply for the lower rate. No law says it. */
export const IMPLIED_LOWER = 0.224;

const PILLARS = { first: 0.15, second: 0.05 };
const HEALTH = 0.165;
const RELIEF = 600;
const HIGHER_FROM = 5000;
export const INSURED_TO = 10_788;

/** What comes off a month's pay before the first pillar takes its part. */
export function pensionRelief(month: number): number {
  const pay = amountOf(month, 'Pay');
  return pay <= 700 ? Math.min(pay, 300) : Math.max(0, 0.5 * (1300 - pay));
}
export const pensionOf = (month: number): { readonly first: number; readonly second: number } => {
  const insured = Math.min(amountOf(month, 'Pay'), INSURED_TO);
  return {
    first: PILLARS.first * (insured - pensionRelief(month)),
    second: PILLARS.second * insured,
  };
};
export const workerOn = (month: number): number => {
  const { first, second } = pensionOf(month);
  return first + second;
};
/** Health insurance of the employer. It has no ceiling. */
export const companyOn = (month: number): number => HEALTH * amountOf(month, 'Pay');

const taxed = (month: number): number => Math.max(0, month - workerOn(month) - RELIEF);
const taxOf = (amount: number, { lower, higher }: Rates, from: number): number =>
  lower * Math.min(amount, from) + higher * Math.max(0, amount - from);

/** The tax of a year with the same pay each month. */
export const annualTax = (month: number, rates: Rates = ZAGREB.year): number =>
  taxOf(12 * taxed(month), rates, 12 * HIGHER_FROM);
/** What an employer in Zagreb withholds in one month of 2025. */
export const withheldIn = (month: number, calendarMonth: number): number =>
  taxOf(taxed(month), calendarMonth < 3 ? ZAGREB.withheldBeforeMarch : ZAGREB.year, HIGHER_FROM);

/**
 * Eurostat, earn_nt_net, 2025, one person without children, updated 10 November 2026. Eurostat works these out for an invented worker,
 * so they are modelled and no tax returns. The series breaks in 2024, so no earlier year stands beside them.
 */
export const PAY_POINTS = {
  quality: 'modelled',
  year: 2025,
  rows: [
    { share: 50, gross: 12306, tax: 647.77, worker: 2214.15, all: 14336.49, net: 9444.08 },
    { share: 67, gross: 16490.04, tax: 1342.22, worker: 3298.01, all: 19210.9, net: 11849.82 },
    { share: 80, gross: 19689.6, tax: 1915.58, worker: 3937.92, all: 22938.38, net: 13836.1 },
    { share: 100, gross: 24612, tax: 2797.67, worker: 4922.4, all: 28672.98, net: 16891.93 },
    { share: 125, gross: 30765, tax: 3900.29, worker: 6153, all: 35841.23, net: 20711.71 },
    { share: 167, gross: 41102.04, tax: 5752.69, worker: 8220.41, all: 47883.88, net: 27128.95 },
  ],
} as const;
