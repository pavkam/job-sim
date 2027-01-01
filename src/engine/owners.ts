/** Whom companies belong to, so that a profit that leaves one country arrives in the others. */
import { needFact } from './model/readFacts';
import { type Country, type IndicatorId } from '../contract';

/** Turns what each country sends abroad into what each gets, dollars a year. */
export type PassMoney = (sent: readonly number[]) => number[];
/** The same for profits, from owners abroad to the owners in each country. */
export type PassProfits = PassMoney;

/** Every dollar sent arrives once, in another country than the one it left, by the weight of each country that can get it. */
export function passBy(weights: readonly number[]): PassMoney {
  const all = weights.reduce((a, b) => a + b, 0);
  return sent => {
    // What each country sends, by unit of weight of all the others. Where nobody else could get it, which no real world has, it
    // arrives nowhere.
    const perWeight = sent.map((value, k) => {
      const others = all - weights[k]!;
      return others > 0 ? value / others : 0;
    });
    const together = perWeight.reduce((a, b) => a + b, 0);
    return weights.map((weight, k) => weight * (together - perWeight[k]!));
  };
}

/**
 * How much of what leaves the others arrives in each country: by the profits its owners get from abroad today. What belongs to
 * owners abroad isn't counted, because it would only pass through, as in a financial centre.
 */
export function weightsOf(countries: readonly Country[]): readonly number[] {
  const of = (country: Country, id: IndicatorId) => Math.max(0, needFact(country, id));
  return countries.map(
    country =>
      of(country, 'gdp') *
      of(country, 'profit_received_abroad') *
      (1 - Math.min(1, of(country, 'profit_owned_abroad'))),
  );
}

/** Every dollar sent arrives once, in another country than the one it left. The same when profits fall and less is sent. */
export const linkOwners = (countries: readonly Country[]): PassProfits =>
  passBy(weightsOf(countries));
