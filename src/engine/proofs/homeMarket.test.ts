import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf } from '../../contract';
import { beginHomeStock, type HousingPlan } from '../model/homeMarket';
import { forcedSales } from '../model/homeMoney';
import { expectedHome } from '../model/homeWorth';
import { aiStory, openProofs } from './cases';

const { library, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
// Scenario terms for a loan and sale, independent of which measurements are available in a particular country.
const credit = {
  cash: 0.2,
  rate: 0.04,
  years: 25,
  deposit: 0.2,
  monthsToSale: 18,
  withLoan: 0.3,
  soldAYear: 0.05,
};
const housing: HousingPlan = {
  value: 'rents and rates',
  credit,
  taxes: 'current value',
  building: 'stock and value',
};
const rules = { housing, rate: 'is learned' } as const;

describe('new leases, the price of a home and how many are built', () => {
  it('only a change in real rates matters and lasting rent changes count more than temporary ones', () => {
    const price = (lasting: number, rate: number, inflation: number) =>
      expectedHome({ rentYield: 0.06, upkeep: 0.01 }, 0.9, lasting, 12, 25, {
        rateMoved: () => rate,
        inflationMoved: () => inflation,
      }).worth;
    expect(price(-0.1, 0, 0)).toBeCloseTo(0.88, 11);
    expect(price(-0.1, 0.03, 0.03)).toBe(price(-0.1, 0, 0));
    expect(price(0, 0, 0)).toBeGreaterThan(price(-0.1, 0, 0));
    expect(price(0, 0.01, 0)).toBeLessThan(price(0, 0, 0));
    expect(price(0, 0, 0.01)).toBeGreaterThan(price(0, 0, 0));
  });
  it('orders alone build nothing, wear is replaced and nobody cancels more than all new homes', () => {
    const homes = beginHomeStock(120, 0.02, 0.4, 20);
    expect(homes.order(1, 5)).toBe(0);
    expect(homes.order(0.1, 5)).toBe(-5);
    expect(homes.order(1.1, 5)).toBeCloseTo(12, 10);
    expect(homes.stock()).toBe(120);
    homes.deliver(6);
    expect(homes.stock()).toBe(120.5);
    expect(homes.order(1, 5)).toBeCloseTo(0.01 - 0.3, 10);
    homes.deliver(0.01);
    expect(homes.stock()).toBe(120.5);
  });
  it('in a quiet country the value, credit ceiling, taxes and stock stand still', async () => {
    const result = await runOf(emptyScenario('USA', 2027, 2032), undefined, rules);
    const homes = result.housing!;
    for (const values of [
      homes.newLease!,
      homes.worth!,
      homes.ceiling!,
      homes.stock!,
      result.metrics.housePrices.values,
    ]) {
      expect(values.length).toBe(result.metrics.gdp.values.length);
      expect(values[0]).toBeGreaterThan(0);
      for (const value of values) {
        expect(value / values[0]!).toBeCloseTo(1, 9);
      }
    }
  });
  it('the price is the lower of the rents and what buyers can pay, and tax affects both budgets once', async () => {
    const mpc = (await library.effects()).find(effect => effect.id === 'mpc_dividends')!.default;
    let bound = 0;
    for (const iso of ['USA', 'PRT', 'FRA', 'GBR']) {
      const country = await library.country(iso);
      const result = await runOf(aiStory(iso), country, rules);
      const { housePrices, taxRevenue, consumption, gdp, investment } = result.metrics;
      const { worth, newLease, ceiling, stock } = result.housing!;
      const tax = taxRevenue.causes.find(c => c.id === 'property')!.values;
      const paid = consumption.causes.find(c => c.id === 'homeTax')!.values;
      const max = factOf(country, 'home_tax_gdp')!.value * gdp.baseline;
      expect(
        newLease!.some(x => x < 1),
        iso,
      ).toBe(true);
      expect(
        housePrices.causes.find(c => c.id === 'rate')!.values.some(x => x !== 0),
        iso,
      ).toBe(true);
      expect(
        investment.causes.find(c => c.id === 'newHomes')!.values.some(x => x !== 0),
        iso,
      ).toBe(true);
      expect(
        tax.some(x => x !== 0),
        iso,
      ).toBe(true);
      for (let m = 1; m < housePrices.values.length; m++) {
        const price = housePrices.values[m]!;
        expect(price, iso).toBeCloseTo(Math.min(worth![m]!, ceiling![m]!), 10);
        if (ceiling![m]! < worth![m]!) {
          bound++;
        }
        expect(stock![m]!, iso).toBeGreaterThan(0);
        expect(Number.isFinite(gdp.values[m]), iso).toBe(true);
        expect(Math.abs(tax[m]!) / max).toBeLessThanOrEqual(Math.abs(price - 1) + 1e-10);
        expect((paid[m]! + tax[m]! * mpc) / gdp.baseline, iso).toBeCloseTo(0, 11);
      }
    }
    expect(bound).toBeGreaterThan(0);
  });
  it('a fixed assessment leaves both tax bills alone, missing rents leave the old rule and a visible reason', async () => {
    const fixed = await runOf(aiStory('USA'), undefined, {
      housing: { taxes: 'fixed assessment' },
    });
    expect(fixed.metrics.housePrices.values.some(x => x !== 1)).toBe(true);
    expect(
      fixed.metrics.taxRevenue.causes.find(c => c.id === 'property')!.values.every(x => x === 0),
    ).toBe(true);
    expect(
      fixed.metrics.consumption.causes.find(c => c.id === 'homeTax')!.values.every(x => x === 0),
    ).toBe(true);
    expect(fixed.housing!.tax).toMatchObject({ basis: 'fixed assessment', coverage: 'known' });
    const delhi = aiStory('IND');
    const without = await runOf(delhi, undefined, { rate: 'comes back' });
    const missing = await runOf(delhi, undefined, {
      rate: 'comes back',
      housing: { value: 'rents and rates', credit: { rate: 0.04 } },
    });
    expect(missing.housing?.worth).toBeUndefined();
    expect(missing.factGaps?.some(gap => gap.indicator === 'home_rent_yield')).toBe(true);
    expect(missing.metrics.housePrices.values).toEqual(without.metrics.housePrices.values);
    await expect(runOf(delhi, undefined, { housing })).rejects.toThrow('expected path');
  });
  it('an ordinary run moves all property receipts and no spending, an optional rule what homes pay and both', async () => {
    const usa = await library.country('USA');
    const mpc = (await library.effects()).find(effect => effect.id === 'mpc_dividends')!.default;
    const last = async (taxes?: HousingPlan['taxes'], country = usa) => {
      const run = await runOf(
        aiStory('USA'),
        country,
        taxes === undefined ? undefined : { housing: { taxes } },
      );
      const m = run.metrics.housePrices.values.length - 1;
      const { housePrices, taxRevenue, consumption } = run.metrics;
      return {
        price: housePrices.values[m]! / housePrices.values[0]! - 1,
        tax: taxRevenue.causes.find(c => c.id === 'property')!.values[m]!,
        spent: consumption.causes.find(c => c.id === 'homeTax')!.values[m]!,
        told: run.housing?.tax,
        gaps: run.factGaps?.map(gap => gap.indicator) ?? [],
      };
    };
    const ordinary = await last();
    const current = await last('current value');
    const property = current.told!.property;
    expect(ordinary.price).toBeLessThan(0);
    expect(ordinary.told).toBeUndefined();
    expect(ordinary.tax / (property * ordinary.price)).toBeCloseTo(1, 9);
    expect(ordinary.spent).toBeCloseTo(0, 12);
    expect(current.told!.base).toBeLessThan(property);
    expect(current.tax / (current.told!.base * current.price)).toBeCloseTo(1, 9);
    expect(current.spent / (-current.tax * mpc)).toBeCloseTo(1, 9);

    const { ['home_tax_gdp']: known, ...facts } = usa.facts;
    const none = await last('current value', { ...usa, facts });
    expect(none.told!.coverage).toBe('missing');
    expect(none.gaps).toContain('home_tax_gdp');
    const zero = await last('current value', {
      ...usa,
      facts: { ...facts, home_tax_gdp: { ...known!, value: 0 } },
    });
    expect(zero.told!.coverage).toBe('zero');
    expect(zero.gaps).not.toContain('home_tax_gdp');
    expect([none.tax, none.spent, zero.tax, zero.spent].every(x => Math.abs(x) < 1e-9)).toBe(true);
  });
  it('a dated assessment moves nothing before its first bill, and then what the valuation day says', async () => {
    const taxes = {
      covers: 0.25,
      evidence: 'Made up for this test',
      home: {
        prior: { base: 1, rate: 1, priceDay: '2026-12-01' },
        rounds: [
          {
            id: 'next',
            status: 'decided',
            assessed: '2028-11-01',
            firstBill: '2030-01-01',
            sets: { by: 'prices', of: 'home' },
          },
        ],
      },
    } as const;
    const run = await runOf(aiStory('USA'), undefined, { housing: { taxes } });
    const tax = run.metrics.taxRevenue.causes.find(c => c.id === 'property')!.values;
    const prices = run.metrics.housePrices.values;
    const valued = prices[23]! / prices[0]! - 1;
    expect(valued).toBeLessThan(0);
    // Month 37 is January 2030.
    expect(tax.slice(0, 37).every(x => Math.abs(x) < 1e-3)).toBe(true);
    const moved = run.housing!.tax!.base * 0.25 * valued;
    expect(tax[37]! / moved).toBeCloseTo(1, 6);
    expect(tax.at(-1)! / moved).toBeCloseTo(1, 6);
  });
  it('the time from claim to possession is no time to a sale: without one in the experiment no home is sold by force', async () => {
    const { monthsToSale, ...silent } = credit;
    const country = await library.country('GBR');
    expect(factOf(country, 'home_sale_months')!.value).toBeCloseTo(11.29, 9);
    const on = (terms: NonNullable<HousingPlan['credit']>) =>
      runOf(aiStory('GBR'), country, {
        rate: 'is learned',
        housing: { value: 'rents and rates', credit: terms },
      });
    const [known, unknown, slower] = await Promise.all([
      on(credit),
      on(silent),
      on({ ...credit, monthsToSale: 2 * monthsToSale }),
    ]);
    const gap = (run: typeof known) =>
      run.factGaps?.some(one => one.indicator === 'home_sale_months');
    expect([gap(known), gap(unknown)]).toEqual([false, true]);
    // The arrears of the month before, as a rate: double the delay halves what comes to the market. No single home has a date.
    const unpaid = known.metrics.mortgageDefaults.values;
    const first = unpaid.findIndex(x => x > unpaid[0]!) + 1;
    expect(first).toBeGreaterThan(1);
    const sold = (months: number) =>
      forcedSales({ ...credit, monthsToSale: months }, unpaid[first - 1]! - unpaid[0]!);
    const [fast, slow, none] = [known, slower, unknown].map(run => run.housing!.ceiling!);
    expect(fast![first - 1]).toBe(none![first - 1]);
    expect(none![first]! / fast![first]!).toBeCloseTo(1 + sold(monthsToSale), 9);
    expect(none![first]! / slow![first]!).toBeCloseTo(1 + sold(2 * monthsToSale), 9);
    expect(sold(2 * monthsToSale)).toBeCloseTo(sold(monthsToSale) / 2, 12);
  });
});
