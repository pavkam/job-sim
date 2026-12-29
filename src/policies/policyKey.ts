import type { Run } from '../contract';

/**
 * One short line under the table on why the answers move so little (tester, task 313): the shock against what an answer
 * may spend. "Why so little: the economy is 2.5% smaller at its worst, most answers spend up to 1% of GDP a year."
 */
export function whySoLittle(without: Run, worst: number): string {
  const gdp = without.metrics.gdp;
  const shrink = 1 - (gdp.values[worst] ?? gdp.baseline) / gdp.baseline;
  return shrink >= 0.0005
    ? `Why so little: the economy is ${(shrink * 100).toFixed(1)}% smaller at its worst, most answers spend up to 1% of GDP a year.`
    : 'Why so little: most answers spend up to 1% of GDP a year.';
}
