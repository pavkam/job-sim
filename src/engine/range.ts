/** The range around the lines of a run. src/contract/range.ts says how it is made. */
import {
  fifthsRatio,
  GROUP_IDS,
  METRIC_IDS,
  nodeIndex,
  PLACE_IDS,
  type Band,
  type Country,
  type DifferenceRanges,
  type Driver,
  type RangedMetricId,
  type RangedDetail,
  type Ranges,
  type Run,
  type Scenario,
  type SeriesRange,
  WORLD,
} from '../contract';
import type { PackedEffect } from './files';
import { EVIDENCE_ONLY, markBorrowed } from './model/effects';
import { hash, random } from './random';
import { tiePositions, type Tie } from './ties';

export const DRAWS = 200;
const SHARE = 0.9;
const DRIVERS = 3;
const RANGED = METRIC_IDS.filter((id): id is RangedMetricId => id !== 'unrestChance');
/** Every series that gets a range: the metrics, the ratio of the fifths, then the pay in each kind of work. */
const seriesOf = (run: Run): readonly Float64Array[] => [
  ...RANGED.map(id => run.metrics[id].values),
  fifthsRatio(run),
  ...GROUP_IDS.map(id => run.groups[id].pay),
];

export interface RangeWork {
  /** Does the next small piece, about one or two runs. Returns the ranges when all is done, else which part is, 0 to 1. */
  next(): Ranges | number;
}

/** The strength at `position`, 0 to 1, of a triangular distribution from low to high with its peak at the default. */
export function strengthAt(
  { low, high, default: best }: Pick<PackedEffect, 'low' | 'high' | 'default'>,
  position: number,
): number {
  if (low === high) {
    return best;
  }
  const peak = Math.min(1, Math.max(0, (best - low) / (high - low)));
  const part =
    position < peak ? Math.sqrt(position * peak) : 1 - Math.sqrt((1 - position) * (1 - peak));
  return low + part * (high - low);
}

/** Positions spread evenly over 0 to 1 in random order. They don't depend on the scenario, so the range doesn't flicker. */
export function positionsOf(iso3: string, effect: string, count: number): Float64Array {
  const next = random(hash(`${iso3} ${effect}`));
  const positions = Float64Array.from({ length: count }, (_, k) => (k + next()) / count);
  for (let k = count - 1; k > 0; k--) {
    const other = Math.floor(next() * (k + 1));
    [positions[k], positions[other]] = [positions[other]!, positions[k]!];
  }
  return positions;
}

interface Draws {
  /** All rows, with the wider ends for a country that borrows an effect from others. */
  readonly known: readonly PackedEffect[];
  readonly varied: readonly string[];
  /** The rows of one draw, each effect at its own strength. */
  readonly records: (k: number) => PackedEffect[];
}

/** The effects that a range varies: all rows of an effect, one for each income band, move together. */
const variedOf = (known: readonly PackedEffect[]): string[] => [
  ...new Set(
    known
      .filter(
        ({ id, form, low, high }) => form !== 'note' && low !== high && !EVIDENCE_ONLY.includes(id),
      )
      .map(({ id }) => id),
  ),
];

/** The positions of the effects in all draws, from the seed of a place. */
const positionsFor = (
  seed: string,
  varied: readonly string[],
  count: number,
  ties: readonly Tie[],
): ReadonlyMap<string, Float64Array> =>
  tiePositions(seed, new Map(varied.map(id => [id, positionsOf(seed, id, count)])), ties, count);

const recordsAt = (
  known: readonly PackedEffect[],
  positions: ReadonlyMap<string, Float64Array>,
  k: number,
): PackedEffect[] =>
  known.map(record => {
    const position = positions.get(record.id)?.[k];
    return position === undefined ? record : { ...record, default: strengthAt(record, position) };
  });

function drawsOf(
  country: Country,
  records: readonly PackedEffect[],
  count: number,
  ties: readonly Tie[] = [],
): Draws {
  // The same ends as the (i) shows.
  const known = records.map(record => markBorrowed(record, country));
  const varied = variedOf(known);
  const positions = positionsFor(country.iso3, varied, count, ties);
  return { known, varied, records: k => recordsAt(known, positions, k) };
}

/**
 * Draws of the whole world. An effect that is weak in one country of a draw is weak in all of them, at the same place
 * between its own ends there: what is unsure is what the studies found, and they don't change at a border.
 */
export function worldDrawsOf(
  countries: readonly Country[],
  records: readonly PackedEffect[],
  count: number,
  ties: readonly Tie[] = [],
): (k: number, country: Country) => PackedEffect[] {
  const known = new Map(
    countries.map(country => [country.iso3, records.map(record => markBorrowed(record, country))]),
  );
  const varied = [...new Set([...known.values()].flatMap(variedOf))];
  const positions = positionsFor(WORLD, varied, count, ties);
  return (k, country) => recordsAt(known.get(country.iso3)!, positions, k);
}

export const DIFFERENCE_DRAWS = 100;
type Simulate = (scenario: Scenario, records: readonly PackedEffect[]) => Run;

/** Everything a difference is given for: the metrics, the places, everyone out of work and looking, then the ratio of the fifths. */
const comparedOf = (run: Run): Float32Array[] => {
  const places = PLACE_IDS.map(id => run.people[nodeIndex(id)]!);
  const [withBenefits, noIncome] = [places[0]!, places[1]!];
  return [
    ...RANGED.map(id => Float32Array.from(run.metrics[id].values)),
    ...places.map(values => Float32Array.from(values)),
    Float32Array.from(withBenefits, (count, m) => count + noIncome[m]!),
    Float32Array.from(fifthsRatio(run)),
  ];
};

export interface DifferenceWork {
  next(): DifferenceRanges | number;
}

/** Differences of several scenarios from the same other one. The runs of that one are made once. */
export function differencesFrom(
  country: Country,
  other: Scenario,
  records: readonly PackedEffect[],
  simulate: Simulate,
  ties: readonly Tie[] = [],
): (scenario: Scenario) => DifferenceWork {
  const draws = drawsOf(country, records, DIFFERENCE_DRAWS, ties);
  // The first is the main run, then one for each draw.
  const rowsOf = (k: number): readonly PackedEffect[] => (k === 0 ? records : draws.records(k - 1));
  const others: Float32Array[][] = [];
  return scenario => {
    const gaps: Float32Array[][] = [];
    let ranges: DifferenceRanges | undefined;
    const bandOf = (i: number): Band => {
      const main = gaps[0]![i]!;
      const low = new Float32Array(main.length);
      const high = new Float32Array(main.length);
      const outside = Math.round((DIFFERENCE_DRAWS * (1 - SHARE)) / 2);
      const month = new Float32Array(DIFFERENCE_DRAWS);
      for (let m = 0; m < main.length; m++) {
        for (let k = 0; k < DIFFERENCE_DRAWS; k++) {
          month[k] = gaps[k + 1]![i]![m]!;
        }
        month.sort();
        low[m] = Math.min(main[m]!, month[outside]!);
        high[m] = Math.max(main[m]!, month[DIFFERENCE_DRAWS - 1 - outside]!);
      }
      return { low, high };
    };
    return {
      next: () => {
        if (ranges !== undefined) {
          return ranges;
        }
        const k = gaps.length;
        const rows = rowsOf(k);
        const from = (others[k] ??= comparedOf(simulate(other, rows)));
        gaps.push(
          comparedOf(simulate(scenario, rows)).map((values, i) =>
            values.map((value, m) => value - from[i]![m]!),
          ),
        );
        if (gaps.length <= DIFFERENCE_DRAWS) {
          return gaps.length / (DIFFERENCE_DRAWS + 1);
        }
        ranges = {
          scenario,
          other,
          draws: DIFFERENCE_DRAWS,
          share: SHARE,
          metrics: Object.fromEntries(
            RANGED.map((id, i) => [id, bandOf(i)]),
          ) as DifferenceRanges['metrics'],
          places: Object.fromEntries(
            PLACE_IDS.map((id, i) => [id, bandOf(RANGED.length + i)]),
          ) as DifferenceRanges['places'],
          outOfWork: bandOf(RANGED.length + PLACE_IDS.length),
          fifthsRatio: bandOf(RANGED.length + PLACE_IDS.length + 1),
        };
        return ranges;
      },
    };
  };
}

export function beginRange(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  simulate: (records: readonly PackedEffect[]) => Run,
  ties: readonly Tie[] = [],
): RangeWork {
  const { known, varied, records: recordsOf } = drawsOf(country, records, DRAWS, ties);
  const first = simulate(records);
  const ordinary = seriesOf(first);
  const detail = (run: Run, id: RangedDetail): Float64Array | undefined => {
    switch (id) {
      case 'medianPay':
      case 'topTenthPay':
      case 'belowPovertyLine':
        return run.earn?.[id]?.values;
      case 'priceLevel':
      case 'policyRate':
        return run.money?.[id]?.values;
      default:
        return run.money?.kinds?.[id]?.values;
    }
  };
  const names: RangedDetail[] = [
    'priceLevel',
    'policyRate',
    'necessities',
    'homes',
    'goods',
    'services',
    'medianPay',
    'topTenthPay',
    'belowPovertyLine',
  ];
  const present = names.filter(id => detail(first, id) !== undefined);
  const lacking = new Set<RangedDetail>();
  const series = (run: Run) => [
    ...seriesOf(run),
    ...present.map(id => {
      const values = detail(run, id);
      if (!values) {
        // Keep every column aligned but never offer an incomplete band.
        lacking.add(id);
        return detail(first, id)!;
      }
      return values;
    }),
  ];
  const main = series(first);
  const entries = main[0]!.length;
  const drawn = main.map(() => new Float32Array(entries * DRAWS));
  const drivers = main.map((): (Driver & { readonly spread: number })[] => []);
  const finished: SeriesRange[] = [];
  /** Some effects change nothing here, such as one on informal work in a country with little of it. */
  const moving = new Set<string>();

  function draw(k: number): void {
    series(simulate(recordsOf(k))).forEach((values, i) => {
      for (let m = 0; m < entries; m++) {
        drawn[i]![m * DRAWS + k] = values[m]!;
      }
    });
  }

  function moveAlone(effect: string): void {
    const alone = (end: 'low' | 'high'): readonly Float64Array[] =>
      series(
        simulate(
          known.map(record =>
            record.id === effect ? { ...record, default: record[end] } : record,
          ),
        ),
      );
    const [atLow, atHigh] = [alone('low'), alone('high')];
    atLow.forEach((a, i) => {
      const b = atHigh[i]!;
      const spread = a.reduce((sum, value, m) => sum + Math.abs(b[m]! - value), 0);
      if (spread > 0) {
        moving.add(effect);
        const list = drivers[i]!;
        list.push({ effect, atLow: Float32Array.from(a), atHigh: Float32Array.from(b), spread });
        list.sort((x, y) => y.spread - x.spread);
        list.length = Math.min(list.length, DRIVERS);
      }
    });
  }

  function gather(i: number): void {
    const values = main[i]!;
    const low = new Float32Array(entries);
    const high = new Float32Array(entries);
    const outside = Math.round((DRAWS * (1 - SHARE)) / 2);
    for (let m = 0; m < entries; m++) {
      const month = drawn[i]!.subarray(m * DRAWS, (m + 1) * DRAWS).sort();
      const here = Math.fround(values[m]!);
      low[m] = Math.min(here, month[outside]!);
      high[m] = Math.max(here, month[DRAWS - 1 - outside]!);
    }
    finished[i] = {
      low,
      high,
      drivers: drivers[i]!.map(({ effect, atLow, atHigh }) => ({ effect, atLow, atHigh })),
    };
  }

  const pieces = DRAWS + varied.length + main.length;
  let done = 0;
  let ranges: Ranges | undefined;
  return {
    next: () => {
      if (ranges !== undefined) {
        return ranges;
      }
      if (done < DRAWS) {
        draw(done);
      } else if (done < DRAWS + varied.length) {
        moveAlone(varied[done - DRAWS]!);
      } else {
        gather(done - DRAWS - varied.length);
      }
      done++;
      if (done < pieces) {
        return done / pieces;
      }
      ranges = {
        scenario,
        draws: DRAWS,
        share: SHARE,
        effects: varied.filter(id => moving.has(id)),
        metrics: Object.fromEntries(RANGED.map((id, i) => [id, finished[i]!])) as Ranges['metrics'],
        fifthsRatio: finished[RANGED.length]!,
        ...(present.length > 0 && {
          details: Object.fromEntries(
            present.flatMap((id, k) =>
              lacking.has(id) ? [] : [[id, finished[ordinary.length + k]!] as const],
            ),
          ),
        }),
        pay: Object.fromEntries(
          GROUP_IDS.map((id, i) => [id, finished[RANGED.length + 1 + i]!]),
        ) as Ranges['pay'],
      };
      return ranges;
    },
  };
}
