/** What the world map can show while a world run plays, and how it is coloured. No React, so it can be tested. */
import { formatMoney, formatPeople, formatPercent } from '../app/format';
import { effectiveShares, GROUP_IDS, HARD_TO_RANK, yearCount } from '../contract';
import type { WorldMetricId, WorldRun } from '../contract';
import { mapRamp } from '../design/tokens';
import { sayLevel } from '../design/values';
import type { Steps } from './legend';
import { informalWords, jobsGone, jobsIn, shareGone } from './jobsGone';

/** Of many facts there is a share and a number: 9.3% of the jobs, or 2.3 million jobs. */
export type Form = 'share' | 'number';

export interface WorldFact {
  readonly id: string;
  /** Title of the legend and entry of its menu. */
  readonly name: string;
  /** Title of the list of the five countries with the most of it. It says what is ranked: a share or a number. */
  readonly listName: string;
  /** The series in the run behind it, for the (i). */
  readonly metric: WorldMetricId;
  /** The value of country `c` at entry `m`. Undefined when the run has no number. */
  readonly value: (world: WorldRun, c: number, m: number) => number | undefined;
  readonly format: (value: number) => string;
  /** Under the colours, where the name says the unit already and the space is narrow. */
  readonly onScale?: (value: number) => string;
  /** In the list, where the title says already which way it went. */
  readonly inList?: (value: number) => string;
  /** What the switch between share and number says for this form: a sign, and in full words for screen readers. */
  readonly sign?: string;
  readonly inWords?: string;
  /** The same fact as a number. Only a share has it. */
  readonly number?: WorldFact;
  /** The colour scale never ends below this, so that a small effect looks small. */
  readonly leastTop?: (world: WorldRun, skip: string | null) => number;
  /** Whether a country is hit enough for the list. */
  readonly isListed?: (world: WorldRun, c: number, m: number) => boolean;
  /** What counts and what doesn't, where the name leaves it open. For the legend and the (i). */
  readonly counted?: string;
  /** One more sentence on a country, under its number: on the map, on its card and in the (i). */
  readonly note?: (world: WorldRun, c: number, m: number) => string | undefined;
  /** The first colour goes far, and the other four share out the countries. See `quarterBreaks`. */
  readonly quarters?: boolean;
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

/** Dollars a year less than at the start. Below zero it grew. */
const gdpGone = (world: WorldRun, c: number, m: number) => {
  const start = at(world, 'gdp', c, 0);
  const now = at(world, 'gdp', c, m);
  return start === undefined || now === undefined ? undefined : start - now;
};

/** The rate is of everyone who works or looks for work, so the people behind it follow from those who work. */
const outOfWork = (world: WorldRun, c: number, m: number) => {
  const working = at(world, 'employed', c, m);
  const rate = at(world, 'unemploymentRate', c, m);
  return working === undefined || rate === undefined || rate >= 1
    ? undefined
    : (working * rate) / (1 - rate);
};

/** "2.0%" below "14.1%", so that a column lines up. */
const inColumn = (value: number) => `${(value * 100).toFixed(1)}%`;

/** Without those in informal work poorer countries would look spared, and nobody would believe the list. */
const JOBS_GONE = {
  metric: 'employed',
  counted: 'Jobs lost, minus new jobs. People who lost theirs and now do informal work count too.',
  note: (world, c, m) => informalWords(jobsIn(world, c, m)),
} satisfies Partial<WorldFact>;

/**
 * The map opens on jobs gone since the start, not on the unemployment rate, which falls when people give up looking
 * (DESIGN.md, The whole world, month by month).
 */
export const WORLD_FACTS: readonly WorldFact[] = [
  {
    id: 'shareGone',
    name: 'Share of jobs gone',
    listName: 'Largest share of jobs gone',
    sign: '%',
    inWords: 'Share of all jobs',
    ...JOBS_GONE,
    value: (world, c, m) => {
      const jobs = jobsIn(world, c, m);
      return jobs && jobs.start > 0 ? Math.max(0, shareGone(jobs)) : undefined;
    },
    format: value => formatPercent(value, 1),
    inList: inColumn,
    quarters: true,
    number: {
      id: 'jobsGone',
      name: 'Number of jobs gone',
      listName: 'Most jobs gone',
      sign: 'Number',
      inWords: 'Number of jobs',
      ...JOBS_GONE,
      value: (world, c, m) => {
        const jobs = jobsIn(world, c, m);
        return jobs && Math.max(0, jobsGone(jobs));
      },
      format: value => formatPeople(value),
    },
  },
  {
    id: 'unemployment',
    name: 'Share out of work',
    listName: 'Largest share out of work',
    sign: '%',
    inWords: 'Share of everyone who works or looks for work',
    metric: 'unemploymentRate',
    value: (world, c, m) => at(world, 'unemploymentRate', c, m),
    format: value => formatPercent(value, 1),
    inList: inColumn,
    number: {
      id: 'outOfWork',
      name: 'People out of work',
      listName: 'Most people out of work',
      sign: 'Number',
      inWords: 'Number of people',
      metric: 'unemploymentRate',
      value: outOfWork,
      format: value => formatPeople(value),
    },
  },
  {
    id: 'gdp',
    name: 'GDP since the start',
    listName: 'Largest share of GDP lost',
    sign: '%',
    inWords: 'Share of the GDP at the start',
    metric: 'gdp',
    value: (world, c, m) => {
      const share = change(world, 'gdp', c, m);
      return share === undefined ? undefined : -share;
    },
    format: value => signed(-value),
    number: {
      id: 'gdpLost',
      name: 'GDP since the start, in dollars',
      listName: 'Most GDP lost',
      sign: '$',
      inWords: 'Dollars a year',
      metric: 'gdp',
      value: gdpGone,
      format: value => (value < 0 ? `+${formatMoney(-value)}` : formatMoney(-value)),
      onScale: value => `${value < 0 ? '+' : ''}${formatPeople(-Number(value.toPrecision(2)))}`,
    },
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
const HIT_FROM = 0.001;
const fallAbroad = (world: WorldRun, c: number, m: number) => {
  const share = change(world, 'gdp', c, m);
  return share === undefined ? undefined : Math.max(0, -share);
};
/** The same countries are hit in both forms, so the sentence below the list holds for both. */
const isHitAbroad = (world: WorldRun, c: number, m: number) =>
  (fallAbroad(world, c, m) ?? 0) >= HIT_FROM;
const LEAST_FALL = 0.01;

export const ABROAD_FACT: WorldFact = {
  id: 'gdpAbroad',
  name: 'Economy (GDP), lower than without the shock',
  listName: 'Largest share of GDP lost elsewhere',
  sign: '%',
  inWords: 'Share of the GDP without the shock',
  metric: 'gdp',
  value: fallAbroad,
  leastTop: () => LEAST_FALL,
  isListed: isHitAbroad,
  format: value => (value < 0.0005 ? 'as before' : `${(value * 100).toFixed(1)}% lower`),
  inList: inColumn,
  number: {
    id: 'gdpLostAbroad',
    name: 'GDP in dollars, lower than without the shock',
    listName: 'Most GDP lost elsewhere',
    sign: '$',
    inWords: 'Dollars a year',
    metric: 'gdp',
    value: (world, c, m) => {
      const lost = gdpGone(world, c, m);
      return lost === undefined ? undefined : Math.max(0, lost);
    },
    // As for the share: 1% of the largest economy among the others.
    leastTop: (world, skip) =>
      LEAST_FALL *
      Math.max(
        0,
        ...world.countries.map((iso3, c) => (iso3 === skip ? 0 : (at(world, 'gdp', c, 0) ?? 0))),
      ),
    isListed: isHitAbroad,
    format: value => `${formatMoney(value)} lower`,
    inList: value => formatMoney(value),
  },
};

/**
 * Five steps fixed for the whole run, so a colour means the same in every month. The limits are taken from each
 * country's own highest value in the run, so that countries can still be told apart when the shock is at its worst.
 */
/**
 * The limits for the share of jobs gone, from the value that a quarter, half and three quarters of the countries reach at most.
 * So about a quarter has each of the last four colours when the shock is at its worst, also where every country lost between
 * 34 and 54%, which equal steps from zero paint alike. The first colour goes up to half of the lowest quarter, or the map would
 * stand still for most of the run. Countries that are nearly alike stay so: the limits are at least a twentieth apart.
 */
export function quarterBreaks([low, middle, high]: readonly [number, number, number]): number[] {
  const whole = (value: number) => Number(value.toFixed(value < 0.0995 ? 3 : 2));
  const centre = Math.max(0.004, whole(middle));
  const apart = Math.max(centre < 0.0995 ? 0.001 : 0.01, whole(centre / 20));
  const second = Math.min(whole(low), whole(centre - apart));
  const last = Math.max(whole(high), whole(centre + apart));
  // Below this two limits would show the same number.
  const from = Math.max(0.002, second);
  return [Number((from / 2).toPrecision(1)), from, centre, last];
}

/**
 * The same limits as round numbers, 100,000 for 149,000: as few digits as keep all of them apart, between
 * the lowest and the highest value.
 */
export function rounded(breaks: readonly number[], lowest: number, highest: number): number[] {
  for (const digits of [1, 2, 3]) {
    const round = breaks.map(value => Number(value.toPrecision(digits)));
    const all = [lowest, ...round, highest];
    if (all.every((value, index) => index === 0 || value > all[index - 1]!)) {
      return round;
    }
  }
  return [...breaks];
}

/**
 * How far a quarter, half and three quarters of the countries go, against what was drawn for the world: every lost job takes others
 * with it, and no country has the average mix of jobs. In the scenarios on offer each comes within a fifth of the run.
 */
const OF_DRAWN = [1, 1.2, 1.4] as const;
/** Where new jobs make up for all losses on paper, some countries still lose this part of them. */
const LEAST_OF_LOST = 0.2;

/** The largest share of the world's jobs that will be gone, by the job losses and new jobs that were drawn. */
function drawnMost({ total }: WorldRun): number {
  const people = GROUP_IDS.map((_, group) => total.people[group]?.[0] ?? 0);
  const everyone = people.reduce((sum, count) => sum + count, 0);
  if (everyone === 0) {
    return 0;
  }
  const inYear = (which: 'lost' | 'created') => {
    const shares = GROUP_IDS.map(id => effectiveShares(total.scenario, id, which));
    return (year: number) =>
      shares.reduce((sum, share, group) => sum + (share[year] ?? 0) * people[group]!, 0) / everyone;
  };
  const [lostIn, createdIn] = [inYear('lost'), inYear('created')];
  let [lost, gone, most] = [0, 0, 0];
  for (let year = 0; year < yearCount(total.scenario); year += 1) {
    lost += lostIn(year);
    gone += lostIn(year) - createdIn(year);
    most = Math.max(most, gone);
  }
  return Math.max(most, LEAST_OF_LOST * lost);
}

/**
 * The scale of the share of jobs gone before the run is worked out to its end. The highest value so far would make every colour
 * mean something else with each part. Nobody knows the highest country yet, so the last colour is open.
 */
export function stepsAhead(world: WorldRun): Steps {
  const most = drawnMost(world);
  const breaks = quarterBreaks([OF_DRAWN[0] * most, OF_DRAWN[1] * most, OF_DRAWN[2] * most]);
  return { breaks, lowest: 0, highest: breaks[3]!, isOpen: true };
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
  const leastTop = fact.leastTop?.(world, skip);
  if (leastTop !== undefined && highest < leastTop) {
    const from = Math.min(lowest, 0);
    const step = (leastTop - from) / mapRamp.length;
    return { breaks: [1, 2, 3, 4].map(k => from + k * step), lowest: from, highest: leastTop };
  }
  if (fact.quarters) {
    // Who lost nothing that shows is no quarter of anything.
    const hit = moved.filter(({ peak }) => peak >= LEAST_SHOWN);
    const reach = (part: number) => hit[Math.floor(part * hit.length)]?.peak ?? 0;
    const breaks = quarterBreaks([reach(0.25), reach(0.5), reach(0.75)]);
    return { breaks, lowest: Math.min(lowest, 0), highest: Math.max(highest, breaks[3]!) };
  }
  const fifths = [1, 2, 3, 4].map(
    k => moved[Math.floor((k * moved.length) / mapRamp.length)]?.peak ?? highest,
  );
  return { breaks: rounded(fifths, lowest, highest), lowest, highest };
}

/** "0.1%" */
const LEAST_SHOWN = 0.0005;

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

/** The fact in the form asked for. One that has only one form stays as it is. */
export const inForm = (fact: WorldFact, form: Form): WorldFact =>
  form === 'number' ? (fact.number ?? fact) : fact;

/**
 * The countries with the most of the fact at one entry, most first. Small countries are left out. The list beside the map ranks
 * by the month whose numbers it shows, or a lower number could stand above a higher one.
 */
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
      return large && value !== undefined && value > 0 && (fact.isListed?.(world, c, m) ?? true)
        ? [{ iso3, value }]
        : [];
    })
    .sort((a, b) => b.value - a.value || a.iso3.localeCompare(b.iso3))
    .slice(0, count);
}
