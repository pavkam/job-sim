/**
 * For an experiment only: a typical rent and upkeep where a country publishes none, so that its homes can be valued by rents. What a
 * country has of its own always stays. No run does this by itself, and no fact of a country changes. See docs/model/typical-returns.md.
 */
import { factOf, type Country, type Fact } from '../../contract';
import { homesOf } from './homeWorth';

const RENT = 'home_rent_yield';
const UPKEEP = 'home_upkeep_share';
type Guessed = typeof RENT | typeof UPKEEP;

/** A middle value and the places that it is from. Some of those are themselves estimates, which `estimated` counts. */
export interface Typical {
  readonly value: number;
  readonly year: number;
  readonly from: readonly string[];
  readonly estimated: number;
}
export interface TypicalReturns {
  readonly rent: Typical;
  readonly upkeep: Typical;
}
export type WithReturns =
  | { readonly is: 'its own'; readonly country: Country }
  | {
      readonly is: 'assumed';
      readonly country: Country;
      readonly guessed: readonly Guessed[];
      /** What a year leaves after upkeep, as a share of the price. */
      readonly net: number;
      /** By how many percent the price moves with 1% of rent for good. It grows without limit as the net return nears zero. */
      readonly leverage: number;
    }
  | { readonly is: 'rejected'; readonly why: 'no net return' | 'no budgets to weigh rents by' };

function typicalOf(countries: readonly Country[], indicator: Guessed): Typical {
  const known = countries
    .flatMap(country => {
      const fact = factOf(country, indicator);
      return fact ? [{ iso3: country.iso3, fact }] : [];
    })
    .sort((a, b) => a.fact.value - b.fact.value);
  const [low, high] = [known[(known.length - 1) >> 1], known[known.length >> 1]];
  if (!low || !high) {
    throw new Error(`No country has ${indicator}`);
  }
  return {
    value: (low.fact.value + high.fact.value) / 2,
    year: Math.max(...known.map(({ fact }) => fact.year)),
    from: known.map(({ iso3 }) => iso3).sort(),
    estimated: known.filter(({ fact }) => fact.quality === 'estimated').length,
  };
}

/** The middle of all places that have one. Those in `upkeepWithout` are left out of the upkeep and stay in the rents. */
export const typicalReturns = (
  countries: readonly Country[],
  upkeepWithout: readonly string[] = [],
): TypicalReturns => ({
  rent: typicalOf(countries, RENT),
  upkeep: typicalOf(
    countries.filter(({ iso3 }) => !upkeepWithout.includes(iso3)),
    UPKEEP,
  ),
});

/** A copy of the country with what it lacks filled and marked as estimated, or why that can't be done. */
export function withTypicalReturns(
  country: Country,
  typical: {
    readonly rent: Pick<Typical, 'value' | 'year'>;
    readonly upkeep: Pick<Typical, 'value' | 'year'>;
  },
): WithReturns {
  const own = { rent: factOf(country, RENT), upkeep: factOf(country, UPKEEP) };
  if (own.rent && own.upkeep) {
    return { is: 'its own', country };
  }
  const guess = ({ value, year }: Pick<Typical, 'value' | 'year'>): Fact => ({
    value,
    year,
    quality: 'estimated',
  });
  const [rent, upkeep] = [own.rent ?? guess(typical.rent), own.upkeep ?? guess(typical.upkeep)];
  const net = rent.value - upkeep.value;
  if (!(net > 0)) {
    return { is: 'rejected', why: 'no net return' };
  }
  const filled = { ...country, facts: { ...country.facts, [RENT]: rent, [UPKEEP]: upkeep } };
  if (!homesOf(filled)) {
    return { is: 'rejected', why: 'no budgets to weigh rents by' };
  }
  return {
    is: 'assumed',
    country: filled,
    guessed: [...(own.rent ? [] : ([RENT] as const)), ...(own.upkeep ? [] : ([UPKEEP] as const))],
    net,
    leverage: rent.value / net,
  };
}
