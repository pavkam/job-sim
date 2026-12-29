import { expect, test } from 'vitest';
import { roughChange, roughMoney } from './rough';

test('a rough amount has two digits', () => {
  expect(roughMoney(2_437_000_000_000)).toBe('about $2.4 trillion');
  expect(roughMoney(618_400_000_000)).toBe('about $620 billion');
});

test('a rough change goes in steps of 5, and in steps of 1 where it is small', () => {
  expect(roughChange(1.21, 1)).toBe('about 20% higher');
  expect(roughChange(0.68, 1)).toBe('about 30% lower');
  expect(roughChange(1.034, 1)).toBe('about 3% higher');
  expect(roughChange(1.002, 1)).toBe('about as before');
});

test('twice as much and more is said in times, and almost nothing left is never nothing', () => {
  expect(roughChange(1.96, 1)).toBe('about 95% higher');
  expect(roughChange(2.24, 1)).toBe('about 2.2 times as much');
  expect(roughChange(0.02, 1)).toBe('about 98% lower');
});

test('without a start there is nothing to compare with', () => {
  expect(roughChange(5, 0)).toBe('about as before');
});
