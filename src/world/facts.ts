/** What the world map can show while a world run plays, and how it is coloured. No React, so it can be tested. */
import { formatPeople, formatPercent } from '../app/format';
import { HARD_TO_RANK } from '../contract';
import type { WorldMetricId, WorldRun } from '../contract';
import { mapRamp } from '../design/tokens';
import { sayLevel } from '../design/values';

export interface WorldFact {
  readonly id: string;
  /** Title of the legend and entry of its menu. */
  readonly name: string;
  /** Title of the list of the five countries with the most of it. */
  readonly listName: string;
  /** The series in the run behind it, for the (i). */
  readonly metric: WorldMetricId;
  /** The value of country `c` at entry `m`. Undefined when the run has no number. */
  readonly value: (world: WorldRun, c: number, m: number) => number | undefined;
  readonly format: (value: number) => string;
  /** A second figure in the list, such as the number behind a share. */
  readonly second?: (world: WorldRun, c: number, m: number) => string | undefined;
  /** The colour scale never ends below this, so that a small effect looks small. */
  readonly leastTop?: number;
  /** Countries below this stay out of the list. */
  readonly listFrom?: number;
  /** Round, equal steps instead of a fifth of the countries in each colour. */
  readonly roundSteps?: boolean;
}

const at = (world: WorldRun, metric: WorldMetricId, c: number, m: number): number | undefined => {
  const months = world.total.months;
  const value = world.series[metric][c * (months + 1) + m];
  return value === undefined || !Number.isFinite(value) ? undefined : value;
};

/** Change against the start of the run, as a share: -0.03 is 3% lower. */
const change = (world: WorldRun, metric: WorldMetricId, c: number, m: number) => {
  const start = at(world, metric, c, 0);
  const now = at(world, metric, c, m);
  return start === undefined || now === undefined || start === 0 ? undefined : now / start - 1;
};

const signed = (share: number) =>
  Math.abs(share) < 0.0005
    ? 'as before'
    : `${share < 0 ? '−' : '+'}${formatPercent(Math.abs(share), 1)}`;

/**
 * The map opens on jobs lost since the start, not on the unemployment rate, which falls when people give up looking
 * (DESIGN.md, The whole world, month by month).
 */
export const WORLD_FACTS: readonly WorldFact[] = [
  {
    id: 'shareLost',
    name: 'Share of jobs lost',
    listName: 'Most jobs lost',
    metric: 'employed',
    value: (world, c, m) => {
      const start = at(world, 'employed', c, 0);
      const now = at(world, 'employed', c, m);
      return start === undefined || now === undefined || start <= 0
        ? undefined
        : Math.max(0, 1 - now / start);
    },
    format: value => formatPercent(value, 1),
    roundSteps: true,
    second: (world, c, m) => {
      const start = at(world, 'employed', c, 0);
      const now = at(world, 'employed', c, m);
      return start === undefined || now === undefined
        ? undefined
        : `${formatPeople(Math.max(0, start - now))} jobs`;
    },
  },
  {
    id: 'jobsLost',
    name: 'Jobs lost since the start',
    listName: 'Most jobs lost',
    metric: 'employed',
    value: (world, c, m) => {
      const start = at(world, 'employed', c, 0);
      const now = at(world, 'employed', c, m);
      return start === undefined || now === undefined ? undefined : Math.max(0, start - now);
    },
    format: value => formatPeople(value),
  },
  {
    id: 'unemployment',
    name: 'Out of work',
    listName: 'Most out of work',
    metric: 'unemploymentRate',
    value: (world, c, m) => at(world, 'unemploymentRate', c, m),
    format: value => formatPercent(value, 1),
  },
  {
    id: 'gdp',
    name: 'GDP since the start',
    listName: 'GDP fell most',
    metric: 'gdp',
    value: (world, c, m) => {
      const share = change(world, 'gdp', c, m);
      return share === undefined ? undefined : -share;
    },
    format: value => signed(-value),
  },
  {
    id: 'pay',
    name: 'Average pay since the start',
    listName: 'Pay fell most',
    metric: 'averagePay',
    value: (world, c, m) => {
      const share = change(world, 'averagePay', c, m);
      return share === undefined ? undefined : -share;
    },
    format: value => signed(-value),
  },
  {
    id: 'resentment',
    name: 'Resentment',
    listName: 'Most resentment',
    metric: 'resentment',
    value: (world, c, m) => at(world, 'resentment', c, m),
    format: value => sayLevel(value),
  },
];

/**
 * What a shock in one country does to the others: GDP against the run without the shock, whose level is the start
 * (DESIGN.md, What it does to other countries).
 */
export const ABROAD_FACT: WorldFact = {
  id: 'gdpAbroad',
  name: 'Economy (GDP), lower than without the shock',
  listName: 'Hit most elsewhere',
  metric: 'gdp',
  value: (world, c, m) => {
    const share = change(world, 'gdp', c, m);
    return share === undefined ? undefined : Math.max(0, -share);
  },
  leastTop: 0.01,
  listFrom: 0.001,
  format: value => (value < 0.0005 ? 'as before' : `${(value * 100).toFixed(1)}% lower`),
};

export interface Steps {
  /** The four values between the five colours. */
  readonly breaks: readonly number[];
  readonly lowest: number;
  readonly highest: number;
}

/**
 * Five steps fixed for the whole run, so a colour means the same in every month. The limits are taken from each
 * country's own highest value in the run, so that countries can still be told apart when the shock is at its worst.
 */
/**
 * Equal round steps from zero for the share of jobs lost (UX, task 313): the step is the largest of 1, 2, 3, 4 or 5 x 10^k
 * with 4 x step below the highest value of a country with at least a million workers. The data has two humps, poorer
 * countries near 1%, richer ones at 12 to 15%, so a fifth of the countries in each colour paints the rich alike.
 */
export function roundBreaks(highestLarge: number): number[] {
  if (!(highestLarge > 0)) {
    return [0, 0, 0, 0];
  }
  let step = 0;
  for (let power = -5; power <= 0; power += 1) {
    for (const first of [1, 2, 3, 4, 5]) {
      const size = first * 10 ** power;
      if (4 * size < highestLarge - 1e-12) {
        step = Math.max(step, size);
      }
    }
  }
  return [1, 2, 3, 4].map(k => Math.round(k * step * 1e9) / 1e9);
}

export function stepsFor(world: WorldRun, fact: WorldFact, skip: string | null = null): Steps {
  const peaks: { readonly peak: number; readonly workers: number }[] = [];
  let lowest = Infinity;
  for (let c = 0; c < world.countries.length; c += 1) {
    // Sources that disagree too much don't set the scale: the most eye-catching country must not be the least trusted one.
    if (world.countries[c] === skip || HARD_TO_RANK.includes(world.countries[c]!)) {
      continue;
    }
    let peak = -Infinity;
    for (let m = 0; m <= world.total.months; m += 1) {
      const value = fact.value(world, c, m);
      if (value !== undefined) {
        peak = Math.max(peak, value);
        lowest = Math.min(lowest, value);
      }
    }
    if (Number.isFinite(peak)) {
      peaks.push({ peak, workers: at(world, 'employed', c, 0) ?? 0 });
    }
  }
  if (peaks.length === 0) {
    return { breaks: [0, 0, 0, 0], lowest: 0, highest: 0 };
  }
  // Countries that never moved stay in the first colour and don't pull the limits down.
  const moved = peaks.filter(({ peak }) => peak > lowest).sort((a, b) => a.peak - b.peak);
  const highest = moved[moved.length - 1]?.peak ?? lowest;
  if (fact.leastTop !== undefined && highest < fact.leastTop) {
    const from = Math.min(lowest, 0);
    const step = (fact.leastTop - from) / mapRamp.length;
    return { breaks: [1, 2, 3, 4].map(k => from + k * step), lowest: from, highest: fact.leastTop };
  }
  if (fact.roundSteps) {
    const large = peaks.filter(({ workers }) => workers >= LIST_FROM_WORKERS);
    const top = Math.max(0, ...large.map(({ peak }) => peak));
    return { breaks: roundBreaks(top), lowest: Math.min(lowest, 0), highest };
  }
  return {
    breaks: [1, 2, 3, 4].map(
      k => moved[Math.floor((k * moved.length) / mapRamp.length)]?.peak ?? highest,
    ),
    lowest,
    highest,
  };
}

export const stepOf = (value: number, { breaks, lowest, highest }: Steps) =>
  highest > lowest ? breaks.filter(limit => value >= limit).length : 0;

/** The colour of every country at one entry. */
export function paintsAt(world: WorldRun, fact: WorldFact, steps: Steps, m: number) {
  const paints = new Map<string, { colour: string; estimated: boolean }>();
  world.countries.forEach((iso3, c) => {
    const value = fact.value(world, c, m);
    if (value !== undefined) {
      paints.set(iso3, {
        colour: mapRamp[stepOf(value, steps)]!,
        estimated: HARD_TO_RANK.includes(iso3),
      });
    }
  });
  return paints;
}

/** Countries in unrest at one entry, from the periods of each country's own run inside the world. */
export function unrestAt(world: WorldRun, m: number): ReadonlySet<string> {
  const found = new Set<string>();
  world.countries.forEach((iso3, c) => {
    if (world.unrest[c]?.some(({ from, to }) => m >= from && m <= to)) {
      found.add(iso3);
    }
  });
  return found;
}

/** Countries with fewer working people than this are left out of the list, where a few lost jobs make a large share. */
export const LIST_FROM_WORKERS = 1_000_000;

/** The countries with the most of the fact at one entry, most first. Small countries are left out. */
/**
 * The list beside the map: the order of the month the list waits for (January while playing), the numbers of the month
 * on the date, so two pupils never read two numbers for one month (tester, task 313).
 */
export function listAt(
  world: WorldRun,
  fact: WorldFact,
  order: number,
  shown: number,
  count = 5,
  skip: string | null = null,
) {
  return mostAt(world, fact, order, count, skip).map(({ iso3, value }) => ({
    iso3,
    value: fact.value(world, world.countries.indexOf(iso3), shown) ?? value,
  }));
}

export function mostAt(
  world: WorldRun,
  fact: WorldFact,
  m: number,
  count = 5,
  skip: string | null = null,
) {
  return world.countries
    .flatMap((iso3, c) => {
      // Their place hangs on which publisher we believe (src/contract/ranking.ts); they stay on the map.
      if (iso3 === skip || HARD_TO_RANK.includes(iso3)) {
        return [];
      }
      const value = fact.value(world, c, m);
      const large = (at(world, 'employed', c, 0) ?? 0) >= LIST_FROM_WORKERS;
      return large && value !== undefined && value > 0 && value >= (fact.listFrom ?? 0)
        ? [{ iso3, value }]
        : [];
    })
    .sort((a, b) => b.value - a.value || a.iso3.localeCompare(b.iso3))
    .slice(0, count);
}
