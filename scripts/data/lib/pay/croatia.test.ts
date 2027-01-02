import { describe, expect, it } from 'vitest';
import {
  annualTax,
  companyOn,
  IMPLIED_LOWER,
  INSURED_TO,
  PAY_POINTS,
  pensionOf,
  pensionRelief,
  withheldIn,
  workerOn,
  ZAGREB,
} from './croatia.ts';

describe('pay in Croatia in 2025', () => {
  it('lowers the base of the first pillar at €700 and €1,300', () => {
    expect(pensionRelief(200)).toBe(200);
    expect(pensionRelief(700)).toBe(300);
    expect(pensionRelief(700.01)).toBeCloseTo(299.995, 6);
    expect(pensionRelief(1000)).toBe(150);
    expect(pensionRelief(1299)).toBe(0.5);
    expect(pensionRelief(1300)).toBe(0);
    expect(pensionRelief(1301)).toBe(0);
  });

  it('leaves the second pillar on full pay', () => {
    // €1,025.50 a month is half of average pay.
    expect(pensionRelief(1025.5)).toBe(137.25);
    expect(pensionOf(1025.5).second).toBeCloseTo(0.05 * 1025.5, 9);
    expect(pensionOf(1025.5).first).toBeCloseTo(0.15 * (1025.5 - 137.25), 9);
    expect(12 * (0.2 * 1025.5 - workerOn(1025.5))).toBeCloseTo(247.05, 6);
  });

  it('stops both pillars at the ceiling, but not health', () => {
    expect(workerOn(INSURED_TO + 5000)).toBeCloseTo(0.2 * INSURED_TO, 9);
    expect(companyOn(20_000)).toBeCloseTo(3300, 9);
  });

  it('gives the contributions of Eurostat at all six levels', () => {
    for (const { share, gross, worker, all } of PAY_POINTS.rows) {
      expect(Math.abs(12 * workerOn(gross / 12) - worker), String(share)).toBeLessThan(0.011);
      expect(Math.abs(12 * companyOn(gross / 12) - (all - gross)), String(share)).toBeLessThan(
        0.011,
      );
    }
  });

  it('only compares the rate that Eurostat implies, which is not the rate of Zagreb', () => {
    const implied = { lower: IMPLIED_LOWER, higher: ZAGREB.year.higher };
    for (const { share, gross, tax } of PAY_POINTS.rows) {
      expect(Math.abs(annualTax(gross / 12, implied) - tax), String(share)).toBeLessThan(0.011);
    }
    expect(annualTax(24_612 / 12) - 2797.67).toBeCloseTo(74.94, 2);
    expect(PAY_POINTS.year).toBe(2025);
  });

  it('settles the whole year at the rates from March', () => {
    const withheld = Array.from({ length: 12 }, (_, k) => withheldIn(2051, k + 1));
    const sum = withheld.reduce((a, b) => a + b, 0);
    // January and February were withheld at 23.6%.
    expect(sum - annualTax(2051)).toBeCloseTo(2 * 1040.8 * 0.006, 6);
    expect(withheldIn(2051, 2)).toBeGreaterThan(withheldIn(2051, 3));
  });

  it('takes the higher rate only above €60,000 after relief', () => {
    // €7,000 a month leaves exactly €5,000 after pensions and relief.
    expect(annualTax(7000)).toBeCloseTo(0.23 * 60_000, 6);
    expect(annualTax(7001) - annualTax(7000)).toBeCloseTo(12 * 0.8 * 0.33, 6);
  });
});
