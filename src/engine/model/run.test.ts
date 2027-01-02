import { describe, expect, it } from 'vitest';
import {
  type SimulatedFigure,
  causesAt,
  emptyScenario,
  factOf,
  figuresAt,
  GROUP_IDS,
  INDICATORS,
  METRIC_IDS,
  nodeIndex,
  NODE_IDS,
  presetYears,
  trackFigures,
  WORLD,
  yearCount,
  type GroupId,
  type Progress,
  type Run,
  type Scenario,
  type Simulator,
} from '../../contract';
import { createSimulator, newestOnly } from '../client';
import { EXAMPLE_EFFECTS, exampleCountry, exampleHost, examplePort, exampleRun } from '../example';
import { explainRun, NAMED_FACTS, RULE_LABELS } from '../explain';
import type { PackedEffect } from '../files';
import { linkOwners } from '../owners';
import { TAXONOMY } from '../taxonomy';
import modelOverview from '../../../docs/MODEL.md?raw';
import { CAUSES, type CauseInfo } from './causes';
import { chooseEffect, markBorrowed, readEffects } from './effects';
import { simulate } from './run';

/** Progress through the months of a world, for the messages that a fake worker sends. */
const months = (part: number): Progress => ({ part, doing: 'months', done: part * 100, of: 100 });
import { prepare } from './start';

/** docs/MODEL.md and the pages of docs/model, which together describe the model. */
const modelDoc = [
  modelOverview,
  ...Object.values(
    import.meta.glob<string>('../../../docs/model/*.md', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  ),
].join('\n');

interface Shock {
  lost?: number;
  created?: number;
  pay?: number;
  groups?: readonly GroupId[];
  where?: string;
  from?: number;
  to?: number;
}

/** Loses the same share each year for five years, and creates jobs from the third year on. */
function shocked({
  lost = 0.02,
  created = 0,
  pay = 0.6,
  groups = GROUP_IDS,
  where = 'USA',
  from = 2027,
  to = 2040,
}: Shock): Scenario {
  const quiet = emptyScenario(where, from, to);
  const shock = {
    lost: presetYears('steady', quiet, from, from + 4, lost),
    created: presetYears('steady', quiet, from + 2, to, created),
    pay: Array<number>(yearCount(quiet)).fill(pay),
  };
  return {
    ...quiet,
    groups: { ...quiet.groups, ...Object.fromEntries(groups.map(id => [id, shock])) },
  };
}

const country = exampleCountry('USA', { informal_share: 0.1 });
const run = (shock: Shock, changes: Partial<Scenario> = {}): Run =>
  exampleRun(country, { ...shocked(shock), ...changes });
const lastOf = (result: Run, id: (typeof METRIC_IDS)[number]): number =>
  result.metrics[id].values[result.months]! - result.metrics[id].baseline;

function expectConserved(result: Run): void {
  const moved = NODE_IDS.map(() => new Float64Array(result.months + 1));
  for (const { from, to, people } of result.flows) {
    people.forEach((count, m) => {
      moved[from]![m]! -= count;
      moved[to]![m]! += count;
    });
  }
  for (let m = 0; m <= result.months; m++) {
    const counts = result.people.map(values => values[m]!);
    expect(counts.every(count => Number.isInteger(count) && count >= 0)).toBe(true);
    expect(counts.reduce((a, b) => a + b, 0)).toBe(result.total);
    if (m > 0) {
      expect(counts).toEqual(
        result.people.map((values, node) => values[m - 1]! + moved[node]![m]!),
      );
    }
  }
}

describe.each([
  ['small losses', { lost: 0.01 }],
  ['large losses and new jobs', { lost: 0.12, created: 0.03 }],
  ['every office job gone', { lost: 0.25, groups: ['office'] as const }],
  ['only new jobs', { lost: 0, created: 0.02 }],
])('with %s', (_, shock) => {
  const result = run(shock, { outputKept: 0.7 });

  it('neither creates nor loses people, in any place or month', () => {
    expectConserved(result);
  });

  it('has causes that add up to every change', () => {
    for (const id of METRIC_IDS) {
      const { values, baseline, causes } = result.metrics[id];
      values.forEach((value, m) => {
        const sum = causes.reduce((total, cause) => total + cause.values[m]!, 0);
        expect(Number.isFinite(value)).toBe(true);
        expect(Math.abs(value - baseline - sum) / Math.max(1, Math.abs(baseline))).toBeLessThan(
          1e-9,
        );
      });
    }
  });

  it('keeps the money together', () => {
    const at = (id: (typeof METRIC_IDS)[number], m: number): number =>
      result.metrics[id].values[m]!;
    for (let m = 0; m <= result.months; m += 5) {
      const gdp = at('gdp', m);
      // What is stolen on top of the start was made too, and those who took it have it.
      const stolen = (['crimeCost', 'insuranceLosses'] as const).reduce(
        (sum, id) => sum + at(id, m) - result.metrics[id].baseline,
        0,
      );
      expect((at('labourIncome', m) + at('profits', m) + stolen) / gdp).toBeCloseTo(1, 9);
      const income =
        at('taxOnPay', m) +
        at('taxOnSpending', m) +
        at('taxOnProfits', m) +
        at('otherStateIncome', m);
      const spending =
        at('welfareCost', m) +
        at('healthCost', m) +
        at('policingCost', m) +
        at('interestCost', m) +
        at('otherStateSpending', m) +
        at('policyCost', m);
      expect((income - at('budgetBalance', m)) / spending).toBeCloseTo(1, 9);
      expect(result.fifths.reduce((sum, values) => sum + values[m]!, 0)).toBeCloseTo(1, 9);
    }
  });

  it('keeps every figure close to the people it stands for', () => {
    const track = trackFigures(result);
    for (let m = 0; m <= result.months; m += 11) {
      const nodes = figuresAt(track, m);
      NODE_IDS.forEach((__, node) => {
        const shown = nodes.filter(at => at === node).length;
        const exact = result.people[node]![m]! / track.peoplePerFigure;
        const routes = result.flows.filter(({ from, to }) => from === node || to === node).length;
        expect(Math.abs(shown - exact)).toBeLessThanOrEqual(1 + routes);
      });
    }
  });

  it('keeps occupations inside their group, and kinds of business inside the total', () => {
    for (const m of [0, 50, result.months]) {
      GROUP_IDS.forEach((group, g) => {
        const sum = TAXONOMY.occupations
          .filter(one => one.group === group && one.parent === undefined)
          .reduce(
            (all, { id }) => all + result.occupations.find(one => one.id === id)!.people[m]!,
            0,
          );
        expect(sum).toBe(result.people[g]![m]);
      });
      const inSectors = result.sectors.reduce((all, { people }) => all + people[m]!, 0);
      expect(inSectors).toBe(result.metrics.employed.values[m]);
    }
  });
});

describe('the model', () => {
  it('stays still without a shock', () => {
    const result = run({ lost: 0 });
    for (const id of METRIC_IDS) {
      const { values, baseline } = result.metrics[id];
      const rounding = 1e-12 * Math.max(1, Math.abs(baseline));
      values.forEach(value => expect(Math.abs(value - baseline)).toBeLessThan(rounding));
    }
    expect(result.flows.every(({ people }) => people.every(count => count === 0))).toBe(true);
    expect(result.unrest).toEqual([]);
  });

  it('leaves building of homes as it is without a shock, and builds fewer when households earn less', () => {
    const homesOf = (result: ReturnType<typeof run>) =>
      result.metrics.investment.causes.find(({ id }) => id === 'homes')!.values;
    expect([...homesOf(run({ lost: 0 }))].every(value => value === 0)).toBe(true);
    const hit = homesOf(run({ lost: 0.05 }));
    expect(hit[24]!).toBeLessThan(0);
  });

  it('gives the same run for the same input', () => {
    expect(run({ lost: 0.05 })).toEqual(run({ lost: 0.05 }));
  });

  it('loses exactly what was drawn', () => {
    const result = run({ lost: 0.03 });
    const jobs = result.metrics.employed.baseline;
    expect(result.metrics.jobsLostShock.values[60]! / jobs).toBeCloseTo(0.15, 3);
  });

  it('keeps what companies can produce when output is kept, while demand still falls', () => {
    const result = run({ lost: 0.05 }, { outputKept: 1 });
    // Only people who fear for their jobs get a little less done.
    const { values, causes } = result.metrics.capacity;
    const worry = causes.find(({ id }) => id === 'worry')!.values;
    values.forEach((value, m) =>
      expect(value - worry[m]!).toBeCloseTo(country.facts.gdp!.value, 0),
    );
    expect(lastOf(result, 'consumption')).toBeLessThan(0);
    expect(lastOf(result, 'gdp')).toBeLessThan(0);
    expect(lastOf(result, 'profits')).toBeGreaterThan(0);
  });

  it('produces less when output is not kept', () => {
    expect(lastOf(run({ lost: 0.05 }, { outputKept: 0 }), 'gdp')).toBeLessThan(
      lastOf(run({ lost: 0.05 }, { outputKept: 1 }), 'gdp'),
    );
  });

  it('makes ten times the losses more than ten times as bad', () => {
    const [small, large] = [run({ lost: 0.002 }), run({ lost: 0.02 })];
    // GDP isn't among them. Where the central bank makes up for a small loss but not for a large one, it is far more than ten times
    // as bad (24 times in the USA), and where no bank helps in either it is less (8 times in Germany, measured on 2026-12-30).
    for (const id of ['badLoans', 'unrestChance'] as const) {
      expect(lastOf(large, id) / lastOf(small, id)).toBeGreaterThan(10);
    }
  });

  it('never makes hardship look better while fewer people work', () => {
    const { metrics, months } = run({ lost: 0.08 });
    for (let m = 1; m <= months; m++) {
      expect(metrics.employed.values[m]).toBeLessThan(metrics.employed.baseline);
      for (const id of [
        'mortgageDefaults',
        'badLoans',
        'gini',
        'resentment',
        'unrestChance',
        'crimeCost',
      ] as const) {
        expect(metrics[id].values[m]).toBeGreaterThanOrEqual(metrics[id].baseline);
      }
      expect(metrics.housePrices.values[m]).toBeLessThanOrEqual(1);
    }
  });

  it('lowers pay where office workers crowd in, although no job was lost there', () => {
    const { groups } = run({ lost: 0.1, groups: ['office', 'knowledge'] });
    expect(groups.services.pay.at(-1)! / groups.services.pay[0]!).toBeLessThan(0.99);
  });

  it('never gives a fifth of the people less than nothing, however sudden the shock', () => {
    const result = run({ lost: 0.6, to: 2030 });
    for (let m = 0; m <= result.months; m++) {
      const shares = result.fifths.map(values => values[m]!);
      expect(shares.every(share => share >= 0)).toBe(true);
      expect(shares.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9);
    }
    const mild = run({ lost: 0.02 }).fifths[0]!;
    expect(mild.every(share => share > 0)).toBe(true);
    // Somewhere with a fifth without income from the start, the shares must still be numbers.
    const poor = exampleCountry('ZAF', { unemployment_rate: 0.4, benefit_coverage: 0.1 });
    exampleRun(poor, shocked({ lost: 0.02, where: 'ZAF' })).fifths.forEach(values =>
      values.forEach(share => expect(Number.isFinite(share)).toBe(true)),
    );
  });

  it('gives the chance of unrest a range that it always lies in', async () => {
    const world = await exampleHost().world(shocked({ where: WORLD, lost: 0.03 }));
    for (const result of [run({ lost: 0.06 }), run({ lost: 0, created: 0.02 }), world.total]) {
      const { low, high } = result.unrestRange;
      result.metrics.unrestChance.values.forEach((chance, m) => {
        expect(low[m]).toBeLessThan(chance);
        expect(high[m]).toBeGreaterThan(chance);
      });
    }
  });

  it('lets people who stopped looking try again, but not those who retired', () => {
    const left = (rate: number): number =>
      simulate(
        country,
        shocked({ lost: 0.05 }),
        EXAMPLE_EFFECTS.map(one =>
          one.id === 'return_to_workforce' ? { ...one, default: rate } : one,
        ),
        TAXONOMY,
      ).people[NODE_IDS.indexOf('leftWorkforce')]!.at(-1)!;
    expect(left(0.05)).toBeLessThan(left(0));
    expect(left(1)).toBeGreaterThan(0);
  });

  it('counts early deaths and illness for those laid off, not again for each who trades places', () => {
    const years = 10;
    const once = simulate(
      country,
      (() => {
        const quiet = emptyScenario('USA', 2027, 2036);
        const lost = [0.02, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        const shock = { lost, created: lost.map(() => 0), pay: lost.map(() => 1) };
        return {
          ...quiet,
          groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
        };
      })(),
      EXAMPLE_EFFECTS,
      TAXONOMY,
    );
    const effect = (id: string): number => EXAMPLE_EFFECTS.find(one => one.id === id)!.default;
    const { jobsLostShock, jobsLostKnockOn } = once.metrics;
    // Jobs lost to lower sales are counted less those that came back. Whoever lost one was laid off all the same.
    const lostToSales = jobsLostKnockOn.values.reduce(
      (sum, now, m, all) => sum + Math.max(0, now - (all[m - 1] ?? 0)),
      0,
    );
    const laidOff = jobsLostShock.values.at(-1)! + lostToSales;
    const usual = country.facts.working_age_death_rate!.value / 100_000;
    const longest =
      effect('mortality_after_job_loss') -
      1 +
      (years - 1) * (effect('mortality_after_job_loss_long') - 1);
    const deaths = once.people[NODE_IDS.indexOf('diedEarly')]!.at(-1)!;
    expect(deaths).toBeLessThanOrEqual(1.05 * laidOff * usual * longest);
    expect(deaths).toBeGreaterThan(0.6 * laidOff * usual * longest);
    const fellIll = once.flows
      .filter(({ to }) => to === NODE_IDS.indexOf('ill'))
      .reduce((sum, { people }) => sum + people.reduce((a, b) => a + b, 0), 0);
    const mostIll = effect('illness_normal_entry') * (effect('illness_after_job_loss') - 1);
    // Those who leave work as disabled come out of the illness still due, and are more where the country's share is larger.
    const disabled = country.facts.early_exit_disabled_share?.value ?? 0;
    expect(fellIll).toBeLessThanOrEqual(1.05 * laidOff * Math.max(mostIll, disabled));
  });

  it('lets people fall back on informal work the more, the more work is informal, for less pay', () => {
    const inCountry = (informal: number): Run =>
      exampleRun(exampleCountry('USA', { informal_share: informal }), shocked({ lost: 0.03 }));
    const [none, formal, middle, mostly] = [0, 0.1, 0.45, 0.9].map(inCountry) as [
      Run,
      Run,
      Run,
      Run,
    ];
    expect(none.informal.every(count => count === 0)).toBe(true);
    expect(formal.informal.at(-1)!).toBeGreaterThan(0);
    expect(middle.informal.at(-1)!).toBeGreaterThan(formal.informal.at(-1)!);
    expect(mostly.informal.at(-1)!).toBeGreaterThan(middle.informal.at(-1)!);
    expect(lastOf(middle, 'unemploymentRate')).toBeLessThan(lastOf(formal, 'unemploymentRate'));
    expect(lastOf(mostly, 'unemploymentRate')).toBeLessThan(lastOf(middle, 'unemploymentRate'));
    // The new work pays less. Average pay as a whole need not fall more, because fewer people crowd into the other jobs.
    const byNewJobs = (result: Run): number =>
      result.metrics.averagePay.causes.find(({ id }) => id === 'newJobs')!.values[result.months]!;
    expect(byNewJobs(mostly)).toBeLessThan(byNewJobs(none));
    // Still worse than no shock.
    expect(lastOf(mostly, 'gdp')).toBeLessThan(0);
    expect(lastOf(mostly, 'labourIncome')).toBeLessThan(0);
    expectConserved(mostly);
    for (const id of ['averagePay', 'labourIncome', 'employed'] as const) {
      const { values, baseline, causes } = mostly.metrics[id];
      const sum = causes.reduce((all, cause) => all + cause.values[60]!, 0);
      expect(Math.abs(values[60]! - baseline - sum) / baseline).toBeLessThan(1e-9);
    }
  });

  it('lets those with informal work take normal jobs, and hold pay down as far as our rule says', () => {
    const poor = exampleCountry('USA', { informal_share: 0.9 });
    const scenario = shocked({ lost: 0.03, created: 0.0075, pay: 1, to: 2045 });
    const [none, all] = [0, 1].map(share =>
      simulate(
        poor,
        scenario,
        EXAMPLE_EFFECTS.map(effect =>
          effect.id === 'informal_still_looking' ? { ...effect, default: share } : effect,
        ),
        TAXONOMY,
      ),
    );
    expect(Math.max(...all!.informal)).toBeGreaterThan(all!.informal.at(-1)!);
    const byPay = (result: Run, month: number): number =>
      result.metrics.labourIncome.causes.find(({ id }) => id === 'pay')!.values[month]!;
    const most = all!.informal.indexOf(Math.max(...all!.informal));
    expect(byPay(all!, most)).toBeLessThan(0);
    expect(byPay(all!, most)).toBeLessThan(byPay(none!, most));
    expect(byPay(all!, all!.months)).toBeLessThan(byPay(none!, all!.months));
  });

  it('never stops all building, however strong the effects are, and splits the fall between sales and banks', () => {
    const strongest = EXAMPLE_EFFECTS.map(effect =>
      ['credit_tightening', 'mortgage_arrears_without_work'].includes(effect.id)
        ? { ...effect, default: effect.high }
        : // The fewer months companies take to close a gap, the more they cut.
          effect.id === 'capital_gap_months'
          ? { ...effect, default: effect.low }
          : effect,
    );
    const { investment } = simulate(country, shocked({ lost: 0.15 }), strongest, TAXONOMY).metrics;
    const left = investment.values.map(value => value / investment.baseline);
    expect(Math.min(...left)).toBeGreaterThan(0);
    expect(Math.min(...left)).toBeLessThan(0.7);
    // Banks that lose money never lend more than before. Companies whose machines wore out while nobody lent want more of them
    // later, so the part of sales may rise above its start, but both pull down where investment is lowest.
    const [sales, credit] = ['sales', 'credit'].map(
      id => investment.causes.find(cause => cause.id === id)!.values,
    );
    const worst = left.indexOf(Math.min(...left));
    expect(Math.max(...credit!)).toBeLessThanOrEqual(1e-6 * investment.baseline);
    expect(sales![worst]!).toBeLessThan(0);
    expect(credit![worst]!).toBeLessThan(0);
  });

  it('never lets anyone buy less than nothing, even with every job gone and nobody doing the work', () => {
    const { consumption, investment } = run({ lost: 0.2, pay: 1 }, { outputKept: 0 }).metrics;
    expect(Math.min(...consumption.values)).toBeGreaterThanOrEqual(0);
    expect(Math.min(...investment.values)).toBeGreaterThanOrEqual(0);
  });

  it('leaves a country poorer when fewer jobs come back than were lost and nobody does the lost work', () => {
    for (const informal_share of [0, 0.9]) {
      const { gdp } = exampleRun(exampleCountry('USA', { informal_share }), {
        ...shocked({ lost: 0.03, created: 0.0075, pay: 1, to: 2045 }),
        outputKept: 0,
      }).metrics;
      for (let m = 12; m < gdp.values.length; m += 12) {
        expect(gdp.values[m]!).toBeLessThan(gdp.baseline);
      }
    }
  });

  it('lets owners get and spend higher profits little by little', () => {
    const { consumption, profits } = run({ lost: 0.05, to: 2036 }, { outputKept: 1 }).metrics;
    const owners = consumption.causes.find(({ id }) => id === 'owners')!.values;
    /** What owners spend at a month for each dollar of profits won until then. */
    const spentOf = (month: number): number =>
      owners[month]! / (profits.values[month]! - profits.baseline);
    expect(profits.values[12]!).toBeGreaterThan(profits.baseline);
    expect(spentOf(6)).toBeGreaterThan(0);
    expect(spentOf(6)).toBeLessThan(0.5 * spentOf(100));
  });

  it('lowers income tax only in proportion to the jobs when nobody earns less', () => {
    // Informal work pays less, so nobody offers any here.
    const none = { value: 0, year: 2025, quality: 'estimated' } as const;
    const facts = { ...country.facts, informal_share: none, informal_share_nonfarm: none };
    const steadyPay = EXAMPLE_EFFECTS.map(effect =>
      ['wage_curve', 'lasting_pay_loss', 'cost_price_pass_through'].includes(effect.id)
        ? { ...effect, default: 0 }
        : effect,
    );
    const { taxOnPay, labourIncome, averagePay } = simulate(
      { ...country, facts },
      shocked({ lost: 0.05 }),
      steadyPay,
      TAXONOMY,
    ).metrics;
    const fall = (series: typeof taxOnPay): number => 1 - series.values[60]! / series.baseline;
    expect(Math.abs(fall(averagePay))).toBeLessThan(0.02);
    expect(fall(labourIncome)).toBeGreaterThan(0.1);
    expect(fall(taxOnPay) / fall(labourIncome)).toBeCloseTo(1, 1);
  });

  it('leaves more people without income when benefits are cut', () => {
    const at = (benefits: number): number =>
      run({ lost: 0.05 }, { benefits }).people[NODE_IDS.indexOf('noIncome')]![60]!;
    expect(at(0)).toBeGreaterThan(at(1));
    expect(at(1)).toBeGreaterThan(at(2));
  });

  it('is better off with new jobs, and more so when they pay well', () => {
    const none = lastOf(run({ lost: 0.04 }), 'gdp');
    const poor = lastOf(run({ lost: 0.04, created: 0.02, pay: 0.4 }), 'gdp');
    const good = lastOf(run({ lost: 0.04, created: 0.02, pay: 1 }), 'gdp');
    expect(poor).toBeGreaterThan(none);
    expect(good).toBeGreaterThan(poor);
  });
});

describe('new jobs alone', () => {
  const HARM = ['leftWorkforce', 'ill', 'crime', 'diedEarly'] as const;
  const cases = [0.6, 1, 1.3].flatMap(pay =>
    [GROUP_IDS, ['office'], ['executive'], ['farming']].map(
      groups => [pay, groups.length === 1 ? groups[0]! : 'all', groups] as const,
    ),
  );

  it.each(cases)('harm nobody, at %s of the usual pay, in %s', (pay, _, groups) => {
    const result = run({ lost: 0, created: 0.03, pay, groups: groups as readonly GroupId[] });
    for (const id of HARM) {
      expect(Math.max(...result.people[nodeIndex(id)]!)).toBe(0);
    }
    expect(Math.min(...result.metrics.employed.values)).toBe(result.metrics.employed.baseline);
    expect(lastOf(result, 'employed')).toBeGreaterThan(0);
  });
});

describe('basic income support', () => {
  const place = (support: number, coverage = 0.6): ReturnType<typeof exampleCountry> =>
    exampleCountry('USA', {
      informal_share: 0.1,
      benefit_months: 12,
      benefit_coverage: 0.8,
      assistance_replacement: support,
      assistance_coverage: coverage,
    });
  const shock = shocked({ lost: 0.03, to: 2036 });
  const [none, food, real] = [0, 0.06, 0.35].map(support => exampleRun(place(support), shock)) as [
    Run,
    Run,
    Run,
  ];
  const end = (result: Run, id: (typeof NODE_IDS)[number]): number =>
    result.people[nodeIndex(id)]!.at(-1)!;

  it('starts where unemployment benefits end, and leaves fewer people without income', () => {
    expect(end(real, 'noIncome')).toBeLessThan(0.6 * end(none, 'noIncome'));
    expect(end(real, 'benefits')).toBeGreaterThan(end(none, 'benefits'));
    expectConserved(real);
  });

  it('costs the state money and keeps up spending', () => {
    expect(lastOf(real, 'welfareCost')).toBeGreaterThan(lastOf(none, 'welfareCost'));
    expect(lastOf(real, 'consumption')).toBeGreaterThan(lastOf(none, 'consumption'));
    const support = real.metrics.welfareCost.causes.find(({ id }) => id === 'support')!;
    expect(support.values.at(-1)!).toBeGreaterThan(0);
  });

  it('goes on when unemployment benefits are cut to nothing', () => {
    const cut = exampleRun(place(0.35), { ...shock, benefits: 0 });
    const without = exampleRun(place(0), { ...shock, benefits: 0 });
    expect(end(cut, 'benefits')).toBeGreaterThan(1.5 * end(without, 'benefits'));
  });

  it('is no income where it is only food help', () => {
    expect(food.people).toEqual(none.people);
    expect(food.metrics.welfareCost.values).toEqual(none.metrics.welfareCost.values);
  });
});

describe('unemployment benefits', () => {
  it('pay a share of what people earned after tax, as the records say', () => {
    const rich = exampleCountry('USA', {
      benefit_coverage: 1,
      benefit_replacement: 0.6,
      benefit_months: 24,
      assistance_replacement: 0,
      unemployment_rate: 0.05,
      average_pay: 9500,
    });
    const quiet = emptyScenario('USA', 2027, 2027);
    const one = { lost: [0.04], created: [0], pay: [1] };
    const { metrics, people } = exampleRun(rich, {
      ...quiet,
      groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, one])) },
    });
    const { labourIncome, taxOnPay, employed, welfareCost } = metrics;
    const afterTax = (labourIncome.baseline - taxOnPay.baseline) / employed.baseline;
    const onBenefits = people[nodeIndex('benefits')]!;
    const each =
      (welfareCost.values[12]! - welfareCost.baseline) / (onBenefits[12]! - onBenefits[0]!);
    expect(each / afterTax).toBeGreaterThan(0.6 * 0.9);
    expect(each / afterTax).toBeLessThan(0.6 * 1.1);
  });
});

describe('crime', () => {
  it('lasts for years after a layoff, as Britto and others found, and does not vanish while people stay without income', () => {
    const poor = exampleCountry('USA', {
      informal_share: 0.1,
      benefit_months: 6,
      assistance_replacement: 0,
      job_finding_rate: 0.05,
    });
    const quiet = emptyScenario('USA', 2027, 2036);
    const lost = [0.1, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const shock = { lost, created: lost.map(() => 0), pay: lost.map(() => 1) };
    const { people } = exampleRun(poor, {
      ...quiet,
      groups: { ...quiet.groups, ...Object.fromEntries(GROUP_IDS.map(id => [id, shock])) },
    });
    const crime = people[nodeIndex('crime')]!;
    expect(crime[42]!).toBeGreaterThan(0.5 * Math.max(...crime));
  });
});

describe('output kept', () => {
  it('means what it says: with every job gone and 0% kept, nothing can be produced', () => {
    const all = { lost: 1, to: 2030, created: 0 };
    const at = (outputKept: number): number => {
      const { capacity, gdp } = exampleRun(country, {
        ...shocked(all),
        outputKept,
        groups: Object.fromEntries(
          GROUP_IDS.map(id => [
            id,
            { lost: [1, 0, 0, 0], created: [0, 0, 0, 0], pay: [1, 1, 1, 1] },
          ]),
        ) as unknown as Scenario['groups'],
      }).metrics;
      expect(Math.min(...gdp.values)).toBeGreaterThan(-1);
      return capacity.values[12]! / capacity.baseline;
    };
    expect(at(0)).toBeLessThan(0.001);
    expect(at(0.5)).toBeCloseTo(0.5, 2);
    expect(at(1)).toBeCloseTo(1, 2);
  });

  it('is made up for by as many new jobs with the usual pay', () => {
    const result = run(
      { lost: 0.02, created: 0.02, pay: 1, groups: ['office'], from: 2027, to: 2045 },
      { outputKept: 0 },
    );
    const { lost, created } = Object.fromEntries(
      result.metrics.capacity.causes.map(({ id, values }) => [id, values[result.months]!]),
    ) as { lost: number; created: number };
    const drawn = (id: 'jobsLostShock' | 'jobsCreated'): number => lastOf(result, id);
    expect(created / drawn('jobsCreated') / (-lost / drawn('jobsLostShock'))).toBeCloseTo(1, 3);
  });
});

describe('the evidence', () => {
  /** What homes worth less do to spending. The study is there, but the link stays off until housing wealth by country is in the data. What people
   * spend of what they own more is read only behind a switch (`wants` in NewRules), so today's rules don't lean on it. */
  const AWAITED: readonly string[] = ['wealth_effect_housing', 'wealth_effect_stocks'];
  /** Leans on everything: two groups hit differently, new jobs, output partly lost. */
  const scenario = {
    ...shocked({ lost: 0.05, created: 0.02 }),
    outputKept: 0.5,
    groups: {
      ...shocked({ lost: 0.05, created: 0.02 }).groups,
      office: shocked({ lost: 0.15 }).groups.office,
    },
  };
  const fingerprint = (records: readonly PackedEffect[]): string => {
    const { metrics, people } = simulate(country, scenario, records, TAXONOMY);
    return JSON.stringify([
      METRIC_IDS.map(id => metrics[id].values.at(-1)),
      people.map(p => p.at(-1)),
    ]);
  };
  const usual = fingerprint(EXAMPLE_EFFECTS);
  const ids = [...new Set(EXAMPLE_EFFECTS.map(({ id }) => id))];
  const used = ids.filter(
    id =>
      fingerprint(
        EXAMPLE_EFFECTS.map(one => (one.id === id ? { ...one, default: one.default * 1.1 } : one)),
      ) !== usual,
  );

  it('is named by a cause, so that the (i) can show it', () => {
    const named = Object.values<readonly CauseInfo[]>(CAUSES).flatMap(causes =>
      causes.flatMap(({ effects }) => effects ?? []),
    );
    expect(used.length).toBeGreaterThan(35);
    expect(used.filter(id => !named.includes(id))).toEqual([]);
    expect(named.filter(id => !ids.includes(id) && !AWAITED.includes(id))).toEqual([]);
  });

  it('is marked where it comes from richer countries, and may then be no effect at all', () => {
    const poor = { ...exampleCountry('ETH'), incomeLevel: 'Low income' };
    const deaths = chooseEffect(EXAMPLE_EFFECTS, 'mortality_after_job_loss', poor)!;
    expect(markBorrowed(deaths, poor)).toMatchObject({ borrowed: true, low: 1 });
    expect(markBorrowed(deaths, country)).toBe(deaths);
  });

  it('reaches no effect at the right end, also below zero, and never the strongest effect', () => {
    const poor = { ...exampleCountry('ETH'), incomeLevel: 'Low income' };
    const effect = chooseEffect(EXAMPLE_EFFECTS, 'mortality_after_job_loss', poor)!;
    const ends = (form: string, low: number, high: number) => {
      const marked = markBorrowed({ ...effect, form, low, high }, poor);
      return [marked.low, marked.high];
    };
    expect(ends('rate', -0.02, -0.05)).toEqual([0, -0.05]);
    expect(ends('rate', 0.1, 0.3)).toEqual([0, 0.3]);
    expect(ends('rate', -0.1, 0.3)).toEqual([-0.1, 0.3]);
    // A fall in home values that does as much as losing the job: zero would mean that any fall does.
    expect(ends('equivalence', 0.25, 0.45)).toEqual([0.25, 0.45]);
  });

  it('stands in docs/model/equations.md, else the sheet leaves a rule out without a word', () => {
    expect(RULE_LABELS.filter(label => !modelDoc.includes(`**${label}. `))).toEqual([]);
  });

  it('is in docs/MODEL.md or docs/model, which name nothing that does not exist', () => {
    const inDocs = [...modelDoc.matchAll(/`([a-z]+(?:_[a-z]+)+)`/g)].map(([, id]) => id!);
    const indicators: readonly string[] = INDICATORS.map(({ id }) => id);
    expect(used.filter(id => !inDocs.includes(id))).toEqual([]);
    expect(
      inDocs.filter(id => !ids.includes(id) && !indicators.includes(id) && !AWAITED.includes(id)),
    ).toEqual([]);
  });
});

describe('the host', () => {
  const host = exampleHost();

  it('adds up the world, and every country of it can be opened', async () => {
    const scenario = shocked({ where: WORLD, lost: 0.03 });
    const { countries, series, total, informal } = await host.world(scenario);
    expectConserved(total);
    const alone = await host.runInWorld(scenario, countries[1]!);
    const at = total.months + 1 + 40;
    expect(series.unemploymentRate[at]).toBeCloseTo(alone.metrics.unemploymentRate.values[40]!, 6);
    // Who fell back on informal work, by country, so that the map can count the jobs that companies lost.
    expect(informal[at]).toBeCloseTo(alone.informal[40]!, -1);
    expect(informal.length).toBe(series.employed.length);
  });

  it('does not run again for a question about the run on screen', async () => {
    const scenario = shocked({ lost: 0.05 });
    const first = await host.run(scenario);
    expect(await host.run({ ...scenario })).toBe(first);
    expect(await host.run({ ...scenario, seed: 9 })).not.toBe(first);
    const everywhere = { ...scenario, where: WORLD };
    expect(await host.world(everywhere)).toBe(await host.world({ ...everywhere }));
  });

  it('says what puts people in a place, before anything else', async () => {
    const scenario = shocked({ lost: 0.05 });
    const told = await host.explain({
      kind: 'simulated',
      scenario,
      month: 60,
      figure: { of: 'people', id: 'diedEarly' },
    });
    expect(told.facts[0]?.indicator).toBe('working_age_death_rate');
    expect(told.effects[0]?.id).toBe('mortality_after_job_loss');
  });

  it('names every fact that a run reads, and no other', () => {
    const read = new Set<string>();
    // Tax steps are absent from this example. Supply a complete schedule so the
    // run also reads the pay at which each of its thresholds is expressed.
    const withLaw = exampleCountry(country.iso3, {
      'income_tax_from:s1': 0,
      'income_tax_rate:s1': 0.1,
      'worker_contribution_from:s1': 0,
      'worker_contribution_rate:s1': 0.05,
      'company_contribution_from:s1': 0,
      'company_contribution_rate:s1': 0.05,
    });
    const record = (input: typeof withLaw.facts) =>
      new Proxy(input, {
        get: (all, key) => {
          read.add(String(key).split(':')[0]!);
          return all[String(key)];
        },
      });
    const facts = record(withLaw.facts);
    exampleRun({ ...country, facts }, { ...shocked({ created: 0.01 }), lossesWithin: 'exposure' });
    // Both branches matter. The monthly schedule replaces the single rate only
    // when the country supplies a final payment and the following zero.
    expect(read.has('benefit_steps')).toBe(false);
    // A floating share is relevant only when this country's opening debt has a maturity schedule.
    expect(read.has('state_debt_floating')).toBe(false);
    const scheduled = exampleCountry(country.iso3, {
      state_debt_due_year: 0.2,
      state_debt_floating: 0.1,
      benefit_paid_months: 6,
      'benefit_steps:m1': 0.6,
      'benefit_steps:m4': 0.45,
      'benefit_steps:m7': 0,
    });
    exampleRun({ ...country, facts: record(scheduled.facts) }, shocked({ created: 0.01 }));
    expect(read.has('benefit_steps')).toBe(true);
    expect(read.has('state_debt_floating')).toBe(true);
    // Read only where all countries run together.
    linkOwners([{ ...country, facts }]);
    // A rate is read only where the kind of money is known, and this country says nothing of it.
    // What a bank bought to hold its money down is read only of a bank that did.
    expect([...new Set([...read, 'policy_rate', 'money_held_down_bought'])].sort()).toEqual(
      [...NAMED_FACTS].sort(),
    );
  });

  it('says at the interest of the state what doesn’t move it yet', async () => {
    for (const id of ['interestCost', 'publicDebt'] as const) {
      const { limits } = await host.explain({
        kind: 'simulated',
        scenario: shocked({ lost: 0.05 }),
        month: 60,
        figure: { of: 'metric', id },
      });
      expect(limits, id).toContain('lenders don’t ask for more when the state owes more');
    }
  });

  it('borrows no evidence for the world as a whole', async () => {
    const told = await host.explain({
      kind: 'simulated',
      scenario: shocked({ where: WORLD, lost: 0.05 }),
      month: 60,
      figure: { of: 'metric', id: 'gdp' },
    });
    expect(told.effects.length).toBeGreaterThan(5);
    expect(told.effects.filter(({ borrowed }) => borrowed)).toEqual([]);
    expect(told.limits).toContain('Some effects were studied only in richer countries');
  });

  it('says who sets the rate, and that nobody publishes it, rather than showing 0%', () => {
    const nothing = { records: {}, library: { sources: {}, methods: {}, equations: {} } };
    const peg = (more: Record<string, number>) => {
      const held = exampleCountry('ARE', { 'monetary_regime:peg|USD|none': 1, ...more });
      const scenario = shocked({ where: 'ARE', lost: 0.05 });
      const run = exampleRun(held, scenario);
      const why = (figure: SimulatedFigure) =>
        explainRun(
          held,
          run,
          { kind: 'simulated', scenario, month: 60, figure },
          EXAMPLE_EFFECTS,
          nothing,
        );
      return { run, why };
    };
    const known = peg({ policy_rate: 0.04 });
    expect(known.run.money?.policyRate?.values[60]).toBe(0.04);
    expect(known.why({ of: 'money', id: 'priceLevel' }).limits).not.toContain('Nobody publishes');
    const { run, why } = peg({});
    expect(run.money?.regime).toBe('peg');
    expect(run.money?.policyRate).toBeUndefined();
    expect(why({ of: 'metric', id: 'gdp' }).limits).toContain(
      'follows that of the US Federal Reserve, which this country’s slump doesn’t move. Nobody publishes',
    );
    expect(() => why({ of: 'money', id: 'policyRate' })).toThrow();
  });

  it('explains facts and simulated numbers', async () => {
    const facts = await host.explain({ kind: 'facts', iso3: 'USA', keys: ['gdp'] });
    expect(facts.facts.map(({ key, unit }) => [key, unit])).toEqual([['gdp', 'usd_per_year']]);
    const scenario = shocked({ lost: 0.05 });
    const figure = { of: 'metric', id: 'gdp' } as const;
    const told = await host.explain({ kind: 'simulated', scenario, month: 60, figure });
    expect(told.causes).toEqual(causesAt((await host.run(scenario)).metrics.gdp, 60));
    expect(told.effects.map(({ id }) => id)).toContain('jobs_per_output_years');
  });
});

describe('the way to the worker', () => {
  it('passes progress on until the answer comes', async () => {
    const { port, answer } = examplePort(({ id, call, args }) => {
      // A function can't be sent to a worker.
      expect([call, args]).toEqual(['world', [scenario]]);
      // As with a real worker, no message arrives before the call is over.
      queueMicrotask(() => {
        [0.1, 0.6].forEach(part => answer({ id, progress: months(part) }));
        answer({ id, ok: true, value: 'the world' });
      });
    });
    const simulator = createSimulator(port);
    const scenario = shocked({ where: WORLD });
    const heard: number[] = [];
    expect(await simulator.world(scenario, ({ part }) => heard.push(part))).toBe('the world');
    expect(heard).toEqual([0.1, 0.6]);
  });

  it('stops waiting for a scenario that is cancelled, and asks again for it later', async () => {
    const { port, answer } = examplePort();
    const simulator = createSimulator(port);
    const scenario = shocked({ lost: 0.05 });
    const first = simulator.run(scenario);
    const waiting = simulator.run(shocked({ lost: 0.05 }));
    const other = simulator.world(shocked({ where: WORLD }));
    simulator.cancel(scenario);
    expect(await first).toBeUndefined();
    expect(await waiting).toBeUndefined();
    // A late answer to a cancelled call is dropped, others are still answered.
    answer({ id: 0, ok: true, value: 'too late' });
    answer({ id: 1, ok: true, value: 'the world' });
    expect(await other).toBe('the world');
    // The cancel itself went to the worker as call 2, so that it stops the work there.
    answer({ id: 2, ok: true, value: undefined });
    const again = simulator.run(scenario);
    answer({ id: 3, ok: true, value: 'the run' });
    expect(await again).toBe('the run');
  });

  it('tells how far a run of one country is, every three months', async () => {
    const heard: Progress[] = [];
    await exampleHost().run(shocked({ lost: 0.03 }), progress => heard.push(progress));
    expect(heard.map(({ doing }) => doing)).toEqual(heard.map(() => 'months'));
    expect(heard.at(-1)).toMatchObject({ part: 1, done: heard.at(-1)!.of });
    expect(heard.map(({ part }) => part)).toEqual(
      [...heard.map(({ part }) => part)].sort((a, b) => a - b),
    );
  });

  it('tells nothing more to an older call once a newer one is made', () => {
    const { port, answer } = examplePort();
    const simulator = createSimulator(port);
    const heard: number[] = [];
    void simulator.world(shocked({ where: WORLD }), ({ part }) => heard.push(part));
    answer({ id: 0, progress: months(0.2) });
    void simulator.world(shocked({ where: WORLD, lost: 0.05 }));
    answer({ id: 0, progress: months(0.4) });
    answer({ id: 1, progress: months(0.4) });
    expect(heard).toEqual([0.2]);
  });

  it('shares one answer and its progress among equal calls', async () => {
    let asked = 0;
    const { port, answer } = examplePort(() => asked++);
    const simulator = createSimulator(port);
    const [first, second]: [number[], number[]] = [[], []];
    const one = simulator.world(shocked({ where: WORLD }), ({ part }) => first.push(part));
    const same = simulator.world(shocked({ where: WORLD }), ({ part }) => second.push(part));
    answer({ id: 0, progress: months(0.3) });
    answer({ id: 0, ok: true, value: 'the world' });
    expect(await Promise.all([one, same])).toEqual(['the world', 'the world']);
    expect([asked, first, second]).toEqual([1, [0.3], [0.3]]);
  });

  it.each([
    ['closed', (simulator: Simulator) => simulator.dispose(), 'was closed'],
    ['broken', (_: Simulator, fail: (message: string) => void) => fail('no file'), 'no file'],
  ])('refuses every call, also those that wait, once it is %s', async (_, end, reason) => {
    const { port, fail } = examplePort();
    const simulator = createSimulator(port);
    const scenario = shocked({});
    const waiting = [simulator.run(scenario), simulator.run(scenario), simulator.range(scenario)];
    const refused = Promise.all(waiting.map(call => expect(call).rejects.toThrow(reason)));
    end(simulator, fail);
    await refused;
    await expect(simulator.countries()).rejects.toThrow(reason);
  });

  it('tells progress also when the total of the world was asked for first', async () => {
    const host = exampleHost();
    const heard: number[] = [];
    const total = host.run(shocked({ where: WORLD }));
    await host.world(shocked({ where: WORLD }), ({ part }) => heard.push(part));
    expect(heard.length).toBeGreaterThan(10);
    expect((await total).scenario.where).toBe(WORLD);
  });

  it('stops a world that is cancelled at its next pause, and runs it again when asked', async () => {
    const host = exampleHost();
    const scenario = shocked({ where: WORLD, lost: 0.04 });
    const first = host.world(scenario);
    host.cancel(scenario);
    await expect(first).rejects.toThrow('Cancelled');
    const again = await host.world(scenario);
    expect(again.total.scenario).toEqual(scenario);
  });

  it('does not keep drawing ranges and comparisons after leaving', async () => {
    const calls: string[] = [];
    const { port, answer } = examplePort(request => calls.push(request.call));
    const simulator = createSimulator(port);
    const scenario = shocked({ lost: 0.03 });
    const pending = [
      simulator.range(scenario),
      simulator.contrast(scenario, 'ZAF'),
      simulator.rangeOfDifference(shocked({}), scenario),
    ];
    simulator.cancel(scenario);
    expect(await Promise.all(pending)).toEqual([undefined, undefined, undefined]);
    answer({ id: 0, ok: true, value: 1 });
    answer({ id: 1, ok: true, value: undefined });
    await Promise.resolve();
    expect(calls).toEqual(['rangePart', 'cancel']);
    simulator.dispose();
  });

  it('cancels while country facts load, even after other requests have displaced the first one', async () => {
    const host = exampleHost();
    const scenario = shocked({ lost: 0.06 });
    const heard: Progress[] = [];
    const first = host.run(scenario, progress => heard.push(progress));
    const other = [0.07, 0.08].map(lost => host.run(shocked({ lost })));
    host.cancel(scenario);
    const retry = host.run(scenario);
    await expect(first).rejects.toThrow('Cancelled');
    expect(heard).toHaveLength(0);
    expect((await Promise.all([...other, retry])).map(run => run.scenario)).toEqual([
      shocked({ lost: 0.07 }),
      shocked({ lost: 0.08 }),
      scenario,
    ]);
  });

  it('stops at the next month when the person leaves during a report', async () => {
    const host = exampleHost();
    const scenario = shocked({ lost: 0.09 });
    const heard: Progress[] = [];
    const first = host.run(scenario, progress => {
      heard.push(progress);
      host.cancel(scenario);
    });
    await expect(first).rejects.toThrow('Cancelled');
    expect(heard).toHaveLength(1);
  });

  it('answers a run asked while the world runs before the world is done', async () => {
    const host = exampleHost();
    const order: string[] = [];
    const world = host.world(shocked({ where: WORLD })).then(() => order.push('world'));
    // The data are loaded before the months begin; then the run comes in between them.
    await host.country('USA');
    const run = host.run(shocked({ lost: 0.02 })).then(() => order.push('run'));
    await Promise.all([world, run]);
    expect(order).toEqual(['run', 'world']);
  });

  it('names the times of unrest of each country, as its own run does', async () => {
    const host = exampleHost();
    const scenario = shocked({ where: WORLD, lost: 0.15 });
    const { countries, unrest } = await host.world(scenario);
    expect(unrest).toHaveLength(countries.length);
    for (const [c, iso3] of countries.entries()) {
      expect(unrest[c]).toEqual((await host.runInWorld(scenario, iso3)).unrest);
    }
  });

  it('gives the same run whatever was asked before', async () => {
    const [one, other] = [shocked({ lost: 0.05 }), shocked({ lost: 0.01, created: 0.02 })];
    const host = exampleHost();
    await host.run(one);
    await host.run(other);
    expect(await host.run({ ...one })).toEqual(await exampleHost().run(one));
  });

  it('hears of progress that only grows and stays below 1, first months, then countries', async () => {
    const told: Progress[] = [];
    await exampleHost().world(shocked({ where: WORLD }), progress => told.push(progress));
    const heard = told.map(({ part }) => part);
    expect(heard.length).toBeGreaterThan(10);
    expect(heard).toEqual([...heard].sort((a, b) => a - b));
    expect(heard.every(part => part >= 0 && part < 1)).toBe(true);
    const doing = told.map(({ doing }) => doing);
    expect(doing.indexOf('countries')).toBeGreaterThan(doing.lastIndexOf('months'));
    expect(told.every(({ done, of }) => done >= 0 && done <= of)).toBe(true);
  });
});

describe('calls while someone drags', () => {
  it('computes the running and the newest, and drops those between', async () => {
    const started: unknown[] = [];
    const call = newestOnly(value => {
      started.push(value);
      return Promise.resolve(value);
    });
    expect(await Promise.all([call(1), call(2), call(3)])).toEqual([1, undefined, 3]);
    expect(started).toEqual([1, 3]);
  });
});

describe('one number for one thing', () => {
  const cases: readonly (readonly [string, Shock, Partial<Scenario>])[] = [
    ['losses', { lost: 0.04 }, {}],
    ['losses that companies can’t make up for', { lost: 0.08 }, { outputKept: 0 }],
    ['new jobs', { lost: 0, created: 0.03, pay: 1.2 }, {}],
    ['almost everything lost', { lost: 0.2 }, { outputKept: 0 }],
  ];
  it.each(cases)('the steps of GDP are the numbers shown elsewhere, with %s', (_, shock, more) => {
    const { metrics } = run(shock, more);
    const step = (id: string): Float64Array =>
      metrics.gdp.causes.find(one => one.id === id)!.values;
    for (const id of ['consumption', 'investment'] as const) {
      const { values, baseline } = metrics[id];
      values.forEach((value, m) =>
        expect(Math.abs(value - baseline - step(id)[m]!) / baseline).toBeLessThan(1e-9),
      );
    }
    // Imports fall with what people and companies want less of, so they soften the fall and never explain it.
    const bought = metrics.consumption.values.at(-1)! + metrics.investment.values.at(-1)!;
    const before = metrics.consumption.baseline + metrics.investment.baseline;
    expect(Math.sign(step('imports').at(-1)!)).toBe(Math.sign(before - bought));
  });

  it.each(cases)(
    'and GDP stays what all kinds of business and people in informal work make, less the damage and the machines bought abroad, with %s',
    (_, shock, more) => {
      const { metrics, sectors, months } = run(shock, more);
      const { valueAdded } = prepare(
        country,
        readEffects(EXAMPLE_EFFECTS, country),
        TAXONOMY,
      ).sectors;
      const { gdp, unrestCost, informalIncome } = metrics;
      const informal = informalIncome.causes.find(({ id }) => id === 'companies')!.values;
      for (let m = 0; m <= months; m++) {
        const made = sectors.reduce((sum, { sales }, s) => sum + valueAdded[s]! * sales[m]!, 0);
        const damage = unrestCost.values[m]! - unrestCost.baseline;
        const machines = gdp.causes.find(({ id }) => id === 'machines')!.values[m]!;
        expect(
          Math.abs(
            gdp.values[m]! / gdp.baseline -
              Math.max(0, made - damage / gdp.baseline) -
              (machines + informal[m]!) / gdp.baseline,
          ),
        ).toBeLessThan(1e-9);
      }
    },
  );
});

describe('harm where people fall back on informal work', () => {
  it('follows everyone laid off, whether they found informal work or not', () => {
    // One sudden year. So many take informal work at once that few of those laid off are still out of work.
    const quiet = emptyScenario('USA', 2027, 2036);
    const lost = quiet.groups.office.lost.map((_, k) => (k === 0 ? 0.1 : 0));
    const groups = Object.fromEntries(
      GROUP_IDS.map(id => [id, { ...quiet.groups[id], lost }]),
    ) as unknown as Scenario['groups'];
    const diedPerLayoff = [0, 1].map(informal_share => {
      const { people, metrics } = exampleRun(
        exampleCountry('USA', { informal_share, assistance_replacement: 0, benefit_coverage: 0 }),
        { ...quiet, groups },
      );
      const laidOff = metrics.jobsLostShock.values[12]! + metrics.jobsLostKnockOn.values[12]!;
      return people[nodeIndex('diedEarly')]![120]! / laidOff;
    }) as [number, number];
    expect(diedPerLayoff[1]).toBeGreaterThan(0.9 * diedPerLayoff[0]);
  });
});

describe('home loans', () => {
  const facts = { informal_share: 0.1, assistance_replacement: 0 };
  const shares = (iso3: string): { jobless: number; homes: number } => {
    const { metrics, months } = exampleRun(
      exampleCountry(iso3, facts),
      shocked({ lost: 0.04, where: iso3 }),
    );
    return Object.fromEntries(
      metrics.mortgageDefaults.causes.map(({ id, values }) => [id, values[months]!]),
    ) as { jobless: number; homes: number };
  };
  it('fail when prices fall mostly where people can walk away, elsewhere mostly when work is lost', () => {
    const [america, germany] = [shares('USA'), shares('DEU')];
    expect(america.homes).toBeGreaterThan(america.jobless);
    expect(germany.homes).toBeLessThan(0.5 * germany.jobless);
    expect(germany.homes).toBeGreaterThan(0);
  });
});

describe('what other countries buy', () => {
  it('doesn’t move when only one country has a shock, whatever can’t be made there', () => {
    for (const outputKept of [0, 1]) {
      const { gdp } = run({ lost: 0.05 }, { outputKept }).metrics;
      const step = (id: string): Float64Array => gdp.causes.find(one => one.id === id)!.values;
      expect(step('abroad').every(value => value === 0)).toBe(true);
      expect(step('missing').at(-1)!).toBeLessThan(0);
    }
  });
});

describe('the books of the state and of the buyers', () => {
  it('save the benefits of people from before the shock who find one of the new jobs', () => {
    const noSupport = exampleCountry('USA', { informal_share: 0.1, assistance_replacement: 0 });
    const result = exampleRun(noSupport, shocked({ lost: 0, created: 0.02 }));
    const { labourIncome, taxOnPay, employed } = result.metrics;
    const afterTax = (labourIncome.baseline - taxOnPay.baseline) / employed.baseline;
    const onBenefits = result.people[nodeIndex('benefits')]!;
    const fewer = onBenefits[0]! - onBenefits[result.months]!;
    const each = afterTax * factOf(noSupport, 'benefit_replacement')!.value;
    expect(fewer).toBeGreaterThan(1000);
    expect(-lastOf(result, 'welfareCost') / (fewer * each)).toBeCloseTo(1, 2);
  });

  it('say whose smaller imports lower the customs', () => {
    const result = run({ lost: 0.03 }, { outputKept: 1 });
    const { causes } = result.metrics.taxOnSpending;
    expect(causes.map(({ from }) => from)).toEqual([
      'consumption',
      'investment',
      undefined,
      undefined,
    ]);
    expect(causes[0]!.values[result.months]).toBeLessThan(0);
    expect(causes[1]!.values[result.months]).toBeLessThan(0);
  });

  it('take the damage from unrest from all buyers in proportion', () => {
    const records = EXAMPLE_EFFECTS.map(one =>
      one.id === 'unrest_output' ? { ...one, default: -0.2 } : one,
    );
    const result = simulate(country, shocked({ lost: 0.05 }), records, TAXONOMY);
    const m = result.months;
    const of = (id: 'consumption' | 'investment'): number => {
      const { values, causes } = result.metrics[id];
      const damage = causes.find(cause => cause.id === 'unrest')!.values[m]!;
      const shortage = causes.find(cause => cause.id === 'shortage')!.values[m]!;
      return damage / (values[m]! - damage - shortage);
    };
    expect(of('consumption')).toBeLessThan(-0.001);
    expect(of('investment')).toBeCloseTo(of('consumption'), 9);
  });
});

describe('who gets the jobs, what they pay and what they add', () => {
  const looksWith = (upward: number): readonly (readonly number[])[] =>
    prepare(
      country,
      readEffects(
        EXAMPLE_EFFECTS.map(one => (one.id === 'upward_moves' ? { ...one, default: upward } : one)),
        country,
      ),
      TAXONOMY,
    ).looks;

  it('moves people to other kinds of work without a jump when moving up is ruled out', () => {
    looksWith(0).forEach((row, g) => {
      expect(row.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
      row.forEach((share, h) => expect(share).toBeCloseTo(looksWith(1e-6)[g]![h]!, 5));
    });
  });

  it('has as many move from one kind of work to another as back, if moving up is as common as moving down', () => {
    const { jobs } = prepare(country, readEffects(EXAMPLE_EFFECTS, country), TAXONOMY);
    const looks = looksWith(1);
    looks.forEach((row, g) => {
      row.forEach((share, h) => expect(share * jobs[g]!).toBeCloseTo(looks[h]![g]! * jobs[h]!, 3));
    });
  });

  it('has nearly as many move up as down after a layoff, as the studies found', () => {
    const { jobs, income } = prepare(country, readEffects(EXAMPLE_EFFECTS, country), TAXONOMY);
    const moves = (up: boolean): number =>
      looksWith(0.87)
        .flatMap((row, g) =>
          row.map((share, h) => (h !== g && up === income[h]! > income[g]! ? share * jobs[g]! : 0)),
        )
        .reduce((a, b) => a + b, 0);
    expect(moves(true) / moves(false)).toBeCloseTo(0.87, 6);
  });

  it('pays in a new job what was drawn, also after pay in the group has fallen', () => {
    const quiet = shocked({ lost: 0.03 });
    const yearly = (year: number, value: number) =>
      quiet.groups.office.lost.map((_, k) => (k === year ? value : 0));
    const office = {
      lost: yearly(0, 1),
      created: yearly(3, 0.2),
      pay: quiet.groups.office.pay.map(() => 0.9),
    };
    // Without informal work, which keeps some of those laid off in their group.
    const formal = exampleCountry('USA', { informal_share: 0 });
    const result = exampleRun(formal, { ...quiet, groups: { ...quiet.groups, office } });
    // As companies pay it. What it buys moves with prices.
    const { marketPay: pay } = result.groups.office;
    const people = result.people[nodeIndex('office')]!;
    // Almost nobody is left there, so the new jobs set the pay.
    expect(people[36]! / people[37]!).toBeLessThan(0.02);
    expect(pay[36]! / pay[0]!).toBeLessThan(0.97);
    expect(pay[37]! / pay[0]!).toBeCloseTo(0.9, 2);
  });

  it('doesn’t say that new jobs raise pay when they pay the same as at the start', () => {
    // Few new jobs, so that pay is still low at the end.
    const result = run({ lost: 0.06, created: 0.005, pay: 1 });
    const { causes } = result.metrics.averagePay;
    const of = (id: string): number =>
      causes.find(cause => cause.id === id)!.values[result.months]!;
    expect(of('crowding')).toBeLessThan(0);
    expect(of('newJobs')).toBeLessThanOrEqual(0);
  });

  it.each([
    ['only new jobs', { lost: 0, created: 0.04 }, 1],
    ['losses that take their output with them', { lost: 0.05, created: 0.02 }, 0],
  ])('never sells more than companies can make, with %s', (_, shock, outputKept) => {
    const { gdp, capacity, informalIncome } = run(shock, { outputKept }).metrics;
    const informal = informalIncome.causes.find(({ id }) => id === 'companies')!.values;
    gdp.values.forEach((value, m) =>
      expect((value - informal[m]!) / capacity.values[m]!).toBeLessThanOrEqual(1 + 1e-9),
    );
  });
});
