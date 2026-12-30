/**
 * The money block: direction, bounds and the settling of the loop of spending and jobs.
 * Equations and their marks: docs/model/equations.md, section "Money".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { type MetricId, type Run, type Scenario } from '../../contract';
import { byGroup, openProofs, told, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { drawCases, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** Relative slack for floating point. */
const EXACT = 1e-12;

/** The case's losses times `scale`, without new jobs and without a policy, and with output kept at most `kept`. */
function lossesOnly(one: Case, scale: number, kept = 1): Scenario {
  return {
    ...one.scenario,
    policy: undefined,
    outputKept: Math.min(kept, one.scenario.outputKept),
    groups: byGroup(id => {
      const shock = one.scenario.groups[id];
      return {
        ...shock,
        lost: shock.lost.map(v => v * scale),
        created: shock.created.map(() => 0),
      };
    }),
  };
}

const firstMonth = (run: Run, check: (m: number) => boolean): number => {
  for (let m = 0; m <= run.months; m++) {
    if (!check(m)) {
      return m;
    }
  }
  return -1;
};

describe('what is made', () => {
  // Theory: companies make the smaller of what is asked and what they can make, so what they make never exceeds capacity
  // (M1). GDP also holds what the state's own new jobs make (policy publicJobs), and what buyers pay people in
  // informal work instead of companies (C21). No company makes either, so both are taken out first. Investment
  // compounds a share of what is left, so it never falls to nothing (M2). Sales are never below zero.
  it('M1 GDP is at most what companies can make, M2 investment stays above zero, sales at least zero', async () => {
    for (const one of await drawCases(40)) {
      const run = await runOf(one.scenario);
      const { gdp, capacity, investment, informalIncome } = run.metrics;
      const byState =
        one.scenario.policy === 'publicJobs'
          ? gdp.causes.find(cause => cause.id === 'policy')?.values
          : undefined;
      const informal = informalIncome.causes.find(cause => cause.id === 'companies')!.values;
      const m = firstMonth(
        run,
        k =>
          gdp.values[k]! - (byState?.[k] ?? 0) - informal[k]! <=
            capacity.values[k]! * (1 + EXACT) &&
          investment.values[k]! > 0 &&
          run.sectors.every(({ sales }) => sales[k]! >= 0),
      );
      expect(
        m,
        told(
          one,
          `month ${m}: GDP ${gdp.values[m]}, capacity ${capacity.values[m]}, investment ${investment.values[m]}`,
        ),
      ).toBe(-1);
    }
  });
});

describe('direction', () => {
  // Theory: with output kept at most 1, a lost job takes some of what can be made and some of what is bought; owners spend
  // less of a dollar of profit than the people who lose pay. So a loss of jobs never raises GDP or capacity above the start,
  // and more of the same loss never raises them (M3). It is not a theorem of all models: where the jobless spend almost
  // as before and owners spend much of the profit, spending could rise. With the effects as they are it holds.
  it('M3 more jobs lost, with output kept at most 1, never raise GDP or capacity', async () => {
    // Each case as drawn and with none of the output kept, where freed people can't make anything more.
    const drawn = await drawCases(24, 501);
    const without = drawn.map(one => ({ ...one, scenario: { ...one.scenario, outputKept: 0 } }));
    for (const one of [...drawn, ...without]) {
      const kept = one.scenario.outputKept;
      const [half, full, more] = await Promise.all(
        [0.5, 1, 1.5].map(scale => runOf(lossesOnly(one, scale))),
      );
      for (const id of ['gdp', 'capacity'] as const satisfies readonly MetricId[]) {
        const { baseline } = full!.metrics[id];
        // Not what worry takes from capacity: it follows how fast unemployment rises, so after an earlier and larger loss people may
        // already be calmer than after a smaller one. Nor people hired beyond the start because sales rose: where machines keep
        // the output of the jobs they took, the people they freed make something more once customers want it. Where no output
        // is kept, whoever is hired left a place that stands empty, so nothing is left out. GDP has no such part either.
        const apartFrom = (run: Run, k: number): number =>
          run.metrics[id].causes
            .filter(
              cause =>
                cause.id === 'worry' || (id === 'capacity' && kept > 0 && cause.id === 'grown'),
            )
            .reduce((sum, { values }) => sum + values[k]!, 0);
        const at = (run: Run, k: number): number => run.metrics[id].values[k]! - apartFrom(run, k);
        const m = firstMonth(
          full!,
          k =>
            at(full!, k) <= baseline * (1 + EXACT) &&
            at(full!, k) <= at(half!, k) * (1 + EXACT) &&
            at(more!, k) <= at(full!, k) * (1 + EXACT),
        );
        expect(
          m,
          told(
            one,
            `${id} at month ${m}: start ${baseline}, half the loss ${at(half!, m)}, the loss ${at(full!, m)}, 1.5 times ${at(more!, m)}`,
          ),
        ).toBe(-1);
      }
    }
  });
});

/** A series that hasn't settled: how far it moved in the last year and in the year five years before. */
interface Moving {
  readonly id: string;
  readonly moved: number;
  readonly before: number;
  readonly told: string;
}

describe('the loop of spending and jobs', () => {
  // Theory: each round of the loop passes on a share below 1 of the round before (people spend part of a lost dollar, part
  // of it is imported, part is taxed), so after a shock that ends the flows settle (M4). Stocks such as debt keep the sum of
  // what flowed, so they are not asked to settle. Nor is the balance of the state: it pays interest on that stock, which
  // grows as long as there is a deficit. Its primary balance, without the interest on the new debt, settles. The tax on that
  // interest and what the central bank earns on the debt follow the same stock, so they are left out too. Where people
  // find work slowly (South Africa, the Comoros), pay and spending still creep a decade on. Such a series must move less than
  // five years before, and after 30 years it must have settled like the others: less each time alone would allow a creep for good.
  it('M4 settles after a shock that ends: after 15 years, or slowly and by year 30', async () => {
    const ids: readonly MetricId[] = [
      'gdp',
      'consumption',
      'investment',
      'employed',
      'unemploymentRate',
      'labourIncome',
      'profits',
      'taxRevenue',
      'housePrices',
    ];
    const stillMoving = async (one: Case, years: number): Promise<Moving[]> => {
      const scenario = {
        ...one.scenario,
        to: one.scenario.from + years - 1,
        groups: byGroup(id => ({
          lost: Array.from({ length: years }, (_, k) =>
            k < 2 ? (one.scenario.groups[id].lost[k] ?? 0) : 0,
          ),
          created: Array<number>(years).fill(0),
          pay: Array<number>(years).fill(1),
        })),
      };
      const run = await runOf(scenario);
      const last = run.months;
      const { budgetBalance, interestCost, taxRevenue } = run.metrics;
      const part = (id: MetricId, cause: string) =>
        run.metrics[id].causes.find(one => one.id === cause)!.values;
      const onInterest = part('taxRevenue', 'interest');
      const centralBank = part('budgetBalance', 'centralBank');
      const withoutDebt = {
        taxRevenue: {
          values: taxRevenue.values.map((v, k) => v - onInterest[k]!),
          baseline: taxRevenue.baseline,
        },
        primaryBalance: {
          values: budgetBalance.values.map(
            (v, k) =>
              v +
              (interestCost.values[k]! - interestCost.baseline) -
              centralBank[k]! -
              onInterest[k]!,
          ),
          baseline: budgetBalance.baseline,
        },
      };
      return [...ids, 'primaryBalance' as const].flatMap(id => {
        const { values, baseline } =
          id === 'primaryBalance' || id === 'taxRevenue' ? withoutDebt[id] : run.metrics[id];
        const largest = Math.max(...Array.from(values, v => Math.abs(v - baseline)));
        const moved = Math.abs(values[last]! - values[last - 12]!);
        const before = Math.abs(values[last - 60]! - values[last - 72]!);
        const words = `${id} moved by ${moved} in year ${years}, ${before} five years before, its largest change was ${largest}`;
        return moved <= 0.02 * largest
          ? []
          : [{ id, moved, before, told: told({ ...one, scenario }, words) }];
      });
    };
    for (const one of await drawCases(16, 701)) {
      const slow = await stillMoving(one, 15);
      for (const { moved, before, told: words } of slow) {
        expect(moved, words).toBeLessThan(before);
      }
      if (slow.length > 0) {
        const never = await stillMoving(one, 30);
        expect(never.map(({ told: words }) => words)).toEqual([]);
      }
    }
  });
});
