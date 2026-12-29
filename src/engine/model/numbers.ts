/** Small helpers that every block uses. The order of additions in sumOf is part of the numbers: keep it. */
export const clamp = (value: number, low: number, high: number): number =>
  Math.min(high, Math.max(low, value));

export const sumOf = (values: Iterable<number>): number => {
  let sum = 0;
  for (const value of values) {
    sum += value;
  }
  return sum;
};
