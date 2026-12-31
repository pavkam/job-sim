/** What people earn who work for themselves, in whole runs: their customers and their price. Equations: docs/model/equations.md, OI1 to OI8. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, GROUP_IDS, type Scenario } from '../../contract';
import { readEffects } from '../model/effects';
import { PASSED_WITHIN } from '../model/money';
import { sumOf } from '../model/numbers';
import { BUYERS, type Buyers } from '../model/ownEarnings';
import { beginOwnIncome } from '../model/ownIncome';
import { splitOwnWork } from '../model/ownWork';
import { simulate } from '../model/run';
import type { NewRules } from '../model/simulation';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const COUNTRIES = ['USA', 'DEU', 'ESP', 'POL', 'TUR', 'BRA', 'MEX', 'IDN', 'IND', 'ETH'];
const rules = (ownEarns: Buyers): NewRules => ({ ownWork: 'nobody lays them off', ownEarns });
const machinesOn = (where: string, part: number): Scenario => {
  const quiet = emptyScenario(where, 2027, 2036);
  return {
    ...quiet,
    outputKept: 1,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 4 ? part : 0)),
    })),
  };
};
/** The rule alone, for a country: what buyers gain beyond what places save, and what who works alone loses. */
async function alone(where: string, buyers: Buyers) {
  const country = await library.country(where);
  const { sectors, gdp } = prepare(
    country,
    readEffects(await library.effects(), country),
    TAXONOMY,
  );
  const forThemselves = TAXONOMY.sectors.map(
    ({ id }) => factOf(country, 'sector_self_employed_share', id)?.value ?? 0,
  );
  const split = splitOwnWork(sectors, gdp, forThemselves);
  const setup = {
    sectors,
    ids,
    gdp,
    split,
    alone: forThemselves,
    buyers,
    passOn: 0.8,
    within: PASSED_WITHIN,
  };
  return { own: beginOwnIncome(setup), sectors, gdp, split, forThemselves, passOn: setup.passOn };
}
const ones = TAXONOMY.sectors.map(() => 1);
const ids = TAXONOMY.sectors.map(({ id }) => id);

describe('what people earn who work for themselves, in a run', () => {
  it.each(BUYERS)('OI1 where nothing happens nothing moves: %s', async buyers => {
    for (const where of COUNTRIES) {
      const { ownWork, metrics } = await runOf(
        emptyScenario(where, 2027, 2036),
        undefined,
        rules(buyers),
      );
      for (const { values, baseline } of [ownWork!.earned, metrics.gdp, metrics.labourIncome]) {
        expect(
          Math.max(...values.map(value => Math.abs(value / baseline - 1))),
          where,
        ).toBeLessThan(1e-6);
      }
    }
  });

  // Accounting: the price is the same for all, places pay for what they save, so who works alone pays the rest of the buyers' gain. In
  // every month, since both follow the savings at the pace of prices. In half of the kinds machines cost more than they save.
  it('OI2 at one price who works alone loses, to the dollar, what buyers gain beyond what places save', async () => {
    for (const where of COUNTRIES) {
      const { own, sectors, gdp, passOn, split } = await alone(where, 'one price');
      const saved = Array.from(sectors.sales, (sales, s) => (s % 2 ? 0.01 : -0.01) * sales * gdp);
      const lowerPay = 0.01;
      const more = own.forBuyers(saved).reduce((sum, one, s) => sum + one - saved[s]!, 0);
      // What buyers gain by lower pay is all pay of the kinds that follow the rule. Places save the part of their staff.
      const byPay = own.start.reduce((sum, one) => sum + one, 0) * lowerPay;
      let passed = 0;
      for (let month = 1; month <= 36; month++) {
        own.step({ sales: ones, left: ones, saved, lowerPay, still: undefined });
        passed += (passOn * (more + byPay) - passed) / PASSED_WITHIN;
        const loses = own.start.reduce((sum, one, g) => sum + one * (1 - own.now(g)), 0);
        expect(loses / passed, `${where}, month ${month}`).toBeCloseTo(1, 6);
      }
      expect(split.some(({ ofPay }) => ofPay > 0)).toBe(true);
    }
  });

  // Theory: matching the price is always open, and with customers of their own machines of others take nothing.
  it('OI3 machines of others take nothing at own customers but what fewer buyers bring, and more at one price', async () => {
    for (const where of COUNTRIES) {
      const { own } = await alone(where, 'own customers');
      own.step({
        sales: ones,
        left: ones,
        saved: ones.map(() => 1e9),
        lowerPay: 0.1,
        still: undefined,
      });
      GROUP_IDS.forEach((_, g) => expect(own.now(g)).toBeCloseTo(1, 12));
      const [one, theirs] = await Promise.all(
        BUYERS.map(buyers => runOf(machinesOn(where, 0.05), undefined, rules(buyers))),
      );
      const gap = one!.ownWork!.earned.values.map((v, m) => v - theirs!.ownWork!.earned.values[m]!);
      expect(gap.at(-1)!, where).toBeLessThan(0);
    }
  });

  // Theory: tools and rooms cost as much as before, so a tenth fewer customers take at least a tenth of what is earned. Where the shock
  // took places with a tenth of what a kind makes and a tenth of its customers stays away, nobody who works alone loses one.
  it('OI4 a tenth fewer customers take at least a tenth, and customers of lost places are nobody’s loss', async () => {
    for (const where of COUNTRIES) {
      const { own } = await alone(where, 'one price');
      const [nothing, tenth] = [ones.map(() => 0), ones.map(() => 0.9)];
      own.step({ sales: tenth, left: ones, saved: nothing, lowerPay: 0, still: undefined });
      const now = GROUP_IDS.map((_, g) => own.now(g));
      now.forEach((left, g) =>
        expect(left, where).toBeLessThanOrEqual(own.start[g]! > 0 ? 0.9 + 1e-9 : 1),
      );
      own.step({ sales: tenth, left: tenth, saved: nothing, lowerPay: 0, still: undefined });
      GROUP_IDS.forEach((_, g) => expect(own.now(g), where).toBe(1));
    }
  });

  // Accounting: what they lose is no saving of a company, so all income from work and from companies still adds up to GDP.
  it.each(BUYERS)('OI5 no dollar gets lost: pay and profits add up to GDP: %s', async buyers => {
    for (const where of COUNTRIES) {
      const { metrics } = await runOf(machinesOn(where, 0.05), undefined, rules(buyers));
      const { gdp, labourIncome, profits } = metrics;
      for (const m of [12, 60, 120]) {
        const stolen = profits.causes.find(({ id }) => id === 'theft')?.values[m] ?? 0;
        const abroad = profits.causes.find(({ id }) => id === 'moneys')?.values[m] ?? 0;
        const sum = labourIncome.values[m]! + profits.values[m]! - stolen - abroad;
        expect(sum / gdp.values[m]!, `${where} ${m}`).toBeCloseTo(1, 9);
      }
    }
  });

  // Accounting, in whole runs. At one price buyers gain on what who works alone sells too, so prices fall more from the first months on.
  // And what customers don't bring is no pay that a company saves: where the state buys less, prices fall no more than by lower pay of
  // employees, as they did when all pay moved alike. A twentieth of a percent is room for the exchange rate, which moves a little too.
  it('OI6 prices take what buyers gain at one price, and never what who works alone loses', async () => {
    const effects = await library.effects();
    for (const where of COUNTRIES) {
      const [one, theirs] = await Promise.all(
        BUYERS.map(buyers => runOf(machinesOn(where, 0.05), undefined, rules(buyers))),
      );
      const { own, sectors, split } = await alone(where, 'one price');
      // Machines save the pay of employees, so places are weighed by it: builders in India pay few, as nine in ten of them work alone.
      const saves = split.map(({ ofPay }, s) =>
        GROUP_IDS.reduce((sum, _, g) => {
          const at = s * GROUP_IDS.length + g;
          return sum + sectors.jobs[at]! * sectors.pay[at]! * (1 - ofPay);
        }, 0),
      );
      const gain = sumOf(own.forBuyers(saves)) / sumOf(saves) - 1;
      for (const month of [3, 12]) {
        const [more, less] = [one!, theirs!].map(({ money }) => 1 - money!.costLevel[month]!);
        // Households don't buy from all kinds alike, so it isn't exact. Three tenths off either way is judgement.
        const shows = (more! / less! - 1) / gain;
        expect(shows, `${where}, month ${month}`).toBeGreaterThan(0.7);
        expect(shows, `${where}, month ${month}`).toBeLessThan(1.3);
      }
      const country = await library.country(where);
      const [now, before] = [
        rules('own customers'),
        { ownWork: 'nobody lays them off' } as const,
      ].map(
        newRules =>
          simulate(
            country,
            emptyScenario(where, 2027, 2030),
            effects,
            TAXONOMY,
            undefined,
            undefined,
            { newRules, stateCut: 0.03 },
          ).money!,
      );
      expect(now!.costLevel[24]!, where).toBeGreaterThanOrEqual(before!.costLevel[24]! - 0.0005);
    }
  });

  // Accounting: a customer of somebody who gave up buys elsewhere. So a kind sells as much as before, and who stays earns more.
  it('OI7 customers of those who left go to who is still there, to the last dollar', async () => {
    for (const where of COUNTRIES) {
      const { own, split } = await alone(where, 'own customers');
      const nothing = ones.map(() => 0);
      for (const sold of [0.8, 0.95, 1]) {
        const month = { sales: ones.map(() => sold), left: ones, saved: nothing, lowerPay: 0 };
        own.step({ ...month, still: undefined });
        const before = GROUP_IDS.map((_, g) => own.now(g));
        const half = GROUP_IDS.map(() => 0.5);
        own.step({ ...month, still: half });
        GROUP_IDS.forEach((_, g) => {
          if (sold < 1 && own.start[g]! > 0) {
            expect(own.now(g), where).toBeGreaterThan(before[g]!);
          }
        });
        split.forEach(({ ofPay, ofSales }, s) => {
          if (!(ofPay > 0) || !(ofSales < 1) || ids[s] === 'agri') {
            return;
          }
          const still = 0.5 * ofSales;
          const byThem = still * Math.min(1, sold / (1 - still));
          const byPlaces = (1 - ofSales) * own.placesSell(s, sold);
          expect(byThem + byPlaces, `${where} ${s}`).toBeCloseTo(sold, 12);
        });
      }
    }
  });

  // Limit: nobody has counted how much of a harvest households make, so farmers who work alone stay (task 1323).
  it('OI8 who may leave works outside of farming', async () => {
    for (const where of COUNTRIES) {
      const { own, sectors, forThemselves } = await alone(where, 'own customers');
      const outside = sumOf(
        ids.map((id, s) =>
          id === 'agri'
            ? 0
            : forThemselves[s]! *
              sumOf(GROUP_IDS.map((_, g) => sectors.jobs[s * GROUP_IDS.length + g]!)),
        ),
      );
      expect(sumOf(own.people) / outside, where).toBeCloseTo(1, 9);
    }
  });
});
