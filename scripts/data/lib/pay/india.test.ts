import { describe, expect, it } from 'vitest';
import {
  CESS,
  contributionPeriod,
  fundCeiling,
  fundOn,
  incomeTaxOn,
  INDIA,
  INDIA_PAY_PROXY,
  insuranceOver,
  salaryBreaks,
  wagesOn,
} from './india.ts';
import { billOf, stepsOf } from './slices.ts';

describe('income tax in India, April 2025 to March 2026', () => {
  it('gives the checked bills around the rebate', () => {
    for (const [salary, taxable, ordinary, left, total] of [
      [1_275_000, 1_200_000, 60_000, 0, 0],
      [1_285_000, 1_210_000, 61_500, 10_000, 10_400],
      [1_345_000, 1_270_000, 70_500, 70_000, 72_800],
      [1_346_000, 1_271_000, 70_650, 70_650, 73_476],
      [1_375_000, 1_300_000, 75_000, 75_000, 78_000],
    ] as const) {
      const bill = incomeTaxOn(salary);
      expect(bill.taxable).toBe(taxable);
      expect(bill.ordinary).toBeCloseTo(ordinary, 6);
      expect(bill.afterRelief).toBeCloseTo(left, 6);
      expect(bill.total, String(salary)).toBeCloseTo(total, 6);
    }
    // Between the two ends ₹100 more cost ₹104.
    expect(incomeTaxOn(1_300_100).total - incomeTaxOn(1_300_000).total).toBeCloseTo(104, 6);
  });

  it('limits each new surcharge by what is earned above its threshold', () => {
    const at = (taxable: number) => incomeTaxOn(taxable + 75_000);
    // By hand: 1,080,000 at five million, 2,580,000 at ten, 5,580,000 at twenty.
    for (const [over, tax, before, rate] of [
      [5_000_000, 1_080_000, 0, 0.1],
      [10_000_000, 2_580_000, 0.1, 0.15],
      [20_000_000, 5_580_000, 0.15, 0.25],
    ] as const) {
      expect(at(over).beforeCess).toBeCloseTo(tax * (1 + before), 4);
      expect(at(over + 1000).beforeCess).toBeCloseTo(tax * (1 + before) + 1000, 4);
      expect(at(over + 1000).total).toBeCloseTo(1.04 * (tax * (1 + before) + 1000), 4);
      const ends = over + ((rate - before) * tax) / (1 - 0.3 * (1 + rate));
      expect(at(ends - 1).beforeCess).toBeLessThan(at(ends - 1).ordinary * (1 + rate));
      expect(at(ends + 1).beforeCess).toBeCloseTo(at(ends + 1).ordinary * (1 + rate), 4);
    }
  });

  it('fits into the twelve steps of the engine, none above 1 before the cess', () => {
    const steps = stepsOf(salary => incomeTaxOn(salary).beforeCess, salaryBreaks(), 1_000_000);
    expect(steps).toHaveLength(12);
    expect(Math.max(...steps.map(({ rate }) => rate))).toBeCloseTo(1, 9);
    expect(steps.map(({ rate }) => Number(rate.toFixed(4)))).toEqual([
      0, 1, 0.15, 0.2, 0.25, 0.3, 1, 0.33, 1, 0.345, 1, 0.375,
    ]);
    expect(1e6 * (1 + CESS) * billOf(steps, 1.285)).toBeCloseTo(10_400, 4);
  });

  it('refuses a salary that is none', () => {
    for (const bad of [-1, NaN, Infinity]) {
      expect(() => incomeTaxOn(bad)).toThrow('Salary');
    }
  });
});

describe('contributions in India, April 2025 to March 2026', () => {
  const MEMBER = { day: '2025-06-30', membership: 'member', pension: true } as const;

  it('takes 12% from each side and pays the pension out of the employer part', () => {
    const bill = fundOn({ ...MEMBER, wages: 15_000 })!;
    expect(bill.worker).toBeCloseTo(1800, 9);
    expect(bill.employer).toBeCloseTo(1800, 9);
    expect(bill.toPension).toBeCloseTo(1249.5, 9);
    expect(bill.toPension + bill.toFund).toBeCloseTo(1800, 9);
    expect(bill.depositInsurance).toBeCloseTo(75, 9);
    expect(bill.administration).toBeCloseTo(75, 9);
    expect(fundOn({ ...MEMBER, wages: 15_000, pension: false })!.toFund).toBeCloseTo(1800, 9);
  });

  it('keeps a member whose pay rises, and leaves out an entrant who starts above the ceiling', () => {
    expect(fundOn({ ...MEMBER, wages: 40_000 })!.worker).toBeCloseTo(1800, 9);
    expect(fundOn({ ...MEMBER, wages: 15_000, membership: 'entrant' })!.worker).toBeCloseTo(1800, 9);
    expect(fundOn({ ...MEMBER, wages: 15_001, membership: 'entrant' })).toBeUndefined();
  });

  it('keeps the higher ceiling of September 2026 out of this year', () => {
    expect(fundCeiling('2026-09-16')).toBe(15_000);
    expect(fundCeiling('2026-09-17')).toBe(25_000);
    expect(fundOn({ ...MEMBER, day: '2026-03-31', wages: 30_000 })!.worker).toBeCloseTo(1800, 9);
    for (const day of ['2025-03-31', '2026-04-01', '2026-09-17']) {
      expect(() => fundOn({ ...MEMBER, day, wages: 15_000 })).toThrow('outside');
    }
  });

  it('adds allowances beyond half of pay to wages from 21 November 2025', () => {
    const pay = { basic: 9000, allowances: 21_000 };
    expect(wagesOn('2025-11-20', pay)).toBe(9000);
    expect(wagesOn('2025-11-21', pay)).toBe(15_000);
    // Not simply half of all pay: a basic pay above half stays as it is, and what is set aside isn't in the test.
    expect(wagesOn('2025-11-21', { basic: 20_000, allowances: 10_000 })).toBe(20_000);
    expect(wagesOn('2025-11-21', { ...pay, aside: 5000 })).toBe(15_000);
  });

  it('insures pay up to the limit, and goes on to the end of the period', () => {
    const month = (day: string, wages: number) => ({ day, wages, daysPaid: 26 });
    const [first] = insuranceOver([month('2025-04-30', 15_000)]);
    expect(first!.worker).toBeCloseTo(112.5, 9);
    expect(first!.employer).toBeCloseTo(487.5, 9);
    const raised = insuranceOver([
      month('2025-04-30', 21_000),
      month('2025-05-31', 24_000),
      month('2025-09-30', 24_000),
      month('2025-10-31', 24_000),
    ]);
    expect(raised.map(({ covered }) => covered)).toEqual([true, true, true, false]);
    expect(raised[1]!.worker).toBeCloseTo(180, 9);
    expect(insuranceOver([month('2025-04-30', 21_001)])[0]!.covered).toBe(false);
    expect(insuranceOver([month('2025-04-30', 25_000)], { disabled: true })[0]!.covered).toBe(true);
  });

  it('frees only the worker from the contribution on the lowest daily wages', () => {
    const at = (daily: number) =>
      insuranceOver([{ day: '2025-04-30', wages: daily * 26, daysPaid: 26 }])[0]!;
    expect(at(176).worker).toBe(0);
    expect(at(176).employer).toBeCloseTo(148.72, 9);
    expect(at(177).worker).toBeGreaterThan(0);
  });

  it('knows both periods of the year', () => {
    expect(contributionPeriod('2025-09-30')).toBe('2025-04');
    expect(contributionPeriod('2025-10-01')).toBe('2025-10');
    expect(contributionPeriod('2026-03-31')).toBe('2025-10');
  });

  it('stays out of the app, with its pay marked as a proxy', () => {
    expect(INDIA.active).toBe(false);
    expect(INDIA_PAY_PROXY.isProxy).toBe(true);
  });
});
