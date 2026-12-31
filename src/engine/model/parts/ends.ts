/**
 * What theory leaves open in the new rules: two ends each, and no middle.
 *
 * Of a dollar a year that lasts, what people spend. If everybody is alike, as much of it as people here spend of all their income today.
 * Or less, by studies of how spending rises with lifetime income (docs/research/owners_and_machines.md, part 2): 1% more income for life
 * brings 0.7% more spending, and the richest 1% in the United States spend 50 cents of a dollar where the middle spends 91. Workers and
 * owners always go by the same end.
 */
export type OfLasting = 'alike' | 'pile up';

const LESS_THAN_IN_STEP = 0.7;
const RICHEST_AGAINST_MIDDLE = 0.5 / 0.91;

/** `spentOfIncome`: the part of their income that people here spend at the start. */
export function ofLastingDollar(end: OfLasting, spentOfIncome: number) {
  if (end === 'alike') {
    return { workers: spentOfIncome, fromState: spentOfIncome, owners: spentOfIncome };
  }
  const workers = LESS_THAN_IN_STEP * spentOfIncome;
  return { workers, fromState: workers, owners: workers * RICHEST_AGAINST_MIDDLE };
}

/**
 * How soon a state closes its books when they don't close for good, where no law says it. Our judgement, a range and no middle: a budget
 * of one year, or as long as the longest plan that a law allows (docs/research/state_saves.md).
 */
export type Closes = 'soon' | 'late';
export const YEARS_TO_CLOSE: Readonly<Record<Closes, number>> = { soon: 1, late: 7 };
