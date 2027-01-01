/** What the short story shows: a country, and how its jobs go. The first ready-made answers, as the questions about AI draw them there. */
import { countryOf, taxonomyOf } from '../app/simulator';
import type { Run, Simulator } from '../contract';
import { scenarioFor } from '../curves/useScenario';
import { FIRST_READY } from '../scenario/ready';
import { drawnFor } from '../scenario/useBuilder';
import { runFor, storyIn } from './runs';

export const STORY_WHERE = 'USA';
export const STORY_ANSWERS = FIRST_READY.answers;
/** What the story takes for granted, in words. A test holds it against the answers. */
export const STORY_PREMISE = 'It stopped improving in 2027. Companies are still catching up.';

export async function storyRun(simulator: Simulator): Promise<Run | undefined> {
  const [country, taxonomy] = await Promise.all([
    countryOf(simulator, STORY_WHERE),
    taxonomyOf(simulator),
  ]);
  const { draft } = drawnFor(STORY_ANSWERS, country, taxonomy);
  return runFor(
    simulator,
    storyIn(scenarioFor(STORY_WHERE, { draft, outputKept: 1, benefits: 1 })),
  );
}
