/**
 * What the rule for child care (needOfCare.ts) takes from the facts of a country: who the children live with, and who of the parents works.
 * Nothing is filled in here. A country that lacks a fact can't turn the rule on. See docs/model/need.md.
 */
import { factOf, type Country, type IndicatorId } from '../../contract';
import type { Families } from './needOfCare';

/** Each part of `Families` and the fact that says it. */
const FACTS = {
  couples: ['household_kind', 'couple_children'],
  alone: ['household_kind', 'parent_alone'],
  men: ['at_work_by_household_kind', 'men|couple_children'],
  women: ['at_work_by_household_kind', 'women|couple_children'],
  // Most parents alone with their children are women, and how many of the men among them work isn't told apart here.
  parentAlone: ['at_work_by_household_kind', 'women|parent_alone'],
} as const satisfies Record<keyof Families, readonly [IndicatorId, string]>;

/** The facts that this country lacks, as indicator and category. Empty where the rule can be turned on. */
export const childCareLacks = (country: Country): string[] =>
  Object.values(FACTS).flatMap(([id, of]) =>
    factOf(country, id, of) === undefined ? [`${id}:${of}`] : [],
  );

/** The families of a country, among people of 25 to 54. Undefined where a fact is missing. */
export function familiesOf(country: Country): Families | undefined {
  if (childCareLacks(country).length > 0) {
    return undefined;
  }
  const of = (part: keyof Families): number => {
    const [id, category] = FACTS[part];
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
