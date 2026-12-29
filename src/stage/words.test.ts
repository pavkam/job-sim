import { expect, test } from 'vitest';
import type { Run } from '../contract';
import { outbreakWords } from './words';

test('unrest in this run is named from the month it breaks out, and stays named', () => {
  const run = {
    scenario: { from: 2027, to: 2045 },
    unrest: [
      { from: 191, to: 192 },
      { from: 209, to: 210 },
    ],
  } as unknown as Run;
  expect(outbreakWords(run, 190)).toBeNull();
  expect(outbreakWords(run, 191)).toBe('broke out November 2042');
  expect(outbreakWords(run, 200)).toBe('broke out November 2042');
  expect(outbreakWords(run, 209)).toBe('broke out May 2044');
});
