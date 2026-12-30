/**
 * How well the model does in real crises, by the rules of docs/model/bench/score.md, which were written down before the first
 * result. Pure: it takes the comparisons that src/engine/compare.ts makes and gives back numbers.
 */
import type { ComparedFigure, ComparedId, CrisisComparison, IndicatorId } from '../../contract';
import { random } from '../random';

/** One figure of one crisis, all as changes from the first year to the last, as shares. */
export interface Scored {
  readonly crisis: string;
  readonly id: ComparedId;
  readonly fitted: boolean;
  readonly real: number;
  readonly model: number;
  /** The run in which companies go on producing. Shown, never scored. */
  readonly kept: number;
  /** Everything falls as jobs fall. */
  readonly asJobs: number;
  /** The largest difference between our record and a second source. Absent where there is none. */
  readonly apart?: number;
}

const RECORD: Readonly<Partial<Record<ComparedId, IndicatorId>>> = {
  unemployment: 'unemployment_rate',
  longUnemployment: 'long_term_unemployed_share',
  consumption: 'household_consumption',
  investment: 'investment',
  tax: 'tax_revenue',
};

/** Every figure with a real record. `secondsOf` gives what each second source says of it, in the terms of the figure. */
export function scoredOf(
  crises: readonly CrisisComparison[],
  secondsOf: (figure: ComparedFigure, crisis: CrisisComparison) => readonly number[],
): Scored[] {
  return crises.flatMap(crisis =>
    crisis.figures.flatMap((figure): Scored[] => {
      const { id, kind, real, model, modelOutputKept, fitted, records } = figure;
      const own = RECORD[id];
      const before = records.find(one => one.indicator === own && one.year === crisis.from)?.value;
      if (real === undefined || (kind === 'level' && before === undefined)) {
        return [];
      }
      const start = kind === 'level' ? before! : 0;
      const seconds = secondsOf(figure, crisis).map(value => Math.abs(value - real));
      return [
        {
          crisis: crisis.iso3,
          id,
          fitted,
          real: real - start,
          model: model - start,
          kept: modelOutputKept - start,
          asJobs: asJobsFall(id, crisis.jobs, before),
          ...(seconds.length > 0 && { apart: Math.max(...seconds) }),
        },
      ];
    }),
  );
}

function asJobsFall(id: ComparedId, jobs: number, before = 0): number {
  switch (id) {
    case 'gdp':
      return jobs;
    case 'unemployment':
      return -jobs * (1 - before);
    case 'consumption':
    case 'investment':
    case 'tax':
      return jobs * before;
    default:
      return 0;
  }
}

/** The usual size of a change, by kind of figure. */
function sizesOf(rows: readonly Scored[]): Map<ComparedId, number> {
  const all = new Map<ComparedId, number[]>();
  for (const { id, real } of rows) {
    all.set(id, [...(all.get(id) ?? []), Math.abs(real)]);
  }
  return new Map([...all].map(([id, values]) => [id, mean(values)]));
}

const mean = (values: readonly number[]): number =>
  values.reduce((sum, value) => sum + value, 0) / values.length;

/** Q2: the mean miss, each against the usual size of its kind of figure. */
export function missOf(
  rows: readonly Scored[],
  of: (row: Scored) => number,
  sizes = sizesOf(rows),
): number {
  return mean(rows.map(row => Math.abs(of(row) - row.real) / sizes.get(row.id)!));
}

/** Q1: how many went the right way, of those whose real direction is known. */
export function directionsOf(
  rows: readonly Scored[],
  of: (row: Scored) => number,
): { right: number; of: number } {
  const known = rows.filter(({ real, apart = 0 }) => real !== 0 && Math.abs(real) >= apart);
  const right = known.filter(row => {
    const said = of(row);
    return Math.abs(said) >= Math.abs(row.real) / 100 && Math.sign(said) === Math.sign(row.real);
  });
  return { right: right.length, of: known.length };
}

export interface Against {
  /** The miss of the guess. */
  readonly guess: number;
  /** The model's miss less that of the guess: below 0 the model is better. */
  readonly difference: number;
  /** 95% range of the difference, whole crises drawn again. */
  readonly low: number;
  readonly high: number;
  /** The poorest difference when one crisis is left out. */
  readonly poorestWithoutOne: number;
  /** Q4: the range leaves out 0 and no single crisis carries it. */
  readonly better: boolean;
}

const DRAWN_AGAIN = 10_000;

/** Q3 and Q4. */
export function against(rows: readonly Scored[], guess: (row: Scored) => number): Against {
  const model = (row: Scored): number => row.model;
  const sizes = sizesOf(rows);
  const gap = (some: readonly Scored[], by = sizes): number =>
    missOf(some, model, by) - missOf(some, guess, by);
  const crises = [...new Set(rows.map(({ crisis }) => crisis))];
  const byCrisis = crises.map(crisis => {
    const own = rows.filter(row => row.crisis === crisis);
    return { count: own.length, sum: gap(own) * own.length };
  });
  const next = random(2026);
  const drawn = Float64Array.from({ length: DRAWN_AGAIN }, () => {
    const some = crises.map(() => byCrisis[Math.floor(next() * crises.length)]!);
    const count = some.reduce((all, one) => all + one.count, 0);
    return some.reduce((all, one) => all + one.sum, 0) / count;
  }).sort();
  const [low, high] = [drawn[DRAWN_AGAIN * 0.025]!, drawn[DRAWN_AGAIN * 0.975 - 1]!];
  const without = crises.map(crisis => {
    const rest = rows.filter(row => row.crisis !== crisis);
    return gap(rest, sizesOf(rest));
  });
  const poorestWithoutOne = Math.max(...without);
  return {
    guess: missOf(rows, guess, sizes),
    difference: gap(rows),
    low,
    high,
    poorestWithoutOne,
    better: high < 0 && poorestWithoutOne < 0,
  };
}

/** Q5: whether the model's own 95% range holds the real change. `drawn` gives the model's changes over all draws. */
export function heldOf(
  rows: readonly Scored[],
  drawn: (row: Scored) => readonly number[],
): { held: number; of: number; width: number; score: number } {
  const sizes = sizesOf(rows);
  const usualApart = (id: ComparedId): number => {
    const own = rows.flatMap(row => (row.id === id && row.apart !== undefined ? [row.apart] : []));
    const sorted = own.toSorted((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)] ?? 0;
  };
  const each = rows.map(row => {
    const sorted = drawn(row).toSorted((a, b) => a - b);
    const outside = Math.round(sorted.length * 0.025);
    const more = row.apart ?? usualApart(row.id);
    const [low, high] = [sorted[outside]! - more, sorted[sorted.length - 1 - outside]! + more];
    const missed = Math.max(0, low - row.real, row.real - high);
    const size = sizes.get(row.id)!;
    return {
      held: missed === 0,
      width: (high - low) / size,
      score: (high - low + 40 * missed) / size,
    };
  });
  return {
    held: each.filter(({ held }) => held).length,
    of: rows.length,
    width: mean(each.map(({ width }) => width)),
    score: mean(each.map(({ score }) => score)),
  };
}

export const NOTHING = (): number => 0;
export const AS_JOBS = (row: Scored): number => row.asJobs;

const percent = (share: number): string => `${Math.round(100 * share)}%`;

/** What is said in public, word for word as score.md fixed it. */
export function sentenceOf(
  rows: readonly Scored[],
  held?: { readonly held: number; readonly of: number },
): string {
  const model = (row: Scored): number => row.model;
  const { right, of } = directionsOf(rows, model);
  const [still, jobs] = [against(rows, NOTHING), against(rows, AS_JOBS)];
  return [
    `In seven real crises, the model got the direction right for ${right} of ${of} numbers. Its typical miss is ${percent(missOf(rows, model))} of the usual size of the change. Saying that nothing changes misses by 100%, saying that everything falls as jobs fall by ${percent(jobs.guess)}.`,
    ...(still.better && jobs.better ? [] : ['So far that is no better than a simple guess.']),
    ...(held && held.held / held.of < 0.8
      ? [`Its ranges are too narrow: they hold ${held.held} of ${held.of} real numbers.`]
      : []),
  ].join(' ');
}
