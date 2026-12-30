/** What a run comes to: the last word under the date, and the first line of a saved picture. */
import { formatPeople } from '../app/format';
import type { Run } from '../contract';
import { informalPart, jobsOf } from '../world/jobsGone';
import type { Moment } from './captions';
import type { OtherFuture } from './other';

/** Of those left without a job once the new ones are filled. From this part on, "1% fewer people have work" alone would look like a mistake. */
const MOSTLY_INFORMAL = 0.5;
/** A smaller part of the workforce than this is "about as many". */
const HARDLY = 0.0005;

/** "14.4 million jobs lost, 7.11 million new ones", over the whole run. `when` says in which years they were lost. */
export function jobsInSum({ metrics, months }: Run, when = ''): string {
  const count = formatPeople(metrics.jobsLostShock.values[months] ?? 0);
  const lost = `${count} ${count === '1' ? 'job' : 'jobs'} lost${when}`;
  const created = metrics.jobsCreated.values[months] ?? 0;
  return created >= 1 ? `${lost}, ${formatPeople(created)} new ones` : lost;
}

/** "16% fewer people have work than in 2027.", so that it adds up to 100% with the share of working people beside it. */
function whatIsLeft(run: Run): string {
  const jobs = jobsOf(run, run.months);
  if ((informalPart(jobs) ?? 0) >= MOSTLY_INFORMAL) {
    return 'Most of the rest now do informal work.';
  }
  const percent = 100 - Math.round((jobs.working / jobs.start) * 100);
  if (percent === 0) {
    return `About as many people have work as in ${run.scenario.from}.`;
  }
  return `${Math.abs(percent)}% ${percent > 0 ? 'fewer' : 'more'} people have work than in ${run.scenario.from}.`;
}

/** The run beside this one, if it is the same in everything but the answer. Another country or another future says nothing about the answer. */
export function withoutTheAnswer(run: Run, other: OtherFuture | null): Run | null {
  if (!run.scenario.policy || !other || other.iso3 !== undefined || other.run.scenario.policy) {
    return null;
  }
  const inWords = (scenario: Run['scenario']) => JSON.stringify({ ...scenario, policy: undefined });
  return inWords(run.scenario) === inWords(other.run.scenario) ? other.run : null;
}

/** Two digits are enough beside another number, and there is one line for both. */
const few = (people: number) => formatPeople(Number(Math.abs(people).toPrecision(2)), 'short');

/**
 * "With the answer, 661,000 more have work." Who no longer has to take informal work has lost no job, so where that changes, jobs and
 * informal work stand apart: "The answer: 4m more jobs, 10m fewer informal."
 */
function whatTheAnswerDid(run: Run, without: Run): string {
  const [now, then] = [run, without].map(({ metrics }) => metrics.employed.values[run.months] ?? 0);
  const more = now! - then!;
  const hardly = run.metrics.employed.baseline * HARDLY;
  const informal = run.informal[run.months]! - without.informal[run.months]!;
  if (Math.abs(informal) >= hardly) {
    const jobs = more - informal;
    const first =
      Math.abs(jobs) < hardly ? 'as many jobs' : `${few(jobs)} ${jobs > 0 ? 'more' : 'fewer'} jobs`;
    return `The answer: ${first}, ${few(informal)} ${informal > 0 ? 'more' : 'fewer'} informal.`;
  }
  return Math.abs(more) < hardly
    ? 'With the answer, about as many have work.'
    : `With the answer, ${formatPeople(Math.abs(more))} ${more > 0 ? 'more' : 'fewer'} have work.`;
}

/**
 * Two short sentences for the last month, one on each line. Null where no job is lost.
 * `without` is the same run without the answer that was chosen.
 */
export function endingOf(run: Run, without: Run | null = null): Moment | null {
  if ((run.metrics.jobsLostShock.values[run.months] ?? 0) < 1) {
    return null;
  }
  const working = { of: 'metric', id: 'employed' } as const;
  return {
    entry: run.months,
    until: Infinity,
    text: `${jobsInSum(run)}.\n${without ? whatTheAnswerDid(run, without) : whatIsLeft(run)}`,
    figure: working,
    name: 'Working people',
    mark: working,
    weight: Infinity,
  };
}
