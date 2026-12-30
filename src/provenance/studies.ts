/** Where a run takes an effect further than the study behind it looked, for the effect in the (i). */
import { useMemo } from 'react';
import { formatMoney, formatPeople, formatPercent } from '../app/format';
import { useCountry, useLoaded, useSimulator } from '../app/simulator';
import { NODE_IDS, WORLD, type BeyondStudy, type Question, type Run } from '../contract';
import { jobsOf, shareGone } from '../world/jobsGone';
import { informalPayAt, isManyInformal } from '../stage/informalWords';
import { runFor, runInWorldFor, worldFor } from '../stage/runs';
import { roughFrom } from '../stage/rough';
import { dateWords } from '../stage/words';

const NONE = Promise.resolve(undefined);

/** With its decimal: 10.8 said as 11 would be wrong for a run at 10.9. */
const amount = (share: number) => Math.round(Math.abs(share) * 1000) / 10;
const sayLimit = (share: number) => `${amount(share)}%`;
const sayPoints = (share: number) => `${amount(share)} percentage points`;

/** What went further, by the input that the study saw. */
const WORDS: Readonly<Record<string, (study: BeyondStudy) => string>> = {
  unemployment_rate: ({ value, limit }) =>
    `unemployment is ${value > limit ? 'above' : 'below'} ${sayLimit(limit)}`,
  unemployment_change_12m: ({ value, limit }) =>
    `unemployment ${value > limit ? 'rises' : 'falls'} by more than ${sayPoints(limit)} in a year`,
  unemployment_rise: ({ limit }) => `unemployment has risen by more than ${sayPoints(limit)}`,
  unemployment_worry: ({ value, limit }) =>
    `worry about jobs is ${value > limit ? 'above' : 'below'} ${sayLimit(limit)}`,
  gdp_change: ({ value, limit }) =>
    `GDP ${value > limit ? 'grows' : 'falls'} by more than ${sayLimit(limit)} in a year`,
  profit_change: ({ value, limit }) =>
    `profits ${value > limit ? 'grow' : 'fall'} by more than ${sayLimit(limit)} in a year`,
};

/** One sentence for each effect that is outside in this month. */
export function studyWords(run: Run, month: number): ReadonlyMap<string, string> {
  const said = new Map<string, string>();
  for (const study of run.beyondStudies ?? []) {
    if (study.from <= month && !said.has(study.effect)) {
      const { month: name, year } = dateWords(run, study.from);
      const what = WORDS[study.input]?.(study);
      said.set(
        study.effect,
        `Since ${name} ${year} this run goes further than the study looked${what ? `: ${what}` : ''}. So here the effect is less sure.`,
      );
    }
  }
  return said;
}

const NOTHING: ReadonlyMap<string, string> = new Map();

/** The run that a number comes from. The screen has worked it out already, so this asks for nothing new. */
function useRunOf(question: Question): Run | undefined {
  const simulator = useSimulator();
  const promise = useMemo(() => {
    if (question.kind !== 'simulated') {
      return NONE;
    }
    const { scenario, inWorld } = question;
    if ((inWorld ?? scenario.where) === WORLD) {
      return worldFor(simulator, scenario).total;
    }
    return inWorld === undefined
      ? runFor(simulator, scenario)
      : runInWorldFor(simulator, scenario, inWorld);
  }, [simulator, question]);
  return useLoaded(promise).value;
}

/** The sentences for the run that a number comes from. */
export function useStudies(question: Question): ReadonlyMap<string, string> {
  const run = useRunOf(question);
  return useMemo(
    () => (run && question.kind === 'simulated' ? studyWords(run, question.month) : NOTHING),
    [run, question],
  );
}

/** Why a number is only a rough one, or undefined while it isn't. */
export function roughWords(run: Run, question: Question): string | undefined {
  if (question.kind !== 'simulated' || question.figure.of !== 'metric') {
    return undefined;
  }
  const from = roughFrom(run, question.figure.id, question.month);
  if (from === undefined) {
    return undefined;
  }
  const { month, year } = dateWords(run, from);
  return `Only roughly: since ${month} ${year} more jobs are missing than in any real crisis that we compared the model with. Benefits end after a while, and nobody has measured what a state pays when so many are without work for so long.`;
}

/** " So each of them earns 11% less than before." Nothing where that hardly shows, and for the world, which has no such number. */
function paidLess({ informalPay }: Run, month: number): string {
  const less = 1 - (informalPay?.[month] ?? 1);
  return less < 0.005
    ? ''
    : ` With more people sharing the same customers, informal work outside farming pays ${formatPercent(less, 0)} less than it would without them.`;
}

/** Such work comes up no faster than people find any work, so many wait for it. Nothing where they are too few to show. */
function noneFound({ people, metrics }: Run, month: number): string {
  const without = people[NODE_IDS.indexOf('noIncome')]!;
  const more = without[month]! - without[0]!;
  return more < metrics.employed.values[0]! * 0.005
    ? ''
    : ` Not everyone who needs such work finds it: ${formatPeople(more)} more people than at the start are out of work and have no income.`;
}

/** Beside what one person needs, by the line of the World Bank. Not for the world, whose countries have lines of their own. */
const besideNeed = (line: number | undefined): string =>
  line === undefined
    ? ''
    : ` The poverty line there is about ${formatMoney(Number((line / 12).toPrecision(2)))} a month for one person, so a family needs more.`;

/**
 * Informal work is work, so more people work than jobs are left. Said wherever it makes a difference that shows. `line`: the poverty
 * line for one person, dollars a year.
 */
export function informalSentence(run: Run, question: Question, line?: number): string | undefined {
  if (question.kind !== 'simulated' || question.figure.of !== 'metric') {
    return undefined;
  }
  const { id } = question.figure;
  const isEarned = id === 'informalIncome';
  if ((id !== 'employed' && !isEarned) || !isManyInformal(run, question.month)) {
    return undefined;
  }
  const jobs = jobsOf(run, question.month);
  const pay = informalPayAt(run, question.month);
  if (isEarned) {
    return `${formatPeople(jobs.informal)} people who lost their job earn this together, about ${pay} a month each. They pay no tax on it, so it is what they have in the hand.${besideNeed(line)} It is no new money: customers spend it with them instead of at companies or with those who did informal work before.${paidLess(run, question.month)}${noneFound(run, question.month)}`;
  }
  const alone =
    run.scenario.where === WORLD || question.inWorld !== undefined
      ? ''
      : ' The world map counts the same way, but there other countries lose jobs too and buy less from this one.';
  return `Informal work counts as work here: ${formatPeople(jobs.informal)} of these people lost their job and now live from informal work, which pays less, about ${pay} a month. Their jobs are gone all the same, so ${formatPercent(shareGone(jobs), 1)} of jobs are gone.${alone}`;
}

export function useInformal(question: Question): string | undefined {
  const run = useRunOf(question);
  const place =
    question.kind === 'simulated' ? (question.inWorld ?? question.scenario.where) : WORLD;
  const { value: country } = useCountry(place);
  const line = place === WORLD ? undefined : country?.facts.poverty_line?.value;
  return run && informalSentence(run, question, line);
}

export function useRough(question: Question): string | undefined {
  const run = useRunOf(question);
  return run && roughWords(run, question);
}
