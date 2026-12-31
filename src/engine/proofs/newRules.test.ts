/**
 * The set of new rules with its switch on (NewRules in simulation.ts), at both ends of what theory leaves open. That the switch
 * changes nothing while it is off is proven by golden.test.ts, before against after. Equations: docs/model/equations.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { emptyScenario, factOf, METRICS, yearCount, type MetricId, type Run } from '../../contract';
import { leftForOwners, lendingOf, wherePayGoes, type BoughtAtStart } from '../accounts';
import { holds } from '../model/centralBank';
import { definitionOf } from '../model/define';
import { beginRun } from '../model/run';
import { stateAnswersLack } from '../model/stateAnswersOf';
import { TAXONOMY } from '../taxonomy';
import { aiStory, apart, NEW_RULES, openProofs, spentOfLasting, told } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const EXACT = 1e-9;
const boughtIn = async (where: string): Promise<BoughtAtStart> => {
  const country = await library.country(where);
  return {
    state: factOf(country, 'government_consumption')!.value,
    exports: factOf(country, 'exports')!.value,
  };
};
/** The first month in which something is off, or -1. */
const firstMonth = (run: Run, isFine: (m: number) => boolean): number => {
  for (let m = 1; m <= run.months; m++) {
    if (!isFine(m)) {
      return m;
    }
  }
  return -1;
};

describe.each(NEW_RULES)('the new rules, the rate $rate', newRules => {
  // Theory: as L1. Without a cause nothing moves, whatever anybody expects.
  it('L1 without a shock nothing moves, in every country', async () => {
    const failed: string[] = [];
    for (const where of await places()) {
      const run = await runOf(emptyScenario(where, 2027, 2028), undefined, newRules);
      const moved = METRICS.find(({ id }) => {
        const { values, baseline } = run.metrics[id];
        return values.some(
          value => Math.abs(value - baseline) > 1e-12 * Math.max(1, Math.abs(baseline)),
        );
      });
      if (moved) {
        failed.push(`${where} ${moved.id}`);
      }
    }
    expect(failed).toEqual([]);
  });

  // Identity: a rate that moves changes what the state pays, and somebody gets exactly that much more or less. H16 joins all books.
  it('H16, H17b what the state pays less in interest, its lenders get less, to the dollar', async () => {
    const answers = [undefined, 'soon', 'late'] as const;
    let answered = 0;
    for (const [one, state] of (await drawCases(16, 1201)).flatMap(drawn =>
      answers.map(answer => [drawn, answer] as const),
    )) {
      // A state that lacks a fact for its answer can't be asked for one.
      if (state && stateAnswersLack(await library.country(one.scenario.where)).length > 0) {
        continue;
      }
      answered += Number(state !== undefined);
      const run = await runOf(one.scenario, undefined, { ...newRules, ...(state && { state }) });
      const bought = await boughtIn(one.scenario.where);
      const gdp = run.metrics.gdp.baseline;
      const m = firstMonth(run, k => {
        const { households, state, abroad, nobodyGets } = lendingOf(run, k, bought);
        const gone = Object.values(nobodyGets).reduce((a, b) => a + b, 0);
        return (
          apart(nobodyGets.interest, 0, Math.max(1, run.metrics.interestCost.baseline)) < EXACT &&
          apart(households + state + gone, abroad, gdp) < EXACT
        );
      });
      expect(m, told(one, `state ${state}, month ${m}`)).toBe(-1);
    }
    expect(answered).toBeGreaterThan(9);
  });

  // Theory: what the bank sees and what people expect of it reach the country through its rate alone. A bank that never moves gives the
  // same run. In this country alone, so that its trade moves its money too. Only the two rules about the bank are on.
  it('a bank that never moves gives the run of today, to the last bit', async () => {
    const effects = await library.effects();
    const { rate, bankCounts } = newRules;
    const bankAlone = { ...(rate && { rate }), ...(bankCounts && { bankCounts }) };
    for (const where of ['USA', 'BRA', 'IND', 'POL']) {
      const country = await library.country(where);
      const own = definitionOf(country);
      const currency = { ...own.money.currency, bank: holds(0) };
      const definition = { ...own, money: { ...own.money, currency } };
      const scenario = aiStory(where);
      const [now, then] = [{ alone: true, newRules: bankAlone }, { alone: true }].map(probe => {
        const run = beginRun(country, scenario, effects, TAXONOMY, undefined, probe, definition);
        for (let month = 1; month <= yearCount(scenario) * 12; month++) {
          run.step(month);
        }
        return run.finish();
      });
      for (const { id } of METRICS) {
        expect(now!.metrics[id].values, `${where} ${id}`).toEqual(then!.metrics[id].values);
      }
    }
  });

  describe('a dollar that moves from pay to profits', () => {
    interface Side {
      /** What they have more or less, what of that they take for lasting, and what they spend more or less. Parts of GDP. */
      readonly moved: number;
      readonly lasting: number;
      readonly spent: number;
    }
    interface Seen {
      /** Of a lasting dollar, what they spend in this country. */
      readonly part: { readonly workers: number; readonly owners: number };
      readonly owners: readonly Side[];
      /** What people lost and what they cut, above zero. */
      readonly people: readonly Side[];
    }
    const lookAt = async (where: string): Promise<Seen> => {
      const run = await runOf(aiStory(where), undefined, newRules);
      const country = await library.country(where);
      const abroad = factOf(country, 'profit_owned_abroad')!.value;
      const learn = Math.max(1, factOf(country, 'slump_months')!.value);
      const gdp = run.metrics.gdp.baseline;
      const change = (id: MetricId, m: number): number =>
        run.metrics[id].values[m]! - run.metrics[id].baseline;
      const by = (causes: readonly string[], m: number): number =>
        run.metrics.consumption.causes
          .filter(({ id }) => causes.includes(id))
          .reduce((sum, { values }) => sum + values[m]!, 0);
      // What a company builds with it keeps first (docs/model/workplaces.md, rule 2), so that is no income of owners. In Brazil, where
      // the rate stays low, companies build more by 2.5% of GDP. What they build less makes good for lost profit first. Read from what is invested in the run, never from the owners' rule.
      const keptToBuild = (m: number): number => {
        const more = run.metrics.investment.causes
          .filter(({ id }) => id !== 'homes')
          .reduce((sum, { values }) => sum + values[m]!, 0);
        const [low, high] = [leftForOwners(run, m), more].sort((a, b) => a - b);
        return Math.max(0, low!) + Math.min(0, high!);
      };
      const side = (moved: (m: number) => number, spent: (m: number) => number): Side[] => {
        let lasting = 0;
        return Array.from({ length: run.months }, (_, k) => {
          const now = moved(k + 1) / gdp;
          lasting += (now - lasting) / learn;
          // No more is lost or gained for good than is there now (LI5).
          lasting = Math.max(Math.min(0, now), Math.min(Math.max(0, now), lasting));
          return { moved: now, lasting, spent: spent(k + 1) / gdp };
        });
      };
      return {
        part: spentOfLasting(run, country, newRules.lasting!),
        owners: side(
          m => (1 - abroad) * (leftForOwners(run, m) - keptToBuild(m)),
          m => wherePayGoes(run, m, abroad).ownersSpend,
        ),
        // What the same pay buys more isn't counted, neither as had nor as spent.
        people: side(
          m => change('taxOnPay', m) - change('labourIncome', m) - change('welfareCost', m),
          m => -by(['jobless', 'pay', 'benefits'], m),
        ),
      };
    };
    const at = new Map<string, Seen>();
    beforeAll(async () => {
      for (const where of ['USA', 'DEU', 'JPN', 'BRA', 'IND', 'FRA', 'POL', 'AUS', 'GBR']) {
        at.set(where, await lookAt(where));
      }
    });
    /** A tenth of a percent of GDP: people and taxes are counted in the month, spending reads the month before. */
    const ROOM = 0.001;
    const cutsTooLittle = ({ part, people }: Seen): number =>
      people.findIndex(
        ({ moved, lasting, spent }) => spent < part.workers * Math.min(moved, lasting) - ROOM,
      );

    it('is there to be looked at: owners gain more than 1% of GDP, for ten years and more', () => {
      for (const [where, { owners }] of at) {
        expect(Math.min(...owners.slice(120).map(({ moved }) => moved)), where).toBeGreaterThan(
          0.01,
        );
      }
    });

    // Theory: of a dollar that lasts, owners spend what people here spend of all their income if they are like everybody else, and less
    // if they are as the richest in the United States (docs/model/workplaces.md, rule 2). A little less here, since the last of it has
    // only just come. Finding F10: today it is less than a tenth.
    it('H20 of a profit that has lasted, owners spend their part', () => {
      for (const [where, { part, owners }] of at) {
        const { moved, spent } = owners.at(-1)!;
        expect(spent / moved, where).toBeGreaterThan(0.9 * part.owners);
      }
    });

    // Theory: on their own path, owners never spend more than their part of what has lasted, and people never cut less than theirs, as
    // long as the loss doesn't shrink. With owners' part no larger than workers', no dollar that moves raises spending (LI3).
    it('H21 owners never spend more than their part of what has lasted', () => {
      for (const [where, { part, owners }] of at) {
        const first = owners.findIndex(
          ({ lasting, spent }) => spent > part.owners * Math.max(0, lasting) + ROOM,
        );
        expect(first, where).toBe(-1);
        expect(part.owners, where).toBeLessThanOrEqual(part.workers);
      }
    });
    it('H21 people never cut less than their part of what they lost for good', () => {
      for (const [where, seen] of at) {
        expect(cutsTooLittle(seen), where).toBe(-1);
      }
    });
    // Finding F24: 13 countries at one end, Egypt alone at the other.
    it.fails('H21 the same in Egypt', async () => {
      expect(cutsTooLittle(await lookAt('EGY'))).toBe(-1);
    });
  });

  // Theory: a state borrows again at the rate of the day, so a cut that lasts some years reaches it as its loans come due.
  it('a cut of the bank reaches the state, but never all of it at once', async () => {
    for (const where of ['USA', 'DEU', 'JPN', 'BRA']) {
      const run = await runOf(aiStory(where), undefined, newRules);
      const country = await library.country(where);
      const byBank = run.metrics.interestCost.causes.find(({ id }) => id === 'bank')!.values;
      const { values: rate, baseline } = run.money!.policyRate!;
      const cut = Math.min(...rate) - baseline;
      const owed = factOf(country, 'public_debt')!.value * run.metrics.gdp.baseline;
      expect(cut, where).toBeLessThan(0);
      expect(byBank[120]!, where).toBeLessThan(0);
      expect(byBank[12]! / owed, where).toBeGreaterThan(cut / 2);
    }
  });
});
