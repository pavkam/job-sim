import { describe, expect, it } from 'vitest';
import {
  classOne,
  companyOn,
  compensationFor2024,
  insuranceOn,
  MALTA,
  ORDINARY,
  PAY_POINTS,
  type PaidFor2024,
  taxOn,
  WEEKS,
} from './malta.ts';

describe('pay in Malta in 2025', () => {
  it('gives the contributions of Eurostat at all six levels', () => {
    for (const { share, gross, worker, all } of PAY_POINTS.rows) {
      expect(Math.abs(insuranceOn(gross) - worker), String(share)).toBeLessThan(0.011);
      expect(Math.abs(companyOn(gross).insurance - (all - gross)), String(share)).toBeLessThan(
        0.011,
      );
    }
  });

  it('depends on the weeks that are paid once the ceiling is reached', () => {
    expect(insuranceOn(50_000, 52)).toBeCloseTo(2830.36, 6);
    expect(insuranceOn(50_000, 53)).toBeCloseTo(2884.79, 6);
    expect(insuranceOn(50_000, WEEKS)).toBeCloseTo(2838.14, 2);
    expect(insuranceOn(20_000, 52)).toBeCloseTo(insuranceOn(20_000, 53), 9);
    expect(() => insuranceOn(20_000, 60)).toThrow('53');
  });

  it('owes more tax than Eurostat has, by exactly the payment for the year before', () => {
    const paid: readonly PaidFor2024[] = [95, 95, 95, 60, 60, 60];
    PAY_POINTS.rows.forEach(({ gross, tax }, k) => {
      expect(taxOn(gross) - tax).toBeCloseTo(paid[k]!, 6);
    });
  });

  it('leaves the two gaps in net pay open', () => {
    const gaps = PAY_POINTS.rows.map(({ gross, tax, worker, net }) => net - (gross - tax - worker));
    expect(gaps[0]).toBeCloseTo(2085.36, 2);
    expect(gaps[1]).toBeCloseTo(151.45, 2);
    for (const gap of gaps.slice(2)) {
      expect(Math.abs(gap)).toBeLessThan(0.011);
    }
    expect(MALTA.missing.join()).toMatch(/2,085\.36.*151\.45/);
  });

  it('has the four bands of the law and no more', () => {
    expect([12_000, 16_000, 60_000, 70_000].map(taxOn)).toEqual([0, 600, 11_600, 15_100]);
  });

  it('distinguishes the weekly ceiling by birth cohort', () => {
    const earlier = { ...ORDINARY, born: 'before 1962' as const };
    expect(classOne(500, earlier)).toEqual({ employee: 45.19, company: 45.19, maternity: 1.36 });
    expect(classOne(500)).toEqual({ employee: 50, company: 50, maternity: 1.5 });
    expect(classOne(600)).toEqual({ employee: 54.43, company: 54.43, maternity: 1.63 });
    expect(insuranceOn(50_000, 52, earlier)).toBeCloseTo(45.19 * 52, 8);
  });
  it('keeps the employee election separate from the employer and maternity payments', () => {
    expect(classOne(221.78)).toEqual({ employee: 22.18, company: 22.18, maternity: 0.67 });
    expect(classOne(100, { ...ORDINARY, lowerPayment: true })).toEqual({
      employee: 10,
      company: 22.18,
      maternity: 0.67,
    });
    expect(classOne(221.79).employee).toBeCloseTo(22.179, 8);
    expect(companyOn(20_000).maternity).toBeCloseTo(60, 8);
    expect(companyOn(60_000, 52).maternity).toBeCloseTo(1.63 * 52, 8);
    expect(() => classOne(0)).toThrow('week');
  });
  it('requires the prior year’s work, residence and filing conditions', () => {
    const record = {
      worked: true,
      citizen: true,
      stillResident: true,
      activeTaxAccount: true,
      returnStatus: 'on time and processed' as const,
      earned: 20_000,
    };
    expect(
      [15_000, 15_001, 30_000, 30_001, 59_999, 60_000, 60_001].map(earned =>
        compensationFor2024({ ...record, earned }),
      ),
    ).toEqual([125, 95, 95, 60, 60, undefined, 0]);
    for (const key of ['worked', 'citizen', 'stillResident', 'activeTaxAccount'] as const) {
      expect(compensationFor2024({ ...record, [key]: false })).toBe(0);
    }
    expect(compensationFor2024({ ...record, returnStatus: 'not required' })).toBe(95);
    expect(compensationFor2024({ ...record, returnStatus: 'not eligible' })).toBe(0);
  });
});
