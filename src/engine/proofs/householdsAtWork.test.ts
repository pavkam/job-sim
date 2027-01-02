import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  METRIC_IDS,
  nodeIndex,
  WORLD,
  type Country,
  type Run,
  type Scenario,
} from '../../contract';
import { lendingOf } from '../accounts';
import { readEffects } from '../model/effects';
import { beginEntrants } from '../model/entrants';
import { beginMigration } from '../model/migration';
import { readFacts } from '../model/readFacts';
import { beginRun, simulate } from '../model/run';
import { poolPay } from '../model/sharedPay';
import type { NewRules } from '../model/simulation';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { runWorld, scenarioIn } from '../world';
import { aiStory, apart, byGroup, openProofs } from './cases';

const root = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(root, 'public/data', path), 'utf8')) as unknown),
);
const shock = (iso3: string): Scenario => {
  const quiet = emptyScenario(iso3, 2027, 2031);
  return {
    ...quiet,
    outputKept: 1,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: [0.09, 0.07, 0.03, 0, 0],
      created: [0, 0, 0.02, 0.08, 0.11],
    })),
  };
};
it('keeps observed noncitizen spells outside the population totals and citizen flows', async () => {
  const story = shock('NLD');
  const permitCases = ['NLD', 'BHR'].map(iso3 => ({
    iso3,
    lostOn: '2027-01-15',
    observedOn: '2027-07-15',
    basis: { kind: 'unknown' as const },
    departed: { on: '2027-05-11', destination: 'third-country' as const },
  }));
  const baseline = await runOf(story, undefined, { migration });
  const withCases = await runOf(story, undefined, { migration, permitCases });
  expect(baseline.permitCases).toBeUndefined();
  expect(withCases.permitCases).toHaveLength(1);
  expect(withCases.permitCases?.[0]).toMatchObject({
    iso3: 'NLD',
    departed: permitCases[0]!.departed,
    protection: { decision: 'unknown' },
  });
  expect(withCases.migration).toEqual(baseline.migration);
  expect(withCases.people).toEqual(baseline.people);
});

const migration = { afterMonths: 3, share: 0.45, delay: 2, sentHome: 0.3, citizens: 0.8 };
const sharing = { sameWork: 0.25 };
const entrants = { annualShare: 0.08, lossPerPoint: 0.5, recoverMonths: 12 };
const partners = { enter: 0.5, extraTime: 0.2, couples: { sole: 0.8, joint: 0.6 } };
const towns = {
  areas: [
    { id: 'Port', residents: 0.1, jobs: { mining: 0.75, agri: 0.01 } },
    { id: 'Inland', residents: 0.2, jobs: { mining: 0.1, agri: 0.63 } },
  ],
  local: 0.8,
  months: 4,
};
const sum = (rows: readonly Float64Array[], m: number) =>
  rows.reduce((total, row) => total + row[m]!, 0);
function account(run: Run, country: Country) {
  const atStart = {
    state: factOf(country, 'government_consumption')!.value,
    exports: factOf(country, 'exports')!.value,
  };
  for (let m = 1; m <= run.months; m++) {
    const { households, state, abroad, nobodyGets } = lendingOf(run, m, atStart);
    const gap = Object.values(nobodyGets).reduce((a, b) => a + b, 0);
    expect(
      apart(households + state + gap, abroad, run.metrics.gdp.baseline),
      country.iso3 + ' ' + String(m),
    ).toBeLessThan(1e-9);
    expect(sum(run.people, m)).toBe(run.total);
    run.people.forEach((row, k) => {
      const change = run.flows.reduce(
        (v, flow) => v + (Number(flow.to === k) - Number(flow.from === k)) * flow.people[m]!,
        0,
      );
      expect(row[m]).toBe(row[m - 1]! + change);
      expect(row[m]!).toBeGreaterThanOrEqual(0);
    });
  }
}
function sameMetrics(actual: Run, expected: Run) {
  for (const id of METRIC_IDS) {
    expect(actual.metrics[id].values, id).toEqual(expected.metrics[id].values);
  }
}
describe('pay in a household', () => {
  it('shares each dollar once, even with zero pay, one earner, a missing group or two partners doing the same work', () => {
    const rows = [
      { count: 10, pay: 90, group: 0 },
      { count: 4, pay: 0, group: 0 },
      { count: 17, pay: 20, group: 1 },
      { count: 2, pay: 125 },
    ];
    const paired = GROUP_IDS.map((group, i) => ({
      group,
      withOther: i === 0 ? 0.8 : 0.6,
      bySchool: 0,
    }));
    for (const sameWork of [0, 0.4, 1]) {
      const { people, income } = poolPay({ paired, sameWork }, rows);
      expect(people.reduce((a, b) => a + b, 0)).toBeCloseTo(33, 11);
      expect(people.reduce((v, n, k) => v + n * income[k]!, 0)).toBeCloseTo(1490, 9);
      expect(income.includes(55)).toBe(sameWork !== 1);
      expect(income.includes(45)).toBe(true);
    }
    const nobody = poolPay(
      { paired: paired.map(row => ({ ...row, withOther: 0 })), sameWork: 1 },
      rows,
    );
    expect([...nobody.income]).toEqual(rows.map(row => row.pay));
  });
  it('replaces retiring workers without adding a worker, and the initial wage loss disappears after recovery', () => {
    const cohorts = beginEntrants(entrants, 16, [100, 0, 0, 0, 0, 0, 0, 0]);
    const n = 100 * (1 - (1 - entrants.annualShare) ** (1 / 12));
    expect(cohorts.step(1, 0, 0.2, 1000, 1e6)).toBeCloseTo(n * 100, 9);
    expect(cohorts.step(2, 0, 0, 1000, 1e6)).toBeCloseTo((n * 100 * (1 - n / 100) * 11) / 12, 9);
    cohorts.retain(0, 0.5);
    expect(cohorts.step(3, 0, 0, 1000, 1e6)).toBeCloseTo(
      (n * 50 * (1 - n / 100) ** 2 * 10) / 12,
      9,
    );
    for (let m = 4; m <= 13; m++) {
      cohorts.step(m, 0, 0, 1000, 1e6);
    }
    const told = cohorts.told(13);
    expect(told.entered[0]![3]).toBeCloseTo(n / 2, 10);
    expect(told.missed[0]![12]).toBeGreaterThan(0);
    expect(told.missed[0]![13]).toBe(0);
    expect(told.earningLess[0]![13]).toBe(0);
    expect(() => beginEntrants({ ...entrants, recoverMonths: 0 }, 1, [])).toThrow(/recover/);
  });
  it('does not add wages, hours, departures or a discount in a quiet economy', async () => {
    const quiet = emptyScenario('USA', 2027, 2030);
    const run = await runOf(quiet, undefined, { sharing, migration, entrants, partners });
    for (const lines of [
      run.entrants!.missed,
      run.migration!.leaving,
      run.partners!.hours,
      run.partners!.starts,
      run.partners!.extraPay,
    ]) {
      expect(lines.every(row => row.every(v => v === 0))).toBe(true);
    }
    expect(run.entrants!.entered.some(row => row[1]! > 0)).toBe(true);
    expect(run.sharing!.paired.every(row => row.withOther >= 0 && row.withOther <= 1)).toBe(true);
    expect(run.sharing!.paired.some(row => row.bySchool > 0)).toBe(true);
    expect(
      run.metrics.employed.values.every(value => value === run.metrics.employed.baseline),
    ).toBe(true);
  });
  it('does not change pay or hiring with nobody eligible', async () => {
    const story = shock('USA');
    const before = await runOf(story, undefined, { sharing });
    sameMetrics(
      await runOf(story, undefined, {
        sharing,
        partners: { ...partners, couples: { sole: 0, joint: 0 } },
        entrants: { ...entrants, annualShare: 0 },
        migration: { ...migration, citizens: 0 },
      }),
      before,
    );
    await expect(runOf(story, undefined, { partners })).rejects.toThrow(/sharing/);
    await expect(runOf(story, undefined, { sharing: { sameWork: 1.1 } })).rejects.toThrow(/share/);
  });
  it.each(['USA', 'IND', 'BRA'])(
    'pays only matched offers and balances people, tax and income throughout a recovery in %s',
    async where => {
      const country = await library.country(where);
      const story = shock(where);
      const plan = where === 'USA' ? { enter: 0.5, extraTime: 0.25 } : partners;
      const run = await runOf({ ...story, policy: 'cheaperHiring' }, country, {
        sharing,
        partners: plan,
        entrants,
      });
      account(run, country);
      const { offered, starts, hours, extraPay } = run.partners!;
      expect(run.entrants!.missed.some(row => row.some(v => v > 0))).toBe(true);
      expect(starts.some(row => row.some(v => v > 0))).toBe(true);
      expect(hours.some(row => row.some(v => v > 0))).toBe(true);
      for (let m = 1; m <= run.months; m++) {
        for (let g = 0; g < GROUP_IDS.length; g++) {
          const matched = starts[g]![m]! + hours[g]![m]!;
          expect(matched).toBeLessThanOrEqual(offered[g]![m]! + 1e-7);
          expect(extraPay[g]![m]! > 0).toBe(matched > 0);
          if (m <= 24) {
            expect(matched).toBe(0);
          }
        }
      }
    },
  );
});

describe('when workers move abroad', () => {
  it('offers one chance after the wait, including both ends of the duration table', async () => {
    const country = await library.country('USA');
    const start = prepare(country, readEffects(await library.effects(), country), TAXONOMY);
    for (const afterMonths of [0, 59]) {
      const moves = beginMigration({ ...migration, afterMonths }, 64, readFacts(country), start);
      expect(moves.part(0, afterMonths)).toBeCloseTo(migration.share * migration.citizens);
      expect(moves.part(0, afterMonths + 1)).toBe(0);
      if (afterMonths > 0) {
        expect(moves.part(0, afterMonths - 1)).toBe(0);
      }
    }
    await expect(
      runOf(shock('USA'), country, { migration: { ...migration, afterMonths: 60 } }),
    ).rejects.toThrow(/wait/);
    await expect(
      runOf(shock('USA'), country, { migration: { ...migration, delay: -1 } }),
    ).rejects.toThrow(/nonnegative/);
  });

  it.each([false, true])(
    'reconciles domestic flows and money sent back, linked = %s',
    async linked => {
      const country = await library.country('MEX');
      const effects = await library.effects();
      const start = prepare(country, readEffects(effects, country), TAXONOMY);
      const probe = { newRules: { migration } };
      const story = shock(linked ? WORLD : 'MEX');
      const world = linked
        ? runWorld(
            story,
            [country, await library.country('USA'), await library.country('CAN')],
            (place, own, abroad) => beginRun(place, own, effects, TAXONOMY, abroad, probe),
          )
        : undefined;
      const abroad = world?.abroad.get('MEX');
      const run = simulate(
        country,
        scenarioIn(story, 'MEX'),
        effects,
        TAXONOMY,
        abroad,
        undefined,
        probe,
      );
      account(run, country);
      const moves = run.migration!;
      const left = run.people[nodeIndex('leftWorkforce')]!;
      expect(sum(moves.leaving, 1)).toBe(0);
      expect(sum(moves.leaving, run.months - 1) + sum(moves.leaving, 12)).toBeGreaterThan(0);
      expect(moves.received.some(value => value > 0)).toBe(true);
      for (let m = 1; m <= run.months; m++) {
        expect(sum(moves.abroad, m)).toBeLessThanOrEqual(left[m]! + 1);
        expect(moves.received[m]).toBe(sum(moves.paid, m));
        GROUP_IDS.forEach((_, g) => {
          const away = moves.abroad[g]!;
          expect(away[m]).toBeCloseTo(away[m - 1]! + moves.leaving[g]![m]!, 6);
          const sending = away[m - migration.delay] ?? 0;
          expect(moves.paid[g]![m]).toBe(sending * start.afterTax[g]! * migration.sentHome);
        });
      }
    },
  );
});

describe('local jobs and commerce', () => {
  it.each(['NOR', 'BRA'])(
    'counts each national job, sale, home and government receipt once in %s',
    async where => {
      const country = await library.country(where);
      const story = aiStory(where);
      const run = await runOf(story, country, { towns });
      sameMetrics(run, await runOf(story, country));
      const places = run.towns!;
      expect(places.map(p => p.id)).toEqual(['Port', 'Inland', 'elsewhere']);
      const start = prepare(country, readEffects(await library.effects(), country), TAXONOMY);
      expect(
        places[0]!.homePrices.some(
          (price, m) => Math.abs(price - places[1]!.homePrices[m]!) > 1e-7,
        ),
      ).toBe(true);
      for (let m = 0; m <= run.months; m++) {
        for (const [field, id] of [
          ['employed', 'employed'],
          ['spending', 'consumption'],
          ['earnings', 'labourIncome'],
          ['taxRevenue', 'taxRevenue'],
          ['budgetBalance', 'budgetBalance'],
          ['homePrices', 'housePrices'],
        ] as const) {
          const all = places.reduce(
            (v, p) => v + p[field][m]! * (field === 'homePrices' ? p.residents : 1),
            0,
          );
          expect(
            apart(
              all,
              run.metrics[id].values[m]!,
              field === 'homePrices' ? 1 : run.metrics.gdp.baseline,
            ),
          ).toBeLessThan(1e-12);
        }
        run.sectors.forEach((industry, s) => {
          const jobs = places.reduce((v, p) => v + p.industries[s]!.people[m]!, 0);
          const sales = places.reduce((v, p) => v + p.industries[s]!.sales[m]!, 0);
          if (
            jobs !== industry.people[m] ||
            apart(sales, industry.sales[m]! * start.gdp * start.sectors.sales[s]!, start.gdp) >
              1e-12
          ) {
            throw new Error(industry.id + ' in month ' + String(m));
          }
        });
      }
    },
  );

  it('rejects overlapping populations or employment counts and reserves the remainder for elsewhere', async () => {
    const story = shock('USA');
    const check = (areas: NonNullable<NewRules['towns']>['areas']) =>
      runOf(story, undefined, { towns: { ...towns, areas } });
    await expect(
      check([
        { id: 'Port', residents: 0.6 },
        { id: 'Inland', residents: 0.6 },
      ]),
    ).rejects.toThrow(/shares/);
    await expect(
      check([
        { id: 'Port', residents: 0.6, jobs: { mining: 0.8 } },
        { id: 'Inland', residents: 0.4, jobs: { mining: 0.3 } },
      ]),
    ).rejects.toThrow(/jobs/);
    await expect(check([{ id: 'elsewhere', residents: 0.3 }])).rejects.toThrow(/distinct/);
  });
});
