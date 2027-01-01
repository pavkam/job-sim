import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type Scenario } from '../../contract';
import { lendingOf } from '../accounts';
import type { BankTerms } from '../model/bankCapital';
import type { NewRules } from '../model/simulation';
import { byGroup, openProofs } from './cases';

const { library, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
// Test inputs from work/firms at 4144bf8c, labour_bank_balances (facts and effects). No default for countries without these inputs.
const cases: readonly [string, number, number, number, number][] = [
  ['USA', 0.4451, 1.009, 0.01955, 0.4681],
  ['DEU', 0.7574, 0.622, 0.003966, 0.1095],
  ['BRA', 0.751, 1.267, 0.02977, 1.153],
  ['IND', 0.4404, 0.8963, 0.01152, 0.1833],
  ['KOR', 1.599, 0.6677, 0.006949, 1.215],
  ['FRA', 1.028, 0.5161, 0.006446, 0.1046],
  ['ESP', 0.7067, 0.5904, 0.008294, 0.1759],
  ['JPN', 1.144, 0.674, 0.004588, 0.1057],
  ['PRT', 0.7668, 0.6256, 0.00722, 0.136],
  ['GBR', 1.118, 0.4678, 0.006142, 0.1057],
];

const closing: NewRules = { ownWork: 'nobody lays them off', closing: 'whole places' };
const shock = (scenario: Scenario): Scenario => ({
  ...scenario,
  groups: byGroup(id => ({
    ...scenario.groups[id],
    lost: scenario.groups[id].lost.map((_, y) => (y < 2 ? 0.08 : 0)),
  })),
});
describe('lending in a country with losses', () => {
  it.each(cases)(
    '%s keeps its accounts through a slump and makes good only what is short',
    async (where, credit, riskPerLoan, profitPerLoan, yearlyLoss) => {
      const lending: BankTerms = {
        credit,
        riskPerLoan,
        profitPerLoan,
        yearlyLoss,
        legalRatio: 0.08,
        gapMonths: 17,
      };
      const country = await library.country(where);
      const quiet = emptyScenario(where, 2027, 2032);
      const unchanged = await runOf(quiet, country, { lending });
      expect(unchanged.banks!.lending.every(x => x === 1)).toBe(true);
      expect(unchanged.banks!.capital.every(x => x === unchanged.banks!.capital[0])).toBe(true);
      const cut = shock(quiet);
      const off = await runOf(cut, country, closing);
      expect(off.banks).toBeUndefined();
      const run = await runOf(cut, country, { lending, ...closing });
      const { capital, lending: loans, kept, companies } = run.banks!;
      const lost = run.places!.lost;
      expect(companies).toBe(lost.banks !== undefined);
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      const { bankRescue, bankLosses, gdp, investment } = run.metrics;
      const byFirms = bankLosses.causes.find(one => one.id === 'companies')!.values;
      const creditCut = investment.causes.find(one => one.id === 'capital')!.values;
      for (let m = 1; m <= run.months; m++) {
        const extra = (bankLosses.values[m]! - bankLosses.baseline) / 12;
        const rescued = bankRescue.values[m]! - bankRescue.values[m - 1]!;
        expect(capital[m]).toBeCloseTo(
          capital[m - 1]! + rescued + (kept[m]! / 12 - extra) / gdp.baseline,
          11,
        );
        expect(rescued).toBeGreaterThanOrEqual(0);
        expect(loans[m]).toBeGreaterThanOrEqual(0);
        expect(loans[m]).toBeLessThanOrEqual(1);
        expect(creditCut[m]).toBeLessThanOrEqual(0);
        expect(capital[m]! + 1e-12).toBeGreaterThanOrEqual(
          lending.legalRatio * loans[m]! * credit * riskPerLoan,
        );
        const losses = (lost.banks?.[m] ?? 0) + (lost.taken?.lendersFirst.banks[m] ?? 0);
        expect(byFirms[m]! / 12 / gdp.baseline).toBeCloseTo(losses / gdp.baseline, 12);
        const { households, state, abroad } = lendingOf(run, m, bought);
        expect(Math.abs(households + state - abroad) / gdp.baseline).toBeLessThan(1e-9);
      }
      expect(kept.some(value => value > 0)).toBe(true);
      expect(run.metrics.investment.values).not.toEqual(off.metrics.investment.values);
    },
  );
  it('only a loan lost to a non-property business reaches the bank by this route, under either priority', async () => {
    for (const first of ['staff', 'lenders'] as const) {
      const lending: BankTerms = {
        credit: 0.4451,
        riskPerLoan: 1.009,
        profitPerLoan: 0.01955,
        yearlyLoss: 0.4681,
        legalRatio: 0.08,
        gapMonths: 17,
        first,
      };
      const run = await runOf(
        { ...shock(emptyScenario('USA', 2027, 2032)), outputKept: 0 },
        undefined,
        {
          ...closing,
          lending,
        },
      );
      const { banks, taken } = run.places!.lost;
      const extra = first === 'staff' ? taken!.staffFirst : taken!.lendersFirst;
      const actual = run.metrics.bankLosses.causes.find(one => one.id === 'companies')!.values;
      expect(extra.banks.some(x => x > 0)).toBe(true);
      for (let m = 1; m <= run.months; m++) {
        expect(actual[m]! / 12).toBeCloseTo(banks![m]! + extra.banks[m]!, 3);
      }
    }
  });
  it('a shortfall constrains new investment, a solvent bank can keep lending', async () => {
    const cut = shock(emptyScenario('USA', 2027, 2032));
    const lending = {
      credit: 0.4451,
      riskPerLoan: 1.009,
      yearlyLoss: 0.4681,
      legalRatio: 0.08,
      gapMonths: 17,
    };
    const weaker = await runOf(cut, undefined, {
      ...closing,
      lending: { ...lending, profitPerLoan: 0 },
    });
    const stronger = await runOf(cut, undefined, {
      ...closing,
      lending: { ...lending, profitPerLoan: 1 },
    });
    expect(Math.min(...weaker.banks!.lending)).toBeLessThan(Math.min(...stronger.banks!.lending));
    expect(
      weaker.metrics.investment.causes.find(one => one.id === 'capital')!.values.some(x => x < 0),
    ).toBe(true);
  });
});
