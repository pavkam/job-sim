/**
 * How strongly one thing moves another, as studies found it or as we judge it: a middle, a low and a high, the studies, and one honest
 * line on how sure we are. `tie` says which of them move together in a draw, and `span` what a study saw of its input.
 */
import type { PackedEffect } from '../../src/engine/files';
import type { PackedTie } from '../../src/engine/ties';
import type { Source } from './number';

export interface Effect extends Omit<PackedEffect, 'sources'> {
  /** For whom, where it was measured group by group of the workforce. */
  readonly cohort?: string;
  readonly sources: readonly Source[];
}
/** Low is the weakest effect and high the strongest, so the numbers of a negative effect fall. The middle lies between, or it stops. */
export const effect = (own: Effect): Effect => {
  if ((own.default - own.low) * (own.high - own.default) < 0) {
    throw new Error(`${own.id}: ${own.default} lies outside ${own.low} to ${own.high}`);
  }
  return own;
};

/** As the engine reads it, with the IDs of its sources. */
export const packed = ({ sources, ...own }: Effect): PackedEffect => ({
  ...own,
  sources: sources.map(({ id }) => id),
});

/** Effects with a share of their uncertainty in common. */
export interface Tie extends Omit<PackedTie, 'sources' | 'effect' | 'direction'> {
  readonly sources: readonly Source[];
  /** An effect, for whom, and 1 if it moves towards its high with the others or -1 if towards its low. */
  readonly members: readonly (readonly [effect: string, appliesTo: string, direction: 1 | -1])[];
}
export const tie = (own: Tie): Tie => own;

export interface StudySpan {
  readonly effect: string;
  readonly input: string;
  readonly low?: number;
  readonly high?: number;
  readonly unit: string;
  readonly sources: readonly Source[];
  readonly at: string;
  readonly note: string;
}
export const span = (own: StudySpan): StudySpan => own;
