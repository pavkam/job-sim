import { expect, test } from 'vitest';
import {
  chinaCompensation,
  europeanLimit,
  incomplete,
  singlePermits,
} from '../data/lib/work-rules.mjs';

test('rounds Chinese service at six months and caps both bases only above three local wages', () => {
  const work = { reason: 'redundancy', averagePay: 300, localAverage: 100, months: 156 };
  expect(
    [1, 5, 6, 11, 12, 13, 18, 156].map(months => chinaCompensation({ ...work, months })),
  ).toEqual([150, 150, 300, 300, 300, 450, 600, 3900]);
  expect(chinaCompensation({ ...work, averagePay: 301 })).toBe(3600);
  for (const reason of [
    'employer-agreement',
    'employer-breach',
    'non-fault',
    'qualifying-expiry',
  ]) {
    expect(chinaCompensation({ ...work, reason })).toBe(3900);
  }
  for (const reason of ['misconduct', 'refused-equivalent-renewal', 'ordinary-resignation']) {
    expect(chinaCompensation({ ...work, reason })).toBe(0);
  }
  expect(chinaCompensation({ ...work, earlierService: true })).toBeUndefined();
  expect(chinaCompensation({ ...work, reason: 'disputed' })).toBeUndefined();
  expect(chinaCompensation({ ...work, localAverage: 0 })).toBeUndefined();
});
test('keeps 25 estimates, distinguishes the 17 notices and preserves exclusions', () => {
  expect(new Set(singlePermits).size).toBe(25);
  expect([...incomplete].sort()).toEqual(
    'AUT BEL BGR CYP DEU FIN FRA HUN LTU LUX LVA MLT NLD POL PRT SVN SWE'.split(' '),
  );
  for (const iso of singlePermits) {
    const row = europeanLimit(iso)!;
    expect(row[1]).toBe(3);
    expect(row[5]).toBe('estimated');
    expect(row[7]).toContain(
      incomplete.includes(iso) ? 'incomplete notification' : 'no national confirmation',
    );
  }
  expect(europeanLimit('NLD')![7]).toContain('22 May 2026');
  for (const iso of ['DNK', 'IRL', 'NOR', 'CHE']) {
    expect(europeanLimit(iso)).toBeUndefined();
  }
});
