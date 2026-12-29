import { factKey, type Explanation, type FactKey, type Taxonomy } from '../contract';
import { sayWhole } from '../design/values';
import { SPAN, type Answers, type Drawn } from './draw';
import { JUDGED } from './judgements';

/** Records behind the picture: how many people work in each occupation, and what today's AI can do of it. */
export const keysOf = ({ occupations }: Taxonomy): FactKey[] =>
  occupations
    .filter(({ parent }) => parent === undefined)
    .flatMap(({ id }) => [
      factKey('automation_exposure', id),
      factKey('employment_by_occupation', id),
    ]);

/** What the (i) of the builder says besides the records: how the answers become curves, and which numbers are only ours. */
export function explained(found: Explanation, answers: Answers, { country }: Drawn): Explanation {
  const last = (values: readonly number[]) => values.at(-1)!;
  const step = (text: string, value: number, formula?: string) => ({
    text,
    value,
    unit: 'share' as const,
    whole: true as const,
    ...(formula !== undefined && { formula }),
  });
  return {
    ...found,
    title: `Work done by AI until ${SPAN.to}`,
    quality: 'estimated',
    steps: [
      {
        text: 'We begin with a published score for each occupation. It says how well its tasks suit today\'s AI, from 0 to 1. It was not made to say how many of them AI really does. We read a score of 0.4 as "AI could do 40% of the tasks". That step is our own judgement, and it is probably too high for work that needs trust or a person in the room.',
      },
      step(
        `What AI and robots could do in ${SPAN.to}. Each time AI gets twice as good, it takes the same part of what is left. Work with hands is only for robots.`,
        last(country.reach),
        'reach = (1 - hands) x (1 - (1 - score / (1 - hands)) ^ ability) + robots',
      ),
      step(
        'What companies really use by then. Every year they close the same part of the gap to what is possible.',
        last(country.use),
        'use = use before + (1 - 2 ^ (-1 / years until half)) x (reach - use before)',
      ),
      step(
        `Jobs lost by then: ${sayWhole(answers.costsJobs)} of the time saved, as you chose.`,
        last(country.lost),
        'jobs lost = use x part of the time saved that costs jobs',
      ),
    ],
    effects: [...found.effects, ...JUDGED],
    limits:
      'This is a picture of your answers, not a forecast. The scores for AI are published, but they say how well a task suits AI, not that AI does it. Reading them as a share of the work is our own judgement. So is how much of a job needs hands, and what robots could do of it. Nobody knows how fast AI will get better or how fast companies will use it.',
  };
}
