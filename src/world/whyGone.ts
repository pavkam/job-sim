/**
 * Why jobs are gone in one country of a world run, and which part comes from abroad. That is no guess: the country runs twice,
 * once inside this world and once alone, where the others buy as much as at the start. What the second run doesn't lose is what
 * the others cost it. Counted as on the map, see jobsGone.ts.
 */
import { useEffect, useMemo, useState } from 'react';
import { formatPeople, formatPercent } from '../app/format';
import { countryOf, useLoaded, useSimulator } from '../app/simulator';
import type {
  Country,
  Explanation,
  ExplanationStep,
  FactKey,
  Iso3,
  Question,
  Run,
  Simulator,
  WorldRun,
} from '../contract';
import type { Form } from './facts';
import { jobsGone, jobsOf } from './jobsGone';

export interface WhyGone {
  /** The country inside this world. */
  readonly run: Run;
  /** The same country while nothing changes elsewhere. */
  readonly alone: Run;
  /** Whether what it sells abroad, or who makes it, is an estimate of ours. */
  readonly estimated: boolean;
}

/** The records that decide how hard a country is hit from abroad. */
const SOLD_ABROAD = ['exports', 'exports_to', 'sector_export_share', 'sector_value_added'];

const soldAbroad = ({ facts }: Pick<Country, 'facts'>): FactKey[] =>
  Object.keys(facts).filter(key => SOLD_ABROAD.includes(key.split(':')[0]!));

/** What one cause has done to the number of people at work by then. */
const byCause = ({ metrics }: Run, id: string, month: number): number =>
  metrics.employed.causes.find(cause => cause.id === id)?.values[month] ?? 0;

/** Jobs lost because other countries buy less. Below zero they buy more. */
export const goneAbroad = ({ run, alone }: WhyGone, month: number): number =>
  byCause(alone, 'knockOn', month) - byCause(run, 'knockOn', month);

const known = new WeakMap<WorldRun, Map<Iso3, Promise<WhyGone | undefined>>>();
/** One country after the other: the simulator answers only the newest of several runs. */
let before: Promise<unknown> = Promise.resolve();

/** Asked for one country at a time, when someone looks at it: for all of them it would nearly double the wait for the map. */
export function whyGoneIn(
  simulator: Simulator,
  world: WorldRun,
  iso3: Iso3,
): Promise<WhyGone | undefined> {
  const answers = known.get(world) ?? new Map<Iso3, Promise<WhyGone | undefined>>();
  known.set(world, answers);
  const { scenario } = world.total;
  const ask = async () => {
    const [run, alone, country] = await Promise.all([
      simulator.runInWorld(scenario, iso3),
      simulator.run({ ...scenario, where: iso3 }),
      countryOf(simulator, iso3),
    ]);
    return (
      run &&
      alone && {
        run,
        alone,
        estimated: soldAbroad(country).some(key => country.facts[key]?.quality === 'estimated'),
      }
    );
  };
  const inLine = () => {
    const next = before.then(ask, ask);
    before = next;
    return next;
  };
  const answer = answers.get(iso3) ?? inLine();
  answers.set(iso3, answer);
  /** One that failed or was overtaken by another country is asked again the next time. */
  const forget = () => {
    if (answers.get(iso3) === answer) {
      answers.delete(iso3);
    }
  };
  answer.then(value => value ?? forget(), forget);
  return answer;
}

const NOTHING = Promise.resolve(undefined);
/** Milliseconds on a country before it is asked for, so that a mouse on its way across the map asks for nothing. */
const REST = 100;

/** Undefined while it isn't there yet, or where nobody asks. */
export function useWhyGone(world: WorldRun, iso3: Iso3 | undefined): WhyGone | undefined {
  const simulator = useSimulator();
  const [rested, setRested] = useState<Iso3>();
  useEffect(() => {
    const timer = setTimeout(() => setRested(iso3), REST);
    return () => clearTimeout(timer);
  }, [iso3]);
  const promise = useMemo(
    () => (iso3 !== undefined && rested === iso3 ? whyGoneIn(simulator, world, iso3) : NOTHING),
    [simulator, world, iso3, rested],
  );
  return useLoaded(promise).value;
}

/** Less than half a percent of the jobs is too little to ask why. */
const LEAST_GONE = 0.005;
/** Below a twentieth of the loss, the others are no reason for it. */
const LEAST_PART = 0.05;

/** "≈ 3 of these 16 because other countries buy less" */
export function abroadWords(why: WhyGone, month: number, form: Form): string | undefined {
  const jobs = jobsOf(why.run, month);
  const gone = jobsGone(jobs);
  const abroad = goneAbroad(why, month);
  if (!(gone >= jobs.start * LEAST_GONE) || abroad < 0) {
    return undefined;
  }
  if (abroad < gone * LEAST_PART) {
    return 'Hardly any of them because other countries buy less';
  }
  const mark = why.estimated || why.run.exportsOversold ? '≈ ' : '';
  // New jobs have made up for more of the losses than are left: "3 of these 2" would be nonsense.
  if (abroad > gone) {
    return `Other countries buy less, which cost ${mark}${form === 'number' ? `${formatPeople(abroad)} jobs` : `${formatPercent(abroad / jobs.start)} of jobs`}. New jobs made up for part of it`;
  }
  if (form === 'number') {
    return `${mark}${formatPeople(abroad)} of them because other countries buy less`;
  }
  const of100 = (people: number) => (100 * people) / jobs.start;
  const decimals = of100(gone) < 9.95 ? 1 : 0;
  const say = (people: number) =>
    of100(people).toLocaleString('en-US', { maximumFractionDigits: decimals });
  return `${mark}${say(abroad)} of these ${say(gone)} because other countries buy less`;
}

/** The sum behind it, from those with work at the start to those whose job is still there. */
export function stepsOf(why: WhyGone, month: number): ExplanationStep[] {
  const jobs = jobsOf(why.run, month);
  const abroad = goneAbroad(why, month);
  const line = (value: number, words: string): ExplanationStep => ({
    text: `${words}: ${formatPercent(Math.abs(value) / jobs.start, 1)}`,
    value,
    unit: 'people',
  });
  const buying = (value: number, who: string) =>
    line(
      value,
      `Jobs ${value > 0 ? 'gained' : 'lost'} because ${who} buy ${value > 0 ? 'more' : 'less'}`,
    );
  return [
    { text: 'People with work at the start', value: jobs.start, unit: 'people' },
    ...why.run.metrics.employed.causes.flatMap(cause => {
      const value = cause.values[month] ?? 0;
      switch (cause.id) {
        // Whoever turned to informal work has lost the job all the same.
        case 'informal':
          return [];
        case 'knockOn':
          return [
            buying(value + abroad, 'people and companies at home'),
            buying(-abroad, 'other countries'),
          ];
        default:
          return [line(value, value > 0 ? cause.up : cause.down)];
      }
    }),
    {
      text: `Jobs that are left. ${formatPeople(jobsGone(jobs))} are gone, ${formatPercent(jobsGone(jobs) / jobs.start, 1)} of all`,
      value: jobs.start - jobsGone(jobs),
      unit: 'people',
    },
  ];
}

/**
 * Said where our sources don't fit each other: the kinds of business in the data are too small for what the country sells abroad.
 * The jobs lost abroad are right in all, and some of them stand under the wrong kind of business.
 */
export function oversoldWords({ exportsOversold }: Run, name: string): string | undefined {
  return (
    exportsOversold &&
    `Our sources disagree about ${name}: the companies in our data are too small to make ${formatPercent(exportsOversold.share)} of what it sells abroad. The jobs lost with those sales are counted, but mostly under shops instead of under the companies that sell abroad.`
  );
}

/** What the (i) on a country's card asks for: the records on what it sells abroad. */
export const askAbroad = (iso3: Iso3): Question => ({ kind: 'facts', iso3, keys: ['exports'] });

/** The (i) on a country's card. */
export async function behindGone(
  simulator: Simulator,
  world: WorldRun,
  asked: {
    readonly iso3: Iso3;
    readonly month: number;
    /** "January 2036" */
    readonly when: string;
    readonly name: string;
  },
): Promise<Explanation> {
  const { iso3, month, when, name } = asked;
  const inRun = (id: 'employed' | 'jobsLostKnockOn') =>
    simulator.explain({
      kind: 'simulated',
      scenario: world.total.scenario,
      month,
      figure: { of: 'metric', id },
      inWorld: iso3,
    });
  const [why, country] = await Promise.all([
    whyGoneIn(simulator, world, iso3),
    countryOf(simulator, iso3),
  ]);
  if (!why) {
    throw new Error(`No run of ${iso3}`);
  }
  const [all, knockOn, trade] = await Promise.all([
    inRun('employed'),
    inRun('jobsLostKnockOn'),
    simulator.explain({ kind: 'facts', iso3, keys: soldAbroad(country) }),
  ]);
  const both = [all, knockOn];
  const oversold = oversoldWords(why.run, name);
  return {
    title: `Jobs gone in ${name}`,
    what: `Why jobs are gone in ${name}, in ${when}: jobs lost, minus new jobs. People who lost theirs and now do informal work count too. To find the part from other countries, ${name} runs twice: once in this world, and once alone while the others buy as much as at the start. The difference is what the others cost it`,
    quality: 'simulated',
    steps: stepsOf(why, month),
    facts: [
      ...new Map(
        [...both.flatMap(({ facts }) => facts), ...trade.facts].map(fact => [fact.key, fact]),
      ).values(),
    ],
    effects: [
      ...new Map(
        both.flatMap(({ effects }) => effects).map(effect => [JSON.stringify(effect), effect]),
      ).values(),
    ],
    causes: [],
    limits: `${oversold ? `${oversold} ` : ''}${
      why.estimated
        ? `Part of what we know about ${name}’s sales abroad, or about who makes them, is our own estimate, so the part from other countries is less sure than the rest. `
        : ''
    }${all.limits}`,
  };
}
