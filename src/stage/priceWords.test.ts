import { expect, test } from 'vitest';
import type { Country, Run, Series } from '../contract';
import { priceWords, regimeKey, showsPrices, whyNoPrices } from './priceWords';

const place = (...keys: string[]) =>
  ({ facts: Object.fromEntries(keys.map(key => [key, { value: 1 }])) }) as unknown as Country;

const run = (where: string, prices?: number[]) =>
  ({
    scenario: { where },
    ...(prices && {
      money: { priceLevel: { values: Float64Array.from(prices), baseline: 1 } as Partial<Series> },
    }),
  }) as unknown as Run;

test('prices are told against the same country without the shock', () => {
  expect(priceWords(run('USA', [1, 0.889]), 1)).toBe('11.1% lower');
  expect(priceWords(run('ARG'), 1)).toBeUndefined();
});

test('the world has no row for prices', () => {
  expect(showsPrices(run('WLD'))).toBe(false);
  expect(showsPrices(run('ARG'))).toBe(true);
});

test('each of the three reasons for no prices is told only where it is true', () => {
  const [noRule, noRate, noRecord] = [
    whyNoPrices(place('gdp', 'monetary_regime:none|none|none')),
    whyNoPrices(place('gdp', 'monetary_regime:target|none|none')),
    whyNoPrices(place('gdp')),
  ];
  expect(noRule).toContain('has no rule for that');
  expect(noRate).toContain('no record of its interest rate');
  expect(noRecord).toContain('no record of how its money works');
  expect(regimeKey(place('gdp'))).toBeUndefined();
});
