/** Prices in a country's own run, against the same country without the shock. */
import { formatPercent } from '../app/format';
import { pricesSinceStart, WORLD, type Country, type Run } from '../contract';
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

/** Closer than this to the first year is "about the same". */
const HARDLY = 0.01;
/** Up to 10 times with one decimal, above without. */
const times = (ratio: number) =>
  `${ratio.toLocaleString('en-US', { maximumFractionDigits: ratio < 10 ? 1 : 0 })} times`;
const percent = (ratio: number) => formatPercent(Math.abs(ratio - 1), 0);
const side = (ratio: number) => (ratio < 1 ? 'lower' : 'higher');

/**
 * What the same prices are against the first year, and what they would be without the shock: "13% higher than in 2027 instead of
 * 57%". "27.7% lower" alone reads as if shops had cut their prices, while they only rose less.
 */
export function sinceWords(run: Run, country: Country, entry: number): string | undefined {
  const since = pricesSinceStart(run, country, entry);
  if (!since) {
    return undefined;
  }
  const { now, without } = since;
  // Where the line above already says a difference, two numbers that round to the same aren't "as without the shock".
  const asWithout = Math.abs(now / without - 1) < 0.0005 ? ', as without the shock' : '';
  const year = run.scenario.from;
  if (without >= 2) {
    const [own, other] = [times(now), times(without)];
    const said =
      now >= 2 ? `${own === '2 times' ? 'twice' : own} as high as in ${year}` : against(now, year);
    return own === other ? `${said}${asWithout}` : `${said} instead of ${other}`;
  }
  const said = against(now, year);
  if (against(without, year) === said) {
    return `${said}${asWithout}`;
  }
  const isClose = Math.abs(now - 1) < HARDLY;
  const other = Math.abs(without - 1) < HARDLY ? 'the same' : percent(without);
  return isClose || side(now) !== side(without)
    ? `${said} instead of ${other}${other === 'the same' ? '' : ` ${side(without)}`}`
    : `${said} instead of ${other}`;
}

const against = (ratio: number, year: number) =>
  Math.abs(ratio - 1) < HARDLY
    ? `about the same as in ${year}`
    : `${percent(ratio)} ${side(ratio)} than in ${year}`;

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
