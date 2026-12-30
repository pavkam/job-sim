/**
 * Where lost pay goes, and what a country lends. Equations: docs/model/equations.md, section "Who pays what households get".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type Run } from '../../contract';
import { keptByOwners, lendingOf, wherePayGoes, type BoughtAtStart } from '../accounts';
import { apart, openProofs, told, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const EXACT = 1e-9;
const boughtIn = async (where: string): Promise<BoughtAtStart> => {
  const country = await library.country(where);
  return {
    state: factOf(country, 'government_consumption')!.value,
    exports: factOf(country, 'exports')!.value,
  };
};
const abroadOf = async (where: string): Promise<number> =>
  factOf(await library.country(where), 'profit_owned_abroad')!.value;
/** The same runs for both accounts, made once. */
let made: Promise<readonly { readonly one: Case; readonly run: Run }[]> | undefined;
const runs = () =>
  (made ??= drawCases(24, 901).then(cases =>
    Promise.all(cases.map(async one => ({ one, run: await runOf(one.scenario) }))),
  ));
/** The first month in which something is off, or -1. */
const firstMonth = (run: Run, isFine: (m: number) => boolean): number => {
  for (let m = 1; m <= run.months; m++) {
    if (!isFine(m)) {
      return m;
    }
  }
  return -1;
};

describe('where lost pay goes', () => {
  // Identity: by C7 what isn't paid as pay is either not made or a profit, and a profit has an owner or is a tax.
  it('H14 every dollar of lost pay is somewhere, in every month', async () => {
    for (const { one, run } of await runs()) {
      const abroad = await abroadOf(one.scenario.where);
      const gdp = run.metrics.gdp.baseline;
      const m = firstMonth(run, k => {
        const { lost, ...parts } = wherePayGoes(run, k, abroad);
        const sum = Object.values(parts).reduce((a, b) => a + b, 0);
        return apart(sum, lost, gdp) < EXACT;
      });
      expect(m, told(one, `month ${m}`)).toBe(-1);
    }
  });

  it('H15 without a shock nobody has more or less', async () => {
    for (const where of ['USA', 'DEU', 'IND', 'LUX']) {
      const run = await runOf(emptyScenario(where, 2027, 2036));
      expect(
        keptByOwners(run, await abroadOf(where)).every(value => value === 0),
        where,
      ).toBe(true);
    }
  });
});

describe('what a country lends', () => {
  // Identity: income less spending, summed over everyone here, is what is sold abroad less what is bought there. It joins GDP by
  // income (C7), GDP by spending (C8) and the books of the state (C11), so a payment with one side only shows here.
  it('H16 what everyone here lends is what is lent abroad, but for the payments nobody gets', async () => {
    for (const { one, run } of await runs()) {
      const bought = await boughtIn(one.scenario.where);
      const gdp = run.metrics.gdp.baseline;
      const m = firstMonth(run, k => {
        const { households, state, abroad, nobodyGets } = lendingOf(run, k, bought);
        const gone = Object.values(nobodyGets).reduce((a, b) => a + b, 0);
        return apart(households + state + gone, abroad, gdp) < EXACT;
      });
      expect(m, told(one, `month ${m}`)).toBe(-1);
    }
  });

  // Identity: what the state pays in interest, lenders here and abroad get, or it comes back from the state's own central bank.
  it('H17b the interest that the state pays, its lenders get to the dollar', async () => {
    for (const { one, run } of await runs()) {
      const bought = await boughtIn(one.scenario.where);
      const { baseline } = run.metrics.interestCost;
      const m = firstMonth(
        run,
        k => apart(lendingOf(run, k, bought).nobodyGets.interest, 0, Math.max(1, baseline)) < EXACT,
      );
      expect(m, told(one, `month ${m}`)).toBe(-1);
    }
  });

  // The goal. Open until those who treat the ill and police earn what the state pays them (F16).
  it.fails('H17 every payment of the state has a receiver', async () => {
    const { one, run } = (await runs())[0]!;
    const { nobodyGets } = lendingOf(run, run.months, await boughtIn(one.scenario.where));
    for (const gone of Object.values(nobodyGets)) {
      expect(Math.abs(gone) / run.metrics.gdp.baseline).toBeLessThan(EXACT);
    }
  });
});
