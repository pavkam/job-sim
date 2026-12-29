import { beforeAll, expect, test } from 'vitest';
import { GROUP_IDS, nodeIndex } from '../contract';
import type { Run } from '../contract';
import { scenarioFor } from '../curves/useScenario';
import { FIRST_STORY } from '../curves/stories';
import { exampleHost } from '../engine/example';
import { planTour, STEPS } from './tour';

let run: Run;

beforeAll(async () => {
  run = await exampleHost().run(
    scenarioFor('USA', { draft: FIRST_STORY.draft, outputKept: 0.8, benefits: 1 }),
  );
});

test('the steps follow each other and end with the run', () => {
  const { from } = planTour(run);
  expect(from).toHaveLength(STEPS + 1);
  expect(from.toSorted((a, b) => a - b)).toEqual(from);
  expect(from.at(-1)).toBe(run.months);
  // It begins where the losses begin, not years before.
  const office = run.people[nodeIndex('office')]!;
  expect(from[0]).toBe(0);
  expect(office[from[1]!]!).toBeGreaterThan(office[0]! * 0.98);
  expect(office[from[1]! + 24]!).toBeLessThan(office[0]! * 0.995);
});

test('everything it says is true in the run of the first story', () => {
  const { words } = planTour(run);
  expect(words[0].head).toBe('Software takes over desk work.');
  expect(words[0].text).toBe(
    'The empty seats stay pale. Some people find other work, some find none.',
  );
  expect(words[1].head).toBe('People without pay buy less.');
  expect(words[1].text).toBe('Shops sell less, and the state collects less tax.');
  expect(words[1].charts).toEqual(['consumption', 'taxRevenue']);
  expect(words[2].head).toBe('It reaches everyone.');
  expect(words[2].text).toBe(
    'Desk work was hit hardest. Now every kind of work pays less, because more people look for the same jobs.',
  );
});

test('the last part says why pay falls, and the model gives the same reason', async () => {
  const { causes } = await exampleHost().explain({
    kind: 'simulated',
    scenario: run.scenario,
    month: run.months,
    figure: { of: 'metric', id: 'averagePay' },
  });
  const down = causes.filter(({ amount }) => amount < 0);
  const most = down.toSorted((a, b) => a.amount - b.amount)[0];
  expect(most?.cause.id).toBe('crowding');
});

test('where some work still pays as much, it says most and not every', () => {
  const steady: Run = {
    ...run,
    groups: {
      ...run.groups,
      farming: { ...run.groups.farming, pay: run.groups.farming.pay.map(() => 1) },
    },
  };
  expect(planTour(steady).words[2].text).toBe(
    'Desk work was hit hardest, but most kinds of work now pay less.',
  );
});

test('what the run does not show is not said', () => {
  const still = (values: Float64Array) => values.map(() => values[0]!);
  const calm: Run = {
    ...run,
    people: run.people.map(still),
    flows: [],
    groups: Object.fromEntries(
      GROUP_IDS.map(id => [id, { ...run.groups[id], pay: still(run.groups[id].pay) }]),
    ) as Run['groups'],
    sectors: run.sectors.map(sector => ({ ...sector, sales: still(sector.sales) })),
    metrics: {
      ...run.metrics,
      consumption: { ...run.metrics.consumption, values: still(run.metrics.consumption.values) },
      taxRevenue: { ...run.metrics.taxRevenue, values: still(run.metrics.taxRevenue.values) },
    },
  };
  expect(calm.people).toHaveLength(GROUP_IDS.length + 6);
  for (const { head, text, charts } of planTour(calm).words) {
    expect([head, text, charts]).toEqual(['', '', []]);
  }
});
