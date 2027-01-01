import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import { emptyScenario, METRICS, type MetricId } from '../contract';
import { exampleCountry } from '../engine/example';
import { createHost } from '../engine/host';
import { isGuessed, STARTS_FROM, type EarnId } from './guessed';

const metrics = Object.keys(STARTS_FROM) as (MetricId | EarnId)[];
const isMetric = (id: MetricId | EarnId): id is MetricId => METRICS.some(one => one.id === id);

/** `npm test` writes the data first. The example country has no facts about the spread of pay. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);

test('a number that begins with an estimate is marked, and one that only uses it on the way is not', () => {
  const { facts } = exampleCountry('PRT');
  const known = Object.fromEntries(
    Object.entries(facts).map(([key, fact]) => [key, { ...fact, quality: 'measured' as const }]),
  );
  expect(metrics.filter(id => isGuessed({ facts: known }, id))).toEqual([]);
  // The example has no poverty line and no age split. Give it a line, then a reported zero.
  const measured = known.average_pay!;
  const poverty = {
    ...known,
    poverty_line: measured,
    pension_coverage: { ...measured, value: 0.9 },
  };
  expect(isGuessed({ facts: poverty }, 'povertyLine')).toBe(true);
  const nobodyOld = { ...poverty, 'population_by_age:65_plus': { ...measured, value: 0 } };
  expect(isGuessed({ facts: nobodyOld }, 'povertyLine')).toBe(false);
  const pay = { ...known, average_pay: { ...known.average_pay!, quality: 'estimated' as const } };
  expect(metrics.filter(id => isGuessed({ facts: pay }, id))).toEqual([
    'averagePay',
    // Both are average pay times a share of it.
    'medianPay',
    'topTenthPay',
    // What people need is a part of all pay, and that part is said as average pay.
    'povertyLine',
  ]);
  const line = {
    ...known,
    poverty_line: { ...known.average_pay!, quality: 'estimated' as const },
  };
  expect(metrics.filter(id => isGuessed({ facts: line }, id))).toEqual(['povertyLine']);
  const band = 'income_share_by_band:d1';
  const shares = { ...known, [band]: { ...known.average_pay!, quality: 'estimated' as const } };
  expect(metrics.filter(id => isGuessed({ facts: shares }, id))).toEqual(['gini']);
});

test('the sheet behind a number names the records that decide about its sign', async () => {
  const scenario = emptyScenario('USA', 2027, 2030);
  for (const id of metrics) {
    const { facts } = await host.explain({
      kind: 'simulated',
      scenario,
      month: 0,
      figure: isMetric(id) ? { of: 'metric', id } : { of: 'earn', id },
    });
    const named = facts.flatMap(({ indicator, key }) => [indicator, key]);
    expect(named, id).toEqual(expect.arrayContaining([...STARTS_FROM[id]!]));
  }
});
