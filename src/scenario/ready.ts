/** Ready-made answers. We made them up to show different ways it can go. None is a forecast. */
import type { Answers } from './draw';
import {
  MEASURED_GROWTH,
  MEASURED_NEW_WORK,
  NEW_WORK_BESIDE_ROBOTS,
  SLOWEST_GROWTH,
} from './judgements';

export type ReadyId = 'stops' | 'leap' | 'robots';

export interface Ready {
  readonly id: ReadyId;
  readonly name: string;
  readonly text: string;
  /** The same object every time, so that the curves it draws can be recognised. */
  readonly answers: Answers;
}

export const READY: readonly Ready[] = [
  {
    id: 'stops',
    name: 'AI stops improving in 2027',
    text: 'What exists by then is enough to replace many people. Companies need years to use it.',
    answers: {
      growth: MEASURED_GROWTH,
      stops: 2027,
      leap: null,
      useYears: 5,
      robots: null,
      costsJobs: 0.5,
      newWork: MEASURED_NEW_WORK,
    },
  },
  {
    id: 'leap',
    name: 'Slow, then a leap',
    text: 'AI gets a little better every year. In 2030 it suddenly gets three times as good.',
    answers: {
      growth: 0.1,
      stops: null,
      leap: { year: 2030, times: 3 },
      useYears: 5,
      robots: null,
      costsJobs: 0.5,
      newWork: MEASURED_NEW_WORK,
    },
  },
  {
    id: 'robots',
    name: 'Robots join in',
    text: 'From 2029 machines also take work in factories, transport and shops, and get better every year.',
    answers: {
      growth: SLOWEST_GROWTH,
      stops: null,
      leap: null,
      useYears: 5,
      robots: { year: 2029, useYears: 17 },
      costsJobs: 0.5,
      newWork: NEW_WORK_BESIDE_ROBOTS,
    },
  },
];

export const FIRST_READY = READY[0]!;

export const sameAnswers = (a: Answers, b: Answers): boolean =>
  a === b || JSON.stringify(a) === JSON.stringify(b);

export const readyOf = (answers: Answers): Ready | undefined =>
  READY.find(ready => sameAnswers(ready.answers, answers));
