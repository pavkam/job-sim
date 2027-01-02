import { describe, expect, it } from 'vitest';
import {
  ACCIDENTS,
  annualTax,
  decemberTax,
  type Employer,
  jobExpense,
  monthOf,
  pensionTo,
  taxableOf,
} from './indonesia.ts';

const JAKARTA: Employer = { floor: 5_396_761, accidents: ACCIDENTS.lowest };
const sum = (one: object): number =>
  (Object.values(one) as number[]).reduce((total, part) => total + part, 0);
const year = (pay: number) => Array.from({ length: 12 }, () => pay);

describe('pay in Indonesia in 2025', () => {
  it('gives Rp1,923,000 of tax on twelve months of Rp8,000,000', () => {
    const { worker, company, taxedGross } = monthOf(8_000_000, 5, JAKARTA);
    expect(worker).toEqual({ oldAge: 160_000, pension: 80_000, health: 80_000 });
    expect(sum(company)).toBeCloseTo(819_200, 6);
    expect(taxedGross - 8_000_000).toBeCloseTo(363_200, 6);
    expect(taxableOf(100_358_400, 2_880_000)).toBe(38_460_000);
    expect(annualTax(year(8_000_000), JAKARTA)).toBeCloseTo(1_923_000, 6);
  });

  it('would ask Rp207,000 less without the premiums of the employer', () => {
    expect(0.05 * taxableOf(96_000_000, 2_880_000)).toBeCloseTo(1_716_000, 6);
  });

  it('limits the job expense for each month and for the year', () => {
    expect(jobExpense(8_000_000, 1)).toBe(400_000);
    expect(jobExpense(10_000_000, 1)).toBe(500_000);
    expect(jobExpense(11_000_000, 1)).toBe(500_000);
    expect(jobExpense(200_000_000, 12)).toBe(6_000_000);
  });

  it('raises the pension limit in March and keeps health at its own', () => {
    expect([1, 2, 3, 12].map(pensionTo)).toEqual([10_042_300, 10_042_300, 10_547_400, 10_547_400]);
    const pays = [2, 3].map(month => monthOf(15_000_000, month, JAKARTA).worker);
    expect(pays.map(({ pension }) => pension)).toEqual([100_423, 105_474]);
    expect(pays.map(({ health }) => health)).toEqual([120_000, 120_000]);
    expect(pays[0]!.oldAge).toBe(300_000);
  });

  it('takes the local minimum wage as the least for health only', () => {
    const { worker } = monthOf(4_000_000, 6, JAKARTA);
    expect(worker.health).toBeCloseTo(53_967.61, 6);
    expect(worker.oldAge).toBe(80_000);
    expect(monthOf(4_000_000, 6, { ...JAKARTA, floor: 2_200_000 }).worker.health).toBe(40_000);
  });

  it('lets a relief lower the accident premium, and taxable pay with it', () => {
    const full = monthOf(8_000_000, 5, JAKARTA);
    const half = monthOf(8_000_000, 5, { ...JAKARTA, relief: 0.5 });
    expect(half.company.accidents).toBeCloseTo(9600, 6);
    expect(full.taxedGross - half.taxedGross).toBeCloseTo(9600, 6);
    expect(() => monthOf(8_000_000, 5, { ...JAKARTA, accidents: 0.02 })).toThrow('accident');
  });

  it('rounds taxable income down to thousands', () => {
    expect(taxableOf(100_358_400 + 546, 2_880_000)).toBe(38_460_000);
    expect(taxableOf(100_358_400 + 548, 2_880_000)).toBe(38_461_000);
    expect(taxableOf(50_000_000, 0)).toBe(0);
  });

  it('taxes holiday pay without contributions, and settles the year in December', () => {
    const tax = annualTax(year(8_000_000), JAKARTA, 8_000_000);
    // The job expense reaches Rp5,417,920, still below its limit.
    expect(tax - 1_923_000).toBeCloseTo(0.05 * 7_600_000, 6);
    expect(
      decemberTax(
        tax,
        Array.from({ length: 11 }, () => 200_000),
      ),
    ).toBeCloseTo(103_000, 6);
    expect(() => annualTax([8_000_000], JAKARTA)).toThrow('whole years');
  });
});
