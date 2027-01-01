import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { emptyScenario, factOf, METRIC_IDS } from '../../contract';
import { lendingOf } from '../accounts';
import { hiringLacks } from '../model/hiringHere';
import { beginBorder } from '../model/marketBorder';
import { clearLocal } from '../model/marketClearing';
import { simulate } from '../model/run';
import type { NewRules } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { aiStory, openProofs, NEW_RULES } from './cases';

const { library } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);

describe('traded goods in a country hit by itself', () => {
  it('the same kind goes abroad less, then comes in. Parts no longer needed are saved once', () => {
    const border = beginBorder(
      [
        { id: 'agri', traded: true, exportValue: 30 },
        { id: 'mining', traded: true, exportValue: 50 },
        { id: 'care', traded: false, exportValue: 0 },
      ],
      4,
      0.8,
      4,
    );
    expect(border.order(1, 1, 0.8)).toBe(0);
    expect(border.fill(1, 100, [40, 0, 50]).replaced).toBe(40);
    expect(border.records[0]!.diverted[1]).toBe(30);
    expect(border.records[0]!.imported[1]).toBe(10);
    expect(border.records[1]!.diverted[1]).toBe(0);
    expect(border.records[2]!.imported[1]).toBe(0);
    expect(border.lostExports[1]).toBeCloseTo(37.5, 12);
    expect(border.extraImports[1]).toBeCloseTo(2.5, 12);
    expect(border.premium[1]).toBeCloseTo(2.5, 12);
    expect(border.order(2, 1, 1)).toBeCloseTo(37.5, 12);
    border.fill(2, 62.5, [0, 0, 0]);
    expect(border.order(3, 1, 1)).toBeCloseTo(37.5 * 0.75, 12);
    border.fill(3, 100 - 37.5 * 0.75, [0, 0, 0]);
    expect(border.order(4, 0, 1)).toBe(0);
    expect(border.told(2).price).toHaveLength(3);
  });
  it('a change in the currency moves buyers here. Buyers abroad already answered through trade', () => {
    const budget = { households: 50, state: 20, investors: 20, abroad: 10 };
    const item = {
      final: budget,
      through: [1],
      market: 1,
      priced: false,
      traded: true,
      least: 1,
      follows: 1,
    };
    const sale = clearLocal([item], [100], [50], budget, { ready: 0.35, exports: 2 }, 2)!;
    expect(sale.finalPrice).toEqual([2]);
    expect(sale.atHome[0]).toBeCloseTo(45, 10);
    expect(sale.paid.abroad).toBe(0);
    expect(sale.volume.abroad).toBe(0);
    expect(sale.volume.households).toBeCloseTo(-25, 10);
    expect(sale.wanted[0]).toBeCloseTo(55, 10);
    expect(sale.premium[0]).toBeCloseTo(45, 10);
  });
  it.each(['MEX', 'USA', 'BGD'])(
    'every dollar that leaves %s has a buyer, and all losses stay within orders',
    async iso => {
      const country = await library.country(iso);
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      const rules: NewRules = {
        ...NEW_RULES[0],
        ...(hiringLacks(country).length
          ? {}
          : { hiring: 'where customers wait' as const, buildings: 'stand without staff' as const }),
        markets: { investment: 'budget', trade: 'replace shortages' },
      };
      const run = simulate(
        country,
        { ...aiStory(iso), outputKept: 0.5 },
        await library.effects(),
        TAXONOMY,
        undefined,
        undefined,
        { alone: true, newRules: rules },
      );
      const gdp = run.metrics.gdp.baseline;
      const ledger = run.markets!;
      const border = ledger.border!;
      if (typeof border === 'string') {
        throw new Error(border);
      }
      let missing = 0;
      let orders = 0;
      let boughtMore = 0;
      for (let m = 1; m <= run.months; m++) {
        const label = iso + ' ' + m;
        const { households, state, abroad, nobodyGets } = lendingOf(run, m, bought);
        const paid =
          ledger.households[m]! + ledger.state[m]! + ledger.investors[m]! + ledger.abroad[m]!;
        const lost = Object.values(nobodyGets).reduce((a, b) => a + b, 0);
        expect(Math.abs(households + state + lost - abroad) / gdp, label).toBeLessThan(1e-10);
        expect(
          Math.abs(paid - ledger.companies[m]! - ledger.selfEmployed[m]! - border.premium[m]!) /
            gdp,
          label,
        ).toBeLessThan(1e-10);
        const receipts = Object.values(ledger.kinds).reduce(
          (sum, line) => sum + line.received[m]!,
          0,
        );
        expect(Math.abs(paid - receipts - border.premium[m]!) / gdp, label).toBeLessThan(1e-10);
        let invoices = 0;
        let imports = 0;
        for (const [id, kind] of Object.entries(border.kinds)) {
          const line = ledger.kinds[id]!;
          const short = line.wanted[m]! - line.delivered[m]!;
          const replaced = kind.diverted[m]! + kind.imported[m]!;
          missing = Math.max(missing, Math.abs(short - replaced) / gdp);
          orders += replaced;
          invoices += kind.away[m]! + replaced;
          imports += kind.imported[m]!;
        }
        boughtMore += imports;
        expect(
          Math.abs(invoices - border.lostExports[m]! - border.extraImports[m]!) / gdp,
          label,
        ).toBeLessThan(1e-10);
        expect(
          Math.abs(imports * (border.price[m]! - 1) - border.premium[m]!) / gdp,
          label,
        ).toBeLessThan(1e-9);
      }
      expect(orders).toBeGreaterThan(0);
      expect(missing).toBeLessThan(1e-9);
      if (iso === 'BGD') {
        expect(boughtMore).toBeGreaterThan(0);
      }
      if (iso === 'MEX') {
        expect(Math.max(...run.money!.policyRate!.values)).toBeLessThan(1);
      }
      // The earlier one-sided rule made the currency fall past 0.6 within ten years.
      if (iso === 'USA') {
        expect(1 / Math.max(...border.price.slice(0, 121))).toBeGreaterThan(0.6);
      }
    },
    30000,
  );
  it('a quiet run is unchanged and a common shock can never assume that substitutes are there', async () => {
    const country = await library.country('USA');
    const effects = await library.effects();
    const compare = (alone: boolean, trade: boolean) => {
      const story = alone ? emptyScenario('USA', 2027, 2030) : aiStory('USA');
      const rules: NewRules = {
        ...NEW_RULES[0],
        markets: { investment: 'budget', ...(trade && { trade: 'replace shortages' as const }) },
      };
      return simulate(country, story, effects, TAXONOMY, undefined, undefined, {
        alone,
        newRules: rules,
      });
    };
    for (const alone of [true, false]) {
      const withTrade = compare(alone, true);
      const original = compare(alone, false);
      for (const id of METRIC_IDS) {
        expect(withTrade.metrics[id].values, id).toEqual(original.metrics[id].values);
      }
      if (!alone) {
        expect(withTrade.markets!.border).toBe('others also affected');
      }
    }
  });
});
