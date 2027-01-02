/** Loans of banks before a court: docs/model/bank-enforcement.md. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { tablesOfModel } from '../../../model/rows';
import { enforcedIn, type EnforcementTable, type SampleCell } from '../model/bankEnforcement';

const { corporate, small } = JSON.parse(
  readFileSync('model/bankEnforcement.json', 'utf8'),
) as Record<'corporate' | 'small', EnforcementTable>;
const shown = (cells: EnforcementTable['net']) =>
  Object.values(cells).filter(cell => cell.each !== undefined);
const both = (of: 'net' | 'years') => [corporate[of], small[of]];
const meanOf = (cells: readonly SampleCell[]) =>
  cells.reduce((sum, { loans, each }) => sum + loans! * each!, 0) /
  cells.reduce((sum, { loans }) => sum + loans!, 0);

describe('what banks got back before a court', () => {
  // The publisher's own totals, EBA Table 1: what was read by eye gives them again.
  it('adds up to the published averages and numbers of loans', () => {
    for (const [of, loans, byLoan, byCountry] of [
      ['net', 289_573, 22.4, 37.6],
      ['years', 213_256, 3.4, 4.2],
    ] as const) {
      const cells = both(of).flatMap(shown);
      const found = cells.reduce((sum, cell) => sum + cell.loans!, 0);
      // Fewer than five are hidden in each empty row.
      expect(loans - found).toBeGreaterThanOrEqual(0);
      expect(loans - found).toBeLessThanOrEqual(
        4 *
          both(of)
            .flatMap(table => Object.values(table))
            .filter(cell => cell.loans === null).length,
      );
      expect(meanOf(cells)).toBeCloseTo(byLoan, 1);
      const means = Object.keys(small[of]).flatMap(iso3 => {
        const here = both(of).flatMap(table =>
          table[iso3]?.each === undefined ? [] : [table[iso3]],
        );
        return here.length ? [meanOf(here)] : [];
      });
      // Malta is the 27th. What the average leaves for it is within what it can be: 0 to 100%, or some years.
      const hidden = 27 * byCountry - means.reduce((sum, one) => sum + one, 0);
      expect(means).toHaveLength(26);
      expect(hidden).toBeGreaterThan(-27 * 0.05 - 0.2);
      expect(hidden).toBeLessThan(5);
    }
  });

  it('covers fewer countries for time than for money', () => {
    expect(
      [corporate.net, corporate.years, small.net, small.years].map(cells => shown(cells).length),
    ).toEqual([18, 16, 26, 26]);
  });

  it('keeps both weighings of Spain, which turn around who paid back more', () => {
    const lost = (table: EnforcementTable, by: 'each' | 'byAmount') => {
      const found = enforcedIn(table, 'ESP', by);
      return 'lost' in found ? found.lost : undefined;
    };
    expect(lost(corporate, 'each')).toBeCloseTo(0.915, 6);
    expect(lost(small, 'each')).toBeCloseTo(0.882, 6);
    expect(lost(corporate, 'byAmount')).toBeCloseTo(0.828, 6);
    expect(lost(small, 'byAmount')).toBeCloseTo(0.833, 6);
  });

  it('marks small samples and says why there is none', () => {
    expect(enforcedIn(small, 'LUX', 'each')).toMatchObject({
      loans: 8,
      few: true,
      years: { value: 24.8, loans: 6 },
    });
    expect(enforcedIn(small, 'MLT', 'each')).toEqual({ why: 'fewer than five loans' });
    expect(enforcedIn(corporate, 'HUN', 'each')).toEqual({ why: 'no loans' });
    expect(enforcedIn(small, 'USA', 'each')).toEqual({ why: 'not in the EU sample' });
    expect(enforcedIn(corporate, 'SVN', 'each')).not.toHaveProperty('years');
  });

  it('leaves our own number as it was and names the comparison beside it', () => {
    const ours = tablesOfModel().effects.find(
      ({ cells }) => cells.effect_id === 'bank_loss_given_default',
    )!.cells;
    expect([ours.default, ours.low, ours.high].map(Number)).toEqual([0.4, 0.2, 0.6]);
    expect(ours.source_ids).toContain('eba_insolvency_2025');
    for (const words of ['37.6%', '62.4%', '289,573', 'third quarter of 2023']) {
      expect(ours.note).toContain(words);
    }
  });
});
