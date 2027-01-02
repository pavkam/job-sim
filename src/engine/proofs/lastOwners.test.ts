import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { type Country } from '../../contract';
import { estimateOwners } from '../lastOwners';
import { linkCountries } from '../links';
import { sumOf } from '../model/numbers';
import { beginRun } from '../model/run';
import type { Abroad } from '../model/simulation';
import { linkPayments } from '../payments';
import { TAXONOMY } from '../taxonomy';
import { aiStory, openProofs } from './cases';

const { library } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const directory = JSON.parse(
  readFileSync(join(import.meta.dirname, '../../../public/data/countries.json'), 'utf8'),
) as { iso3: string }[];
const inputs = Promise.all(directory.map(({ iso3 }) => library.country(iso3)));
const trial = inputs.then(estimateOwners);
const stock = new Set(['CAN', 'ISL', 'JPN', 'CHE', 'USA']);
const median = (errors: number[]) => {
  const x = errors.toSorted((a, b) => a - b);
  return (x[Math.floor((x.length - 1) / 2)]! + x[Math.floor(x.length / 2)]!) / 2;
};
function compare(
  estimate: ReadonlyMap<string, number>,
  target: ReadonlyMap<string, number>,
  collapse: boolean,
) {
  const shares = new Map<string, number>();
  for (const [k, v] of estimate) {
    const key = collapse && !target.has(k) ? 'other' : k;
    shares.set(key, (shares.get(key) ?? 0) + v);
  }
  const total = sumOf([...target.values()]);
  const gaps = [...new Set([...target.keys(), ...shares.keys()])].map(k =>
    Math.abs((shares.get(k) ?? 0) - (target.get(k) ?? 0) / total),
  );
  return { distance: sumOf(gaps) / 2, largest: Math.max(...gaps) };
}
describe('one step past a company that holds another company', () => {
  it('reserves the 37 known hosts for comparison and distinguishes sparse positions from none', async () => {
    const { comparisons, estimates, tooFew, missing } = await trial;
    expect(comparisons.size).toBe(37);
    expect(estimates.size).toBe(66);
    expect(tooFew.size).toBe(74);
    expect([...tooFew.values()].filter(n => n <= 2)).toHaveLength(38);
    expect(missing.size + comparisons.size + estimates.size + tooFew.size).toBe(
      directory.length - 1,
    );
    expect(Math.min(...[...comparisons.values()].map(({ direct }) => direct.size))).toBe(7);
    for (const [iso3, one] of estimates) {
      expect(comparisons.has(iso3)).toBe(false);
      expect(one.investors).toBeGreaterThanOrEqual(7);
      expect(sumOf(one.owners.map(owner => owner.share)) + one.residual).toBeCloseTo(1, 11);
      expect(
        one.owners.every(
          o =>
            o.iso3 !== iso3 && o.low >= 0 && o.low <= o.share && o.high >= o.share && o.high <= 1,
        ),
      ).toBe(true);
    }
    const usa = estimates.get('IND')!.owners.find(o => o.iso3 === 'USA')!;
    expect([usa.share, usa.low, usa.high].map(x => (100 * x).toFixed(1))).toEqual([
      '17.7',
      '0.0',
      '47.9',
    ]);
  });
  it('repeats both held-out tests including the five countries that get worse', async () => {
    const { comparisons } = await trial;
    const hosts = await inputs;
    const prefix = 'foreign_profit_owner:';
    const rows = [...comparisons].map(([iso3, { direct, step }]) => {
      const target = new Map(
        Object.entries(hosts.find(c => c.iso3 === iso3)!.facts)
          .filter(([k]) => k.startsWith(prefix))
          .map(([k, f]) => [k.slice(prefix.length), f.value]),
      );
      const moved = new Map(step.owners.map(o => [o.iso3, o.share]));
      moved.set('other', step.residual);
      const after = compare(moved, target, false);
      return {
        iso3,
        first: compare(direct, target, false).distance,
        second: after.distance,
        max: after.largest,
        collapsedFirst: compare(direct, target, true).distance,
        collapsedSecond: compare(moved, target, true).distance,
      };
    });
    function summary(group: typeof rows, collapsed = false) {
      const pairs = group.map(row =>
        collapsed
          ? ([row.collapsedFirst, row.collapsedSecond] as const)
          : ([row.first, row.second] as const),
      );
      return [
        (100 * median(pairs.map(([a]) => a))).toFixed(1),
        (100 * median(pairs.map(([, b]) => b))).toFixed(1),
        pairs.filter(([a, b]) => b < a).length,
      ];
    }
    expect(summary(rows)).toEqual(['47.7', '36.5', 32]);
    expect(summary(rows.filter(({ iso3 }) => stock.has(iso3)))).toEqual(['26.8', '35.2', 4]);
    expect(summary(rows.filter(({ iso3 }) => !stock.has(iso3)))).toEqual(['48.2', '36.9', 28]);
    expect(summary(rows, true)).toEqual(['41.5', '31.7', 31]);
    expect(
      rows
        .filter(row => row.second > row.first)
        .map(row => row.iso3)
        .sort(),
    ).toEqual(['BIH', 'ESP', 'JPN', 'LVA', 'POL']);
    expect(
      rows
        .map(row => row.max)
        .sort((a, b) => a - b)[34]!
        .toFixed(3),
    ).toBe('0.302');
  });
  it('ignores negative and unnamed holdings and puts a return home in the residual, without looping', async () => {
    const template = (await inputs)[0]!;
    function place(iso3: string, holds: Record<string, number>): Country {
      return {
        ...template,
        iso3,
        facts: Object.fromEntries(
          Object.entries(holds).map(([k, value]) => [
            'owns_companies_in:' + k,
            { value, year: 2025, quality: 'measured' },
          ]),
        ),
      };
    }
    const countries = [
      place('IND', { NLD: 3 }),
      place('NLD', { IND: 4 }),
      place('LUX', { NLD: 1 }),
      place('CAN', { IND: -1, other: 40 }),
      ...['USA', 'FRA', 'DEU', 'PRT', 'ITA', 'AUT'].map(key => place(key, { IND: 1 })),
    ];
    const est = estimateOwners(countries).estimates.get('IND')!;
    expect(est.investors).toBe(7);
    expect(est.residual).toBeCloseTo(0.3);
    expect(est.owners.find(o => o.iso3 === 'LUX')!.share).toBeCloseTo(0.1);
    expect(est.owners.some(o => ['IND', 'CAN', 'NLD'].includes(o.iso3))).toBe(false);
  });
  it('carries signed payments through a smaller world and never counts estimated owners as reported', async () => {
    const { estimates } = await trial;
    const countries = await Promise.all(
      ['IND', 'USA', 'IRL', 'NLD', 'DEU', 'SGP'].map(k => library.country(k)),
    );
    const normal = { profits: 'by owner and shares' } as const;
    const payments = { ...normal, oneStep: estimates };
    const routes = linkPayments(countries, payments).profits!;
    const before = linkPayments(countries, normal).profits!;
    expect(routes.recipients[2]).toEqual(before.recipients[2]);
    expect(routes.recipients[0]!.oneStep!.outside).toBeGreaterThan(0);
    expect(routes.recipients[0]!.known).toBeLessThanOrEqual(
      1 - routes.recipients[0]!.oneStep!.directFraction + 1e-10,
    );
    expect(routes.recipients[0]!.to.some(o => o.iso3 === 'IND')).toBe(false);
    expect(sumOf(routes.pass([-8, 1, 7, 10, -10, -1]))).toBeCloseTo(-1, 11);
    const effects = await library.effects();
    const start = (country: Country, abroad: Abroad) =>
      beginRun(country, aiStory(country.iso3), effects, TAXONOMY, abroad, {
        newRules: { payments },
      });
    const world = linkCountries(countries, 12, start);
    let last = 0;
    for (let m = 1; m <= 12; m++) {
      world.step(m);
      expect(sumOf(world.abroad.map(r => r.profitsReceived![m]!))).toBeCloseTo(last, 2);
      last = sumOf(world.running.map(r => r.profitsSent()));
    }
    expect(Math.abs(last)).toBeGreaterThan(1);
    expect(world.running[0]!.finish(12).recipients!.profits!.oneStep).toEqual(
      routes.recipients[0]!.oneStep,
    );
  });
});
