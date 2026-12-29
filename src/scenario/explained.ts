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
  { country, ceiling }: Drawn,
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
        text: "For robots there is a published share too: how much of the working time goes to tasks that robots shown today can do, at least in a place built for them. Nobody published which tasks both AI and robots can do. So robots start with their share of the work that today's AI can't do, and nothing counts twice. Work that a robot could do needs hands, so software never gets it, also when no robots come.",
        formula: 'robots when they come = (1 - score) x published share',
      },
      step(
        `What AI and robots could do in ${SPAN.to}. Each time AI gets twice as good, it takes the same part of what is left. Work with hands is only for robots. They get better in step with AI from the year they come, because AI steers them. That is our own judgement. ${answers.robots ? 'If both got better for ever, they could do everything in the end.' : `Without robots, software can't get past ${sayWhole(ceiling)} of all work here, however good it gets.`}`,
        last(country.reach),
        'reach = (1 - hands) x (1 - (1 - score / (1 - hands)) ^ ability) + hands x (1 - (1 - robots when they come / hands) ^ ability since then)',
      ),
      step(
        'What companies really use by then. New technology spreads slowly at first, then fast, then slowly again. For AI we go on from the share of work that is in US firms with AI today, 32%. For robots we begin with 10% in the year they come, which is our choice. The years until half is in use are your answer. The records of past technologies count from 10% of users to 50%. AI is past 10% already, so the same speed takes fewer years from today: 7 years in the records are about 5 in our curve. We use the start and the speeds of the United States for every country. That is our judgement too, and poorer countries have often been later.',
        last(country.use),
        'use = use before + part x (reach - use before); part = 1 - (1 - spread) / (1 - spread a year before); spread = 1 / (1 + (1 - start) / start x e ^ (-rate x years)); rate = ln((1 + start) / start) / years until half',
      ),
      step(
        `Jobs lost by then. While AI does little of a job, ${sayWhole(answers.costsJobs)} of the time saved costs jobs, as you chose. The more it does, the more of the time saved costs jobs. Where nothing is left to do, every job goes. That is our own judgement, no study has measured it. We work this out for each occupation and then add up.`,
        last(country.lost),
        'jobs lost = use x (part + (1 - part) x use), for each occupation; part = your answer',
      ),
    ],
    effects: [...found.effects, ...effects.filter(({ id }) => SPREAD.includes(id)), ...JUDGED],
    limits:
      'This is a picture of your answers, not a forecast. The scores for AI are published, but they say how well a task suits AI, not that AI does it. Reading them as a share of the work is our own judgement. So is how much of a job needs hands. The shares for robots are published too, from the tasks of jobs in the United States: they say what a robot can do, not that it pays to buy one. That robots get better in step with AI, and that jobs go faster the less is left to do, is our own judgement. How fast things spread is known mostly from households in the United States, and for robots only as a guess. Nobody knows how fast AI will get better or how fast companies will use it.',
  };
}
