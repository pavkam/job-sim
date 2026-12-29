import { beforeAll, expect, test } from 'vitest';
import { emptyScenario, type BeyondStudy, type Run } from '../contract';
import { exampleHost } from '../engine/example';
import { INPUTS } from '../engine/model/spans';
import { dateWords } from '../stage/words';
import { roughWords, studyWords } from './studies';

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
