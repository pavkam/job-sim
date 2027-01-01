import type { StepId } from '../trace/steps';

/** The recording build replaces these identity functions at the call site. */
export function equation(_id: StepId, amount: number, _month?: number): number {
  return amount;
}

export function recordedFact(
  _indicator: string,
  value: number,
  _categories: readonly string[],
): number {
  return value;
}

export function allocation(
  _count: number,
  _weights: readonly number[],
  _index: number,
  assigned: number,
  _month: number,
): number {
  return assigned;
}
