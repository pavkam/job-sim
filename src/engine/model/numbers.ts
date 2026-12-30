/** Small helpers that every block uses. The order of additions in sumOf is part of the numbers: keep it. */
export const clamp = (value: number, low: number, high: number): number =>
  Math.min(high, Math.max(low, value));

export const sumOf = (values: ArrayLike<number>): number => {
  let sum = 0;
  // Not for…of: its iterator makes this the slowest line of a world run.
  let k = 0;
  while (k < values.length) {
    sum += values[k]!;
    k += 1;
  }
  return sum;
};
