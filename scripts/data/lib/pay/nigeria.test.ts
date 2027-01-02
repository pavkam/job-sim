import { describe, expect, it } from 'vitest';
import { nigeria } from '../../../../model/countries/nigeria.ts';
import { BOTH_SIDES, coverageOf, NIGERIA, pensionOn, rentRelief, taxOn } from './nigeria.ts';

const PAY = 12 * 300_000;

describe('pay in Nigeria in 2026', () => {
  it('gives ₦386,160 of tax on ₦300,000 a month, and ₦342,960 with rent', () => {
    const { worker, company } = pensionOn(PAY, 'both');
    expect(worker).toBeCloseTo(288_000, 6);
    expect(company).toBeCloseTo(360_000, 6);
    expect(taxOn(PAY, worker)).toBeCloseTo(386_160, 6);
    expect(taxOn(PAY, worker, { paid: 1_200_000, proven: true })).toBeCloseTo(342_960, 6);
  });

  it('splits the 18% of the model and adds nothing to it', () => {
    const { worker, company } = pensionOn(100, 'both');
    expect(worker + company).toBeCloseTo(100 * BOTH_SIDES, 9);
    expect(JSON.stringify(nigeria)).toContain(String(BOTH_SIDES));
  });

  it('asks 20% of an employer that pays alone, and deducts nothing for the worker', () => {
    expect(pensionOn(PAY, 'company alone')).toEqual({ worker: 0, company: 720_000 });
    expect(pensionOn(PAY, 'nobody')).toEqual({ worker: 0, company: 0 });
  });

  it('frees the minimum wage by gross pay, apart from the free band', () => {
    expect(taxOn(840_000, 0)).toBe(0);
    expect(taxOn(840_001, 0)).toBeCloseTo(0.15 * 40_001, 6);
    expect(taxOn(860_000, 0.08 * 860_000)).toBe(0);
  });

  it('gives rent relief only with proof, up to ₦500,000', () => {
    expect(rentRelief({ paid: 1_200_000, proven: true })).toBe(240_000);
    expect(rentRelief({ paid: 1_200_000, proven: false })).toBe(0);
    expect(rentRelief({ paid: 9_000_000, proven: true })).toBe(500_000);
  });

  it('climbs through all bands', () => {
    expect(
      [800_000, 3_000_000, 12_000_000, 25_000_000, 50_000_000, 60_000_000].map(pay =>
        Math.round(taxOn(pay, 0)),
      ),
    ).toEqual([0, 330_000, 1_950_000, 4_680_000, 10_430_000, 12_930_000]);
  });

  it('leaves firms with 3 to 14 employees open', () => {
    expect([1, 2, 3, 14, 15].map(coverageOf)).toEqual([
      'may join',
      'may join',
      'unresolved',
      'unresolved',
      'covered',
    ]);
    expect(NIGERIA.missing[0]).toContain('3 to 14');
  });
});
