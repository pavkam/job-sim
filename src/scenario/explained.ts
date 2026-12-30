import {
  factKey,
  WORLD,
  type EffectRecord,
  type Explanation,
  type FactKey,
  type Taxonomy,
} from '../contract';
import { sayWhole } from '../design/values';
import { SPAN, yearsFrom, type Answers, type Drawn } from './draw';
import { AI_START, JUDGED, MEASURED } from './judgements';

/** Records behind the picture: how many people work in each occupation, and what today's AI and robots can do of it. */
export const keysOf = ({ occupations }: Taxonomy): FactKey[] => [
  factKey('ai_preparedness'),
  ...occupations
    .filter(({ parent }) => parent === undefined)
    .flatMap(({ id }) => [
      factKey('automation_exposure', id),
      factKey('robot_exposure', id),
      factKey('employment_by_occupation', id),
    ]),
];

/** Where the use of AI begins, and how we know. */
function startWords(from: number, { facts }: Explanation): string {
  const us = 'share of work that is in firms with AI today. In the US it is 32%.';
  const readiness = facts.find(({ key }) => key === factKey('ai_preparedness'));
  if (!readiness) {
    return `For AI we begin with the ${us} We have no number for this place and take that of the US.`;
  }
  return from === AI_START
    ? `For AI we go on from the ${us}`
    : `For AI we go on from the ${us} Elsewhere nobody counted it in the same way. But where a country is more ready for AI, more firms use it. ${readiness.iso3 === WORLD ? 'For the whole world we begin with the average of all countries, by how many people work in each:' : 'By how ready this country is, we begin with'} ${sayWhole(from)}.`;
}

/** What the (i) of the builder says besides the records: how the answers become curves, and which numbers are only ours. */
export function explained(
  found: Explanation,
  answers: Answers,
  { country, ceiling, from }: Drawn,
  effects: readonly EffectRecord[],
): Explanation {
  const last = (values: readonly number[]) => values.at(-1)!;
  const half = Math.round(yearsFrom(from, answers.useYears));
  const { newWork } = answers;
  const wait =
    newWork.later === 0
      ? 'in the same year'
      : `${newWork.later} year${newWork.later === 1 ? '' : 's'} later`;
  const later =
    from < AI_START
      ? ` So a later start makes the whole curve later: what takes ${answers.useYears} years in the US takes about ${half} here.`
      : '';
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
      {
        text: `How much better AI gets is your answer: ${sayWhole(answers.growth)} a year. Since 2025 it got about 77% better a year, by the tasks that people were seen using it for. Other measures say 35% or 226%. All of them count what software does. Nobody has measured how fast robots get better, so our story with robots takes the low end, 35%. This is how fast it went, not how fast it will go.`,
      },
      step(
        `What AI and robots could do in ${SPAN.to}. Each time AI gets twice as good, it takes the same part of what is left. Work with hands is only for robots. They get better in step with AI from the year they come, because AI steers them. That is our own judgement. ${answers.robots ? 'If both got better for ever, they could do everything in the end.' : `Without robots, software can't get past ${sayWhole(ceiling)} of all work here, however good it gets.`}`,
        last(country.reach),
        'reach = (1 - hands) x (1 - (1 - score / (1 - hands)) ^ ability) + hands x (1 - (1 - robots when they come / hands) ^ ability since then)',
      ),
      step(
        `What companies really use by then. New technology spreads slowly at first, then fast, then slowly again. ${startWords(from, found)} For robots we begin with 10% in the year they come, which is our choice, and everywhere the same. How fast it goes is your answer. The records of past technologies count from 10% of users to 50%. In the US AI is past 10% already, so 7 years in the records are about 5 there. We use the speeds of the US for every country. That is our judgement too.${later}`,
        last(country.use),
        'use = use before + part x (reach - use before); part = 1 - (1 - spread) / (1 - spread a year before); spread = 1 / (1 + (1 - start) / start x e ^ (-rate x years)); rate = ln((1 + start in the US) / start in the US) / years until half in the US',
      ),
      step(
        `Jobs lost by then. While AI does little of a job, ${sayWhole(answers.costsJobs)} of the time saved costs jobs, as you chose. The more it does, the more of the time saved costs jobs. Where nothing is left to do, every job goes. History went both ways. Cotton and steel gained jobs while people wanted ever more of them, and lost jobs once people had enough. Firms that use AI have hardly cut jobs so far. Telephone operators vanished when machines did nearly all of their work. So we take 50% to begin with, and anything from 0% to 85% fits what was seen. No study has measured the way in between, that is our own judgement. We work this out for each occupation and then add up.`,
        last(country.lost),
        'jobs lost = use x (part + (1 - part) x use), for each occupation; part = your answer',
      ),
      step(
        `New jobs by then. For the jobs lost, ${sayWhole(newWork.share)} as many new ones come, ${wait}, at ${sayWhole(newWork.pay)} of the old pay. All three are your answers. How many: in the US new kinds of tasks made up for half of the work that machines took from 1987 to 2017, and for nearly all of it in the forty years before. Where robots came, some places lost jobs for good, and elsewhere services hired as many. So anything from 0% to 100% fits what was seen. How soon: after past layoffs most people had work again about two years later. New kinds of jobs came about ten years after the inventions behind them. No study has measured the wait after one wave of automation, so it may be anything from 0 to 10 years. At what pay: in rich countries people who lost their job earned about 20% less for good, so 80% of the old pay, or anything from 65% to 93%. Our story with robots takes less of all three: 40%, 3 years later, at 70%. The past is a poor guide when machines can do part of the new work as well. That is our choice, not a finding.`,
        last(country.created),
        'new jobs = your answer x the jobs lost up to so many years before',
      ),
    ],
    effects: [...found.effects, ...effects.filter(({ id }) => MEASURED.includes(id)), ...JUDGED],
    limits:
      'This is a picture of your answers, not a forecast. The scores for AI are published, but they say how well a task suits AI, not that AI does it. Reading them as a share of the work is our own judgement. So is how much of a job needs hands. The shares for robots are published too, from the tasks of jobs in the United States: they say what a robot can do, not that it pays to buy one. That robots get better in step with AI, and that jobs go faster the less is left to do, is our own judgement. How fast things spread is known mostly from households in the United States, and for robots only as a guess. How much of the work in other countries is in firms with AI follows from an index of how ready they are, which fits rich countries best. Nobody knows how fast AI will get better, how fast companies will use it or how much new work will come.',
  };
}
