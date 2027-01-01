import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type Country, type Scenario } from '../../contract';
import { beginRun } from '../model/run';
import { settleBill, extraUnpaid, revalued } from '../model/repayment';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs } from './cases';

const { library, runOf } = openProofs(path =>
  Promise.resolve(
    JSON.parse(
      readFileSync(join(import.meta.dirname, '../../../public/data', path), 'utf8'),
    ) as unknown,
  ),
);
const cut = (where: string): Scenario => {
  const scenario = emptyScenario(where, 2027, 2032);
  return {
    ...scenario,
    groups: byGroup(id => ({
      ...scenario.groups[id],
      lost: scenario.groups[id].lost.map((_, y) => (y === 0 ? 0.12 : 0)),
    })),
  };
};
const payFirst = { arrears: 'savings first' } as const;

describe('loan payments once savings and basic needs are counted', () => {
  it('runs down the savings of just this household and pays what is possible', () => {
    const first = settleBill(0.5, 0.4, 0.3, 0.3);
    expect(first.missed).toBe(0);
    expect(first.cash).toBeCloseTo(0.1, 10);
    expect(settleBill(0.5, 0.4, 0.3, first.cash).missed).toBeCloseTo(1 / 3, 10);
    expect(settleBill(0.3, 0.4, 0.3, 0).missed).toBe(1);
    expect(settleBill(0.7, 0.4, 0.3, 0).missed).toBeCloseTo(0, 12);
    expect(settleBill(0, 0.4, 0, 0).missed).toBe(0);
  });
  it('uses the foreign part of the currency basket and charges only the extra unpaid bill', () => {
    expect(
      revalued(
        { own: 0.5, dollar: 0.25, euro: 0.25, other: 0 },
        { own: 1, dollar: 2, euro: 1, other: 1 },
      ),
    ).toBe(0.5);
    expect(extraUnpaid(1, 0.5, 0.5)).toBe(0);
    expect(extraUnpaid(0.5, 0.5, 1)).toBe(0.5);
    expect(extraUnpaid(0.3, 0.5, 1)).toBe(0.5);
    expect(extraUnpaid(0.3, 0.5, -0.5)).toBe(0);
  });
  it('keeps quiet loans current, uses savings before a missed payment and lets benefits cover it', async () => {
    const country = await library.country('USA');
    const cash = (value: number): Country => ({
      ...country,
      facts: { ...country.facts, savings_months: { ...factOf(country, 'savings_months')!, value } },
    });
    const quiet = await runOf(emptyScenario('USA', 2027, 2032), country, payFirst);
    expect(Math.max(...quiet.privateLoans!.missed)).toBeLessThan(1e-10);
    const noCash = await runOf(cut('USA'), cash(0), payFirst);
    const rich = await runOf(cut('USA'), cash(60), payFirst);
    const insured = await runOf({ ...cut('USA'), policy: 'benefits' }, cash(0), payFirst);
    expect(noCash.privateLoans!.missed[1]).toBeGreaterThan(0);
    expect(rich.privateLoans!.missed[1]).toBe(0);
    expect(Math.max(...rich.privateLoans!.missed)).toBeLessThan(
      Math.max(...noCash.privateLoans!.missed),
    );
    expect(insured.privateLoans!.missed[12]).toBeLessThan(noCash.privateLoans!.missed[12]!);
  });
  it('a change in exchange rates leaves matched borrowers safe and reaches banks on an unmatched loan', async () => {
    const gbr = await library.country('GBR');
    const country = {
      ...gbr,
      facts: {
        ...gbr.facts,
        company_debt_service_ratio: { ...factOf(gbr, 'company_debt_service_ratio')!, value: 0.9 },
      },
    };
    const effects = await library.effects();
    const scenario = emptyScenario('GBR', 2027, 2032);
    const run = (matched: number) => {
      const one = beginRun(
        country,
        scenario,
        effects,
        TAXONOMY,
        {
          exportsLost: new Float64Array(3),
          worth: [
            { trade: 0, prices: 0 },
            { trade: -Math.log(2), prices: 0 },
            { trade: 0, prices: 0 },
          ],
        },
        {
          newRules: {
            rate: 'comes back',
            foreignLoans: { companies: matched, households: matched },
          },
        },
      );
      one.step(1);
      one.step(2);
      return one.finish(2);
    };
    const covered = run(1),
      short = run(0);
    expect(covered.privateLoans!.companiesOwe[1]).toBeGreaterThan(0);
    expect(covered.privateLoans!.householdsOwe[1]).toBeGreaterThan(0);
    expect(covered.privateLoans!.unpaid[1]).toBe(0);
    expect(covered.privateLoans!.foreignMissed[1]).toBe(0);
    expect(short.privateLoans!.unpaid[1]).toBeGreaterThan(0);
    expect(short.metrics.bankLosses.values[1]).toBeGreaterThan(
      covered.metrics.bankLosses.values[1]!,
    );
    expect(short.privateLoans!.unpaid[2]).toBe(0);
  });
  it('flags missing service ratios without replacing a reported zero', async () => {
    const pol = await library.country('POL');
    const off = await runOf(cut('POL'), pol);
    const on = await runOf(cut('POL'), pol, payFirst);
    expect(on.factGaps?.some(one => one.indicator === 'household_debt_service_ratio')).toBe(true);
    expect(on.metrics.mortgageDefaults.values).toEqual(off.metrics.mortgageDefaults.values);
    expect(on.metrics.badLoans.values).toEqual(off.metrics.badLoans.values);
  });
});
