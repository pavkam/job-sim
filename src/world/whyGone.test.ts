import { beforeAll, expect, test } from 'vitest';
import {
  emptyScenario,
  GROUP_IDS,
  WORLD,
  type Run,
  type Simulator,
  type WorldRun,
} from '../contract';
import { exampleHost } from '../engine/example';
import { jobsGone, jobsIn, jobsOf } from './jobsGone';
import {
  abroadWords,
  behindGone,
  goneAbroad,
  oversoldWords,
  stepsOf,
  whyGoneIn,
  type WhyGone,
} from './whyGone';

const simulator = exampleHost() as unknown as Simulator;
const MONTH = 100;
let world: WorldRun;
beforeAll(async () => {
  const empty = emptyScenario(WORLD, 2027, 2036);
  const groups = Object.fromEntries(
    GROUP_IDS.map(id => [id, { ...empty.groups[id], lost: empty.groups[id].lost.map(() => 0.02) }]),
  ) as unknown as typeof empty.groups;
  world = (await simulator.world({ ...empty, groups }))!;
}, 60_000);

test('the sum ends on the jobs that the map counts as lost, and home and abroad are all that was lost to sales', async () => {
  for (const [c, iso3] of world.countries.entries()) {
    const why = (await whyGoneIn(simulator, world, iso3))!;
    const steps = stepsOf(why, MONTH);
    const [first, ...rest] = steps.map(({ value }) => value!);
    const last = rest.pop()!;
    const onMap = jobsIn(world, c, MONTH)!;
    expect(first! - last).toBeCloseTo(jobsGone(jobsOf(why.run, MONTH)), 3);
    expect(Math.abs(first! - last - jobsGone(onMap)) / onMap.start).toBeLessThan(1e-5);
    expect(rest.reduce((sum, value) => sum + value, first!) / last).toBeCloseTo(1, 5);
    expect(goneAbroad(why, MONTH)).toBeGreaterThan(0);
  }
});

test('the sheet shows the sum, its records with what is sold abroad, and the effects', async () => {
  const [iso3] = world.countries;
  const sheet = await behindGone(simulator, world, {
    iso3: iso3!,
    month: MONTH,
    when: 'May 2035',
    name: 'the United States',
  });
  expect(sheet.what).toContain('Why jobs are gone in the United States, in May 2035');
  expect(sheet.steps.map(({ text }) => text).join('; ')).toMatch(
    /Jobs lost because people and companies at home buy less: [\d.]+%; Jobs lost because other countries buy less: [\d.]+%/,
  );
  expect(new Set(sheet.facts.map(({ key }) => key)).size).toBe(sheet.facts.length);
  expect(sheet.effects.length).toBeGreaterThan(0);
});

/** Of 1000 people with work, `gone` have lost it, `abroad` of them because others buy less. */
const lost = (gone: number, abroad: number, estimated = false): WhyGone => {
  const run = (knockOn: number) =>
    ({
      informal: [0, 0],
      metrics: {
        employed: {
          baseline: 1000,
          values: [1000, 1000 - gone],
          causes: [{ id: 'knockOn', up: '', down: '', values: [0, knockOn] }],
        },
      },
    }) as unknown as Run;
  return { run: run(-abroad), alone: run(0), estimated };
};

test('the hint says how many of the lost jobs come from abroad, in the form of the map', () => {
  expect(abroadWords(lost(164, 32), 1, 'share')).toBe(
    '3 of these 16 because other countries buy less',
  );
  expect(abroadWords(lost(164, 32, true), 1, 'share')).toBe(
    '≈ 3 of these 16 because other countries buy less',
  );
  expect(abroadWords(lost(39, 22), 1, 'share')).toBe(
    '2.2 of these 3.9 because other countries buy less',
  );
  expect(abroadWords(lost(164, 32), 1, 'number')).toBe(
    '32 of them because other countries buy less',
  );
});

test('the hint claims nothing where the others are no reason, and no nonsense where new jobs made up for most', () => {
  expect(abroadWords(lost(143, 4), 1, 'share')).toBe(
    'Hardly any of them because other countries buy less',
  );
  expect(abroadWords(lost(3, 2), 1, 'share')).toBeUndefined();
  expect(abroadWords(lost(-20, 30), 1, 'share')).toBeUndefined();
  expect(abroadWords(lost(100, -5), 1, 'share')).toBeUndefined();
  expect(abroadWords(lost(10, 30), 1, 'share')).toBe(
    'Other countries buy less, which cost 3% of jobs. New jobs made up for part of it',
  );
});

test('where the sources do not fit each other, the part from abroad is only roughly known, and the reason is said', () => {
  const why = lost(164, 32);
  expect(oversoldWords(why.run, 'Taiwan')).toBeUndefined();
  const run = { ...why.run, exportsOversold: { share: 0.04, sectors: ['electronics'] } };
  expect(abroadWords({ ...why, run }, 1, 'share')).toBe(
    '≈ 3 of these 16 because other countries buy less',
  );
  expect(oversoldWords(run, 'Taiwan')).toContain('too small to make 4% of what it sells abroad');
});
