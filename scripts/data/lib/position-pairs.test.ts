import { describe, expect, it } from 'vitest';
import { fromReports, collapseSecurities } from './position-pairs.mjs';
import { foreignOwners } from './profit-owners-check.mjs';
import { positionYears } from './stock-income.mjs';

describe('the investment edition', () => {
  it('uses the year of the owner total and keeps unreported destinations in the remainder', () => {
    const outward = new Map([
      ['2024/G001', 110],
      ['2024/IRL', 70],
      ['2024/FRA', -12],
      ['2025/IRL', 92],
    ]);
    const inward = new Map([
      ['2024/IRL', 72],
      ['2025/FRA', 30],
      ['2024/USA', 42],
    ]);
    expect(
      fromReports('GBR', outward, inward, 10000).map(({ category, value, year, mirror }) => [
        category,
        value,
        year,
        mirror,
      ]),
    ).toEqual([
      ['IRL', 70, '2024', 72],
      ['FRA', -12, '2024', undefined],
      ['other', 52, '2024', undefined],
    ]);
  });
  it('takes each host once when only the hosts report, preserving a signed residual', () => {
    const inward = new Map([
      ['2025/FRA', 41],
      ['2024/FRA', 44],
      ['2023/USA', 11],
      ['2024/POL', -2],
    ]);
    expect(
      fromReports('CAN', new Map(), inward, 10000).map(p => [p.category, p.value, p.year]),
    ).toEqual([
      ['FRA', 41, '2025'],
      ['USA', 11, '2023'],
      ['other', -2, '2025'],
    ]);
  });
  it('applies the portfolio cutoff after rounding, keeping government debt apart from all bonds', () => {
    const pair = { iso3: 'USA', year: '2025', indicator: 'holds_bonds_in', source: 'imf_pip' };
    const rows = collapseSecurities(
      [
        { ...pair, category: 'PRT', value: 9.9999 },
        { ...pair, category: 'FRA', value: 4 },
        { ...pair, category: 'DEU', value: 4 },
        { ...pair, indicator: 'holds_state_bonds_in', category: 'FRA', value: 3 },
      ],
      new Map([['USA', 10000]]),
    );
    expect(rows.map(p => [p.indicator, p.category, p.value])).toEqual([
      ['holds_bonds_in', 'PRT', 10],
      ['holds_bonds_in', 'other', 8],
      ['holds_state_bonds_in', 'other', 3],
    ]);
  });
  it('prefers a common year and otherwise requires both sides and matching GDP for each account', () => {
    const both = ['A_P', 'L_P'];
    const receipts = ['CD_T', 'DB_T'];
    const year = (sides: string[], gdp = 10) => ({
      gdp,
      values: new Map(sides.map(s => [s + '/all', 1])),
    });
    const rows = new Map([
      ['2022', year([...both, ...receipts])],
      ['2023', year(both)],
      ['2024', year(receipts)],
      ['2025', year([...both, ...receipts], 0)],
    ]);
    expect(positionYears(rows)).toEqual({ stock: '2022', flow: '2022' });
    rows.delete('2022');
    expect(positionYears(rows)).toEqual({ stock: '2023', flow: '2024' });
    rows.set('2024', year(['DB_T']));
    expect(positionYears(rows).flow).toBeUndefined();
  });
  it('excludes domestic control, keeps withheld direct positions and removes negative weights', () => {
    const estimate = foreignOwners(
      'CAN',
      new Map([
        ['W', 190],
        ['CAN', 100],
        ['DEU', 60],
        ['FRA', -10],
        ['USA', 20],
      ]),
    );
    expect([...estimate]).toEqual([
      ['DEU', 0.6],
      ['USA', 0.2],
      ['other', 0.2],
    ]);
  });
});
