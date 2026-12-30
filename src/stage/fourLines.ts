/** Four lines in one graph: what they are, from where to where they reach, and where their names stand beside them. */
import { create } from 'zustand';
import { formatPercent } from '../app/format';
import type { MetricId, Run } from '../contract';
import { rangeInWords, type Ends } from './ranges';
import { metricChange, metricWords } from './words';

export const TOGETHER = ['gdp', 'taxRevenue', 'welfareCost', 'publicDebt'] as const;
export type TogetherId = (typeof TOGETHER)[number];

/** Against the start, or in dollars. */
export type InWhat = 'change' | 'money';

interface InWhatState {
  readonly inWhat: InWhat;
  readonly choose: (inWhat: InWhat) => void;
}

/** It stays from one run to the next. */
export const useInWhat = create<InWhatState>()(set => ({
  inWhat: 'change',
  choose: inWhat => set({ inWhat }),
}));

/** The series that a line follows: the debt against GDP, or in dollars what the state owes. */
export const seriesFor = (id: TogetherId, inWhat: InWhat) =>
  id === 'publicDebt' && inWhat === 'money' ? 'debtOwed' : id;

/** One value of that series as the graph draws it. */
export const drawnAs = (run: Run, id: TogetherId, inWhat: InWhat): ((value: number) => number) => {
  const { baseline } = run.metrics[id];
  return value => (inWhat === 'money' ? value : baseline > 0 ? value / baseline - 1 : 0);
};

/** "175% of GDP" for the debt, as everywhere in the app, and dollars for the others. */
export const togetherWords = (id: MetricId, value: number): string =>
  id === 'publicDebt' ? `${formatPercent(value, 0)} of GDP` : metricWords(id, value);

/**
 * How far it is from the start. Debt says what it was, everywhere in the same way: "31% higher" beside "19% of GDP" would leave
 * open of what. Whether it moved at all is judged as for every number.
 */
export function togetherChange(
  id: MetricId,
  value: number,
  baseline: number,
  later = true,
): string {
  const words = (amount: number) => togetherWords(id, amount);
  const change = metricChange(id, value, baseline, words, later);
  if (id !== 'publicDebt' || change === metricChange(id, baseline, baseline, words)) {
    return change;
  }
  return words(value) === words(baseline) ? 'hardly changed' : `was ${words(baseline)}`;
}

/** Between what and what it may be, in the words of its line. */
export const togetherRange = (id: TogetherId, range: Ends, baseline: number, entry: number) =>
  id === 'publicDebt'
    ? `(${formatPercent(range.low[entry]!, 0)} to ${formatPercent(range.high[entry]!, 0)})`
    : rangeInWords(range, baseline, entry);

/** GDP, tax and welfare keep at least this part of the height, and the debt leaves the graph above or below. */
const KEPT = 0.45;
/** Where hardly anything changes, it looks like hardly anything. */
const LEAST = 0.04;

export type Reach = readonly [low: number, high: number];

const reachOf = (all: readonly Float64Array[]): Reach => {
  let low = 0;
  let high = 0;
  for (const line of all) {
    for (const value of line) {
      low = Math.min(low, value);
      high = Math.max(high, value);
    }
  }
  return [low, high];
};

/** All of the lines and nought. A change is given at least so much room that hardly any looks like hardly any. */
export function leastReach(lines: readonly Float64Array[], least = LEAST): Reach {
  const [low, high] = reachOf(lines);
  const missing = Math.max(0, least - (high - low)) / 2;
  return [low - missing, high + missing];
}

/**
 * From where to where the graph reaches. Nought is always in it. Debt is what builds up over many years and the others are what
 * comes in and goes out in one, so in most countries it grows by far more and would press them flat. In dollars all of it is shown,
 * because there one looks for which is larger.
 */
export function reachTogether(
  /** Of each run in the graph. */
  runs: readonly Readonly<Record<TogetherId, Float64Array>>[],
  inWhat: InWhat,
  /** Someone asked for the debt, so all of its line is shown. */
  isDebtAsked = false,
): Reach {
  const debts = runs.map(({ publicDebt }) => publicDebt);
  const others = runs.flatMap(({ gdp, taxRevenue, welfareCost }) => [gdp, taxRevenue, welfareCost]);
  if (inWhat === 'money' || isDebtAsked) {
    return reachOf([...debts, ...others]);
  }
  const [low, high] = leastReach(others);
  const all = reachOf(debts);
  const below = Math.max(0, low - all[0]);
  const above = Math.max(0, all[1] - high);
  const room = (high - low) * (1 / KEPT - 1);
  const part = Math.min(1, room / Math.max(1e-12, below + above));
  return [low - below * part, high + above * part];
}

/** Where rows of one height stand, each as near to its line as the others let it. Both are the middle of a row, from the top. */
export function standApart(wanted: readonly number[], row: number, height: number): number[] {
  const order = wanted.map((_, k) => k).sort((a, b) => wanted[a]! - wanted[b]! || a - b);
  const at = order.map(k => wanted[k]!);
  for (let k = 0; k < at.length; k++) {
    at[k] = Math.max(at[k]!, k === 0 ? row / 2 : at[k - 1]! + row);
  }
  for (let k = at.length - 1; k >= 0; k--) {
    at[k] = Math.min(at[k]!, k === at.length - 1 ? height - row / 2 : at[k + 1]! - row);
  }
  const result: number[] = [];
  order.forEach((k, place) => (result[k] = at[place]!));
  return result;
}
