import { expect, test } from 'vitest';
import type { Country, Run, Series } from '../contract';
import { priceWords, regimeKey, showsPrices, sinceWords, whyNoPrices } from './priceWords';

const place = (...keys: string[]) =>
  ({ facts: Object.fromEntries(keys.map(key => [key, { value: 1 }])) }) as unknown as Country;

const run = (where: string, prices?: number[]) =>
  ({
    scenario: { where, from: 2027 },
    ...(prices && {
      money: { priceLevel: { values: Float64Array.from(prices), baseline: 1 } as Partial<Series> },
    }),
  }) as unknown as Run;

test('prices are told against the same country without the shock', () => {
  expect(priceWords(run('USA', [1, 0.889]), 1)).toBe('11.1% lower');
  expect(priceWords(run('ARG'), 1)).toBeUndefined();
});

test('below it stands what prices are against the first year, and what they would be', () => {
  /** After ten years in which prices rise by `usual` a year without the shock. */
  const after = (usual: number, level: number) =>
    sinceWords(
      run('USA', [...Array<number>(120).fill(1), level]),
      { facts: { inflation_expected: { value: usual } } } as unknown as Country,
      120,
    );
  expect(after(0.024, 0.9)).toBe('14% higher than in 2027 instead of 27%');
  expect(after(0.024, 0.7)).toBe('11% lower than in 2027 instead of 27% higher');
  expect(after(0.024, 0.789)).toBe('about the same as in 2027 instead of 27% higher');
  expect(after(0.024, 1)).toBe('27% higher than in 2027, as without the shock');
  expect(after(0.024, 0.998)).toBe('27% higher than in 2027');
  expect(after(0.2, 0.8)).toBe('5 times as high as in 2027 instead of 6.2 times');
  expect(after(0.09, 0.85)).toBe('twice as high as in 2027 instead of 2.4 times');
  expect(after(0.09, 0.5)).toBe('18% higher than in 2027 instead of 2.4 times');
  expect(sinceWords(run('USA', [1, 0.9]), place('gdp'), 1)).toBeUndefined();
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
