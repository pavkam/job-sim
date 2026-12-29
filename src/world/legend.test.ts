import { expect, test } from 'vitest';
import { stepLabels } from './legend';

test('a world run’s legend names every border between two colours, short enough not to collide', () => {
  const lower = (value: number) =>
    value < 0.0005 ? 'as before' : `${(value * 100).toFixed(1)}% lower`;
  expect(
    stepLabels(lower, { lowest: 0, breaks: [0.021, 0.047, 0.071, 0.077], highest: 0.099 }),
  ).toEqual(['0', '2.1', '4.7', '7.1', '7.7', '9.9%']);
  const pay = (value: number) => `$${value < 1000 ? value : `${(value / 1000).toFixed(1)}k`}`;
  expect(stepLabels(pay, { lowest: 254, breaks: [2300], highest: 34000 })).toEqual([
    '$254',
    '$2.3k',
    '$34.0k',
  ]);
});

test('the last label keeps a unit written as a word, short, as "26.8m"', () => {
  const people = (value: number) => `${(value / 1e6).toFixed(1)} million`;
  expect(stepLabels(people, { lowest: 0, breaks: [1e6, 2e6, 5e6, 1e7], highest: 26.8e6 })).toEqual([
    '0.0',
    '1.0',
    '2.0',
    '5.0',
    '10.0',
    '26.8m',
  ]);
});
