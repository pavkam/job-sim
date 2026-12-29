/**
 * The table of "What could be done?": the same shock without any answer and with each, on the same five measures, always at the
 * month of the timeline. No screen, no React. It ranks nothing: the rows keep the order given, changes are said as more or less.
 */
import { formatMoney, formatPeople, formatPercent } from '../app/format';
import { debtAtEnd } from './bill';
import { nodeIndex } from '../contract';
import type { Run, SimulatedFigure } from '../contract';

/** One run in the table: the shock without any answer, or with one. */
export interface Answered {
  readonly id: string;
  readonly name: string;
  readonly run: Run;
}

/** How far a difference may be off: both runs with the same strong and weak effects. Absent until the engine gives it. */
export interface DifferenceRange {
  readonly low: number;
  readonly high: number;
}

export interface Measure {
  readonly id: 'outOfWork' | 'noIncome' | 'gap' | 'economy' | 'debt';
  readonly name: string;
  /** What it means, for the (i). */
  readonly what: string;
  readonly figure: SimulatedFigure;
  readonly read: (run: Run, entry: number) => number;
  /** The value itself, in the first row. */
  readonly format: (value: number) => string;
  /** A difference to the first row: "−560,000", "+0.6%", "+7 points". */
  readonly difference: (change: number) => string;
  /** Below this a difference reads "hardly any"; "the same" only where there is none. */
  readonly small: number;
  /** Read at the end of the run whatever the moment: the bill comes late, and no switch may hide it (task 270). */
  readonly atEnd?: true;
}

const at = (values: ArrayLike<number>, entry: number) =>
  values[Math.min(entry, values.length - 1)] ?? 0;
const place = (run: Run, id: 'benefits' | 'noIncome', entry: number) =>
  at(run.people[nodeIndex(id)]!, entry);
// Short, so a cell keeps one line at 1280 (UX, task 230): "6.13m", "−2.6%", "−0.1"; the head says what is counted.
const people = (value: number) => formatPeople(Math.max(0, value), 'short', { steady: true });
const signed = (change: number, text: string) => `${change < 0 ? '−' : '+'}${text}`;
const peopleChange = (change: number) =>
  signed(change, formatPeople(Math.abs(change), 'short', { steady: true }));

export const MEASURES: readonly Measure[] = [
  {
    id: 'outOfWork',
    name: 'Out of work',
    what: 'People out of work in this month, with benefits or without any income.',
    figure: { of: 'people', id: 'noIncome' },
    read: (run, entry) => place(run, 'benefits', entry) + place(run, 'noIncome', entry),
    format: people,
    difference: peopleChange,
    small: 500,
  },
  {
    id: 'noIncome',
    name: 'With no income',
    what: 'People out of work who get no money at all in this month.',
    figure: { of: 'people', id: 'noIncome' },
    read: (run, entry) => place(run, 'noIncome', entry),
    format: people,
    difference: peopleChange,
    small: 500,
  },
  {
    id: 'gap',
    name: 'Highest 20 to lowest 20',
    what: 'How many times as much the highest-paid 20 in 100 earn as the lowest-paid 20, in this month.',
    figure: { of: 'gap', id: 'fifths' },
    read: (run, entry) => at(run.fifths[4]!, entry) / Math.max(1e-9, at(run.fifths[0]!, entry)),
    format: value => `${value.toFixed(1)} times`,
    difference: change => signed(change, Math.abs(change).toFixed(1)),
    small: 0.05,
  },
  {
    id: 'economy',
    name: 'Economy',
    what: 'The economy (GDP) in this month, compared with the same country without the job losses.',
    figure: { of: 'metric', id: 'gdp' },
    read: (run, entry) => at(run.metrics.gdp.values, entry) / run.metrics.gdp.baseline - 1,
    format: value =>
      Math.abs(value) < 0.0005
        ? 'as before'
        : signed(value, formatPercent(Math.abs(value), 1, { steady: true })),
    difference: change => signed(change, formatPercent(Math.abs(change), 1, { steady: true })),
    small: 0.0005,
  },
  {
    id: 'debt',
    name: 'Debt, end of the run',
    what: 'What the state owes in the last month of the run, in dollars.',
    atEnd: true,
    figure: { of: 'metric', id: 'publicDebt' },
    // Dollars, because the row's name has dollars (DESIGN.md); whatever the moment, the debt is that of the last month.
    read: run => debtAtEnd(run),
    format: value => formatMoney(value, 'short', { steady: true }),
    difference: change => signed(change, formatMoney(Math.abs(change), 'short', { steady: true })),
    small: 5e8,
  },
];

/** A difference that rounds to nothing, where it isn't none. */
export const HARDLY = 'hardly any';

export interface Cell {
  readonly measure: Measure;
  readonly value: number;
  /** Value minus that of the first row. Absent in the first row. */
  readonly change?: number;
  /** What it says where it stands: the value in the first row, the difference in every other. */
  readonly text: string;
}

export interface Row {
  readonly answered: Answered;
  readonly cells: readonly Cell[];
}

/** The first run is the one without any answer; every other row says how far it is from it, at the same month. */
export function table(runs: readonly Answered[], entry: number): Row[] {
  const [first] = runs;
  const base =
    first &&
    MEASURES.map(measure => measure.read(first.run, measure.atEnd ? first.run.months : entry));
  return runs.map((answered, row) => ({
    answered,
    cells: MEASURES.map((measure, k) => {
      const value = measure.read(answered.run, measure.atEnd ? answered.run.months : entry);
      if (row === 0 || !base) {
        return { measure, value, text: measure.format(value) };
      }
      const change = value - base[k]!;
      return {
        measure,
        value,
        change,
        text:
          Math.abs(change) <= Math.abs(base[k]!) * 1e-9
            ? 'the same'
            : Math.abs(change) < measure.small
              ? HARDLY
              : measure.difference(change),
      };
    }),
  }));
}

/** The month in which most people are out of work in a run, the moment a class wants to compare (lead, task 230). */
export function worstEntry(run: Run): number {
  const outOfWork = MEASURES[0]!;
  let entry = 0;
  for (let k = 1; k <= run.months; k++) {
    if (outOfWork.read(run, k) > outOfWork.read(run, entry)) {
      entry = k;
    }
  }
  return entry;
}

/** Below this width of the panel five columns of numbers don't fit beside the names: then one at a time, from a menu. */
const ROOM_FOR_ALL = 600;

/** Whether the table shows one column at a time: on a phone, and on a tablet, where the panel is about 340 to 500 wide. */
export const oneAtATime = (panelWidth: number) => panelWidth < ROOM_FOR_ALL;

/** Where a dot and a range stand on a column's one scale, 0 to 1, with the "no difference" mark at `zero`. */
export function scaleOf(changes: readonly number[]): (value: number) => number {
  const reach = Math.max(1e-12, ...changes.map(Math.abs));
  return value => 0.5 + (0.5 * value) / reach;
}

/** Under the table, while early deaths can't be compared (model architect and UX, task 230). */
export const LEFT_OUT =
  'Early deaths are left out: the studies only cover people who were laid off.';

/** A range that crosses "no difference": not even the direction is sure. */
export const directionUnsure = (range: DifferenceRange) => range.low < 0 && range.high > 0;
