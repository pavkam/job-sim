import { expect, test } from 'vitest';
import { formatMoney, formatPeople } from '../app/format';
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

test('labels in different units each name their own, so 730 million never looks like more than 3.4 billion', () => {
  const lower = (value: number) => `${formatMoney(value)} lower`;
  expect(
    stepLabels(lower, { lowest: 0, breaks: [55.4e6, 220e6, 730e6, 3.4e9], highest: 232e9 }),
  ).toEqual(['$0', '$55.4m', '$220m', '$730m', '$3.4bn', '$232bn']);
});

test('people in thousands and in millions each name their unit, so 1 million never looks like less than 500,000', () => {
  expect(
    stepLabels(formatPeople, { lowest: 0, breaks: [100_000, 500_000, 1e6, 3e6], highest: 133e6 }),
  ).toEqual(['0', '100,000', '500,000', '1m', '3m', '133m']);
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
