/**
 * A crisis must not end with more work than before it, unless companies have more jobs. In every ready-made scenario, in 40 countries,
 * or in every one with EVERY_COUNTRY=1, which takes some minutes.
 */
import { readFile } from 'node:fs/promises';
import { expect, test } from 'vitest';
import {
  emptyScenario,
  GROUP_IDS,
  POLICY_IDS,
  WORLD,
  nodeIndex,
  type Country,
  type NodeId,
  type Run,
  type Scenario,
} from '../../contract';
import { toShocks } from '../../curves/shape';
import { STORIES } from '../../curves/stories';
import { openLibrary } from '../data/library';
import type { PackedEffect } from '../files';
import { createHost } from '../host';
import { TAXONOMY } from '../taxonomy';
import { simulate } from './run';

/** `npm test` writes the data first. */
const load = async (path: string): Promise<unknown> =>
  JSON.parse(await readFile(`public/data/${path}`, 'utf8'));
const library = openLibrary(load);
/** Ten countries from each quarter of the list by GDP for each person who works, from the fewest workers to the most. */
const SOME = new Set(
  [
    'COM LSO SLE RWA YEM MWI CMR AGO COD IND',
    'VUT DJI MRT LBN PNG SEN ECU UZB IRN IDN',
    'TON BRB CYP BIH PAN SVK CUB KAZ ARG CHN',
    'GUM ISL EST QAT DNK GRC CZE AUS KOR USA',
  ].flatMap(line => line.split(' ')),
);
/** The world is the sum of the runs of its countries, never a run of its own. */
const places = async () =>
  (await library.list()).filter(
    ({ iso3 }) => iso3 !== WORLD && (process.env.EVERY_COUNTRY === '1' || SOME.has(iso3)),
  );

const scenarioOf = (iso3: string, { draft }: (typeof STORIES)[number]): Scenario => ({
  ...emptyScenario(iso3, draft.from, draft.to),
  groups: toShocks(draft),
  ...(draft.lossesWithin && { lossesWithin: draft.lossesWithin }),
});

const pushOf = (run: Run, id: string): Float64Array =>
  run.metrics.employed.causes.find(cause => cause.id === id)!.values;

test.each(STORIES)(
  '$name: more people work than at the start only where companies have more jobs',
  async story => {
    const [effects, index] = [await library.effects(), await places()];
    const wrong: string[] = [];
    for (const { iso3 } of index) {
      const run = simulate(await library.country(iso3), scenarioOf(iso3, story), effects, TAXONOMY);
      const { values, baseline } = run.metrics.employed;
      const [shock, knockOn, created, cheaper] = ['shock', 'knockOn', 'created', 'cheaper'].map(
        id => pushOf(run, id),
      );
      const over = values.findIndex((count, month) => {
        const jobs = shock![month]! + knockOn![month]! + created![month]! + cheaper![month]!;
        return count - baseline > Math.max(0, jobs) + 5;
      });
      if (over >= 0) {
        wrong.push(`${iso3} in month ${over}`);
      }
    }
    expect(wrong).toEqual([]);
  },
  120_000,
);

/** People are counted in whole numbers: less than one is lost in each of nine groups, and half of one in each of the other causes. */
test('companies hire where pay fell only by our rule for it, and informal work is named as such', async () => {
  const effects = await library.effects();
  const without = effects.map((effect: PackedEffect) =>
    effect.id === 'labour_demand_elasticity' ? { ...effect, default: 0, low: 0, high: 0 } : effect,
  );
  for (const iso3 of ['IND', 'BGD', 'IDN', 'USA']) {
    const country: Country = await library.country(iso3);
    for (const [k, story] of STORIES.entries()) {
      // Each story with another answer, and one without.
      const policy = POLICY_IDS[k - 1];
      const scenario = { ...scenarioOf(iso3, story), ...(policy && { policy }) };
      const run = simulate(country, scenario, without, TAXONOMY);
      expect(
        Math.max(...pushOf(run, 'cheaper').map(Math.abs)),
        `${iso3} ${story.id}`,
      ).toBeLessThanOrEqual(12);
    }
  }
}, 60_000);

test('reasons for pay, crime and welfare hold in every country after two hard years', async () => {
  const effects = await library.effects();
  const story = STORIES.find(({ id }) => id === 'hardYears')!;
  const wrong = new Set<string>();
  for (const { iso3 } of await places()) {
    const run = simulate(await library.country(iso3), scenarioOf(iso3, story), effects, TAXONOMY);
    const { averagePay, unemploymentRate, welfareCost } = run.metrics;
    const crowding = averagePay.causes.find(({ id }) => id === 'crowding')!.values;
    const at = (id: NodeId, month: number): number => run.people[nodeIndex(id)]![month]!;
    for (let month = 24; month <= run.months; month += 12) {
      // Pay takes about a year to follow, so only where unemployment has been higher for that long.
      const higher = [month - 24, month - 12, month].every(
        one => unemploymentRate.values[one]! - unemploymentRate.baseline > 0.002,
      );
      if (higher && crowding[month]! > 0) {
        wrong.add(`${iso3}: fewer compete for jobs while more are out of work`);
      }
      const extra = at('noIncome', month) - at('noIncome', 0);
      // People are whole numbers. Of a thousand more without income, less than one turns to crime, so in a small country one month
      // can round to none: there must be some in the year to it.
      const inYear = Math.max(...Array.from({ length: 12 }, (_, k) => at('crime', month - k)));
      if (month > 60 && extra > Math.max(5_000, 0.01 * run.total) && inYear < 1) {
        wrong.add(`${iso3}: no crime while more are without income`);
      }
      // The whole bill may still be smaller: some on full benefits found work, and others get the smaller basic support.
      const added = welfareCost.causes
        .filter(({ id }) => id !== 'before')
        .reduce((sum, { values }) => sum + values[month]!, 0);
      if (at('benefits', month) - at('benefits', 0) > 0.001 * run.total && added <= 0) {
        wrong.add(`${iso3}: more people on benefits cost nothing`);
      }
    }
  }
  expect([...wrong]).toEqual([]);
}, 60_000);

test('the (i) says why welfare costs stay as they were while many are out of work, where benefits have ended', async () => {
  const host = createHost(load);
  const limitsOf = async (iso3: string): Promise<string> => {
    const quiet = emptyScenario(iso3, 2027, 2045);
    const groups = Object.fromEntries(
      GROUP_IDS.map(id => {
        const own = quiet.groups[id];
        return [id, { ...own, lost: own.lost.map((_, year) => (year < 10 ? 0.1 : 0)) }];
      }),
    ) as unknown as Scenario['groups'];
    const { limits } = await host.explain({
      kind: 'simulated',
      scenario: { ...quiet, groups },
      month: 228,
      figure: { of: 'metric', id: 'welfareCost' },
    });
    return limits;
  };
  expect(await limitsOf('USA')).toContain('That is no relief');
  // Germany has basic support that doesn't end.
  expect(await limitsOf('DEU')).not.toContain('That is no relief');
});

test('shorter hours put crime off with the layoffs, they don’t add to it, in any country', async () => {
  const effects = await library.effects();
  const story = STORIES.find(({ id }) => id === 'desk')!;
  const wrong: string[] = [];
  for (const { iso3 } of await places()) {
    const country = await library.country(iso3);
    const [without, withIt] = [undefined, 'shortTime' as const].map(policy => {
      const run = simulate(
        country,
        { ...scenarioOf(iso3, story), ...(policy && { policy }) },
        effects,
        TAXONOMY,
      );
      return run.people[nodeIndex('crime')]!.reduce((sum, count) => sum + count, 0) / 12;
    }) as [number, number];
    if (withIt > without + 1) {
      wrong.push(`${iso3}: ${without} to ${withIt}`);
    }
  }
  expect(wrong).toEqual([]);
}, 120_000);

test('longer benefits don’t raise crime over the whole run where people would otherwise take informal work', async () => {
  const effects = await library.effects();
  const story = STORIES.find(({ id }) => id === 'desk')!;
  for (const iso3 of ['IND', 'NGA', 'BGD', 'IDN', 'KEN']) {
    const country = await library.country(iso3);
    const [without, withIt] = [undefined, 'benefits' as const].map(policy =>
      simulate(
        country,
        { ...scenarioOf(iso3, story), ...(policy && { policy }) },
        effects,
        TAXONOMY,
      ),
    ) as [Run, Run];
    const inCrime = (run: Run): Float64Array => run.people[nodeIndex('crime')]!;
    const total = (run: Run): number => inCrime(run).reduce((sum, count) => sum + count, 0);
    expect(total(withIt), iso3).toBeLessThan(1.05 * total(without));
  }
});

test('people out of work don’t pile up in low-paid work and lift average pay, where as many new jobs come as are lost', async () => {
  const effects = await library.effects();
  // Only this story. Where the low-paid jobs themselves disappear, as in "robots", those who had them do compete for what is left, and
  // average pay of the rest is up to 5% higher (Qatar). That stays if as many move up as down, so it isn't the pile-up.
  const story = STORIES.find(({ id }) => id === 'inTime')!;
  const wrong: string[] = [];
  for (const { iso3 } of await places()) {
    const country = await library.country(iso3);
    const { averagePay } = simulate(country, scenarioOf(iso3, story), effects, TAXONOMY).metrics;
    const pile = averagePay.causes.find(({ id }) => id === 'where')!.values.at(-1)!;
    if (Math.abs(pile) > 0.01 * averagePay.baseline) {
      wrong.push(`${iso3}: ${((100 * pile) / averagePay.baseline).toFixed(2)}%`);
    }
  }
  expect(wrong).toEqual([]);
}, 120_000);
