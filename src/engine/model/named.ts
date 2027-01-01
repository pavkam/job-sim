import type { StepId } from '../trace/steps';

/** The recording build replaces these identity functions at the call site. */
export const equation: (id: StepId, amount: number, month?: number) => number = (_id, amount) =>
  amount;

export const recordedFact: (
  indicator: string,
  value: number,
  categories: readonly string[],
) => number = (_indicator, value) => value;

export const allocation: (
  count: number,
  weights: readonly number[],
  index: number,
  assigned: number,
  month: number,
) => number = (_count, _weights, _index, assigned) => assigned;

/** A comparison country may run inside the current one. Its intermediate calculations
 * belong to its own accounts, even if they use the same equations. */
export function outsideCountry<T>(calculate: T): T {
  return calculate;
}
