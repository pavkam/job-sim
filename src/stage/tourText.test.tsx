import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeAll, expect, test } from 'vitest';
import type { Run } from '../contract';
import { exampleHost } from '../engine/example';
import { FIRST_STORY } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { StageClock } from './clock';
import { castFor } from './scene';
import { planTour } from './tour';
import { TourText } from './TourText';

let run: Run;
beforeAll(async () => {
  run = await exampleHost().run(
    scenarioFor('USA', { draft: FIRST_STORY.draft, outputKept: 0.8, benefits: 1 }),
  );
});
afterEach(cleanup);

const show = (step: number, calm: boolean) => {
  const clock = new StageClock(run.months, { calm });
  const nothing = () => undefined;
  render(
    <TourText
      tour={{
        step,
        place: 'United States',
        plan: planTour(run),
        run,
        clock,
        onGuess: nothing,
        onChoose: nothing,
        onChange: nothing,
      }}
      cast={castFor(run, 1280, 560, { calm, story: true })}
    />,
  );
  return document.body.textContent;
};

test('while figures cross the map, the story says that they are not moving there', () => {
  const says = 'A figure that walks changes its work, not its home.';
  expect(show(1, false)).toContain(says);
  cleanup();
  // Nobody has set off yet, and without movement nobody walks at all.
  expect(show(0, false)).not.toContain(says);
  cleanup();
  expect(show(1, true)).not.toContain(says);
});
