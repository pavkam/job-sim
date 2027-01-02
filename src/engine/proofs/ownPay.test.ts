/** What people earn who work for themselves, beside what employees earn. Equations: docs/model/equations.md, OP1 to OP6. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factKey,
  factOf,
  GROUP_IDS,
  type Country,
  type Scenario,
} from '../../contract';
import { readEffects } from '../model/effects';
import { BUYERS } from '../model/ownEarnings';
import { employedOf, OWN_CAPITAL, splitOwnWork } from '../model/ownWork';
import type { NewRules } from '../model/simulation';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { aiStory, byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const RULES: NewRules = { ownWork: 'nobody lays them off' };
const COUNTRIES = ['USA', 'DEU', 'ESP', 'POL', 'TUR', 'BRA', 'MEX', 'IDN', 'IND', 'ETH'];
const startOf = async (country: Country) =>
  prepare(country, readEffects(await library.effects(), country), TAXONOMY);
const aloneIn = (country: Country): number[] =>
  TAXONOMY.sectors.map(({ id }) => factOf(country, 'sector_self_employed_share', id)?.value ?? 0);
const total = (values: ArrayLike<number>): number =>
  Array.from(values).reduce((sum, value) => sum + value, 0);

describe('what people earn who work for themselves', () => {
  // Accounting: whoever sells, a dollar goes to goods, to work or to machines and buildings.
  it.each(OWN_CAPITAL)(
    'OP1 no dollar of a kind of business is counted in both sorts: %s',
    async capital => {
      for (const where of COUNTRIES) {
        const { sectors, gdp } = await startOf(await library.country(where));
        const split = splitOwnWork(sectors, gdp, aloneIn(await library.country(where)), capital);
        split.forEach(({ ofPay, ofSales, added, standing }, s) => {
          const work =
            total(
              GROUP_IDS.map((_, g) => {
                const at = s * GROUP_IDS.length + g;
                return sectors.jobs[at]! * sectors.pay[at]!;
              }),
            ) / gdp;
          // What who works alone sells pays for the goods, for what is paid in any case, and for them.
          expect(sectors.sales[s]! * ofSales * (added - standing)).toBeCloseTo(work * ofPay, 9);
          expect(ofSales).toBeGreaterThanOrEqual(0);
          expect(ofSales).toBeLessThanOrEqual(1);
        });
      }
    },
  );

  // Accounting: at the start employees have what the accounts say.
  it('OP2 at the start employees earn what the accounts give them, and who works alone the rest', async () => {
    for (const where of COUNTRIES) {
      const country = await library.country(where);
      const { sectors, gdp } = await startOf(country);
      const { ownWork, metrics } = await runOf(emptyScenario(where, 2027, 2027), country, RULES);
      const alone = aloneIn(country);
      // Where the accounts of a kind contradict each other they say nothing about its employees (OP7).
      const { alike } = ownWork!;
      const inAccounts = total(
        sectors.paid.map((paid, s) => (alike.includes(TAXONOMY.sectors[s]!.id) ? 0 : paid)),
      );
      // Where nobody works alone the accounts may leave more to work than they say employees get: that is theirs too.
      const atLeast = inAccounts * gdp * (1 - 1e-6);
      expect(ownWork!.employees.baseline, where).toBeGreaterThan(atLeast);
      expect(ownWork!.earned.baseline, where).toBeGreaterThan(0);
      expect(alone.some(part => part > 0)).toBe(true);
      expect(
        ownWork!.earned.baseline + ownWork!.employees.baseline + ownWork!.fellBack.baseline,
      ).toBeCloseTo(metrics.labourIncome.baseline, 3);
    }
  });

  // Theory: a layoff takes the pay of who is laid off, and of nobody else.
  it('OP3 who works alone keeps earning when employees are laid off, but for the pay that more people out of work hold down', async () => {
    for (const where of COUNTRIES) {
      const quiet = emptyScenario(where, 2027, 2028);
      const story: Scenario = {
        ...quiet,
        groups: byGroup(id => ({ ...quiet.groups[id], lost: [0.2, 0] })),
      };
      const { ownWork } = await runOf(story, undefined, RULES);
      const { earned, employees } = ownWork!;
      const [own, others] = [earned, employees].map(
        ({ values, baseline }) => 1 - values[12]! / baseline,
      );
      expect(others, where).toBeGreaterThan(0.15);
      expect(own, where).toBeLessThan(others!);
    }
  });

  // Consequence: nobody pays to work, however many jobs go. Only who works alone can, once earnings follow the customers: tools and
  // rooms cost the same whatever they sell. That isn't cut off at 0. It is why people leave such work (task 1327).
  it('OP4 no sort earns less than nothing, in any country and when nine tenths of the work go', async () => {
    for (const where of await places()) {
      const quiet = emptyScenario(where, 2027, 2028);
      const story: Scenario = {
        ...quiet,
        groups: byGroup(id => ({ ...quiet.groups[id], lost: [0.9, 0] })),
      };
      const { ownWork } = await runOf(story, undefined, RULES);
      for (const { values } of [ownWork!.earned, ownWork!.employees, ownWork!.fellBack]) {
        expect(Math.min(...values), where).toBeGreaterThanOrEqual(-1e-3);
      }
      for (const ownEarns of BUYERS) {
        const { ownWork: theirs } = await runOf(story, undefined, { ...RULES, ownEarns });
        for (const { values } of [theirs!.employees, theirs!.fellBack]) {
          expect(Math.min(...values), where).toBeGreaterThanOrEqual(-1e-3);
        }
        expect(theirs!.earned.values.every(Number.isFinite), where).toBe(true);
      }
    }
  });

  // Identity: a series of its own for each sort, and all of it stays what work earns.
  it('OP5 the three add up to all income from work in every month', async () => {
    for (const where of ['USA', 'BRA', 'IND', 'ETH']) {
      const { ownWork, metrics } = await runOf(aiStory(where), undefined, RULES);
      metrics.labourIncome.values.forEach((all, m) => {
        const { earned, employees, fellBack } = ownWork!;
        const sum = earned.values[m]! + employees.values[m]! + fellBack.values[m]!;
        expect(sum / all).toBeCloseTo(1, 9);
      });
      expect((await runOf(aiStory(where))).ownWork).toBeUndefined();
    }
  });

  // Accounting: what the laid off no longer earn is what companies no longer pay, and the work that isn't done.
  it('OP6 a layoff saves companies the pay that the employee loses, in every group', async () => {
    for (const where of COUNTRIES) {
      const country = await library.country(where);
      const { sectors, gdp, jobs } = await startOf(country);
      const alone = aloneIn(country);
      const split = splitOwnWork(sectors, gdp, alone);
      const employed = employedOf(sectors.jobs, alone, jobs, split);
      GROUP_IDS.forEach((id, g) => {
        const pay = split.map((_, s) => {
          const at = s * GROUP_IDS.length + g;
          return sectors.jobs[at]! * sectors.pay[at]!;
        });
        const employees = jobs[g]! - employed.forThemselves[g]!;
        if (!(employees > 0)) {
          return;
        }
        const lost = total(pay.map((all, s) => all * (1 - split[s]!.ofPay))) / employees;
        const saved = total(pay.map((all, s) => (all * employed.takesMore(s, g)) / jobs[g]!));
        expect(saved / lost, `${where} ${id}`).toBeCloseTo(1, 9);
      });
    }
  });

  // Judgement on the facts: pay comes from one publisher, all income from work from another. Whoever would earn next to nothing alone, or many
  // times what the others do, is a sign that the two don't fit, and no fact about people.
  it('OP7 nobody starts with a twentieth or five times of what the others in the same kind earn, and the run names where it asked for that', async () => {
    let named = 0;
    for (const where of await places()) {
      const country = await library.country(where);
      const { sectors, gdp } = await startOf(country);
      const alone = aloneIn(country);
      splitOwnWork(sectors, gdp, alone).forEach(({ ofPay, alike }, s) => {
        const own = Math.min(1, alone[s]!);
        named += alike ? 1 : 0;
        if (alike) {
          expect(ofPay, `${where} ${TAXONOMY.sectors[s]!.id}`).toBe(own);
        } else if (ofPay > 0 && own < 1 && ofPay < 1) {
          const against = (ofPay * (1 - own)) / ((1 - ofPay) * own);
          expect(against, `${where} ${TAXONOMY.sectors[s]!.id}`).toBeGreaterThanOrEqual(0.05);
          expect(against, `${where} ${TAXONOMY.sectors[s]!.id}`).toBeLessThanOrEqual(5);
        }
      });
    }
    expect(named).toBeGreaterThan(0);
    // The older ILO worker count puts paid day labour in own work. The
    // all-persons share from PLFS 2025 table 20 clears this conflict.
    const india = await library.country('IND');
    const key = factKey('sector_self_employed_share', 'construction');
    const workers = india.facts[key]!;
    expect(workers.value).toBe(0.141);
    const scenario = emptyScenario('IND', 2027, 2027);
    const earlier = { ...india, facts: { ...india.facts, [key]: { ...workers, value: 0.8937 } } };
    expect((await runOf(scenario, earlier, RULES)).ownWork!.alike).toContain('construction');
    const { ownWork } = await runOf(scenario, india, RULES);
    expect(ownWork!.alike).not.toContain('construction');
    expect(ownWork!.alike).toContain('hotels');
    expect(
      (await runOf(emptyScenario('USA', 2027, 2027), undefined, RULES)).ownWork!.alike,
    ).toEqual([]);
  });
});
