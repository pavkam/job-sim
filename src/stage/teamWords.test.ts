import { beforeAll, expect, test } from 'vitest';
import type { Run } from '../contract';
import { FIRST_STORY } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { exampleHost } from '../engine/example';
import { changeInPay } from './teamWords';

let run: Run;
beforeAll(async () => {
  run = await exampleHost().run(
    scenarioFor('USA', { draft: FIRST_STORY.draft, outputKept: 0.8, benefits: 1 }),
  );
});

/** The run with other pay for office work. */
const paying = (...pay: number[]): Run => ({
  ...run,
  groups: { ...run.groups, office: { ...run.groups.office, pay: Float64Array.from(pay) } },
});

test('a fall in pay of less than a percent is said, or it would contradict average pay', () => {
  const words = (now: number) => changeInPay(paying(1000, now), 'office', 1);
  expect(words(994)).toEqual({ isSame: false, isClear: false, isLower: true, percent: '0.6%' });
  expect(words(1000.3).isSame).toBe(true);
  expect(words(884)).toEqual({ isSame: false, isClear: true, isLower: true, percent: '12%' });
});
