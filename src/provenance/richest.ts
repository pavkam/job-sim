/** Household surveys miss the richest. Said wherever a number rests on who gets how much of all income. */
import type { FactRecord } from '../contract';

const TOP = 'income_share_by_band:d10';
/** Undefined where no record is about income shares. */
export function richestWords(facts: readonly FactRecord[]): string | undefined {
  const top = facts.find(({ key }) => key === TOP);
  if (!top) {
    return undefined;
  }
  const isSpending = top.counts === 'spending';
  const start = isSpending
    ? 'This counts what people spend, which is more equal than what they earn, and surveys miss the richest.'
    : 'Surveys miss the richest.';
  return `${start} So the real gap is probably wider.`;
}
