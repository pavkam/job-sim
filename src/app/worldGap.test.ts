import { expect, test } from 'vitest';
import type { Country, Explanation, Fact } from '../contract';
import { gapName, gapWhat, gapWorkedOut } from './worldGap';

const place = (iso3: string, counts?: Fact['counts']) =>
  ({
    iso3,
    facts: { gini: { value: 0.3, year: 2023, quality: 'measured', ...(counts && { counts }) } },
  }) as unknown as Country;

test('the world’s gap is named as that of a typical country, and its (i) says the gap of all people is larger', () => {
  expect(gapName(place('WLD'))).toBe('Income, highest 20 to lowest 20, in a typical country');
  expect(gapWhat(place('WLD'))).toMatch(/all people of the world together is larger/);
  expect(gapName(place('DEU'))).toBe('Income, highest 20 to lowest 20');
  expect(gapWhat(place('DEU'))).toMatch(/after tax/);
});

test('where the survey counts spending, the gap is not called one of pay', () => {
  expect(gapName(place('IND', 'spending'))).toBe('Spending, highest 20 to lowest 20');
  expect(gapWhat(place('IND', 'spending'))).toMatch(/what people spend, not what they earn/);
});

test('the (i) shows the gap itself, worked out from the two shares above it', () => {
  const of = (value: number) => ({ value, year: 2023, quality: 'measured' as const });
  const country = {
    ...place('PRT'),
    facts: {
      'income_share_by_band:d1': of(0.027),
      'income_share_by_band:d2': of(0.047),
      'income_share_by_band:d9': of(0.147),
      'income_share_by_band:d10': of(0.271),
    },
  } as unknown as Country;
  const told = gapWorkedOut(country, { steps: [], facts: [] } as unknown as Explanation);
  expect(told.value).toBeCloseTo(5.65, 2);
  expect(told.steps.at(-1)!.text).toBe('41.8 divided by 7.4 is 5.6 times, rounded.');
});
