/**
 * What countries pay abroad for machines arrives in those that make them (makers.ts). The rule alone, and in a
 * run of the world behind its switch.
 * Design: docs/model/machines-abroad.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, WORLD, type Scenario } from '../../contract';
import { linkMakers } from '../makers';
import { beginRun, simulate } from '../model/run';
import type { NewRules } from '../model/simulation';
import { beginAccount } from '../model/worth';
import { TAXONOMY } from '../taxonomy';
import { linkTrade } from '../trade';
import { runWorld } from '../world';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const countries = (await library.all()).filter(({ iso3 }) => iso3 !== WORLD);
const pass = linkMakers(countries);
const at = (iso3: string): number => countries.findIndex(one => one.iso3 === iso3);
const sum = (values: readonly number[]): number => values.reduce((a, b) => a + b, 0);
/** What a country buys in a run is a part of what it makes, larger or smaller by country. */
const paid = countries.map(
  (country, k) => (factOf(country, 'gdp')?.value ?? 0) * 0.02 * (1 + Math.sin(k)),
);

describe('who gets what is paid abroad for machines (1040)', () => {
  // Accounting: every payment has a payer and a receiver.
  it('MK1 every dollar arrives once', () => {
    expect(sum(pass(paid)) / sum(paid)).toBeCloseTo(1, 12);
  });

  // Accounting: what is made at home was never paid abroad.
  it('MK2 nobody gets a part of what it paid itself', () => {
    for (const iso3 of ['CHN', 'USA', 'DEU', 'IND']) {
      const alone = countries.map((_, k) => (k === at(iso3) ? 1 : 0));
      expect(Math.abs(pass(alone)[at(iso3)]!), iso3).toBeLessThan(1e-12);
    }
  });

  // Accounting: a payment that falls below what it was at the start is a sale less.
  it('MK3 a dollar paid less is a dollar got less, by the same makers', () => {
    const more = pass(paid);
    const less = pass(paid.map(value => -value));
    less.forEach((value, k) => expect(value).toBeCloseTo(-more[k]!, 3));
  });

  // The size comes from the country: two makers share what a third pays as they share the world's sales.
  it('MK4 makers share by what they sell to others today, and who sells none gets nothing', () => {
    const fromKenya = pass(countries.map((_, k) => (k === at('KEN') ? 1 : 0)));
    const share = (iso3: string): number =>
      factOf(countries[at(iso3)]!, 'machine_export_share')!.value;
    expect(fromKenya[at('DEU')]! / fromKenya[at('JPN')]!).toBeCloseTo(
      share('DEU') / share('JPN'),
      9,
    );
    countries.forEach((country, k) => {
      if (factOf(country, 'machine_export_share') === undefined) {
        expect(fromKenya[k], country.iso3).toBe(0);
      }
    });
  });
});

/** Two that make many machines, two that make some and two that make none for others. */
const PLACES = ['USA', 'CHN', 'DEU', 'MEX', 'BRA', 'KEN'];
const RULES: NewRules = { ...NEW_RULES[0], machines: 'paid to makers' };
/** 3% of every group in each of three years, everywhere, and all that they made is still made. */
const everywhere = (part: number): Scenario => {
  const quiet = emptyScenario(WORLD, 2027, 2034);
  return {
    ...quiet,
    outputKept: 1,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 3 ? part : 0)),
    })),
  };
};
const effects = await library.effects();
const worldOf = (scenario: Scenario, newRules: NewRules) =>
  runWorld(
    scenario,
    PLACES.map(iso3 => countries[at(iso3)]!),
    (country, own, given) => beginRun(country, own, effects, TAXONOMY, given, { newRules }),
  );

describe('who gets it in a run of the world (1040)', () => {
  const { kept, abroad } = worldOf(everywhere(0.03), RULES);
  const runs = PLACES.map(iso3 =>
    simulate(
      countries[at(iso3)]!,
      { ...everywhere(0.03), where: iso3 },
      effects,
      TAXONOMY,
      abroad.get(iso3),
      undefined,
      { newRules: RULES },
    ),
  );
  const paidIn = (month: number): number[] => kept.told[month]!.map(one => one.machinesPaid);

  // Identity: what a country tells the others is what left its GDP for machines, and nothing else.
  it('MK5 what is paid is what leaves the buyer’s GDP', () => {
    runs.forEach((run, c) => {
      const left = run.metrics.gdp.causes.find(({ id }) => id === 'machines')!.values;
      for (const month of [1, 12, 40, 80]) {
        expect(paidIn(month)[c]! + left[month]!, `${PLACES[c]} ${month}`).toBeCloseTo(0, 3);
      }
      expect(paidIn(40)[c], PLACES[c]).toBeGreaterThan(0);
    });
  });

  // Accounting: what all pay for machines in a month is what all sell of them in the next, on top of what others no longer buy.
  it('MK6 what all pay is what the makers get a month later, in every month', () => {
    const lostOf = linkTrade(kept.countries);
    for (let month = 1; month < kept.months; month++) {
      const lost = lostOf(kept.told[month]!.map(one => one.importsLost));
      const got = PLACES.map(
        (iso3, c) =>
          (lost[c]! - abroad.get(iso3)!.exportsLost[month + 1]!) * kept.countries[c]!.exports,
      );
      expect(sum(got) / sum(paidIn(month)), `month ${month}`).toBeCloseTo(1, 6);
      expect(Math.abs(got[PLACES.indexOf('KEN')]!) / sum(got)).toBeLessThan(1e-3);
    }
  });

  // Accounting: it left GDP already. Only what the country owes, and by that its money, may hear of it again.
  it('MK7 the buyer pays once: in the first month its GDP is as without the switch', () => {
    for (const iso3 of PLACES) {
      const [on, off] = [RULES, { ...RULES, machines: undefined }].map(
        newRules =>
          simulate(
            countries[at(iso3)]!,
            { ...everywhere(0.03), where: iso3 },
            effects,
            TAXONOMY,
            undefined,
            undefined,
            { newRules },
          ).metrics.gdp.values[1],
      );
      expect(on, iso3).toBe(off);
    }
  });

  // Accounting: who buys abroad for a dollar owes a dollar more.
  it('MK8 what a country owes abroad moves by what it pays for machines', () => {
    const nothing = { own: 0, dollar: 0, euro: 0, other: 0 };
    const [without, withThem] = [0, 6].map(machinesPaid => {
      const account = beginAccount({
        ...{ gdp: 100, exports: 20, imports: 20, kept: 0.8, moves: 2 },
        ...{ earnsLessGrowth: 0, paysLessGrowth: 0, onePrice: { exports: 0, imports: 0 } },
        ...{ owns: nothing, owes: nothing },
      });
      account.step({
        ...{ exportsLost: 0.1, importsLost: 0, exportsInSlump: 0, importsInSlump: 0 },
        ...{ profitsFromAbroad: 0, exportsLostInAll: 0.1, importsLostInAll: 0, byMoney: 0 },
        machinesPaid,
        weigh: { own: 1, dollar: 1, euro: 1, other: 1 },
      });
      return account;
    });
    expect(withThem!.owned() - without!.owned()).toBeCloseTo(-6 / 12, 12);
    expect(withThem!.surplus() - without!.surplus()).toBeCloseTo(-6, 12);
  });

  it('MK9 without a shock nobody pays and nobody sells more', () => {
    const quiet = worldOf(everywhere(0), RULES);
    for (const told of quiet.kept.told.slice(1)) {
      expect(told.every(({ machinesPaid }) => machinesPaid === 0)).toBe(true);
    }
  });
});
