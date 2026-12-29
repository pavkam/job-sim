import { readFile } from 'node:fs/promises';
import { beforeAll, expect, test } from 'vitest';
import { GROUP_IDS, nodeIndex } from '../contract';
import type { Run, Scenario, Simulator } from '../contract';
import { createHost } from '../engine/host';
import { TAXONOMY } from '../engine/taxonomy';
import { STORY_ANSWERS, STORY_PREMISE, storyRun } from './firstStory';
import { planTour, STEPS } from './tour';

/** `npm test` writes the data first. */
const host = createHost(
  async path => JSON.parse(await readFile(`public/data/${path}`, 'utf8')) as unknown,
);
let run: Run;

beforeAll(async () => {
  const simulator = {
    taxonomy: () => Promise.resolve(TAXONOMY),
    country: (iso3: string) => host.country(iso3),
    run: (scenario: Scenario) => host.run(scenario),
  } as unknown as Simulator;
  run = (await storyRun(simulator))!;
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
  const { words } = planTour(run, STORY_PREMISE);
  expect(words[0].head).toBe('AI takes over desk work.');
  expect(words[0].text).toBe(
    'It stopped improving in 2027. Companies are still catching up. The empty seats stay pale. Some people find other work, some find none.',
  );
  expect(words[1].head).toBe('People without pay buy less.');
  expect(words[1].text).toBe('Shops sell less, and the state collects less tax.');
  expect(words[1].charts).toEqual(['consumption', 'taxRevenue']);
  expect(words[2].head).toBe('It reaches everyone.');
  expect(words[2].text).toBe(
    'Desk work was hit hardest. Now every kind of work pays less, because more people look for the same jobs.',
  );
});

test('what the story takes for granted is what its answers say', () => {
  expect(STORY_ANSWERS).toMatchObject({ stops: 2027, leap: null, robots: null });
  expect(STORY_PREMISE).toContain('stopped improving in 2027');
});

test('the last part says why pay falls, and the model gives the same reason', async () => {
  const { causes } = await host.explain({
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
  for (const { head, text, charts } of planTour(calm, STORY_PREMISE).words) {
    expect([head, text, charts]).toEqual(['', '', []]);
  }
});
