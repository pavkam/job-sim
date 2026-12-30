import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  presetYears,
  yearCount,
  type Country,
  type Scenario,
} from '../../contract';
import { settle, type LeaseFacts } from '../model/rents';
import { readEffects } from '../model/effects';
import { prepare } from '../model/start';
import { beginTenants, tenantsOf, type TenantsSetup } from '../model/tenants';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** The same shock to every group: the same share a year from `from` to `from + years - 1`. */
function evenShock(where: string, from: number, to: number, share: number, years = 2): Scenario {
  const quiet = emptyScenario(where, from, to);
  const shock = {
    lost: presetYears('steady', quiet, from, from + years - 1, share),
    created: Array<number>(yearCount(quiet)).fill(0),
    pay: Array<number>(yearCount(quiet)).fill(1),
  };
  return {
    ...quiet,
    groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
  };
}

/** Rents, the money: equations and marks in docs/model/equations.md, section "Rents". */

const LEASES: LeaseFacts = {
  rules: { prices: 0.5, contract_end: 0.5 },
  moved: 0.12,
  contractMonths: 12,
  levelMonths: 0,
  mostIn3Years: Infinity,
  usual: 1.02 ** (1 / 12),
};
const SETUP: TenantsSetup = {
  paid: [10, 20, 30, 20, 20],
  spend: [0.6, 0.5, 0.4, 0.35, 0.25],
  landlordsSpend: 0.35,
  tax: 0.2,
  follow: 1,
  leases: settle(LEASES),
};

describe('rents, who gets the money', () => {
  it('RE9 what tenants save, landlords and the state lose, to the dollar, whichever way rents go', () => {
    const next = random(31);
    const tenants = beginTenants(SETUP);
    const signs = new Set<number>();
    let level = 1;
    const incomes = [1, 1, 1, 1, 1];
    for (let m = 1; m <= 240; m++) {
      // Down for ten years, then up.
      const drift = m <= 120 ? 0.52 : 0.4;
      incomes.forEach((one, q) => (incomes[q] = one * (1 + 0.04 * (next() - drift))));
      level *= 1 + 0.004 * (next() - 0.5);
      tenants.step(incomes, level);
      const { rents, saved, landlordsLose, taxLost } = tenants.now();
      const less = SETUP.paid.reduce((sum, one, q) => sum + one * (1 - rents[q]!), 0);
      expect(Math.abs(saved - less), `month ${m}`).toBeLessThan(1e-9);
      expect(Math.abs(landlordsLose + taxLost - saved), `month ${m}`).toBeLessThan(1e-9);
      signs.add(Math.sign(saved));
    }
    expect(signs).toEqual(new Set([1, -1]));
  });

  it('RE10 all prices and incomes in money times two: no rent moves after inflation where every lease follows the market', () => {
    const tenants = beginTenants({
      ...SETUP,
      leases: settle({ ...LEASES, rules: { prices: 1 } }),
    });
    for (let m = 1; m <= 60; m++) {
      tenants.step([1, 1, 1, 1, 1], 2);
      expect(Math.abs(tenants.now().saved), `month ${m}`).toBeLessThan(1e-9);
    }
  });

  describe('in a run', () => {
    let country: Country;
    beforeAll(async () => {
      country = await library.country('USA');
    });

    it('RE11 every dollar is in the books: spending and the state’s taxes move by what changed hands', async () => {
      const run = await runOf(evenShock('USA', 2027, 2035, 0.05));
      const { rents, metrics } = run;
      expect(rents).toBeDefined();
      const cause = (id: 'consumption' | 'taxRevenue' | 'otherStateIncome'): Float64Array =>
        metrics[id].causes.find(one => one.id === 'rents')!.values;
      for (let m = 0; m <= run.months; m++) {
        const { saved, landlordsLose, taxLost } = rents!;
        expect(Math.abs(landlordsLose[m]! + taxLost[m]! - saved[m]!)).toBeLessThan(1);
        expect(Math.abs(cause('taxRevenue')[m]! + taxLost[m]!)).toBeLessThan(1);
        expect(Math.abs(cause('otherStateIncome')[m]! + taxLost[m]!)).toBeLessThan(1);
        // Nobody spends more of it than there is.
        expect(Math.abs(cause('consumption')[m]!)).toBeLessThanOrEqual(Math.abs(saved[m]!) + 1);
      }
      expect(rents!.saved[run.months]!).toBeGreaterThan(0);
    });

    it('RE12 nobody saves more than the rent that the country pays, in any country', async () => {
      const run = await runOf(evenShock('USA', 2027, 2028, 0.05));
      const paid = (one: Country): number =>
        factOf(one, 'actual_rent_share')!.value * factOf(one, 'household_consumption')!.value;
      const lost = 1 - Math.min(...run.rents!.fifths.map(one => one[run.months]!));
      expect(run.rents!.saved[run.months]!).toBeLessThanOrEqual(
        paid(country) * lost * run.metrics.gdp.baseline,
      );
      const effects = await library.effects();
      for (const where of await places()) {
        const one = await library.country(where);
        const known = readEffects(effects, one);
        const tenants = tenantsOf(one, prepare(one, known, TAXONOMY), known);
        expect(tenants, `${where} has tenants`).toBeDefined();
        // Without any income, new rents are nothing. Leases that end sooner or later follow, so what is saved nears all rent paid.
        for (let m = 1; m <= 600; m++) {
          tenants!.step([0, 0, 0, 0, 0], 1);
        }
        expect(tenants!.now().saved, where).toBeLessThanOrEqual(
          paid(one) * factOf(one, 'gdp')!.value * (1 + 1e-9),
        );
      }
    }, 120_000);
  });
});
