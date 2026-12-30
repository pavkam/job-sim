/** What people earn in a year, in one graph: its lines, what they are called and from where to where they reach. */
import { create } from 'zustand';
import type { Run, Series, SimulatedFigure } from '../contract';
import { leastReach, type InWhat, type Reach } from './fourLines';

/** From the top of the graph to its bottom. */
export const EARNED = ['topTenthPay', 'averagePay', 'medianPay', 'povertyLine'] as const;
export type EarnedId = (typeof EARNED)[number];

export const EARNED_NAMES: Readonly<
  Record<EarnedId, { readonly short: string; readonly name: string }>
> = {
  topTenthPay: { short: 'Best paid tenth', name: 'Pay at which the best paid tenth begins' },
  averagePay: { short: 'Average', name: 'Average pay' },
  medianPay: { short: 'Middle person', name: 'Pay of the person in the middle' },
  povertyLine: { short: 'Poverty line', name: 'Poverty line' },
};

/** Average pay is a figure of its own, with its causes. The others belong to it. */
export const figureOf = (id: EarnedId): SimulatedFigure =>
  id === 'averagePay' ? { of: 'metric', id } : { of: 'earn', id };

type Earned = Readonly<Record<EarnedId, Series>>;

/** Undefined where the facts for it are missing, and for the world as a whole. */
export function earnedIn({ earn, metrics }: Run): Earned | undefined {
  return earn && { ...earn, averagePay: metrics.averagePay };
}

export const drawnFrom = ({ values, baseline }: Series, inWhat: InWhat): Float64Array =>
  inWhat === 'money' ? values : values.map(value => value / baseline - 1);

/** In dollars from nothing, so that a line twice as high is twice the pay. */
export function reachEarned(lines: readonly Float64Array[], inWhat: InWhat): Reach {
  return leastReach(lines, inWhat === 'money' ? 0 : undefined);
}

interface InWhatState {
  readonly inWhat: InWhat;
  readonly choose: (inWhat: InWhat) => void;
}

/** In dollars at first: how far each is from the poverty line shows only there. It stays from one run to the next. */
export const useEarnedIn = create<InWhatState>()(set => ({
  inWhat: 'money',
  choose: inWhat => set({ inWhat }),
}));
