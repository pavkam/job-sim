import { describe, expect, it } from 'vitest';
import {
  companyOn,
  CONTRIBUTION_BREAKS,
  deductedFrom,
  HEALTH_TO,
  INSURED_TO,
  PAY_POINTS,
  TAX_BREAKS,
  taxOn,
  workerOn,
} from './cyprus.ts';
import { stepsOf } from './slices.ts';

const REFERENCE = 34_692;
const slope = (due: (pay: number) => number, pay: number) => due(pay + 1) - due(pay);

describe('pay in Cyprus in 2025', () => {
  it('gives what Eurostat works out at all six levels of pay', () => {
    expect(PAY_POINTS.quality).toBe('modelled');
    for (const { share, gross, tax, worker, all, net } of PAY_POINTS.rows) {
      const apart = [
        taxOn(gross) - tax,
        workerOn(gross) - worker,
        companyOn(gross) - (all - gross),
        gross - taxOn(gross) - workerOn(gross) - net,
      ];
      for (const one of apart) {
        expect(Math.abs(one), String(share)).toBeLessThan(0.011);
      }
    }
  });

  it('has the allowance of 2025, not that of the reform after it', () => {
    const taxed = PAY_POINTS.rows.filter(({ tax }) => tax > 0);
    expect(taxed).toHaveLength(5);
    for (const { gross, tax } of taxed) {
      expect(taxOn(gross, 2026)).toBeLessThan(tax - 200);
    }
    // 22,000 after contributions is free from 2026 on, and 500 of 2,500 was owed the year before.
    expect(taxOn(22_000 / 0.8855)).toBeCloseTo(500, 6);
    expect(taxOn(22_000 / 0.8855, 2026)).toBeCloseTo(0, 6);
  });

  it('stops social insurance and health insurance at ceilings of their own', () => {
    expect(INSURED_TO).toBe(66_612);
    expect(slope(workerOn, INSURED_TO - 2)).toBeCloseTo(0.1145, 9);
    expect(slope(workerOn, INSURED_TO)).toBeCloseTo(0.0265, 9);
    expect(slope(workerOn, HEALTH_TO)).toBeCloseTo(0, 9);
    expect(slope(companyOn, INSURED_TO - 2)).toBeCloseTo(0.154, 9);
    expect(slope(companyOn, INSURED_TO)).toBeCloseTo(0.049, 9);
    // The cohesion fund has no ceiling.
    expect(slope(companyOn, HEALTH_TO)).toBeCloseTo(0.02, 9);
  });

  it('adds the holiday fund only for an employer that is not exempt', () => {
    expect(companyOn(REFERENCE, true) - companyOn(REFERENCE)).toBeCloseTo(0.08 * REFERENCE, 6);
    expect(companyOn(200_000, true) - companyOn(200_000)).toBeCloseTo(0.08 * INSURED_TO, 6);
  });

  it('deducts contributions up to one fifth, which these alone never reach', () => {
    for (const pay of [10_000, REFERENCE, INSURED_TO, HEALTH_TO, 400_000]) {
      expect(deductedFrom(pay)).toBe(workerOn(pay));
      expect(deductedFrom(pay, pay)).toBeCloseTo(pay / 5, 6);
    }
  });

  it('becomes steps that hold far above the levels that were checked', () => {
    const tax = stepsOf(taxOn, TAX_BREAKS, REFERENCE);
    expect(tax.map(({ rate }) => Number(rate.toFixed(6)))).toEqual([
      0, 0.1771, 0.221375, 0.26565, 0.29205, 0.340725, 0.35,
    ]);
    const worker = stepsOf(workerOn, CONTRIBUTION_BREAKS, REFERENCE);
    expect(worker.map(({ rate }) => Number(rate.toFixed(6)))).toEqual([0.1145, 0.0265, 0]);
    const company = stepsOf(companyOn, CONTRIBUTION_BREAKS, REFERENCE);
    expect(company.map(({ rate }) => Number(rate.toFixed(6)))).toEqual([0.154, 0.049, 0.02]);
  });

  it('stops at a break that somebody forgot', () => {
    expect(() => stepsOf(workerOn, [INSURED_TO], REFERENCE)).toThrow('another bill');
  });
});
