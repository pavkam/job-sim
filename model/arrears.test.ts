/** Made-up cases at the edges of the rules. */
import { describe, expect, it } from 'vitest';
import {
  beforeWholeClaim,
  daysBehind,
  mayClaimOverdue,
  mayFile,
  monthsOfWeeks,
  monthsToSaleBy,
  requestStopsSale,
  type ClaimCase,
} from '../src/engine/model/arrears';
import { SPANISH_CLAIM, STEP_TIMES, US_FILING } from './arrears';
import { tablesOfModel } from './rows';

const filing = {
  daysBehind: US_FILING.daysBehind.value,
  daysBeforeSale: US_FILING.daysBeforeSale.value,
};
const half = ({ share, months }: (typeof SPANISH_CLAIM)['firstHalf']) => ({
  share: share.value,
  months: months.value,
});
const claim = {
  overdueMonths: SPANISH_CLAIM.overdueMonths.value,
  firstHalf: half(SPANISH_CLAIM.firstHalf),
  secondHalf: half(SPANISH_CLAIM.secondHalf),
};

describe('the first filing in the United States', () => {
  // Due on 1 January 2026: 1 May is 120 days later.
  const one = { unpaid: ['2026-01-01'], on: '2026-05-02' };
  it('needs more than 120 days, and four missed payments are fewer', () => {
    expect(daysBehind(one.unpaid, '2026-05-01')).toBe(120);
    expect([mayFile({ ...one, on: '2026-05-01' }, filing), mayFile(one, filing)]).toEqual([
      false,
      true,
    ]);
    const four = ['2026-01-01', '2026-02-01', '2026-03-01', '2026-04-01'];
    expect(mayFile({ unpaid: four, on: '2026-04-02' }, filing)).toBe(false);
  });
  it('counts from the oldest payment that is still unpaid', () => {
    expect(mayFile({ ...one, unpaid: ['2026-02-01', '2026-03-01'] }, filing)).toBe(false);
    expect(mayFile({ ...one, unpaid: [] }, filing)).toBe(false);
  });
  it('counts as the official examples of the regulation do', () => {
    // Supplement I, comment 31 (delinquency): due on the first, 30 days behind on 31 January. Paid on 3 February, the count moves on.
    expect(daysBehind(['2026-01-01'], '2026-01-31')).toBe(30);
    expect(daysBehind(['2026-02-01'], '2026-02-04')).toBe(3);
  });
  it('has exceptions both ways', () => {
    const early = { unpaid: ['2026-01-01'], on: '2026-02-01' };
    expect(mayFile({ ...early, otherGround: 'sold against the contract' }, filing)).toBe(true);
    expect(mayFile({ ...early, otherGround: 'joins another lender' }, filing)).toBe(true);
    expect(mayFile({ ...one, requestOpen: true }, filing)).toBe(false);
    expect(mayFile({ ...one, requestOpen: true, smallServicer: true }, filing)).toBe(true);
    expect(mayFile({ ...one, keepsToPlan: true, smallServicer: true }, filing)).toBe(false);
    expect(mayFile({ unpaid: ['2026-01-01'], on: '2026-05-01', smallServicer: true }, filing)).toBe(
      false,
    );
  });
  it('a complete request stops the sale if it comes more than 37 days before', () => {
    const late = {
      filed: '2026-05-02',
      requested: '2026-08-24',
      sale: '2026-09-30',
      decided: false,
    };
    expect(requestStopsSale(late, filing)).toBe(false);
    expect(requestStopsSale({ ...late, requested: '2026-08-23' }, filing)).toBe(true);
    expect(requestStopsSale({ ...late, requested: '2026-08-23', decided: true }, filing)).toBe(
      false,
    );
  });
});

describe('a claim in Spain', () => {
  const one: ClaimCase = {
    lent: 200_000,
    overdue: 3000,
    instalments: 3,
    monthsEach: 1,
    stoppedAt: 60,
    term: 360,
    demanded: '2026-01-31',
    on: '2026-02-28',
  };
  it('for the overdue part needs three months, in whatever instalments', () => {
    expect(mayClaimOverdue(one, claim)).toBe(true);
    expect(mayClaimOverdue({ ...one, instalments: 2 }, claim)).toBe(false);
    expect(mayClaimOverdue({ ...one, instalments: 1, monthsEach: 3 }, claim)).toBe(true);
    expect(beforeWholeClaim(one, claim)).toEqual(['too little is overdue']);
  });
  it('for the whole loan needs 3% or 12 months in the first half, 7% or 15 in the second', () => {
    expect(beforeWholeClaim({ ...one, overdue: 6000 }, claim)).toEqual([]);
    expect(beforeWholeClaim({ ...one, overdue: 5999 }, claim)).toHaveLength(1);
    expect(beforeWholeClaim({ ...one, overdue: 100, instalments: 12 }, claim)).toEqual([]);
    expect(
      beforeWholeClaim({ ...one, overdue: 100, instalments: 4, monthsEach: 3 }, claim),
    ).toEqual([]);
    const late = { ...one, stoppedAt: 181 };
    expect(beforeWholeClaim({ ...late, overdue: 13_999, instalments: 14 }, claim)).toHaveLength(1);
    expect(beforeWholeClaim({ ...late, overdue: 14_000, instalments: 14 }, claim)).toEqual([]);
    expect(beforeWholeClaim({ ...late, overdue: 100, instalments: 15 }, claim)).toEqual([]);
    expect(beforeWholeClaim({ ...one, stoppedAt: 180, overdue: 6000 }, claim)[0]).toMatch(
      /^unclear/,
    );
  });
  it('and a demand with a month to pay, and arrears that are still there', () => {
    const due = { ...one, overdue: 6000 };
    expect(beforeWholeClaim({ ...due, demanded: undefined }, claim)).toEqual([
      'no demand with a month to pay',
    ]);
    expect(beforeWholeClaim({ ...due, on: '2026-02-27' }, claim)).toEqual([
      'the month to pay is not over',
    ]);
    expect(beforeWholeClaim({ ...due, overdue: 0, instalments: 0 }, claim)).toEqual([
      'nothing is overdue',
    ]);
  });
});

describe('how long it took', () => {
  it('England and Wales: 11.29 months in the second quarter of 2026 and 11.96 in the third', () => {
    const counted = STEP_TIMES.filter(({ kind }) => kind === 'counted');
    expect(counted.map(({ months, when, place }) => [months!.value, when, place])).toEqual([
      [11.29, 'April to June 2026', 'England and Wales'],
      [11.96, 'July to September 2026', 'England and Wales'],
    ]);
    expect(monthsOfWeeks(49.1)).toBeCloseTo(11.29, 2);
    expect(monthsOfWeeks(52)).toBeCloseTo(11.96, 2);
    const stored = tablesOfModel().facts.filter(
      ({ cells }) => cells.indicator === 'home_sale_months',
    );
    expect(stored.map(({ cells }) => [cells.iso3, Number(cells.value)])).toEqual([['GBR', 11.29]]);
  });
  it('no rule, notice, court case or auction gives the months from the first missed payment to the sale', () => {
    for (const { months, ...step } of STEP_TIMES) {
      expect(
        monthsToSaleBy({ ...step, ...(months && { months: months.value }) }),
        step.id,
      ).toBeUndefined();
    }
    const whole = {
      id: 'a',
      iso3: 'AAA',
      place: 'A',
      from: 'first missed payment',
      to: 'sale',
      months: 20,
    } as const;
    expect(monthsToSaleBy({ ...whole, kind: 'counted' })).toBe(20);
    expect(monthsToSaleBy({ ...whole, kind: 'rule' })).toBeUndefined();
  });
});
