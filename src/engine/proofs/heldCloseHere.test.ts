/**
 * Moneys that a bank holds close to another, in whole runs. The rule alone: heldClose.test.ts.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf, WORLD, type Run } from '../../contract';
import { lendingOf } from '../accounts';
import { BY_PLAN } from '../model/moneyPlan';
import { beginRun } from '../model/run';
import type { NewRules } from '../model/simulation';
import { sumOfWorth } from '../model/worth';
import { TAXONOMY } from '../taxonomy';
import { runWorld } from '../world';
import { aiStory, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const effects = await library.effects();
const all = await library.all();
/** China's bank holds its money close to the dollar, Saudi Arabia ties its own to it, and the other two let theirs float. */
const countries = ['USA', 'CHN', 'SAU', 'MEX'].map(iso3 => all.find(one => one.iso3 === iso3)!);

function world(newRules: NewRules, members = countries) {
  const runs = new Map<string, () => Run>();
  const { abroad, kept } = runWorld(aiStory(WORLD), members, (country, own, given) => {
    const run = beginRun(country, own, effects, TAXONOMY, given, { newRules });
    runs.set(country.iso3, () => run.finish());
    return run;
  });
  return { abroad, months: kept.months, run: (iso3: string): Run => runs.get(iso3)!() };
}
const [NOW] = NEW_RULES as readonly [NewRules, ...NewRules[]];

describe('a money held close to another, in a run (1776)', () => {
  it('HC8 it goes with the dollar in every month, and floats without the rule', () => {
    const [held, floats] = [world({ ...NOW, heldClose: 'goes with the other' }), world(NOW)];
    const apart = ({ abroad }: typeof held): number =>
      Math.max(
        ...Array.from({ length: held.months }, (_, k) =>
          Math.abs(
            sumOfWorth(abroad.get('CHN')!.worth![k + 1]!) -
              sumOfWorth(abroad.get('USA')!.worth![k + 1]!),
          ),
        ),
      );
    expect(apart(held)).toBe(0);
    expect(apart(floats)).toBeGreaterThan(0.01);
  });

  it('uses the foreign rate across open borders and a domestic rule behind controls', () => {
    const free = ['AZE', 'GMB', 'HTI', 'KGZ', 'SLE'];
    const members = ['USA', ...free, 'CHN', 'TJK', 'LAO', 'SLB'].map(iso =>
      all.find(one => one.iso3 === iso)!,
    );
    const held = world(
      { ...NOW, heldClose: 'goes with the other', bankWatches: 'prices and work' },
      members,
    );
    for (const iso of free) {
      const money = held.run(iso).money!;
      expect(money.regime, iso).toBe('peg');
      expect(money.decidedBy, iso).toBe('the US Federal Reserve');
      // A reported rate can differ in level from the anchor. Its changes come from there.
      if (iso === 'HTI') {
        expect(money.policyRate).toBeUndefined();
      } else {
        const anchor = money.policyRate!.causes.find(cause => cause.id === 'anchor')!;
        expect(Math.max(...anchor.values.map(Math.abs)), iso).toBeGreaterThan(0);
      }
    }
    for (const iso of ['CHN', 'TJK', 'LAO']) {
      const money = held.run(iso).money!;
      expect(
        money.policyRate!.causes.map(cause => cause.id),
        iso,
      ).toContain('sales');
      expect(
        money.policyRate!.values.some(value => value !== money.policyRate!.baseline),
        iso,
      ).toBe(true);
    }
    expect(held.run('SLB').money!.missing).toEqual(['money_may_leave']);
    expect(held.run('SLB').money!.policyRate).toBeUndefined();
  });

  // Accounting: what the bank loses by holding, the state gets less. Its books close with it.
  it('HC9 what holding brings the bank stands in the books of the state', () => {
    const held = world({
      ...NOW,
      heldClose: 'goes with the other',
      plans: { plan: 'what is made', holding: BY_PLAN },
    });
    const run = held.run('CHN');
    const { metrics } = run;
    const part = (id: 'otherStateIncome' | 'budgetBalance'): Float64Array =>
      metrics[id].causes.find(({ id: cause }) => cause === 'centralBank')!.values;
    expect(Math.max(...part('otherStateIncome').map(Math.abs))).toBeGreaterThan(0);
    expect(Array.from(part('budgetBalance'))).toEqual(Array.from(part('otherStateIncome')));
    // Every payment has a payer and a receiver: what the other bank pays reaches the state here and those who hold the paper of its bank.
    const china = countries.find(({ iso3 }) => iso3 === 'CHN')!;
    const bought = {
      state: factOf(china, 'government_consumption')!.value,
      exports: factOf(china, 'exports')!.value,
    };
    const { baseline } = metrics.gdp;
    for (let month = 1; month <= held.months; month++) {
      const { nobodyGets } = lendingOf(run, month, bought);
      expect(Math.abs(nobodyGets.interest) / baseline, `month ${month}`).toBeLessThan(1e-9);
    }
  });
});
