/** What the closer look shows, worked out from a run. No screen, no React, so it can be tested on its own. */
import { formatMoney } from '../app/format';
import { causesAt, POLICIES, WORLD } from '../contract';
import { sectorShortName } from '../design/sectorNames';
import { mostOf } from '../design/values/most';
import type { MetricId, Run, Series } from '../contract';

/** How much one coin is worth: 1, 2 or 5 times a power of ten, so that the larger side has at most 140 coins. */
export function coinValue(largest: number): number {
  if (!(largest > 0)) {
    return 1;
  }
  let power = 10 ** Math.floor(Math.log10(largest / 140));
  for (;;) {
    for (const step of [1, 2, 5]) {
      if (largest / (power * step) <= 140) {
        return power * step;
      }
    }
    power *= 10;
  }
}

/** Whole numbers in proportion to `parts` that add up to exactly `total`, by the largest remainders. */
export function shareOut(parts: readonly number[], total: number): number[] {
  const sum = parts.reduce((all, part) => all + Math.max(0, part), 0);
  if (sum <= 0 || total <= 0) {
    return parts.map(() => 0);
  }
  const exact = parts.map(part => (Math.max(0, part) / sum) * total);
  const whole = exact.map(Math.floor);
  let missing = total - whole.reduce((all, part) => all + part, 0);
  const order = exact
    .map((value, index) => ({ index, rest: value - Math.floor(value) }))
    .sort((a, b) => b.rest - a.rest || a.index - b.index);
  for (const { index } of order) {
    if (missing <= 0) {
      break;
    }
    whole[index]! += 1;
    missing -= 1;
  }
  return whole;
}

export interface CoinRow {
  readonly id: string;
  readonly name: string;
  /** The series behind it, for the (i). */
  readonly metric: MetricId;
  readonly coins: number;
  /** Coins of tax that no longer come in, compared with the same country without the shock. */
  readonly lost: number;
  readonly kind: 'full' | 'borrowed';
}

export interface Budget {
  readonly coin: number;
  readonly comesIn: readonly CoinRow[];
  readonly goesOut: readonly CoinRow[];
  /** Coins on each side. Both sides always have the same. */
  readonly coins: number;
}

const INCOME = [
  ['taxOnPay', 'Tax on pay'],
  ['taxOnSpending', 'Tax on spending'],
  ['taxOnProfits', 'Tax on companies'],
  ['otherStateIncome', 'Other income'],
] as const;

const SPENDING = [
  ['welfareCost', 'Benefits'],
  ['healthCost', 'Health'],
  ['policingCost', 'Police and prisons'],
  ['interestCost', 'Interest'],
  ['otherStateSpending', 'Everything else'],
  // What an answer from "What could be done?" costs. Shown only in a run that has one.
  ['policyCost', 'The answer chosen'],
] as const;

const at = (series: Series, entry: number) => series.values[entry] ?? 0;
const sumAt = (run: Run, ids: readonly MetricId[], entry: number) =>
  ids.reduce((all, id) => all + at(run.metrics[id], entry), 0);

/** One coin value for the whole run, so that coins never change their worth while it plays. */
export function coinFor(run: Run): number {
  let largest = 0;
  for (let entry = 0; entry <= run.months; entry += 1) {
    const income = sumAt(
      run,
      INCOME.map(([id]) => id),
      entry,
    );
    const spending = sumAt(
      run,
      SPENDING.map(([id]) => id),
      entry,
    );
    largest = Math.max(largest, income, spending);
  }
  return coinValue(largest);
}

/** The state's money in a month as two sides of coins that always have the same number. */
export function budgetAt(run: Run, entry: number, coin: number): Budget {
  const income = INCOME.map(([id]) => Math.max(0, at(run.metrics[id], entry)));
  const spending = SPENDING.map(([id]) => Math.max(0, at(run.metrics[id], entry)));
  const totalIn = income.reduce((a, b) => a + b, 0);
  const totalOut = spending.reduce((a, b) => a + b, 0);
  const borrowed = Math.max(0, totalOut - totalIn);
  const leftOver = Math.max(0, totalIn - totalOut);
  const coins = Math.round(Math.max(totalIn, totalOut) / coin);
  const inCoins = shareOut([...income, borrowed], coins);
  const outCoins = shareOut([...spending, leftOver], coins);
  const comesIn: CoinRow[] = INCOME.map(([id, name], k) => {
    const before = Math.round(Math.max(0, run.metrics[id].baseline) / coin);
    return {
      id,
      name,
      metric: id,
      coins: inCoins[k]!,
      lost: Math.max(0, before - inCoins[k]!),
      kind: 'full',
    };
  });
  comesIn.push({
    id: 'borrowed',
    name: 'Borrowed',
    metric: 'budgetBalance',
    coins: inCoins[INCOME.length]!,
    lost: 0,
    kind: 'borrowed',
  });
  const answer = POLICIES.find(({ id }) => id === run.scenario.policy);
  const goesOut: CoinRow[] = SPENDING.map(([id, name], k) => ({
    id,
    name: id === 'policyCost' && answer ? answer.name : name,
    metric: id,
    coins: outCoins[k]!,
    lost: 0,
    kind: 'full' as const,
  })).filter(
    ({ id }) => id !== 'policyCost' || run.metrics.policyCost.values.some(value => value > 0),
  );
  if (leftOver > 0) {
    goesOut.push({
      id: 'leftOver',
      name: 'Left over',
      metric: 'budgetBalance',
      coins: outCoins[SPENDING.length]!,
      lost: 0,
      kind: 'full',
    });
  }
  return { coin, comesIn, goesOut, coins };
}

/** The value at the start, or 1 where there was nothing, so that a share never divides by zero. */
const startOf = (values: Float64Array) => {
  const first = values[0] ?? 0;
  return first === 0 ? 1 : first;
};

/** Kinds of business where someone works at the start. Without anyone there is nothing to lose, and no share to show. */
const peopled = (run: Run) => run.sectors.filter(({ people }) => (people[0] ?? 0) > 0);

export const sectorName = (id: string) => sectorShortName[id] ?? id;

/** Keys for rows of identical coins, so that a coin keeps its element while the row grows and shrinks. */
export const COIN_KEYS: readonly string[] = Array.from({ length: 1000 }, (_, k) => `coin${k}`);

/** What the list of businesses shows: one at a time, or its bars would need a legend. */
export type Shown = 'jobs' | 'sales';

export interface SectorAt {
  readonly id: string;
  /** Sales and jobs against the start, 1 = as before. */
  readonly sales: number;
  readonly jobs: number;
  /** Sales of its cheap and its dear places, each against their own start. */
  readonly tiers?: { readonly cheap: number; readonly dear: number };
}

export function sectorsAt(run: Run, entry: number): SectorAt[] {
  return peopled(run).map(({ id, sales, people, tiers }) => ({
    id,
    sales: (sales[entry] ?? 0) / startOf(sales),
    jobs: (people[entry] ?? 0) / startOf(people),
    ...(tiers && {
      tiers: { cheap: tiers.basic.values[entry] ?? 1, dear: tiers.higher.values[entry] ?? 1 },
    }),
  }));
}

/**
 * The largest fall first, in jobs or in sales (DESIGN.md, Business). Ties keep the order of the taxonomy, so that nothing swaps
 * places for nothing.
 */
export function hardestFirst(run: Run, entry: number, by: Shown = 'jobs'): string[] {
  return sectorsAt(run, entry)
    .map((sector, index) => ({ ...sector, index }))
    .sort((a, b) => a[by] - b[by] || a.index - b.index)
    .map(({ id }) => id);
}

/**
 * The kind of business to name as hit hardest, only if it lost at least a tenth more of its jobs than the next five do
 * on average. Otherwise a name would claim a difference the model doesn't have.
 */
export function hardestNamed(run: Run, entry: number): string | undefined {
  const lost = new Map(sectorsAt(run, entry).map(({ id, jobs }) => [id, 1 - jobs]));
  const [first, ...rest] = hardestFirst(run, entry);
  const next = rest.slice(0, 5).map(id => lost.get(id) ?? 0);
  const top = first === undefined ? 0 : (lost.get(first) ?? 0);
  const average = next.reduce((sum, value) => sum + value, 0) / Math.max(1, next.length);
  return first !== undefined && top > 0 && top >= average * 1.1 ? first : undefined;
}

/** The most a kind of business reaches in the whole run, as times its start, so that the starts of all bars line up. */
export const mostOfStart = (run: Run, of: Shown): number =>
  Math.max(
    1,
    ...peopled(run).flatMap(({ sales, people, tiers }) => {
      const values = of === 'jobs' ? people : sales;
      return [
        mostOf([values], startOf(values)),
        ...(tiers ? [mostOf([tiers.basic.values, tiers.higher.values], 1)] : []),
      ];
    }),
  );

/** Of 100 coins, each 1% of all that is earned, those that go to each fifth, poorest first. */
export function fifthCoins(run: Run, entry: number): number[] {
  return shareOut(
    run.fifths.map(fifth => fifth[entry] ?? 0),
    100,
  );
}

/** "The highest 20% earn 8 times as much as the lowest 20%." */
export function inequalityWords(run: Run, entry: number, verb: 'earn' | 'spend' = 'earn'): string {
  const lowest = run.fifths[0]?.[entry] ?? 0;
  const highest = run.fifths[4]?.[entry] ?? 0;
  if (!(lowest > 0)) {
    return `The lowest 20% ${verb} almost nothing.`;
  }
  const times = highest / lowest;
  const words = times < 10 ? times.toFixed(1).replace(/\.0$/, '') : String(Math.round(times));
  return `The highest 20% ${verb} ${words} times as much as the lowest 20%.`;
}

/** A fixed shuffled order of 0..count-1, so that the same houses and windows go dark in every run. */
export function shuffled(count: number, seed = 7): number[] {
  const order = Array.from({ length: count }, (_, k) => k);
  let state = seed >>> 0;
  const next = () => {
    // A small linear congruential generator: the order only has to look scattered.
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
  for (let k = count - 1; k > 0; k -= 1) {
    const j = Math.floor(next() * (k + 1));
    [order[k], order[j]] = [order[j]!, order[k]!];
  }
  return order;
}

/** A share as one of 100, never below what is really there: 0.4% shows as 0, 0.6% as 1. */
export const ofHundred = (share: number) => Math.min(100, Math.max(0, Math.round(share * 100)));

export type ViewId = 'business' | 'state' | 'homes' | 'society';

/** The series whose largest cause the sentence of a view names, and how its move reads. */
const LEAD: Readonly<Record<ViewId, { metric: MetricId; worse: string; better: string }>> = {
  business: { metric: 'gdp', worse: 'Business shrinks', better: 'Business grows' },
  state: {
    metric: 'budgetBalance',
    worse: 'The state is shorter of money',
    better: 'The state has more to spend',
  },
  homes: {
    metric: 'mortgageDefaults',
    worse: 'More home loans go unpaid',
    better: 'Fewer home loans go unpaid',
  },
  society: { metric: 'resentment', worse: 'Resentment grows', better: 'Resentment eases' },
};

const lower = (name: string) => name.charAt(0).toLowerCase() + name.slice(1);

/**
 * One plain sentence on why the view moves. It holds no number, so it only changes when the main cause or the direction does.
 * `hardest` is the name of the hardest hit kind of business, for the business view.
 */
export function reasonFor(view: ViewId, run: Run, entry: number, hardest?: string): string {
  const { metric, worse, better } = LEAD[view];
  const series = run.metrics[metric];
  const [main] = causesAt(series, entry);
  const change = at(series, entry) - series.baseline;
  const info = run.metrics[metric];
  if (!main || Math.abs(change) <= Math.abs(info.baseline) * 1e-4 + 1e-12) {
    return Object.values(run.scenario.groups).some(({ lost, created }) =>
      [...lost, ...created].some(share => share > 0),
    )
      ? 'Nothing has changed here yet.'
      : 'No jobs are lost or created in these curves.';
  }
  const bad = metric === 'mortgageDefaults' || metric === 'resentment' ? change > 0 : change < 0;
  // The whole world has many states.
  const isWorld = run.scenario.where === WORLD;
  const reason = isWorld
    ? lower(main.name).replace(/^the state (\w+)s\b/, view === 'state' ? 'they $1' : 'states $1')
    : lower(main.name);
  if (view === 'state' && bad) {
    // A rounded amount, so that the sentence doesn't change every month.
    const amount = formatMoney(Number(Math.abs(change).toPrecision(1)));
    const now = at(series, entry);
    return now < 0
      ? `${isWorld ? 'All states together borrow' : 'The state borrows'} about ${amount} more a year, mostly because ${reason}.`
      : `${isWorld ? 'All states together have' : 'The state has'} about ${amount} less a year, mostly because ${reason}.`;
  }
  const says = bad ? worse : better;
  const head = `${isWorld && view === 'state' ? 'All states together have more to spend' : says}, mostly because ${reason}.`;
  return view === 'business' && hardest && bad ? `Hit hardest: ${lower(hardest)}. ${head}` : head;
}

/** Rows a kind of business takes in the list: its own, and one each for its cheap and its dear places where they are told apart. */
export const rowsOf = ({ tiers }: Pick<SectorAt, 'tiers'>) => (tiers ? 3 : 1);

/**
 * Where each kind of business stands in the list, in this order: down one column on a phone and a tablet, else down two of about the
 * same length. A kind and its cheap and dear places never part.
 */
export function businessPlaces(
  kinds: readonly { readonly id: string; readonly rows: number }[],
  inOne: boolean,
): { rows: number; at: ReadonlyMap<string, { column: number; row: number }> } {
  const all = Math.max(
    1,
    kinds.reduce((sum, kind) => sum + kind.rows, 0),
  );
  for (let rows = inOne ? all : Math.ceil(all / 2); ; rows += 1) {
    const at = new Map<string, { column: number; row: number }>();
    let [column, row] = [0, 0];
    for (const kind of kinds) {
      if (row + kind.rows > rows) {
        [column, row] = [column + 1, 0];
      }
      at.set(kind.id, { column, row });
      row += kind.rows;
    }
    if (column < 2) {
      // One row to spare beside each other, so that the list keeps its height when the order changes.
      return { rows: inOne ? rows : Math.max(rows, Math.ceil(all / 2) + 1), at };
    }
  }
}
