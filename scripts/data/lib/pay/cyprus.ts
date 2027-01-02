/**
 * One ordinary job in Cyprus in 2025, for a single worker without children. Amounts are euros a year, with the same pay each month.
 * docs/research/european_pay_checks.md explains the rules. scripts/data/tax_cyprus.mjs puts them into the model.
 */
import { amountOf, billOf, type Read, type Slice } from './slices.ts';

export const CYPRUS_SOURCES = {
  tax: {
    title: 'Registering for income tax and VAT in Cyprus',
    url: 'https://www.businessincyprus.gov.cy/doing-business-in-cyprus/start-your-business/registering-for-income-tax-and-value-added-tax/',
    place: 'Tax-free amount to 2025 and change from the 2026 tax year',
    read: '2027-01-02',
  },
  insurance: {
    title: 'Amendment to the maximum amount of insurable earnings for 2025',
    url: 'https://kpmg.com/cy/en/insights/tax-alerts/amendment-to-the-maximum-amount-of-insurable-earnings-for-2025.html',
    place:
      'Department notice of 2 January 2025, maximum monthly and annual insurable pay and exception for cohesion',
    read: '2027-01-02',
  },
  health: {
    title: 'Living and working conditions in Cyprus',
    url: 'https://eures.europa.eu/living-and-working/living-and-working-conditions-europe/living-and-working-conditions-cyprus_en',
    place: 'Health insurance contribution rates for employees and employers',
    read: '2027-01-02',
  },
  top: {
    title: 'Cyprus, individual: taxes on personal income',
    url: 'https://taxsummaries.pwc.com/cyprus/individual/taxes-on-personal-income',
    place: 'Upper rate above €60,000 through 31 December 2025, beyond the Eurostat examples',
    read: '2027-01-02',
  },
  deductions: {
    title: 'Cyprus, individual: deductions',
    url: 'https://taxsummaries.pwc.com/cyprus/individual/deductions',
    place: 'Personal allowances: contributions up to one fifth of income',
    read: '2027-01-02',
  },
  ceilings: {
    title: 'Cyprus, corporate: other taxes',
    url: 'https://taxsummaries.pwc.com/cyprus/corporate/other-taxes',
    place: 'Annual GHS ceiling, payroll taxes note 4',
    read: '2027-01-02',
  },
  rates: {
    title: 'Social insurance registration and contributions',
    url: 'https://www.businessincyprus.gov.cy/social-insurance-registration-and-contributions/',
    place:
      '8.8% each, redundancy 1.2%, training 0.5%, cohesion 2%, exemption from the holiday fund',
    read: '2027-01-02',
  },
} as const satisfies Readonly<Record<string, Read>>;

/** Social insurance counts pay up to €5,551 a month, health insurance up to €180,000 a year. */
export const INSURED_TO = 12 * 5551;
export const HEALTH_TO = 180_000;
const WORKER = { insurance: 0.088, health: 0.0265 };
const COMPANY = {
  insurance: 0.088,
  redundancy: 0.012,
  training: 0.005,
  cohesion: 0.02,
  health: 0.029,
  holidays: 0.08,
};
/** Contributions lower taxable income by no more than this part of it. */
const DEDUCTED_TO = 0.2;
const BANDS: Readonly<Record<2025 | 2026, readonly Slice[]>> = {
  2025: [
    { from: 0, rate: 0 },
    { from: 19_500, rate: 0.2 },
    { from: 28_000, rate: 0.25 },
    { from: 36_300, rate: 0.3 },
    { from: 60_000, rate: 0.35 },
  ],
  // Only to show that the reform isn't in the schedule of 2025. Contributions have other ceilings in 2026.
  2026: [
    { from: 0, rate: 0 },
    { from: 22_000, rate: 0.2 },
    { from: 32_000, rate: 0.25 },
    { from: 42_000, rate: 0.3 },
    { from: 72_000, rate: 0.35 },
  ],
};

const insured = (pay: number): number => Math.min(amountOf(pay, 'Pay'), INSURED_TO);
const forHealth = (pay: number): number => Math.min(amountOf(pay, 'Pay'), HEALTH_TO);

export const workerOn = (pay: number): number =>
  WORKER.insurance * insured(pay) + WORKER.health * forHealth(pay);

/** What the worker may take off. `more` is what else the law allows, such as life insurance or a provident fund. */
export const deductedFrom = (pay: number, more = 0): number =>
  Math.min(workerOn(pay) + amountOf(more, 'Other deductions'), DEDUCTED_TO * pay);

export const taxOn = (pay: number, bands: 2025 | 2026 = 2025): number =>
  billOf(BANDS[bands], pay - deductedFrom(pay));

/** With `holidays` for an employer that pays into the central holiday fund. One that gives paid leave itself can be exempt. */
export const companyOn = (pay: number, holidays = false): number =>
  (COMPANY.insurance + COMPANY.redundancy + COMPANY.training + (holidays ? COMPANY.holidays : 0)) *
    insured(pay) +
  COMPANY.cohesion * amountOf(pay, 'Pay') +
  COMPANY.health * forHealth(pay);

/** The pay at which this much is left after contributions. */
function payLeaving(left: number): number {
  const [both, health] = [WORKER.insurance + WORKER.health, WORKER.health];
  const atFirst = INSURED_TO * (1 - both);
  const atSecond = atFirst + (HEALTH_TO - INSURED_TO) * (1 - health);
  return left <= atFirst
    ? left / (1 - both)
    : left <= atSecond
      ? INSURED_TO + (left - atFirst) / (1 - health)
      : HEALTH_TO + left - atSecond;
}
export const TAX_BREAKS: readonly number[] = [
  ...BANDS[2025].slice(1).map(({ from }) => payLeaving(from)),
  INSURED_TO,
  HEALTH_TO,
];
export const CONTRIBUTION_BREAKS: readonly number[] = [INSURED_TO, HEALTH_TO];

/**
 * Eurostat, earn_nt_net, 2025, national currency, one person without children, updated 10 November 2026. Eurostat works these out for
 * an invented worker, so they are modelled and no tax returns.
 */
export const PAY_POINTS = {
  quality: 'modelled',
  year: 2025,
  rows: [
    { share: 50, gross: 17_346, tax: 0, worker: 1986.12, all: 20_017.28, net: 15_359.88 },
    { share: 67, gross: 23_243.64, tax: 216.45, worker: 2661.4, all: 26_823.16, net: 20_365.79 },
    { share: 80, gross: 27_753.6, tax: 1015.16, worker: 3177.79, all: 32_027.65, net: 23_560.65 },
    { share: 100, gross: 34_692, tax: 2379.94, worker: 3972.23, all: 40_034.57, net: 28_339.82 },
    { share: 125, gross: 43_365, tax: 4404.91, worker: 4965.29, all: 50_043.21, net: 33_994.8 },
    { share: 167, gross: 57_935.64, tax: 8275.6, worker: 6633.63, all: 66_857.73, net: 43_026.41 },
  ],
} as const;
