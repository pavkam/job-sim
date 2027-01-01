import { describe, expect, it } from 'vitest';
import { beginBankCapital } from './bankCapital';

const terms = {
  credit: 1,
  riskPerLoan: 1,
  profitPerLoan: 0.012,
  yearlyLoss: 0.12,
  legalRatio: 0.08,
  gapMonths: 12,
};

describe('how banks restore their capital', () => {
  it('does nothing without losses, even below the usual capital floor', () => {
    for (const ratio of [0.05, 0.12]) {
      const bank = beginBankCapital(terms, ratio);
      for (let m = 0; m < 36; m++) {
        expect(bank.step(0, 0.5, 0)).toEqual({
          lending: 1,
          capital: ratio,
          kept: 0,
          paidIn: 0,
          rescue: 0,
          lost: 0,
          onLoans: 0,
        });
      }
    }
  });
  it('keeps profits before cutting lending and restores capacity as profits accumulate', () => {
    const small = beginBankCapital(terms, 0.12);
    const large = beginBankCapital(terms, 0.12);
    expect(small.step(0, 0.5, 0.005).lending).toBe(1);
    const hit = large.step(0, 0.5, 0.03);
    expect(hit.lending).toBeLessThan(1);
    expect(hit.kept).toBeCloseTo(0.001, 14);
    let next = hit;
    for (let i = 0; i < 240; i++) {
      next = large.step(0, 0.5, 0);
    }
    expect(next.lending).toBeCloseTo(1, 6);
    expect(next.capital).toBeCloseTo(0.12, 6);
    expect(next.paidIn).toBe(0);
  });
  it('sets aside the loss only once and releases it on recovery, while closed companies never return', () => {
    const bank = beginBankCapital(terms, 0.12);
    const first = bank.step(0.02, 0.5, 0.004);
    expect(first.lost).toBeCloseTo(0.0142, 14);
    expect(bank.step(0.02, 0.5, 0).lost).toBeCloseTo(0.0002, 14);
    expect(bank.step(0, 0.5, 0).lost).toBeCloseTo(-0.01, 14);
  });
  it('reconciles profit, capital, losses and state support even if every loan fails', () => {
    const bank = beginBankCapital(terms, 0.12);
    let before = bank.target;
    let paid = 0;
    for (const failed of [0.09, 0.03, 1, 0, -0.01]) {
      const now = bank.step(0, 0.5, failed);
      expect(now.capital).toBeCloseTo(before + now.kept - now.lost + now.rescue, 14);
      expect(now.capital + 1e-14).toBeGreaterThanOrEqual(terms.legalRatio * now.lending);
      expect(now.lending).toBeGreaterThanOrEqual(0);
      expect(now.lending).toBeLessThanOrEqual(1);
      expect(now.paidIn).toBeCloseTo(paid + now.rescue, 14);
      before = now.capital;
      paid = now.paidIn;
    }
    expect(paid).toBeGreaterThan(0);
    expect(() => beginBankCapital({ ...terms, gapMonths: 0 }, 0.12)).toThrow('month');
  });
});
