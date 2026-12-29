/** Household surveys miss the richest. Said wherever a number rests on who gets how much of all income. */
import type { FactRecord } from '../contract';
import { sayWhole } from '../design/values';

const TOP = 'income_share_by_band:d10';
/** The World Inequality Database: surveys, tax data and national accounts together. */
const WITH_TAX_DATA = 'wid';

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
  const other = top.checks.find(
    ({ secondSource, secondValue }) =>
      secondSource?.id === WITH_TAX_DATA && secondValue !== undefined,
  )?.secondValue;
  if (other === undefined) {
    return `${start} So the real gap is probably wider.`;
  }
  if (other <= top.value) {
    return start;
  }
  return `${start} Here the highest 10% of people have ${sayWhole(top.value)} of all ${isSpending ? 'spending' : 'income'}. The World Inequality Database adds tax data and finds ${sayWhole(other)} of all income. It counts before taxes and benefits, so a part of the difference is only that. Still, the real gap is probably wider than ours.`;
}
