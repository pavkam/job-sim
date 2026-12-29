import { expect, test } from 'vitest';
import { emptyScenario, type MetricId } from '../contract';
import { exampleCountry, exampleHost } from '../engine/example';
import { isGuessed, STARTS_FROM } from './guessed';

const metrics = Object.keys(STARTS_FROM) as MetricId[];

test('a number that begins with an estimate is marked, and one that only uses it on the way is not', () => {
  const { facts } = exampleCountry('PRT');
  const known = Object.fromEntries(
    Object.entries(facts).map(([key, fact]) => [key, { ...fact, quality: 'measured' as const }]),
  );
  expect(metrics.filter(id => isGuessed({ facts: known }, id))).toEqual([]);
  const pay = { ...known, average_pay: { ...known.average_pay!, quality: 'estimated' as const } };
  expect(metrics.filter(id => isGuessed({ facts: pay }, id))).toEqual(['averagePay']);
  const band = 'income_share_by_band:d1';
  const shares = { ...known, [band]: { ...known.average_pay!, quality: 'estimated' as const } };
  expect(metrics.filter(id => isGuessed({ facts: shares }, id))).toEqual(['gini']);
});

test('the sheet behind a number names the records that decide about its sign', async () => {
  const host = exampleHost();
  const scenario = emptyScenario('USA', 2027, 2030);
  for (const id of metrics) {
    const { facts } = await host.explain({
      kind: 'simulated',
      scenario,
      month: 0,
      figure: { of: 'metric', id },
    });
    const named = facts.map(({ indicator }) => indicator);
    expect(named, id).toEqual(expect.arrayContaining([...STARTS_FROM[id]!]));
  }
});
