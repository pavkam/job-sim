/** Holds the words of every cause against what really happened, in runs that go down, that go up and in every ready-made scenario. */
import { readFile } from 'node:fs/promises';
import { beforeAll, expect, test } from 'vitest';
import {
  causesAt,
  emptyScenario,
  GROUP_IDS,
  METRIC_IDS,
  presetYears,
  yearCount,
  type CauseShare,
  type MetricId,
  type Run,
  type Scenario,
} from '../../contract';
import { toShocks } from '../../curves/shape';
import { STORIES } from '../../curves/stories';
import { followChain, type ChainStep } from '../../provenance/chain';
import { createHost } from '../host';
import { CAUSES, type CauseInfo } from './causes';

/** `npm test` writes the data first. */
const host = createHost(async path => {
  const text = await readFile(`public/data/${path}`, 'utf8').catch(() => {
    throw new Error('public/data is missing. Run: npm run data');
  });
  return JSON.parse(text) as unknown;
});

/** The same line for every group, over five years. */
function drawn(where: string, lost: number, created: number, pay: number): Scenario {
  const quiet = emptyScenario(where, 2027, 2040);
  const one = {
    lost: presetYears('steady', quiet, 2027, 2031, lost),
    created: presetYears('steady', quiet, 2027, 2031, created),
    pay: Array<number>(yearCount(quiet)).fill(pay),
  };
  return {
    ...quiet,
    groups: Object.fromEntries(GROUP_IDS.map(id => [id, one])) as unknown as Scenario['groups'],
  };
}

const PLACES = ['USA', 'DEU', 'IND', 'BDI'];
/** Everything goes one way. */
const ONE_WAY = PLACES.flatMap(where => [
  { name: `${where}: only losses`, scenario: drawn(where, 0.1, 0, 1) },
  { name: `${where}: only new jobs`, scenario: drawn(where, 0, 0.04, 1) },
  { name: `${where}: only new jobs, better paid`, scenario: drawn(where, 0, 0.04, 1.5) },
]);
const MIXED = PLACES.flatMap(where => [
  { name: `${where}: losses and better paid jobs`, scenario: drawn(where, 0.05, 0.05, 1.3) },
  ...STORIES.map(({ name, draft }) => ({
    name: `${where}: ${name}`,
    scenario: {
      ...emptyScenario(where, draft.from, draft.to),
      groups: toShocks(draft),
      ...(draft.lossesWithin && { lossesWithin: draft.lossesWithin }),
    },
  })),
]);
const ALL = [...ONE_WAY, ...MIXED];

const runs = new Map<string, Run>();
beforeAll(async () => {
  for (const { name, scenario } of ALL) {
    runs.set(name, await host.run(scenario));
  }
}, 120_000);

/** Every push of a run that counts, twice a year. */
function* pushesOf(run: Run): Generator<CauseShare & { metric: MetricId; month: number }> {
  for (const metric of METRIC_IDS) {
    for (let month = 6; month <= run.months; month += 6) {
      for (const push of causesAt(run.metrics[metric], month)) {
        if (push.share > 0.02) {
          yield { ...push, metric, month };
        }
      }
    }
  }
}

/**
 * How far a series behind a cause moved. Pay that buys more because goods got cheaper is a part of pay of its own: a reason that
 * comes from pay is about pay as the labour market sets it, so that part is left out (agreed with the architect, 2026-12-30).
 */
const change = (run: Run, id: MetricId, month: number) => {
  const { values, baseline, causes } = run.metrics[id];
  const cheaper =
    id === 'averagePay' ? (causes.find(c => c.id === 'prices')?.values[month] ?? 0) : 0;
  return values[month]! - baseline - cheaper;
};

/** Whether the series behind a cause moved the way that the cause says. Undefined where it says nothing about that. */
function holds(run: Run, { cause, amount }: CauseShare, month: number): boolean | undefined {
  if (!cause.moves || !cause.from) {
    return undefined;
  }
  const moved = change(run, cause.from, month);
  return Math.sign(cause.moves === 'same' ? moved : -moved) === Math.sign(amount);
}

/** Where few people work informally, no part lags behind the whole in a run that goes one way. */
const PLAIN = ONE_WAY.map(({ name }) => name).filter(name => /^(USA|DEU)/.test(name));

test.each(PLAIN)('%s: every reason says what happened', name => {
  const run = runs.get(name)!;
  const wrong = new Set<string>();
  let held = 0;
  for (const push of pushesOf(run)) {
    const is = holds(run, push, push.month);
    held += is ? 1 : 0;
    // Someone always gets a job or loses one, so benefits are paid out in a year of growth too.
    if (is === false && push.metric !== 'welfareCost') {
      wrong.add(`${push.metric} ${push.month}: ${push.name}`);
    }
  }
  expect([...wrong]).toEqual([]);
  expect(held).toBeGreaterThan(100);
});

test('a cause with one name for both ways only ever pushes one way, and every other one has two names', () => {
  const ways = new Map<string, Set<number>>();
  for (const { name } of ALL) {
    for (const { metric, cause, amount } of pushesOf(runs.get(name)!)) {
      const id = `${metric}.${cause.id}`;
      ways.set(id, (ways.get(id) ?? new Set()).add(Math.sign(amount)));
    }
  }
  for (const [metric, causes] of Object.entries<readonly CauseInfo[]>(CAUSES)) {
    for (const { id, up, down, only } of causes) {
      expect(up === down, `${metric}.${id}`).toBe(only === true);
      if (only) {
        expect(ways.get(`${metric}.${id}`)?.size ?? 1, `${metric}.${id} pushes both ways`).toBe(1);
      }
    }
  }
  // Nearly every cause was seen both ways, so the words above were held against both.
  expect([...ways.values()].filter(({ size }) => size === 2).length).toBeGreaterThan(40);
});

async function chainOf(scenario: Scenario, id: MetricId, month: number) {
  let steps: readonly ChainStep[] = [];
  const first = { kind: 'simulated', scenario, month, figure: { of: 'metric', id } } as const;
  await followChain(
    first,
    {},
    12,
    question => host.explain(question),
    so => (steps = so),
  );
  return steps;
}

test.each(ALL)(
  '$name: no chain goes on where a number went the other way',
  async ({ name, scenario }) => {
    const run = runs.get(name)!;
    for (const id of ['gdp', 'budgetBalance', 'unrestChance', 'averagePay', 'badLoans'] as const) {
      for (const month of [18, 48, 96, run.months]) {
        const steps = await chainOf(scenario, id, month);
        for (const step of steps.slice(0, -2)) {
          expect(step.cause && holds(run, step.cause, month), `${id} ${month}`).not.toBe(false);
        }
      }
    }
  },
  60_000,
);

test('growth is explained by growth', async () => {
  const names = async (scenario: Scenario) =>
    (await chainOf(scenario, 'gdp', 96)).flatMap(({ cause }) => cause?.name ?? []);
  expect((await names(drawn('USA', 0, 0.04, 1))).slice(0, 2)).toEqual([
    'Households spend more',
    expect.stringMatching(/ spend more$/),
  ]);
  expect((await names(drawn('USA', 0.1, 0, 1)))[0]).toMatch(/ less$/);
  const said = [
    ...(await names(drawn('USA', 0, 0.04, 1))),
    ...(await names(drawn('DEU', 0, 0.04, 1.5))),
  ];
  expect(said.join('\n')).not.toMatch(/\b(less|lose|lost|lower|falls)\b/);
});
