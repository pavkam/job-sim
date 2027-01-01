/**
 * What a country owes and owns in which money. When its own money is worth less, what it owes in dollars weighs more in the goods it
 * makes, and what it owns in dollars is worth more in them. Nobody chooses that: it follows from the bills. See
 * docs/model/exchange-rates.md.
 */
import { readFacts } from './readFacts';
import { type Country, type IndicatorId } from '../../contract';

/** One number for each money: the country's own, the dollar, the euro, and all others together. */
export interface ByMoney {
  readonly own: number;
  readonly dollar: number;
  readonly euro: number;
  readonly other: number;
}
const MONEYS = ['own', 'dollar', 'euro', 'other'] as const;
export const NO_CLAIMS: ByMoney = { own: 0, dollar: 0, euro: 0, other: 0 };

/** Shares by money. Where the country pays in dollars or euros at home, those are its own. Without a record nothing is known of it. */
export function sharesOf(
  country: Country,
  id: IndicatorId,
  code: string | undefined,
  inputs = readFacts(country),
): ByMoney {
  const share = (money: string): number => inputs.or(0, id, money);
  const [dollar, euro] = [share('USD'), share('EUR')];
  return {
    own: share('own') + (code === 'USD' ? dollar : 0) + (code === 'EUR' ? euro : 0),
    dollar: code === 'USD' ? 0 : dollar,
    euro: code === 'EUR' ? 0 : euro,
    other: share('other'),
  };
}

export const timesOf = (all: number, shares: ByMoney): ByMoney => ({
  own: all * shares.own,
  dollar: all * shares.dollar,
  euro: all * shares.euro,
  other: all * shares.other,
});

/** How fast prices rise a year where other moneys are made. Our assumption: 2%, what the banks of the dollar and the euro aim at. */
const PRICES_ABROAD = 0.02;

/**
 * What a year brings on claims abroad, less the growth of the economy that carries them. The interest is what the country really gets or
 * pays, over what it owns or owes. In each money it holds the rise of prices there too, which is taken off with the growth.
 */
export function yieldLessGrowth(
  country: Country,
  claims: 'foreign_assets_share_gdp' | 'foreign_liabilities_share_gdp',
  shares: ByMoney,
  inputs = readFacts(country),
): number | undefined {
  const of = (id: IndicatorId, category?: string): number | undefined =>
    inputs.whenKnown(
      id,
      'no estimate of returns net of growth',
      ...(category === undefined ? [] : [category]),
    );
  const all = of(claims, 'all');
  const paid = of(
    claims === 'foreign_assets_share_gdp'
      ? 'investment_income_received_share_gdp'
      : 'investment_income_paid_share_gdp',
    'all',
  );
  if (all === undefined || paid === undefined || all <= 0) {
    return undefined;
  }
  const pricesHere = inputs.or(PRICES_ABROAD, 'trend_growth_prices');
  return (
    paid / all -
    inputs.or(0, 'trend_growth_real') -
    shares.own * pricesHere -
    (1 - shares.own) * PRICES_ABROAD
  );
}

/** What moneys are worth against all others, and what this country's goods cost in its own, 1 at the start. */
export interface MoneysNow {
  readonly own: number;
  readonly dollar: number;
  readonly euro: number;
  readonly homePrice: number;
}

/** What a debt in each money weighs in goods made here, 1 at the start. The other moneys are the average of all. */
export function weighs({ own, dollar, euro, homePrice }: MoneysNow): ByMoney {
  const inGoods = (value: number): number =>
    value / Math.max(0.01, own) / Math.max(0.01, homePrice);
  return { own: inGoods(own), dollar: inGoods(dollar), euro: inGoods(euro), other: inGoods(1) };
}

/** What all of it in foreign money weighs now. */
export const inForeign = (claims: ByMoney, now: ByMoney): number =>
  claims.dollar * now.dollar + claims.euro * now.euro + claims.other * now.other;

/** How much more all of it weighs than at the start. */
export const heavier = (claims: ByMoney, now: ByMoney): number =>
  MONEYS.reduce((sum, money) => sum + claims[money] * (now[money] - 1), 0);

/** The part of that which comes from the worth of moneys, on top of what falling prices do to any debt. */
export const byMoneys = (claims: ByMoney, now: ByMoney): number =>
  MONEYS.reduce((sum, money) => sum + claims[money] * (now[money] - now.own), 0);
