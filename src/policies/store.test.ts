import { expect, test } from 'vitest';
import { FIRST_STORY } from '../curves/stories';
import { scenarioFor, useScenario } from '../curves/useScenario';

const future = { name: 'Before', draft: FIRST_STORY.draft, outputKept: 0.5, benefits: 1 };

test('an answer stands beside the same without it, and taking it back brings the comparison from before', () => {
  const { compareWith, choosePolicy } = useScenario.getState();
  compareWith(future);
  choosePolicy('shortTime');
  expect(useScenario.getState().policy).toBe('shortTime');
  choosePolicy(null);
  expect(useScenario.getState().compared.other).toBe(future);
  choosePolicy('training');
  // Choosing another future to compare with replaces "the same without it".
  compareWith(null);
  expect(useScenario.getState().policy).toBeNull();
});

test('the scenario carries the answer only when there is one', () => {
  const setup = { draft: FIRST_STORY.draft, outputKept: 0.8, benefits: 1 };
  expect(scenarioFor('DEU', setup, setup.draft, 'publicJobs').policy).toBe('publicJobs');
  expect(scenarioFor('DEU', setup)).not.toHaveProperty('policy');
});
