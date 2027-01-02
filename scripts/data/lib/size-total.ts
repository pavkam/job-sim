/** Size classes and the headline can cover different populations. Keep the denominator visible. */
export function sizeCoverage(sum: number, headline: number | undefined) {
  if (
    headline === undefined ||
    !Number.isFinite(headline) ||
    headline <= 0 ||
    !Number.isFinite(sum) ||
    sum <= 0
  ) {
    return '';
  }
  const ratio = sum / headline;
  if (Math.abs(ratio - 1) < 0.01) {
    return '';
  }
  return (
    '. The published size classes add to ' +
    (100 * ratio).toFixed(1) +
    '% of the published total. The shares use the sum of those classes. The reason for the difference is unknown.'
  );
}
