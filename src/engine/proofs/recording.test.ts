import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  GROUP_IDS,
  METRIC_IDS,
  NODE_IDS,
  WORLD,
  type Run,
  type SimulatedFigure,
} from '../../contract';
import { explainRun } from '../explain';
import type { PackedCountry } from '../files';
import { createHost } from '../host';
import { KIND_LINES } from '../model/kindPrices';
import { beginRun, simulate } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { describe as describeMonth, readValue } from '../trace/describe';
import { replay, startReplay, type ReplaySetup } from '../trace/replay';
import { numberOf, recompute, visitNotes, type Value } from '../trace/runtime';
import { STEPS } from '../trace/steps';
import { runWorld, scenarioIn } from '../world';
import { aiStory, openProofs } from './cases';

const root = join(import.meta.dirname, '../../..');
const load = (path: string) =>
  Promise.resolve(JSON.parse(readFileSync(join(root, 'public/data', path), 'utf8')) as unknown);
const { library } = openProofs(load);
const linkedPlaces = [WORLD, 'USA', 'MEX', 'NOR', 'IND'];
async function inSmallWorld(path: string) {
  const full = await load(path);
  return path === 'countries.json'
    ? (full as PackedCountry[]).filter(place => linkedPlaces.includes(place.iso3))
    : full;
}
const setupOf = async (iso3: string) => ({
  country: await library.country(iso3),
  effects: await library.effects(),
  scenario: { ...aiStory(iso3), to: 2029 },
  taxonomy: TAXONOMY,
});
function figures(run: Run): SimulatedFigure[] {
  return [
    ...METRIC_IDS.map(id => ({ of: 'metric', id }) as const),
    ...NODE_IDS.map(id => ({ of: 'people', id }) as const),
    ...GROUP_IDS.map(id => ({ of: 'pay', id }) as const),
    { of: 'gap', id: 'fifths' },
    ...(['priceLevel', 'policyRate', ...KIND_LINES] as const).map(
      id => ({ of: 'money', id }) as const,
    ),
    ...(['medianPay', 'topTenthPay', 'belowPovertyLine'] as const).map(
      id => ({ of: 'earn', id }) as const,
    ),
    ...run.sectors.flatMap(({ id, tiers }): SimulatedFigure[] => [
      { of: 'sectorPeople', id },
      { of: 'sectorSales', id },
      ...(tiers
        ? ([
            { of: 'cheapPlaces', id },
            { of: 'dearPlaces', id },
          ] as const)
        : []),
    ]),
    ...run.occupations.map(({ id }) => ({ of: 'occupation', id }) as const),
  ];
}

/** Compare the sign of zero and the last bit too. A recording may replace storage but cannot change a choice. */
function sameFigures(actual: Run, expected: Run, month: number) {
  const values: Value[] = [];
  for (const figure of figures(expected)) {
    const wanted = readValue(expected, figure, month);
    const value = readValue(actual, figure, month);
    if (!Object.is(value === undefined ? undefined : numberOf(value), wanted)) {
      throw new Error(
        [expected.scenario.where, month, figure.of, figure.id, String(wanted), String(value)].join(
          ' ',
        ),
      );
    }
    if (value !== undefined) {
      values.push(value);
    }
  }
  return values;
}

function checkGraph(setup: ReplaySetup, month: number) {
  const { country, scenario, effects, taxonomy, abroad } = setup;
  const ordinary = simulate(country, scenario, effects, taxonomy, abroad);
  const noted = replay(setup, month, true);
  const roots = sameFigures(noted.result, ordinary, month);
  let count = 0;
  visitNotes([...roots, ...noted.named.values()], node => {
    if (!Object.is(node.amount, recompute(node))) {
      throw new Error(
        'Diverged on ' + node.operation + ' in ' + country.iso3 + ' ' + String(month),
      );
    }
    count++;
  });
  expect(count).toBeGreaterThan(100);
  expect(noted.made).toBeGreaterThan(0);
  return { ordinary, noted };
}

describe('one recorded month', () => {
  it('only uses labels that occur as equations', () => {
    const source = readFileSync(join(root, 'docs/model/equations.md'), 'utf8');
    for (const [title, , rule] of Object.values(STEPS)) {
      if (rule) {
        expect(source, title).toContain('**' + rule + '.');
      }
    }
  });

  it.each([
    ['USA', 0],
    ['IND', 13],
    ['USA', 36],
    ['NOR', 5],
  ] as const)(
    'keeps every figure in %s month %i bit for bit and repeats each step',
    async (where, month) => {
      checkGraph(await setupOf(where), month);
    },
  );

  it.each(['USA', 'IND'])(
    'keeps early and late pay, prices, people and balances in %s',
    async where => {
      const setup = { ...(await setupOf(where)), scenario: aiStory(where) };
      const normal = simulate(setup.country, setup.scenario, setup.effects, setup.taxonomy);
      for (const month of [3, 13, 60, 120, 180]) {
        const noted = replay(setup, month, true);
        for (let m = 0; m <= month; m++) {
          sameFigures(noted.result, normal, m);
        }
        visitNotes([...noted.named.values()], node => {
          if (!Object.is(node.amount, recompute(node))) {
            throw new Error([where, month, node.operation].join(' '));
          }
        });
      }
    },
    60000,
  );

  it('replays the selected country of a world, a revised story and the original, in any order', async () => {
    const host = createHost(inSmallWorld);
    const { scenario } = await setupOf('MEX');
    const all = { ...scenario, where: WORLD };
    const original = { ...scenario, buyers: 'world' } as const;
    const revised = { ...original, outputKept: 0 };
    const month = 23;
    const world = await host.run(all);
    const result = await host.runInWorld(all, 'MEX');
    const home = await host.run(original);
    const second = await host.run(revised);
    const solo = await host.run(scenario);
    expect(home.scenario.buyers).toBe('world');
    expect(home.metrics.gdp.values[month]).toBe(result.metrics.gdp.values[month]);
    expect(home.metrics.gdp.values[month]).not.toBe(solo.metrics.gdp.values[month]);
    expect(home.metrics.averagePay.values[month]).not.toBe(second.metrics.averagePay.values[month]);
    for (const [story, run, iso] of [
      [all, world, undefined],
      [all, result, 'MEX'],
      [revised, second, undefined],
      [original, home, undefined],
    ] as const) {
      for (const figure of [
        { of: 'metric', id: 'gdp' },
        { of: 'metric', id: 'averagePay' },
        { of: 'metric', id: 'publicDebt' },
        { of: 'money', id: 'priceLevel' },
        { of: 'earn', id: 'medianPay' },
      ] as const) {
        const value = readValue(run, figure, month);
        if (value === undefined) {
          continue;
        }
        const shown = await host.explain({
          calculation: true,
          kind: 'simulated',
          scenario: story,
          ...(iso && { inWorld: iso }),
          month,
          figure,
        });
        const context = (iso ?? story.where) + ' ' + figure.id + ' ' + shown.limits;
        expect(shown.value, context).toBe(value);
        expect(shown.calculation?.world, context).toBe(true);
        const last = shown.calculation!.steps.at(-1)!;
        expect(
          Math.abs(last.value - shown.value!) / Math.max(1, Math.abs(shown.value!)),
          context,
        ).toBeLessThan(1e-10);
      }
    }
  }, 60000);

  it('keeps all months when the recording switch is off, including through a whole world run', async () => {
    const { effects, scenario } = await setupOf('USA');
    const countries = await Promise.all(
      ['USA', 'MEX', 'NOR', 'IND'].map(id => library.country(id)),
    );
    const all = { ...scenario, where: WORLD };
    const normal = runWorld(all, countries, (country, own, abroad) =>
      beginRun(country, own, effects, TAXONOMY, abroad),
    );
    const noted = runWorld(all, countries, (country, own, abroad) =>
      startReplay({ country, scenario: own, effects, taxonomy: TAXONOMY, abroad }),
    );
    for (let month = 0; month <= normal.world.total.months; month++) {
      sameFigures(noted.world.total, normal.world.total, month);
    }
    const country = countries[1]!;
    const own = scenarioIn(all, country.iso3);
    const abroad = normal.abroad.get(country.iso3)!;
    expect(Array.from(abroad.exportsLost).some(n => n !== 0)).toBe(true);
    const setup = { country, effects, scenario: own, taxonomy: TAXONOMY, abroad };
    const { ordinary, noted: recorded } = checkGraph(setup, 20);
    const compared = simulate(country, own, effects, TAXONOMY, noted.abroad.get(country.iso3));
    for (let month = 0; month <= ordinary.months; month++) {
      sameFigures(compared, ordinary, month);
    }
    const solo = simulate(country, own, effects, TAXONOMY);
    expect(numberOf(recorded.result.metrics.gdp.values[20]!)).not.toBe(solo.metrics.gdp.values[20]);
  });

  it('shows short calculations down to the actual operands rather than changes inferred from the result', async () => {
    const setup = await setupOf('USA');
    const month = 19;
    const { ordinary, noted } = checkGraph(setup, month);
    const sources = { records: await library.records('USA'), library: await library.sources() };
    const missing: string[] = [];
    const seen = new Set<string>();
    const nonAdditive = new Set([
      'averagePay',
      'worry',
      'badLoans',
      'mortgageDefaults',
      'unrestChance',
      'resentment',
      'gini',
      'publicDebt',
    ]);
    for (const figure of figures(ordinary)) {
      if (readValue(ordinary, figure, month) === undefined) {
        continue;
      }
      const question = { figure, kind: 'simulated', scenario: setup.scenario, month } as const;
      const shown = explainRun(setup.country, ordinary, question, setup.effects, sources);
      const calc = describeMonth(noted.result, figure, month, shown, noted.named);
      const key = figure.of + '/' + figure.id;
      if (!calc) {
        missing.push(key);
        continue;
      }
      expect(calc.steps.length, key).toBeLessThanOrEqual(5);
      const last = calc.steps.at(-1)!;
      expect(
        Math.abs(last.value - shown.value!) / Math.max(1, Math.abs(shown.value!)),
        key,
      ).toBeLessThan(1e-10);
      if (nonAdditive.has(figure.id)) {
        expect(last.rule, key).not.toBe('C9');
      }
      if (figure.id === 'taxOnPay') {
        expect(calc.example?.rule, key).toBe('W8');
      }
      for (const row of calc.steps) {
        if (row.rule) {
          seen.add(row.rule);
        }
        for (const token of row.formula) {
          if (typeof token === 'number') {
            expect(Number.isFinite(row.terms[token]?.value), key).toBe(true);
          }
        }
      }
    }
    expect(missing).toEqual([]);
    expect([...seen]).toEqual(
      expect.arrayContaining([
        'C3',
        'C4',
        'C5',
        'C8',
        'C10',
        'C12',
        'C12b',
        'C17',
        'C19',
        'Q3',
        'W1b',
        'K8',
        'D1',
      ]),
    );
  });

  it('ties starting operands to the actual records, after preparing the same story without notes', async () => {
    const host = createHost(load);
    const { scenario } = await setupOf('USA');
    const before = await host.explain({
      calculation: true,
      kind: 'simulated',
      scenario,
      month: 12,
      figure: { of: 'metric', id: 'averagePay' },
    });
    expect(before.calculation?.month).toBe(12);
    const cause = await host.explain({
      kind: 'simulated',
      scenario,
      month: 12,
      figure: { of: 'metric', id: 'averagePay' },
    });
    expect(cause.value).toBe(before.value);
    expect(cause.causes).toEqual(before.causes);
    expect(cause.calculation).toBeUndefined();
    for (const [figure, wanted] of [
      [
        { of: 'metric', id: 'averagePay' },
        ['average_pay', 'labour_share', 'gdp', 'unemployment_rate'],
      ],
      [{ of: 'metric', id: 'publicDebt' }, ['public_debt', 'gdp']],
      [{ of: 'earn', id: 'medianPay' }, ['pay_median']],
      [{ of: 'earn', id: 'topTenthPay' }, ['pay_top_tenth_from']],
    ] as const) {
      const shown = await host.explain({
        calculation: true,
        kind: 'simulated',
        scenario,
        month: 0,
        figure,
      });
      const terms = shown.calculation?.steps.flatMap(row => row.terms) ?? [];
      expect(
        terms.map(term => term.fact),
        figure.id + ' ' + shown.limits,
      ).toEqual(expect.arrayContaining([...wanted]));
      for (const term of terms) {
        if (term.fact) {
          expect(shown.facts.find(record => record.key === term.fact)?.value, term.fact).toBe(
            term.value,
          );
        }
      }
      expect(shown.calculation!.steps.length).toBeLessThanOrEqual(5);
    }
  }, 30000);

  it('loads the recording copy on the first click and never carries an equation into the next month', async () => {
    const host = createHost(load);
    const { scenario } = await setupOf('USA');
    for (const month of [21, 0, 3]) {
      const shown = await host.explain({
        calculation: true,
        kind: 'simulated',
        scenario,
        month,
        figure: { of: 'metric', id: 'averagePay' },
      });
      expect(shown.calculation?.month, shown.limits).toBe(month);
      expect(shown.calculation!.steps.at(-1)!.value).toBeCloseTo(shown.value!, 7);
      expect(shown.calculation!.steps.at(-1)!.rule, String(month)).toBe('W1b');
      expect(() => structuredClone(shown)).not.toThrow();
    }
  });
});
