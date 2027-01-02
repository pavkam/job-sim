/**
 * What the rule for child care (needOfCare.ts) takes from the facts of a country: who the children live with, who of the
 * parents works, how much of social care it is, and who pays.
 * Nothing is filled in here. A country that lacks a fact can't turn the rule on. See docs/model/need.md.
 * Whom these facts count as a parent, and why other tables can't fill a gap, is in familyBasis.ts.
 */
import { factOf, type Country, type IndicatorId } from '../../contract';
import type { Families } from './needOfCare';

/** Each part of `Families` and the fact that says it. `MEANS` in familyBasis.ts has each in words. */
const OF_FAMILIES = {
  couples: ['household_kind', 'couple_children'],
  alone: ['household_kind', 'parent_alone'],
  men: ['at_work_by_household_kind', 'men|couple_children'],
  women: ['at_work_by_household_kind', 'women|couple_children'],
  // Most parents alone with their children are women, and how many of the men among them work isn't told apart here.
  parentAlone: ['at_work_by_household_kind', 'women|parent_alone'],
} as const satisfies Record<keyof Families, readonly [IndicatorId, string]>;

/** Child care is a part of social care, which our tables know as one kind of business. */
const OF_CARE = {
  jobs: 'child_care_part_of_care_jobs',
  sales: 'child_care_part_of_care_sales',
  alone: 'child_care_part_alone',
  statePays: 'child_care_paid_by_state',
} as const satisfies Record<string, IndicatorId>;

const familiesLack = (country: Country): string[] =>
  Object.values(OF_FAMILIES).flatMap(([id, of]) =>
    factOf(country, id, of) === undefined ? [`${id}:${of}`] : [],
  );

/** The facts that this country lacks, as indicator and category. Empty where the rule can be turned on. */
export const childCareLacks = (country: Country): string[] => [
  ...familiesLack(country),
  ...Object.values(OF_CARE).filter(id => factOf(country, id) === undefined),
];

export interface ChildCareHere {
  readonly families: Families;
  /** Of all who work in social care, those who look after children, and of all that it sells, what they sell. */
  readonly jobs: number;
  readonly sales: number;
  /** Of those who look after children, who works alone. They have no place that could close, and nobody lays them off (ownWork.ts). */
  readonly alone: number;
  /** Of what is paid for child care, the part of the state. What it pays for the rest of social care is another fact. */
  readonly statePays: number;
}

/** Undefined where a fact is missing. */
export function childCareOf(country: Country): ChildCareHere | undefined {
  const families = familiesOf(country);
  if (families === undefined || childCareLacks(country).length > 0) {
    return undefined;
  }
  const of = (part: keyof typeof OF_CARE): number => factOf(country, OF_CARE[part])!.value;
  return {
    families,
    jobs: of('jobs'),
    sales: of('sales'),
    alone: of('alone'),
    statePays: of('statePays'),
  };
}

/** The families of a country, among people of 25 to 54. Undefined where a fact is missing. */
export function familiesOf(country: Country): Families | undefined {
  if (familiesLack(country).length > 0) {
    return undefined;
  }
  const of = (part: keyof Families): number => {
    const [id, category] = OF_FAMILIES[part];
    return factOf(country, id, category)!.value;
  };
  // The facts count people. A couple is two of them.
  return {
    couples: of('couples') / 2,
    alone: of('alone'),
    men: of('men'),
    women: of('women'),
    parentAlone: of('parentAlone'),
  };
}
