import { describe, expect, it } from 'vitest';
import { ACCIDENTS, annualTax, type Job, monthOf, FUND, SOCIAL } from './shanghai.ts';

const job = (pay: number, before = pay, more: Partial<Job> = {}): Job => ({
  pay,
  average: { in2023: before, in2024: before },
  housing: 0.07,
  accidents: ACCIDENTS.lowest,
  ...more,
});

describe('pay in Shanghai in 2025', () => {
  it('works out RMB 10,000 a month', () => {
    for (const month of [1, 12]) {
      const { worker, company } = monthOf(job(10_000), month);
      expect(worker.insurance).toBeCloseTo(1050, 6);
      expect(worker.housing).toBe(700);
      expect(company.insurance).toBeCloseTo(2570, 6);
      expect(company.housing).toBe(700);
    }
    expect(annualTax(job(10_000))).toBeCloseTo(1380, 6);
  });

  it('insures low pay at the floor, and lets the housing fund go lower', () => {
    const { worker } = monthOf(job(6000), 7);
    expect(worker.insurance).toBeCloseTo(783.3, 6);
    expect(worker.housing).toBe(420);
    expect(monthOf(job(2000), 7).worker.housing).toBe(Math.round(0.07 * 2690));
    expect(annualTax(job(5000))).toBe(0);
  });

  it('stops at the ceiling of each half year', () => {
    expect(monthOf(job(60_000), 7).worker.insurance).toBeCloseTo(3916.71, 6);
    const { worker, company } = monthOf(job(60_000), 7);
    expect(worker.housing + company.housing).toBe(5222);
    const june = monthOf(job(60_000), 6);
    expect(june.worker.insurance).toBeCloseTo(0.105 * 36_921, 1);
    expect(june.worker.housing).toBe(2584);
  });

  it('applies the two earlier floors separately until the July adjustment', () => {
    expect(SOCIAL.firstHalf).toEqual({ lowest: 7384, highest: 36_921 });
    expect(FUND.firstHalf).toEqual({ lowest: 2690, highest: 36_921 });
    expect(monthOf(job(2000), 6).worker).toEqual({ insurance: 775.32, housing: 188 });
    expect(monthOf(job(2000), 7).worker.insurance).toBeCloseTo(783.3, 6);
    for (const month of [0, 6.5, 13]) {
      expect(() => monthOf(job(8000), month)).toThrow('month');
    }
  });

  it('follows pay of the year before, not a cut of today', () => {
    const cut = job(8000, 20_000);
    expect(monthOf(cut, 8).worker).toEqual(monthOf(job(20_000), 8).worker);
    expect(annualTax(cut)).toBeLessThan(annualTax(job(8000)));
  });

  it('takes the new average from July on', () => {
    const raised = job(20_000, 0, { average: { in2023: 10_000, in2024: 20_000 } });
    expect(monthOf(raised, 6).worker.insurance).toBeCloseTo(1050, 6);
    expect(monthOf(raised, 7).worker.insurance).toBeCloseTo(2100, 6);
  });

  it('asks for the risk of the employer and its housing rate', () => {
    const risky = monthOf(job(10_000, 10_000, { accidents: ACCIDENTS.highest }), 8);
    expect(risky.company.insurance).toBeCloseTo(2740, 6);
    expect(() => monthOf(job(10_000, 10_000, { housing: 0.12 }), 8)).toThrow('housing');
    expect(() => monthOf(job(10_000, 10_000, { accidents: 0.03 }), 8)).toThrow('accident');
  });
});
