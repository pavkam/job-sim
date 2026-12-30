/**
 * Limits: what the model must give at the edges, where the answer is known without any effect.
 * Equations and their marks: docs/model/equations.md, section "Limits".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  GROUP_IDS,
  LAST_YEAR,
  METRICS,
  presetYears,
  yearCount,
  type Country,
  type Fact,
  type FactKey,
  type MetricId,
  type Run,
  type Scenario,
} from '../../contract';
import { random } from '../random';
import { openProofs, apart, told } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

const IDS = METRICS.map(({ id }) => id);

/** The first metric and month in which two runs differ at all, or undefined. */
function firstDifference(a: Run, b: Run): string | undefined {
  for (const id of IDS) {
    const m = a.metrics[id].values.findIndex(
      (value, k) => !Object.is(value, b.metrics[id].values[k]),
    );
    if (m >= 0) {
      return `${id} at month ${m}: ${a.metrics[id].values[m]} against ${b.metrics[id].values[m]}`;
    }
  }
  const node = a.people.findIndex((values, n) => values.some((v, m) => v !== b.people[n]![m]));
  return node < 0 ? undefined : `people in node ${node}`;
}

/** The same shock to every group: the same share a year from `from` to `from + years - 1`. */
function evenShock(where: string, from: number, to: number, share: number, years = 2): Scenario {
  const quiet = emptyScenario(where, from, to);
  const shock = {
    lost: presetYears('steady', quiet, from, from + years - 1, share),
    created: Array<number>(yearCount(quiet)).fill(0),
    pay: Array<number>(yearCount(quiet)).fill(1),
  };
  return {
    ...quiet,
    groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
  };
}

describe('without a shock', () => {
  // Theory: the model compares a country with itself; with nothing drawn there is no cause, so nothing moves (L1).
  it('L1 gives exactly the start, in every country, whatever the output dial and the years', async () => {
    const all = await places();
    const next = random(7);
    const failed: string[] = [];
    for (const iso3 of all) {
      const from = 2026 + Math.floor(next() * 5);
      const scenario = { ...emptyScenario(iso3, from, from + 2), outputKept: 2 * next() };
      const run = await runOf(scenario);
      const moved = IDS.find(id => {
        const { values, baseline } = run.metrics[id];
        return values.some(
          value => Math.abs(value - baseline) > 1e-12 * Math.max(1, Math.abs(baseline)),
        );
      });
      const flows = run.flows.some(({ people }) => people.some(count => count !== 0));
      // R1: the central bank does nothing without a shock, whatever its regime.
      const bank = [run.money?.policyRate, run.money?.priceLevel].find(
        series =>
          series?.values.some(
            value =>
              Math.abs(value - series.baseline) > 1e-12 * Math.max(1, Math.abs(series.baseline)),
          ) === true,
      );
      if (moved !== undefined || flows || bank !== undefined || run.unrest.length > 0) {
        failed.push(
          `${iso3} ${JSON.stringify(scenario)}: ${moved ?? (flows ? 'people move' : bank ? `the bank moves (${run.money?.regime})` : 'unrest drawn')}`,
        );
      }
    }
    expect(failed).toEqual([]);
  });

  // Theory: as L1, for the shares of income. Fault F1, mended: the published shares are read as parts of their sum from
  // entry 0 on, so they no longer jump in the first month.
  it('L1 keeps the income of the five fifths as at the start', async () => {
    const run = await runOf(emptyScenario('LTU', 2027, 2028));
    run.fifths.forEach(values => expect(values[1]).toBe(values[0]));
  });
});

describe('the same input', () => {
  // Theory: the engine is deterministic: same scenario, data and seed give the same run (L2).
  it('L2 gives the same run', async () => {
    for (const one of await drawCases(5, 101)) {
      expect(await runOf(one.scenario), told(one, 'two runs differ')).toEqual(
        await runOf(one.scenario),
      );
    }
  });

  // Theory: the seed only draws example times of unrest; the money series use the expected damage, so nothing else moves (L3).
  it('L3 with another seed differs only in the drawn times of unrest', async () => {
    for (const one of await drawCases(8, 201)) {
      const other = await runOf({ ...one.scenario, seed: one.scenario.seed + 1 });
      expect(
        firstDifference(await runOf(one.scenario), other) ?? 'same',
        told(one, 'seed moved a series'),
      ).toBe('same');
    }
  });

  // Theory: the baseline is flat, without growth, inflation or ageing, so the calendar year itself is no cause (L4).
  it('L4 a few years later gives the same run', async () => {
    for (const one of await drawCases(8, 301)) {
      const later = Math.min(3, LAST_YEAR - one.scenario.to);
      const moved = {
        ...one.scenario,
        from: one.scenario.from + later,
        to: one.scenario.to + later,
      };
      expect(
        firstDifference(await runOf(one.scenario), await runOf(moved)) ?? 'same',
        told(one, `${later} years later`),
      ).toBe('same');
    }
  });
});

/** Facts that count people, firms or money of the whole country. All others are shares, rates or amounts per person. */
const SIZES = new Set([
  'workforce',
  'employment',
  'employment_by_isco',
  'employment_by_isic_section',
  'population',
  'gdp',
  'gdp_ppp',
  'sector_firms',
  'cash_transfer_households',
]);

function twiceAsLarge(country: Country): Country {
  const facts: Record<FactKey, Fact> = {};
  for (const [key, fact] of Object.entries(country.facts)) {
    facts[key] = SIZES.has(key.split(':')[0]!) ? { ...fact, value: 2 * fact.value } : fact;
  }
  return { ...country, facts };
}

describe('a country twice as large', () => {
  // Theory: the model has no economies of scale; doubling every count leaves every share and every ratio to the start the same
  // (L5). Only whole people round differently, so they may differ by a few people in a million.
  it('L5 gives the same shares and the same changes in proportion', async () => {
    // A sum over countries grows with the country; a share, an average or a price does not.
    const amounts = METRICS.filter(({ combine }) => combine === 'sum').map(({ id }) => id);
    const shares = IDS.filter(id => !amounts.includes(id));
    for (const one of await drawCases(8, 401)) {
      const country = await library.country(one.scenario.where);
      const [small, large] = [
        await runOf(one.scenario, country),
        await runOf(one.scenario, twiceAsLarge(country)),
      ];
      const tolerance = 2e-4;
      const why = (() => {
        for (const id of shares) {
          const m = small.metrics[id].values.findIndex(
            (v, k) => apart(v, large.metrics[id].values[k]!) > tolerance,
          );
          if (m >= 0) {
            return `${id} at month ${m}: ${small.metrics[id].values[m]} against ${large.metrics[id].values[m]}`;
          }
        }
        for (const id of amounts) {
          const { values, baseline } = small.metrics[id];
          const twice = large.metrics[id];
          if (apart(2 * baseline, twice.baseline) > 1e-6) {
            return `${id} starts at ${baseline} and ${twice.baseline}`;
          }
          // Whole people round: a count may differ by one person a group and month.
          const rounding =
            METRICS.find(one => one.id === id)?.unit === 'people' ? GROUP_IDS.length : 0;
          const scale = Math.max(Math.abs(baseline), ...Array.from(values, Math.abs), 1);
          const m = values.findIndex(
            (v, k) => Math.abs(2 * v - twice.values[k]!) > 2 * scale * tolerance + rounding * k,
          );
          if (m >= 0) {
            return `${id} at month ${m}: ${values[m]} against half of ${twice.values[m]}`;
          }
        }
        return undefined;
      })();
      expect(why ?? 'same', told(one, 'twice as large')).toBe('same');
    }
  });
});

describe('a small shock', () => {
  // Theory: near the start every rule is smooth on the side of losses, so the response is differentiable there:
  // with R(e) the change after a shock 2e over the change after e, R(e) tends to 2 as e tends to 0 (L6). Curvature, as of the
  // wage curve, makes R(e) - 2 shrink in proportion to e. A kink at the start would leave it at a distance.
  it('L6 twice a tiny shock moves everything twice as much, in the limit', async () => {
    const failed: string[] = [];
    for (const where of ['USA', 'DEU', 'IND', 'BRA', 'JPN', 'NGA']) {
      const [e0, e1, e2] = await Promise.all(
        // So small that the first term of the curvature leads: at 0.001 the second cancels most of it in Japan, and the ratio there is
        // nearer to 2 than at half of it. And below the steps in which rents in Germany move: from 0.000125 on one more is taken.
        [0.000015625, 0.00003125, 0.0000625].map(e => runOf(evenShock(where, 2027, 2031, e))),
      );
      const change = (run: Run, id: MetricId, m: number): number =>
        run.metrics[id].values[m]! - run.metrics[id].baseline;
      for (const id of [
        'employed',
        'gdp',
        'consumption',
        'labourIncome',
        'budgetBalance',
        'publicDebt',
      ] as const) {
        for (const m of [12, 36, 60]) {
          // Where the change passes through 0 near this month, as Nigeria's debt and budget do, its first-order term vanishes and
          // the ratio of two numbers near 0 says nothing about a kink: a month whose change has another sign 6 months before than
          // 6 months after is left out, and only such a month.
          if (Math.sign(change(e2!, id, m - 6)) !== Math.sign(change(e2!, id, m + 6))) {
            continue;
          }
          const small = change(e2!, id, m) / change(e1!, id, m);
          const smaller = change(e1!, id, m) / change(e0!, id, m);
          // Halving e at least nearly halves the distance from 2, and the limit is 2. Since R(e) - 2 shrinks in proportion
          // to e, the limit is read as 2 R(e/2) - R(e) (Richardson): where a change is a small difference of larger parts, as a
          // debt that rose and fell again, R is still far from 2 at the finest step although nothing has a kink.
          const [far, nearer] = [Math.abs(small - 2), Math.abs(smaller - 2)];
          const limit = 2 * smaller - small;
          // Whole people round, one a group, in both numbers of a ratio that is near 2.
          const rounding =
            id === 'employed' ? (3 * GROUP_IDS.length) / Math.abs(change(e0!, id, m)) : 0;
          if (!(Math.abs(limit - 2) < 0.05 && nearer <= 0.6 * far + 0.002 + rounding)) {
            failed.push(
              `${where} ${id} month ${m}: R(0.00003125) = ${small}, R(0.000015625) = ${smaller}, limit ${limit}`,
            );
          }
        }
      }
    }
    expect(failed).toEqual([]);
  });
});
