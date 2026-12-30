/**
 * The set of new rules with its switch on (NewRules in simulation.ts), at both ends of what theory leaves open. That the switch
 * changes nothing while it is off is proven by golden.test.ts, before against after. Equations: docs/model/equations.md.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { emptyScenario, factOf, METRICS, yearCount, type Run, type Scenario } from '../../contract';
import { leftForOwners, lendingOf, wherePayGoes, type BoughtAtStart } from '../accounts';
import { holds } from '../model/centralBank';
import { definitionOf } from '../model/define';
import { beginRun } from '../model/run';
import { TAXONOMY } from '../taxonomy';
import { apart, byGroup, NEW_RULES, openProofs, told } from './cases';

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
/** 4% of all jobs lost in each of five years, and what they made still made. */
const aiStory = (where: string): Scenario => {
  const quiet = emptyScenario(where, 2027, 2046);
  const lost = Array.from({ length: yearCount(quiet) }, (_, k) => (k < 5 ? 0.04 : 0));
  return { ...quiet, outputKept: 1, groups: byGroup(id => ({ ...quiet.groups[id], lost })) };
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
    for (const one of await drawCases(16, 1201)) {
      const run = await runOf(one.scenario, undefined, newRules);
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
      expect(m, told(one, `month ${m}`)).toBe(-1);
    }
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
    /** By country and month: what owners here have more after tax, what people have less, and what each of them does with a dollar of it. */
    const at = new Map<string, { gains: number; owners: number; workers: number }[]>();
    beforeAll(async () => {
      for (const where of ['USA', 'DEU', 'JPN', 'BRA', 'IND', 'FRA', 'ZAF', 'POL']) {
        const run = await runOf(aiStory(where), undefined, newRules);
        const abroad = factOf(await library.country(where), 'profit_owned_abroad')!.value;
        const change = (id: 'labourIncome' | 'taxOnPay' | 'welfareCost', m: number): number =>
          run.metrics[id].values[m]! - run.metrics[id].baseline;
        const cut = (m: number): number =>
          run.metrics.consumption.causes
            .filter(({ id }) => id === 'jobless' || id === 'pay')
            .reduce((sum, { values }) => sum + values[m]!, 0);
        at.set(
          where,
          Array.from({ length: run.months }, (_, k) => {
            const gains = (1 - abroad) * leftForOwners(run, k + 1);
            const loses =
              change('labourIncome', k + 1) -
              change('taxOnPay', k + 1) +
              change('welfareCost', k + 1);
            return {
              gains: gains / run.metrics.gdp.baseline,
              owners: wherePayGoes(run, k + 1, abroad).ownersSpend / gains,
              workers: cut(k + 1) / loses,
            };
          }),
        );
      }
    });

    it('is there to be looked at: owners gain more than 1% of GDP, for ten years and more', () => {
      for (const [where, months] of at) {
        expect(Math.min(...months.slice(120).map(({ gains }) => gains)), where).toBeGreaterThan(
          0.01,
        );
      }
    });

    // Theory: of a dollar that lasts, owners spend all if they are like everybody else, and about 0.35 if they are as the richest 1% in
    // the United States (docs/model/workplaces.md, rule 2). A little less than that here, since the last of it has only just come.
    // Finding F10: today it is less than a tenth.
    it.fails('H20 of a profit that has lasted, owners spend at least a third', () => {
      const least = Math.min(...[...at.values()].map(months => months.at(-1)!.owners));
      expect(least).toBeGreaterThan(0.33);
    });

    // Theory: at no end do owners spend more of a dollar than those who lost it did, and never sooner. Learning at two paces would.
    it('H21 never raises spending, in any month', () => {
      for (const [where, months] of at) {
        const first = months.findIndex(
          ({ gains, owners, workers }) => gains > 0.001 && owners > workers,
        );
        expect(first, where).toBe(-1);
      }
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
