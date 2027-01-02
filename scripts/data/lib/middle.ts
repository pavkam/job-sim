/** The middle of some numbers, or the mean of the two in the middle. */
export function middle(values: readonly number[]): number {
  if (values.length === 0 || !values.every(Number.isFinite)) {
    throw new Error('A middle needs some numbers, and all of them known');
  }
  const ordered = values.toSorted((a, b) => a - b);
  const half = Math.floor(values.length / 2);
  return (ordered[half]! + ordered[values.length - 1 - half]!) / 2;
}
