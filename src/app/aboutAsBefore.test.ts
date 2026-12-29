import { expect, test } from 'vitest';
import { isAboutAsBefore } from './aboutAsBefore';

const spending = { of: 'metric', id: 'consumption' } as const;
const gdp = { of: 'metric', id: 'gdp' } as const;

test('household spending within one percent of the start is neither higher nor lower', () => {
  expect(isAboutAsBefore(spending, 100.9, 100)).toBe(true);
  expect(isAboutAsBefore(spending, 99.1, 100)).toBe(true);
  expect(isAboutAsBefore(spending, 98.9, 100)).toBe(false);
  // No change is no change, and the other numbers don't hang on that guess.
  expect(isAboutAsBefore(spending, 100.01, 100)).toBe(false);
  expect(isAboutAsBefore(gdp, 99.9, 100)).toBe(false);
});
