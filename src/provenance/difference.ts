/** What an answer to the job losses changed, and through which causes: the same run is explained with it and without it. */
import {
  POLICIES,
  type Cause,
  type CauseShare,
  type Explanation,
  type MetricId,
  type PolicyId,
  type PolicyInfo,
  type Scenario,
  type SimulatedFigure,
  type Simulator,
  type Unit,
} from '../contract';
import type { Simulated } from './chain';
import { baselineOf, LEAST_PART, seriesBehind } from './words';

export type Explain = Pick<Simulator, 'explain'>['explain'];

export interface Row {
  readonly name: string;
  /** What the cause does with the answer and without it, in the unit of the series. */
  readonly own: number;
  readonly other: number;
}

export interface DifferenceStep {
  readonly figure: SimulatedFigure;
  readonly title: string;
  readonly unit: Unit;
  readonly own: number;
  readonly other: number;
  /** What differs, the largest first. In the first step they add up to the whole difference. */
  readonly rows: readonly Row[];
  /** A large cause that is equal in both. Without it named, everyone blames it first. */
  readonly same: Row | undefined;
}

export const REST = 'Everything else';
const STEPS = 3;
const ROWS = 3;
/** A cause that is equal in both is named if it holds at least this part of all causes. */
const LARGE = 0.2;
/** Causes with less of the whole difference are left out. */
const LEAST = 0.1;
/** What stands behind a cause has to differ at least half as much, measured by its own change. Else something else is behind it. */
const ENOUGH = 0.5;
/** These end the way: the curves, which are the same in both, and the answer itself. */
const ENDS: ReadonlySet<MetricId> = new Set(['jobsLostShock', 'jobsCreated', 'policyCost']);
/** Less than this part of the number itself reads as the same. */
const UNSEEN = 0.0005;

export function withoutPolicy(scenario: Scenario): Scenario {
  const rest = { ...scenario };
  delete rest.policy;
  return rest;
}

export const differs = ({
  own,
  other,
  unit,
}: {
  readonly own: number;
  readonly other: number;
  readonly unit?: Unit;
}) =>
  // "3.2 times" has one digit after the point.
  Math.abs(own - other) >
  (unit === 'ratio' ? 0.05 : Math.max(Math.abs(own), Math.abs(other)) * UNSEEN);

/** "takes away $103 billion instead of $119 billion": a loss that is smaller, said without a sign. */
export function rowWords({ own, other }: Row, say: (size: number) => string): string {
  const adds = (own === 0 ? other : own) > 0;
  const first = `${adds ? 'adds' : 'takes away'} ${own === 0 ? 'nothing' : say(Math.abs(own))}`;
  if (other === 0) {
    return `${first} instead of nothing`;
  }
  const isTurned = own !== 0 && adds !== other > 0;
  const turned = other > 0 ? 'adding ' : 'taking away ';
  return `${first} instead of ${isTurned ? turned : ''}${say(Math.abs(other))}`;
}

/** Why an answer moves a number the way it went. Undefined where nobody can say it in a sentence. */
export function whyOf(
  policy: PolicyId | undefined,
  step: Pick<DifferenceStep, 'figure' | 'own' | 'other'>,
): string | undefined {
  const why: PolicyInfo['why'] = POLICIES.find(({ id }) => id === policy)?.why ?? {};
  const said = Object.entries(why).find(([id]) => id === step.figure.id)?.[1];
  return said?.[step.own > step.other ? 'more' : 'less'];
}

export async function askBoth(
  explain: Explain,
  question: Simulated,
): Promise<readonly [Explanation, Explanation]> {
  // One after the other: both of a pair come from runs that the engine still has.
  const other = await explain({ ...question, scenario: withoutPolicy(question.scenario) });
  return [await explain(question), other];
}

interface Pair {
  readonly cause: Cause;
  readonly row: Row;
}

const sizeOf = ({ row }: Pair) => Math.abs(row.own - row.other);

/** Every cause with what it does in both runs, the largest difference first. */
function pairsOf(own: readonly CauseShare[], other: readonly CauseShare[]): Pair[] {
  const ids = new Set([...own, ...other].map(({ cause }) => cause.id));
  return [...ids]
    .map(id => {
      const [a, b] = [own, other].map(list => list.find(({ cause }) => cause.id === id));
      const [here, there] = [a?.amount ?? 0, b?.amount ?? 0];
      const { cause, name } = Math.abs(here) >= Math.abs(there) ? (a ?? b)! : (b ?? a)!;
      return { cause, row: { name, own: here, other: there } };
    })
    .sort((a, b) => sizeOf(b) - sizeOf(a));
}

/** Those worth a line. What is left out stands in one line together, so that the lines still add up. */
function rowsOf(pairs: readonly Pair[], isFirst: boolean): Row[] {
  const all = pairs.reduce((sum, pair) => sum + sizeOf(pair), 0);
  const said = pairs.filter(
    pair => all > 0 && sizeOf(pair) >= all * (isFirst ? LEAST_PART : LEAST),
  );
  const rows = said.map(({ row }) => row);
  if (!isFirst) {
    return rows.slice(0, ROWS);
  }
  const rest = pairs.filter(pair => !said.includes(pair));
  const sum = (of: 'own' | 'other') => rest.reduce((total, { row }) => total + row[of], 0);
  const left = { name: REST, own: sum('own'), other: sum('other') };
  return all > 0 && Math.abs(left.own - left.other) >= all * LEAST_PART ? [...rows, left] : rows;
}

function sameIn(pairs: readonly Pair[]): Row | undefined {
  const all = pairs.reduce((sum, { row }) => sum + Math.abs(row.own), 0);
  return pairs
    .map(({ row }) => row)
    .filter(row => !differs(row) && Math.abs(row.own) >= all * LARGE)
    .sort((a, b) => Math.abs(b.own) - Math.abs(a.own))[0];
}

/** The number itself first, then what is behind its largest difference, as long as each step explains the one before. */
export async function followDifference(
  explain: Explain,
  question: Simulated,
): Promise<DifferenceStep[]> {
  const steps: DifferenceStep[] = [];
  const seen = new Set<MetricId>();
  let { figure } = question;
  let before: Pair | undefined;
  while (steps.length < STEPS) {
    const [here, there] = await askBoth(explain, { ...question, figure });
    const [own, other] = [here.value, there.value];
    if (own === undefined || other === undefined || !here.unit) {
      break;
    }
    const pairs = pairsOf(here.causes, there.causes);
    const step: DifferenceStep = {
      figure,
      title: here.title,
      unit: here.unit,
      own,
      other,
      rows: rowsOf(pairs, steps.length === 0),
      same: steps.length === 0 ? sameIn(pairs) : undefined,
    };
    if (before && !explains(before, step, baselineOf(here) ?? 0)) {
      break;
    }
    steps.push(step);
    if (!differs(step)) {
      break;
    }
    if (figure.of === 'metric') {
      seen.add(figure.id);
    }
    const [first] = pairs;
    const next = first
      ? first.cause.from
      : figure.of === 'metric'
        ? undefined
        : seriesBehind(figure);
    if (next === undefined || seen.has(next) || ENDS.has(next)) {
      break;
    }
    before = first;
    figure = { of: 'metric', id: next };
  }
  return steps;
}

/** How far two changes are apart, from 0 for the same to 1 where one of them is nothing. */
const apart = (own: number, other: number) =>
  Math.abs(own - other) / Math.max(Math.abs(own), Math.abs(other), Number.MIN_VALUE);

/** Whether the number behind a cause differs enough for it, and the way that the cause says. */
function explains({ cause, row }: Pair, step: DifferenceStep, baseline: number): boolean {
  const way = Math.sign(step.own - step.other);
  const change = Math.sign(row.own - row.other);
  return (
    differs(step) &&
    apart(step.own - baseline, step.other - baseline) >= ENOUGH * apart(row.own, row.other) &&
    (cause.moves === undefined || (cause.moves === 'same' ? way : -way) === change)
  );
}

/** What someone wants to know of an answer. The order says nothing. */
const CHANGED: readonly SimulatedFigure[] = [
  { of: 'metric', id: 'employed' },
  { of: 'people', id: 'noIncome' },
  { of: 'gap', id: 'fifths' },
  { of: 'metric', id: 'gdp' },
  { of: 'metric', id: 'publicDebt' },
];

export interface Changed {
  readonly cost: number;
  readonly before: number;
  readonly numbers: readonly Omit<DifferenceStep, 'rows' | 'same'>[];
}

/** What an answer costs in this month, and the numbers that it changes. */
export async function whatChanges(explain: Explain, question: Simulated): Promise<Changed> {
  const cost = await explain(question);
  const numbers = [];
  for (const figure of CHANGED) {
    const [here, there] = await askBoth(explain, { ...question, figure });
    numbers.push({
      figure,
      title: here.title,
      unit: here.unit!,
      own: here.value!,
      other: there.value!,
    });
  }
  return { cost: cost.value ?? 0, before: baselineOf(cost) ?? 0, numbers };
}
