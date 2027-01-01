/**
 * Past crises drawn by the demand that went missing (docs/research/crises.md). These proofs say that the form is sound:
 * whatever is given has a payer and a receiver. The counting rules C1 to C16 look at the same runs (counting.test.ts).
 * How close it comes to what happened is measured in the bench, never demanded here.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, GROUP_IDS } from '../../contract';
import { keptByOwners, lendingOf, wherePayGoes } from '../accounts';
import { followDemand, followJobs, lostByKind, missingIn } from '../compare';
import type { PackedKind } from '../files';
import { simulate } from '../model/run';
import type { Missing } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { apart, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const read = (path: string): unknown =>
  JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown;
const { library, crisisRuns } = openProofs(path => Promise.resolve(read(path)));
const kinds = read('crisis-kinds.json') as PackedKind[];
const EXACT = 1e-9;
let made: ReturnType<typeof crisisRuns> | undefined;
const runs = () => (made ??= crisisRuns(kinds));

describe('a crisis drawn by missing demand', () => {
  it('is known for Greece, Spain, Germany, the USA and Brazil', async () => {
    expect((await runs()).map(({ country }) => country.iso3).sort()).toEqual([
      'BRA',
      'DEU',
      'ESP',
      'GRC',
      'USA',
    ]);
  });

  // Identity, the same as H14 and H16 for drawn stories, with the given demand switched on.
  it('has a payer and a receiver for every dollar, in every month', async () => {
    for (const { country, run } of await runs()) {
      const name = country.iso3;
      const gdp = run.metrics.gdp.baseline;
      const abroad = factOf(country, 'profit_owned_abroad')!.value;
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      for (let m = 1; m <= run.months; m++) {
        const { lost, ...parts } = wherePayGoes(run, m, abroad);
        const found = Object.values(parts).reduce((a, b) => a + b, 0);
        expect(apart(found, lost, gdp), `${name}, pay, month ${m}`).toBeLessThan(EXACT);
        const lending = lendingOf(run, m, bought);
        const gone = Object.values(lending.nobodyGets).reduce((a, b) => a + b, 0);
        expect(
          apart(lending.households + lending.state + gone, lending.abroad, gdp),
          `${name}, lending, month ${m}`,
        ).toBeLessThan(EXACT);
      }
    }
  });

  it('can enter tax measures and each type of credit separately for any of the five crises', async () => {
    const effects = await library.effects();
    for (const { country, crisis, history, run } of await runs()) {
      // Hypothetical schedules exercise the accounting, without assuming these crises had equal measures.
      const path = (n: number) =>
        Object.fromEntries(
          Array.from({ length: crisis.to - crisis.from }, (_, i) => [crisis.from + i + 1, n]),
        );
      const unchanged = followDemand(country, crisis, history, effects, {
        taxesHigher: { pay: path(0), profits: path(0) },
      });
      expect(unchanged.metrics.gdp.values).toEqual(run.metrics.gdp.values);
      const full = path(1);
      const none = path(0);
      const build = missingIn(crisis, history, { homes: full });
      expect(build.homes).toBeUndefined();
      expect(missingIn(crisis, history, { companies: full }).homes).toEqual(
        missingIn(crisis, history).homes,
      );
      const financed = followDemand(country, crisis, history, effects, {
        financed: { companies: full, homes: full },
      });
      const firms = followDemand(country, crisis, history, effects, {
        financed: { companies: none, homes: full },
      });
      const homes = followDemand(country, crisis, history, effects, {
        financed: { companies: full, homes: none },
      });
      const credit = (trial: typeof run) =>
        trial.metrics.investment.causes.find(c => c.id === 'credit')!.values[1]!;
      expect(credit(financed)).toBe(0);
      expect(credit(firms)).toBeLessThan(0);
      expect(credit(homes)).toBeLessThan(0);
      const both = followDemand(country, crisis, history, effects, {
        financed: { companies: none, homes: none },
      });
      const gdp = run.metrics.gdp.baseline;
      expect((credit(both) - credit(firms) - credit(homes)) / gdp).toBeCloseTo(0, 12);
      const policy = followDemand(country, crisis, history, effects, {
        taxesHigher: { consumption: path(0.1), pay: path(0.1), profits: path(0.1) },
        financed: { companies: path(0.95), homes: path(0.9) },
      });
      expect(policy.metrics.taxOnPay.values[1]!).toBeGreaterThan(run.metrics.taxOnPay.values[1]!);
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      for (let m = 1; m <= run.months; m++) {
        const lending = lendingOf(policy, m, bought);
        const gone = Object.values(lending.nobodyGets).reduce((a, b) => a + b, 0);
        expect(apart(lending.households + lending.state + gone, lending.abroad, gdp)).toBeLessThan(
          EXACT,
        );
      }
    }
  }, 30000);

  it('starts measures in January, refuses a missing year and never counts a freeze in lending twice', async () => {
    const { country, crisis, history, run } = (await runs()).find(c => c.country.iso3 === 'GRC')!;
    const effects = await library.effects();
    const higher = { 2009: 0, 2010: 0.1, 2011: 0.1, 2012: 0, 2013: 0 };
    const step = followDemand(country, crisis, history, effects, { taxesHigher: { pay: higher } });
    expect(step.metrics.taxOnPay.values.slice(0, 13)).toEqual(
      run.metrics.taxOnPay.values.slice(0, 13),
    );
    expect(step.metrics.taxOnPay.values[13]!).toBeGreaterThan(run.metrics.taxOnPay.values[13]!);
    expect(() =>
      followDemand(country, crisis, history, effects, { taxesHigher: { pay: { 2009: 0 } } }),
    ).toThrow('pay tax for 2010');
    expect(() =>
      followDemand(country, crisis, history, effects, {
        financed: { companies: { ...higher, 2010: 1.5 } },
      }),
    ).toThrow('companies in month 13');
    const missing = missingIn(crisis, history);
    expect(() =>
      simulate(country, emptyScenario('GRC', 2009, 2013), effects, TAXONOMY, undefined, undefined, {
        missing: { ...missing, financed: { homes: new Float64Array(61) } },
      }),
    ).toThrow('Either give actual home building');
  });

  // Theory: where nothing goes missing, nothing moves.
  it('moves nothing where nothing is missing', async () => {
    const effects = await library.effects();
    for (const { country } of await runs()) {
      const name = country.iso3;
      const none = new Float64Array(37);
      const missing: Missing = { exports: none, state: none, homes: none };
      const quiet = simulate(
        country,
        emptyScenario(name, 2027, 2029),
        effects,
        TAXONOMY,
        undefined,
        undefined,
        { alone: true, missing },
      );
      for (const [id, { values, baseline }] of Object.entries(quiet.metrics)) {
        const off = Math.max(...Array.from(values, value => Math.abs(value - baseline)));
        expect(off / Math.max(1, Math.abs(baseline)), `${name}, ${id}`).toBeLessThan(EXACT);
      }
      expect(
        keptByOwners(quiet, factOf(country, 'profit_owned_abroad')!.value).every(
          value => Math.abs(value) < 1,
        ),
        name,
      ).toBe(true);
    }
  });
});

describe('a crisis drawn by the jobs that each kind of business lost', () => {
  // Identity: whoever lost or won a job is in one group, so the groups together moved as all jobs did.
  it('splits the change of all jobs among the groups, and nothing gets lost', async () => {
    const effects = await library.effects();
    for (const { country, crisis, history } of await runs()) {
      const split = lostByKind(country, crisis, history, effects, kinds)!;
      const quiet = emptyScenario(country.iso3, crisis.from + 1, crisis.to);
      const { people } = simulate(country, quiet, effects, TAXONOMY);
      const at = GROUP_IDS.map((_, g) => people[g]![0]!);
      const all = at.reduce((a, b) => a + b, 0);
      const moved = at.reduce(
        (sum, count, g) =>
          sum + count * split.won[g]!.reduce((own, won, k) => own + won - split.lost[g]![k]!, 0),
        0,
      );
      const real =
        history.get('employment', crisis.to) / history.get('employment', crisis.from) - 1;
      expect(Math.abs(moved / all - real), country.iso3).toBeLessThan(0.001);
    }
  });

  // Theory: where every kind loses the same share, it says nothing new, so it changes nothing.
  it('changes nothing where every kind of business lost the same share', async () => {
    const effects = await library.effects();
    for (const { country } of await runs()) {
      const quiet = emptyScenario(country.iso3, 2027, 2028);
      const shock = { lost: [0.03, 0.02], created: [0, 0], pay: [1, 1] };
      const scenario = {
        ...quiet,
        outputKept: 0,
        groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
      };
      const same = TAXONOMY.sectors.map(() => Float64Array.from({ length: 25 }, (_, m) => m / 500));
      const [plain, told] = [{ alone: true }, { alone: true, lostFrom: same }].map(probe =>
        simulate(country, scenario, effects, TAXONOMY, undefined, undefined, probe),
      );
      for (const id of ['gdp', 'labourIncome', 'profits', 'employed'] as const) {
        const { values, baseline } = plain!.metrics[id];
        for (let m = 1; m <= plain!.months; m++) {
          const place = `${country.iso3}, ${id}, month ${m}`;
          expect(apart(told!.metrics[id].values[m]!, values[m]!, baseline), place).toBeLessThan(
            EXACT,
          );
        }
      }
    }
  });

  // Identity, as for the form by missing demand.
  it('has a payer and a receiver for every dollar of pay, in every month', async () => {
    const effects = await library.effects();
    for (const { country, crisis, history } of await runs()) {
      const split = lostByKind(country, crisis, history, effects, kinds)!;
      const run = followJobs(country, crisis, history, effects, 0, split);
      const abroad = factOf(country, 'profit_owned_abroad')!.value;
      for (let m = 1; m <= run.months; m++) {
        const { lost, ...parts } = wherePayGoes(run, m, abroad);
        const found = Object.values(parts).reduce((a, b) => a + b, 0);
        expect(
          apart(found, lost, run.metrics.gdp.baseline),
          `${country.iso3}, month ${m}`,
        ).toBeLessThan(EXACT);
      }
    }
  });
});
