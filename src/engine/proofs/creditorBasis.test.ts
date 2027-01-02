import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { emptyScenario, factOf, type Country } from '../../contract';
import { creditorSplit } from '../model/lostInRun';
import { byGroup, openProofs } from './cases';
const { places, library, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);

async function pairs() {
  const countries = await Promise.all((await places()).map(k => library.country(k)));
  return countries.flatMap(country => {
    const debt = factOf(country, 'company_debt'),
      bank = factOf(country, 'bank_loans_companies');
    return debt && bank ? [{ country, bank, debt }] : [];
  });
}
test('keeps all 21 excess estimates combined, including five reported totals and three same-year pairs', async () => {
  const sample = await pairs();
  const impossible = sample.filter(({ bank, debt }) => bank.value > debt.value);
  expect(impossible).toHaveLength(21);
  expect(impossible.filter(({ debt }) => debt.quality === 'measured')).toHaveLength(5);
  expect(
    impossible
      .filter(({ debt, bank }) => debt.year === bank.year)
      .map(p => p.country.iso3)
      .sort(),
  ).toEqual(['GMB', 'MDG', 'TJK']);
  expect(impossible.find(p => p.country.iso3 === 'SLE')!.debt.value).toBe(0);
  for (const { country, bank } of impossible) {
    expect(bank.quality).toBe('estimated');
    expect(creditorSplit(country)).toMatchObject({
      missing: ['bank_loans_companies', 'company_debt'],
    });
  }
  const reported = sample.filter(
    ({ bank, debt }) => bank.quality === 'measured' && debt.quality === 'measured',
  );
  expect(reported).toHaveLength(30);
  for (const { bank, debt, country } of reported) {
    expect(bank.year).not.toBe(debt.year);
    const split = creditorSplit(country);
    if ('banks' in split) {
      const share = factOf(country, 'company_monetary_loan_share')!;
      expect(share.year).toBe(debt.year);
      expect(split.banks).toBe(share.value);
      expect(split.banks + (split.abroad ?? 0)).toBeLessThanOrEqual(1);
    } else {
      expect(split.combinedBecause).toMatch(/different years/);
    }
  }
}, 60000);

// Repeat with CREDIT_TRIAL=1. Use the same bank in all countries to isolate the allocation.
// The old ratio is a counterfactual only. Never assign its result to a country's facts.
test.runIf(!!process.env.CREDIT_TRIAL)(
  'compares lender totals and minimum lending on both bases',
  async () => {
    const sample = (await pairs()).filter(
      ({ bank, debt, country }) =>
        bank.quality === 'measured' && debt.quality === 'measured' && !country.cannotRun,
    );
    const terms = {
      credit: 0.4451,
      riskPerLoan: 1.009,
      yearlyLoss: 0.4681,
      profitPerLoan: 0,
      legalRatio: 0.08,
      gapMonths: 17,
    };
    let withSplit = 0,
      tighter = 0,
      easier = 0,
      unchanged = 0,
      combined = 0;
    let maxGap = 0,
      largestChange = 0;
    for (const { country, bank, debt } of sample) {
      const base = { ...country.facts };
      delete base.company_foreign_creditor_share;
      const old: Country = {
        ...country,
        facts: {
          ...base,
          company_monetary_loan_share: { ...debt, value: bank.value / debt.value },
        },
      };
      const quiet = emptyScenario(country.iso3, 2027, 2032);
      const shock = {
        ...quiet,
        groups: byGroup(id => ({
          ...quiet.groups[id],
          lost: quiet.groups[id].lost.map((_, y) => (y < 2 ? 0.08 : 0)),
        })),
      };
      const rules = { ownWork: 'nobody lays them off', closing: 'whole places' } as const;
      const initial = (await runOf(shock, old, rules)).places!.lost;
      const after = (await runOf(shock, country, rules)).places!.lost;
      expect(after.all).toEqual(initial.all);
      expect(after.onBuildings).toEqual(initial.onBuildings);
      if (after.banks) {
        withSplit++;
      }
      if (!after.all) {
        continue;
      }
      if (!after.banks) {
        combined++;
      }
      const beforeCredit = await runOf(shock, old, { ...rules, lending: terms });
      const afterCredit = await runOf(shock, country, { ...rules, lending: terms });
      const diff =
        Math.min(...afterCredit.banks!.lending) - Math.min(...beforeCredit.banks!.lending);
      expect(Math.min(...afterCredit.banks!.lending)).toBeGreaterThanOrEqual(0);
      expect(Math.max(...afterCredit.banks!.lending)).toBeLessThanOrEqual(1);
      if (diff > 1e-10) {
        easier++;
      } else if (diff < -1e-10) {
        tighter++;
      } else {
        unchanged++;
      }
      largestChange = Math.max(largestChange, Math.abs(diff));
      for (const [m, value] of after.all.entries()) {
        const total = after.banks && after.others ? after.banks[m]! + after.others[m]! : value;
        maxGap = Math.max(maxGap, Math.abs(total - value) / Math.max(1, Math.abs(value)));
      }
    }
    expect(sample).toHaveLength(30);
    expect({ withSplit, combined }).toEqual({ withSplit: 25, combined: 5 });
    expect({ tighter, easier, unchanged }).toEqual({ tighter: 4, easier: 26, unchanged: 0 });
    expect(100 * largestChange).toBeCloseTo(0.4643, 4);
    expect(maxGap).toBeLessThan(1e-12);
  },
  180000,
);
