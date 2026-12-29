import { expect, test, vi } from 'vitest';
import { emptyScenario } from '../contract';
import type { DifferenceRanges, Simulator } from '../contract';
import { differenceFor } from './useAnswers';

const without = emptyScenario('DEU', 2027, 2045);
const hired = { ...without, policy: 'publicJobs' as const };

test('list, table and saved picture share one calculation of a range; one that was overtaken is asked for again', async () => {
  const answers = [undefined, {} as DifferenceRanges];
  const rangeOfDifference = vi.fn(() => Promise.resolve(answers.shift()));
  const simulator = { rangeOfDifference } as unknown as Simulator;
  const [one, two] = [
    differenceFor(simulator, hired, without),
    differenceFor(simulator, { ...hired }, { ...without }),
  ];
  expect(await one).toBeUndefined();
  expect(await two).toBeUndefined();
  expect(rangeOfDifference).toHaveBeenCalledTimes(1);
  expect(await differenceFor(simulator, hired, without)).toBeDefined();
  await differenceFor(simulator, hired, without);
  expect(rangeOfDifference).toHaveBeenCalledTimes(2);
});
