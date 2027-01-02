import { describe, expect, it } from 'vitest';
import {
  ACCIDENTS,
  BREAKS,
  BULGARIA,
  companyOn,
  insuredOf,
  LEVA,
  PAY_POINTS,
  taxOn,
  workerOn,
} from './bulgaria.ts';
import { stepsOf } from './slices.ts';

const IMPLIED = ACCIDENTS.impliedByEurostat;

describe('pay in Bulgaria in 2025', () => {
  it('counts three months to BGN 3,750 and nine to 4,130', () => {
    expect(insuredOf(100_000) * LEVA).toBeCloseTo(3 * 3750 + 9 * 4130, 6);
    // BGN 4,000 a month lies between the two limits.
    expect(insuredOf((12 * 4000) / LEVA) * LEVA).toBeCloseTo(3 * 3750 + 9 * 4000, 6);
  });

  it('insures no less than the lowest pay of each period', () => {
    expect(insuredOf(0) * LEVA).toBeCloseTo(3 * 933 + 9 * 1077, 6);
    expect(insuredOf((12 * 1000) / LEVA) * LEVA).toBeCloseTo(3 * 1000 + 9 * 1077, 6);
  });

  it('gives what Eurostat works out at the four levels below both limits', () => {
    for (const { share, gross, tax, worker, all } of PAY_POINTS.rows.slice(0, 4)) {
      expect(Math.abs(workerOn(gross) - worker), String(share)).toBeLessThan(0.011);
      expect(Math.abs(taxOn(gross) - tax), String(share)).toBeLessThan(0.011);
      expect(Math.abs(companyOn(gross, IMPLIED) - (all - gross)), String(share)).toBeLessThan(
        0.011,
      );
    }
  });

  it('finds pay at 125% between the two limits, which Eurostat does not', () => {
    const { gross, tax, worker, all } = PAY_POINTS.rows[4];
    expect((gross * LEVA) / 12).toBeCloseTo(3793.81, 2);
    expect(workerOn(gross) - worker).toBeCloseTo(-9.26, 2);
    expect(taxOn(gross) - tax).toBeCloseTo(0.92, 2);
    expect(companyOn(gross, IMPLIED) - (all - gross)).toBeCloseTo(-12.91, 2);
  });

  it('keeps the difference at 167% open, and converts nothing to close it', () => {
    const { gross, tax, worker, all } = PAY_POINTS.rows[5];
    expect(LEVA).toBe(1.95583);
    // The limit of April for the whole year comes within five cents. The law has two limits.
    expect(Math.abs((0.1378 * 12 * 4130) / LEVA - worker)).toBeLessThan(0.06);
    expect(workerOn(gross)).toBeCloseTo(3411.48, 2);
    expect(workerOn(gross) - worker).toBeCloseTo(-80.37, 2);
    expect(taxOn(gross) - tax).toBeCloseTo(8.04, 2);
    expect(companyOn(gross, IMPLIED) - (all - gross)).toBeCloseTo(-112.1, 1);
    expect(BULGARIA.missing.join()).toContain('80.37');
  });

  it('has the same pay in national currency and in euros', () => {
    for (const { gross, euros } of PAY_POINTS.rows) {
      expect(gross).toBe(euros);
    }
  });

  it('asks for the risk of the employer', () => {
    expect(companyOn(12_000, ACCIDENTS.lowest)).toBeCloseTo(0.1892 * 12_000, 6);
    expect(companyOn(12_000, ACCIDENTS.offices)).toBeCloseTo(0.1902 * 12_000, 6);
    expect(companyOn(12_000, ACCIDENTS.highest)).toBeCloseTo(0.1962 * 12_000, 6);
    expect(() => companyOn(12_000, 0.02)).toThrow('accident');
  });

  it('becomes steps from the lowest insured pay on', () => {
    const steps = stepsOf(pay => workerOn(pay) - workerOn(0), BREAKS, 18_621.54);
    expect(steps.map(({ rate }) => Number(rate.toFixed(6)))).toEqual([
      0, 0.03445, 0.1378, 0.10335, 0,
    ]);
  });
});
