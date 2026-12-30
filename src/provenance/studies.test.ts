import { beforeAll, expect, test } from 'vitest';
import {
  emptyScenario,
  NODE_IDS,
  WORLD,
  type BeyondStudy,
  type Run,
  type SimulatedFigure,
} from '../contract';
import { exampleHost } from '../engine/example';
import { INPUTS } from '../engine/model/spans';
import { dateWords } from '../stage/words';
import { informalSentence, roughWords, studyWords } from './studies';

let run: Run;
beforeAll(async () => {
  run = await exampleHost().run(emptyScenario('USA', 2027, 2030));
});

const study = (changes: Partial<BeyondStudy>): BeyondStudy => ({
  from: 5,
  effect: 'one',
  input: 'unemployment_rate',
  value: 0.12,
  limit: 0.108,
  measuredIn: 'Somewhere',
  ...changes,
});

test('an effect says from which month on it is used further out, and what went further', () => {
  const outside = { ...run, beyondStudies: [study({}), study({ from: 9, limit: 0.2 })] };
  const { month, year } = dateWords(run, 5);
  expect(studyWords(outside, 4).size).toBe(0);
  expect(studyWords(outside, 5).get('one')).toBe(
    `Since ${month} ${year} this run goes further than the study looked: unemployment is above 10.8%. So here the effect is less sure.`,
  );
  // The first of two inputs is the one that is told.
  expect(studyWords(outside, 9).get('one')).toContain('10.8%');
});

test('a fall is a fall, and every input that the engine reads has words', () => {
  const say = (input: string, value: number, limit: number) =>
    studyWords({ ...run, beyondStudies: [study({ input, value, limit })] }, 5).get('one');
  expect(say('gdp_change', -0.08, -0.05)).toContain(': GDP falls by more than 5% in a year.');
  expect(say('unemployment_change_12m', 0.06, 0.05)).toContain(
    'rises by more than 5 percentage points in a year',
  );
  for (const input of Object.keys(INPUTS)) {
    expect(say(input, 0.3, 0.2)).toContain('looked: ');
  }
});

test('the sheet of welfare costs says since when they are only rough, and why', () => {
  const scenario = emptyScenario('USA', 2027, 2030);
  const extreme: Run = {
    ...run,
    beyondAll: [
      {
        from: 5,
        why: 'jobs',
        measure: 'fall',
        value: 0.3,
        limit: 0.2,
        measuredIn: 'Somewhere',
        iso3: 'ABC',
        years: [2008, 2013],
      },
    ],
  };
  const ask = (id: 'welfareCost' | 'gdp', month: number) =>
    roughWords(extreme, { kind: 'simulated', scenario, figure: { of: 'metric', id }, month });
  const { month, year } = dateWords(run, 5);
  expect(ask('welfareCost', 4)).toBeUndefined();
  expect(ask('welfareCost', 5)).toContain(
    `since ${month} ${year} more jobs are missing than in any real crisis`,
  );
  expect(ask('gdp', 5)).toBeUndefined();
});

test('Working people says that informal work counts, and how many jobs are gone all the same', () => {
  const start = run.metrics.employed.values[0]!;
  const turned = (part: number): Run => ({
    ...run,
    informal: run.informal.map(() => start * part),
    informalPay: run.informal.map(() => 0.89),
  });
  const ask = (figure: SimulatedFigure, where = 'USA') =>
    ({ kind: 'simulated', scenario: { ...run.scenario, where }, month: 0, figure }) as const;
  const employed = ask({ of: 'metric', id: 'employed' });
  expect(informalSentence(turned(0.06), employed)).toContain('so 6% of jobs are gone.');
  // On the map the others buy less too, so the number there is a little higher.
  expect(informalSentence(turned(0.06), employed)).toContain('The world map counts the same way');
  const world = { ...turned(0.06), scenario: { ...run.scenario, where: WORLD } };
  expect(informalSentence(world, employed)).not.toContain('world map');
  // What they earn has its own words, with what each gets and what the others lose.
  const earned = informalSentence(turned(0.06), ask({ of: 'metric', id: 'informalIncome' }));
  expect(earned).toContain('a month each');
  expect(earned).toContain('pays 11% less');
  // Beside what one person needs, where the line is known, and with those who find no such work.
  expect(earned).not.toContain('poverty line');
  const asked = ask({ of: 'metric', id: 'informalIncome' });
  expect(informalSentence(turned(0.06), asked, 432)).toContain('about $36 a month for one person');
  const waiting = turned(0.06);
  const people = waiting.people.map((all, k) =>
    NODE_IDS[k] === 'noIncome' ? all.map((one, m) => one + (m > 0 ? 3e6 : 0)) : all,
  );
  expect(informalSentence({ ...waiting, people }, { ...asked, month: 5 })).toContain(
    'have no income',
  );
  // Hardly anyone, and another number.
  expect(informalSentence(turned(0.001), employed)).toBeUndefined();
  expect(informalSentence(turned(0.06), ask({ of: 'metric', id: 'gdp' }))).toBeUndefined();
});
