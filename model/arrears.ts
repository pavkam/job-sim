/**
 * From when the law lets a lender go on when a home loan isn't paid, and how long cases took where somebody counted. None of it is a time
 * from the first missed payment to the sale, and nothing here feeds a run. See docs/model/arrears.md.
 */
import type { ClaimRule, FilingRule, StepTime } from '../src/engine/model/arrears';
import type { LawSource } from '../src/engine/model/homeAssessment';
import { page } from './homeTax/page';
import { count, measured, months, share, type Known, type Unit } from './kit/number';
import {
  esCreditLaw,
  esProcedureLaw,
  mojPossession2026,
  mojPossession2026Q3,
  usRegulationX,
} from './sources';

type Limits<T> = { readonly [K in keyof T]: T[K] extends number ? Known<Unit> : Limits<T[K]> };

const REG_X = usRegulationX.at('Section 1024.41 (f), (g) and (j)', 2026);
export const US_FILING: Limits<FilingRule> = {
  daysBehind: measured(count(120), REG_X),
  daysBeforeSale: measured(count(37), REG_X),
};
const ART_693 = esProcedureLaw.at('Article 693.1', 2026);
const ART_24 = esCreditLaw.at('Article 24.1', 2026);
export const SPANISH_CLAIM: Limits<ClaimRule> = {
  overdueMonths: measured(months(3), ART_693),
  firstHalf: { share: measured(share(0.03), ART_24), months: measured(months(12), ART_24) },
  secondHalf: { share: measured(share(0.07), ART_24), months: measured(months(15), ART_24) },
};

export interface StepRecord extends Omit<StepTime, 'months'> {
  /** What a case of it is, and which are left out. */
  readonly cases: string;
  /** Months, quarter or year that it holds for. */
  readonly when: string;
  readonly months?: Known<'months'>;
  readonly note?: string;
  readonly source: LawSource;
}
const GOV = 'https://www.gov.uk/government/statistics/mortgage-and-landlord-possession-statistics-';
const ORDERS =
  'Mortgage claims that ended with the home taken back, for all orders, also those put off at first';
const ENGLAND = {
  iso3: 'GBR',
  place: 'England and Wales',
  from: 'claim in court',
  to: 'home taken back',
  kind: 'counted',
  cases: ORDERS,
} as const;

export const STEP_TIMES: readonly StepRecord[] = [
  {
    ...ENGLAND,
    id: 'GBR-possession-2026Q2',
    when: 'April to June 2026',
    months: measured(
      months(11.29),
      mojPossession2026.at('Median from claim to repossession, 49.1 weeks', 2026),
    ),
    source: page(
      `${GOV}april-to-june-2026/mortgage-and-landlord-possession-statistics-april-to-june-2026`,
      'Mortgage timeliness',
    ),
  },
  {
    ...ENGLAND,
    id: 'GBR-possession-2026Q3',
    when: 'July to September 2026',
    months: measured(
      months(11.96),
      mojPossession2026Q3.at('Median from claim to repossession, 52.0 weeks', 2026),
    ),
    note: 'The 49.0 weeks in the same release are for outright orders alone, so they are left out.',
    source: page(
      `${GOV}july-to-september-2026/mortgage-and-landlord-possession-statistics-july-to-september-2026`,
      'Mortgage timeliness',
    ),
  },
  {
    id: 'GBR-warning',
    iso3: 'GBR',
    place: 'England and Wales',
    from: 'broken agreement',
    to: 'next step allowed',
    kind: 'rule',
    cases: 'Borrowers who broke an agreement about what they owe',
    when: 'In force when read',
    note: 'The lender should warn in writing, 15 business days before a claim. A claim is a last resort.',
    source: page(
      'https://www.justice.gov.uk/courts/procedure-rules/civil/protocol/prot_mha',
      'Paragraphs 5.8 and 7.1',
    ),
  },
  {
    id: 'JPN-contract',
    iso3: 'JPN',
    place: 'One bank, Bank of Okinawa',
    from: 'missed payment after a demand',
    to: 'next step allowed',
    kind: 'rule',
    cases:
      'Its home loans. Who is still behind on the next due date after a written demand owes the whole loan',
    when: 'Contract in use when read',
    source: page(
      'https://www.okinawa-bank.co.jp/_files/00046558/jyutakuloan_yu.pdf#page=2',
      'Article 5 (1) (i)',
    ),
  },
  {
    id: 'JPN-court',
    iso3: 'JPN',
    place: 'Fukushima District Court',
    from: 'request for an auction',
    to: 'money shared out',
    kind: 'told',
    cases: 'Auctions of homes and land at one court, as it described them',
    when: '2016',
    note: 'About three months to the order to begin the sale, and eight until the money is shared out.',
    source: page(
      'https://www.courts.go.jp/fukushima/vc-files/fukushima/file/280705.pdf#page=7',
      'Page 7',
    ),
  },
];
