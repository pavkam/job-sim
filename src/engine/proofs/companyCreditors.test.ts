/** Who lent to companies: docs/model/company-creditors.md. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { creditorsOf, splitLoss, type CreditorSheet } from '../model/companyCreditors';
import { lostToLenders } from '../model/lostToLenders';

const { rows } = JSON.parse(readFileSync('model/companyCreditors.json', 'utf8')) as {
  rows: CreditorSheet[];
};
const sheet = (iso3: string, year: number) =>
  rows.find(row => row.iso3 === iso3 && row.year === year)!;

describe('who lent to companies', () => {
  it('has both years of 27 countries, and splits all but the five that disagree', () => {
    expect(rows).toHaveLength(54);
    const combined = rows.flatMap(row =>
      creditorsOf(row).is === 'combined' ? [`${row.iso3} ${row.year}`] : [],
    );
    expect(combined.toSorted()).toEqual([
      'CZE 2024',
      'CZE 2025',
      'IRL 2024',
      'IRL 2025',
      'SVK 2025',
    ]);
    for (const name of combined) {
      const [iso3, year] = name.split(' ');
      expect(creditorsOf(sheet(iso3!, Number(year)))).toMatchObject({
        why: 'The quarterly and the yearly accounts disagree',
      });
    }
  });

  // Accounting: whoever lent, the parts are the whole.
  it('splits a loss without changing it', () => {
    for (const row of rows) {
      const loss = splitLoss(1000, creditorsOf(row));
      expect(loss.all).toBe(1000);
      if ('abroad' in loss) {
        expect(loss.abroad + loss.monetary + loss.others, row.iso3).toBeCloseTo(1000, 9);
        for (const part of [loss.abroad, loss.monetary, loss.others]) {
          expect(part, row.iso3).toBeGreaterThanOrEqual(0);
        }
      }
    }
    expect(splitLoss(1000, undefined)).toEqual({ all: 1000 });
    expect(splitLoss(1000, creditorsOf(sheet('IRL', 2025)))).toEqual({ all: 1000 });
  });

  it('gives Romania parts of one sheet, and refuses parts of different sheets', () => {
    const romania = sheet('ROU', 2025);
    const { loans, bonds } = romania;
    expect(loans.owed + bonds.owed).toBeCloseTo(110_267.7, 1);
    expect(loans.owed - loans.residents + bonds.owed - bonds.residents).toBeCloseTo(50_297.5, 1);
    expect(loans.monetary).toBeCloseTo(42_651.1, 1);
    const found = creditorsOf(romania);
    expect(found.is === 'aligned' && found.parts.abroad).toBeCloseTo(0.4561, 4);
    expect(found.is === 'aligned' && found.parts.monetaryLoans).toBeCloseTo(0.3868, 4);
    // Against the bank loans and the debt of our older facts, 11.06% and 11.93% of GDP, the parts are 138.3% of the loss.
    const byBanks = 11.06 / 11.93;
    const fromAbroad = found.is === 'aligned' ? found.parts.abroad : 0;
    expect(byBanks + fromAbroad).toBeCloseTo(1.383, 3);
    const nothing = { closed: 0, runOn: 0, writtenDown: 0, staff: 0, landlord: 0 };
    expect(() => lostToLenders(nothing, nothing, { lost: 0.4, byBanks, fromAbroad })).toThrow();
    const mixed = { ...romania, loans: { ...loans, owed: loans.owed / 2 } };
    expect(creditorsOf(mixed)).toMatchObject({
      is: 'combined',
      why: 'Lenders hold more than is owed: the numbers are of different sheets',
    });
  });

  it('leaves the loss whole where both sides of the bonds disagree', () => {
    const france = sheet('FRA', 2025);
    const other = { ...france, bonds: { ...france.bonds, abroad: france.bonds.abroad! + 2 } };
    expect(creditorsOf(france).is).toBe('aligned');
    expect(creditorsOf(other)).toMatchObject({
      is: 'combined',
      why: 'Both sides of the bonds disagree',
    });
  });
});
