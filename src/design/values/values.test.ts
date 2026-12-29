import { expect, test } from 'vitest';
import { mostOf } from './most';
import { sayChance, sayChanceInFull, sayLeft, sayLevel, sayPercent } from './say';

test('a part is never all of it, nor nothing, unless it is', () => {
  expect([0, 0.0004, 0.012, 0.123, 0.88, 0.997, 1].map(share => sayPercent(share))).toEqual([
    '0%',
    'under 0.1%',
    '1.2%',
    '12%',
    '88%',
    'over 99%',
    '100%',
  ]);
});

test('a chance is said in whole percents, below 1% with one decimal', () => {
  expect([0.0001, 0.0049, 0.013, 0.125, 0.5, 0.7, 0.995].map(sayChance)).toEqual([
    'under 0.1%',
    '0.5%',
    '1%',
    '13%',
    '50%',
    '70%',
    'over 99%',
  ]);
});

test('a chance is said with its middle first, then its range', () => {
  expect(sayChanceInFull(0.35, 0.01, 0.9)).toBe('35%, between 1% and 90%');
  expect(sayChanceInFull(0.004, 0.0001, 0.05)).toBe('0.4%, up to 5%');
  expect(sayChanceInFull(0.02, 0.018, 0.022)).toBe('2%');
});

test('the end of a scale of our own is said to be only that', () => {
  expect([0, 0.849, 0.996, 1].map(sayLevel)).toEqual([
    '0%',
    '85%',
    'over 99%',
    '100%, the top of our scale',
  ]);
});

test('a change says what is left of what', () => {
  const dollars = (value: number) => `$${value}`;
  expect(sayLeft(62, 74, dollars)).toBe('$62 left of $74');
  expect(sayLeft(81, 74, dollars)).toBe('$81, was $74');
});

test('bars that stand below each other make room for the largest gain of all', () => {
  expect(
    mostOf([
      [100, 90],
      [100, 120, 80],
      [0, 5],
    ]),
  ).toBe(1.2);
  expect(mostOf([[100, 90]])).toBe(1);
});
