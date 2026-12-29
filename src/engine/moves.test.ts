import { expect, it } from 'vitest';
import {
  emptyScenario,
  fifthsRatio,
  GROUP_IDS,
  NODE_IDS,
  nodeIndex,
  yearCount,
  type GroupId,
  type Scenario,
} from '../contract';
import { EXAMPLE_EFFECTS, exampleCountry, exampleHost } from './example';
import { simulate } from './model/run';
import { movesAt } from './moves';
import { TAXONOMY } from './taxonomy';

function losing(groups: readonly GroupId[], share = 0.03): Scenario {
  const quiet = emptyScenario('USA', 2027, 2031);
  const lost = Array<number>(yearCount(quiet)).fill(share);
  return {
    ...quiet,
    groups: {
      ...quiet.groups,
      ...Object.fromEntries(groups.map(id => [id, { ...quiet.groups[id], lost }])),
    },
  };
}
const runOf = (scenario: Scenario) =>
  simulate(exampleCountry('USA', { informal_share: 0.7 }), scenario, EXAMPLE_EFFECTS, TAXONOMY);

it('names causes for every place and every kind of work that add up to the whole change', () => {
  const run = runOf(losing(GROUP_IDS));
  for (const node of NODE_IDS) {
    const people = run.people[nodeIndex(node)]!;
    for (const month of [0, 1, 30, run.months]) {
      const sum = movesAt(run, node, month).reduce((all, { amount }) => all + amount, 0);
      expect(sum, `${node} in month ${month}`).toBeCloseTo(people[month]! - people[0]!, 3);
    }
  }
});

it('follows fewer people at work to the losses drawn there, and to what came of others where none are drawn', () => {
  const run = runOf(losing(['office']));
  const first = (node: GroupId) =>
    movesAt(run, node, run.months).find(({ cause }) => cause.id === 'jobs')!;
  expect(first('office').name).toBe('More people lost a job here than found one');
  expect(first('office').cause.from).toBe('jobsLostShock');
  for (const node of GROUP_IDS.filter(id => id !== 'office')) {
    const { amount, cause, name } = first(node);
    expect(cause.from).toBe(amount < 0 ? 'jobsLostKnockOn' : 'jobsLostShock');
    expect(name).toMatch(amount < 0 ? /^More people lost/ : /^More people found/);
  }
});

it('says how many of those who care and teach the state hires, and still adds up', () => {
  const run = runOf({ ...losing(GROUP_IDS), policy: 'publicJobs' });
  const people = run.people[nodeIndex('care')]!;
  const causes = movesAt(run, 'care', run.months);
  expect(causes.reduce((all, { amount }) => all + amount, 0)).toBeCloseTo(
    people[run.months]! - people[0]!,
    3,
  );
  expect(causes.find(({ cause }) => cause.id === 'policy')?.amount).toBeGreaterThan(0);
  expect(movesAt(run, 'office', run.months).some(({ cause }) => cause.id === 'policy')).toBe(false);
});

it('explains the gap by what the highest and the lowest fifth get, one divided by the other', async () => {
  const host = exampleHost();
  const scenario = losing(GROUP_IDS);
  const told = await host.explain({
    kind: 'simulated',
    scenario,
    month: 24,
    figure: { of: 'gap', id: 'fifths' },
  });
  const run = await host.run(scenario);
  const [, highest, lowest] = told.steps;
  expect(told.title).toBe('Highest 20% to lowest 20%');
  expect(told.unit).toBe('ratio');
  expect(told.value).toBeCloseTo(fifthsRatio(run)[24]!, 6);
  expect(highest!.value! / lowest!.value!).toBeCloseTo(told.value!, 6);
});

it('says in which years the people came who are only counted since the losses began', async () => {
  const host = exampleHost();
  const scenario = losing(GROUP_IDS);
  const run = await host.run(scenario);
  for (const month of [5, 24, 41, run.months]) {
    const { steps, value } = await host.explain({
      kind: 'simulated',
      scenario,
      month,
      figure: { of: 'people', id: 'diedEarly' },
    });
    const years = steps.slice(0, -1);
    expect(steps.at(-1)!.value).toBe(value);
    expect(steps.some(({ text }) => /before/i.test(text))).toBe(false);
    if (years.length > 0) {
      expect(years.reduce((sum, step) => sum + step.value!, 0)).toBeCloseTo(value!, -0.5);
    }
  }
});
