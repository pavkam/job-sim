/** The questions of the builder, one a step, each with quick answers. */
import type { StepId } from './dials';
import { FIRST_ROBOTS } from './dials';
import { MEASURED_NEW_WORK, NEW_WORK_BESIDE_ROBOTS } from './judgements';
import { sameAnswers, READY } from './ready';
import type { Answers } from './draw';

export interface Choice {
  readonly name: string;
  readonly text: string;
  readonly give: (answers: Answers) => Answers;
}

export interface Step {
  readonly id: StepId;
  /** For the row of steps. */
  readonly name: string;
  readonly question: string;
  readonly text: string;
  readonly choices: readonly Choice[];
}

const withNewWork = (newWork: Answers['newWork']) => (answers: Answers) => ({
  ...answers,
  newWork,
});

export const STEPS: readonly Step[] = [
  {
    id: 'ability',
    name: 'AI',
    question: 'How good does AI get?',
    text: 'Choose a story, then change it as you like. We made them up. None is a forecast.',
    choices: READY.map(({ name, text, answers }) => ({ name, text, give: () => answers })),
  },
  {
    id: 'use',
    name: 'Companies',
    question: 'How fast do companies use it?',
    text: 'Something can be possible for years before anyone does it that way.',
    choices: [
      {
        name: 'Slowly',
        text: 'As with most big inventions: work has to be organised anew first.',
        give: answers => ({ ...answers, useYears: 10 }),
      },
      {
        name: 'Steadily',
        text: 'The first ones start at once, the last ones much later.',
        give: answers => ({ ...answers, useYears: 5 }),
      },
      {
        name: 'In a rush',
        text: 'Whoever waits loses customers, so nobody waits.',
        give: answers => ({ ...answers, useYears: 2 }),
      },
    ],
  },
  {
    id: 'robots',
    name: 'Robots',
    question: 'Do robots join in?',
    text: 'Software can write and calculate. For lifting, driving and cooking it needs a machine.',
    choices: [
      {
        name: 'No robots',
        text: 'Work with hands stays with people.',
        give: answers => ({ ...answers, robots: null }),
      },
      {
        name: 'They come slowly',
        text: 'From 2032, first in factories and warehouses.',
        give: answers => ({ ...answers, robots: { year: 2032, useYears: 28 } }),
      },
      {
        name: 'They come soon',
        text: `From ${FIRST_ROBOTS.year}, also on the road and in the kitchen.`,
        give: answers => ({ ...answers, robots: FIRST_ROBOTS }),
      },
    ],
  },
  {
    id: 'people',
    name: 'Jobs',
    question: 'What do companies do with the time saved?',
    text: 'If a task takes half the time, a company can make more, or let people go. Where nothing is left to do, the job goes.',
    choices: [
      {
        name: 'Mostly make more',
        text: 'At first only a quarter of the time saved costs jobs.',
        give: answers => ({ ...answers, costsJobs: 0.25 }),
      },
      {
        name: 'Half and half',
        text: 'At first half of the time saved costs jobs.',
        give: answers => ({ ...answers, costsJobs: 0.5 }),
      },
      {
        name: 'Mostly let people go',
        text: 'Most of the time saved costs jobs from the start.',
        give: answers => ({ ...answers, costsJobs: 0.8 }),
      },
    ],
  },
  {
    id: 'newWork',
    name: 'New work',
    question: 'What new work comes?',
    text: 'New inventions also made new jobs, but later, and not always as well paid.',
    choices: [
      {
        name: 'Hardly any',
        text: 'One new job for ten lost, three years later, at lower pay.',
        give: withNewWork({ share: 0.1, later: 3, pay: 0.6 }),
      },
      {
        name: 'Less than half',
        text: 'Four for ten lost, three years later, at 70% of the pay.',
        give: withNewWork(NEW_WORK_BESIDE_ROBOTS),
      },
      {
        name: 'Half',
        text: 'Five for ten lost, two years later, at 80% of the pay.',
        give: withNewWork(MEASURED_NEW_WORK),
      },
      {
        name: 'As much as is lost',
        text: 'Every lost job comes back a year later, at the same pay.',
        give: withNewWork({ share: 1, later: 1, pay: 1 }),
      },
    ],
  },
];

/** The quick answer that stands at the moment, if nobody has turned a dial since. */
export const chosenIn = ({ choices }: Step, answers: Answers): Choice | undefined =>
  choices.find(({ give }) => sameAnswers(give(answers), answers));
