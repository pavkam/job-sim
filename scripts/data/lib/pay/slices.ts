/** Tax and contributions that take their own rate of each slice of pay. The laws of single countries stand beside this file. */

export interface Slice {
  /** From which amount on it holds. */
  readonly from: number;
  /** What is taken of each further unit. */
  readonly rate: number;
}

/** What the slices take of an amount. */
export const billOf = (slices: readonly Slice[], amount: number): number =>
  slices.reduce(
    (sum, { from, rate }, k) =>
      sum + rate * Math.max(0, Math.min(amount, slices[k + 1]?.from ?? Infinity) - from),
    0,
  );

/** Money amounts stay finite and never fall below zero. */
export function amountOf(value: number, what: string): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${what} must be zero or more, not ${value}`);
  }
  return value;
}

/**
 * The same law as steps over a reference pay, which is how the engine reads it. `breaks` are all pays at which the slope of `due` may
 * change. Stops where the steps give another bill than the law by more than `within`, so a forgotten break can't pass.
 */
export function stepsOf(
  due: (pay: number) => number,
  breaks: readonly number[],
  reference: number,
  within = 0.01,
): Slice[] {
  const starts = [...new Set([0, ...breaks])].sort((a, b) => a - b);
  const all = starts.map((from, k): Slice => {
    const to = starts[k + 1] ?? from + reference;
    return { from, rate: (due(to) - due(from)) / (to - from) };
  });
  const slices = all.filter(
    ({ rate }, k) => k === 0 || Math.abs(rate - all[k - 1]!.rate) > 1e-9,
  );
  for (const [k, from] of starts.entries()) {
    const to = starts[k + 1] ?? from + 4 * reference;
    for (const part of [0, 0.25, 0.5, 0.75, 1]) {
      const pay = from + part * (to - from);
      if (Math.abs(billOf(slices, pay) - due(pay)) > within) {
        throw new Error(`The steps give another bill than the law at ${pay}`);
      }
    }
  }
  return slices.map(({ from, rate }) => ({ from: from / reference, rate }));
}

/** Where a figure of a law was read. */
export interface Read {
  readonly title: string;
  readonly url: string;
  readonly place: string;
  readonly read: string;
}

/** A case that the app doesn't use yet, and exactly what it still lacks. */
export interface Pending {
  readonly active: false;
  readonly worker: string;
  readonly leavesOut: readonly string[];
  readonly missing: readonly string[];
}
