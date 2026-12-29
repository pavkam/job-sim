import { expect, test } from 'vitest';
import { emptyScenario, POLICIES } from '../contract';
import { toShocks } from '../curves/shape';
import { FIRST_STORY } from '../curves/stories';
import { exampleCountry, exampleRun } from '../engine/example';
import { answerOf, doesNothing, firstLoss, OFFERED } from './answers';

const draft = FIRST_STORY.draft;
const shocked = exampleRun(exampleCountry('USA'), {
  ...emptyScenario('USA', draft.from, draft.to),
  groups: toShocks(draft),
});
const quiet = exampleRun(exampleCountry('USA'), emptyScenario('USA', draft.from, draft.to));

test('the way in is there from the first month of job losses, never for a run without them', () => {
  const first = firstLoss(shocked)!;
  expect(first).toBeGreaterThan(0);
  expect(shocked.metrics.jobsLostShock.values[first - 1]).toBe(0);
  expect(firstLoss(quiet)).toBeUndefined();
});

test('an answer that pays nothing in this run does nothing here', () => {
  expect(doesNothing(shocked)).toBe(true);
  const paid = {
    ...shocked,
    metrics: {
      ...shocked.metrics,
      policyCost: {
        ...shocked.metrics.policyCost,
        values: new Float64Array(shocked.months + 1).fill(3.1e10),
      },
    },
  };
  expect(doesNothing(paid)).toBe(false);
});

test('an answer without a rule in the engine is not offered, every other one is', () => {
  for (const answer of POLICIES) {
    expect(answerOf(answer.id)).toBe(answer.effects.length > 0 ? answer : undefined);
  }
  expect(OFFERED.every(answer => answer.effects.length > 0)).toBe(true);
  expect(answerOf(null)).toBeUndefined();
});
