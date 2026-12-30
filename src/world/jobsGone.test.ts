import { expect, test } from 'vitest';
import { informalPart, informalWords, jobsGone, shareGone } from './jobsGone';

test('a job is gone although the person found informal work', () => {
  const jobs = { start: 1000, working: 965, informal: 55 };
  expect(jobsGone(jobs)).toBe(90);
  expect(shareGone(jobs)).toBeCloseTo(0.09, 9);
  expect(informalWords(jobs)).toBe('Of these people, 61% now do informal work');
});

test('nothing is said of informal work where it would say nothing or something wrong', () => {
  expect(informalWords(undefined)).toBeUndefined();
  // Nobody lost a job, or hardly anyone took informal work.
  expect(informalPart({ start: 1000, working: 1000, informal: 0 })).toBeUndefined();
  expect(informalPart({ start: 100_000, working: 90_000, informal: 10 })).toBeUndefined();
  // More new jobs than losses: "120% of these people" would be nonsense.
  expect(informalPart({ start: 1000, working: 1010, informal: 60 })).toBeUndefined();
});
