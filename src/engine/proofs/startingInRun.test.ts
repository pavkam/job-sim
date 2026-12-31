/**
 * Starting for want of a job, inside a run (labour.ts). The rule by itself: startingOwn.test.ts. Design: docs/model/own-business.md, SR1 to
 * SR11. Only the United States have the facts so far. How far apart people are in what they sell isn't known yet (1667), so both ends are ours.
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
import type { PayEnd } from '../model/kindPayNow';
import { beginRun } from '../model/run';
import type { NewRules } from '../model/simulation';
import { SHARED } from '../model/startingOwn';
import type { StartingEnd } from '../model/startingOwnOf';
import { TAXONOMY } from '../taxonomy';
import { aiStory, apart, byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { runOf, library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const PAY: readonly PayEnd[] = [
  { empty: 0.8, agreed: 'with a new job', freeTime: 2 / 3, turn: 2 },
  { empty: 3, agreed: 'every year', freeTime: 0, turn: 10 },
];
const ENDS: readonly StartingEnd[] = [
  {
    ...{ differ: 0.4, finds: 1 / 12, stops: 0.0025 },
    could: 'as jobs are found',
    shared: 'who works alone',
  },
  { differ: 0.8, finds: 1 / 36, stops: 0.0025, could: 'all at once', shared: 'everybody' },
  {
    ...{ differ: 0.4, finds: 1 / 24, stops: 0.0025 },
    ...{ could: 'all at once', shared: 'everybody', taste: 'as a part' },
  },
];
const WITHOUT: readonly NewRules[] = NEW_RULES.map((rules, k) => ({
  ...rules,
  payOfWork: PAY[k]!,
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
  it('SR3 what newcomers earn, others who work alone and companies lose', async () => {
    for (const { on, alone, seen } of CASES) {
      const run = await runOf(aiStory('USA'), undefined, on);
      const { values } = run.metrics.informalIncome;
      const [others, companies] = ['others', 'companies'].map(id =>
        cause(run, 'informalIncome', id),
      );
      for (let m = 1; m <= run.months; m++) {
        const all = values[m]!;
        expect(Math.abs(all - others![m]! - companies![m]!), `${seen}, month ${m}`).toBeLessThan(
          1e-9 * (1 + all),
        );
        expect(others![m]!, seen).toBeGreaterThanOrEqual(-1e-6 * all);
        expect(companies![m]!, seen).toBeGreaterThanOrEqual(-1e-6 * all);
        if (alone) {
          expect(Math.abs(companies![m]!), `${seen}, month ${m}`).toBeLessThan(1e-6 * (1 + all));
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
      expect(taken[0], seen).toBeGreaterThan(taken[1]!);
      expect(apart(own[1]! - own[0]!, taken[0]! - taken[1]!, taken[0]), seen).toBeLessThan(1e-6);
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

  it('SR7 it says what it can’t run without, and with what it can’t yet', async () => {
    const quiet = (where: string) => emptyScenario(where, 2027, 2028);
    const starting = ENDS[0]!;
    await expect(runOf(quiet('USA'), undefined, { ...NEW_RULES[0]!, starting })).rejects.toThrow(
      'payOfWork',
    );
    await expect(
      runOf(quiet('USA'), undefined, {
        ...CASES[0]!.on,
        ownLeaves: 'for what is worth more',
      }),
    ).rejects.toThrow('yet');
    await expect(runOf(quiet('DEU'), undefined, CASES[0]!.on)).rejects.toThrow(
      'own_business_start_money',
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
});
