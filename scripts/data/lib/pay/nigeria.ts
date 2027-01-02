/**
 * One ordinary job in Nigeria in 2026. Amounts are naira a year. The app doesn't use it yet, see NIGERIA.missing.
 * docs/research/insured_pay.md explains the rules. The model already holds the 18% for pensions (nga_pra_2014), which is both shares together.
 */
import { amountOf, billOf, type Pending, type Read, type Slice } from './slices.ts';

export const NIGERIA_SOURCES = {
  tax: {
    title: 'Personal Income Tax Guidelines 2026, Joint Revenue Board',
    url: 'https://cms-api.jrb.gov.ng/api/news-document-assets/file/2026-pit-guidelines-TJG3n9-T%20%281%29.pdf',
    place:
      'Section 8: deductions. Section 9: rent relief. Annex: rates, and the exemption at the minimum wage',
    read: '2027-01-02',
  },
  act: {
    title: 'Nigeria Tax Act 2025',
    url: 'https://www.nass.gov.ng/documents/download/11249',
    place: 'Sections 30 and 58, fourth schedule',
    read: '2027-01-01',
  },
  pension: {
    title: 'Pension Reform Act 2014',
    url: 'https://www.pencom.gov.ng/wp-content/uploads/2018/01/PRA_2014.pdf',
    place: 'Sections 2, 4 (1), 4 (4) (b) and 5',
    read: '2027-01-01',
  },
  minimum: {
    title: 'Circular on the minimum wage, National Pension Commission',
    url: 'https://www.pencom.gov.ng/wp-content/uploads/2024/12/Circular-on-Implementation-of-Minimum-Wage.pdf',
    place: 'Page 1: ₦70,000 a month',
    read: '2027-01-01',
  },
} as const satisfies Readonly<Record<string, Read>>;

export const NIGERIA: Pending = {
  active: false,
  worker: 'One private employee with one job all year, whose whole pay counts for the pension',
  leavesOut: [
    'Informal and self-employed workers, benefits in kind and pay that varies',
    'The housing fund, which private workers join by choice, and health insurance',
    'Group life cover, training and accident levies of the employer. They cost more than the pension alone shows',
  ],
  missing: [
    'A binding rule for firms with 3 to 14 employees',
    "How many employees pay into a pension. The model's pension_coverage counts older people who receive one",
    'Nominal full-time pay of formal employees in 2026, and the exchange rate of that year',
  ],
};

/** What the model holds as one number for both sides. */
export const BOTH_SIDES = 0.18;
const SHARED = { worker: 0.08, company: 0.1 };
/** An employer that pays everything owes more than the two shares together. */
const COMPANY_ALONE = 0.2;

export type Coverage = 'covered' | 'may join' | 'unresolved';
/** The act names firms from 15 employees on, and lets those below three join. It doesn't say what holds between. */
export function coverageOf(employees: number): Coverage {
  if (!Number.isInteger(employees) || employees < 1) {
    throw new Error('A firm with an employee has at least one');
  }
  return employees >= 15 ? 'covered' : employees < 3 ? 'may join' : 'unresolved';
}

/** What goes into the worker's own account. `pensionable` is basic pay with housing and transport allowances. */
export const pensionOn = (
  pensionable: number,
  paidBy: 'both' | 'company alone' | 'nobody',
): { readonly worker: number; readonly company: number } => {
  const pay = amountOf(pensionable, 'Pensionable pay');
  return paidBy === 'both'
    ? { worker: SHARED.worker * pay, company: SHARED.company * pay }
    : { worker: 0, company: paidBy === 'nobody' ? 0 : COMPANY_ALONE * pay };
};

const MINIMUM_WAGE = 12 * 70_000;
const BANDS: readonly Slice[] = [
  { from: 0, rate: 0 },
  { from: 800_000, rate: 0.15 },
  { from: 3_000_000, rate: 0.18 },
  { from: 12_000_000, rate: 0.21 },
  { from: 25_000_000, rate: 0.23 },
  { from: 50_000_000, rate: 0.25 },
];
export interface Rent {
  readonly paid: number;
  /** Without the declaration and proof there is no relief. */
  readonly proven: boolean;
}
export const rentRelief = ({ paid, proven }: Rent): number =>
  proven ? Math.min(0.2 * amountOf(paid, 'Rent'), 500_000) : 0;

/** `deducted` is what the worker paid into a pension and other funds that count. */
export function taxOn(
  gross: number,
  deducted: number,
  rent: Rent = { paid: 0, proven: false },
): number {
  // The exemption looks at gross pay, the free band at what is left after deductions.
  return amountOf(gross, 'Pay') <= MINIMUM_WAGE
    ? 0
    : billOf(BANDS, Math.max(0, gross - amountOf(deducted, 'Deductions') - rentRelief(rent)));
}
