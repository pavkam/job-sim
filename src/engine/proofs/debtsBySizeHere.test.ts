/** Whose debts fail in whole runs of real countries, by the size of companies. Rule and equations: docs/model/closing.md, SH9 to SH13. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Run, type Scenario } from '../../contract';
import { SIZE_ENDS } from '../model/companySizes';
import type { NewRules } from '../model/simulation';
import { byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const CLOSING: NewRules = { ownWork: 'nobody lays them off', closing: 'whole places' };
/** The first and the last end of each open question. */
const FIRST: NewRules = {
  ...CLOSING,
  debtsBySize: {
    bonds: SIZE_ENDS.bonds[0],
    landlords: SIZE_ENDS.landlords[0],
    closing: SIZE_ENDS.closing[0],
    forMoney: SIZE_ENDS.forMoney[0],
  },
};
const LAST: NewRules = {
  ...CLOSING,
  debtsBySize: {
    bonds: SIZE_ENDS.bonds[1],
    landlords: SIZE_ENDS.landlords[1],
    closing: SIZE_ENDS.closing[1],
    forMoney: SIZE_ENDS.forMoney[1],
  },
};
const OF_LENDERS = ['closed', 'runOn', 'writtenDown'] as const;
const quiet = (where: string): Scenario => emptyScenario(where, 2027, 2032);
/** Machines take 5% of the work in each of the first two years. */
const machines = (where: string): Scenario => ({
  ...quiet(where),
  groups: byGroup(id => ({
    ...quiet(where).groups[id],
    lost: quiet(where).groups[id].lost.map((_, year) => (year < 2 ? 0.05 : 0)),
  })),
});
const unpaidIn = (run: Run) => run.places!.unpaid;
/** A run without what lenders aren't paid, the only thing that size may change. */
const withoutLenders = ({ places, ...run }: Run) => {
  const { open, without, unpaid } = places!;
  return { ...run, open, without, staff: unpaid.staff, landlord: unpaid.landlord };
};

describe('whose debts fail in a run', () => {
  // A company that closes and a place that closes are two facts, so size changes no door and no job.
  it.each(['USA', 'DEU'])(
    'SH9 %s: everything but what lenders are not paid is the same to the last bit',
    async where => {
      const plain = await runOf(machines(where), undefined, CLOSING);
      for (const rules of [FIRST, LAST]) {
        const run = await runOf(machines(where), undefined, rules);
        expect(withoutLenders(run)).toEqual(withoutLenders(plain));
        expect(unpaidIn(run).closed!.normal).not.toBe(unpaidIn(plain).closed!.normal);
      }
    },
  );

  // Theory: at rest as many companies of each size run out of money every month.
  it('SH10 without a shock every month leaves as much unpaid as a normal one, of all and of large companies', async () => {
    for (const rules of [FIRST, LAST]) {
      const { bySize, ...all } = unpaidIn(await runOf(quiet('USA'), undefined, rules));
      for (const who of OF_LENDERS) {
        for (const { values, normal } of [all[who]!, bySize!.large![who]!]) {
          values.forEach((value, m) => {
            expect(
              Math.abs(value - normal) / Math.max(1, normal),
              `${who}, month ${m}`,
            ).toBeLessThan(1e-6);
          });
        }
      }
    }
  });

  // Accounting: large companies are a part of all. Theory: where customers stay away more debts fail.
  it('SH11 what large companies leave unpaid is a part of all, and a shock leaves more of it', async () => {
    for (const where of ['USA', 'DEU']) {
      for (const rules of [FIRST, LAST]) {
        const { bySize, ...all } = unpaidIn(await runOf(machines(where), undefined, rules));
        for (const who of OF_LENDERS) {
          bySize!.large![who]!.values.forEach((value, m) => {
            expect(value, `${where}, ${who}, month ${m}`).toBeGreaterThanOrEqual(0);
            expect(value, `${where}, ${who}, month ${m}`).toBeLessThanOrEqual(
              all[who]!.values[m]! * (1 + 1e-12),
            );
          });
        }
        const total = (m: number): number => all.closed!.values[m]! + all.runOn!.values[m]!;
        expect(total(24), where).toBeGreaterThan(all.closed!.normal + all.runOn!.normal);
      }
    }
  });

  // Nothing is filled in.
  it('SH12 a country that lacks a fact is told as before, and names what is missing', async () => {
    const [plain, run] = [
      unpaidIn(await runOf(machines('IND'), undefined, CLOSING)),
      unpaidIn(await runOf(machines('IND'), undefined, FIRST)),
    ];
    const { bySize, ...unpaid } = run;
    expect(unpaid).toEqual(plain);
    expect(bySize!.missing).toEqual(['small_company_loans', 'company_monetary_loan_share']);
    // Sharing all debt like loans does not require the separate share owed to banks.
    const shared = unpaidIn(await runOf(machines('IND'), undefined, LAST));
    expect(shared.bySize!.missing).toEqual(['small_company_loans']);
    expect(shared.bySize!.large).toBeUndefined();
    expect(bySize!.large).toBeUndefined();
    const { bySize: italy } = unpaidIn(await runOf(quiet('ITA'), undefined, FIRST));
    expect(italy!.cannotPay).not.toEqual([]);
    expect(italy!.large).toBeUndefined();
  });

  // Identity: child care with places of its own is still a part of the same kind.
  it('SH13 child care counted apart leaves together with the rest what the whole kind leaves unpaid', async () => {
    const [apart, whole] = [
      unpaidIn(await runOf(quiet('USA'), undefined, { ...LAST, childCare: 'all stay home' })),
      unpaidIn(await runOf(quiet('USA'), undefined, LAST)),
    ];
    for (const who of OF_LENDERS) {
      expect(apart[who]!.normal / whole[who]!.normal, who).toBeCloseTo(1, 9);
      expect(apart.bySize!.large![who]!.normal / whole.bySize!.large![who]!.normal).toBeCloseTo(
        1,
        9,
      );
    }
  });
});
