/** Dated rules of six countries: docs/model/claim-examples.md. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { tablesOfModel } from '../../../model/rows';
import {
  claimsOn,
  FREE,
  fundOn,
  PLEDGED,
  PLEDGE_RANKS,
  type ClaimExample,
} from '../model/claimRules';
import { boundsOf, shareOut } from '../model/estate';
import { advanceFor } from '../model/wageFund';

const { countries } = JSON.parse(readFileSync('model/employeeClaimExamples.json', 'utf8')) as {
  countries: ClaimExample[];
};
const of = (iso3: string) => countries.find(one => one.iso3 === iso3);
const TODAY = '2027-01-02';
const WAGES = { kind: 'wages for work done', owed: 12_000, months: 4 } as const;
const SEVERANCE = { kind: 'severance', owed: 10_000, months: 3 } as const;
const pools = [
  { id: PLEDGED, worth: 20_000 },
  { id: FREE, worth: 10_000 },
];
const lender = { id: 'lender', owed: 40_000, ranks: PLEDGE_RANKS };

describe('dated rules for the claims of workers', () => {
  it('names a source that we have for everything that is used', () => {
    const known = new Set(tablesOfModel().sources.map(({ cells }) => cells.source_id));
    for (const { iso3, ranks, fund, currency } of countries) {
      expect(currency, iso3).toMatch(/^[A-Z]{3}$/);
      for (const rank of ranks) {
        expect(rank.where, iso3).not.toBe('');
        if (rank.class !== 'unclassified') {
          expect(known, iso3).toContain(rank.source);
          expect(rank.from, iso3).toMatch(/^20\d\d-\d\d-\d\d$/);
        }
        if (rank.upTo !== undefined) {
          expect(known, iso3).toContain(rank.amountSource);
        }
      }
      if (fund) {
        expect(known, iso3).toContain(fund.source);
        expect(fund.from, iso3).toMatch(/^20\d\d-\d\d-\d\d$/);
      }
    }
    expect(countries.map(({ iso3 }) => iso3).toSorted()).toEqual([
      'CAN',
      'DEU',
      'KOR',
      'MLT',
      'PRT',
      'USA',
    ]);
  });

  it('leaves German severance to the estate, in the ordinary rank, and the fund pays none of it', () => {
    const claims = claimsOn(of('DEU'), TODAY, [SEVERANCE], 1);
    expect(claims).toEqual([{ id: 'severance', owed: 10_000, ranks: { [FREE]: 3 } }]);
    const { paid } = shareOut(pools, [...claims, lender]);
    // The lender has 20,000 from the building. What is open shares the free things: 10,000 against 20,000.
    expect(paid.severance).toBeCloseTo(10_000 / 3, 6);
    const fund = fundOn(of('DEU'), TODAY);
    const ask = { event: 'proceeding opened', askedAfter: 1 };
    expect('covers' in fund && advanceFor(fund, [SEVERANCE], ask)).toMatchObject({
      is: 'not paid',
    });
    expect('covers' in fund && advanceFor(fund, [WAGES], ask)).toMatchObject({ is: 'unknown' });
    expect('covers' in fund && advanceFor(fund, [WAGES], { ...ask, askedAfter: 3 })).toMatchObject({
      is: 'not paid',
      why: 'Asked too late',
    });
  });

  it('gives an American worker one limit for wages and severance, for two workers twice', () => {
    const claims = claimsOn(
      of('USA'),
      TODAY,
      [
        { ...WAGES, earnedInWindow: WAGES.owed },
        { ...SEVERANCE, earnedInWindow: SEVERANCE.owed },
      ],
      2,
    );
    expect(claims.map(({ id, owed }) => [id, owed])).toEqual([
      ['wages for work done', 24_000],
      ['severance', 2 * 5_150],
      ['severance, beyond the limit', 2 * 4_850],
    ]);
    expect(claims.map(({ ranks }) => ranks[FREE])).toEqual([2, 2, 3]);
    for (const day of ['2025-03-31', '2028-04-01']) {
      expect(
        claimsOn(of('USA'), day, [{ ...WAGES, earnedInWindow: WAGES.owed }], 1)[0]!.ranks[FREE],
        day,
      ).toBe('unknown');
    }
  });

  it('reserves the preference for earnings inside the specified window', () => {
    for (const [iso, claim] of [
      ['USA', WAGES],
      ['KOR', SEVERANCE],
    ] as const) {
      expect(claimsOn(of(iso), TODAY, [claim], 1)[0]!.ranks[FREE]).toBe('unknown');
      const [within, other] = claimsOn(of(iso), TODAY, [{ ...claim, earnedInWindow: 2_000 }], 1);
      expect(within!.owed).toBe(2_000);
      expect(other!.owed).toBe(claim.owed - 2_000);
      expect(other!.ranks[FREE]).toBe(iso === 'USA' ? 3 : 'unknown');
      expect(() =>
        claimsOn(of(iso), TODAY, [{ ...claim, earnedInWindow: claim.owed + 1 }], 1),
      ).toThrow();
    }
  });

  it('measures the Portuguese filing deadline from the end of employment', () => {
    const fund = fundOn(of('PRT'), TODAY);
    if (!('covers' in fund)) {
      throw new Error(fund.why);
    }
    const ask = { event: 'declared insolvent', askedAfter: 1 };
    expect(advanceFor(fund, [WAGES], ask)).toMatchObject({
      is: 'unknown',
      why: expect.stringMatching(/job ended/) as string,
    });
    expect(advanceFor(fund, [WAGES], { ...ask, monthsSinceJobEnded: 13 })).toMatchObject({
      is: 'not paid',
      why: 'Asked too late',
    });
    expect(advanceFor(fund, [WAGES], { ...ask, monthsSinceJobEnded: 12 }).is).toBe('unknown');
  });

  it('puts three months of Korean wages before a pledge, and changes the fund on 20 August 2026', () => {
    const [first, rest] = claimsOn(of('KOR'), TODAY, [WAGES], 1);
    expect(first).toMatchObject({ owed: 9_000, ranks: { [PLEDGED]: 0, [FREE]: 0 } });
    expect(rest).toMatchObject({ owed: 3_000, ranks: { [FREE]: 'unknown' } });
    expect(shareOut(pools, [first!, lender]).paid).toEqual({
      'wages for work done': 9_000,
      lender: 21_000,
    });
    expect(fundOn(of('KOR'), '2026-08-19')).toHaveProperty('why');
    const fund = fundOn(of('KOR'), '2026-08-20');
    expect('covers' in fund && fund.covers[0]!.monthsAtMost).toBe(6);
  });

  it('uses no rank that we did not read, and gives bounds there', () => {
    for (const iso3 of ['PRT', 'MLT', 'CAN', 'FRA']) {
      const claims = claimsOn(of(iso3), TODAY, [SEVERANCE], 1);
      expect(claims[0]!.ranks, iso3).toEqual({ [PLEDGED]: 'unknown', [FREE]: 'unknown' });
      const { severance } = boundsOf(pools, [...claims, lender]);
      expect(severance, iso3).toEqual({ least: 0, most: 10_000 });
    }
    expect(fundOn(of('FRA'), TODAY)).toEqual({ why: 'Nobody has looked this country up' });
    expect(fundOn(of('PRT'), TODAY)).toMatchObject({ recovers: 'in their place', askWithin: 12 });
  });
});
