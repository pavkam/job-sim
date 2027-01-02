/** Who loses in whole runs of real countries what companies can't pay. Rule and equations: docs/model/lost-loans.md, LL9 to LL13. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factKey, factOf, type Country, type Scenario } from '../../contract';
import { SIZE_ENDS } from '../model/companySizes';
import { readEffects } from '../model/effects';
import { beginOpenDoors } from '../model/openDoors';
import { employedOf } from '../model/ownWork';
import type { NewRules } from '../model/simulation';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const CLOSING: NewRules = { ownWork: 'nobody lays them off', closing: 'whole places' };
const BY_SIZE: NewRules = {
  ...CLOSING,
  debtsBySize: {
    bonds: SIZE_ENDS.bonds[0],
    landlords: SIZE_ENDS.landlords[0],
    closing: SIZE_ENDS.closing[0],
    forMoney: SIZE_ENDS.forMoney[0],
  },
};
const quiet = (where: string): Scenario => emptyScenario(where, 2027, 2032);
/** Machines take 5% of the work in each of the first two years. */
const machines = (where: string): Scenario => ({
  ...quiet(where),
  groups: byGroup(id => ({
    ...quiet(where).groups[id],
    lost: quiet(where).groups[id].lost.map((_, year) => (year < 2 ? 0.05 : 0)),
  })),
});
const places = async (scenario: Scenario, rules: NewRules, country?: Country) =>
  (await runOf(scenario, country, rules)).places!;

describe('who loses in a run what companies can not pay', () => {
  // Theory: the usual losses are in the interest, so without a shock nobody is poorer.
  it('LL9 without a shock nobody loses more than usual', async () => {
    for (const rules of [CLOSING, BY_SIZE]) {
      const { lost, unpaid } = await places(quiet('USA'), rules);
      const usual = unpaid.closed!.normal + unpaid.runOn!.normal;
      for (const values of [lost.banks!, lost.others!, lost.onBuildings!]) {
        values.forEach((value, m) => {
          expect(Math.abs(value) / usual, `month ${m}`).toBeLessThan(1e-6);
        });
      }
    }
  });

  // Accounting: what companies leave unpaid beyond the usual comes back or somebody who lent it loses it.
  it.each(['USA', 'DEU', 'BRA'])(
    'LL10 %s: banks, others and lenders to landlords lose together what does not come back',
    async where => {
      const country = await library.country(where);
      const part = readEffects(await library.effects(), country).of('bank_loss_given_default');
      const byBanks =
        factOf(country, 'bank_loans_companies')!.value / factOf(country, 'company_debt')!.value;
      for (const rules of [CLOSING, BY_SIZE]) {
        const { lost, unpaid } = await places(machines(where), rules);
        const { closed, writtenDown, runOn } = unpaid;
        const usual = closed!.normal + runOn!.normal;
        closed!.values.forEach((value, m) => {
          const gone =
            part * (value - closed!.usual[m]!) + writtenDown!.values[m]! - writtenDown!.usual[m]!;
          const [banks, others] = [lost.banks![m]!, lost.others![m]!];
          const seen = `month ${m}`;
          expect(
            Math.abs(banks + others + lost.onBuildings![m]! - gone) / usual,
            seen,
          ).toBeLessThan(1e-12);
          expect(Math.abs(banks - byBanks * (banks + others)) / usual, seen).toBeLessThan(1e-12);
        });
      }
    },
  );

  // Theory: where customers stay away more companies fail, and who lent to them is poorer.
  it('LL11 after a shock everybody who lent loses more than usual', async () => {
    const { lost } = await places(machines('USA'), CLOSING);
    for (const values of [lost.banks!, lost.others!, lost.onBuildings!]) {
      expect(values[24]!).toBeGreaterThan(0);
    }
  });

  // Theory: who is gone pays no interest that would cover the usual losses, so a smaller country at rest is like a larger one.
  it('LL13 with a fifth of all places gone for good and all else at rest nobody loses more or less than usual', async () => {
    const usa = await library.country('USA');
    const start = prepare(usa, readEffects(await library.effects(), usa), TAXONOMY);
    const { sectors } = TAXONOMY;
    const nobodyAlone = employedOf(
      start.sectors.jobs,
      sectors.map(() => 0),
      start.jobs,
    );
    for (const debtsBySize of [undefined, BY_SIZE.debtsBySize]) {
      const doors = beginOpenDoors({
        country: usa,
        start,
        taxonomy: TAXONOMY,
        months: 240,
        employed: nobodyAlone,
        expectMonths: 6,
        buildMonths: 24,
        debtsBySize,
        lostOfDebt: 0.4,
      });
      const left = sectors.map(() => 0.8);
      for (let month = 1; month <= 240; month++) {
        doors.step(month, left, left);
      }
      const { lost, unpaid } = doors.told(240);
      const taken = lost.taken!;
      expect(taken.owed[1]).toBeGreaterThan(0);
      expect(taken.owed.slice(2).every(value => value === 0)).toBe(true);
      const { values, usual, normal } = unpaid.closed!;
      expect(usual.at(-1)! / normal).toBeCloseTo(0.8, 5);
      expect(values.at(-1)! / usual.at(-1)!).toBeCloseTo(1, 5);
      for (const by of [lost.banks!, lost.others!, lost.onBuildings!]) {
        // It takes years until all is at rest: companies get used to fewer customers, and new places open where some closed.
        by.slice(120).forEach((value, m) => {
          expect(Math.abs(value) / normal, `month ${m + 120}`).toBeLessThan(1e-5);
        });
      }
    }
  });

  it('counts extra claims only when output goes, and splits every dollar of them once', async () => {
    for (const rules of [CLOSING, BY_SIZE]) {
      const shock = machines('USA');
      const kept = (await places({ ...shock, outputKept: 1 }, rules)).lost.taken!;
      expect(kept.owed.every(value => value === 0)).toBe(true);
      const { owed, reserves, staffFirst, lendersFirst } = (
        await places({ ...shock, outputKept: 0 }, rules)
      ).lost.taken!;
      expect(owed.some(value => value > 0)).toBe(true);
      for (const order of [staffFirst, lendersFirst]) {
        owed.forEach((value, m) => {
          const { paid, kept, things, banks, others, onBuildings, staff, landlord } = order;
          const lost = banks[m]! + others[m]! + onBuildings[m]! + staff[m]! + landlord[m]!;
          expect((paid[m]! + things[m]! + lost - value) / Math.max(value, 1)).toBeCloseTo(0, 12);
          expect((paid[m]! + kept[m]! - reserves[m]!) / Math.max(reserves[m]!, 1)).toBeCloseTo(
            0,
            12,
          );
        });
      }
    }
  });

  // Nothing is filled in.
  it('LL12 where a fact is missing or two can not both be true, nobody is said to lose, and the facts are named', async () => {
    const usa = await library.country('USA');
    const { [factKey('bank_loans_companies')]: banks, ...others } = usa.facts;
    const facts = { ...usa, facts: others };
    expect((await places(quiet('USA'), CLOSING, facts)).lost).toEqual({
      missing: ['bank_loans_companies'],
    });
    const value = 2 * factOf(usa, 'company_debt')!.value;
    const more = {
      ...usa,
      facts: { ...others, [factKey('bank_loans_companies')]: { ...banks!, value } },
    };
    expect((await places(quiet('USA'), CLOSING, more)).lost).toEqual({
      missing: ['bank_loans_companies', 'company_debt'],
    });
    const estonia = await library.country('EST');
    const key = factKey('employment_by_sector', 'insurance');
    expect(estonia.facts[key]!.value).toBeGreaterThan(0);
    expect((await places(quiet('EST'), CLOSING)).lost.missing).toEqual([]);
    const gap = {
      ...estonia,
      facts: { ...estonia.facts, [key]: { ...estonia.facts[key]!, value: 0 } },
    };
    expect((await places(quiet('EST'), CLOSING, gap)).lost).toEqual({
      missing: ['company_cost_interest'],
    });
  });
});
