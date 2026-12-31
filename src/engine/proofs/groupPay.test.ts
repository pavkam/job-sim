/** Pay by kind of work inside a run, behind its switch (groupPay.ts, labour.ts). The rule by itself: payOfWork.test.ts. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  METRICS,
  type GroupId,
  type Iso3,
  type Scenario,
  yearCount,
} from '../../contract';
import { lendingOf } from '../accounts';
import type { PayEnd } from '../model/kindPayNow';
import { beginRun } from '../model/run';
import type { NewRules } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { aiStory, apart, byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { runOf, library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** What moves pay least and most. How long a place stays empty is a fact still asked for (task 1554), so a few months stand in for it. */
const ENDS: readonly PayEnd[] = [
  { empty: 0, agreed: 'with a new job', freeTime: 2 / 3, turn: 2 },
  { empty: 3, agreed: 'every year', freeTime: 0, turn: 10 },
];
const PLACES = ['USA', 'DEU', 'BRA', 'IND'];
const losing = (iso3: Iso3, groups: readonly GroupId[], years: number, to: number): Scenario => {
  const quiet = emptyScenario(iso3, 2027, to);
  return {
    ...quiet,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, y) => (groups.includes(id) && y < years ? 0.04 : 0)),
    })),
  };
};

/** Much new work as well, until hardly anybody is left to look for it. */
const withNewWork = (iso3: Iso3, lost: number): Scenario => {
  const quiet = emptyScenario(iso3, 2027, 2046);
  const [grow, shrink]: readonly (readonly GroupId[])[] = [
    ['care', 'services', 'office'],
    ['office', 'factory', 'trades', 'services'],
  ];
  return {
    ...quiet,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      created: quiet.groups[id].created.map((_, y) => (grow!.includes(id) && y < 8 ? 0.03 : 0)),
      lost: quiet.groups[id].lost.map((_, y) => (shrink!.includes(id) && y < 5 ? lost : 0)),
    })),
  };
};

describe.each(ENDS)('pay by kind of work in a run, agreed $agreed', payOfWork => {
  // Identity: nobody is shocked, so everybody looks and finds as ever.
  it('PG1 without a shock the run is that of today, to the last bit', async () => {
    for (const where of [...PLACES, 'ITA', 'POL', 'NLD', 'CHE', 'NOR', 'CYP']) {
      const quiet = emptyScenario(where, 2027, 2030);
      const [on, off] = [await runOf(quiet, undefined, { payOfWork }), await runOf(quiet)];
      for (const { id } of METRICS) {
        expect(on.metrics[id].values, `${where} ${id}`).toEqual(off.metrics[id].values);
      }
    }
  });

  // Accounting: what people are paid less stays with who employs them, and all books close.
  it('PG2 every dollar has a payer and a receiver', async () => {
    for (const where of PLACES) {
      const country = await library.country(where);
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      for (const rules of [{}, ...NEW_RULES] satisfies NewRules[]) {
        const run = await runOf(aiStory(where), undefined, { ...rules, payOfWork });
        for (let m = 1; m <= run.months; m++) {
          const { households, state, abroad, nobodyGets } = lendingOf(run, m, bought);
          const gone = Object.values(nobodyGets).reduce((sum, one) => sum + one, 0);
          expect(
            apart(households + state + gone, abroad, run.metrics.gdp.baseline),
            `${where} ${m}`,
          ).toBeLessThan(1e-9);
        }
      }
    }
  });

  // Theory: a crowd looks for work, so pay falls. Once the last job has gone it comes to rest and doesn't run there and back.
  it('PG3 pay falls in a slump and settles after it', async () => {
    for (const where of PLACES) {
      const run = await runOf(losing(where, GROUP_IDS, 5, 2056), undefined, { payOfWork });
      for (const id of GROUP_IDS) {
        const pay = run.groups[id].marketPay;
        const at = (year: number): number => pay[12 * year]! / pay[0]!;
        expect(at(5), `${where} ${id}`).toBeLessThan(1);
        const [before, after] = [Math.abs(at(20) - at(10)), Math.abs(at(30) - at(20))];
        expect(after, `${where} ${id}: ${before} then ${after}`).toBeLessThan(
          Math.max(before, 0.002),
        );
        let turns = 0;
        for (let m = 122; m <= run.months; m++) {
          const [last, now] = [pay[m - 1]! - pay[m - 2]!, pay[m]! - pay[m - 1]!];
          turns += Number(
            last * now < 0 && Math.min(Math.abs(last), Math.abs(now)) > pay[0]! * 1e-5,
          );
        }
        expect(turns, `${where} ${id}`).toBeLessThan(6);
      }
    }
  });

  // Theory, and what the user expects: care loses hardly a job, and yet it pays less, since people from shops and offices look there too.
  it('PG4 care pays less where only shops and offices lose jobs', async () => {
    for (const where of PLACES) {
      const run = await runOf(losing(where, ['services', 'office'], 5, 2036), undefined, {
        payOfWork,
      });
      const { marketPay } = run.groups.care;
      expect(marketPay[60]! / marketPay[0]!, where).toBeLessThan(0.9999);
    }
  });

  // Identity: whoever takes a place in another group belongs there from then on, and the rule and the run know the same movers. Else the same
  // people would press on care anew every month.
  it('PG6 who comes into a group by the rule is who the run moved there, every month', async () => {
    const effects = await library.effects();
    for (const where of PLACES) {
      const country = await library.country(where);
      const stories: readonly (readonly [Scenario, NewRules])[] = [
        [aiStory(where), {}],
        ...NEW_RULES.map(rules => [aiStory(where), rules] as const),
        [withNewWork(where, 0.005), {}],
        [withNewWork(where, 0.03), {}],
      ];
      for (const [story, rules] of stories) {
        const run = beginRun(country, story, effects, TAXONOMY, undefined, {
          newRules: { ...rules, payOfWork },
        });
        const months = yearCount(story) * 12;
        for (let month = 1; month <= months; month++) {
          run.step(month);
        }
        const { cameIn, cameInByPay, seeking } = run.market();
        let moved = 0;
        GROUP_IDS.forEach((id, g) => {
          for (let m = 1; m <= months; m++) {
            moved += Math.abs(cameIn[g]![m]!) / seeking[g]![m]!;
            expect(
              apart(cameIn[g]![m]!, cameInByPay[g]![m]!, seeking[g]![m]),
              `${where} ${id} ${m}`,
            ).toBeLessThan(1e-9);
          }
        });
        // Else it would hold because nobody moves.
        expect(moved, where).toBeGreaterThan(0.01);
      }
    }
  });

  // Nothing is filled in.
  it('PG5 a country that lacks a fact says which', async () => {
    const run = runOf(emptyScenario('KEN', 2027, 2028), undefined, { payOfWork });
    await expect(run).rejects.toThrow('training_years_by_law');
  });
});
