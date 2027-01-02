/** The held-out facts can disagree with the model by any amount. Check units, coverage and dates. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import type { RunLost } from '../../contract';
import { History, missingIn } from '../compare';
import type { PackedKind } from '../files';
import { openProofs } from './cases';
import { chargedOff, companyLoansThen, companyLosses } from './companyLoansThen';

const root = join(import.meta.dirname, '../../../public/data');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(root, path), 'utf8')) as unknown),
);
const kinds = JSON.parse(readFileSync(join(root, 'crisis-kinds.json'), 'utf8')) as PackedKind[];

it('averages annualised rates over the four quarters and does not invent a missing year', () => {
  for (const [i, mean] of [0.475, 0.9625, 2.3025, 1.7375, 0.865, 0.4875].entries()) {
    expect(chargedOff(2007 + i)).toBeCloseTo(mean, 10);
  }
  expect(() => chargedOff(2013)).toThrow('2013');
});

it('adds flows once, keeps negative amounts and starts Spain after the second quarter of 2010', () => {
  const values = new Float64Array(61).fill(1);
  values[0] = 100;
  values[30] = 20;
  values[31] = -3;
  const lost: RunLost = {
    banks: values,
    others: new Float64Array(61).fill(2),
    onBuildings: new Float64Array(61).fill(3),
    missing: [],
  };
  expect(companyLosses(lost, 0, 12)).toEqual({ bank: 12, all: 72 });
  expect(companyLosses(lost, 30, 60)).toEqual({ bank: 26, all: 176 });
  expect(() => companyLosses(lost, 30, 61)).toThrow('Incomplete period');
  expect(() => companyLosses({ missing: ['company_debt'] }, 0, 12)).toThrow('company_debt');
});

it.each(['USA', 'ESP'] as const)(
  'compares five complete years in %s without feeding losses into demand',
  async iso3 => {
    const history = new History(iso3, await library.episodes(), await library.sources());
    const paths = missingIn({ from: 2007, to: 2012 }, history);
    const { years, loans, share, gdp, acrossLenders } = await companyLoansThen(
      library,
      kinds,
      iso3,
    );
    expect(years.map(row => row.year)).toEqual([2008, 2009, 2010, 2011, 2012]);
    expect(gdp).toBe(history.get('gdp', 2007));
    expect(loans / gdp).toBeCloseTo(share.value, 10);
    if (iso3 === 'USA') {
      expect(share.value).toBeCloseTo((0.7377 * 1290265) / (5907511 + 8030242), 10);
    }
    for (const row of years) {
      for (const [id, path] of [
        ['crisis_exports', paths.exports],
        ['crisis_state_buys', paths.state],
        ['crisis_homes_built', paths.homes],
      ] as const) {
        const first = 12 * (row.year - 2008) + 1;
        expect(Float64Array.from(path!).slice(first, first + 12)).toEqual(
          new Float64Array(12).fill(history.get(id, row.year)),
        );
      }
      expect(Number.isFinite(row.bankPoints)).toBe(true);
      expect(row.bankPoints).toBeCloseTo(100 * (row.bank / loans), 10);
      if (iso3 === 'USA') {
        expect(row.above2007).toBeCloseTo(chargedOff(row.year) - 0.475, 10);
      } else {
        expect(row.above2007).toBeUndefined();
      }
    }
    expect(Number.isFinite(acrossLenders)).toBe(iso3 === 'ESP');
  },
  30000,
);
