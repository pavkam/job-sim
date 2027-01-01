import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, METRIC_IDS, type Run } from '../../contract';
import { lendingOf } from '../accounts';
import { traded, type MarketPlan } from '../model/markets';
import type { NewRules } from '../model/simulation';
import { aiStory, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

const RULES: NewRules = {
  ...NEW_RULES[0],
  hiring: 'where customers wait',
  buildings: 'stand without staff',
};
const PLAN: MarketPlan = { investment: 'budget' };
const at = (r: Run, month: number) => r.metrics.gdp.values[month]!;

describe('a sale at the price that clears a local shortage', () => {
  it('PB10 leaves the month at rest without a shock, and switching off gives the former run back', async () => {
    const quiet = emptyScenario('USA', 2027, 2030);
    const before = await runOf(quiet, undefined, RULES);
    const priced = await runOf(quiet, undefined, { ...RULES, markets: PLAN });
    const after = await runOf(quiet, undefined, RULES);
    for (const id of METRIC_IDS) {
      expect(after.metrics[id].values, id).toEqual(before.metrics[id].values);
      expect(priced.metrics[id].values, id).toEqual(before.metrics[id].values);
    }
    expect(after.markets).toBeUndefined();
    expect(priced.markets!.basket.every(x => x === 0)).toBe(true);
    for (const line of Object.values(priced.markets!.kinds)) {
      expect(line.price.every(p => p === 1)).toBe(true);
    }
  });
  it.each(['MEX', 'USA', 'DEU', 'IND'])(
    'PB7 %s keeps original orders for employers and pays for delivered goods only',
    async where => {
      const country = await library.country(where);
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      const run = await runOf({ ...aiStory(where), outputKept: 0.5 }, country, {
        ...RULES,
        markets: PLAN,
      });
      const ledger = run.markets!;
      const gdp = run.metrics.gdp.baseline;
      let withOrders = 0;
      for (let m = 1; m <= run.months; m++) {
        const label = where + ' ' + m;
        const paid =
          ledger.households[m]! + ledger.investors[m]! + ledger.abroad[m]! + ledger.state[m]!;
        const received = ledger.companies[m]! + ledger.selfEmployed[m]!;
        for (const [id, payment] of [
          ['profits', ledger.companies],
          ['labourIncome', ledger.selfEmployed],
        ] as const) {
          const cause = run.metrics[id].causes.find(c => c.id === 'market')!;
          expect(cause.values[m], id + ' ' + label).toBe(payment[m]);
        }
        expect(Math.abs(paid - received) / gdp, label).toBeLessThan(1e-10);
        let sellers = 0;
        for (const [id, line] of Object.entries(ledger.kinds)) {
          const price = line.price[m]!;
          sellers += line.received[m]!;
          if (traded(id) || id === 'real_estate' || id === 'public_admin') {
            expect(price, label + ' ' + id).toBe(1);
          }
          if (price > 1 + 1e-8 && !['education', 'health', 'social_care'].includes(id)) {
            expect(
              Math.abs(line.capacity[m]! - line.wanted[m]!) / gdp,
              label + ' ' + id,
            ).toBeLessThan(1e-9);
            if (line.asked[m]! > line.delivered[m]!) {
              withOrders++;
            }
          }
          expect(line.delivered[m]!).toBeLessThanOrEqual(line.capacity[m]!);
        }
        expect(Math.abs(paid - sellers) / gdp, label).toBeLessThan(1e-10);
        const { households, state, abroad, nobodyGets } = lendingOf(run, m, bought);
        const lost = Object.values(nobodyGets).reduce((a, b) => a + b, 0);
        expect(Math.abs(households + state + lost - abroad) / gdp, label).toBeLessThan(1e-9);
        expect(Number.isFinite(at(run, m)), label).toBe(true);
        for (const series of [
          run.money!.priceLevel,
          run.money!.policyRate!,
          run.metrics.profits,
          run.metrics.labourIncome,
          run.metrics.gdp,
        ]) {
          const total = series.causes.reduce((sum, c) => sum + c.values[m]!, series.baseline);
          expect(
            Math.abs(total - series.values[m]!) / Math.max(1, series.baseline),
            label,
          ).toBeLessThan(1e-9);
        }
      }
      expect(withOrders).toBeGreaterThan(0);
      expect(Math.max(...ledger.selfEmployed)).toBeGreaterThan(0);
      expect(Math.max(...ledger.households)).toBeGreaterThan(0);
      expect(Math.max(...ledger.state)).toBeGreaterThan(0);
      expect(Math.max(...ledger.abroad)).toBeGreaterThan(0);
      expect(Math.max(...ledger.investors)).toBeGreaterThan(0);
    },
    30000,
  );
  it('PB8 the same orders can be discounted where running costs are known', async () => {
    const story = { ...aiStory('USA'), outputKept: 0.5 };
    const run = await runOf(story, undefined, {
      ...RULES,
      markets: { investment: 'places', spare: 'running costs' },
    });
    const kinds = Object.values(run.markets!.kinds);
    expect(kinds.some(k => k.price.some(p => p > 1))).toBe(true);
    expect(kinds.some(k => k.price.some(p => p < 1))).toBe(true);
    expect(kinds.every(k => k.price.every(p => p > 0))).toBe(true);
    expect(run.markets?.basket.some(p => p !== 0)).toBe(true);
  }, 30000);
});
