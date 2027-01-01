import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import { emptyScenario, GROUP_IDS, yearCount } from '../contract';
import type { PolicyId, Scenario } from '../contract';
import { exampleCountry, exampleRun } from '../engine/example';
import { createHost } from '../engine/host';
import { billOf, billParts, overRun } from './bill';
import { OFFERED } from './answers';

const country = exampleCountry('USA');
function scenario(policy?: PolicyId): Scenario {
  const quiet = emptyScenario('USA', 2027, 2036);
  const years = Array.from({ length: yearCount(quiet) }, (_, k) => (k < 4 ? 0.03 : 0));
  return {
    ...quiet,
    groups: {
      ...quiet.groups,
      ...Object.fromEntries(GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost: years }])),
    },
    ...(policy && { policy }),
  };
}

test.each(OFFERED.map(answer => answer.id))(
  'the bill of %s adds up to the debt the state adds by the end',
  id => {
    const without = exampleRun(country, scenario());
    const withIt = exampleRun(country, scenario(id));
    const bill = billOf(withIt, without);
    expect(bill.paid).toBeGreaterThan(0);
    const delta = (metric: Parameters<typeof overRun>[1]) =>
      overRun(withIt, metric) - overRun(without, metric);
    // The debt added is what the budget lacked month by month, what banks cost and what prices do to it, and the parts add up.
    expect(bill.debt).toBeCloseTo(bill.banks + bill.prices - delta('budgetBalance'), -2);
    expect(bill.paid - bill.back + bill.interest + bill.banks + bill.prices).toBeCloseTo(
      bill.debt,
      -2,
    );
    // Rounded once, the parts still add up to the debt they show, and stay within a rounding of the true debt.
    const parts = billParts(withIt, without);
    expect(parts.paid - parts.tax - parts.saved + parts.interest + parts.banks + parts.prices).toBe(
      parts.debt,
    );
    expect(Math.abs(parts.debt - bill.debt)).toBeLessThan(Math.max(parts.paid, 1) * 0.03);
  },
);

/** `npm test` writes the data first. The example country has no prices, and there every line has to be true too. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);

test.each(OFFERED.map(answer => answer.id))(
  'where prices fall, each line of the bill of %s is what the run says, not what is left over',
  async id => {
    const without = await host.run(scenario());
    const withIt = await host.run(scenario(id));
    expect(without.money).toBeDefined();
    const delta = (metric: Parameters<typeof overRun>[1]) =>
      overRun(withIt, metric) - overRun(without, metric);
    const parts = billParts(withIt, without);
    // Four of the lines are rounded, each by at most half a step of the largest. What rounding leaves is in "saved".
    const largest = Math.max(parts.paid, Math.abs(parts.tax), Math.abs(parts.prices));
    const near = (shown: number, real: number) =>
      expect(Math.abs(shown - real)).toBeLessThan(largest * 0.03);
    const transfers = (run: typeof withIt) =>
      run.metrics.budgetBalance.causes
        .find(({ id }) => id === 'centralBank')!
        .values.reduce((sum, v) => sum + v, 0) / 12;
    near(parts.tax, delta('taxRevenue') + transfers(withIt) - transfers(without));
    const bill = billOf(withIt, without);
    expect(
      Math.abs(bill.debt - (bill.paid - bill.back + bill.interest + bill.banks + bill.prices)) /
        withIt.metrics.gdp.baseline,
    ).toBeLessThan(1e-10);
    near(
      parts.saved,
      -delta('welfareCost') -
        delta('healthCost') -
        delta('policingCost') -
        delta('otherStateSpending'),
    );
  },
);
