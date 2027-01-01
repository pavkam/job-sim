/**
 * What prices do to trade. Where a country's goods get cheaper than those of others, buyers at home and abroad move to them, some
 * within months and more over years. See docs/model/money.md.
 *
 * Each buyer moves away from a seller by how much dearer that seller became than all the buyer buys from. Those moves add up to
 * nothing for each buyer: what one seller gains, the others lose.
 */
import { readFacts } from './readFacts';
import { factOf, type Country } from '../../contract';
import type { Rules } from './rules';

/** Months until buyers have made the moves that take no new contract or supplier. */
const SOON = 6;
/** Months until prices in a bill are set anew. Our assumption: contracts and price lists run for about a year. */
const BILLS_ANEW = 12;

/** Shares of the exports by the money of the bill. The rest is in other moneys, which are taken to keep their worth. */
export interface Billed {
  readonly own: number;
  readonly dollar: number;
  readonly euro: number;
}

/** Where nobody tells in what money a country bills, its own is taken. */
export function billedIn(country: Country, inputs?: ReturnType<typeof readFacts>): Billed {
  const share = (money: string): number | undefined =>
    factOf(country, 'exports_billed_in', money)?.value;
  const [own, dollar, euro] = [share('own'), share('USD'), share('EUR')];
  // Among currencies with no separate entry the residual is billed elsewhere.
  // A totally unknown split is different: all invoices use home money.
  if (own === undefined && dollar === undefined && euro === undefined) {
    inputs?.missing('exports_billed_in', 'all export invoices use home money');
  } else if (own === undefined || dollar === undefined || euro === undefined) {
    inputs?.missing('exports_billed_in', 'only named currencies carry a measured share');
  }
  return own === undefined && dollar === undefined && euro === undefined
    ? { own: 1, dollar: 0, euro: 0 }
    : { own: own ?? 0, dollar: dollar ?? 0, euro: euro ?? 0 };
}

/** The part billed in what people at home pay with, which may be the dollar or the euro. `money`: its code. */
export function billedAtHome(
  country: Country,
  money: string | undefined,
  inputs?: ReturnType<typeof readFacts>,
): number {
  const { own, dollar, euro } = billedIn(country, inputs);
  return own + (money === 'USD' ? dollar : 0) + (money === 'EUR' ? euro : 0);
}

/** What costs the same whoever sells it: fuel, ores and metals, and food. */
const ONE_PRICE = ['fuel', 'metals', 'food'] as const;

/** Of what it sells or buys abroad, the part that has one price in the whole world. */
export function oneWorldPrice(
  country: Country,
  indicator: 'world_price_share_exports' | 'world_price_share_imports',
  inputs = readFacts(country),
): number {
  const all = ONE_PRICE.reduce((sum, id) => sum + inputs.or(0, indicator, id), 0);
  return Math.min(1, Math.max(0, all));
}

export interface PullSetup {
  /** Parts of the exports and of the imports that have one price in the whole world, so that nobody moves to a cheaper seller. */
  readonly onePrice?: { readonly exports: number; readonly imports: number };
  /** Part of all that is bought here that is made here. */
  readonly kept: number;
  /** Share of the exports that is billed in the country's own money. */
  readonly billedAtHome: number;
  /** What the same goods cost abroad by now, 1 at the start. Without it prices abroad stand still. */
  readonly priceAbroad?: ((homePrice: number) => number) | undefined;
  /** What the world run found for this country, by month. Absent in a run of one country. */
  readonly moved?: TradeMoved | undefined;
}

/**
 * How much of a move of the country's own costs reaches the price of what it sells: the part made here. The rest was bought abroad and
 * is paid in other moneys, so it costs buyers there what it did.
 */
export const throughCosts = (own: number, bought: number, kept: number): number =>
  kept * own + (1 - kept) * bought;

/** By month, against the start: what prices alone changed. */
export interface TradeMoved {
  /** Share by which others buy more here, of the exports at the start. */
  readonly exports: ArrayLike<number>;
  /** Share by which people here buy less abroad and take goods made here instead, of the imports at the start. */
  readonly replaced: ArrayLike<number>;
}

/** How far buyers move away from what a country makes, as logs: below zero they come. */
export interface Away {
  /** For its prices in its own money. */
  readonly price: number;
  /** For what its money is worth. */
  readonly money: number;
  /** The part of that which isn't in the prices of bills in another money yet, since those are set anew only now and then. */
  readonly unbilled: number;
}

export interface PricesNow {
  /** What is made here costs this much in the country's own money, 1 at the start. */
  readonly homePrice: number;
  /** What the country's money is worth against all others, 1 at the start, more when it buys more abroad. */
  readonly value: number;
}

export interface Pull {
  /** Takes in the prices of this month. */
  step(prices: PricesNow): void;
  /** How far buyers move away from what is made here by now. */
  away(): Away;
  /** What bills in other moneys bring more than at the start until they are set anew, as a share of the exports. Parts from abroad cost
   * as much more, so only what is made here gains. */
  onBills(): number;
  /** Share of the exports at the start that others buy more this month. */
  exports(month: number): number;
  /** Share of the imports at the start that goods from here replace this month. */
  replaced(month: number): number;
}

/** Buyers who follow a price, some within months and the others over years. */
function followers(e: Rules): { step(dearer: number): number } {
  const at = { soon: 0, later: 0 };
  return {
    step(dearer) {
      at.soon += (dearer - at.soon) / SOON;
      at.later += (dearer - at.later) / e.tradeMonths;
      return e.tradeSoon * at.soon + (e.tradeInTheEnd - e.tradeSoon) * at.later;
    },
  };
}

export function beginPull(
  e: Rules,
  { kept, billedAtHome, priceAbroad, moved, onePrice = { exports: 0, imports: 0 } }: PullSetup,
): Pull {
  const [ofPrice, ofMoney, ofUnbilled] = [followers(e), followers(e), followers(e)];
  const at = { price: 0, money: 0, unbilled: 0, billed: 0, worth: 0 };
  return {
    step({ homePrice, value }) {
      const worth = Math.log(Math.max(0.01, value));
      at.worth = worth;
      at.billed += (worth - at.billed) / BILLS_ANEW;
      // What happens everywhere makes things cheaper everywhere, and nobody has a reason to buy elsewhere.
      const dearer = homePrice / (priceAbroad?.(homePrice) ?? 1);
      at.price = ofPrice.step(Math.log(Math.max(0.01, dearer)));
      at.money = ofMoney.step(worth);
      at.unbilled = ofUnbilled.step(worth - at.billed);
    },
    away: () => ({ price: at.price, money: at.money, unbilled: at.unbilled }),
    onBills: () =>
      kept * (1 - onePrice.exports) * (1 - billedAtHome) * Math.expm1(at.billed - at.worth),
    // One country alone is a small part of what its customers abroad buy, so nearly all of its fall in prices counts for them. What
    // its money is worth gets into bills in another money only when they are set anew.
    exports: month =>
      moved?.exports[month] ??
      -(1 - onePrice.exports) *
        throughCosts(at.price + at.money - (1 - billedAtHome) * at.unbilled, 0, kept),
    // At home its own goods are most of what is bought, so the average falls with them and less is left to move.
    replaced: month =>
      moved?.replaced[month] ??
      -(1 - onePrice.imports) * throughCosts(at.price + at.money, 0, kept) * kept,
  };
}
