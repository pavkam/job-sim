import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import type { Country } from '../../contract';
import { housingNeeds, type HousingNeeds } from '../model/housingNeeds';
import { aiStory, openProofs } from './cases';

const { library, places, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const countries = new Map<string, Country>();
const needs = new Map<string, HousingNeeds>();
beforeAll(async () => {
  for (const iso3 of await places()) {
    countries.set(iso3, await library.country(iso3));
    needs.set(iso3, housingNeeds(countries.get(iso3)!));
  }
});
const withReturns = (returns: HousingNeeds['returns']) =>
  [...needs].filter(([, one]) => one.returns === returns).map(([iso3]) => iso3);

describe('what the housing experiments have for each country', () => {
  it('31 can value homes by rents, Australia lacks upkeep alone, and 148 lack both', () => {
    expect(needs.size).toBe(180);
    expect(withReturns('usable')).toHaveLength(31);
    expect(withReturns('upkeep missing')).toEqual(['AUS']);
    expect(withReturns('both missing')).toHaveLength(148);
    expect(withReturns('rent missing')).toEqual([]);
    expect(withReturns('no net return')).toEqual([]);
  });
  it('101 know the tax on homes over GDP, and 32 over what homes are worth', () => {
    const known = (which: keyof HousingNeeds['tax']) =>
      [...needs.values()].filter(({ tax }) => tax[which] !== 'missing').length;
    expect([known('ofGdp'), known('ofWorth')]).toEqual([101, 32]);
  });
  it('no country has all that buyers need, and every one needs the rate of a home loan', () => {
    for (const [iso3, { buyerNeeds, buyer }] of needs) {
      expect(buyerNeeds, iso3).toContain('rate on a new home loan');
      expect(buyer.cash !== 'missing' && buyer.loanToPrice !== 'missing', iso3).toBe(false);
    }
  });
  it('says it for Australia, South Korea, Norway, Israel, Japan and the United States', () => {
    const of = (iso3: string) => needs.get(iso3)!;
    expect(of('AUS')).toMatchObject({
      priceBy: 'employment',
      buyer: { years: 'estimated' },
      sale: { withLoan: 'measured', soldAYear: 'estimated' },
      tax: { ofGdp: 'estimated', ofWorth: 'estimated' },
    });
    expect(of('KOR')).toMatchObject({
      returns: 'both missing',
      buyer: { years: 'estimated' },
      sale: { withLoan: 'missing', soldAYear: 'estimated' },
      tax: { ofGdp: 'estimated', ofWorth: 'missing' },
    });
    expect(of('NOR')).toMatchObject({
      returns: 'both missing',
      buyer: { years: 'missing' },
      sale: { withLoan: 'measured', soldAYear: 'measured' },
      tax: { ofGdp: 'measured', ofWorth: 'missing' },
    });
    expect(of('ISR')).toMatchObject({ priceBy: 'rents', sale: { withLoan: 'missing' } });
    expect(of('JPN').buyer).toMatchObject({ cash: 'estimated', loanToPrice: 'missing' });
    expect(of('JPN').saleNeeds).toEqual([
      'rate on a new home loan',
      'deposit',
      'months from the first missed payment to the sale',
      'homes with a loan',
    ]);
    expect(of('USA').buyerNeeds).toEqual(['rate on a new home loan', 'part bought without a loan']);
  });
  it('is what a run does: each need that a scenario brings is enough, and each one left out is named', async () => {
    const plan = (credit: object) =>
      ({
        rate: 'is learned',
        housing: { value: 'rents and rates', credit: { rate: 0.05, ...credit } },
      }) as const;
    const run = (iso3: string, credit: object) =>
      runOf(aiStory(iso3), countries.get(iso3), plan(credit));
    const gaps = (one: Awaited<ReturnType<typeof run>>) =>
      one.factGaps?.map(({ indicator }) => indicator) ?? [];
    const buyers = await run('USA', { cash: 0.3 });
    expect(buyers.housing!.ceiling).toBeDefined();
    expect(gaps(buyers)).toContain('home_sale_months');
    const sales = await run('USA', { cash: 0.3, monthsToSale: 24 });
    const asked = ['home_cash_share', 'home_loan_to_price', 'home_loan_years', 'home_sale_months'];
    asked.push('mortgaged_households', 'homes_sold_share', 'home_rent_yield', 'home_upkeep_share');
    expect(gaps(sales).filter(id => asked.includes(id))).toEqual([]);
    expect(gaps(await run('USA', {}))).toContain('home_cash_share');
    const japan = await run('JPN', { deposit: 0.2 });
    expect(japan.housing!.ceiling).toBeDefined();
    expect(gaps(japan)).toEqual(
      expect.arrayContaining(['mortgaged_households', 'home_sale_months']),
    );
  });
  it('without usable returns the price follows employment, and credit alone changes nothing', async () => {
    for (const [iso3, gap] of [
      ['AUS', 'home_upkeep_share'],
      ['KOR', 'home_rent_yield'],
      ['NOR', 'home_rent_yield'],
    ] as const) {
      const country = countries.get(iso3);
      const usual = await runOf(aiStory(iso3), country, { rate: 'is learned' });
      const asked = await runOf(aiStory(iso3), country, {
        rate: 'is learned',
        housing: {
          value: 'rents and rates',
          credit: {
            rate: 0.05,
            cash: 0.3,
            deposit: 0.2,
            years: 25,
            withLoan: 0.3,
            soldAYear: 0.03,
            monthsToSale: 24,
          },
        },
      });
      expect(asked.housing?.worth, iso3).toBeUndefined();
      expect(asked.housing?.ceiling, iso3).toBeUndefined();
      expect(
        asked.factGaps!.some(({ indicator }) => indicator === gap),
        iso3,
      ).toBe(true);
      expect(asked.metrics.housePrices.values, iso3).toEqual(usual.metrics.housePrices.values);
    }
  });
});
