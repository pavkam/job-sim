/** Who works alone and leaves, inside a run (labour.ts, kindPayNow.ts). The rule by itself: ownLeaves.test.ts. Equations: docs/model/equations.md. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factOf,
  GROUP_IDS,
  METRICS,
  yearCount,
  type Run,
  type Scenario,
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
const PAY: readonly PayEnd[] = [
  { empty: 0.8, agreed: 'with a new job', freeTime: 2 / 3, turn: 2 },
  { empty: 3, agreed: 'every year', freeTime: 0, turn: 10 },
];
/** Both ends of the new rules, each with one end of the pay by kind of work. */
const STAY: readonly NewRules[] = NEW_RULES.map((rules, k) => ({ ...rules, payOfWork: PAY[k]! }));
const LEAVE: readonly NewRules[] = STAY.map(rules => ({
  ...rules,
  ownLeaves: 'for what is worth more',
}));
const PLACES = ['USA', 'DEU', 'ITA', 'POL', 'BRA', 'IND'];
/** Each year new jobs open for 2% of all at work, and none are lost. */
const opens = (where: string): Scenario => {
  const quiet = emptyScenario(where, 2027, 2036);
  return {
    ...quiet,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      created: quiet.groups[id].created.map(() => 0.02),
    })),
  };
};
const stillAt = (run: Run, month: number): number =>
  run.ownWork!.still![month]! / run.ownWork!.people;

describe('people who work alone may leave, in a run', () => {
  // Identity: whoever is there at the start had no reason to leave.
  it('LV1 without a shock nobody leaves and nothing moves, to the last bit', async () => {
    for (const where of PLACES) {
      const quiet = emptyScenario(where, 2027, 2030);
      for (const [k, rules] of LEAVE.entries()) {
        const [on, off] = [
          await runOf(quiet, undefined, rules),
          await runOf(quiet, undefined, STAY[k]),
        ];
        for (const { id } of METRICS) {
          expect(on.metrics[id].values, `${where} ${id}`).toEqual(off.metrics[id].values);
        }
        expect(stillAt(on, on.months), where).toBe(1);
      }
    }
  });

  // Accounting: who leaves takes their earnings along, and their customers pay somebody else.
  it('LV2 every dollar has a payer and a receiver', async () => {
    for (const where of PLACES) {
      const country = await library.country(where);
      const bought = {
        state: factOf(country, 'government_consumption')!.value,
        exports: factOf(country, 'exports')!.value,
      };
      for (const rules of LEAVE) {
        const run = await runOf(aiStory(where), undefined, rules);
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

  // Theory: a job that is easier to find is worth more, so some leave. They can only go once.
  it('LV3 where jobs open some leave, more each month, and never more than there are', async () => {
    for (const where of PLACES) {
      for (const rules of LEAVE) {
        const run = await runOf(opens(where), undefined, rules);
        const still = run.ownWork!.still!;
        for (let m = 1; m <= run.months; m++) {
          expect(still[m]!, `${where} ${m}`).toBeLessThanOrEqual(still[m - 1]!);
          expect(still[m]!, `${where} ${m}`).toBeGreaterThanOrEqual(0);
        }
        expect(stillAt(run, run.months), where).toBeLessThan(1);
      }
    }
  });

  // Identity: PG6 with people who join the staff of a kind from their own work.
  it('LV4 the rule and the run know the same movers, every month', async () => {
    const effects = await library.effects();
    for (const where of PLACES) {
      const country = await library.country(where);
      for (const newRules of LEAVE) {
        const story = aiStory(where);
        const run = beginRun(country, story, effects, TAXONOMY, undefined, { newRules });
        const months = yearCount(story) * 12;
        for (let month = 1; month <= months; month++) {
          run.step(month);
        }
        const { cameIn, cameInByPay, seeking } = run.market();
        GROUP_IDS.forEach((id, g) => {
          for (let m = 1; m <= months; m++) {
            expect(
              apart(cameIn[g]![m]!, cameInByPay[g]![m]!, seeking[g]![m]),
              `${where} ${id} ${m}`,
            ).toBeLessThan(1e-9);
          }
        });
      }
    }
  });

  // Consequence: OI7 in a run. In the month after the first ones leave nothing else has moved much yet. Taken by group, the one that
  // most have left: who leaves may earn far more than the others, as in India.
  it('LV6 once some have left, those who stay in their kind of work earn more each than if nobody had', async () => {
    const effects = await library.effects();
    let seen = 0;
    for (const where of PLACES) {
      const country = await library.country(where);
      const story = aiStory(where);
      const [on, off] = [LEAVE[0], STAY[0]].map(newRules =>
        beginRun(country, story, effects, TAXONOMY, undefined, { newRules }),
      );
      const months = yearCount(story) * 12;
      const stillNow = (g: number, month: number): number => on!.market().ownStill[g]![month]!;
      for (let month = 1; month <= months; month++) {
        on!.step(month);
        off!.step(month);
        if (month > 1 && GROUP_IDS.some((_, g) => stillNow(g, month - 1) < 1 - 1e-5)) {
          seen += 1;
          const all = GROUP_IDS.map((_, g) => stillNow(g, month - 1));
          const g = all.indexOf(Math.min(...all));
          expect(on!.market().ownEach[g]![month]!, `${where}, month ${month}`).toBeGreaterThan(
            off!.market().ownEach[g]![month]!,
          );
          break;
        }
      }
    }
    expect(seen).toBeGreaterThan(3);
  });

  it('LV5 it says what it can’t run without, and with what it can’t yet', async () => {
    const quiet = emptyScenario('USA', 2027, 2028);
    const without = { ...NEW_RULES[0]!, ownLeaves: 'for what is worth more' } as const;
    await expect(runOf(quiet, undefined, without)).rejects.toThrow('payOfWork');
    await expect(
      runOf(quiet, undefined, { ...LEAVE[0]!, closing: 'whole places' }),
    ).rejects.toThrow('customers');
  });
});
