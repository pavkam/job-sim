import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import type { SeriesRange } from '../contract';
import { DEPENDS_ON } from '../how/depends';
import { sureOf, type Place } from './sure';

const range = (low: number, high: number, drivers: SeriesRange['drivers'] = []): SeriesRange => ({
  low: Float32Array.of(100, low),
  high: Float32Array.of(100, high),
  drivers,
});
const gdp: Place = { value: 94, baseline: 100, unit: 'usd_per_year', month: 1 };

test('says the nearer end first, also where numbers fall', () => {
  const sure = sureOf(range(91, 98), gdp);
  expect(sure).toMatchObject({
    verdict: 'sure',
    falls: true,
    words: '2% to 9% lower',
    near: '2%',
    far: '9% lower',
    best: '6% lower',
  });
  expect(sure.bar.none).toBe(0);
  expect(sure.bar.near).toBeCloseTo(2 / 9);
  expect(sure.bar.best).toBeCloseTo(6 / 9);
});

test('a range across no change is open, with no change inside the bar', () => {
  const sure = sureOf(range(96, 112), { ...gdp, value: 104 });
  expect(sure).toMatchObject({
    verdict: 'open',
    words: 'anything from 4% lower to 12% higher',
    near: '4% lower',
    far: '12% higher',
  });
  expect(sure.bar.none).toBeCloseTo(0.25);
  expect(sure.bar.best).toBeCloseTo(0.5);
});

test('does not call a direction sure that begins at no change', () => {
  expect(sureOf(range(91, 100), gdp)).toMatchObject({ verdict: 'hardly', words: 'up to 9% lower' });
  expect(sureOf(range(99.99, 100.01), { ...gdp, value: 100 }).verdict).toBe('still');
  expect(sureOf(range(93.99, 94.01), gdp)).toMatchObject({
    verdict: 'narrow',
    words: 'about 6% lower',
  });
});

test('shares count in points, and what is new counts in people', () => {
  const rate: Place = { value: 0.1, baseline: 0.05, unit: 'share', month: 1 };
  expect(sureOf(range(0.08, 0.17), rate).words).toBe('3 to 12 percentage points higher');
  const deaths: Place = { value: 3000, baseline: 0, unit: 'people', month: 1 };
  expect(sureOf(range(1000, 5000), deaths).words).toBe('1,000 to 5,000 more');
});

test('sorts the two ends of a driver by size and leaves out what does nothing in this month', () => {
  const driver = (effect: string, low: number, high: number) => ({
    effect,
    atLow: Float32Array.of(100, low),
    atHigh: Float32Array.of(100, high),
  });
  const { drivers } = sureOf(
    range(90, 98, [driver('a', 91, 92), driver('b', 90, 97), driver('c', 94, 94)]),
    gdp,
  );
  expect(drivers).toEqual([
    { effect: 'b', words: '3% to 10% lower' },
    { effect: 'a', words: '8% to 9% lower' },
  ]);
});

test('every effect has a short name', () => {
  const folder = 'data/effects';
  const ids = readdirSync(folder)
    .filter(name => name.endsWith('.csv'))
    .flatMap(name => readFileSync(`${folder}/${name}`, 'utf8').split('\n').slice(1))
    .map(line => /^[a-z0-9_]+(?=,)/.exec(line)?.[0])
    .filter(id => id !== undefined);
  expect(ids.filter(id => DEPENDS_ON[id] === undefined)).toEqual([]);
});
