import { describe, expect, it } from 'vitest';
import {
  billOn,
  firstDay,
  type AssessmentRound,
  type Bill,
  type DatedHome,
} from './homeAssessment';
import { beginHomeTax, type DatedHomeTax } from './homeTax';
import { normalTaxation } from './taxation';

/** Made up prices: 100 in 2021, 120 in 2025 and 108 from 2027 on. Land stands still. */
const prices = (day: string, of: 'home' | 'land'): number =>
  of === 'land' ? 50 : day < '2025' ? 100 : day < '2027' ? 120 : 108;
const prior = { base: 1000, rate: 0.01, priceDay: '2021-11-01' };
const round: AssessmentRound = {
  id: 'new',
  status: 'in force',
  assessed: '2025-11-01',
  notified: '2025-12',
  firstBill: '2026-01-01',
  sets: { by: 'prices', of: 'home' },
};
const bill = (home: DatedHome, day: string): Bill => {
  const found = billOn(home, day, prices);
  if (found.unknown) {
    throw new Error(found.unknown.join());
  }
  return found;
};
const missing = (home: DatedHome, day: string) => billOn(home, day, prices).unknown;

describe('the three answers of home tax to a fall of prices', () => {
  const brings = {
    income: 0,
    social: 0,
    profit: 0,
    consumption: 0,
    property: 100,
    trade: 0,
    other: 0,
  };
  const day = (month: number) => `20${String(26 + Math.ceil(month / 12))}-01-01`;
  it('property 100, homes 60 and a tenth off give -10, 0 and -6', () => {
    expect(normalTaxation({ brings, onPay: 0 }).onHomes(-0.1)).toBeCloseTo(-10, 12);
    const fixed = beginHomeTax('fixed assessment', 100, 60, day);
    expect(fixed.change(-0.1, 1)).toBe(0);
    const current = beginHomeTax('current value', 100, 60, day);
    expect(current.change(-0.1, 1)).toBeCloseTo(-6, 12);
    expect(current.told).toEqual({
      basis: 'current value',
      coverage: 'known',
      property: 100,
      base: 60,
    });
    expect(beginHomeTax('current value', 100, 130, day).told.base).toBe(100);
  });
  it('a reported zero and a missing record both move nothing, and are told apart', () => {
    const [zero, none] = [0, undefined].map(homes =>
      beginHomeTax('current value', 100, homes, day),
    );
    expect(zero!.change(-0.1, 1)).toBeCloseTo(0, 12);
    expect(none!.change(-0.1, 1)).toBeCloseTo(0, 12);
    expect([zero!.told.coverage, none!.told.coverage]).toEqual(['zero', 'missing']);
  });
});

describe('a dated assessment', () => {
  it('leaves the bill alone until its first bill, whatever the value and the notice say', () => {
    const home = { prior, rounds: [round] };
    for (const day of ['2025-11-01', '2025-12-15', '2025-12-31']) {
      expect(bill(home, day).amount, day).toBeCloseTo(10, 12);
      expect(bill(home, day).round, day).toBeUndefined();
    }
    expect(bill(home, '2026-01-01')).toMatchObject({ round: 'new', rate: 0.01 });
    expect(bill(home, '2026-01-01').amount).toBeCloseTo(12, 12);
    // Prices fall in 2027. This assessment stays.
    expect(bill(home, '2029').amount).toBeCloseTo(12, 12);
  });
  it('an index moves the old value, not the prices that it goes by', () => {
    const indexed: AssessmentRound = {
      id: 'index',
      status: 'in force',
      assessed: '2024',
      firstBill: '2025',
      sets: { by: 'index', factor: 1.05 },
    };
    const home = { prior, rounds: [indexed, round] };
    expect(bill(home, '2025').base).toBeCloseTo(1050, 9);
    expect(bill(home, '2026').base).toBeCloseTo(1050 * 1.2, 9);
  });
  it('caps a rise and never a fall, phases a rise in, and holds a ceiling', () => {
    expect(bill({ prior, rounds: [round], mostRise: 0.05 }, '2026').base).toBeCloseTo(1050, 9);
    const phased = { prior, rounds: [round], phases: [1 / 3, 2 / 3] };
    expect(['2026', '2027', '2028'].map(day => Math.round(bill(phased, day).base))).toEqual([
      1067, 1133, 1200,
    ]);
    const lower = { ...round, sets: { by: 'value', value: 700 } } as const;
    expect(bill({ prior, rounds: [lower], mostRise: 0.05, phases: [0] }, '2026').base).toBe(700);
    expect(bill({ prior, rounds: [round], ceiling: 11 }, '2026').amount).toBe(11);
  });
  it('a correction counts from what held before the value that it corrects', () => {
    const provisional: AssessmentRound = {
      ...round,
      status: 'provisional',
      sets: { by: 'value', value: 1300 },
    };
    const final: AssessmentRound = {
      id: 'final',
      status: 'in force',
      corrects: 'new',
      assessed: '2025-11-01',
      firstBill: '2027-06',
      sets: { by: 'value', value: 1200 },
    };
    const home = { prior, rounds: [final, provisional], mostRise: 0.25 };
    expect(bill(home, '2027-05-31')).toMatchObject({ provisional: true, base: 1250 });
    expect(bill(home, '2027-06').provisional).toBeUndefined();
    expect(bill(home, '2027-06').base).toBe(1200);
    const between: AssessmentRound = { ...round, id: 'between', firstBill: '2027' };
    expect(missing({ prior, rounds: [provisional, between, final] }, '2028')).toEqual([
      'bill after final corrects new',
    ]);
  });
  it('a missing date or number is unknown and never a zero', () => {
    const { id, status, sets } = round;
    const undated: AssessmentRound = {
      id,
      status,
      sets,
      assessed: '2025-11-01',
      notified: '2025-12',
    };
    expect(missing({ prior, rounds: [undated] }, '2026')).toEqual(['first bill of new']);
    // Before the value or the notice, it can't have been on a bill.
    expect(bill({ prior, rounds: [undated] }, '2025-10').amount).toBeCloseTo(10, 12);
    const unvalued: AssessmentRound = { id, status, sets, firstBill: '2026' };
    expect(missing({ prior, rounds: [unvalued] }, '2026')).toEqual(['assessment date of new']);
    expect(missing({ prior: { base: 1, rate: 1 }, rounds: [round] }, '2026')).toHaveLength(1);
    const index = { ...round, sets: { by: 'index' } } as const;
    expect(missing({ prior, rounds: [index] }, '2026')).toEqual(['factor of new']);
  });
  it('names what is only planned, and counts it when asked', () => {
    const planned = { ...round, status: 'planned' } as const;
    expect(bill({ prior, rounds: [planned] }, '2026')).toMatchObject({
      amount: 10,
      planned: ['new'],
    });
    expect(bill({ prior, rounds: [planned], withPlanned: true }, '2026').amount).toBeCloseTo(12, 9);
  });
  it('refuses dates and records that can’t be', () => {
    expect([firstDay('2029'), firstDay('2017-07'), firstDay('2025-11-01')]).toEqual([
      '2029-01-01',
      '2017-07-01',
      '2025-11-01',
    ]);
    for (const day of ['2025-02-30', '2025-13', '25', 'soon']) {
      expect(() => firstDay(day), day).toThrow();
    }
    for (const wrong of [
      { ...round, firstBill: '2024' },
      { ...round, corrects: 'nobody' },
      { ...round, rate: -1 },
    ]) {
      expect(() => bill({ prior, rounds: [wrong] }, '2026')).toThrow();
    }
    expect(() => bill({ prior, rounds: [round, round] }, '2026')).toThrow();
  });
});

describe('a dated assessment in a run', () => {
  const dayOf = (month: number): string =>
    new Date(Date.UTC(2027, month - 1, 1)).toISOString().slice(0, 10);
  const rule: DatedHomeTax = {
    covers: 0.5,
    evidence: 'Made up for this test',
    home: {
      prior: { ...prior, priceDay: '2026-12-01' },
      rounds: [{ ...round, assessed: '2027-11-01', firstBill: '2028-01-01' }],
    },
  };
  /** Prices fall by 1% a month. */
  const run = (given: DatedHomeTax, months: number) => {
    const tax = beginHomeTax(given, 100, 60, dayOf);
    return Array.from({ length: months }, (_, m) => tax.change(-(m + 1) / 100, m + 1));
  };
  it('moves its part of the receipts in the month of the first bill, by the price of the valuation day', () => {
    const changes = run(rule, 14);
    expect(changes.slice(0, 12).every(change => Math.abs(change) < 1e-12)).toBe(true);
    expect(changes[12]).toBeCloseTo(-60 * 0.5 * 0.11, 10);
    expect(changes[13]).toBe(changes[12]);
  });
  it('uses separate land levels even as home prices fall and never substitutes the home index', () => {
    const land = {
      ...rule,
      home: {
        ...rule.home,
        rounds: rule.home.rounds.map(r => ({
          ...r,
          sets: { by: 'prices' as const, of: 'land' as const },
        })),
      },
    };
    expect(() => run(land, 13)).toThrow('land prices');
    const changed = (price: number) =>
      run({ ...land, landPrices: { '2026-12-01': 100, '2027-11-01': price } }, 13)[12];
    expect(changed(100)).toBeCloseTo(0, 10);
    expect(changed(110)).toBeCloseTo(3, 10);
    expect(() => changed(NaN)).toThrow('land prices');
    expect(() => changed(-1)).toThrow('land prices');
  });
  it('asks for prices before the run, for the evidence and for a word on plans', () => {
    const early = { ...rule.home, prior };
    expect(() => run({ ...rule, home: early }, 13)).toThrow('home prices');
    const pricesBefore = { '2021-11-01': 0.89 };
    expect(run({ ...rule, home: early, pricesBefore }, 13)[12]).toBeCloseTo(0, 10);
    expect(() => run({ ...rule, evidence: ' ' }, 1)).toThrow('evidence');
    const rounds = rule.home.rounds.map(one => ({ ...one, status: 'planned' as const }));
    expect(() => run({ ...rule, home: { ...rule.home, rounds } }, 13)).toThrow('planned');
    expect(
      run({ ...rule, home: { ...rule.home, rounds, withPlanned: true } }, 13)[12],
    ).toBeLessThan(0);
  });
});
