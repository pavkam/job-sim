/**
 * Past crises drawn by the demand that went missing (docs/research/crises.md). These proofs say that the form is sound:
 * whatever is given has a payer and a receiver. The counting rules C1 to C16 look at the same runs (counting.test.ts).
 * How close it comes to what happened is measured in the bench, never demanded here.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf } from '../../contract';
import { keptByOwners, lendingOf, wherePayGoes } from '../accounts';
import type { PackedKind } from '../files';
import { simulate, type Missing } from '../model/run';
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
  it('is known for Greece, Spain and Germany', async () => {
    expect((await runs()).map(({ country }) => country.iso3).sort()).toEqual(['DEU', 'ESP', 'GRC']);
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
