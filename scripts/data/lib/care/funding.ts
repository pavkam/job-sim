/** Who pays for health and care in the United States, from the accounts of the agency for Medicare and Medicaid (CMS). */
export type Payers = Readonly<Record<string, number>>;
export interface Service {
  readonly all: number;
  readonly payers: Payers;
}
/** The state and its insurances. Medicaid and the insurance for children stand for their federal and state parts, which aren't added again. */
export const STATE = [
  'Medicare',
  'Medicaid (Title XIX)',
  'CHIP (Title XIX and Title XXI)',
  'Department of Defense',
  'Department of Veterans Affairs',
  'Indian Health Services',
  'General Assistance',
  'Maternal/Child Health',
  'Vocational Rehabilitation',
  'Other Federal Programs*',
  'SAMHSA',
  'Other State and Local Programs**',
  'School Health',
] as const;
export const OTHERS = [
  'Out of pocket',
  'Private Health Insurance',
  'Worksite Health Care',
  'Other Private Revenues',
  "Workers' Compensation",
] as const;
/** The five insurances that the smaller programmes are left out of. */
export const LARGE = STATE.slice(0, 5);
export const SERVICES = {
  health: [
    'Total Hospital Expenditures',
    'Total Physician and Clinical Expenditures',
    'Total Dental Services Expenditures',
    'Total Other Professional Services Expenditures',
    'Total Home Health Care Expenditures',
  ],
  social_care: [
    'Total Nursing Care Facilities and Continuing Care Retirement Communities',
    'Total Other Health, Residential, and Personal Care Expenditures',
  ],
} as const;

const add = (list: readonly number[]): number => list.reduce((all, one) => all + one, 0);
const paidBy = (names: readonly string[], { payers }: Service): number =>
  add(
    names.map(name => {
      const amount = payers[name];
      if (amount === undefined) {
        throw new Error(`No line ${name}`);
      }
      return amount;
    }),
  );

/** What the state pays of these services together. `apart` is the most by which adding its programmes and taking off the others differ. */
export function byState(services: readonly Service[], programmes: readonly string[] = STATE) {
  const all = add(services.map(one => one.all));
  const paid = add(services.map(one => paidBy(programmes, one)));
  const apart = Math.max(
    ...services.map(one => Math.abs(one.all - paidBy(OTHERS, one) - paidBy(STATE, one))),
  );
  return { all, paid, share: paid / all, apart };
}
