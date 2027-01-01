/** How far the lines of a run may be off, because nobody knows the strength of the effects exactly. */
import type { GroupId, PlaceId } from './ids';
import type { MetricId } from './metrics';
import type { KindLine } from './run';
import type { Scenario } from './scenario';

/** The chance of unrest has its own range in the run, `unrestRange`. */
export type RangedDetail =
  KindLine | 'priceLevel' | 'policyRate' | 'medianPay' | 'topTenthPay' | 'belowPovertyLine';
export type RangedMetricId = Exclude<MetricId, 'unrestChance'>;

/** One effect that moves a series, and where the series goes if only this effect is at one of its ends. */
export interface Driver {
  /** ID of the records in model/effects. */
  readonly effect: string;
  /** The series with the effect at the low end of its range. For some effects that is the stronger one. */
  readonly atLow: Float32Array;
  readonly atHigh: Float32Array;
}

export interface SeriesRange {
  /** One value a month, like the series. The main line is never outside. */
  readonly low: Float32Array;
  readonly high: Float32Array;
  /** The three effects that move this series most, on average over all months. Strongest first. Fewer if fewer move it. */
  readonly drivers: readonly Driver[];
}

/**
 * How it is made: the same scenario is run `draws` times. Each time every effect gets a strength between its low and its high,
 * mostly near our best guess; effects in one group of model/effects/ties.ts move together, the others independently. In each month, `share` of these runs lie between `low` and `high`,
 * as many above as below.
 *
 * What it isn't: a probability that reality ends up there. Many of the ends are our own judgement, facts are taken as exact,
 * also those that are estimated or invented, and what the model leaves out is missing here too.
 */
export interface Ranges {
  readonly scenario: Scenario;
  readonly draws: number;
  readonly share: number;
  /**
   * Only for the world: a few whole world runs, every effect at the same place within its range in all countries, from the
   * lowest to the highest of them. No drivers and no list of effects.
   */
  readonly rough?: true;
  /** IDs of all effects that were varied and moved something. */
  readonly effects: readonly string[];
  readonly metrics: Readonly<Record<RangedMetricId, SeriesRange>>;
  /** The range of `fifthsRatio(run)`, worked out in each of the runs. */
  readonly fifthsRatio: SeriesRange;
  /** Of the average pay in each kind of work, `run.groups`. */
  readonly pay: Readonly<Record<GroupId, SeriesRange>>;
  /** Country figures available in all the draws, with the same effects and months as the headline series. */
  readonly details?: Readonly<Partial<Record<RangedDetail, SeriesRange>>>;
}

export interface Band {
  /** One value a month, like the series. */
  readonly low: Float32Array;
  readonly high: Float32Array;
}

/**
 * How far `scenario` may lie from `other`: low and high of (scenario minus other), month by month. Made like `Ranges`, but in each
 * draw both runs get the same strong and weak effects, so what is unsure in both alike cancels out. Two bands from `range` can't
 * be subtracted, that would hide nearly every difference.
 */
export interface DifferenceRanges {
  readonly scenario: Scenario;
  readonly other: Scenario;
  readonly draws: number;
  readonly share: number;
  readonly metrics: Readonly<Record<RangedMetricId, Band>>;
  /** People, by the place they are in. */
  readonly places: Readonly<Record<PlaceId, Band>>;
  /** Out of work and looking, with benefits or without income. */
  readonly outOfWork: Band;
  /** Of `fifthsRatio(run)`. */
  readonly fifthsRatio: Band;
}
