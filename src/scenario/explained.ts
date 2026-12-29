import {
  factKey,
  type EffectRecord,
  type Explanation,
  type FactKey,
  type Taxonomy,
} from '../contract';
import { sayWhole } from '../design/values';
import { SPAN, type Answers, type Drawn } from './draw';
import { JUDGED, SPREAD } from './judgements';

/** Records behind the picture: how many people work in each occupation, and what today's AI and robots can do of it. */
export const keysOf = ({ occupations }: Taxonomy): FactKey[] =>
  occupations
    .filter(({ parent }) => parent === undefined)
    .flatMap(({ id }) => [
      factKey('automation_exposure', id),
      factKey('robot_exposure', id),
      factKey('employment_by_occupation', id),
    ]);

/** What the (i) of the builder says besides the records: how the answers become curves, and which numbers are only ours. */
export function explained(
  found: Explanation,
  answers: Answers,
  { country }: Drawn,
  effects: readonly EffectRecord[],
): Explanation {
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
      {
        text: "For robots there is a published share too: how much of the working time goes to tasks that robots shown today can do, at least in a place built for them. Nobody published which tasks both AI and robots can do. So robots get their share only of the work that today's AI can't do, and nothing counts twice. Work that a robot could do needs hands, so software never gets it, also when no robots come.",
        formula: 'robots = (1 - score) x published share',
      },
      step(
        `What AI and robots could do in ${SPAN.to}. Each time AI gets twice as good, it takes the same part of what is left. Work with hands is only for robots.`,
        last(country.reach),
        'reach = (1 - hands) x (1 - (1 - score / (1 - hands)) ^ ability) + robots',
      ),
      step(
        'What companies really use by then. New technology spreads slowly at first, then fast, then slowly again. For AI we go on from the share of work that is in US firms with AI today, 32%. For robots we begin with 10% in the year they come, which is our choice. The years until half is in use are your answer. The records of past technologies count from 10% of users to 50%. AI is past 10% already, so the same speed takes fewer years from today: 7 years there are about 5 here. We use the start and the speeds of the United States for every country. That is our judgement too, and poorer countries have often been later.',
        last(country.use),
        'use = use before + part x (reach - use before); part = 1 - (1 - spread) / (1 - spread a year before); spread = 1 / (1 + (1 - start) / start x e ^ (-rate x years)); rate = ln((1 + start) / start) / years until half',
      ),
      step(
        `Jobs lost by then: ${sayWhole(answers.costsJobs)} of the time saved, as you chose.`,
        last(country.lost),
        'jobs lost = use x part of the time saved that costs jobs',
      ),
    ],
    effects: [...found.effects, ...effects.filter(({ id }) => SPREAD.includes(id)), ...JUDGED],
    limits:
      'This is a picture of your answers, not a forecast. The scores for AI are published, but they say how well a task suits AI, not that AI does it. Reading them as a share of the work is our own judgement. So is how much of a job needs hands. The shares for robots are published too, from the tasks of jobs in the United States: they say what a robot can do, not that it pays to buy one. How fast things spread is known mostly from households in the United States, and for robots only as a guess. Nobody knows how fast AI will get better or how fast companies will use it.',
  };
}
