import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  GROUP_IDS,
  METRIC_IDS,
  NODE_IDS,
  POLICIES,
  yearCount,
  type MetricId,
  type PolicyId,
  type PolicyInfo,
  type Run,
  type Scenario,
  type Why,
} from '../../contract';
import { EXAMPLE_EFFECTS, exampleCountry, exampleHost, exampleRun } from '../example';
import { TAXONOMY } from '../taxonomy';
import { simulate } from './run';

const country = exampleCountry('USA', { informal_share: 0.1, assistance_replacement: 0 });

function scenarioWith(lost: number, over: Partial<Scenario> = {}): Scenario {
  const quiet = emptyScenario('USA', 2027, 2036);
  const years = Array.from({ length: yearCount(quiet) }, (_, k) => (k < 4 ? lost : 0));
  return {
    ...quiet,
    groups: {
      ...quiet.groups,
      ...Object.fromEntries(GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost: years }])),
    },
    ...over,
  };
}
const run = (lost: number, policy?: PolicyId, over: Partial<Scenario> = {}): Run =>
  exampleRun(country, scenarioWith(lost, { ...over, ...(policy && { policy }) }));
/** Those whose rule is at work. The others are still to come and change nothing. */
const working = POLICIES.filter(({ effects }) => effects.length > 0);

describe.each(working)('$id', ({ id, name, size, paidBy, argue, effects }) => {
  const [without, withIt] = [run(0.03), run(0.03, id)];

  it('names the records it comes from, and its words fit the list', () => {
    const known = new Set(EXAMPLE_EFFECTS.map(effect => effect.id));
    expect(effects.filter(effect => !known.has(effect))).toEqual([]);
    expect(name.length).toBeLessThanOrEqual(26);
    expect(size.length).toBeLessThanOrEqual(70);
    expect(paidBy.length).toBeLessThanOrEqual(40);
    expect(argue.length).toBeLessThanOrEqual(95);
  });

  it('says why, for the debt in any case, and in one short sentence each', () => {
    const why: PolicyInfo['why'] = POLICIES.find(one => one.id === id)!.why;
    const ids = new Set<string>([...METRIC_IDS, ...NODE_IDS, 'fifths']);
    expect(Object.keys(why).filter(figure => !ids.has(figure))).toEqual([]);
    expect(Object.keys(why)).toContain('publicDebt');
    const sentences = Object.values(why).flatMap(({ more, less }: Why) =>
      [more, less].filter(text => text !== undefined),
    );
    expect(sentences.filter(text => text.length > 120 || !text.endsWith('.'))).toEqual([]);
  });

  it('changes nothing as long as nobody loses a job', () => {
    const [quiet, same] = [run(0), run(0, id)];
    expect(same.people).toEqual(quiet.people);
    expect(same.metrics).toEqual(quiet.metrics);
  });

  it('costs something, but never more than the budget', () => {
    const { values } = withIt.metrics.policyCost;
    const most = 0.01 * without.metrics.gdp.baseline;
    expect(Math.max(...values)).toBeGreaterThan(0);
    expect(Math.max(...values)).toBeLessThanOrEqual(most * (1 + 1e-9));
    expect(Math.min(...values)).toBeGreaterThanOrEqual(0);
  });

  it('loses nobody, and every change still adds up', () => {
    for (let month = 0; month <= withIt.months; month++) {
      const people = NODE_IDS.map((_, node) => withIt.people[node]![month]!);
      expect(people.reduce((sum, count) => sum + count, 0)).toBe(withIt.total);
      expect(Math.min(...people)).toBeGreaterThanOrEqual(0);
    }
    for (const metric of METRIC_IDS) {
      const { values, baseline, causes } = withIt.metrics[metric];
      const sum = causes.reduce((all, cause) => all + cause.values.at(-1)!, 0);
      const size = Math.max(Math.abs(baseline), Math.abs(values.at(-1)!), 1e-9);
      expect(Math.abs(values.at(-1)! - baseline - sum) / size, metric).toBeLessThan(1e-9);
    }
  });
});

describe('a tax on higher profits, paid out to everyone', () => {
  it('costs the state nothing itself, makes incomes more equal and investment lower', () => {
    const [without, withIt] = [run(0.03), run(0.03, 'profitTax')];
    const cause = (metric: 'taxOnProfits' | 'investment' | 'gini'): number =>
      withIt.metrics[metric].causes.find(({ id }) => id === 'policy')!.values.at(-1)!;
    expect(cause('taxOnProfits')).toBeCloseTo(withIt.metrics.policyCost.values.at(-1)!);
    expect(cause('investment')).toBeLessThan(0);
    expect(withIt.metrics.gini.values.at(-1)!).toBeLessThan(without.metrics.gini.values.at(-1)!);
  });

  it('does nothing where profits don’t rise', () => {
    // Nothing of the output is kept, so companies lose more in sales than they save in pay.
    const [without, withIt] = ([undefined, 'profitTax'] as const).map(policy =>
      run(0.03, policy, { outputKept: 0 }),
    ) as [Run, Run];
    expect(Math.max(...without.metrics.profits.values)).toBeLessThanOrEqual(
      without.metrics.profits.baseline,
    );
    expect(withIt.metrics).toEqual(without.metrics);
  });
});

describe('longer, higher benefits', () => {
  const last = (of: Run, place: 'benefits' | 'noIncome'): number =>
    of.people[NODE_IDS.indexOf(place)]!.at(-1)!;

  it('leaves fewer people without income and keeps up spending, for more debt', () => {
    const [without, withIt] = [run(0.03), run(0.03, 'benefits')];
    expect(last(withIt, 'noIncome')).toBeLessThan(0.8 * last(without, 'noIncome'));
    expect(withIt.metrics.consumption.values.at(-1)!).toBeGreaterThan(
      without.metrics.consumption.values.at(-1)!,
    );
    expect(withIt.metrics.publicDebt.values.at(-1)!).toBeGreaterThan(
      without.metrics.publicDebt.values.at(-1)!,
    );
  });

  it('is a floor: it also works where the dial pays nothing', () => {
    const [without, withIt] = ([undefined, 'benefits'] as const).map(policy =>
      run(0.03, policy, { benefits: 0 }),
    ) as [Run, Run];
    expect(last(withIt, 'noIncome')).toBeLessThan(0.8 * last(without, 'noIncome'));
  });

  it('makes people look for longer, so new jobs take longer to fill', () => {
    const withJobs = (policy?: PolicyId): Run => {
      const { groups } = scenarioWith(0.03);
      // More new jobs than people without work, so that it depends on who looks.
      const created = groups.office.lost.map((_, k) => (k === 1 ? 0.2 : 0));
      return run(0.03, policy, {
        groups: Object.fromEntries(
          GROUP_IDS.map(id => [id, { ...groups[id], created }]),
        ) as unknown as Scenario['groups'],
      });
    };
    const filledAfter = (of: Run): number => of.metrics.jobsCreated.values[24]!;
    expect(filledAfter(withJobs('benefits'))).toBeLessThan(filledAfter(withJobs()));
  });
});

describe('shorter hours instead of fewer jobs', () => {
  const lostAt = (of: Run, month: number): number => of.metrics.jobsLostShock.values[month]!;

  it('puts off part of the lost jobs, but saves none whose work is gone for good', () => {
    const [without, withIt] = [run(0.03), run(0.03, 'shortTime')];
    expect(lostAt(withIt, 24)).toBeLessThan(0.95 * lostAt(without, 24));
    // Six years after the last loss they are all gone.
    expect(lostAt(withIt, 120) / lostAt(without, 120)).toBeCloseTo(1, 3);
    expect(withIt.metrics.policyCost.values[24]!).toBeGreaterThan(0);
  });

  it('gives a job back when the customers return within a year', () => {
    // One bad year, then many new jobs, so that people buy again.
    const { groups } = scenarioWith(0.03);
    const bumpy = Object.fromEntries(
      GROUP_IDS.map(id => [
        id,
        {
          ...groups[id],
          lost: groups[id].lost.map((_, k) => (k === 0 ? 0.05 : 0)),
          created: groups[id].created.map((_, k) => (k === 1 ? 0.08 : 0)),
        },
      ]),
    ) as unknown as Scenario['groups'];
    const [without, withIt] = ([undefined, 'shortTime'] as const).map(policy =>
      run(0, policy, { groups: bumpy }),
    ) as [Run, Run];
    const worst = (of: Run): number => Math.max(...of.metrics.jobsLostKnockOn.values);
    expect(worst(withIt)).toBeLessThan(worst(without));
  });
});

describe('jobs from the state', () => {
  const last = (of: Run, metric: MetricId, cause: string): number =>
    of.metrics[metric].causes.find(({ id }) => id === cause)!.values.at(-1)!;

  it('are named as such, and never pass for new jobs or for profits', () => {
    const [without, withIt] = [run(0.03), run(0.03, 'publicJobs')];
    expect(last(withIt, 'employed', 'policy')).toBeGreaterThan(0);
    expect(withIt.metrics.jobsCreated).toEqual(without.metrics.jobsCreated);
    // What they make counts as what it costs, as in published GDP.
    expect(last(withIt, 'gdp', 'policy')).toBeCloseTo(withIt.metrics.policyCost.values.at(-1)!, -3);
    expect(withIt.metrics.unemploymentRate.values.at(-1)!).toBeLessThan(
      without.metrics.unemploymentRate.values.at(-1)!,
    );
  });

  it('cost nobody their health: companies refill fewer places, they lay nobody off for it', () => {
    const died = (of: Run): number => of.people[NODE_IDS.indexOf('diedEarly')]!.at(-1)!;
    expect(died(run(0.03, 'publicJobs'))).toBeLessThanOrEqual(1.005 * died(run(0.03)));
  });

  it('push out as many private jobs as the studies say, and none where they say none', () => {
    const pushedOut = (strength: number): number => {
      const records = EXAMPLE_EFFECTS.map(effect =>
        effect.id === 'public_jobs_crowding_out' ? { ...effect, default: strength } : effect,
      );
      const { metrics } = simulate(
        country,
        scenarioWith(0.03, { policy: 'publicJobs' }),
        records,
        TAXONOMY,
      );
      const cause = metrics.jobsLostKnockOn.causes.find(({ id }) => id === 'policy')!;
      const hired = metrics.employed.causes.find(({ id }) => id === 'policy')!;
      return cause.values.at(-1)! / hired.values.at(-1)!;
    };
    expect(pushedOut(0)).toBe(0);
    expect(pushedOut(1.5)).toBeCloseTo(1.5, 1);
  });
});

describe('training and help with the search', () => {
  const withJobs = (opened: number, policy?: PolicyId): Run => {
    const { groups } = scenarioWith(0.03);
    const created = groups.office.lost.map((_, k) => (k === 3 ? opened : 0));
    return run(0.03, policy, {
      groups: Object.fromEntries(
        GROUP_IDS.map(id => [id, { ...groups[id], created }]),
      ) as unknown as Scenario['groups'],
    });
  };
  const looking = (of: Run, month: number): number =>
    of.people[NODE_IDS.indexOf('benefits')]![month]! +
    of.people[NODE_IDS.indexOf('noIncome')]![month]!;

  const withDisplacement = (share: number): Run =>
    // The rate set so high or so low that unemployment doesn't matter, only the share does.
    simulate(
      country,
      scenarioWith(0.03, { policy: 'training' }),
      EXAMPLE_EFFECTS.map(effect =>
        effect.id === 'almp_displacement_rate'
          ? { ...effect, default: share > 0.5 ? -1 : 2 }
          : effect,
      ),
      TAXONOMY,
    );

  it('gets people into open jobs sooner', () => {
    expect(looking(withJobs(0.6, 'training'), 46)).toBeLessThan(looking(withJobs(0.6), 46));
  });

  it('helps only those who teach if everyone trained takes the job of someone else', () => {
    const without = looking(run(0.03), 120);
    const [none, all] = [withDisplacement(1), withDisplacement(0)];
    const placed = none.metrics.employed.causes.find(({ id }) => id === 'trained')!.values;
    expect(Math.max(...placed)).toBe(0);
    // Schools take on people for what the state buys from them. Their pay is far less than what helps when jobs stand open.
    expect(looking(none, 120)).toBeLessThan(without);
    expect(looking(all, 120)).toBeLessThan(0.97 * without);
    expect(without - looking(none, 120)).toBeLessThan(0.5 * (without - looking(all, 120)));
  });

  it('gives work to no more of those who would be without it than the studies say', () => {
    const all = withDisplacement(0);
    const placed = all.metrics.employed.causes.find(({ id }) => id === 'trained')!.values;
    const longest = EXAMPLE_EFFECTS.find(({ id }) => id === 'almp_employment_long')!.default;
    for (const month of [12, 60, 120]) {
      // Everyone who was trained counts in the studies, also those who have stopped looking or took informal work since.
      const without = all.people
        .slice(GROUP_IDS.length)
        .reduce(
          (sum, values) => sum + values[month]! - values[0]!,
          placed[month]! + all.informal[month]!,
        );
      expect(placed[month]!).toBeGreaterThan(0);
      expect(placed[month]!).toBeLessThanOrEqual(1.01 * longest * without + 1);
    }
  });
});

describe('cheaper hiring', () => {
  const effect = (id: string): number => EXAMPLE_EFFECTS.find(one => one.id === id)!.default;
  const withJobs = (share: number): Run =>
    simulate(
      country,
      scenarioWith(0.03, { policy: 'cheaperHiring' }),
      EXAMPLE_EFFECTS.map(one =>
        one.id === 'hiring_credit_jobs' ? { ...one, default: share } : one,
      ),
      TAXONOMY,
    );
  const causeOf = (result: Run, metric: MetricId, id: string): Float64Array =>
    result.metrics[metric].causes.find(cause => cause.id === id)!.values;

  it('brings no more jobs than the study says for the hires it pays for', () => {
    const result = run(0.03, 'cheaperHiring');
    const jobs = causeOf(result, 'employed', 'hiring');
    // Each hire costs a share of the pay there. The lowest pay gives the most hires that the money can have paid for.
    const lowest = Math.min(...GROUP_IDS.map(id => result.groups[id].pay[0]!));
    for (let month = 12; month <= result.months; month += 12) {
      const hires =
        result.metrics.policyCost.values[month]! / (effect('policy_hiring_credit') * lowest);
      expect(jobs[month]!).toBeGreaterThan(0);
      expect(jobs[month]!).toBeLessThanOrEqual(
        effect('hiring_credit_jobs') * effect('hiring_credit_lasting') * hires,
      );
    }
  });

  it('brings fewer jobs because the money never ends, by as much as the study says', () => {
    const lasting = effect('hiring_credit_lasting');
    expect(lasting).toBeLessThan(0.5);
    const jobsIf = (share: number): number => {
      const result = simulate(
        country,
        scenarioWith(0.03, { policy: 'cheaperHiring' }),
        EXAMPLE_EFFECTS.map(one =>
          one.id === 'hiring_credit_lasting' ? { ...one, default: share } : one,
        ),
        TAXONOMY,
      );
      return causeOf(result, 'employed', 'hiring')[60]! / result.metrics.policyCost.values[60]!;
    };
    expect(jobsIf(1) / jobsIf(lasting)).toBeGreaterThan(0.8 / lasting);
    expect(jobsIf(1) / jobsIf(lasting)).toBeLessThan(1.2 / lasting);
  });

  it('is only a gift to companies if all of these hires would have come anyway', () => {
    const [none, without] = [withJobs(0), run(0.03)];
    expect(Math.max(...causeOf(none, 'employed', 'hiring'))).toBe(0);
    expect(none.metrics.policyCost.values.at(-1)!).toBeGreaterThan(0);
    expect(none.metrics.publicDebt.values.at(-1)!).toBeGreaterThan(
      without.metrics.publicDebt.values.at(-1)!,
    );
    expect(causeOf(none, 'profits', 'policy').at(-1)).toBeCloseTo(
      none.metrics.policyCost.values.at(-1)!,
    );
  });

  it('knows a slump also where people fall back on informal work, and pays for no informal hires', () => {
    const [deep, mild] = [0.03, 0.0005].map(lost =>
      exampleRun(
        exampleCountry('USA', { informal_share: 0.9 }),
        scenarioWith(lost, { policy: 'cheaperHiring' }),
      ),
    ) as [Run, Run];
    const jobsPerDollar = (result: Run): number =>
      causeOf(result, 'employed', 'hiring')[60]! / result.metrics.policyCost.values[60]!;
    expect(jobsPerDollar(deep)).toBeGreaterThan(1.1 * jobsPerDollar(mild));
    const cost = (result: Run): number => result.metrics.policyCost.values[60]!;
    expect(cost(deep)).toBeLessThan(0.2 * cost(run(0.03, 'cheaperHiring')));
  });

  it('brings more jobs in a slump than in normal times', () => {
    const jobsPerDollar = (lost: number): number => {
      const result = run(lost, 'cheaperHiring');
      return causeOf(result, 'employed', 'hiring')[60]! / result.metrics.policyCost.values[60]!;
    };
    expect(jobsPerDollar(0.03)).toBeGreaterThan(1.1 * jobsPerDollar(0.0005));
  });
});

it('the (i) of early deaths says why most answers hardly move them, only while one is chosen', async () => {
  const limitsOf = async (policy?: PolicyId): Promise<string> => {
    const scenario = scenarioWith(0.03, { ...(policy && { policy }) });
    const { limits } = await exampleHost().explain({
      kind: 'simulated',
      scenario,
      month: 12,
      figure: { of: 'people', id: 'diedEarly' },
    });
    return limits;
  };
  expect(await limitsOf('training')).toContain('doesn’t mean that the others save nobody');
  expect(await limitsOf()).not.toContain('save nobody');
});

describe('the (i) while an answer is chosen', () => {
  const OWN_STEPS: Readonly<Record<PolicyId, readonly string[]>> = {
    benefits: [],
    training: [
      'People find work thanks to training',
      'Schools train people without work, and the state pays',
    ],
    shortTime: [],
    publicJobs: [
      'The state hires people',
      'Companies have fewer people because the state hires',
      'Work in jobs from the state',
    ],
    cheaperHiring: [
      'Companies hire people they wouldn’t have hired without the money',
      'The state pays a part of new hires',
    ],
    profitTax: [
      'Everyone gets the same payment',
      'Companies pay more tax on profits',
      'The rise in profits is taxed',
    ],
  };

  it.each(POLICIES.map(({ id }) => id))('names %s, its effects and no other answer', async id => {
    const steps = new Set<string>();
    const scenario = scenarioWith(0.03, { policy: id });
    const host = exampleHost();
    for (const metric of METRIC_IDS) {
      const { causes, effects } = await host.explain({
        kind: 'simulated',
        scenario,
        month: 60,
        figure: { of: 'metric', id: metric },
      });
      causes.forEach(({ name }) => steps.add(name));
      const listed = new Set(effects.map(effect => effect.id));
      expect(POLICIES.find(one => one.id === id)!.effects.filter(one => !listed.has(one))).toEqual(
        [],
      );
    }
    for (const [answer, words] of Object.entries(OWN_STEPS)) {
      expect(words.filter(word => steps.has(word))).toEqual(answer === id ? words : []);
    }
  });
});

describe('what an answer costs in the end', () => {
  const [poor, rich] = [
    exampleCountry('USA', { informal_share: 0.9, benefit_coverage: 0 }),
    exampleCountry('USA', { informal_share: 0.1 }),
  ];
  const cases = POLICIES.flatMap(({ id }) =>
    [poor, rich].map(
      where => [id, where === poor ? 'mostly informal work' : 'mostly formal work', where] as const,
    ),
  );

  it.each(cases)(
    '%s, %s: paid, less what comes back, plus interest and bank rescues, is what the state owes more at the same prices',
    (policy, _, where) => {
      const [without, withIt] = [
        exampleRun(where, scenarioWith(0.03)),
        exampleRun(where, scenarioWith(0.03, { policy })),
      ];
      const over = (id: MetricId): number =>
        withIt.metrics[id].values.reduce(
          (sum, value, month) => sum + value - without.metrics[id].values[month]!,
          0,
        ) / 12;
      const atEnd = (id: 'bankRescue' | 'debtOwed'): number =>
        withIt.metrics[id].values.at(-1)! - without.metrics[id].values.at(-1)!;
      const parts =
        over('policyCost') +
        over('welfareCost') +
        over('healthCost') +
        over('policingCost') +
        over('otherStateSpending') +
        over('interestCost') -
        over('taxRevenue') +
        // Kept as a share of a year of GDP.
        atEnd('bankRescue') * without.metrics.gdp.baseline;
      // The debt is owed in money, so other prices make the same debt weigh more or less.
      const byPrices = ({ metrics }: Run): number =>
        metrics.debtOwed.causes.find(({ id }) => id === 'prices')!.values.at(-1)!;
      const owed = atEnd('debtOwed') - (byPrices(withIt) - byPrices(without));
      expect(Math.abs(parts - owed)).toBeLessThan(1e-6 * without.metrics.gdp.baseline);
    },
  );

  it('is nothing at all once nobody is left on shorter hours, not a trace of the arithmetic', () => {
    const { values } = run(0.03, 'shortTime').metrics.policyCost;
    expect(values.filter(value => value !== 0 && value < 1)).toHaveLength(0);
  });

  it('leaves basic support where it was: longer benefits only pay what comes on top', () => {
    const [without, withIt] = [undefined, 'benefits' as const].map(policy =>
      exampleRun(rich, scenarioWith(0.03, { ...(policy && { policy }) })),
    ) as [Run, Run];
    const support = ({ metrics }: Run): number =>
      metrics.welfareCost.causes.find(({ id }) => id === 'support')!.values[60]!;
    // More people are out of work for longer, so no less support is paid than without the answer, but for the jobs it saves.
    expect(support(without)).toBeGreaterThan(0);
    expect(support(withIt)).toBeGreaterThan(0.85 * support(without));
  });

  it('counts those in informal work for crime, for the part of their pay that they lost', () => {
    const personYears = (informal_share: number): number => {
      const where = exampleCountry('USA', {
        informal_share,
        benefit_coverage: 0,
        assistance_replacement: 0,
      });
      const { people, metrics } = exampleRun(where, scenarioWith(0.03));
      const laidOff = metrics.jobsLostShock.values.at(-1)! + metrics.jobsLostKnockOn.values.at(-1)!;
      return people[NODE_IDS.indexOf('crime')]!.reduce((sum, count) => sum + count, 0) / laidOff;
    };
    const strength = (id: string) => EXAMPLE_EFFECTS.find(one => one.id === id)!.default;
    const [jobLoss, gap] = [strength('lasting_pay_loss'), strength('informal_pay_gap')];
    // The part of their pay that those who fell back lose, before crowding, where 90% of work is informal.
    const lostPay = 1 - ((1 - jobLoss) * (1 - gap)) / (1 - gap * 0.9);
    expect(personYears(0.9)).toBeGreaterThan(0.9 * lostPay * personYears(0.1));
  });
});
