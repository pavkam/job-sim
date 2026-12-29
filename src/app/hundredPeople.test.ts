import { expect, test } from 'vitest';
import { WORLD, type Country, type Fact } from '../contract';
import { exampleCountry } from '../engine/example';
import { answer, dollarsOf, gapOf, hundredByGroup, moneyByGroup, QUESTIONS } from './hundredPeople';
import { GROUP_IDS } from '../contract';

/** Shares from the lowest tenth to the highest, and the top 1% inside the last. */
const BANDS = [0, 0.01, 0.02, 0.03, 0.04, 0.06, 0.09, 0.12, 0.18, 0.45, 0.2];

function withWealth(bands: readonly number[]): Country {
  const country = exampleCountry('USA');
  const facts: Record<string, Fact> = { ...country.facts };
  bands.forEach((value, k) => {
    facts[`wealth_share_by_band:${k === 10 ? 'top1' : `d${k + 1}`}`] = {
      value,
      year: 2025,
      quality: 'measured',
    };
  });
  return { ...country, facts };
}

const wealthOf = (country: Country) => answer(country, hundredByGroup(country), 'wealth');

test('every question has its rows, and all coins are dealt', () => {
  for (const iso3 of ['USA', 'ETH', WORLD]) {
    const country = exampleCountry(iso3);
    const groups = hundredByGroup(country)!;
    expect(groups.reduce((sum, { count }) => sum + count, 0)).toBe(100);
    for (const { id } of QUESTIONS) {
      const found = answer(country, groups, id)!;
      expect(found.rows).toHaveLength(id === 'work' ? 8 : 5);
      expect(found.coins?.reduce((a, b) => a + b, 0) ?? 100).toBe(100);
      expect(found.keys.every(key => key in country.facts)).toBe(true);
    }
  }
});

test('tenths add up to fifths and the highest 1 is named', () => {
  const found = wealthOf(withWealth(BANDS))!;
  expect(found.rows.map(({ value }) => value)).toEqual(['$1', '$5', '$10', '$21', '$63']);
  expect(found.caption).toContain('The highest 1 alone owns $20.');
});

test('only a row that rests on an estimate is marked', () => {
  const country = withWealth(BANDS);
  const facts = { ...country.facts };
  facts['wealth_share_by_band:d4'] = { value: 0.03, year: 2025, quality: 'estimated' };
  const values = wealthOf({ ...country, facts })!.rows.map(({ value }) => value);
  expect(values).toEqual(['$1', '≈ $5', '$10', '$21', '$63']);
});

test('debt gives no coins but is said', () => {
  const found = wealthOf(withWealth([-0.02, 0, ...BANDS.slice(2)]))!;
  expect(found.coins![0]).toBe(0);
  expect(found.caption).toContain('owe more than they own');
});

test('a contradicting top 1% is not said, and a missing tenth gives no answer', () => {
  expect(wealthOf(withWealth([...BANDS.slice(0, 10), 0.6]))!.caption).not.toContain('highest 1');
  const country = exampleCountry('USA');
  const facts = Object.fromEntries(
    Object.entries(country.facts).filter(([key]) => key !== 'wealth_share_by_band:d3'),
  );
  expect(wealthOf({ ...country, facts })).toBeUndefined();
});

test('the gap compares the outer fifths and is only as good as its weakest record', () => {
  const country = exampleCountry('USA');
  const facts: Record<string, Fact> = { ...country.facts };
  const set = (band: string, value: number, quality: Fact['quality']) => {
    facts[`income_share_by_band:${band}`] = { value, year: 2024, quality };
  };
  set('d1', 0.02, 'measured');
  set('d2', 0.03, 'estimated');
  set('d9', 0.15, 'measured');
  set('d10', 0.3, 'modelled');
  const gap = gapOf({ ...country, facts })!;
  expect(gap.value).toBeCloseTo(9);
  expect(gap.quality).toBe('estimated');
  delete facts['income_share_by_band:d9'];
  expect(gapOf({ ...country, facts })).toBeUndefined();
});

test('the world is not called "its"', () => {
  const world = exampleCountry(WORLD);
  expect(answer(world, hundredByGroup(world), 'work')!.title).toBe(
    'If the world’s working people were 100',
  );
});

test('a country without the facts gets no made-up hundred', () => {
  const unknown = { ...exampleCountry('USA'), facts: {} };
  expect(hundredByGroup(unknown)).toBeUndefined();
  expect(gapOf(unknown)).toBeUndefined();
});

test('what each kind of work makes and spends of every $100, and the group furthest from its share of people', () => {
  const country = exampleCountry('USA');
  const groups = hundredByGroup(country)!;
  const facts: Record<string, Fact> = { ...country.facts };
  GROUP_IDS.forEach((id, k) => {
    facts[`gdp_share_by_group:${id}`] = {
      value: k === 6 ? 0.4 : 0.6 / 7,
      year: 2025,
      quality: 'estimated',
    };
    facts[`consumption_share_by_group:${id}`] = { value: 1 / 8, year: 2025, quality: 'estimated' };
  });
  const money = moneyByGroup({ ...country, facts }, groups)!;
  expect(money.made[6]).toBe('$40');
  expect(money.spent?.[0]).toBe('$13');
  expect(money.caption).toMatch(
    /workers are professionals and make about \$40 of every \$100 of GDP\.$/,
  );
  expect(dollarsOf(0.004)).toBe('under $1');
  // Farmers who make $2 and spend $53: one estimate is wrong, so spending stays away.
  facts['gdp_share_by_group:farming'] = { value: 0.02, year: 2025, quality: 'estimated' };
  facts['consumption_share_by_group:farming'] = { value: 0.53, year: 2025, quality: 'estimated' };
  const torn = moneyByGroup({ ...country, facts }, groups)!;
  expect(torn.spent).toBeUndefined();
  expect(torn.columns.heads).toHaveLength(2);
  expect(torn.caption).toMatch(/can’t be estimated here yet\.$/);
  // Without the shares there are no money columns.
  expect(moneyByGroup(country, groups)).toBeUndefined();
});

test('the money questions are answered without the kinds of work, the work question is not', () => {
  const country = exampleCountry('USA');
  expect(answer(country, undefined, 'work')).toBeUndefined();
  expect(answer(country, undefined, 'pay')?.rows).toHaveLength(5);
});
