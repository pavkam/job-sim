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

/** Share of a normal curve below z (Abramowitz and Stegun 26.2.17, off by less than 1 in 10 million). */
export function belowNormal(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const tail =
    0.3989422804014327 *
    Math.exp((-z * z) / 2) *
    t *
    (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z > 0 ? 1 - tail : tail;
}
