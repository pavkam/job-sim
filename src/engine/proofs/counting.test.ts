/**
 * Counting rules: what must hold in every month of every run because it is true by counting, whatever the effects say.
 * Equations and their marks: docs/model/equations.md, section "Counting". Each proof runs on the same seeded cases.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import {
  effectiveShares,
  emptyScenario,
  factOf,
  GROUP_IDS,
  METRICS,
  NODE_IDS,
  nodeIndex,
  type Country,
  type MetricId,
  type Run,
} from '../../contract';
import { followJobs, lostByKind } from '../compare';
import type { PackedKind } from '../files';
import { TAXONOMY } from '../taxonomy';
import { openProofs, apart, told, type Case } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, drawCases, crisisRuns, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

/** About 40 runs of 3 to 13 years: a few seconds. */
const CASES = 40;
/** Floating point over a few hundred months of sums. Anything larger is a fault, not rounding. */
const EXACT = 1e-9;

interface Proved {
  readonly one: Case;
  readonly run: Run;
  readonly country: Country;
}
let cases: readonly Proved[] = [];

beforeAll(async () => {
  const drawn = await drawCases(CASES);
  cases = await Promise.all(
    drawn.map(async one => ({
      one,
      run: await runOf(one.scenario),
      country: await library.country(one.scenario.where),
    })),
  );
  // The same rules hold where a past crisis is drawn by the demand that went missing. No jobs are drawn there.
  const kinds = JSON.parse(
    readFileSync(join(ROOT, 'public/data/crisis-kinds.json'), 'utf8'),
  ) as PackedKind[];
  const crises = await crisisRuns(kinds);
  const effects = await library.effects();
  expect(crises.length).toBeGreaterThan(0);
  cases = [
    ...cases,
    ...crises.map(({ crisis: { iso3, from, to }, country, run }) => ({
      one: { seed: 0, scenario: emptyScenario(iso3, from + 1, to) },
      run,
      country,
    })),
    // And where it is drawn by the jobs that each kind of business lost.
    ...crises.map(({ crisis, history, country }) => {
      const byKind = lostByKind(country, crisis, history, effects, kinds);
      const run = followJobs(country, crisis, history, effects, 0, byKind);
      return { one: { seed: 0, scenario: run.scenario }, run, country };
    }),
  ];
});

/** Runs a check on every case. The first case that fails is printed with its seed and scenario. */
function inEveryCase(check: (proved: Proved) => string | undefined): void {
  expect(cases.length).toBeGreaterThan(CASES);
  const failed = cases
    .map(proved => ({ proved, why: check(proved) }))
    .filter(({ why }) => why !== undefined);
  const first = failed[0];
  expect(
    first === undefined
      ? 'holds'
      : told(first.proved.one, `${first.why} (${failed.length} of ${cases.length} cases fail)`),
  ).toBe('holds');
}

/** The first month in which a check fails, or undefined. */
function firstMonth(run: Run, check: (m: number) => string | undefined): string | undefined {
  for (let m = 0; m <= run.months; m++) {
    const why = check(m);
    if (why !== undefined) {
      return `month ${m}: ${why}`;
    }
  }
  return undefined;
}

const at = (run: Run, id: MetricId, m: number): number => run.metrics[id].values[m]!;
const groupsAt = (run: Run, m: number): number =>
  GROUP_IDS.reduce((sum, _, g) => sum + run.people[g]![m]!, 0);
const placeAt = (run: Run, id: (typeof NODE_IDS)[number], m: number): number =>
  run.people[nodeIndex(id)]![m]!;

describe('people', () => {
  // Theory: a person is in exactly one place at a time, so the places add up to everyone (C1).
  it('C1 nobody appears or vanishes: the places add up to everyone in every month', () => {
    inEveryCase(({ run }) =>
      firstMonth(run, m => {
        const counts = run.people.map(values => values[m]!);
        const bad = counts.findIndex(count => !Number.isInteger(count) || count < 0);
        if (bad >= 0) {
          return `${NODE_IDS[bad]} holds ${counts[bad]}, not a whole number of people at least 0`;
        }
        const sum = counts.reduce((a, b) => a + b, 0);
        return sum === run.total ? undefined : `places add up to ${sum}, everyone is ${run.total}`;
      }),
    );
  });

  // Theory: a stock changes only by what flows in less what flows out (C2), and a gross flow is never negative.
  it('C2 every place changes by its flows in less its flows out, and no flow is negative', () => {
    inEveryCase(({ run }) => {
      const moved = NODE_IDS.map(() => new Float64Array(run.months + 1));
      for (const { from, to, people } of run.flows) {
        for (let m = 1; m <= run.months; m++) {
          if (!(people[m]! >= 0)) {
            return `month ${m}: ${people[m]} people move from ${NODE_IDS[from]} to ${NODE_IDS[to]}`;
          }
          moved[from]![m]! -= people[m]!;
          moved[to]![m]! += people[m]!;
        }
      }
      return firstMonth(run, m => {
        if (m === 0) {
          return undefined;
        }
        const node = NODE_IDS.findIndex(
          (_, n) => run.people[n]![m]! !== run.people[n]![m - 1]! + moved[n]![m]!,
        );
        return node < 0
          ? undefined
          : `${NODE_IDS[node]} went from ${run.people[node]![m - 1]} to ${run.people[node]![m]}, its flows say ${moved[node]![m]}`;
      });
    });
  });

  // Theory: the people working are those in the eight groups, informal work included (C3).
  it('C3 people working are the people in the groups', () => {
    inEveryCase(({ run }) =>
      firstMonth(run, m =>
        at(run, 'employed', m) === groupsAt(run, m)
          ? undefined
          : `employed ${at(run, 'employed', m)}, groups hold ${groupsAt(run, m)}`,
      ),
    );
  });

  // Theory: unemployment is those out of work and looking over those working or looking (C4).
  it('C4 unemployment is out of work over the workforce', () => {
    inEveryCase(({ run }) =>
      firstMonth(run, m => {
        const out = placeAt(run, 'benefits', m) + placeAt(run, 'noIncome', m);
        const want = out / (groupsAt(run, m) + out);
        const got = at(run, 'unemploymentRate', m);
        return apart(got, want, 1e-6) < EXACT ? undefined : `unemployment ${got}, counted ${want}`;
      }),
    );
  });

  // Theory: occupations divide their group and kinds of business divide all who work, so the parts add up (C5).
  it('C5 occupations add up to their group, kinds of business to everyone working', () => {
    const tops = GROUP_IDS.map(group =>
      TAXONOMY.occupations.filter(one => one.group === group && one.parent === undefined),
    );
    inEveryCase(({ run }) =>
      firstMonth(run, m => {
        const g = GROUP_IDS.findIndex(
          (_, k) =>
            tops[k]!.reduce(
              (sum, { id }) => sum + run.occupations.find(one => one.id === id)!.people[m]!,
              0,
            ) !== run.people[k]![m],
        );
        if (g >= 0) {
          return `occupations of ${GROUP_IDS[g]} don't add up to the group`;
        }
        const inSectors = run.sectors.reduce((sum, { people }) => sum + people[m]!, 0);
        return inSectors === at(run, 'employed', m)
          ? undefined
          : `kinds of business hold ${inSectors}, employed ${at(run, 'employed', m)}`;
      }),
    );
  });

  // Theory: the drawn loss is the primary input; by the end of each year exactly the drawn share of the start is gone (C6).
  // Exception by design: when the state shares the work (policy shortTime), some of those jobs are kept on shorter hours, so
  // at most the drawn share is gone.
  it('C6 jobs lost to the shock are exactly what was drawn, at most that when the work is shared', () => {
    inEveryCase(({ run, one }) => {
      const shared = one.scenario.policy === 'shortTime';
      const shares = GROUP_IDS.map(id => effectiveShares(one.scenario, id, 'lost'));
      return firstMonth(run, m => {
        if (m % 12 !== 0) {
          return undefined;
        }
        const want = GROUP_IDS.reduce(
          (sum, _, g) =>
            sum + run.people[g]![0]! * shares[g]!.slice(0, m / 12).reduce((a, b) => a + b, 0),
          0,
        );
        const got = at(run, 'jobsLostShock', m);
        // Whole people: at most one person of rounding per group and month.
        const rounding = GROUP_IDS.length * m + 1;
        return (shared ? got <= want + rounding : Math.abs(got - want) <= rounding)
          ? undefined
          : `${got} jobs lost to the shock, ${Math.round(want)} drawn`;
      });
    });
  });
});

describe('money', () => {
  // Theory: what is produced is paid out as pay or kept as profit, so GDP by income equals GDP (C7). A subsidy is income
  // of companies that nobody produced, so it is taken out again: GDP = pay + profits - subsidies, as in the national accounts.
  // The only subsidy is the state's help with pay when hiring is made cheaper (finding F2: the pages say pay + profits). What is
  // stolen from companies on top of the start was produced and is no profit: those who took it have it.
  it('C7 GDP is pay plus profits less subsidies, plus what is stolen', () => {
    inEveryCase(({ run, one }) =>
      firstMonth(run, m => {
        const subsidy =
          one.scenario.policy === 'cheaperHiring'
            ? (run.metrics.profits.causes.find(cause => cause.id === 'policy')?.values[m] ?? 0)
            : 0;
        const stolen = (['crimeCost', 'insuranceLosses'] as const).reduce(
          (sum, id) => sum + at(run, id, m) - run.metrics[id].baseline,
          0,
        );
        // What a country gains when its money moves, those abroad pay: nobody here made it.
        const byMoney =
          run.metrics.profits.causes.find(cause => cause.id === 'moneys')?.values[m] ?? 0;
        const sum = at(run, 'labourIncome', m) + at(run, 'profits', m) - subsidy + stolen - byMoney;
        return apart(sum, at(run, 'gdp', m)) < EXACT
          ? undefined
          : `pay + profits - subsidies + stolen ${sum}, GDP ${at(run, 'gdp', m)}`;
      }),
    );
  });

  // Theory: GDP by spending, C + I + G + X - M. The parts of a change in GDP name household spending and investment, and
  // those parts must be the same numbers as the series themselves (C8).
  it('C8 the spending parts of GDP are the household spending and investment that are shown', () => {
    inEveryCase(({ run }) => {
      const gdp = run.metrics.gdp;
      for (const id of ['consumption', 'investment'] as const) {
        const part = gdp.causes.find(cause => cause.from === id);
        if (part === undefined) {
          return `GDP has no part from ${id}`;
        }
        const series = run.metrics[id];
        const why = firstMonth(run, m =>
          apart(part.values[m]!, series.values[m]! - series.baseline, 1e-6 * gdp.baseline) < 1e-6
            ? undefined
            : `GDP's part from ${id} is ${part.values[m]}, ${id} changed by ${series.values[m]! - series.baseline}`,
        );
        if (why !== undefined) {
          return why;
        }
      }
      return undefined;
    });
  });

  // Theory: every series is its start plus the parts that pushed it, so the parts add up to the change (C9).
  it('C9 the causes of every series add up to its change', () => {
    inEveryCase(({ run }) => {
      for (const { id } of METRICS) {
        const { values, baseline, causes } = run.metrics[id];
        const why = firstMonth(run, m => {
          const sum = causes.reduce((total, cause) => total + cause.values[m]!, 0);
          return Number.isFinite(values[m]) &&
            apart(values[m]! - baseline, sum, Math.abs(baseline) || 1) < EXACT
            ? undefined
            : `${id} moved by ${values[m]! - baseline}, its causes add up to ${sum}`;
        });
        if (why !== undefined) {
          return why;
        }
      }
      return undefined;
    });
  });

  // Theory: a change in tax income is the sum of the changes of its kinds; the state's income is taxes and what else it takes
  // in; the balance is income less spending (C10, C11). That taxes never exceed the state's income is C16, below.
  it('C10 tax income moves with its kinds, C11 the balance is income less spending', () => {
    inEveryCase(({ run }) =>
      firstMonth(run, m => {
        const parts =
          at(run, 'taxOnPay', m) +
          at(run, 'taxOnSpending', m) +
          at(run, 'taxOnProfits', m) +
          at(run, 'otherStateIncome', m);
        const spending =
          at(run, 'welfareCost', m) +
          at(run, 'healthCost', m) +
          at(run, 'policingCost', m) +
          at(run, 'interestCost', m) +
          at(run, 'otherStateSpending', m) +
          at(run, 'policyCost', m);
        const change = (id: MetricId): number => at(run, id, m) - run.metrics[id].baseline;
        // What the central bank hands to the state is income of the state, and no tax.
        const fromCentralBank = run.metrics.otherStateIncome.causes.find(
          ({ id }) => id === 'centralBank',
        )!.values[m]!;
        const kinds =
          change('taxOnPay') +
          change('taxOnSpending') +
          change('taxOnProfits') +
          change('otherStateIncome') -
          fromCentralBank;
        if (apart(change('taxRevenue'), kinds, run.metrics.taxRevenue.baseline) >= EXACT) {
          return `tax income moved by ${change('taxRevenue')}, its kinds by ${kinds}`;
        }
        const balance = parts - spending;
        return apart(at(run, 'budgetBalance', m), balance) < EXACT
          ? undefined
          : `balance ${at(run, 'budgetBalance', m)}, income less spending ${balance}`;
      }),
    );
  });

  // Theory: what the state borrows is what it owes more. The balance is a yearly rate, so a month adds a twelfth (C12). The debt
  // is owed in money, so where prices move it also weighs more or less in prices of the start, and where a money falls, so does what
  // is owed in others: those parts are apart. So is what rescuing banks costs, which is paid at once.
  it('C12 the deficit and what rescuing banks costs are the change in debt', () => {
    inEveryCase(({ run }) => {
      const { gdp, budgetBalance, debtOwed, bankRescue } = run.metrics;
      const owed = (values: Float64Array, m: number) => values[m]! / gdp.baseline;
      return firstMonth(run, m => {
        if (m === 0) {
          return debtOwed.values[0] === debtOwed.baseline
            ? undefined
            : 'debt moved before the first month';
        }
        const want =
          bankRescue.values[m]! -
          bankRescue.values[m - 1]! -
          (budgetBalance.values[m]! - budgetBalance.baseline) / 12 / gdp.baseline;
        const byPrices = debtOwed.causes.filter(({ id }) =>
          ['prices', 'inflation', 'moneys'].includes(id),
        );
        const prices = debtOwed.values.map((_, k) =>
          byPrices.reduce((sum, { values }) => sum + values[k]!, 0),
        );
        const got =
          owed(debtOwed.values, m) -
          owed(debtOwed.values, m - 1) -
          (owed(prices, m) - owed(prices, m - 1));
        return Math.abs(got - want) < 1e-12
          ? undefined
          : `debt rose by ${got}, the deficit says ${want}`;
      });
    });
  });

  // Accounting: a debt is held against the GDP of its own month, as statistics do, so the share shown times that GDP is what is
  // owed. Its causes are those of the debt over the GDP at the start, and what GDP itself does (C12b).
  it('C12b the share of GDP times the GDP of the month is what the state owes', () => {
    inEveryCase(({ run }) => {
      const { gdp, publicDebt, debtOwed } = run.metrics;
      return firstMonth(run, m => {
        const got = publicDebt.values[m]! * gdp.values[m]!;
        const want = debtOwed.values[m]!;
        const byGdp = publicDebt.causes.find(({ id }) => id === 'gdp')!.values[m]!;
        // It weighs more exactly where GDP is smaller.
        const isTurned = byGdp * (gdp.baseline - gdp.values[m]!) < -EXACT * gdp.baseline;
        return Math.abs(got - want) <= 1e-9 * Math.max(gdp.baseline, Math.abs(want)) && !isTurned
          ? undefined
          : `the share says ${got}, owed is ${want}, and GDP adds ${byGdp}`;
      });
    });
  });

  // Theory: what is owed more than at the start costs the rate of the start, in money, on what was owed last month (C13). What
  // inflation takes from it is in the debt, not in the interest.
  it('C13 interest is the rate of the start on the added debt', () => {
    inEveryCase(({ run, country }) => {
      const r = factOf(country, 'interest_rate_debt')?.value ?? 0;
      const { interestCost, debtOwed } = run.metrics;
      const debt = interestCost.causes.find(({ id }) => id === 'debt')!.values;
      return firstMonth(run, m => {
        if (m === 0) {
          return undefined;
        }
        const want = r * (debtOwed.values[m - 1]! - debtOwed.baseline);
        // What moved rates add on the loans taken since is apart: `bank` (stateDebt.test.ts).
        const got = debt[m]!;
        return Math.abs(got - want) <= EXACT * Math.max(1, interestCost.baseline)
          ? undefined
          : `interest rose by ${got}, the rate ${r} on the new debt says ${want}`;
      });
    });
  });

  // Theory: the five fifths hold all income between them (C14).
  it('C14 the shares of income of the five fifths add up to 1, from the first month on', () => {
    inEveryCase(({ run }) =>
      firstMonth(run, m => {
        if (m === 0) {
          return undefined;
        }
        const shares = run.fifths.map(values => values[m]!);
        const sum = shares.reduce((a, b) => a + b, 0);
        return Math.abs(sum - 1) < EXACT && shares.every(share => share >= 0)
          ? undefined
          : `fifths ${shares.join(', ')}`;
      }),
    );
  });

  // Fault F1, mended: the published shares are read as parts of their sum from the start on.
  it('C14 the shares of income of the five fifths add up to 1 at the start', () => {
    const start = cases.map(({ run }) => run.fifths.reduce((sum, values) => sum + values[0]!, 0));
    expect(start.every(sum => Math.abs(sum - 1) < EXACT)).toBe(true);
  });
});

describe('bounds', () => {
  // Theory: taxes are part of what the state takes in, so at the start they are no more than its income, and what it takes
  // in besides is not below zero (C16).
  it('C16 taxes are no more than the income of the state, in every country', async () => {
    const over: string[] = [];
    for (const iso3 of await places()) {
      const { metrics } = await runOf(emptyScenario(iso3, 2027, 2027));
      const income =
        metrics.taxOnPay.baseline +
        metrics.taxOnSpending.baseline +
        metrics.taxOnProfits.baseline +
        metrics.otherStateIncome.baseline;
      // Published figures are rounded apart: a hundred-thousandth is rounding.
      if (metrics.taxRevenue.baseline > income * (1 + 1e-5)) {
        over.push(iso3);
      }
    }
    expect(over).toEqual([]);
  });

  // Jobs lost as a result are net: where customers spend more they bring jobs back, and the count falls below zero (F3).
  const counts = METRICS.filter(
    ({ unit, id }) => unit === 'people' && id !== 'jobsLostKnockOn',
  ).map(({ id }) => id);
  const shares: readonly MetricId[] = [
    'unemploymentRate',
    'officeVacancy',
    'mortgageDefaults',
    'badLoans',
    'gini',
    'unrestChance',
  ];
  const nonNegative: readonly MetricId[] = [
    'gdp',
    'consumption',
    'investment',
    'labourIncome',
    'capacity',
    'taxOnPay',
    'taxOnSpending',
    'taxOnProfits',
    'welfareCost',
    'healthCost',
    'policingCost',
    'crimeCost',
    'insuranceLosses',
    'unrestCost',
  ];

  // Theory: a count of people or of money paid is never below zero, and a share lies between 0 and 1 (C15).
  it('C15 nothing counted falls below zero, and no share leaves 0 to 1', () => {
    inEveryCase(({ run }) =>
      firstMonth(run, m => {
        const below = [...counts, ...nonNegative].find(id => !(at(run, id, m) >= 0));
        if (below !== undefined) {
          return `${below} is ${at(run, below, m)}`;
        }
        const outside = shares.find(id => !(at(run, id, m) >= 0 && at(run, id, m) <= 1));
        if (outside !== undefined) {
          return `${outside} is ${at(run, outside, m)}`;
        }
        const { low, high } = run.unrestRange;
        const chance = at(run, 'unrestChance', m);
        return low[m]! <= chance + EXACT && chance <= high[m]! + EXACT
          ? undefined
          : `chance of unrest ${chance} outside its range ${low[m]} to ${high[m]}`;
      }),
    );
  });
});
