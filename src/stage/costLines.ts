/** What things cost, in one graph: its lines, what they are called and against what they are held. */
import { create } from 'zustand';
import { formatPercent } from '../app/format';
import {
  pricesSinceStart,
  usualInflation,
  type Country,
  type KindLine,
  type Run,
  type SimulatedFigure,
} from '../contract';
import { leastReach, type Reach } from './fourLines';
import { changeWords } from './words';

/** From what people can't do without to what they can. */
const COSTS: readonly KindLine[] = ['necessities', 'homes', 'goods', 'services'];

export const COST_NAMES: Readonly<
  Record<KindLine, { readonly short: string; readonly name: string }>
> = {
  necessities: { short: 'Necessities', name: 'Necessities: food, power and water' },
  homes: { short: 'Homes', name: 'Homes: rent and upkeep' },
  goods: { short: 'Goods', name: 'Goods: clothes, furniture, cars and the like' },
  services: { short: 'Services', name: 'Services: care, eating out and all the rest' },
};

export const costFigure = (id: KindLine): SimulatedFigure => ({ of: 'money', id });

/** The same month without the shock, or the first year. */
export type Against = 'without' | 'start';

/**
 * Those of the four that the run knows. None where nobody publishes which business buys from which, and for the world, which has no
 * prices of its own.
 */
export const costsIn = ({ money }: Pick<Run, 'money'>): readonly KindLine[] =>
  COSTS.filter(id => money?.kinds?.[id] !== undefined);

/** Prices can be held against the first year only where someone says how fast they usually rise. */
export const knowsUsual = (country: Country | undefined): country is Country =>
  country !== undefined && usualInflation(country) !== undefined;

/** 0.12 is 12% dearer than in the same month without the shock, or with a country than in its first year. */
export function costAt(run: Run, id: KindLine, entry: number, sinceIn?: Country): number {
  if (sinceIn) {
    return pricesSinceStart(run, sinceIn, entry, id)!.now - 1;
  }
  const { values, baseline } = run.money!.kinds![id]!;
  return values[entry]! / baseline - 1;
}

/** What everything would cost without the shock, against the first year. */
export const usualAt = (run: Run, country: Country, entry: number): number =>
  pricesSinceStart(run, country, entry)!.without - 1;

/** One value a month. */
export const costLine = (run: Run, at: (entry: number) => number): Float64Array =>
  Float64Array.from({ length: run.money!.priceLevel.values.length }, (_, entry) => at(entry));

/** Nought is always in it, so that lines that lie close look close. */
export const reachCosts = (lines: readonly Float64Array[]): Reach => leastReach(lines);

/** "18.2% lower", "12.3% higher", and from twice the price on "3.2 times". */
export function costWords(change: number, later: boolean): string {
  const times = 1 + change;
  return times >= 2
    ? `${times.toLocaleString('en-US', times < 100 ? { minimumFractionDigits: 1, maximumFractionDigits: 1 } : { maximumFractionDigits: 0 })} times`
    : changeWords(times, 1, undefined, later);
}

/**
 * The same against the first year, in whole percent as the (i) and the row of prices say it: how prices usually rise is itself only
 * expected.
 */
export function sinceWords(change: number): string {
  if (change >= 1) {
    return costWords(change, true);
  }
  return Math.abs(change) < 0.005
    ? 'about the same'
    : `${formatPercent(Math.abs(change), 0)} ${change < 0 ? 'lower' : 'higher'}`;
}

interface AgainstState {
  readonly against: Against;
  readonly choose: (against: Against) => void;
}

/** Against the same month without the shock at first, as the row of prices says it. It stays from one run to the next. */
export const useAgainst = create<AgainstState>()(set => ({
  against: 'without',
  choose: against => set({ against }),
}));
