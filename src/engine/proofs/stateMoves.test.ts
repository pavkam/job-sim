/**
 * What the state changes during a run: every dollar it no longer pays is a dollar that somebody no longer has. Moved from outside here,
 * the rule that decides it is in stateAnswers.test.ts. Equations: docs/model/equations.md, "When the state changes what it pays".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type MetricId, type Run, type Scenario } from '../../contract';
import { leftForOwners, lendingOf } from '../accounts';
import { factOf } from '../../contract';
import { simulate } from '../model/run';
import type { Probe } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs, spentOfLasting, withBankHeld } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const PLACES = ['USA', 'DEU', 'BRA', 'IND'] as const;
const quiet = (where: string): Scenario => emptyScenario(where, 2027, 2032);
/** Every group loses 3% a year for three years. */
const losing = (where: string): Scenario => ({
  ...quiet(where),
  groups: byGroup(id => ({
    ...quiet(where).groups[id],
    lost: quiet(where).groups[id].lost.map((_, year) => (year < 3 ? 0.03 : 0)),
  })),
});
/** With the bank's rate held, in this country alone. `all`: everybody spends all of each dollar. */
async function runOf(scenario: Scenario, probe: Probe, all = false): Promise<Run> {
  const effects = (await library.effects()).map(effect =>
    all && effect.id === 'mpc_by_band' ? { ...effect, default: 1 } : effect,
  );
  const country = withBankHeld(await library.country(scenario.where));
  return simulate(country, scenario, effects, TAXONOMY, undefined, undefined, {
    alone: true,
    ...probe,
  });
}
const part = ({ metrics }: Run, id: MetricId, cause: string, month: number): number =>
  metrics[id].causes.find(one => one.id === cause)!.values[month]!;
const months = ({ months: last }: Run): number[] => Array.from({ length: last }, (_, k) => k + 1);

describe.each([
  { name: 'the rules of today', newRules: undefined },
  ...NEW_RULES.map(newRules => ({ name: `the new rules, the rate ${newRules.rate}`, newRules })),
])('the state changes what it pays, $name', ({ newRules }) => {
  // Accounting: one payment, two sides. Who spends all of a dollar shows what they have less.
  it('SM1 what the state keeps is what those who got it no longer have, to the dollar', async () => {
    // Also with longer and higher benefits, the answer that the user of the app can choose: the state cuts them with the rest.
    for (const [where, policy] of PLACES.flatMap(
      place =>
        [
          [place, undefined],
          [place, 'benefits'],
        ] as const,
    )) {
      const scenario = { ...losing(where), ...(policy && { policy }) };
      const run = await runOf(scenario, { newRules, benefitsLower: () => 0.1 }, true);
      for (const month of months(run)) {
        const kept = -part(run, 'welfareCost', 'changed', month);
        const all =
          run.metrics.welfareCost.values[month]! +
          (policy ? run.metrics.policyCost.values[month]! : 0);
        expect(kept / (all + kept), `${where}, month ${month}`).toBeCloseTo(0.1, 9);
        expect(
          -part(run, 'consumption', 'benefits', month) / kept,
          `${where}, month ${month}`,
        ).toBeCloseTo(1, 9);
      }
    }
  });

  // Theory: a cut and a rise of one size are the same payment the other way round. Later the two part, since GDP can't rise as it falls.
  it('SM2 a cut and a rise of the same size mirror each other in the first month', async () => {
    for (const where of PLACES) {
      const [less, more] = await Promise.all(
        [0.1, -0.1].map(by => runOf(quiet(where), { newRules, benefitsLower: () => by })),
      );
      for (const [id, cause] of [
        ['welfareCost', 'changed'],
        ['consumption', 'benefits'],
      ] as const) {
        expect(part(less!, id, cause, 1), `${where}, ${id}`).toBeLessThan(0);
        expect(
          part(less!, id, cause, 1) / part(more!, id, cause, 1),
          `${where}, ${id}`,
        ).toBeCloseTo(-1, 9);
      }
    }
  });

  // Theory: who gets less buys less, so less is sold and taxed, and more people need help. Before interest the state never saves more
  // than it cuts. On the interest it does save more with the years, since it borrows less.
  it('SM3 a state that pays people less saves less than it cuts, before interest, and GDP falls', async () => {
    for (const where of PLACES) {
      const [as, less] = await Promise.all(
        [0, 0.1].map(by => runOf(losing(where), { newRules, benefitsLower: () => by })),
      );
      for (const month of months(less!)) {
        const at = `${where}, month ${month}`;
        const beforeInterest = ({ metrics: { budgetBalance, interestCost } }: Run): number =>
          budgetBalance.values[month]! + interestCost.values[month]!;
        const saved = beforeInterest(less!) - beforeInterest(as!);
        expect(saved, at).toBeLessThan(-part(less!, 'welfareCost', 'changed', month));
        expect(less!.metrics.gdp.values[month]!, at).toBeLessThan(as!.metrics.gdp.values[month]!);
      }
    }
  });

  // Theory: who gets less while looking for work takes a job sooner. Nobody spends less for it here, so only the search is seen: with
  // jobs to be had, fewer stay out of work (benefit_level_search).
  it('SM5 where jobs are open, people who get less find one sooner', async () => {
    for (const where of ['USA', 'DEU']) {
      const back = losing(where);
      const scenario: Scenario = {
        ...back,
        groups: byGroup(id => ({
          ...back.groups[id],
          created: back.groups[id].lost.map((_, year) => (year > 2 ? 0.03 : 0)),
        })),
      };
      const searching = async (elasticity: number): Promise<Run> => {
        const effects = (await library.effects()).map(effect =>
          effect.id === 'benefit_level_search' ? { ...effect, default: elasticity } : effect,
        );
        return simulate(
          withBankHeld(await library.country(where)),
          scenario,
          effects,
          TAXONOMY,
          undefined,
          undefined,
          { alone: true, newRules, benefitsLower: () => 0.3 },
        );
      };
      const [none, some] = await Promise.all([searching(0), searching(0.5)]);
      expect(some.metrics.employed.values[60]!, where).toBeGreaterThan(
        none.metrics.employed.values[60]!,
      );
    }
  });

  // Theory: who gets less can't pay what is due as often. The bank feels a cut too.
  it('SM6 when the state pays people less, more loans and mortgages go unpaid', async () => {
    for (const where of PLACES) {
      const [as, less] = await Promise.all(
        [0, 0.1].map(by => runOf(losing(where), { newRules, benefitsLower: () => by })),
      );
      for (const id of ['badLoans', 'mortgageDefaults'] as const) {
        expect(less!.metrics[id].values[36]!, `${where}, ${id}`).toBeGreaterThan(
          as!.metrics[id].values[36]!,
        );
      }
    }
  });

  // Theory: who loses money for people out of work by taking informal work loses less of it now, so more take it.
  it('SM7 when the state pays people less, more take informal work', async () => {
    for (const where of ['BRA', 'IND']) {
      const [as, less] = await Promise.all(
        [0, 0.3].map(by => runOf(losing(where), { newRules, benefitsLower: () => by })),
      );
      expect(part(less!, 'employed', 'informal', 36), where).toBeGreaterThan(
        part(as!, 'employed', 'informal', 36),
      );
    }
  });

  it('SM4 a state that changes nothing gives the same run, to the last bit, and nobody pays it back', async () => {
    for (const where of ['USA', 'IND']) {
      const [without, none, all, beyond] = await Promise.all(
        [undefined, () => 0, () => 1, () => 2].map(benefitsLower =>
          runOf(losing(where), { newRules, ...(benefitsLower && { benefitsLower }) }),
        ),
      );
      expect(none, where).toEqual(without);
      expect(beyond, where).toEqual(all);
      expect(all!.metrics.welfareCost.values[60]! / all!.metrics.welfareCost.baseline).toBeCloseTo(
        0,
        9,
      );
    }
  });
});

describe.each([
  { name: 'the rules of today', newRules: undefined },
  ...NEW_RULES.map(newRules => ({ name: `the new rules, the rate ${newRules.rate}`, newRules })),
])('the state changes a tax, $name', ({ newRules }) => {
  // Accounting: what the state takes more of pay, people at work have less. Who spends all of a dollar shows it.
  it('TX1 a higher tax on pay is what people at work no longer have, to the dollar', async () => {
    for (const where of PLACES) {
      for (const by of [0.1, -0.1]) {
        const run = await runOf(quiet(where), { newRules, taxesHigher: { pay: () => by } }, true);
        const taken = part(run, 'taxOnPay', 'changed', 1);
        expect(taken / run.metrics.taxOnPay.baseline, where).toBeCloseTo(by, 9);
        expect(-part(run, 'consumption', 'pay', 1) / taken, where).toBeCloseTo(1, 9);
      }
    }
  });

  // Accounting: what the state takes more of profits, their owners have less, those abroad too. They go by the books of the month before.
  // Who takes a change for lasting at once spends their part of all of it: under the new rules the owners' part of a lasting dollar,
  // under those of today all of it, when every dollar is paid out at once and spent.
  it('TX2 a higher tax on profits is what owners no longer have, a month later', async () => {
    const atOnce: Readonly<Record<string, number>> = {
      profit_payout_households: 1,
      profit_payout_months: 1,
      mpc_dividends: 1,
      profit_abroad_reference: 0,
    };
    const effects = (await library.effects()).map(effect =>
      effect.id in atOnce ? { ...effect, default: atOnce[effect.id]! } : effect,
    );
    for (const where of PLACES) {
      const own = withBankHeld(await library.country(where));
      const learns = own.facts.slump_months!;
      const country = { ...own, facts: { ...own.facts, slump_months: { ...learns, value: 1 } } };
      const taxed = (by: number): Run =>
        simulate(country, quiet(where), effects, TAXONOMY, undefined, undefined, {
          alone: true,
          newRules,
          taxesHigher: { profits: () => by },
        });
      // People are whole, so a country at rest moves by a few of them. That isn't the tax.
      const rest = part(taxed(0), 'consumption', 'owners', 2);
      for (const by of [0.1, -0.1]) {
        const run = taxed(by);
        const taken = part(run, 'taxOnProfits', 'changed', 1);
        expect(taken / run.metrics.taxOnProfits.baseline, where).toBeCloseTo(by, 9);
        const spends = newRules ? spentOfLasting(run, country, newRules.lasting!).owners : 1;
        // The proof adds up the taxes as published, the engine makes their parts add up to the total first: the same but for 1 in 10 million.
        expect((rest - part(run, 'consumption', 'owners', 2)) / taken, where).toBeCloseTo(
          spends,
          6,
        );
      }
    }
  });

  // Theory: who pays more tax buys or builds less, so less is made and taxed. Before interest the state never gets more than it asks.
  it('TX3 a state that raises a tax gets less than it asks, before interest, and GDP falls', async () => {
    for (const where of PLACES) {
      for (const id of ['pay', 'profits'] as const) {
        const [as, more] = await Promise.all(
          [0, 0.1].map(by => runOf(losing(where), { newRules, taxesHigher: { [id]: () => by } })),
        );
        const cause = id === 'pay' ? 'taxOnPay' : 'taxOnProfits';
        // In the first month nobody who owns a company knows of it yet.
        for (const month of months(more!).slice(1)) {
          const at = `${where}, tax on ${id}, month ${month}`;
          const beforeInterest = ({ metrics: { budgetBalance, interestCost } }: Run): number =>
            budgetBalance.values[month]! + interestCost.values[month]!;
          expect(beforeInterest(more!) - beforeInterest(as!), at).toBeLessThan(
            part(more!, cause, 'changed', month),
          );
          expect(more!.metrics.gdp.values[month]!, at).toBeLessThan(as!.metrics.gdp.values[month]!);
        }
      }
    }
  });

  it('TX4 a state that changes no tax gives the same run, to the last bit, and no tax gives back more than it took', async () => {
    for (const where of ['USA', 'IND']) {
      const [without, none, all, beyond] = await Promise.all(
        [undefined, 0, -1, -2].map(by =>
          runOf(losing(where), {
            newRules,
            ...(by !== undefined && { taxesHigher: { pay: () => by, profits: () => by } }),
          }),
        ),
      );
      expect(none, where).toEqual(without);
      expect(beyond, where).toEqual(all);
      expect(all!.metrics.taxOnPay.values[60]! / all!.metrics.taxOnPay.baseline).toBeCloseTo(0, 9);
    }
  });

  // Theory: benefits go by the pay before the shock, as the law of the start left it. A higher tax on pay is no hidden cut of them.
  it('TX5 a higher tax on pay leaves what one person on benefits gets as it was', async () => {
    for (const where of PLACES) {
      const [as, more] = await Promise.all(
        [0, 0.1].map(by => runOf(quiet(where), { newRules, taxesHigher: { pay: () => by } })),
      );
      expect(more!.metrics.welfareCost.values[1], where).toBe(as!.metrics.welfareCost.values[1]);
    }
  });
});

describe('sales taxes in the price people pay', () => {
  it('TX6 only delivered goods are taxed, never twice, and the price changes once', async () => {
    for (const where of PLACES) {
      const country = await library.country(where);
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      const rise = (m: number) => (m < 3 ? 0.2 : m < 8 ? -0.2 : 0);
      const run = await runOf(
        quiet(where),
        { taxesHigher: { consumption: rise, customs: rise } },
        true,
      );
      const prices = run.money!.priceLevel;
      const { consumption, gdp, taxOnProfits, taxOnSpending, profits } = run.metrics;
      const price = prices.causes.find(c => c.id === 'shop')!.values;
      expect(price[1], where).toBeGreaterThan(0);
      expect(price[3], where).toBeLessThan(0);
      expect(price[8], where).toBe(0);
      const base = gdp.baseline;
      for (const m of months(run)) {
        const tax =
          part(run, 'taxOnSpending', 'changed', m) + part(run, 'taxOnSpending', 'duties', m);
        const perDollar = price[m]! / (prices.values[m]! - price[m]!);
        const delivered = consumption.values[m]!;
        expect((tax - delivered * perDollar) / base, where).toBeCloseTo(0, 11);
        const asked =
          delivered -
          part(run, 'consumption', 'shortage', m) -
          part(run, 'consumption', 'unrest', m);
        expect((part(run, 'consumption', 'shop', m) + asked * perDollar) / base, where).toBeCloseTo(
          0,
          11,
        );
        const seller =
          profits.values[m]! -
          profits.baseline -
          (taxOnProfits.values[m]! - taxOnProfits.baseline) -
          (taxOnSpending.values[m]! - taxOnSpending.baseline - tax);
        expect((leftForOwners(run, m) - seller) / base, where).toBeCloseTo(0, 11);
        const { households, state, abroad } = lendingOf(run, m, bought);
        expect((households + state - abroad) / base, where).toBeCloseTo(0, 10);
      }
    }
  });
  it('TX7 an unchanged rate is identical and the bank looks through a tax on impact', async () => {
    const country = await library.country('USA');
    const simulateTax = (probe: Probe) =>
      simulate(country, quiet('USA'), effects, TAXONOMY, undefined, undefined, probe);
    const effects = await library.effects();
    const off = simulateTax({});
    const unchanged = simulateTax({ taxesHigher: { consumption: () => 0, customs: () => 0 } });
    const rise = simulateTax({ taxesHigher: { consumption: () => 0.3 } });
    expect(unchanged.metrics).toEqual(off.metrics);
    expect(unchanged.money!.priceLevel.values).toEqual(off.money!.priceLevel.values);
    expect(rise.money!.priceLevel.values[1]).toBeGreaterThan(off.money!.priceLevel.values[1]!);
    expect(rise.money!.policyRate!.values[1]).toBe(off.money!.policyRate!.values[1]);
    expect(rise.money!.costLevel[1]).toBe(off.money!.costLevel[1]);
    expect(rise.metrics.investment.values[1]).toBe(off.metrics.investment.values[1]);
  });
});
