/** Household surveys miss the richest. Said wherever a number rests on who gets how much of all income. */
import type { FactRecord } from '../contract';

const TOP = 'income_share_by_band:d10';
/** The World Inequality Database: surveys, tax data and national accounts together. */
const WITH_TAX_DATA = 'wid';

const of100 = (share: number) => `$${Math.round(share * 100)} of every $100`;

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
  const verb = isSpending ? 'spend' : 'get';
  return `${start} Here the highest 10 of 100 people ${verb} ${of100(top.value)}. The World Inequality Database adds tax data and finds ${of100(other)} of income. It counts before taxes and benefits, so a part of the difference is only that. Still, the real gap is probably wider than ours.`;
}
