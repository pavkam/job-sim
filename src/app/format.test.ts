import { expect, test } from 'vitest';
import { formatChange, formatCount, formatMoney, formatPeople, formatPercent } from './format';

test('people and money read as words with three digits', () => {
  expect(formatPeople(168_420_000)).toBe('168 million');
  expect(formatPeople(1_425_000_000)).toBe('1.43 billion');
  expect(formatPeople(999_900)).toBe('1 million');
  expect(formatPeople(12_345)).toBe('12,300');
  expect(formatPeople(812)).toBe('812');
  expect(formatMoney(29.18e12)).toBe('$29.2 trillion');
  expect(formatMoney(29.18e12, 'short')).toBe('$29.2tn');
  expect(formatMoney(-2.5e9)).toBe('−$2.5 billion');
});

test('percentages keep one decimal while they are small', () => {
  expect(formatPercent(0.0412)).toBe('4.1%');
  expect(formatPercent(0.418)).toBe('42%');
  expect(formatPercent(0.05)).toBe('5%');
  expect(formatPercent(-0.012)).toBe('−1.2%');
  expect(formatMoney(-0)).toBe('$0');
});

test('exact counts keep every digit and changes carry a sign', () => {
  expect(formatCount(1234567)).toBe('1,234,567');
  expect(formatChange(0.012, formatPercent)).toBe('+1.2%');
  expect(formatChange(-3e6, formatPeople)).toBe('−3 million');
});

test('steady numbers keep their zeros', () => {
  expect(formatMoney(20e9, 'word', { steady: true })).toBe('$20.0 billion');
  expect(formatPeople(8e6, 'short', { steady: true })).toBe('8.00m');
  expect(formatPercent(0.08, 1, { steady: true })).toBe('8.0%');
  expect(formatPercent(0.08, 1)).toBe('8%');
});
