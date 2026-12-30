/**
 * Six questions to guess before the model answers. Each is a run with one surprise in it. The texts make claims about that
 * run, and claims.test.ts holds every one of them against the real data. Numbers in a text always come from the run.
 */
import { isAboutAsBefore } from '../app/aboutAsBefore';
import {
  causesAt,
  GROUP_IDS,
  type GroupId,
  type Iso3,
  type Run,
  type Scenario,
  type SimulatedFigure,
} from '../contract';
import { formatPercent } from '../app/format';
import { emptyLine, lengthOf, mapGroups } from '../curves/shape';
import { scenarioFor } from '../curves/useScenario';
import type { Setup } from '../share/code';

export const YEARS = { from: 2027, to: 2036 } as const;
export const MONTHS = lengthOf(YEARS) * 12;

export type QuestionId = 'spending' | 'shops' | 'profits' | 'benefits' | 'tenfold' | 'mexico';

/** A line that is there before the guess. */
interface Given {
  readonly name: string;
  /** Another setup for the same country, or the country that is hit, when the question is about another one. */
  readonly setup?: Setup;
  /** After the run also this many times that line, dotted, with its own name. */
  readonly times?: { readonly by: number; readonly name: string };
}

export interface LessonQuestion {
  readonly id: QuestionId;
  readonly question: string;
  /** Country and year in one line. */
  readonly setting: string;
  /** The country that is hit. */
  readonly where: Iso3;
  /** The line belongs to this other country, which is hit only through trade. */
  readonly seenIn?: Iso3;
  readonly setup: Setup;
  /** Who can be hit, shown as 100 figures. */
  readonly groups: readonly GroupId[];
  /** In percent. */
  readonly lost: number;
  /** The same in the list of questions, after "10%". */
  readonly who: string;
  readonly caption: string;
  readonly title: string;
  readonly figure: SimulatedFigure;
  /** Highest and lowest value of the chart, as a share of the line without job losses. The same up and down. */
  readonly scale: number;
  readonly given?: Given;
  readonly why: (answer: Answer) => string;
  /** What economists call it. */
  readonly term: string;
  readonly termIs: string;
  /** Where there is no range: the effects that carry the answer. */
  readonly restsOn?: readonly string[];
}

/** What the model says. Every line is the change against no job losses, one value a month. */
export interface Answer {
  readonly scenario: Scenario;
  readonly run: Run;
  readonly line: readonly number[];
  readonly given?: readonly number[];
}

/** A share of the jobs in some groups goes, all in the first year. No new jobs, and companies produce as much as before. */
function losing(groups: readonly GroupId[], share: number, benefits = 1): Setup {
  const years = Array<number>(lengthOf(YEARS)).fill(0);
  return {
    draft: {
      ...YEARS,
      groups: mapGroups(id => ({
        lost: {
          start: YEARS.from,
          end: YEARS.from,
          values: years.map((_, k) => (k === 0 && groups.includes(id) ? share : 0)),
        },
        created: emptyLine(YEARS, YEARS.from, YEARS.to),
        pay: years.map(() => 1),
      })),
    },
    outputKept: 1,
    benefits,
  };
}

const DESK: readonly GroupId[] = ['office', 'knowledge'];

/** How much one cause moves the line at the end, as a share of the line without job losses. */
function partOf({ run }: Answer, cause: string): number {
  const { profits } = run.metrics;
  const found = causesAt(profits, run.months).find(({ cause: { id } }) => id === cause);
  return (found?.amount ?? 0) / profits.baseline;
}

const whole = (share: number) => formatPercent(Math.abs(share), 0);

export const QUESTIONS: readonly LessonQuestion[] = [
  {
    id: 'spending',
    question: '10% of desk jobs go. How much smaller does the economy get?',
    setting: 'United States, all of them in 2027. The companies still produce as much.',
    where: 'USA',
    setup: losing(DESK, 0.1),
    groups: DESK,
    lost: 10,
    who: 'of desk workers',
    caption: '100 people at desks. 10% lose their job.',
    title: 'Economy (GDP)',
    figure: { of: 'metric', id: 'gdp' },
    scale: 0.1,
    why: () =>
      'People who lose their pay buy less. So others sell less, earn less, and buy less too. Companies that sell less build less, households build fewer homes, and banks lend less to both. Each round is smaller than the one before. The central bank then makes borrowing much cheaper. After some years people spend as much as before again, and nearly as much is built. What is still missing in the end is mostly money for the new machines, which goes to their makers abroad.',
    term: 'the multiplier',
    termIs: 'Economists call this',
  },
  {
    id: 'shops',
    question: '30% of office workers lose their job. What happens to pay in shops?',
    setting: 'United States, all of them in 2027. No shop job is among them.',
    where: 'USA',
    setup: losing(['office'], 0.3),
    groups: ['office'],
    lost: 30,
    who: 'of office workers',
    caption: '100 people in offices. 30% lose their job.',
    title: 'Pay in shops, food and hotels',
    figure: { of: 'pay', id: 'services' },
    scale: 0.15,
    why: () =>
      'Many of them look for work in shops. When more people want the same jobs, companies can pay less, also to those who were always there.',
    term: 'the wage curve',
    termIs: 'Economists call this',
    restsOn: ['wage_curve', 'downgrade_share'],
  },
  {
    id: 'profits',
    question: 'Companies can do without 10% of their people. What happens to their profits?',
    setting: 'Germany, in every kind of work, all in 2027.',
    where: 'DEU',
    setup: losing(GROUP_IDS, 0.1),
    groups: GROUP_IDS,
    lost: 10,
    who: 'of jobs in Germany',
    caption: '100 working people. 10% lose their job.',
    title: 'Profits',
    figure: { of: 'metric', id: 'profits' },
    scale: 0.4,
    why: answer => {
      const wages = whole(partOf(answer, 'pay'));
      const sales = whole(partOf(answer, 'sales')).replace('%', '');
      return `The saved wages alone would raise profits by ${wages}. But wages are also what customers spend: selling less takes ${sales} points away again. The rest stays with the owners.`;
    },
    term: 'aggregate demand',
    termIs: 'What everyone buys together is called',
  },
  {
    id: 'benefits',
    question: '10% of jobs go. How much spending do unemployment benefits save?',
    setting: 'France, all of them in 2027. Unemployment benefits as they are today.',
    where: 'FRA',
    setup: losing(GROUP_IDS, 0.1),
    groups: GROUP_IDS,
    lost: 10,
    who: 'of jobs in France',
    caption: '100 working people. 10% lose their job.',
    title: 'Household spending',
    figure: { of: 'metric', id: 'consumption' },
    scale: 0.08,
    given: { name: 'without them', setup: losing(GROUP_IDS, 0.1, 0) },
    why: ({ line, given }) => {
      const gap = (line[MONTHS]! - given![MONTHS]!) * 100;
      return `What counts is the gap between the two lines. Benefits replace a part of the lost pay, so people go on buying: at the end that saves ${gap.toFixed(1)}% of all spending. In the worst month spending still falls by ${(-Math.min(...line) * 100).toFixed(1)}%, though the companies make as much as before and pay fewer wages: most of the higher profits stay in the companies, and owners spend only a small part of what they get. Later lower interest and lower prices bring spending back to about where it was.`;
    },
    term: 'an automatic stabiliser',
    termIs: 'Economists call this',
  },
  {
    id: 'tenfold',
    question: 'Ten times as many jobs go. Is the harm ten times as large?',
    setting: 'United States, 1% of jobs, and then 10%, all in 2027.',
    where: 'USA',
    setup: losing(GROUP_IDS, 0.1),
    groups: GROUP_IDS,
    lost: 10,
    who: 'not 1%, in the US',
    caption: '100 working people. 10% lose their job, not 1%.',
    title: 'Economy (GDP)',
    figure: { of: 'metric', id: 'gdp' },
    scale: 0.12,
    given: {
      name: '1% of jobs',
      setup: losing(GROUP_IDS, 0.01),
      times: { by: 10, name: 'ten times that' },
    },
    why: () =>
      'A small loss is absorbed. In a large one people stop paying their loans, banks lend less and companies build less, and each makes the others worse.',
    term: 'the financial accelerator',
    termIs: 'Economists call this',
    restsOn: ['credit_tightening', 'mortgage_arrears_without_work'],
  },
  {
    id: 'mexico',
    question: 'Jobs go only in the United States. What happens to Mexico?',
    setting: '10% of jobs there go in 2027. In Mexico, none.',
    where: 'USA',
    seenIn: 'MEX',
    setup: losing(GROUP_IDS, 0.1),
    groups: GROUP_IDS,
    lost: 10,
    who: 'in the US, none in Mexico',
    caption: '100 working people in the United States. 10% lose their job.',
    title: 'Economy (GDP) of Mexico',
    figure: { of: 'metric', id: 'gdp' },
    scale: 0.12,
    given: { name: 'United States' },
    why: () =>
      'The United States buys less from Mexico, so companies there sell less, and let people go in turn. At first Mexico loses less than the United States. Later it turns round. With so many people out of work, pay and prices fall in the United States, by more than in Mexico. So American goods win customers, and Mexico doesn’t get all of its own back. That is also why the United States falls less than in question 5, where all countries lose jobs.',
    term: 'spillover',
    termIs: 'Economists call this',
    restsOn: ['jobs_per_output_first_year', 'jobs_per_output_years'],
  },
];

export const questionOf = (id: string | undefined) => QUESTIONS.find(one => one.id === id);

/** The change of a figure against no job losses, for every month. */
export function changesIn(run: Run, figure: SimulatedFigure): number[] {
  const relative = (values: Float64Array, none: number) =>
    Array.from(values, value => value / none - 1);
  if (figure.of === 'pay') {
    const { pay } = run.groups[figure.id];
    return relative(pay, pay[0]!);
  }
  if (figure.of === 'metric') {
    const { values, baseline } = run.metrics[figure.id];
    return relative(values, baseline);
  }
  throw new Error(`No question asks about ${figure.of}`);
}

/** The parts of the simulator that an answer needs. */
export interface Asked {
  readonly run: (scenario: Scenario) => Promise<Run>;
  /** The run of one country, while another one is hit. */
  readonly runBeside: (scenario: Scenario, iso3: Iso3) => Promise<Run>;
}

/** One run after the other, because the simulator drops a run that waits when a newer one is asked for. */
export async function answerTo(
  { where, seenIn, setup, given, figure }: LessonQuestion,
  { run, runBeside }: Asked,
): Promise<Answer> {
  const scenario = scenarioFor(where, setup);
  const main = await (seenIn ? runBeside(scenario, seenIn) : run(scenario));
  const other =
    given &&
    (await (given.setup ? run(scenarioFor(where, given.setup)) : runBeside(scenario, where)));
  return {
    scenario,
    run: main,
    line: changesIn(main, figure),
    ...(other && { given: changesIn(other, figure) }),
  };
}

/** Where a line of the model ends. Household spending near its start says no direction. */
export const endWords = (change: number, { figure }: Pick<LessonQuestion, 'figure'>): string =>
  isAboutAsBefore(figure, 1 + change, 1) ? 'about as before' : changeWords(change);

/** "8.0% lower", and two digits below 1%, so that "0.35%" and "ten times that: 3.5%" agree. */
export function changeWords(change: number): string {
  const size = Math.abs(change) * 100;
  if (size < 0.005) {
    return 'as before';
  }
  return `${size.toFixed(size < 0.995 ? 2 : size < 9.95 ? 1 : 0)}% ${change < 0 ? 'lower' : 'higher'}`;
}
