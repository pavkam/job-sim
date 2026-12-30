/** How many of the people of several countries live below the poverty line of their own country. */
import type { Country } from '../kit/country';
import { sum, type Known } from '../kit/number';

type Some<T> = readonly [T, ...T[]];
const each = <T, R>([first, ...rest]: Some<T>, make: (one: T) => R): Some<R> => [
  make(first),
  ...rest.map(make),
];

export function povertyIn(countries: Some<Country>): Known<'share'> {
  const everyone = each(countries, ({ name, population }) =>
    population.size.annotate(`People in ${name}`),
  );
  const poor = each(countries, ({ name, households, population }) => {
    const { belowPovertyLine } = households;
    if (belowPovertyLine === undefined) {
      throw new Error(`Nobody says how many people are poor in ${name}`);
    }
    return belowPovertyLine
      .annotate(`Share below the poverty line in ${name}`)
      .multiply(population.size.annotate(`People in ${name}`))
      .annotate(`People below the poverty line in ${name}`);
  });
  return sum(...poor)
    .divide(sum(...everyone))
    .annotate('Share of people below the poverty line');
}
