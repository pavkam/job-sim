/**
 * The world's gap between high and low incomes is not that of all people of the world together: it is the share of each
 * fifth averaged over all countries, each counted by its working people, as a world run computes it.
 * In many countries the survey counts what people spend instead of what they earn.
 */
import { WORLD, type Country, type Explanation } from '../contract';
import { countsSpending } from './facts';
import { formatValue } from './format';
import { gapOf, sharesOf } from './hundredPeople';

const GAP = 'highest to lowest 20%';

/** For a run, whose country may not be there yet. */
export const gapNameIn = (where: string, country: Country | undefined) =>
  where === WORLD
    ? `Income, ${GAP}, in a typical country`
    : `${countsSpending(country) ? 'Spending' : 'Income'}, ${GAP}`;

export const gapName = (country: Country) => gapNameIn(country.iso3, country);

const MEANS =
  'How many times as much the 20% of people with the most have as the 20% with the least.';

/** What the (i) says first. */
export function gapWhat(country: Country): string {
  if (country.iso3 === WORLD) {
    return `${MEANS} The share of each fifth, averaged over all countries, each counted by its working people. The gap between all people of the world together is larger, because countries differ too. We don’t have that number.`;
  }
  return countsSpending(country)
    ? `${MEANS} ${SPENDING_WHAT}`
    : `${MEANS} Income is what is left after tax, with benefits and other support in it.`;
}

const percent = (share: number) =>
  (share * 100).toLocaleString('en-US', { maximumFractionDigits: 1 });

/** The number itself and how it is worked out, above the records it is made from. */
export function gapWorkedOut(country: Country, explanation: Explanation): Explanation {
  const gap = gapOf(country);
  const shares = sharesOf(country);
  if (!gap || !shares) {
    return explanation;
  }
  const [lowest, highest] = [percent(shares.lowest), percent(shares.highest)];
  const all = countsSpending(country) ? 'spending' : 'income';
  return {
    ...explanation,
    value: gap.value,
    unit: 'ratio',
    quality: gap.quality,
    steps: [
      { text: `The highest 20% of people have ${highest}% of all ${all}.` },
      { text: `The lowest 20% have ${lowest}%.` },
      { text: `${highest} divided by ${lowest} is ${formatValue(gap.value, 'ratio')}, rounded.` },
    ],
  };
}

export const SPENDING_WHAT =
  'The survey here counts what people spend, not what they earn. People with little money spend almost all of it, and people with much save a part. So this looks more equal than a country where income is counted, and the two can’t be compared.';
