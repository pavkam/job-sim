/**
 * One ordinary job in Malta in 2025, for a single worker. Amounts are euros a year. The app doesn't use it yet, see MALTA.missing.
 * docs/research/european_pay_checks.md explains the rules.
 */
import { amountOf, billOf, type Pending, type Read, type Slice } from './slices.ts';

export const MALTA_SOURCES = {
  tax: {
    title: 'Tax rates for individuals, 2025',
    url: 'https://mtca.gov.mt/personal-tax/tax-rates/tax-ratesindividuals/2025',
    place: 'Single rates, basis year 2025',
    read: '2027-01-01',
  },
  insurance: {
    title: 'Class 1 social security contribution rates, 2025',
    url: 'https://socialsecurity.gov.mt/en/information-and-applications-for-benefits-and-services/social-security-contributions/social-security-contributions-class-1-2025/',
    place: 'Adult employees, Class 1 B to D and maternity fund, 2025',
    read: '2027-01-02',
  },
  compensation: {
    title: 'Additional compensation',
    url: 'https://www.servizz.gov.mt/en/Services/web-25894',
    place: 'Payments in 2025 by work and income of 2024',
    read: '2027-01-01',
  },
} as const satisfies Readonly<Record<string, Read>>;

export const MALTA: Pending = {
  active: false,
  worker: 'One adult employee in the private sector, one job, taxed at single rates',
  leavesOut: [
    'People under 18, students under special schemes and employees without a contribution due',
    'Married and parent rates, part-time work at a tax of its own',
  ],
  missing: [
    'How many people got the payment for 2024, and in which income band',
    '€2,085.36 a year at 50% and €151.45 at 67% of average pay, which Eurostat has in net pay but in no other column',
  ],
};

const BANDS: readonly Slice[] = [
  { from: 0, rate: 0 },
  { from: 12_000, rate: 0.15 },
  { from: 16_000, rate: 0.25 },
  { from: 60_000, rate: 0.35 },
];
/** The tax of the law on gross pay, before any payment for the year before. */
export const taxOn = (pay: number): number => billOf(BANDS, amountOf(pay, 'Pay'));

/** Eurostat's annualised comparison is distinct from a calendar count of liability weeks. */
export const WEEKS = 365 / 7;
export interface Worker {
  readonly born: 'before 1962' | 'from 1962';
  /** A lower contribution gives pro-rata benefits. The choice affects the employee only. */
  readonly lowerPayment?: boolean;
}
export const ORDINARY: Worker = { born: 'from 1962' };

export function classOne(weeklyPay: number, worker = ORDINARY) {
  const wage = amountOf(weeklyPay, 'Basic weekly wage');
  if (wage === 0) {
    throw new Error('Choose a week with pay');
  }
  if (wage <= 221.78) {
    return { employee: worker.lowerPayment ? wage * 0.1 : 22.18, company: 22.18, maternity: 0.67 };
  }
  const earlier = worker.born === 'before 1962';
  const capped = wage >= (earlier ? 451.92 : 544.29);
  const ordinary = capped ? (earlier ? 45.19 : 54.43) : wage * 0.1;
  return {
    employee: ordinary,
    company: ordinary,
    maternity: capped ? (earlier ? 1.36 : 1.63) : wage * 0.003,
  };
}

function perWeek(pay: number, weeks: number, worker: Worker) {
  if (!(weeks > 0 && weeks <= 53)) {
    throw new Error('A year has up to 53 weeks of contributions');
  }
  return classOne(amountOf(pay, 'Pay') / weeks, worker);
}
export function insuranceOn(pay: number, weeks = WEEKS, worker = ORDINARY): number {
  return perWeek(pay, weeks, worker).employee * weeks;
}
export function companyOn(pay: number, weeks = WEEKS, worker = ORDINARY) {
  const { company, maternity } = perWeek(pay, weeks, worker);
  return { insurance: company * weeks, maternity: maternity * weeks };
}

export type PaidFor2024 = 0 | 60 | 95 | 125;
/** The table for the single tax computation stops at 59,999. It does not settle
 * the exact 60,000 boundary mentioned in the eligibility note. */
export function compensationFor2024(record: {
  readonly earned: number;
  readonly worked: boolean;
  readonly citizen: boolean;
  readonly stillResident: boolean;
  readonly activeTaxAccount: boolean;
  readonly returnStatus: 'not required' | 'on time and processed' | 'not eligible';
}): PaidFor2024 | undefined {
  const income = amountOf(record.earned, '2024 income');
  if (
    !record.worked ||
    !record.citizen ||
    !record.stillResident ||
    !record.activeTaxAccount ||
    record.returnStatus === 'not eligible' ||
    income > 60_000
  ) {
    return 0;
  }
  if (income <= 15_000) {
    return 125;
  }
  if (income <= 30_000) {
    return 95;
  }
  return income <= 59_999 ? 60 : undefined;
}

/**
 * Eurostat, earn_nt_net, 2025, one person without children, updated 10 November 2026. Eurostat works these out for an invented worker,
 * so they are modelled and no tax returns. The series breaks in 2024, so no earlier year stands beside them.
 */
export const PAY_POINTS = {
  quality: 'modelled',
  year: 2025,
  rows: [
    { share: 50, gross: 16434, tax: 613.5, worker: 1643.4, all: 18077.4, net: 16262.46 },
    { share: 67, gross: 22021.56, tax: 2010.39, worker: 2202.16, all: 24223.72, net: 17960.46 },
    { share: 80, gross: 26294.4, tax: 3078.6, worker: 2629.44, all: 28923.84, net: 20586.36 },
    { share: 100, gross: 32868, tax: 4757, worker: 2838.14, all: 35706.14, net: 25272.86 },
    { share: 125, gross: 41085, tax: 6811.25, worker: 2838.14, all: 43923.14, net: 31435.61 },
    { share: 167, gross: 54889.56, tax: 10262.39, worker: 2838.14, all: 57727.7, net: 41789.03 },
  ],
} as const;
