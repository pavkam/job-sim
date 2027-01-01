/**
 * A state that answers, in a run: it closes its books by its own rule, and everybody else goes on as they do. The rule alone is in
 * stateAnswers.test.ts, that each dollar has two sides in stateMoves.test.ts. Equations: docs/model/equations.md, "A state that answers".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type MetricId, type Run, type Scenario } from '../../contract';
import { simulate } from '../model/run';
import type { NewRules } from '../model/simulation';
import { staysOfInterest } from '../model/stateActs';
import { beginStateAnswers } from '../model/stateAnswers';
import { stateAnswersOf } from '../model/stateAnswersOf';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs, withBankHeld } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** Rich and not, owing little and much, in a union with a plan and with a law of its own. */
const PLACES = ['USA', 'DEU', 'BRA', 'IND'] as const;
const RULES = NEW_RULES.flatMap(rules =>
  (['soon', 'late'] as const).map(state => ({ name: `${rules.lasting}, ${state}`, rules, state })),
);
/** Jobs go in each of three years, and all that they made is still made. */
const losing = (where: string, to: number, loss = 0.02): Scenario => {
  const quiet = emptyScenario(where, 2027, to);
  return {
    ...quiet,
    outputKept: 1,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 3 ? loss : 0)),
    })),
  };
};
/** This country alone, with the bank's rate held: what a state does about its books, and not what a bank does for them. */
async function runOf(
  scenario: Scenario,
  newRules: NewRules,
  held = withBankHeld,
  stateCut = 0,
): Promise<Run> {
  const country = held(await library.country(scenario.where));
  const probe = { alone: true, newRules, stateCut };
  const effects = await library.effects();
  return simulate(country, scenario, effects, TAXONOMY, undefined, undefined, probe);
}
/** What the state owes more than at the start in a month, as a share of GDP then. */
const owesMore = ({ metrics: { debtOwed, gdp } }: Run, month: number): number =>
  (debtOwed.values[month]! - debtOwed.baseline) / gdp.baseline;

describe('a state that answers, in a run', () => {
  // Theory: who neither lacks nor saves anything has nothing to answer.
  it.each(RULES)('SA1 without a shock it does nothing: $name', async ({ rules, state }) => {
    for (const where of PLACES) {
      const { metrics } = await runOf(emptyScenario(where, 2027, 2046), { ...rules, state });
      for (const id of ['taxOnPay', 'taxOnProfits', 'welfareCost', 'otherStateSpending'] as const) {
        const moved = metrics[id].values.map(value => Math.abs(value - metrics[id].baseline));
        expect(Math.max(...moved) / metrics.gdp.baseline, `${where}, ${id}`).toBeLessThan(1e-5);
      }
    }
  });

  // Accounting: a debt that grows for ever is paid by nobody. A state that closes its books comes to rest: from year 35 to 40 its debt moves
  // by less than a quarter of what it moves when it only borrows.
  it.each(RULES)('SA2 its debt comes to rest: $name', async ({ rules, state }) => {
    for (const where of PLACES) {
      // With spending limited to deliveries, some countries can absorb the smaller loss with little debt.
      // Test both sizes and require a material gap in the control before judging the adjustment.
      const late = (run: Run): number => owesMore(run, 480) - owesMore(run, 420);
      const controls = [];
      for (const loss of [0.02, 0.03]) {
        const story = losing(where, 2066, loss);
        const never = await runOf(story, rules);
        const answers = await runOf(story, { ...rules, state });
        controls.push(late(never));
        expect(Math.abs(late(answers)), `${where}, ${loss}`).toBeLessThan(late(never) / 4);
        expect(answers.state).toEqual({});
      }
      expect(Math.max(...controls), `${where} without an answer`).toBeGreaterThan(0.02);
    }
  });

  // Accounting, the same with child care on (careBought.ts): parents out of work need fewer places, and the state pays its part of fewer. It
  // sees that as saved already, so it doesn't cut for it a second time, and its debt rests as well.
  it.each(RULES)(
    'SA8 what it no longer pays for child care counts in its books: $name',
    async one => {
      const story = losing('USA', 2066);
      const care = { childCare: 'all stay home' } as const;
      const [never, answers, without] = await Promise.all([
        runOf(story, { ...one.rules, ...care }),
        runOf(story, { ...one.rules, ...care, state: one.state }),
        runOf(story, { ...one.rules, state: one.state }),
      ]);
      const late = (run: Run): number => owesMore(run, 480) - owesMore(run, 420);
      expect(answers.childCare!.missing).toEqual([]);
      expect(Math.abs(late(answers))).toBeLessThan(late(never) / 4);
      expect(Math.abs(owesMore(answers, 480) - owesMore(without, 480))).toBeLessThan(0.02);
    },
  );

  // Finding F36. Where a bank answers, its rate stays low for good in these runs while everybody goes on expecting it back, so the state never
  // takes for lasting what it saves on interest, and pays back without end. When that is solved, `.fails` goes.
  const runsAway = (where: string, rate: string): boolean =>
    where === 'BRA' || (rate === 'comes back' && where !== 'DEU');
  const FREE = RULES.flatMap(one =>
    PLACES.map(where => ({ ...one, where, rate: one.rules.rate! })),
  );
  const settles = async ({ where, rules, state }: (typeof FREE)[number]): Promise<void> => {
    const run = await runOf(losing(where, 2066), { ...rules, state }, country => country);
    // 1% of GDP in five years: our judgement.
    expect(Math.abs(owesMore(run, 480) - owesMore(run, 420))).toBeLessThan(0.01);
  };
  it.each(FREE.filter(({ where, rate }) => !runsAway(where, rate)))(
    'SA2 with a bank that answers: $where, $name',
    settles,
  );
  it.fails.each(FREE.filter(({ where, rate }) => runsAway(where, rate)))(
    'SA2 with a bank that answers: $where, $name',
    settles,
  );
  // Theory: who sees for years that a low rate stays no longer counts on its end, so the state spends what it saves on interest and stops
  // paying back. Said before it was run (expected-path.md): not in Brazil, whose law leaves interest out.
  const LEARNED = FREE.map(one => ({
    ...one,
    rules: { ...one.rules, rate: 'is learned' } as const,
  }));
  it.each(LEARNED.filter(({ where }) => where !== 'BRA'))(
    'SA9 where people learn that a rate stays its debt comes to rest: $where, $name',
    settles,
  );
  it.fails.each(LEARNED.filter(({ where }) => where === 'BRA'))(
    'SA9 where people learn that a rate stays its debt comes to rest: $where, $name',
    settles,
  );

  it.each(LEARNED.filter(({ where }) => where === 'BRA'))(
    'SA10 once added debt has been paid back, counting the lasting interest saving brings debt to rest in $where, $name',
    one => settles({ ...one, rules: { ...one.rules, debtFalls: 'interest counts' } }),
  );

  // Identity: what the state takes and pays differently in a month is what its rule decides from the books of the month before, read here
  // from the run alone, with its own answer left out of what it lost. The bank is held, so no loan costs more by its rate.
  it.each(RULES)('SA6 it does what its rule decides, no more and no less: $name', async one => {
    for (const where of PLACES) {
      const country = withBankHeld(await library.country(where));
      const { metrics } = await runOf(losing(where, 2046), { ...one.rules, state: one.state });
      const change = (id: MetricId, m: number): number =>
        metrics[id].values[m]! - metrics[id].baseline;
      const part = (id: MetricId, which: string, m: number): number =>
        metrics[id].causes.find(cause => cause.id === which)!.values[m]!;
      const own = (id: MetricId, m: number): number => part(id, 'changed', m);
      const share = (id: MetricId, m: number): number =>
        own(id, m) / (metrics[id].values[m]! - own(id, m));
      // What it buys and what its staff earns, care too, which its books count apart.
      const buys = factOf(country, 'government_consumption')!.value * metrics.gdp.baseline;
      const [pay, profits, people] = (['taxOnPay', 'taxOnProfits', 'welfareCost'] as const).map(
        id => metrics[id].baseline,
      );
      const rule = beginStateAnswers({
        ...stateAnswersOf(country, one.state)!,
        takes: { pay: pay!, profits: profits! },
        spends: { people: people!, buys },
      });
      const prices = factOf(country, 'inflation_expected')!.value;
      const grows = factOf(country, 'trend_growth_real')!.value;
      const wears = 1 - 1 / ((1 + prices) * (1 + grows));
      let cutLast = 0;
      for (let m = 1; m < 240; m++) {
        const { taxesMore, spendsLess } = rule({
          taxesLost: own('taxOnPay', m) + own('taxOnProfits', m) - change('taxRevenue', m),
          paysMore:
            change('welfareCost', m) -
            own('welfareCost', m) +
            change('healthCost', m) +
            change('policingCost', m) +
            change('policyCost', m) +
            change('otherStateSpending', m) +
            cutLast,
          interest: 0,
          interestLasting: 0,
          onNewDebt: change('interestCost', m) - wears * change('debtOwed', m),
          owesMore: change('debtOwed', m),
        });
        cutLast = spendsLess.buys;
        const byLaw = (id: MetricId): number => metrics[id].values[m]! - own(id, m);
        const say = `${where}, month ${m + 1}`;
        expect(share('taxOnPay', m + 1), say).toBeCloseTo(taxesMore.pay / byLaw('taxOnPay'), 6);
        expect(share('taxOnProfits', m + 1), say).toBeCloseTo(
          taxesMore.profits / byLaw('taxOnProfits'),
          6,
        );
        expect(share('welfareCost', m + 1), say).toBeCloseTo(
          -spendsLess.people / byLaw('welfareCost'),
          6,
        );
        expect(-part('otherStateSpending', 'bought', m + 1) / buys, say).toBeCloseTo(
          spendsLess.buys / buys,
          6,
        );
      }
    }
  });

  // Theory: what the state no longer pays or takes away nobody spends. So closing books costs GDP first, more where it is done sooner.
  it.each(NEW_RULES)(
    'SA3 closing its books costs GDP first, the sooner the more: $lasting',
    async rules => {
      for (const where of PLACES) {
        const [never, late, soon] = await Promise.all([
          runOf(losing(where, 2036), rules),
          runOf(losing(where, 2036), { ...rules, state: 'late' }),
          runOf(losing(where, 2036), { ...rules, state: 'soon' }),
        ]);
        for (let month = 12; month <= 60; month += 12) {
          const [none, some, most] = [never, late, soon].map(run => run.metrics.gdp.values[month]!);
          expect(some, `${where}, month ${month}`).toBeLessThan(none!);
          expect(most, `${where}, month ${month}`).toBeLessThan(some!);
        }
      }
    },
  );

  // Theory: who saves for good has it to spend. A state that buys less for another reason pays more elsewhere or takes less, and doesn't save the
  // same dollar twice. So less of GDP is missing for good than where it only pays back its debt. At least a quarter less: our judgement.
  it.each(RULES)(
    'SA7 what it saves by another way it gives back: $name',
    async ({ rules, state }) => {
      for (const where of PLACES) {
        const quiet = emptyScenario(where, 2027, 2046);
        const lost = async (newRules: NewRules): Promise<number> => {
          const { metrics } = await runOf(quiet, newRules, withBankHeld, 0.01);
          return 1 - metrics.gdp.values[240]! / metrics.gdp.baseline;
        };
        const [only, answers] = await Promise.all([lost(rules), lost({ ...rules, state })]);
        expect(answers, where).toBeGreaterThan(0);
        expect(answers, where).toBeLessThan(0.75 * only);
      }
    },
  );

  // Theory: of a lower rate only the part is there to stay that lenders still expect when today's loans have come due.
  it('SA4 of its interest it takes for lasting what is expected to stay', () => {
    expect(staysOfInterest(() => -0.02, 6)).toBe(1);
    expect(staysOfInterest(() => 0, 6)).toBe(0);
    // The rate is back after three years: a mean over y years of 3 / y times the move.
    expect(staysOfInterest(years => (-0.02 * Math.min(3, years)) / years, 6)).toBeCloseTo(0, 12);
  });

  it('SA5 a country that lacks what the rule needs says so', async () => {
    const [rules] = NEW_RULES;
    // The fund of Norway pays a part of what its state lacks, and no run knows yet how much.
    await expect(runOf(losing('NOR', 2030), { ...rules, state: 'soon' })).rejects.toThrow(
      'what its fund pays',
    );
    await expect(runOf(losing('USA', 2030), { state: 'soon' })).rejects.toThrow(
      'what lenders expect',
    );
  });
});
