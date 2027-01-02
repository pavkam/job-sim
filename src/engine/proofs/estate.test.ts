/** Sharing out a fixed estate: docs/model/estate.md. */
import { describe, expect, it } from 'vitest';
import {
  boundsOf,
  rankOn,
  settle,
  shareOut,
  type EstateClaim,
  type Rank,
  type RankByLaw,
} from '../model/estate';
import { lossesOf } from '../model/leftUnpaid';

const free = (worth: number) => [{ id: 'free', worth }];
const claim = (id: string, owed: number, rank: Rank): EstateClaim => ({
  id,
  owed,
  ranks: { free: rank },
});
const both = (staff: Rank, lender: Rank) => [
  claim('staff', 20, staff),
  claim('lender', 100, lender),
];

describe('sharing out what a failed company has', () => {
  it('gives the three orders of the example', () => {
    expect(shareOut(free(60), both(1, 2)).paid).toEqual({ staff: 20, lender: 40 });
    expect(shareOut(free(60), both(2, 1)).paid).toEqual({ staff: 0, lender: 60 });
    const alike = shareOut(free(60), both(1, 1)).paid;
    expect(alike.staff).toBeCloseTo(10, 9);
    expect(alike.lender).toBeCloseTo(50, 9);
  });

  // Accounting: what is there is paid out or left, and what is owed is paid or open.
  it('pays out every dollar once', () => {
    for (const worth of [0, 30, 60, 120, 200]) {
      for (const ranks of [
        [1, 2],
        [2, 1],
        [1, 1],
      ] as const) {
        const { paid, open, left } = shareOut(
          [{ id: 'building', worth: 40 }, ...free(worth)],
          [
            { id: 'lender', owed: 100, ranks: { building: 0, free: ranks[1] } },
            claim('staff', 20, ranks[0]),
            claim('costs', 5, 0),
          ],
        );
        const sum = (of: Readonly<Record<string, number>>) =>
          Object.values(of).reduce((a, b) => a + b, 0);
        expect(sum(paid) + left).toBeCloseTo(worth + 40, 9);
        expect(sum(paid) + sum(open)).toBeCloseTo(125, 9);
      }
    }
  });

  it('pays a pledge from its own things first, and what is over goes to all', () => {
    const claims = [
      { id: 'lender', owed: 30, ranks: { building: 1, free: 2 } },
      claim('staff', 20, 1),
    ];
    expect(shareOut([{ id: 'building', worth: 40 }, ...free(5)], claims)).toEqual({
      paid: { lender: 30, staff: 15 },
      open: { lender: 0, staff: 5 },
      left: 0,
    });
  });

  it('gives the least and the most where a rank is unknown, and refuses one answer', () => {
    expect(() => shareOut(free(60), both('unknown', 1))).toThrow('bounds');
    expect(boundsOf(free(60), both('unknown', 1))).toEqual({
      staff: { least: 0, most: 20 },
      lender: { least: 40, most: 60 },
    });
    // Costs that are known to come first get all of theirs in every order.
    const costs = claim('costs', 10, 0);
    expect(boundsOf(free(60), [costs, ...both('unknown', 'unknown')], ['costs'])).toEqual({
      costs: { least: 10, most: 10 },
      staff: { least: 0, most: 20 },
      lender: { least: 30, most: 50 },
    });
    expect(boundsOf(free(60), both(1, 2)).staff).toEqual({ least: 20, most: 20 });
  });

  it('finds an end that needs a place in the middle', () => {
    // The third claim gets most when the unknown one takes from the first two's building only what the second would have had.
    const pools = [{ id: 'building', worth: 20 }, ...free(10)];
    const claims: EstateClaim[] = [
      { id: 'third', owed: 20, ranks: { building: 1, free: 2 } },
      { id: 'second', owed: 10, ranks: { building: 2 } },
      { id: 'unknown', owed: 10, ranks: { building: 'unknown', free: 1 } },
    ];
    const bounds = boundsOf(pools, claims);
    for (const rank of [0, 1, 1.5, 2, 3]) {
      const { paid } = shareOut(
        pools,
        claims.map(one =>
          one.id === 'unknown' ? { ...one, ranks: { building: rank, free: 1 } } : one,
        ),
      );
      for (const [id, value] of Object.entries(paid)) {
        expect(value, id).toBeGreaterThanOrEqual(bounds[id]!.least - 1e-9);
        expect(value, id).toBeLessThanOrEqual(bounds[id]!.most + 1e-9);
      }
    }
  });

  it('takes the rank of the day, and none where nobody looked it up', () => {
    const laws: RankByLaw[] = [
      {
        iso3: 'XXX',
        claim: 'wages',
        class: 'ordinary',
        from: '2000-01-01',
        until: '2026-07-31',
        where: 'made up',
      },
      { iso3: 'XXX', claim: 'wages', class: 'preferred', from: '2026-08-01', where: 'made up' },
    ];
    expect([
      rankOn(laws, 'XXX', 'wages', '2026-07-31'),
      rankOn(laws, 'XXX', 'wages', '2026-08-01'),
    ]).toEqual([3, 2]);
    expect(rankOn(laws, 'XXX', 'severance', '2026-08-01')).toBe('unknown');
    expect(rankOn(laws, 'XXX', 'wages', '1999-01-01')).toBe('unknown');
    expect(() => rankOn([...laws, laws[1]!], 'XXX', 'wages', '2026-08-01')).toThrow('two ranks');
  });

  it('counts money that is left once, and a sale takes the workers’ claims along', () => {
    const estate = { reserves: 10, pools: free(50), claims: both(1, 2), goWithStaff: ['staff'] };
    expect(settle('closes', estate)).toMatchObject({
      paid: { staff: 20, lender: 40 },
      takenOver: 0,
    });
    const sold = settle('a new owner runs it on', estate);
    expect(sold).toMatchObject({ paid: { lender: 60 }, takenOver: 20 });
    expect(sold.paid).not.toHaveProperty('staff');
  });

  // What lenders are seen to get back is after the others already. The old rule keeps it, whoever comes first.
  it('leaves the measured recovery of loans on its own basis', () => {
    const owed = { closed: 100, staff: 20, landlord: 0 };
    expect(lossesOf(owed, 0.4, 'staff').lenders).toBeCloseTo(
      lossesOf(owed, 0.4, 'lenders').lenders,
      9,
    );
  });
});
