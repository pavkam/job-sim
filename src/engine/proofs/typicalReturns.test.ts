import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { factOf, type Country } from '../../contract';
import * as homeValue from '../model/homeWorth';
import { homesOf } from '../model/homeWorth';
import { typicalReturns, withTypicalReturns, type TypicalReturns } from '../model/typicalReturns';
import { aiStory, openProofs } from './cases';

const { library, places, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const countries: Country[] = [];
let all: TypicalReturns;
let withoutPoland: TypicalReturns;
beforeAll(async () => {
  for (const iso3 of await places()) {
    countries.push(await library.country(iso3));
  }
  all = typicalReturns(countries);
  withoutPoland = typicalReturns(countries, ['POL']);
});
const of = (iso3: string): Country => countries.find(one => one.iso3 === iso3)!;
const assumed = (country: Country, typical: Parameters<typeof withTypicalReturns>[1]) => {
  const made = withTypicalReturns(country, typical);
  if (made.is !== 'assumed') {
    throw new Error(`${country.iso3} is ${made.is}`);
  }
  return made;
};
/** As much upkeep as in Poland, the highest of the 31. */
const dear = () => ({ rent: all.rent, upkeep: factOf(of('POL'), 'home_upkeep_share')! });
/** House prices at the end against the start. */
const endOf = async (country: Country, byRents: boolean): Promise<number> => {
  const { metrics } = await runOf(aiStory(country.iso3), country, {
    rate: 'comes back',
    ...(byRents && { housing: { value: 'rents and rates' } }),
  });
  const { values } = metrics.housePrices;
  return values.at(-1)! / values[0]! - 1;
};

describe('homes valued by a typical rent and upkeep, as an experiment', () => {
  it('takes the middle of 32 rents and of 31 upkeeps, or 30 without Poland', () => {
    expect([all.rent.from.length, all.upkeep.from.length]).toEqual([32, 31]);
    expect([all.rent.estimated, all.upkeep.estimated]).toEqual([5, 12]);
    expect(all.rent.value).toBeCloseTo(0.038855, 7);
    expect(all.upkeep.value).toBeCloseTo(0.004262, 7);
    expect(withoutPoland.rent).toEqual(all.rent);
    expect(withoutPoland.upkeep.from).toHaveLength(30);
    expect(withoutPoland.upkeep.value).toBeCloseTo(0.0040195, 7);
  });
  it('leaves the 31 that have both as they are, to the same object', () => {
    const own = countries.filter(country => withTypicalReturns(country, all).is === 'its own');
    expect(own).toHaveLength(31);
    for (const country of own) {
      expect(withTypicalReturns(country, all)).toEqual({ is: 'its own', country });
      expect(withTypicalReturns(country, all).is === 'its own' && homesOf(country)).toBeTruthy();
    }
  });
  it('keeps the rent of Australia and fills the 148 others, each guess marked', () => {
    const filled = countries.flatMap(country => {
      const made = withTypicalReturns(country, all);
      return made.is === 'assumed' ? [{ before: country, ...made }] : [];
    });
    expect(filled).toHaveLength(149);
    for (const { before, country, guessed } of filled) {
      expect(guessed, before.iso3).toEqual(
        before.iso3 === 'AUS' ? ['home_upkeep_share'] : ['home_rent_yield', 'home_upkeep_share'],
      );
      for (const one of guessed) {
        expect(factOf(country, one)!.quality).toBe('estimated');
        expect(factOf(before, one)).toBeUndefined();
      }
      // Nothing else changes, and no tax over the worth of homes appears: this rule never reads one.
      const others = (one: Country) =>
        Object.fromEntries(
          Object.entries(one.facts).filter(
            ([key]) => key !== 'home_rent_yield' && key !== 'home_upkeep_share',
          ),
        );
      expect(others(country)).toEqual(others(before));
    }
    const australia = assumed(of('AUS'), all);
    expect(factOf(australia.country, 'home_rent_yield')).toEqual(
      factOf(of('AUS'), 'home_rent_yield'),
    );
    expect(factOf(of('AUS'), 'home_rent_yield')!.value).toBe(0.02446);
  });
  it('refuses a country whose upkeep would eat the rent, or whose budgets are unknown', () => {
    expect(withTypicalReturns(of('AUS'), dear())).toEqual({ is: 'rejected', why: 'no net return' });
    const even = { rent: { value: 0.02, year: 2025 }, upkeep: { value: 0.02, year: 2025 } };
    expect(withTypicalReturns(of('KOR'), even)).toEqual({ is: 'rejected', why: 'no net return' });
    const facts = Object.fromEntries(
      Object.entries(of('KOR').facts).filter(([key]) => !key.startsWith('spending_share_by_band')),
    );
    expect(withTypicalReturns({ ...of('KOR'), facts }, all)).toEqual({
      is: 'rejected',
      why: 'no budgets to weigh rents by',
    });
  });
  it('says how much more the price moves the more upkeep takes', () => {
    const korea = [withoutPoland, all, dear()].map(typical => assumed(of('KOR'), typical).leverage);
    expect(korea).toEqual([
      expect.closeTo(1.115, 3),
      expect.closeTo(1.123, 3),
      expect.closeTo(4.667, 3),
    ]);
    const australia = [withoutPoland, all].map(typical => assumed(of('AUS'), typical).leverage);
    expect(australia).toEqual([expect.closeTo(1.197, 3), expect.closeTo(1.211, 3)]);
  });
  it('the guess of upkeep hardly matters beside the choice between rents and employment', async () => {
    for (const iso3 of ['AUS', 'KOR', 'IND']) {
      const byWork = await endOf(of(iso3), false);
      const [a, b] = [
        await endOf(assumed(of(iso3), all).country, true),
        await endOf(assumed(of(iso3), withoutPoland).country, true),
      ];
      expect(Math.abs(a - b), iso3).toBeLessThan(0.001);
      expect(byWork, iso3).toBeLessThan(0);
      expect(a - byWork, iso3).toBeGreaterThan(0.2);
    }
  });
  it('without the experiment the rule still falls back to employment and names the gap', async () => {
    const korea = of('KOR');
    assumed(korea, all);
    const run = await runOf(aiStory('KOR'), korea, {
      rate: 'comes back',
      housing: { value: 'rents and rates' },
    });
    expect(run.housing?.worth).toBeUndefined();
    expect(run.factGaps?.map(({ indicator }) => indicator)).toContain('home_rent_yield');
    expect(run.metrics.housePrices.values.at(-1)! / run.metrics.housePrices.values[0]! - 1).toBe(
      await endOf(korea, false),
    );
  });
});

// Reprice the final month by adding discounted cash flows from the start.
// This is independent of the backward recursion in homeWorth. The same
// annual changes have to be divided by twelve for monthly discounting.
it.each([
  ['GEO', 365, 365, -0.0515, 2.4432, 2.5079],
  ['MDA', 326, 326, -0.0645, 2.3941, 2.4728],
  ['UKR', 360, 312, -0.0335, 1.885, 1.9182],
] as const)(
  'explains the high price in %s without filling a return',
  async (iso3, months, negative, rentEffect, rateEffect, flatRent) => {
    const original = of(iso3);
    const made = assumed(original, all);
    const record = vi.spyOn(homeValue, 'expectedHome');
    try {
      const final = await endOf(made.country, true);
      const args = record.mock.calls.at(-1)!;
      const [facts, rent, lasting, fade, years, path] = args;
      expect(lasting).toBe(0);
      expect(path).toBeDefined();
      const net = facts.rentYield - facts.upkeep;
      const horizon = Math.round(years * 12);
      let base = 0,
        sum = 0,
        lowest = Infinity,
        below = 0;
      let factor = 1,
        usual = 1,
        rentOnly = 0,
        rateOnly = 0;
      for (let month = 1; month <= horizon; month++) {
        const t = month / 12;
        const cumulative = month * (path!.rateMoved(t) - path!.inflationMoved(t));
        const annual = net + cumulative - base;
        base = cumulative;
        lowest = Math.min(lowest, annual);
        if (annual < 0) {
          below++;
        }
        expect(1 + annual / 12).toBeGreaterThan(0);
        factor /= 1 + annual / 12;
        usual /= 1 + net / 12;
        const earnings = net + facts.rentYield * (rent - 1) * Math.exp(-(month - 1) / fade);
        sum += (factor * earnings) / 12;
        rentOnly += (usual * earnings) / 12;
        rateOnly += (factor * net) / 12;
      }
      sum += factor;
      rateOnly += factor;
      rentOnly += usual;
      expect(sum - 1).toBeCloseTo(final, 6);
      expect(horizon).toBe(months);
      expect(below).toBe(negative);
      expect(net).toBeCloseTo(0.034593, 7);
      expect(lowest).toBeLessThan(0);
      expect(base / horizon).toBeLessThan(-net);
      expect(factor).toBeGreaterThan(1);
      expect(rentOnly - 1).toBeCloseTo(rentEffect, 3);
      expect(sum - rentOnly).toBeCloseTo(rateEffect, 3);
      expect(rateOnly - 1).toBeCloseTo(flatRent, 3);
      expect(factOf(original, 'home_rent_yield')).toBeUndefined();
    } finally {
      record.mockRestore();
    }
  },
);
