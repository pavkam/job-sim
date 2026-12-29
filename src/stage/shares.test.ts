import { expect, test } from 'vitest';
import type { Run } from '../contract';
import { ofWorkers } from './shares';

const run = { metrics: { employed: { values: Float64Array.of(200_000_000) } } } as unknown as Run;

test('people are counted out of those who worked before, and a few are never nobody', () => {
  expect(ofWorkers(run, 6_400_000, 100)).toBe('3.2');
  expect(ofWorkers(run, 60_000, 100)).toBe('<0.1');
  expect(ofWorkers(run, 0, 100)).toBe('0');
  expect(ofWorkers(run, 174_000_000, 100, 0)).toBe('87');
  expect(ofWorkers(run, 116_000, 100_000)).toBe('58');
  expect(ofWorkers(run, 2_600_000, 100_000)).toBe('1,300');
  expect(ofWorkers(run, 100, 100_000)).toBe('<1');
});
