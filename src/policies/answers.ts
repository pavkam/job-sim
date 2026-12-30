/** What the screen says about one answer, from POLICIES and the run. No screen, no React. */
import { POLICIES } from '../contract';
import type { PolicyId, Run } from '../contract';

export type Answer = (typeof POLICIES)[number];

/** The answers the screen offers: one without a rule in the engine yet (no effects) is left out until it has one. */
export const OFFERED: readonly Answer[] = POLICIES.filter(answer => answer.effects.length > 0);

export const answerOf = (id: PolicyId | null | undefined): Answer | undefined =>
  OFFERED.find(answer => answer.id === id);

/** The first entry in which the drawn shock takes jobs, or undefined for a run without job losses. */
export function firstLoss(run: Run): number | undefined {
  const at = run.metrics.jobsLostShock.values.findIndex(value => value > 0);
  return at < 0 ? undefined : at;
}

/** An answer that pays nothing during the whole run does nothing here: the profit tax where profits don't rise, and so on. */
export const doesNothing = (run: Run) => !run.metrics.policyCost.values.some(value => value > 0);
