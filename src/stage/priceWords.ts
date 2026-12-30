/** Prices in a country's own run, against the same country without the shock. */
import { WORLD, type Country, type Run } from '../contract';
import { changeWords } from './words';

/** The world has no prices of its own: each country has its own money, and nobody adds them up. */
export const showsPrices = ({ scenario }: Run): boolean => scenario.where !== WORLD;

/** "7.9% lower" than without the shock, or nothing where the run has no prices. */
export function priceWords({ money }: Run, entry: number): string | undefined {
  if (!money) {
    return undefined;
  }
  const { values, baseline } = money.priceLevel;
  return changeWords(values[entry]!, baseline);
}

const REGIME = 'monetary_regime:';

/** The record of how a country's money works, such as "monetary_regime:target|none|none". */
export const regimeKey = ({ facts }: Pick<Country, 'facts'>): string | undefined =>
  Object.keys(facts).find(key => key.startsWith(REGIME));

/** Why a country has no prices in the model. It is one of three reasons, and the wrong one would be untrue. */
export function whyNoPrices(country: Pick<Country, 'facts'>): string {
  const key = regimeKey(country);
  const reason =
    key === undefined
      ? 'We found no record of how its money works.'
      : key.startsWith(`${REGIME}none`)
        ? 'Its central bank steers the amount of money, or names no single goal. The model has no rule for that yet.'
        : 'We know what its central bank aims at, but found no record of its interest rate, which the model needs.';
  return `Prices and interest rates are left out for this country, so they stay as they would be without the shock. ${reason}`;
}
