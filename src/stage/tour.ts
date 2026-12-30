/** The first visit: a short story in four steps, each sentence checked against the run that plays. */
import { createContext, use } from 'react';
import { GROUP_IDS, nodeIndex } from '../contract';
import type { MetricId, Run } from '../contract';
import type { StageClock } from './clock';

/** Only the rows, then the places, then the money, then everyone's pay. After that it is the visitor's turn. */
export const STEPS = 4;
export const YOUR_TURN = STEPS;
/** How long the first picture stands still. */
export const STANDING_MS = 5000;
/** The three moving steps together. */
const MOVING_SECONDS = 25;
/** Where each of them ends, as a part of the months that are played. */
const PARTS = [0.36, 0.7, 1];

export interface TourWords {
  readonly head: string;
  readonly text: string;
  /** What the words speak of. */
  readonly charts: readonly MetricId[];
}

export interface TourPlan {
  /** The month in which each step begins, and the last month at the end. */
  readonly from: readonly number[];
  readonly monthsPerSecond: number;
  /** For every step after the first. */
  readonly words: readonly [TourWords, TourWords, TourWords];
}

const DESK = ['office', 'knowledge', 'executive'] as const;

/** A change that anyone can see in the picture, not only in the numbers. */
const CLEAR = 0.005;

const sentences = (all: readonly (readonly [boolean, string])[]) =>
  all
    .filter(([holds]) => holds)
    .map(([, text]) => text)
    .join(' ');

/** `premise` is what the story takes for granted, such as when AI stops improving. */
export function planTour(run: Run, premise = ''): TourPlan {
  const desk = (entry: number) =>
    DESK.reduce((all, id) => all + run.people[nodeIndex(id)]![entry]!, 0);
  // The years before the losses begin would only stand still.
  let start = 0;
  while (start < run.months && desk(start) > desk(0) * (1 - CLEAR)) {
    start += 1;
  }
  start = start < run.months ? Math.max(0, start - 1) : 0;
  const played = run.months - start;
  // The first picture is the country as it is today.
  const from = [0, start, ...PARTS.map(part => start + Math.round(played * part))];
  return {
    from,
    monthsPerSecond: played / MOVING_SECONDS,
    words: [
      desksWords(run, start, from[2]!, premise),
      moneyWords(run, from[3]!),
      everyoneWords(run, from[3]!, run.months),
    ],
  };
}

function desksWords(run: Run, start: number, end: number, premise: string): TourWords {
  const at = (id: Parameters<typeof nodeIndex>[0], entry: number) =>
    run.people[nodeIndex(id)]![entry]!;
  const fewer = at('office', end) < at('office', start) * (1 - CLEAR);
  const desks: readonly number[] = DESK.map(nodeIndex);
  // Whoever changes work is out of work in between, so the way into a new job starts there.
  const elsewhere = run.flows
    .filter(({ from, to }) => from !== to && to < GROUP_IDS.length && !desks.includes(to))
    .some(({ people }) => people.subarray(start + 1, end + 1).some(moved => moved > 0));
  const without = (entry: number) => at('benefits', entry) + at('noIncome', entry);
  const none = without(end) > without(start);
  return {
    head: fewer ? 'AI takes over desk work.' : '',
    text: sentences([
      [fewer && premise !== '', premise],
      [fewer, 'The empty seats stay pale.'],
      [elsewhere && none, 'Some people find other work, some find none.'],
      [elsewhere && !none, 'People find other work.'],
      [!elsewhere && none, 'Many find no other work.'],
    ]),
    charts: [],
  };
}

const SHOPS = ['retail', 'food_service', 'hotels'];

function moneyWords(run: Run, end: number): TourWords {
  const less = (id: 'consumption' | 'taxRevenue') =>
    run.metrics[id].values[end]! < run.metrics[id].baseline * (1 - CLEAR);
  const shops = run.sectors.filter(({ id }) => SHOPS.includes(id));
  const sales = (entry: number) => shops.reduce((all, shop) => all + shop.sales[entry]!, 0);
  const shopsLess = shops.length > 0 && sales(end) < sales(0) * (1 - CLEAR);
  const buyLess = less('consumption');
  const taxLess = less('taxRevenue');
  return {
    head: buyLess ? 'People without pay buy less.' : '',
    text: sentences([
      [shopsLess && taxLess, 'Shops sell less, and the state collects less tax.'],
      [shopsLess && !taxLess, 'Shops sell less.'],
      [!shopsLess && taxLess, 'The state collects less tax.'],
    ]),
    charts: [
      ...(buyLess ? ['consumption' as const] : []),
      ...(taxLess ? ['taxRevenue' as const] : []),
    ],
  };
}

/**
 * Why pay falls also where hardly any jobs went. Pay follows how many people look for work, that is the wage curve.
 * The rows beside it show what the pay can buy. Where prices fall about as much as pay, that hardly changes, so then it says both.
 */
function everyoneWords(run: Run, begin: number, end: number): TourWords {
  const isLower = (pay: Float64Array) =>
    [begin, end].every(entry => pay[entry]! < pay[0]! * (1 - CLEAR));
  const lower = GROUP_IDS.filter(id => isLower(run.groups[id].pay));
  const paidLess = GROUP_IDS.every(id => isLower(run.groups[id].marketPay));
  const buysAsMuch = GROUP_IDS.filter(id => {
    const { pay } = run.groups[id];
    return [begin, end].every(entry => pay[entry]! >= pay[0]! * (1 - CLEAR));
  });
  const left = (id: (typeof GROUP_IDS)[number]) => {
    const people = run.people[nodeIndex(id)]!;
    return people[end]! / people[0]!;
  };
  const hardest = GROUP_IDS.reduce((most, id) => (left(id) < left(most) ? id : most));
  const without = (entry: number) =>
    run.people[nodeIndex('benefits')]![entry]! + run.people[nodeIndex('noIncome')]![entry]!;
  const half = GROUP_IDS.length / 2;
  const more = without(end) > without(0);
  if (more && paidLess && buysAsMuch.length > half) {
    return {
      head: 'It reaches everyone.',
      text: 'More people look for the same jobs, so all work pays less than it would have. But things cost less than they would have, too, so most pay buys about the same.',
      charts: ['averagePay'],
    };
  }
  if (!more || lower.length <= half || !DESK.some(id => id === hardest)) {
    return { head: '', text: '', charts: [] };
  }
  const all = lower.length === GROUP_IDS.length;
  return {
    head: all ? 'It reaches everyone.' : 'It spreads.',
    text: all
      ? 'Desk work was hit hardest. Now every kind of work pays less, because more people look for the same jobs.'
      : 'Desk work was hit hardest, but most kinds of work now pay less.',
    charts: ['averagePay'],
  };
}

export interface Tour {
  readonly step: number;
  /** The country that the story is about. */
  readonly place: string;
  readonly plan: TourPlan;
  readonly run: Run;
  readonly clock: StageClock;
  readonly onGuess: () => void;
  readonly onChoose: () => void;
  readonly onChange: () => void;
}

export const TourContext = createContext<Tour | null>(null);

/** Null outside the first visit. */
export function useTour(): Tour | null {
  return use(TourContext);
}
