import { beforeAll, expect, test } from 'vitest';
import { POLICY_IDS, type Run } from '../contract';
import { sayPercent } from '../design/values';
import { STORIES } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { exampleHost } from '../engine/example';
import { shockWords } from '../export/slide';
import { endingOf, jobsInSum } from './ending';

let run: Run;
let answered: Run;

beforeAll(async () => {
  const host = exampleHost();
  const scenario = scenarioFor('USA', { draft: STORIES[0]!.draft, outputKept: 0.8, benefits: 1 });
  run = await host.run(scenario);
  answered = await host.run({ ...scenario, policy: POLICY_IDS[0]! });
});

/** The run with other numbers of people at work, and in informal work, in the last month. */
const endingWith = (working: number, informal = 0): Run => {
  const { employed } = run.metrics;
  const values = employed.values.slice();
  values[run.months] = values[0]! * working;
  const others = run.informal.map(() => 0);
  others[run.months] = values[0]! * informal;
  return {
    ...run,
    informal: others,
    metrics: { ...run.metrics, employed: { ...employed, values } },
  };
};
const second = (one: Run, without?: Run) => endingOf(one, without)?.text.split('\n')[1];

test('the end says the jobs lost and the new ones, in the words of the saved picture', () => {
  const [first] = endingOf(run)!.text.split('\n');
  expect(first).toMatch(/^[\d.,]+( million)? jobs lost, [\d.,]+( million)? new ones\.$/);
  expect(first).toBe(`${jobsInSum(run)}.`);
  const picture = shockWords(run).replace(/ (in|from) 20\d\d( to 20\d\d)?(?=,|$)/, '');
  expect(`${picture}.`).toContain(first);
});

test('who no longer works and the share of working people add up to 100%', () => {
  for (const working of [0.8449, 0.845, 0.8451, 0.5]) {
    const said = Number(/^(\d+)% fewer/.exec(second(endingWith(working))!)?.[1]);
    expect(said + Number.parseInt(sayPercent(working), 10)).toBe(100);
  }
  const { from } = run.scenario;
  expect(second(endingWith(1.05))).toBe(`5% more people have work than in ${from}.`);
  expect(second(endingWith(1.001))).toBe(`About as many people have work as in ${from}.`);
});

test('where most of them do informal work the end says so instead of "1% fewer"', () => {
  expect(second(endingWith(0.99, 0.09))).toBe('Most of the rest now do informal work.');
  expect(second(endingWith(0.9, 0.01))).toMatch(/^10% fewer/);
});

test('with an answer the end says what it changed', () => {
  expect(second(answered, run)).toMatch(/^With the answer, .* have work\.$/);
  expect(second(endingWith(0.9), endingWith(0.8))).toMatch(
    /^With the answer, [\d.,]+( million)? more have work\.$/,
  );
  expect(second(endingWith(0.8), endingWith(0.9))).toMatch(/ fewer have work\.$/);
  expect(second(run, run)).toBe('With the answer, about as many have work.');
});

test('a run without job losses has no ending', () => {
  const { jobsLostShock } = run.metrics;
  const none = { ...jobsLostShock, values: jobsLostShock.values.map(() => 0) };
  expect(endingOf({ ...run, metrics: { ...run.metrics, jobsLostShock: none } })).toBeNull();
});
