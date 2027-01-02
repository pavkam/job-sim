import { describe, expect, it } from 'vitest';
import {
  annualTax,
  BRAZIL,
  employerOn,
  inssOf,
  thirteenthPay,
  withheldIn,
  type EmployerCase,
} from './brazil.ts';
import { stepsOf } from './slices.ts';

/** Gross pay, contribution, monthly tax, twelve months of it and the tax of the year, worked out apart from this code. */
const ROWS = [
  [4999, 501.37, 0, 0, 0],
  [5000, 501.51, 0, 0, 0],
  [5001, 501.65, 0.35, 4.24, 2.23],
  [6000, 641.51, 385.1, 4621.24, 3387.01],
  [7349, 830.37, 883.75, 10_605.06, 8495.54],
  [7350, 830.51, 884.12, 10_609.49, 8499.33],
  [7351, 830.65, 884.37, 10_612.38, 8502.64],
  [8475.55, 988.09, 1150.32, 13_803.85, 12_213.65],
] as const;
const ORDINARY: EmployerCase = { regime: 'ordinary', risk: 0.02, factor: 1 };

describe('pay in Brazil in 2026', () => {
  it('gives the checked contribution, withholding and annual tax on both sides of each cutoff', () => {
    for (const [pay, inss, month, twelve, year] of ROWS) {
      expect(inssOf(pay), String(pay)).toBeCloseTo(inss, 2);
      expect(Math.abs(withheldIn(pay).tax - month), String(pay)).toBeLessThan(0.0051);
      expect(Math.abs(12 * withheldIn(pay).tax - twelve), String(pay)).toBeLessThan(0.0051);
      const annual = annualTax(12 * pay, 12 * inssOf(pay)).tax;
      expect(Math.abs(annual - year), String(pay)).toBeLessThan(0.0051);
    }
  });

  it("gives Receita's example with its own contribution, and another tax with that of 2026", () => {
    expect(withheldIn(6000, 649.6).ordinary).toBeCloseTo(562.63, 2);
    expect(withheldIn(6000, 649.6).tax).toBeCloseTo(382.88, 2);
    expect(withheldIn(6000, 641.51).tax).toBeCloseTo(385.1, 2);
  });

  it('turns from the simplified deduction to the real one where contributions overtake it', () => {
    expect(withheldIn(5754).deducted).toBe(607.2);
    expect(withheldIn(5756).deducted).toBeCloseTo(inssOf(5756), 9);
    // The year has a larger simplified deduction, so there it always wins for this worker.
    for (const pay of [5000, 7350, 8475.55, 20_000]) {
      const income = 12 * pay;
      expect(annualTax(income, 12 * inssOf(pay)).deducted).toBe(Math.min(0.2 * income, 17_640));
    }
    expect(annualTax(120_000, 30_000).deducted).toBe(30_000);
  });

  it('stops contributions at the ceiling of each month, not of the year', () => {
    expect(inssOf(8475.56)).toBe(inssOf(100_000));
    // One high month and eleven low ones pay less than the same year spread evenly.
    expect(inssOf(30_000) + 11 * inssOf(2000)).toBeLessThan(12 * inssOf(52_000 / 12));
  });

  it('settles thirteenth pay by itself', () => {
    const { inss, tax } = thirteenthPay(6000);
    expect(inss).toBe(inssOf(6000));
    // Put together with December's pay, most of it would lie above the ceiling.
    expect(inss + inssOf(6000)).toBeGreaterThan(inssOf(12_000) + 290);
    expect(tax.tax).toBe(withheldIn(6000).tax);
    expect(tax.deducted).toBeCloseTo(641.51, 2);
    const smaller = thirteenthPay(5000);
    expect(smaller.inss).toBeCloseTo(501.51, 2);
    expect(smaller.tax.deducted).toBeCloseTo(607.2, 2);
    expect(smaller.tax.tax).toBeCloseTo(0, 9);
    for (const [pay, , month] of ROWS) {
      expect(Math.abs(thirteenthPay(pay).tax.tax - month)).toBeLessThan(0.0051);
    }
  });

  it('keeps the charge of the employer, its range and the fund of the worker apart', () => {
    const of = (more: Partial<EmployerCase>) => employerOn(6000, { ...ORDINARY, ...more })!;
    expect(of({ risk: 0.01, factor: 0.5 }).toState).toBeCloseTo(1230, 9);
    expect(of({}).toState).toBeCloseTo(1320, 9);
    expect(of({ risk: 0.03, factor: 2 }).toState).toBeCloseTo(1560, 9);
    expect(of({}).toWorkerFund).toBeCloseTo(480, 9);
    expect(of({}).toThirdParties).toBeUndefined();
    expect(of({ thirdParties: 0.05 }).toThirdParties).toBeCloseTo(300, 9);
    // No ceiling, unlike the worker.
    expect(employerOn(60_000, ORDINARY)!.toState).toBeCloseTo(13_200, 9);
  });

  it('tells the regimes apart', () => {
    const of = (more: Partial<EmployerCase>) => employerOn(6000, { ...ORDINARY, ...more });
    expect(of({ regime: 'simples_annex_iv' })).toEqual(of({}));
    expect(of({ regime: 'simples_unified' })).toBeUndefined();
    expect(of({ regime: 'transition' })!.toState).toBeCloseTo(720, 9);
    expect(of({ regime: 'transition', thirteenth: true })!.toState).toBeCloseTo(120, 9);
  });

  it('refuses pay, risks and factors that the law does not know', () => {
    for (const bad of [-1, NaN, Infinity]) {
      expect(() => inssOf(bad)).toThrow('Pay');
      expect(() => annualTax(bad, 0)).toThrow('Income');
      expect(() => employerOn(bad, ORDINARY)).toThrow('Pay');
    }
    expect(() => employerOn(1, { ...ORDINARY, factor: 2.1 })).toThrow('factor');
  });

  it('can be handed to the engine as steps, but stays out until its inputs are there', () => {
    const tax = (income: number) => annualTax(income, 12 * inssOf(income / 12)).tax;
    // The printed taper leaves a cent or two at both ends, and the offsets another.
    const starts = [60_000, 55_976.16 / 0.8, 88_200];
    const steps = stepsOf(tax, starts, 72_000, 0.9);
    expect(steps.map(({ rate }) => Number(rate.toFixed(4)))).toEqual([0, 0.2755, 0.3156, 0.275]);
    expect(BRAZIL.active).toBe(false);
    expect(BRAZIL.missing.length).toBeGreaterThan(0);
  });
});
