import { test, expect } from 'vitest';
import {
  activityCount,
  administrationSurvey,
  constructionShare,
  matchPay,
  publicStatus,
} from '../data/lib/work-status.mjs';

const pay = { year: 2025, source: 'eurostat_nama_pay', exact: true, codes: ['O'] };
const survey = { year: 2025, codes: ['O84', 'U99'], value: 0.2385 };

test('a reported zero and a blank with no residual have different provenance', () => {
  const given = publicStatus({ O: activityCount(281610, 281610, 0) }, pay, survey);
  const missing = publicStatus({ O: activityCount(152700, 152700) }, pay, survey);
  expect(given).toMatchObject({ value: 0, quality: 'measured' });
  expect(missing).toMatchObject({ value: 0, quality: 'estimated' });
  expect(missing?.note).toContain('blank');
  expect(matchPay({ O: activityCount(42700, 42660) }, ['O'])).toMatchObject({
    self: 40,
    residual: true,
  });
  expect(matchPay({ O: activityCount(148160, 146500, 1660) }, ['O'])?.value).toBeCloseTo(
    1660 / 148160,
    10,
  );
  expect(() => activityCount(400, 200, 30)).toThrow();
  expect(() => activityCount(499, 500)).toThrow();
});

test('both activities must have headcounts when pay includes international bodies', () => {
  const O = activityCount(1239000, 1239000, 0);
  const U = activityCount(1500, 1500, 0);
  expect(matchPay({ O, U }, ['O'])?.total).toBe(1239000);
  expect(matchPay({ O, U }, ['O', 'U'])?.total).toBe(1240500);
  expect(matchPay({ O, U: activityCount(0, 0, 0) }, ['O', 'U'])?.total).toBe(1239000);
  expect(matchPay({ O }, ['O', 'U'])).toBeUndefined();
  expect(publicStatus({ O }, { ...pay, codes: ['O', 'U'] }, survey)?.keepSurvey).toBe(true);
  expect(publicStatus({ O }, { ...pay, exact: false }, survey)).toBeUndefined();
});

test('a missing O84 self-employed count is an upper bound and the combined share remains an estimate', () => {
  const result = administrationSurvey(['O84', 'U99'], {
    O84: { TOTAL: { people: 15905 }, EES: { people: 15830 }, SLF: { flag: 'U' } },
    U99: { TOTAL: { people: 59551 }, EES: { people: 33621 }, SLF: { people: 25930 } },
  });
  expect(result.admin.bound).toBe(true);
  expect(result.admin.value).toBeCloseTo(75 / 15905, 10);
  expect(result.value).toBeCloseTo(0.3446, 4);
  expect(result.note).toContain('at most 0.47%');
});
test('a flagged O84 observation in Burkina Faso stays distinct from a missing observation', () => {
  const result = administrationSurvey(['O84', 'U99'], {
    O84: { TOTAL: { people: 41487 }, EES: { people: 38374 }, SLF: { people: 3112, flag: 'U' } },
    U99: { TOTAL: { people: 106067 }, EES: { people: 28964 }, SLF: { people: 77103 } },
  });
  expect(result.admin.bound).toBe(false);
  expect(result.admin.value).toBeCloseTo(0.075, 4);
  expect(result.value).toBeCloseTo(0.5436, 4);
  expect(result.note).toContain('unreliable');
});

test('the Indian all-persons share agrees with the complement of both hired groups', () => {
  const table =
    'Table (20): Percentage distribution of workers in usual status (ps+ss) by broad status in employment for each industry of work all-India rural+urban persons NIC-2008 all self employed casual labour 41-43 (construction) 13.3 0.7 14.1 5.8 80.1 100.0';
  expect(constructionShare(table)).toEqual({ value: 0.141, complement: 0.141 });
  expect(() => constructionShare(table.replace('persons', 'men'))).toThrow();
  expect(() => constructionShare(table.replace('80.1', '80.2'))).toThrow();
  expect(() => constructionShare(table.replace('41-43', '35-39'))).toThrow();
});
