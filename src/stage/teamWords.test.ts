import { beforeAll, expect, test } from 'vitest';
import type { Run } from '../contract';
import { FIRST_STORY } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { exampleHost } from '../engine/example';
import { changeInPay, restaurantWords } from './teamWords';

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

test('cheap and expensive restaurants stand with the people who work there, and nowhere else', () => {
  const last = run.months;
  const { basic, higher } = run.sectors.find(({ id }) => id === 'food_service')!.tiers!;
  // Buyers move to the cheap places, so the expensive ones lose more.
  expect(higher.values[last]!).toBeLessThan(basic.values[last]!);
  expect(restaurantWords(run, 'services', last)).toMatch(
    /^Cheap restaurants sell (\d+% (less|more)|as much as before), expensive ones \d+% less$/,
  );
  expect(restaurantWords(run, 'services', 0)).toBe(
    'Cheap restaurants sell as much as before, expensive ones as much as before',
  );
  expect(restaurantWords(run, 'office', last)).toBeUndefined();
});
