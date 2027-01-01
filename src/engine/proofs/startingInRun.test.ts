/**
 * Starting for want of a job, inside a run (labour.ts). The rule by itself: startingOwn.test.ts. Design: docs/model/own-business.md, SR1 to
 * SR14. Only the United States have the facts so far. How far apart people are in what they sell isn't known yet (1667), so both ends are ours.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  METRICS,
  monthCount,
  nodeIndex,
  type Run,
  type Scenario,
} from '../../contract';
import { lendingOf } from '../accounts';
import { cantWaitHere } from '../model/cantWait';
import { sumOf } from '../model/numbers';
import { beginRun } from '../model/run';
import type { NewRules } from '../model/simulation';
import { SHARED } from '../model/startingOwn';
import type { StartingEnd } from '../model/startingOwnOf';
import { TAXONOMY } from '../taxonomy';
import { aiStory, apart, byGroup, LEAVES_ENDS, NEW_RULES, openProofs, PAY_ENDS } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { runOf, library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const ENDS: readonly StartingEnd[] = [
  {
    ...{ differ: 0.4, finds: 1 / 12, stops: 0.0025 },
    ...{
      could: 'as jobs are found',
      shared: 'who works alone',
      spread: 1 / 3,
    },
  },
  {
    ...{ differ: 0.8, finds: 1 / 36, stops: 0.0025, could: 'all at once', shared: 'everybody' },
    ...{ spread: 0 },
  },
  {
    ...{ differ: 0.4, finds: 1 / 24, stops: 0.0025 },
    ...{ could: 'all at once', shared: 'everybody', taste: 'as a part' },
    ...{ spread: 1, noChoice: 'as surveyed' },
  },
];
const WITHOUT: readonly NewRules[] = NEW_RULES.map((rules, k) => ({
  ...rules,
  payOfWork: PAY_ENDS[k]!,
}));
/** Each end of the other rules with each end of this one. */
const CASES = WITHOUT.flatMap((rules, k) =>
  ENDS.map((starting, i) => ({
    off: rules,
    on: { ...rules, starting } satisfies NewRules,
    alone: starting.shared === 'who works alone',
    seen: `rules ${k}, start ${i}`,
  })),
);
/** The same part of all work goes in each of three years. */
const loses = (part: number): Scenario => {
  const quiet = emptyScenario('USA', 2027, 2036);
  return {
    ...quiet,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 3 ? part : 0)),
    })),
  };
};
const cause = (run: Run, metric: 'employed' | 'informalIncome', id: string): Float64Array =>
  run.metrics[metric].causes.find(one => one.id === id)!.values;

const sum = (byGroups: readonly Float64Array[], month: number): number =>
  byGroups.reduce((all, one) => all + one[month]!, 0);

describe('starting for want of a job, in a run', () => {
  // Identity: nobody lost a job, so nobody starts for want of one.
  it('SR1 without a shock nothing moves, to the last bit', async () => {
    const quiet = emptyScenario('USA', 2027, 2036);
    for (const { on, off, seen } of CASES) {
      const [a, b] = [await runOf(quiet, undefined, on), await runOf(quiet, undefined, off)];
      for (const { id } of METRICS) {
        expect(a.metrics[id].values, `${seen}, ${id}`).toEqual(b.metrics[id].values);
      }
    }
  });

  // Accounting: who starts sells to somebody, and those customers pay somebody else less.
  it('SR2 every dollar has a payer and a receiver', async () => {
    const country = await library.country('USA');
    const bought = {
      state: factOf(country, 'government_consumption')!.value,
      exports: factOf(country, 'exports')!.value,
    };
    for (const { on, seen } of CASES) {
      const run = await runOf(aiStory('USA'), undefined, on);
      for (let m = 1; m <= run.months; m++) {
        const { households, state, abroad, nobodyGets } = lendingOf(run, m, bought);
        const gone = Object.values(nobodyGets).reduce((sum, one) => sum + one, 0);
        expect(
          apart(households + state + gone, abroad, run.metrics.gdp.baseline),
          `${seen}, month ${m}`,
        ).toBeLessThan(1e-9);
      }
    }
  });

  // Accounting: limit 2 of the design. Where only the customers of others who work alone are shared, no company loses a dollar.
  // Those from before are fewer or more than they would be. Where some gave up, what they earned is lost to them and companies may gain it.
  // Where more go on, companies lose it and those from before may gain it. So never do both gain.
  it('SR3 what newcomers earn, others who work alone and companies lose together', async () => {
    for (const { on, alone, seen } of CASES) {
      const run = await runOf(aiStory('USA'), undefined, on);
      const { values } = run.metrics.informalIncome;
      const [others, companies] = ['others', 'companies'].map(id =>
        cause(run, 'informalIncome', id),
      );
      for (let m = 1; m <= run.months; m++) {
        const all = values[m]!;
        expect(Math.abs(all - others![m]! - companies![m]!), `${seen}, month ${m}`).toBeLessThan(
          1e-9 * (1 + Math.abs(others![m]!) + Math.abs(companies![m]!)),
        );
        const more = run.ownWork!.still![m]! - run.ownWork!.people;
        const loser = more > 0 ? companies![m]! : others![m]!;
        expect(loser, `${seen}, month ${m}, ${more} more`).toBeGreaterThanOrEqual(
          -1e-6 * (1 + all),
        );
        if (alone) {
          expect(Math.abs(companies![m]!), `${seen}, month ${m}`).toBeLessThan(
            1e-6 * (1 + Math.abs(others![m]!)),
          );
        }
      }
      // At any time, not at the end: by then none of them may be left.
      expect(Math.max(...values), seen).toBeGreaterThan(0);
    }
  });

  // Accounting: in the first month nothing else has moved yet, so what is left of own work differs by just what newcomers took.
  it('SR8 what others lose to newcomers is gone from what they earn', async () => {
    for (const { on, off, seen } of CASES) {
      const [own, taken] = [[], []] as [number[], number[]];
      for (const rules of [on, off]) {
        const run = await runOf(aiStory('USA'), undefined, rules);
        own.push(run.ownWork!.earned.values[1]!);
        taken.push(cause(run, 'informalIncome', 'others')[1]!);
      }
      // More or fewer may start than fall back on informal work by today's rule. Something has to move, or this proves nothing.
      const moved = Math.abs(taken[0]!);
      expect(moved, seen).toBeGreaterThan(0);
      expect(apart(own[1]! - own[0]!, taken[0]! - taken[1]!, moved), seen).toBeLessThan(1e-6);
    }
  });

  // Accounting: limit 10. A kind loses no customers when some of them go to somebody who just started in it. In the second month nothing
  // else has had time to follow but what people spend.
  it('SR9 what newcomers take is taken once: what the rest earn is worked out before them', async () => {
    const effects = await library.effects();
    const country = await library.country('USA');
    for (const k of WITHOUT.keys()) {
      const [few, many] = [0, 1].map(i => {
        const starting = { ...ENDS[1]!, shared: SHARED[i]! };
        const newRules = { ...WITHOUT[k]!, starting };
        const run = beginRun(country, aiStory('USA'), effects, TAXONOMY, undefined, { newRules });
        [1, 2].forEach(month => run.step(month));
        return { each: run.market().ownEach, run: run.finish(2) };
      });
      const { people, earned } = many!.run.ownWork!;
      expect(people).toBeGreaterThan(0);
      // Taken twice it would be 0.045 of this and more. What people spend moves it by 0.014 at most.
      const taken = cause(many!.run, 'informalIncome', 'companies')[1]! / earned.baseline;
      expect(taken).toBeGreaterThan(1e-4);
      GROUP_IDS.forEach((id, g) => {
        expect(Math.abs(many!.each[g]![2]! - few!.each[g]![2]!), `${k} ${id}`).toBeLessThan(
          0.03 * taken,
        );
      });
    }
  });

  // Counting: C1 and C2 where a whole crowd may start in a month.
  it('SR10 nobody appears or vanishes, and no flow is negative', async () => {
    for (const { on, seen } of CASES) {
      const run = await runOf(loses(0.08), undefined, on);
      const moved = run.people.map(() => new Float64Array(run.months + 1));
      for (const { from, to, people } of run.flows) {
        for (let m = 1; m <= run.months; m++) {
          expect(people[m]!, `${seen}, month ${m}`).toBeGreaterThanOrEqual(0);
          moved[from]![m]! -= people[m]!;
          moved[to]![m]! += people[m]!;
        }
      }
      for (let m = 1; m <= run.months; m++) {
        expect(
          run.people.reduce((all, one) => all + one[m]!, 0),
          `${seen}, month ${m}`,
        ).toBe(run.total);
        run.people.forEach((one, n) => expect(one[m]!, seen).toBe(one[m - 1]! + moved[n]![m]!));
      }
    }
  });

  // Theory: where everybody's customers are shared there is room for more than where only a few are.
  it('SR4 some start where work is lost, and more where more customers are shared', async () => {
    for (const [k] of WITHOUT.entries()) {
      const [few, many] = await Promise.all(
        CASES.slice(ENDS.length * k, ENDS.length * k + 2).map(({ on }) =>
          runOf(aiStory('USA'), undefined, on),
        ),
      );
      for (const m of [12, 60, 120]) {
        expect(cause(few!, 'employed', 'informal')[m]!).toBeGreaterThan(0);
        expect(cause(many!, 'employed', 'informal')[m]!).toBeGreaterThan(
          cause(few!, 'employed', 'informal')[m]!,
        );
      }
    }
  });

  // Limit 11: also where having no job gets to be worth less than nothing.
  it('SR5 a story that is a hundredth harder never sends a crowd', async () => {
    for (const { on, seen } of CASES) {
      const runs = await Promise.all(
        [0.04, 0.0404, 0.0408].map(part => runOf(loses(part), undefined, on)),
      );
      const people = runs[0]!.metrics.employed.baseline;
      for (let m = 1; m <= runs[0]!.months; m++) {
        const [a, b, c] = runs.map(run => cause(run, 'employed', 'informal')[m]! / people);
        expect(Math.abs(b! - a!), `${seen}, month ${m}`).toBeLessThan(0.005);
        expect(Math.abs(c! - b!), `${seen}, month ${m}`).toBeLessThan(0.005);
      }
    }
  });

  // Accounting: limit 8. The books count everybody one by one, the rules hold parts of people, and both know the same people out of work.
  it('SR6 who starts was out of work, and who gives up is again', async () => {
    const effects = await library.effects();
    const country = await library.country('USA');
    const short = factOf(country, 'households_short_of_money')!.value;
    const finding = factOf(country, 'job_finding_rate')!.value;
    let gaveUp = 0;
    for (const { on, seen } of CASES) {
      const story = loses(0.04);
      const run = beginRun(country, story, effects, TAXONOMY, undefined, { newRules: on });
      for (let month = 1; month <= monthCount(story); month++) {
        run.step(month);
      }
      const { people, metrics } = run.finish();
      const { outOfWork, started } = run.market();
      const could = (1 - short) * (on.starting.could === 'all at once' ? 1 : finding);
      const inBooks = (m: number): number =>
        people[nodeIndex('benefits')]![m]! + people[nodeIndex('noIncome')]![m]!;
      for (let m = 1; m <= monthCount(story); m++) {
        const out = sum(outOfWork, m);
        expect(Math.abs(out - inBooks(m)), `${seen}, month ${m}`).toBeLessThan(
          1e-6 * metrics.employed.baseline,
        );
        const [came, left] = [1, -1].map(way =>
          started.reduce((all, one) => all + Math.max(0, way * one[m]!), 0),
        );
        gaveUp += left!;
        // They are among those out of work at the end of the month before, and those who lost a job since.
        const lost = metrics.jobsLostShock.values[m]! - metrics.jobsLostShock.values[m - 1]!;
        const knocked = metrics.jobsLostKnockOn.values[m]! - metrics.jobsLostKnockOn.values[m - 1]!;
        const beyond = inBooks(m - 1) - inBooks(0) + lost + Math.max(0, knocked);
        expect(came!, `${seen}, month ${m}`).toBeLessThanOrEqual(
          Math.max(0, beyond) * could * 1.02 + 1,
        );
      }
    }
    expect(gaveUp).toBeGreaterThan(1000);
  });

  // Accounting, as W24 with the rule for starting: who began is out of the count, and who can’t wait is among those who live on nothing.
  it('SR12 everybody out of work is counted once, each month: benefits, support, can wait, can’t wait, or has begun', async () => {
    const effects = await library.effects();
    const usa = await library.country('USA');
    const [covers, replaces] = [
      factOf(usa, 'assistance_coverage')!,
      factOf(usa, 'assistance_replacement')!,
    ];
    const reached = {
      ...usa.facts,
      assistance_coverage: { ...covers, value: 0.4 },
      assistance_replacement: { ...replaces, value: 0.4 },
    };
    for (const [country, helped] of [
      [usa, false],
      [{ ...usa, facts: reached }, true],
    ] as const) {
      const early: number[] = [];
      for (const benefits of [1, 3]) {
        for (const { on, seen } of CASES.filter(({ on: { starting } }) => starting.noChoice)) {
          const story = { ...loses(0.04), benefits };
          const run = beginRun(country, story, effects, TAXONOMY, undefined, { newRules: on });
          for (let month = 1; month <= monthCount(story); month++) {
            run.step(month);
          }
          const { people, metrics } = run.finish();
          const { usual, benefits: ownRight, support, neither, cantWait, begun } = run.market();
          const near = 1e-6 * metrics.employed.baseline;
          for (let m = 1; m <= monthCount(story); m++) {
            const where = `${seen}, benefits ${benefits}, month ${m}`;
            const paid = usual.paid[m]! + sum(ownRight, m) + sum(support, m);
            const nothing = usual.neither[m]! + sum(neither, m);
            expect(Math.abs(paid - people[nodeIndex('benefits')]![m]!), where).toBeLessThan(near);
            expect(Math.abs(nothing - people[nodeIndex('noIncome')]![m]!), where).toBeLessThan(
              near,
            );
            expect(sum(cantWait, m), where).toBeLessThanOrEqual(sum(neither, m));
            const began = metrics.employed.causes.find(({ id }) => id === 'informal')!.values[m]!;
            expect(Math.abs(sum(begun, m) - began), where).toBeLessThan(near);
          }
          expect(sum(support, 60) > 0, seen).toBe(helped);
          early.push(sum(cantWait, 12));
        }
      }
      // Who has benefits for longer can wait for longer.
      expect(sumOf(early.slice(0, early.length / 2))).toBeGreaterThan(
        sumOf(early.slice(early.length / 2)),
      );
    }
  });

  // Money lasts from the day that nothing comes in any more. So who had benefits can wait as long after them as others after their last pay.
  it('SR14 where all have a right to benefits, the months without money begin when these end', async () => {
    const effects = await library.effects();
    const usa = await library.country('USA');
    const right = factOf(usa, 'benefit_right_after_job_loss')!;
    const ends = factOf(usa, 'benefit_months')!.value;
    const country = {
      ...usa,
      facts: { ...usa.facts, benefit_right_after_job_loss: { ...right, value: 1 } },
    };
    for (const { on, seen } of CASES.filter(({ on: { starting } }) => starting.noChoice)) {
      const run = beginRun(country, loses(0.04), effects, TAXONOMY, undefined, { newRules: on });
      for (let month = 1; month <= ends + 12; month++) {
        run.step(month);
      }
      const { neither, cantWait, benefits } = run.market();
      // Nobody has been without money for longer than since the benefits of the first ended, and the part only grows with the months.
      const most = cantWaitHere(country, TAXONOMY.occupations, 'as surveyed')!;
      // But for those few who gave up their own work: nobody insured them.
      expect(sum(benefits, ends), seen).toBeGreaterThan(100 * sum(neither, ends - 1));
      GROUP_IDS.forEach((id, g) => {
        for (const after of [1, 3, 6, 12]) {
          const part = cantWait[g]![ends + after]! / neither[g]![ends + after]!;
          const where = `${seen}, ${id}, ${after} months after`;
          expect(part, where).toBeLessThan(most(g, after));
          expect(part, where).toBeGreaterThan(most(g, after) / 4);
        }
      });
    }
  });

  // Accounting: a count of people can’t be larger than the people. Where all are alike nearly all come who can, so the first is close there.
  it('SR13 no more begin by taste than have the money, and no more for want of a choice than have none', async () => {
    const effects = await library.effects();
    const country = await library.country('USA');
    const able = 1 - factOf(country, 'households_short_of_money')!.value;
    let [money, choice] = [0, 0];
    for (const { on, seen } of CASES) {
      const story = loses(0.08);
      const run = beginRun(country, story, effects, TAXONOMY, undefined, { newRules: on });
      for (let month = 1; month <= monthCount(story); month++) {
        run.step(month);
      }
      const { benefits, support, neither, cantWait, begun, needed } = run.market();
      GROUP_IDS.forEach((id, g) => {
        for (let m = 2; m <= monthCount(story); m++) {
          const pool = [benefits, support, neither].reduce((all, one) => all + one[g]![m]!, 0);
          const lost = pool + begun[g]![m]!;
          const byTaste = (month: number): number => begun[g]![month]! - needed[g]![month]!;
          const where = `${seen}, ${id}, month ${m}`;
          if (byTaste(m) > byTaste(m - 1) && lost > 1000) {
            expect(byTaste(m) / lost, where).toBeLessThan(1.03 * able);
            money = Math.max(money, byTaste(m) / lost);
          }
          if (needed[g]![m]! > needed[g]![m - 1]! && lost > 1000) {
            const most = cantWait[g]![m]! / pool;
            expect(needed[g]![m]! / lost, where).toBeLessThan(1.03 * most + 0.001);
            choice = Math.max(choice, needed[g]![m]! / lost / most);
          }
        }
      });
    }
    // Both come close, or this would hold for any rule.
    expect(money).toBeGreaterThan(0.8 * able);
    expect(choice).toBeGreaterThan(0.5);
  });

  it('SR7 it says what it can’t run without, and with what it can’t yet', async () => {
    const quiet = (where: string) => emptyScenario(where, 2027, 2028);
    const starting = ENDS[0]!;
    await expect(runOf(quiet('USA'), undefined, { ...NEW_RULES[0]!, starting })).rejects.toThrow(
      'payOfWork',
    );
    await expect(
      runOf(quiet('USA'), undefined, {
        ...CASES[0]!.on,
        ownLeaves: LEAVES_ENDS[0]!,
      }),
    ).rejects.toThrow('yet');
    await expect(runOf(quiet('DEU'), undefined, CASES[0]!.on)).rejects.toThrow(
      /own_business_start_money$/,
    );
    const surveyed = CASES.find(({ on }) => on.starting.noChoice)!;
    await expect(runOf(quiet('FRA'), undefined, surveyed.on)).rejects.toThrow(
      /own_business_start_money, .*no_choice_after_1_month, no_choice_after_3_months/,
    );
  });

  // Accounting: WG6 in a run. Jobs follow what the places sell, and those alone lose what newcomers take from them. While customers are short.
  it('SR11 places and newcomers and who works alone sell together what is asked for', async () => {
    const effects = await library.effects();
    const country = await library.country('USA');
    for (const { on, alone, seen } of CASES) {
      const run = beginRun(country, loses(0.08), effects, TAXONOMY, undefined, { newRules: on });
      let most = 0;
      for (let month = 1; month <= 60; month++) {
        run.step(month);
        TAXONOMY.sectors.forEach(({ id }, s) => {
          const { sales, sellHere, started, alike } = run.whoSells(s)!;
          const asked = sales + started;
          if (asked < 1 && sellHere > 0) {
            const all = sellHere * alike + (1 - sellHere) * asked + started;
            expect(all, `${seen}, ${id}, month ${month}`).toBeCloseTo(asked, 12);
            most = Math.max(most, started);
          }
        });
      }
      // Where newcomers share only with others who work alone, no place sees them.
      expect(most > 1e-3, seen).toBe(!alone);
    }
  });

  // Theory: free entry works both ways. The rule says how many go, and the run moves just these: they look for a job, so they are out of work
  // until they find one. SR2, SR10 and SR12 hold for them too.
  it('SR15 where jobs get better, people give up their own work and nobody begins', async () => {
    const effects = await library.effects();
    const country = await library.country('USA');
    const quiet = emptyScenario('USA', 2027, 2036);
    const story: Scenario = {
      ...quiet,
      groups: byGroup(id => ({
        ...quiet.groups[id],
        created: quiet.groups[id].created.map((_, year) => (year < 3 ? 0.02 : 0)),
      })),
    };
    for (const { on, seen } of CASES) {
      const run = beginRun(country, story, effects, TAXONOMY, undefined, { newRules: on });
      for (let month = 1; month <= 48; month++) {
        run.step(month);
      }
      const { ownStill, begun } = run.market();
      const { ownWork, metrics } = run.finish(48);
      const gone = ownWork!.people - ownWork!.still![48]!;
      expect(gone, seen).toBeGreaterThan(0.001 * ownWork!.people);
      expect(gone, seen).toBeLessThan(ownWork!.people);
      expect(sum(begun, 48), seen).toBeLessThan(0.01 * gone);
      expect(Math.min(...ownStill.map(still => still[48]!)), seen).toBeGreaterThan(0);
      expect(metrics.employed.values[48]!, seen).toBeGreaterThan(metrics.employed.baseline);
    }
  });
});

describe('a business that takes less time to start', () => {
  const base = CASES.find(({ on }) => on.starting.taste === 'as a part')!.on;
  function setup(workLeft: number | 'as estimated', more: number, fromJobs = true): NewRules {
    return { ...base, starting: { ...base.starting, cheaper: { workLeft, more, fromJobs } } };
  }
  async function run(story: Scenario, rules: NewRules) {
    const simulation = beginRun(
      await library.country('USA'),
      story,
      await library.effects(),
      TAXONOMY,
      undefined,
      { newRules: rules },
    );
    for (let month = 1; month <= monthCount(story); month++) {
      simulation.step(month);
    }
    return { results: simulation.finish(), market: simulation.market() };
  }

  it('keeps quiet jobs unchanged when no work is saved', async () => {
    const quiet = loses(0);
    const { market, results } = await run(quiet, setup(1, 1));
    expect(sumOf(market.leftToStart.map(sumOf))).toBe(0);
    const without = await runOf(quiet, undefined, base);
    expect(results.metrics).toEqual(without.metrics);
  });

  it('lets employees start without a layoff, a second job or a new workplace', async () => {
    const { market, results } = await run(loses(0), setup('as estimated', 0));
    const first = sum(market.leftToStart, 1);
    expect(first).toBeGreaterThan(0);
    expect(sum(market.waitingToFill, 1)).toBeCloseTo(first, 5);
    // Incumbent owners who can no longer cover their costs leave. Changing
    // directly from an employee to an owner changes no headcount.
    const displaced = sum(market.ownGone, 1);
    expect(sum(market.begun, 1)).toBeCloseTo(first, 5);
    expect(
      Math.abs(results.metrics.employed.values[1]! - results.metrics.employed.baseline + displaced),
    ).toBeLessThan(1);
    for (const id of ['jobsCreated', 'jobsLostShock'] as const) {
      expect(Math.max(...results.metrics[id].values)).toBe(0);
    }
    expect(sumOf(market.waitingToFill.map(row => row[results.months]!))).toBeLessThan(
      sumOf(market.leftToStart.map(sumOf)),
    );
  });

  it('uses the recorded preparation time, keeps local estimates, and names the input when unavailable', async () => {
    const usa = await library.country('USA');
    const duration = factOf(usa, 'own_business_start_work');
    expect(duration?.quality).toBe('estimated');
    const facts = { ...usa.facts };
    delete facts.own_business_start_work;
    await expect(runOf(loses(0), { ...usa, facts }, setup('as estimated', 0))).rejects.toThrow(
      'USA has no own_business_start_work',
    );
    const noTime = {
      ...usa,
      facts: { ...facts, own_business_start_work: { ...duration!, value: 0 } },
    };
    const result = await runOf(loses(0), noTime, setup(0.45, 1));
    expect(
      result.metrics.employed.values.every(value => value === result.metrics.employed.baseline),
    ).toBe(true);
  });

  it('counts those who leave a job once and those who cannot find one once, with and without a shift in spending', async () => {
    for (const more of [0, 1]) {
      const { market, results } = await run(loses(0.03), setup(0.45, more));
      for (let m = 1; m <= results.months; m++) {
        const total = sum(results.people, m);
        expect(total).toBe(results.total);
        expect(Math.min(...results.people.map(row => row[m]!))).toBeGreaterThanOrEqual(0);
        const net = sum(market.begun, m) - sum(market.waitingToFill, m);
        expect(Math.round(net)).toBe(cause(results, 'employed', 'informal')[m]);
        const withPay = market.usual.paid[m]! + sum(market.benefits, m) + sum(market.support, m);
        const nothing = market.usual.neither[m]! + sum(market.neither, m);
        expect(Math.abs(withPay - results.people[nodeIndex('benefits')]![m]!)).toBeLessThan(
          1e-6 * results.total,
        );
        expect(Math.abs(nothing - results.people[nodeIndex('noIncome')]![m]!)).toBeLessThan(
          1e-6 * results.total,
        );
      }
    }
  });
});
