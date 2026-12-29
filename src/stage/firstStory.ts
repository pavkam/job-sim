/** What the short story shows: a country, and how its jobs go. */
import type { Run, Simulator } from '../contract';
import { FIRST_STORY } from '../curves/stories';
import { scenarioFor } from '../curves/useScenario';
import { runFor } from './runs';

export const STORY_WHERE = 'USA';
export const STORY = { draft: FIRST_STORY.draft, outputKept: 0.8, benefits: 1 };

export const storyRun = (simulator: Simulator): Promise<Run | undefined> =>
  runFor(simulator, scenarioFor(STORY_WHERE, STORY));
