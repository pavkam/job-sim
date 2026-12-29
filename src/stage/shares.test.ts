import { expect, test } from 'vitest';
import type { Run } from '../contract';
import { ofWorkers } from './shares';

const run = { metrics: { employed: { values: Float64Array.of(200_000_000) } } } as unknown as Run;

test('people are counted out of 100,000 who worked before, and a few are never nobody', () => {
  expect(ofWorkers(run, 116_000)).toBe('58');
  expect(ofWorkers(run, 2_600_000)).toBe('1,300');
  expect(ofWorkers(run, 0)).toBe('0');
  expect(ofWorkers(run, 100)).toBe('under 1');
});
