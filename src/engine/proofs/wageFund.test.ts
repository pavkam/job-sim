/** A fund that pays wages first: docs/model/wage-fund.md. */
import { describe, expect, it } from 'vitest';
import type { Rank } from '../model/estate';
import { advanceFor, inHandBy, settleWithFund, type FundRule } from '../model/wageFund';

const estate = (worth: number, staff: Rank, lender: Rank, estatePaysAfter?: number) => ({
  pools: [{ id: 'free', worth }],
  workers: { id: 'workers', owed: 20, ranks: { free: staff } },
  others: [{ id: 'lender', owed: 100, ranks: { free: lender } }],
  estatePaysAfter,
});
const twelve = { advanced: 12, month: 2, recovers: 'in their place' } as const;
const RULE: FundRule = {
  payer: 'employers',
  events: ['bankruptcy'],
  covers: [
    {
      kinds: ['wages for work done', 'wages through the notice'],
      monthsAtMost: 3,
      monthlyAtMost: 4,
    },
    { kinds: ['severance'], totalAtMost: 5 },
  ],
  askWithin: 2,
  paysAfter: 3,
  recovers: 'in their place',
};
const ask = { event: 'bankruptcy', askedAfter: 1 };

describe('a fund that pays wages first', () => {
  it('moves the loss of the example and doesn’t undo it', () => {
    const staffFirst = settleWithFund(estate(60, 1, 2), twelve);
    expect(staffFirst).toMatchObject({
      fund: { paid: 12, gotBack: 12, cost: 0 },
      workersLose: 0,
      othersLose: { lender: 60 },
    });
    const lenderFirst = settleWithFund(estate(60, 2, 1), twelve);
    expect(lenderFirst).toMatchObject({
      fund: { paid: 12, gotBack: 0, cost: 12 },
      workersLose: 8,
      othersLose: { lender: 40 },
    });
  });

  // Accounting: whatever the fund pays and may ask back, all losses are what is owed less what is there.
  it('never makes the things worth more or pays a dollar twice', () => {
    for (const worth of [0, 10, 60, 130]) {
      for (const advanced of [0, 5, 12, 20]) {
        for (const recovers of ['in their place', 'nothing', { ranks: { free: 9 } }] as const) {
          for (const [staff, lender] of [
            [1, 2],
            [2, 1],
            [1, 1],
          ] as const) {
            const { toWorkers, fund, workersLose, othersLose, left } = settleWithFund(
              estate(worth, staff, lender),
              { advanced, month: 1, recovers },
            );
            expect(fund.cost + workersLose + othersLose.lender!).toBeCloseTo(
              120 - (worth - left),
              9,
            );
            expect(toWorkers.reduce((sum, one) => sum + one.amount, 0) + workersLose).toBeCloseTo(
              20,
              9,
            );
          }
        }
      }
    }
  });

  it('shares a part that comes back between the fund and the workers', () => {
    expect(settleWithFund(estate(10, 1, 2), twelve)).toMatchObject({
      fund: { gotBack: 6, cost: 6 },
      workersLose: 4,
      othersLose: { lender: 100 },
    });
  });

  it('counts money only from the month on which it comes, and never on an unknown day', () => {
    const { toWorkers } = settleWithFund(estate(60, 1, 2, 24), twelve);
    expect([1, 2, 23, 24].map(month => inHandBy(toWorkers, month).there)).toEqual([0, 12, 12, 20]);
    const unknown = settleWithFund(estate(60, 1, 2), { ...twelve, month: 'unknown' });
    expect(inHandBy(unknown.toWorkers, 120)).toEqual({ there: 0, someday: 20 });
  });

  it('pays within each limit, and a claim once', () => {
    const wages = { kind: 'wages for work done', owed: 10, months: 2 } as const;
    const notice = { kind: 'wages through the notice', owed: 9, months: 3 } as const;
    const severance = { kind: 'severance', owed: 8, months: 2 } as const;
    // Two months at 4, one month of the notice at 3, and severance up to 5.
    expect(advanceFor(RULE, [wages, notice, severance], ask)).toEqual({
      is: 'paid',
      byKind: { 'wages for work done': 8, 'wages through the notice': 3, severance: 5 },
      sum: 16,
      month: 4,
    });
    expect(advanceFor({ ...RULE, paysAfter: undefined }, [wages], ask)).toMatchObject({
      month: 'unknown',
    });
    expect(
      advanceFor(RULE, [{ kind: 'pay instead of notice', owed: 3, months: 1 }], ask),
    ).toMatchObject({ is: 'not paid' });
    const twice = { ...RULE, covers: [...RULE.covers, { kinds: ['severance'] as const }] };
    expect(advanceFor(twice, [severance], ask)).toMatchObject({ sum: 8 });
  });

  it('keeps one-off awards under a cash limit and never guesses a missing duration', () => {
    const award = { kind: 'severance', owed: 8, months: 0 } as const;
    expect(advanceFor(RULE, [award], ask)).toMatchObject({ is: 'paid', sum: 5 });
    expect(advanceFor(RULE, [{ ...award, kind: 'wages for work done' }], ask).is).toBe('unknown');
    const withExtra = {
      ...RULE,
      covers: [...RULE.covers, { kinds: ['severance'] as const, totalAtMost: 'unknown' as const }],
    };
    expect(advanceFor(withExtra, [{ ...award, owed: 5 }], ask)).toMatchObject({
      is: 'paid',
      sum: 5,
    });
  });

  it('rejects negative or missing money and dates before the event', () => {
    for (const bad of [-1, NaN, Infinity]) {
      expect(() => advanceFor(RULE, [{ kind: 'severance', owed: bad, months: 2 }], ask)).toThrow();
      expect(() => advanceFor(RULE, [], { ...ask, askedAfter: bad })).toThrow();
      expect(() => settleWithFund(estate(60, 1, 2), { ...twelve, month: bad })).toThrow();
    }
  });

  it('leaves the whole claim to the workers after a refusal', () => {
    for (const no of [
      { ...ask, askedAfter: 3 },
      { ...ask, event: 'sale' },
      { ...ask, refused: 'A manager' },
    ]) {
      expect(advanceFor(RULE, [{ kind: 'severance', owed: 8, months: 2 }], no).is).toBe('not paid');
    }
    const alone = settleWithFund(estate(10, 1, 2), { ...twelve, advanced: 0 });
    expect(alone).toMatchObject({ fund: { paid: 0, gotBack: 0, cost: 0 }, workersLose: 10 });
    expect(alone.toWorkers).toEqual([{ from: 'the estate', amount: 10, month: 'unknown' }]);
  });
});
