import { expect, test } from 'vitest';
import { emptyScenario, GROUP_IDS, yearCount } from '../contract';
import type { PolicyId, Scenario } from '../contract';
import { exampleCountry, exampleRun } from '../engine/example';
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
    // The debt added is what the budget lacked month by month, and the parts of the bill add up to it.
    expect(bill.debt).toBeCloseTo(-delta('budgetBalance'), -2);
    expect(bill.paid - bill.back + bill.interest).toBeCloseTo(bill.debt, -2);
    // Rounded once, the parts still add up to the debt they show, and stay within a rounding of the true debt.
    const parts = billParts(withIt, without);
    expect(parts.paid - parts.tax - parts.saved + parts.interest).toBe(parts.debt);
    expect(Math.abs(parts.debt - bill.debt)).toBeLessThan(Math.max(parts.paid, 1) * 0.03);
  },
);
