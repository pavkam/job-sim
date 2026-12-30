/** The model against real crises, for "How it works". Always calculated from the data and the effects in use. */
import type { Iso3 } from './ids';
import type { EffectRecord, FactRecord } from './provenance';

export type ComparedId =
  | 'unemployment'
  | 'longUnemployment'
  | 'gdp'
  | 'consumption'
  | 'investment'
  | 'tax'
  | 'publicDebt'
  | 'gini'
  | 'badLoans';

export interface ComparedFigure {
  readonly id: ComparedId;
  readonly name: string;
  /** level: how high it was in the last year. change: how far it moved since the first year. */
  readonly kind: 'level' | 'change';
  /** What the shares are shares of, in plain words. All figures are shares: 0.05 is 5% or 5 points. */
  readonly of: string;
  /** What really happened. Missing when there is no record. */
  readonly real?: number;
  /** What the model says when a lost job also takes away what it produced. */
  readonly model: number;
  /** What the model says when companies produce as much as before without those people. */
  readonly modelOutputKept: number;
  /** One of our own rules was chosen so that this fits. Then it proves nothing about the model: say so beside it. */
  readonly fitted: boolean;
  /** The records behind `real`, first year and last. */
  readonly records: readonly FactRecord[];
}

export interface CrisisComparison {
  readonly iso3: Iso3;
  readonly name: string;
  readonly from: number;
  readonly to: number;
  /** Real change in the number of jobs, as a share. The model is given this. It is not a result. */
  readonly jobs: number;
  readonly jobRecords: readonly FactRecord[];
  readonly figures: readonly ComparedFigure[];
  /** What the model starts from with a figure of today, because there is no record of that time. */
  readonly ofToday: readonly string[];
}

/** Prices alone against a real crisis: the unemployment that happened goes in, prices come out. All numbers are shares. */
export interface PriceCrisis {
  readonly iso3: Iso3;
  readonly name: string;
  /** The last year before the crisis, and its last year. */
  readonly from: number;
  readonly to: number;
  /** How far unemployment stood above the first year where it was highest: 0.05 is 5 points. The model is given this. */
  readonly worst: number;
  /** How fast prices would have risen a year without the crisis. */
  readonly usual: number;
  /** What `usual` is: what the central bank aims at, or the mean of real years where it had no aim yet. */
  readonly usualFrom: 'target' | { readonly from: number; readonly to: number };
  /** Prices at the end against the start: 0.08 is 8% higher. */
  readonly without: number;
  readonly model: number;
  readonly real: number;
  /** Our own rule for prices was set by this crisis. That it fits then proves little: say so beside it. */
  readonly fitted: boolean;
  /** Everything that went in or is compared. */
  readonly records: readonly FactRecord[];
  /** What moves prices in the model here, with its range. */
  readonly effects: readonly EffectRecord[];
}
