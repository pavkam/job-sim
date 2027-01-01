import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario } from '../../contract';
import { beginJobSavings, expectedGap, saveForWork } from '../model/jobSavings';
import { balances } from '../model/repayment';
import { aiStory, openProofs } from './cases';

const { runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);

describe('savings for a spell out of work', () => {
  it('more risk and fewer openings call for more cash, and benefits make up some of it', () => {
    const usual = { losing: 0.02, finding: 0.2, covered: 0.7, months: 3 };
    const gap = expectedGap(usual);
    expect(gap).toBeGreaterThan(0);
    expect(expectedGap({ ...usual, losing: 0 })).toBe(0);
    expect(expectedGap({ ...usual, losing: 0.04 })).toBeGreaterThan(gap);
    expect(expectedGap({ ...usual, finding: 0.1 })).toBeGreaterThan(gap);
    expect(expectedGap({ ...usual, covered: 0 })).toBeGreaterThan(gap);
    expect(expectedGap({ ...usual, months: 6 })).toBeLessThan(gap);
    expect(expectedGap({ ...usual, losing: 1, covered: 0 })).toBeCloseTo(5, 12);
    expect(() => expectedGap({ ...usual, finding: 0 })).toThrow('Invalid');
  });
  it('nothing comes from basic spending and contributions stop at the target', () => {
    expect(saveForWork(0, 12, -2)).toBe(0);
    expect(saveForWork(0, 12, 8)).toBe(8);
    expect(saveForWork(8, 12, 8)).toBe(4);
    expect(saveForWork(12, 12, 8)).toBe(0);
    expect(saveForWork(12, 0, 8)).toBe(0);
  });
  it('someone leaving takes only their own share saved before that month', () => {
    const account = beginJobSavings({
      months: 3,
      jobs: new Float64Array([100]),
      working: 100,
      without: 5,
      finding: 0.2,
      covered: 0,
      benefitMonths: 0,
      usualPay: [120],
      basics: 0,
      debtService: 0,
      slumpMonths: 12,
    });
    account.save(1, 0, 90, 10, 120);
    const { saved } = account.told(1);
    expect(saved[1]).toBeGreaterThan(0);
    expect(account.extra(0, 1)).toBe(0);
    expect(account.extra(0, 2)).toBeCloseTo(saved[1]! / 90 / 10, 12);
    account.save(2, 0, 80, 10, 120);
    expect(account.told(2).taken[2]).toBeCloseTo(saved[1]! / 9, 12);
  });
  it('the first bill uses cash once and overlapping spells keep their own balance', () => {
    const bill = balances(0.5);
    expect(bill(1, 1, 6, 0, 0, 0.5, 0.5)).toBe(0);
    expect(bill(1, 2, 6, 0, 0, 0.5, 0)).toBe(0);
    expect(bill(1, 1, 6, 0, 0, 0.5, 0)).toBe(0);
    expect(bill(1, 3, 6, 0, 0, 0.5, 1)).toBe(1);
    expect(bill(1, 2, 6, 0, 0, 0.5, 1)).toBe(1);
  });
  it('only a shock builds a reserve, every dollar saved comes out of spending and leaves with the worker', async () => {
    const rules = { savings: 'by job risk', arrears: 'savings first' } as const;
    for (const iso of ['USA', 'PRT', 'IND']) {
      const quiet = await runOf(emptyScenario(iso, 2027, 2032), undefined, rules);
      expect(Math.max(...quiet.jobSavings!.held) / quiet.metrics.gdp.baseline, iso).toBeLessThan(
        1e-10,
      );
      const run = await runOf(aiStory(iso), undefined, rules);
      const { held, taken, saved, wanted } = run.jobSavings!;
      const spent = run.metrics.consumption.causes.find(c => c.id === 'worry')!.values;
      const base = run.metrics.gdp.baseline;
      expect(Math.max(...held), iso).toBeGreaterThan(0);
      expect(Math.max(...taken), iso).toBeGreaterThan(0);
      for (let m = 1; m < held.length; m++) {
        expect((saved[m]! + spent[m]! / 12) / base, iso).toBeCloseTo(0, 11);
        expect((held[m]! - held[m - 1]! + taken[m]! - saved[m]!) / base, iso).toBeCloseTo(0, 11);
        expect(saved[m]!, iso).toBeGreaterThanOrEqual(0);
        expect(saved[m]! / base, iso).toBeLessThanOrEqual(wanted[m]! / base + 1e-12);
      }
    }
  });
});
