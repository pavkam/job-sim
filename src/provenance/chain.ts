/** Follows a simulated number from cause to cause, down to what the person drew. */
import {
  GROUP_IDS,
  isGroup,
  yearCount,
  type CauseShare,
  type Explanation,
  type GroupId,
  type MetricId,
  type Question,
  type Scenario,
  type SimulatedFigure,
} from '../contract';
import { respanDraft, toShocks } from '../curves/shape';
import { namedDrafts } from '../curves/names';
import { baselineOf, seriesBehind } from './words';

export type Simulated = Extract<Question, { kind: 'simulated' }>;

export interface ChainStep {
  readonly question: Simulated;
  readonly explanation: Explanation;
  /** The cause that the chain follows from here. */
  readonly cause: CauseShare | undefined;
  /** Causes that push the same way as the whole change. */
  readonly also: readonly CauseShare[];
  /** Causes that push the other way. */
  readonly against: readonly CauseShare[];
}

/**
 * drawn: a curve of the scenario. round: a cause that was there before. open: the model knows no more. still: nothing moved.
 * apart: the next number as a whole went the other way, so it doesn't explain this cause. more: as long as we show at once.
 */
export type ChainEnd = 'drawn' | 'round' | 'open' | 'still' | 'apart' | 'more';

/** The cause taken at a step, by its place in the chain, where it isn't the largest. */
export type Turns = Readonly<Record<number, string>>;

export const STEPS_AT_ONCE = 5;

const signOf = (values: readonly CauseShare[]) =>
  Math.sign(values.reduce((sum, { amount }) => sum + amount, 0));

export function readStep(
  question: Simulated,
  explanation: Explanation,
  turn: string | undefined,
): ChainStep {
  const { causes } = explanation;
  const direction = signOf(causes);
  const along = causes.filter(({ amount }) => Math.sign(amount) === direction || direction === 0);
  const cause = causes.find(({ cause: { id } }) => id === turn) ?? along[0] ?? causes[0];
  return {
    question,
    explanation,
    cause,
    also: along.filter(one => one !== cause),
    against: causes.filter(one => one !== cause && !along.includes(one)),
  };
}

/** Whether a number moved the way that a cause says of it. Some groups can still feel losses after the whole has recovered. */
function fits({ cause, amount }: CauseShare, explanation: Explanation): boolean {
  if (cause.moves === undefined) {
    return true;
  }
  const { value } = explanation;
  const before = baselineOf(explanation);
  if (value === undefined || before === undefined) {
    return true;
  }
  const moved = Math.sign(value - before);
  return (cause.moves === 'same' ? moved : -moved) === Math.sign(amount);
}

/** Calls back after every step, because each one may take the engine a moment. */
export async function followChain(
  first: Simulated,
  turns: Turns,
  most: number,
  explain: (question: Simulated) => Promise<Explanation>,
  onStep: (steps: readonly ChainStep[], end: ChainEnd | undefined) => void,
  groupOf: (occupation: string) => GroupId | undefined = () => undefined,
): Promise<void> {
  const seen = new Set<MetricId>();
  const steps: ChainStep[] = [];
  let question = first;
  for (;;) {
    const explanation = await explain(question);
    const { figure } = question;
    const said = steps.at(-1)?.cause;
    if (said && !fits(said, explanation)) {
      steps.push({ question, explanation, cause: undefined, also: [], against: [] });
      onStep([...steps], 'apart');
      return;
    }
    const step = readStep(question, explanation, turns[steps.length]);
    steps.push(step);
    if (figure.of === 'metric') {
      seen.add(figure.id);
    }
    const next = nextOf(step, groupOf);
    const before = steps.find(one => one.question.figure.id === next?.id);
    const isRound = before !== undefined && step.cause && fits(step.cause, before.explanation);
    const end = before && !isRound ? 'open' : endOf(step, next, seen, steps.length > most);
    onStep([...steps], end);
    if (end !== undefined || next === undefined) {
      return;
    }
    question = { ...question, figure: next };
  }
}

/** What stands behind these is a mix that no single number explains. */
const ENDS: ReadonlySet<string> = new Set(['averagePay mix', 'gini pay', 'healthCost ill']);

const isDrawn = ({ groups }: Scenario, line: 'lost' | 'created') =>
  Object.values(groups).some(group => group[line].some(value => value > 0));

/** The curve that moved the people of one kind of work, where that is its own. No number of the whole country explains it. */
function ownLine({ question: { figure, scenario }, cause }: ChainStep) {
  const line = (
    { jobsLostShock: 'lost', jobsCreated: 'created' } as Partial<
      Record<MetricId, 'lost' | 'created'>
    >
  )[cause?.cause.from ?? 'gdp'];
  return line &&
    figure.of === 'people' &&
    isGroup(figure.id) &&
    scenario.groups[figure.id][line].some(value => value > 0)
    ? line
    : undefined;
}

const metric = (id: MetricId | undefined): SimulatedFigure | undefined =>
  id && { of: 'metric', id };

function nextOf(
  step: ChainStep,
  groupOf: (occupation: string) => GroupId | undefined,
): SimulatedFigure | undefined {
  const {
    question: { figure, scenario },
    cause,
  } = step;
  if (ENDS.has(`${figure.id} ${cause?.cause.id}`) || ownLine(step)) {
    return undefined;
  }
  // Without new jobs in the curves, it is informal work that those who lost theirs take.
  if (cause?.cause.from === 'jobsCreated' && !isDrawn(scenario, 'created')) {
    return isDrawn(scenario, 'lost') ? metric('jobsLostShock') : undefined;
  }
  // An occupation has no curve. It moves with its kind of work, which has one.
  const group = figure.of === 'occupation' ? groupOf(figure.id) : undefined;
  if (group) {
    return { of: 'people', id: group };
  }
  // People of one group or one place have no causes of their own. The series they move with has.
  return metric(
    cause || figure.of === 'metric'
      ? cause?.cause.from
      : seriesBehind(figure, isDrawn(scenario, 'lost')),
  );
}

function endOf(
  step: ChainStep,
  next: SimulatedFigure | undefined,
  seen: ReadonlySet<MetricId>,
  long: boolean,
): ChainEnd | undefined {
  const { cause } = step;
  if (next === undefined) {
    if (!cause) {
      return 'still';
    }
    return cause.cause.id === 'drawn' || ownLine(step) ? 'drawn' : 'open';
  }
  if (next.of === 'metric' && seen.has(next.id)) {
    return 'round';
  }
  return long ? 'more' : undefined;
}

/**
 * Which curves a chain begins with, the main one first. People take new and worse paid work because they lost the old one, so
 * then the losses come first. Where more people work, the new jobs do.
 */
export function beginningsOf(steps: readonly ChainStep[]): readonly ('lost' | 'created')[] {
  const last = steps.at(-1);
  const own = last && ownLine(last);
  if (own === 'created') {
    // More people work here mostly because others lost their job elsewhere and take what there is.
    return isDrawn(last!.question.scenario, 'lost') ? ['lost', 'created'] : ['created'];
  }
  if (own === 'lost') {
    const { figure, scenario } = last!.question;
    const hasNew = scenario.groups[figure.id as GroupId].created.some(value => value > 0);
    return hasNew ? ['lost', 'created'] : ['lost'];
  }
  if (last?.question.figure.id !== 'jobsCreated') {
    return ['lost'];
  }
  if (!isDrawn(last.question.scenario, 'lost')) {
    return ['created'];
  }
  return steps.at(-2)?.cause?.cause.id === 'newJobs' && steps.at(-2)!.cause!.amount < 0
    ? ['lost', 'created']
    : ['created', 'lost'];
}

export type About = Readonly<Partial<Record<'lost' | 'created', GroupId>>>;

/**
 * The kind of work whose curves are told at the beginning: the one the chain began with, or that of the occupation it
 * began with. Where more people work, the losses are those of the others.
 */
export function aboutOf(steps: readonly ChainStep[]): About {
  const group = steps
    .slice(0, 2)
    .map(({ question: { figure } }) =>
      (figure.of === 'people' && isGroup(figure.id)) || figure.of === 'pay' ? figure.id : undefined,
    )
    .find((id): id is GroupId => id !== undefined);
  if (!group) {
    return {};
  }
  const last = steps.at(-1);
  return last && ownLine(last) === 'created' ? { created: group } : { lost: group, created: group };
}

export interface Drawn {
  readonly group: GroupId;
  /** Share of the starting jobs of the group. */
  readonly share: number;
  readonly by: number;
}

export interface Drawing {
  /** The curve with the most people behind it, or that of the one kind of work that is asked about. */
  readonly largest: Drawn;
  /** Only the curve of that one is told. */
  readonly only: boolean;
  /** Every group has the same share by the same year. */
  readonly everyone: boolean;
  /** The ready-made scenario it came with. Absent when it is another curve than there. */
  readonly story: string | undefined;
  /** Of the curves that differ from the ready-made scenario, the one with the most people behind it. */
  readonly changed: Drawn | undefined;
}

/** Where a chain begins: which curve moved the most people, and whether someone drew it or it came ready-made. */
export function drawingOf(
  scenario: Scenario,
  which: 'lost' | 'created',
  workers: Readonly<Partial<Record<GroupId, number>>>,
  /** The kind of work that the question is about. Without a curve of its own the largest is told. */
  about?: GroupId,
): Drawing | undefined {
  const lines = GROUP_IDS.map(group => {
    const values = scenario.groups[group][which];
    const share = values.reduce((sum, value) => sum + value, 0);
    const by = scenario.from + values.findLastIndex(value => value > 0);
    return { group, share, by, people: share * (workers[group] ?? 1) };
  })
    .filter(({ share }) => share > 0)
    .sort((a, b) => b.people - a.people);
  const own = lines.find(({ group }) => group === about);
  const first = own ?? lines[0];
  if (!first) {
    return undefined;
  }
  const story = nearestStory(scenario, which);
  const drawn = ({ group, share, by }: Drawn): Drawn => ({ group, share, by });
  const changed = !own && story && lines.find(({ group }) => !story.same.includes(group));
  return {
    largest: drawn(first),
    only: own !== undefined,
    everyone:
      !own &&
      lines.length === GROUP_IDS.length &&
      lines.every(({ share, by }) => Math.abs(share - first.share) < 1e-9 && by === first.by),
    story: story?.same.includes(first.group) ? story.name : undefined,
    changed: changed ? drawn(changed) : undefined,
  };
}

/** The ready-made scenario that shares the most curves with this one, and which groups still have its curve. */
function nearestStory(scenario: Scenario, which: 'lost' | 'created') {
  const span = { from: scenario.from, to: scenario.from + yearCount(scenario) - 1 };
  const ready = namedDrafts().filter(({ isReady }) => isReady);
  const stories = ready
    .map(({ name, draft }) => {
      // The same years stay as they are. Fitting them again would round them once more.
      const same = span.from === draft.from && span.to === draft.to;
      const groups = toShocks(same ? draft : respanDraft(draft, span));
      const isSame = (group: GroupId, line: 'lost' | 'created') =>
        groups[group][line].every((value, year) => value === scenario.groups[group][line][year]);
      return {
        name,
        same: GROUP_IDS.filter(group => isSame(group, which)),
        alike: GROUP_IDS.filter(group => isSame(group, 'lost') && isSame(group, 'created')).length,
      };
    })
    .filter(({ alike }) => alike > 0);
  return stories.sort((a, b) => b.alike - a.alike)[0];
}
