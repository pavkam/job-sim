/** What can be turned in each step, with the words beside it. */
import { sayWhole } from '../design/values';
import { SPAN, yearsFrom, type Answers } from './draw';
import { MEASURED_GROWTH, MEASURED_NEW_WORK } from './judgements';

export type StepId = 'ability' | 'use' | 'robots' | 'people' | 'newWork';

export interface DialOf {
  readonly id: string;
  readonly step: StepId;
  readonly label: string;
  readonly min: number;
  readonly max: number;
  readonly by: number;
  /** A value to find again: what was measured. It has a mark on the track. */
  readonly tick?: number;
  /** Undefined while there is nothing to turn, such as the size of a leap that doesn't come. */
  readonly read: (answers: Answers) => number | undefined;
  readonly write: (answers: Answers, value: number) => Answers;
  /** `from` is the share of work in firms with AI today: a country further back needs longer for the same way. */
  readonly words: (value: number, from: number) => string;
  readonly meaning: (value: number, from: number) => string;
}

/** One place past the last year of the slider stands for "never". */
const NEVER = SPAN.to + 1;
const years = (value: number) => (value === 1 ? '1 year' : `${value} years`);
/** How long it takes until AI is twice as good. In months where years would be too coarse. */
function doubling(growth: number): string {
  const months = Math.round((12 * Math.log(2)) / Math.log(1 + growth));
  return months < 24 && months !== 12 ? `${months} months` : years(Math.round(months / 12));
}
/** Sliders count in floating point. */
const round = (value: number) => Math.round(value * 1000) / 1000;

export const FIRST_LEAP = { year: 2030, times: 3 };
export const FIRST_ROBOTS = { year: 2029, useYears: 17 };

export const DIALS: readonly DialOf[] = [
  {
    id: 'growth',
    step: 'ability',
    label: 'AI gets better by',
    min: 0,
    max: 2,
    by: 0.05,
    tick: MEASURED_GROWTH,
    read: ({ growth }) => growth,
    write: (answers, value) => ({ ...answers, growth: round(value) }),
    words: value => `${sayWhole(value)} a year`,
    meaning: value =>
      value === 0
        ? 'It stays as good as today'
        : value === MEASURED_GROWTH
          ? `As measured since 2025: double in ${doubling(value)}`
          : `Twice as good after ${doubling(value)}`,
  },
  {
    id: 'stops',
    step: 'ability',
    label: 'It stops improving',
    min: SPAN.from,
    max: NEVER,
    by: 1,
    read: ({ stops }) => stops ?? NEVER,
    write: (answers, value) => ({ ...answers, stops: value >= NEVER ? null : value }),
    words: value => (value >= NEVER ? 'never' : `after ${value}`),
    meaning: value =>
      value >= NEVER ? 'It gets better every year' : 'Companies still catch up after that',
  },
  {
    id: 'leapYear',
    step: 'ability',
    label: 'A sudden leap',
    min: SPAN.from,
    max: NEVER,
    by: 1,
    read: ({ leap }) => leap?.year ?? NEVER,
    write: (answers, year) => ({
      ...answers,
      leap: year >= NEVER ? null : { times: answers.leap?.times ?? FIRST_LEAP.times, year },
    }),
    words: value => (value >= NEVER ? 'none' : `in ${value}`),
    meaning: value => (value >= NEVER ? 'No big breakthrough' : 'One big breakthrough'),
  },
  {
    id: 'leapTimes',
    step: 'ability',
    label: 'The leap makes it',
    min: 1.5,
    max: 5,
    by: 0.5,
    read: ({ leap }) => leap?.times,
    write: (answers, times) => ({
      ...answers,
      leap: { year: answers.leap?.year ?? FIRST_LEAP.year, times: round(times) },
    }),
    words: value => `${value} times as good`,
    meaning: () => 'Within that one year',
  },
  {
    id: 'useYears',
    step: 'use',
    label: 'Half of it is in use after',
    min: 1,
    max: 20,
    by: 1,
    read: ({ useYears }) => useYears,
    write: (answers, useYears) => ({ ...answers, useYears }),
    words: (value, from) => years(Math.round(yearsFrom(from, value))),
    // From use_half_years: phones 7.1 years from 10% to 50%, the internet 8.3, home computers 14.8. From today's 32% that is 5, 5 and 10.
    meaning: (value, from) =>
      `${
        value < 3
          ? 'Faster than phones or the internet'
          : value < 8
            ? 'As fast as phones and the internet'
            : value < 12
              ? 'As slow as home computers'
              : 'Slower than home computers'
      }${yearsFrom(from, 1) > 1.1 ? ', but begun later' : ''}`,
  },
  {
    id: 'robotsYear',
    step: 'robots',
    label: 'Robots come',
    min: SPAN.from,
    max: NEVER,
    by: 1,
    read: ({ robots }) => robots?.year ?? NEVER,
    write: (answers, year) => ({
      ...answers,
      robots:
        year >= NEVER
          ? null
          : { useYears: answers.robots?.useYears ?? FIRST_ROBOTS.useYears, year },
    }),
    words: value => (value >= NEVER ? 'never' : `from ${value}`),
    meaning: value =>
      value >= NEVER
        ? 'Work with hands stays with people'
        : 'From then on they get better as AI does',
  },
  {
    id: 'robotsUse',
    step: 'robots',
    label: 'Half of them are at work after',
    min: 1,
    max: 40,
    by: 1,
    read: ({ robots }) => robots?.useYears,
    write: (answers, useYears) => ({
      ...answers,
      robots: { year: answers.robots?.year ?? FIRST_ROBOTS.year, useYears },
    }),
    words: years,
    // From robots_half_years: 25.6 years from 10% to 50%, 14.8 at the fastest.
    meaning: value =>
      value < 14
        ? 'Faster than home computers were'
        : value < 21
          ? 'About as fast as home computers'
          : 'As slow as many machines before them',
  },
  {
    id: 'costsJobs',
    step: 'people',
    label: 'Time saved that costs jobs at first',
    min: 0,
    max: 1,
    by: 0.05,
    read: ({ costsJobs }) => costsJobs,
    write: (answers, value) => ({ ...answers, costsJobs: round(value) }),
    words: sayWhole,
    meaning: value =>
      value === 0
        ? 'Nobody goes until AI does much of a job'
        : value === 1
          ? 'Every hour saved is an hour less paid'
          : 'More of it, the more AI does of a job',
  },
  {
    id: 'share',
    step: 'newWork',
    label: 'New jobs for the lost ones',
    min: 0,
    max: 1,
    by: 0.05,
    tick: MEASURED_NEW_WORK.share,
    read: ({ newWork }) => newWork.share,
    write: (answers, value) => ({
      ...answers,
      newWork: { ...answers.newWork, share: round(value) },
    }),
    words: sayWhole,
    meaning: value =>
      value === MEASURED_NEW_WORK.share
        ? 'As in the US from 1987 to 2017'
        : value === 0
          ? 'None come'
          : value === 1
            ? 'As many as were lost'
            : 'The rest never come back',
  },
  {
    id: 'later',
    step: 'newWork',
    label: 'They come',
    min: 0,
    max: 10,
    by: 1,
    tick: MEASURED_NEW_WORK.later,
    read: ({ newWork }) => newWork.later,
    write: (answers, later) => ({ ...answers, newWork: { ...answers.newWork, later } }),
    words: value => (value === 0 ? 'in the same year' : `${years(value)} later`),
    meaning: value =>
      value === MEASURED_NEW_WORK.later ? 'As after past layoffs' : 'After the old job is gone',
  },
  {
    id: 'pay',
    step: 'newWork',
    label: 'They pay',
    min: 0.3,
    max: 1.5,
    by: 0.05,
    tick: MEASURED_NEW_WORK.pay,
    read: ({ newWork }) => newWork.pay,
    write: (answers, value) => ({ ...answers, newWork: { ...answers.newWork, pay: round(value) } }),
    words: value => `${sayWhole(value)} of the old pay`,
    meaning: value =>
      value === MEASURED_NEW_WORK.pay
        ? 'As after past layoffs'
        : value < 1
          ? 'Less than before'
          : value > 1
            ? 'More than before'
            : 'The same as before',
  },
];
