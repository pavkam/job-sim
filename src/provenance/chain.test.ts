import { expect, test } from 'vitest';
import {
  emptyScenario,
  GROUP_IDS,
  type CauseShare,
  type Explanation,
  type MetricId,
  type GroupId,
} from '../contract';
import {
  aboutOf,
  beginningsOf,
  followChain,
  drawingOf,
  type ChainEnd,
  type ChainStep,
  type Simulated,
  type Turns,
} from './chain';
import { scenarioFor } from '../curves/useScenario';
import { STORIES } from '../curves/stories';

const cause = (id: string, amount: number, from?: MetricId): CauseShare => ({
  cause: { id, up: id, down: id, effects: [], values: new Float64Array(), ...(from && { from }) },
  name: id,
  amount,
  share: Math.abs(amount) / 10,
});

const CAUSES: Partial<Record<MetricId, CauseShare[]>> = {
  taxRevenue: [
    cause('spending', -6, 'consumption'),
    cause('profits', 3, 'profits'),
    cause('pay', -1, 'labourIncome'),
  ],
  consumption: [cause('income', -10, 'labourIncome')],
  labourIncome: [cause('jobs', -10, 'employed')],
  employed: [cause('knockOn', -6, 'jobsLostKnockOn'), cause('shock', -4, 'jobsLostShock')],
  jobsLostKnockOn: [cause('sales', 10, 'consumption')],
  jobsLostShock: [cause('drawn', 10)],
};

/** So few people that they never have the largest loss. */
const others: Partial<Record<GroupId, number>> = Object.fromEntries(
  GROUP_IDS.map(id => [id, 0.01]),
);

const ask = (id: MetricId): Simulated => ({
  kind: 'simulated',
  scenario: emptyScenario('USA', 2027, 2035),
  month: 12,
  figure: { of: 'metric', id },
});

async function follow(first: Simulated, turns: Turns = {}, most = 9) {
  let result: { steps: readonly ChainStep[]; end: ChainEnd | undefined } = {
    steps: [],
    end: undefined,
  };
  await followChain(
    first,
    turns,
    most,
    ({ figure }) =>
      Promise.resolve({
        causes: figure.of === 'metric' ? (CAUSES[figure.id] ?? []) : [],
      } as unknown as Explanation),
    (steps, end) => {
      result = { steps, end };
    },
  );
  return {
    end: result.end,
    path: result.steps.map(step => step.cause?.cause.id),
    steps: result.steps,
  };
}

test('the chain takes the largest cause that pushes the same way, and says when it goes round', async () => {
  const { path, end, steps } = await follow(ask('taxRevenue'));
  expect(path).toEqual(['spending', 'income', 'jobs', 'knockOn', 'sales']);
  expect(end).toBe('round');
  expect(steps[0]!.also.map(one => one.cause.id)).toEqual(['pay']);
  expect(steps[0]!.against.map(one => one.cause.id)).toEqual(['profits']);
});

test('another cause takes another way, down to the drawn curve', async () => {
  const { path, end } = await follow(ask('taxRevenue'), { 0: 'pay', 2: 'shock' });
  expect(path).toEqual(['pay', 'jobs', 'shock', 'drawn']);
  expect(end).toBe('drawn');
});

test('long chains stop, unmoved numbers say so, and a group moves with everyone', async () => {
  expect((await follow(ask('taxRevenue'), {}, 2)).end).toBe('more');
  expect((await follow(ask('gini'))).end).toBe('still');
  const group = await follow(
    { ...ask('gdp'), figure: { of: 'people', id: 'office' } },
    { 1: 'shock' },
  );
  expect(group.path).toEqual([undefined, 'shock', 'drawn']);
});

test('the chain stops where the next number as a whole went the other way', async () => {
  const from = (id: MetricId, amount: number, moves: 'same' | 'opposite') => {
    const one = cause(id, amount, id);
    return { ...one, cause: { ...one.cause, moves } };
  };
  const answers: Partial<Record<MetricId, Partial<Explanation>>> = {
    consumption: { value: 90, causes: [from('employed', -10, 'same')] },
    employed: { value: 103, causes: [cause('created', 3, 'jobsCreated')] },
  };
  const ends: (ChainEnd | undefined)[] = [];
  let path: readonly ChainStep[] = [];
  const explain = ({ figure }: Simulated) =>
    Promise.resolve(answers[figure.id as MetricId] as Explanation);
  await followChain(ask('consumption'), {}, 9, explain, (steps, end) => {
    path = steps;
    ends.push(end);
  });
  expect(ends).toEqual([undefined, 'apart']);
  expect(path.map(({ question }) => question.figure.id)).toEqual(['consumption', 'employed']);
  expect(path[1]!.cause).toBeUndefined();
});

test('the beginning names the curve with the most people, and tells ready-made from drawn', () => {
  const empty = emptyScenario('USA', 2027, 2030);
  expect(drawingOf(empty, 'lost', {})).toBeUndefined();

  const { draft, name } = STORIES[0]!;
  const workers: Partial<Record<GroupId, number>> = { services: 0.3, office: 0.05, knowledge: 0.1 };
  const setup = { draft, outputKept: 0.5, benefits: 1 };
  const readyMade = drawingOf(scenarioFor('DEU', setup), 'lost', { ...others, ...workers });
  // Office loses 38 of 100, but there are far more people in shops, food and hotels.
  expect(readyMade).toMatchObject({ largest: { group: 'services' }, story: name });
  expect(readyMade!.changed).toBeUndefined();

  const { lost } = draft.groups.care;
  const care = { ...lost, values: lost.values.map(value => value * 4) };
  const mine = {
    ...draft,
    groups: { ...draft.groups, care: { ...draft.groups.care, lost: care } },
  };
  const changed = drawingOf(scenarioFor('DEU', { ...setup, draft: mine }), 'lost', {
    ...others,
    ...workers,
  });
  expect(changed).toMatchObject({ largest: { group: 'services' }, story: name });
  expect(changed!.changed).toMatchObject({ group: 'care', by: 2040 });
  expect(changed!.changed!.share).toBeCloseTo(0.16, 3);
});

test('a scenario of equal curves is said in one', () => {
  const badYear = STORIES.find(({ id }) => id === 'badYear')!;
  const scenario = scenarioFor('USA', { draft: badYear.draft, outputKept: 0.5, benefits: 1 });
  expect(drawingOf(scenario, 'lost', others)).toMatchObject({
    everyone: true,
    story: 'One bad year',
  });
});

test('where people take worse paid new jobs, the chain begins with the losses, and names both', async () => {
  const hard = STORIES.find(({ id }) => id === 'hardYears')!;
  const scenario = scenarioFor('IND', { draft: hard.draft, outputKept: 0.5, benefits: 1 });
  const to = (id: string, amount: number, from?: MetricId) => ({
    causes: [cause(id, amount, from)],
  });
  const answers: Partial<Record<MetricId, unknown>> = {
    averagePay: to('newJobs', -5, 'jobsCreated'),
    employed: to('created', 5, 'jobsCreated'),
    jobsCreated: to('drawn', 9),
    jobsLostShock: to('drawn', 9),
  };
  const from = async (first: MetricId, of = scenario) => {
    let steps: readonly ChainStep[] = [];
    const explain = ({ figure }: Simulated) =>
      Promise.resolve(answers[figure.id as MetricId] as Explanation);
    await followChain({ ...ask(first), scenario: of }, {}, 9, explain, now => {
      steps = now;
    });
    return { begins: beginningsOf(steps), last: steps.at(-1)!.question.figure.id };
  };
  expect((await from('averagePay')).begins).toEqual(['lost', 'created']);
  // More people work because of the new jobs. The losses are still said.
  expect((await from('employed')).begins).toEqual(['created', 'lost']);

  const none = (line: 'lost' | 'created') => ({
    ...scenario,
    groups: Object.fromEntries(
      GROUP_IDS.map(id => {
        const group = scenario.groups[id];
        return [id, { ...group, [line]: group[line].map(() => 0) }];
      }),
    ) as unknown as typeof scenario.groups,
  });
  // Without new jobs it is informal work that they take, because they lost theirs.
  expect(await from('averagePay', none('created'))).toEqual({
    begins: ['lost'],
    last: 'jobsLostShock',
  });
  expect((await from('employed', none('lost'))).begins).toEqual(['created']);
});

test('a group, and an occupation in it, lead to the curve of that group and to no number of the whole country', async () => {
  const { draft } = STORIES[0]!;
  const scenario = scenarioFor('DEU', { draft, outputKept: 0.5, benefits: 1 });
  const from = async (figure: Simulated['figure'], moved: CauseShare) => {
    let steps: readonly ChainStep[] = [];
    let ended: ChainEnd | undefined;
    const explain = ({ figure: { of } }: Simulated) =>
      Promise.resolve({ causes: of === 'people' ? [moved] : [] } as unknown as Explanation);
    await followChain(
      { ...ask('gdp'), scenario, figure },
      {},
      9,
      explain,
      (now, end) => {
        steps = now;
        ended = end;
      },
      () => 'office',
    );
    return {
      ended,
      path: steps.map(({ question }) => question.figure.id),
      begins: beginningsOf(steps),
      about: aboutOf(steps),
    };
  };
  const less = cause('jobs', -10, 'jobsLostShock');
  const office = await from({ of: 'people', id: 'office' }, less);
  expect(office).toMatchObject({ ended: 'drawn', path: ['office'], about: { lost: 'office' } });
  const clerks = await from({ of: 'occupation', id: 'clerks' }, less);
  expect(clerks).toMatchObject({
    ended: 'drawn',
    path: ['clerks', 'office'],
    about: { lost: 'office' },
  });
  const told = drawingOf(scenario, 'lost', others, 'office')!;
  expect(told.largest.group).toBe('office');
  expect(told.largest.share).toBeCloseTo(0.38, 2);
  expect(told.only).toBe(true);

  // Where more people work, the losses of the others come first, so nobody takes the new jobs for the start of a crisis.
  const more = await from({ of: 'people', id: 'office' }, cause('jobs', 10, 'jobsCreated'));
  expect(more.begins).toEqual(['lost', 'created']);
  expect(more.about).toEqual({ created: 'office' });
});
