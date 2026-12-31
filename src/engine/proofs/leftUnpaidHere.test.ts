/** What closing places leave unpaid in whole runs of real countries. Rule and equations: docs/model/closing.md, LU9 to LU13. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Country, type Run, type Scenario } from '../../contract';
import { lawMonthsOf } from '../model/leftUnpaidHere';
import type { NewRules } from '../model/simulation';
import { byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const HERE = 'USA';
/** Here the law gives staff pay when a place closes, and in the United States it doesn't. */
const WITH_LAW = 'DEU';
const CLOSING: NewRules = { ownWork: 'nobody lays them off', closing: 'whole places' };
const WHO = ['closed', 'runOn', 'writtenDown', 'staff', 'landlord'] as const;
const YEARS = [2027, 2032] as const;

const quiet = (where: string): Scenario => emptyScenario(where, ...YEARS);
/** Machines take 5% of the work in each of the first two years. */
const machines = (where: string): Scenario => ({
  ...quiet(where),
  groups: byGroup(id => ({
    ...quiet(where).groups[id],
    lost: quiet(where).groups[id].lost.map((_, year) => (year < 2 ? 0.05 : 0)),
  })),
});
const without = (country: Country, ...keys: string[]): Country => ({
  ...country,
  facts: Object.fromEntries(Object.entries(country.facts).filter(([key]) => !keys.includes(key))),
});
const unpaidIn = (run: Run) => run.places!.unpaid;

describe('what closing places leave unpaid in a run', () => {
  // Theory: at rest as many places run out of money every month.
  it('LU9 without a shock every month leaves as much unpaid as a normal one', async () => {
    const unpaid = unpaidIn(await runOf(quiet(HERE), undefined, CLOSING));
    for (const who of WHO) {
      const { values, normal } = unpaid[who]!;
      const largest = Math.max(1, normal);
      values.forEach((value, m) => {
        expect(Math.abs(value - normal) / largest, `${who}, month ${m}`).toBeLessThan(1e-6);
      });
    }
    expect(unpaid.closed!.normal).toBeGreaterThan(0);
  });

  // Theory: fewer customers, more places without money.
  it('LU10 where machines take work, more is left unpaid than in a normal month', async () => {
    const unpaid = unpaidIn(await runOf(machines(HERE), undefined, CLOSING));
    for (const who of ['closed', 'runOn', 'landlord'] as const) {
      const { values, normal } = unpaid[who]!;
      expect(values[24]!, who).toBeGreaterThan(normal);
    }
    expect(Math.max(...unpaid.staff!.values)).toBe(0);
    const { staff } = unpaidIn(await runOf(machines(WITH_LAW), undefined, CLOSING));
    expect(staff!.normal).toBeGreaterThan(0);
    expect(staff!.values[24]!).toBeGreaterThan(staff!.normal);
  });

  // Identity: child care with places of its own is still a part of the same kind, with the same costs.
  it('LU11 child care counted apart owes together with the rest what the whole kind owes', async () => {
    const [apart, whole] = [
      unpaidIn(await runOf(quiet(HERE), undefined, { ...CLOSING, childCare: 'all stay home' })),
      unpaidIn(await runOf(quiet(HERE), undefined, CLOSING)),
    ];
    for (const who of WHO) {
      expect(apart[who]!.normal / Math.max(1, whole[who]!.normal), who).toBeCloseTo(
        whole[who]!.normal > 0 ? 1 : 0,
        9,
      );
    }
  });

  // Nothing is filled in: a sum that lacks a fact isn't told.
  it('LU12 a part whose fact is missing is left out, and nothing else changes', async () => {
    const country = await library.country(HERE);
    const all = unpaidIn(await runOf(machines(HERE), country, CLOSING));
    const { closed, runOn, writtenDown, ...others } = all;
    expect(closed && runOn && writtenDown).toBeDefined();
    const run = await runOf(machines(HERE), without(country, 'company_debt'), CLOSING);
    expect(unpaidIn(run)).toEqual(others);
    const { staff, ...rest } = all;
    expect(staff).toBeDefined();
    const noLaw = await runOf(machines(HERE), without(country, 'severance_months:y5'), CLOSING);
    expect(unpaidIn(noLaw)).toEqual(rest);
  });

  it('LU13 how long people stay in a job matters only where the law gives more with the years', async () => {
    const [usa, germany] = [await library.country(HERE), await library.country(WITH_LAW)];
    // No law in the United States asks for notice or pay when a small place closes.
    expect(lawMonthsOf(without(usa, 'job_tenure_years'))).toBe(0);
    expect(lawMonthsOf(germany)).toBeGreaterThan(3);
    expect(lawMonthsOf(without(germany, 'job_tenure_years'))).toBeUndefined();
  });
});
