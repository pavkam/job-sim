import { GROUP_IDS } from '../contract';
import type { CurveDraft } from './shape';

const STEPS = [
  0.01, 0.02, 0.03, 0.04, 0.06, 0.08, 0.1, 0.12, 0.16, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1,
];

/** Part of the drawing above the zero line, where new jobs are. Jobs lost get the rest. */
export const ZERO_AT = 0.42;

/** What the scale must reach so that both lines fit, at the same scale on both sides of zero. */
export function reachOf(lost: readonly number[], created: readonly number[]): number {
  return Math.max(...lost, (Math.max(...created) * (1 - ZERO_AT)) / ZERO_AT);
}

/** What the scale must reach for all eight graphs. */
const reachOfAll = ({ groups }: CurveDraft) =>
  Math.max(...GROUP_IDS.map(id => reachOf(groups[id].lost.values, groups[id].created.values)));

/** The scale under which someone drew these curves. Letting go, undo or a visit to Watch must not change how a shape looks. */
const drawnAt = new WeakMap<CurveDraft, number>();

/** Curves shaped by hand keep the scale they were drawn at, and it only grows when they reach beyond it. */
export function keepScale(draft: CurveDraft, scale: number): void {
  drawnAt.set(draft, Math.max(scale, reachOfAll(draft)));
}

/** The scale of all eight graphs: the one they were drawn at, or a round one that fits. */
export const scaleFor = (draft: CurveDraft): number =>
  drawnAt.get(draft) ?? roundScale(reachOfAll(draft));

/** A round scale that ends just above the highest value, so that the shape can be seen. Pulling further makes it grow. */
export function roundScale(reach: number): number {
  return STEPS.find(step => step >= reach * 1.05) ?? Math.max(1, reach);
}
