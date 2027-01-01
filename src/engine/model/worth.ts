/**
 * What a country's money is worth against all others. Four things decide it, each from last month's news:
 *
 * - Interest: where money earns more here than abroad for as long as people expect it to, lenders pay more for it at once, until
 *   nobody gains by moving (interest parity).
 * - Debts: the more a country owes abroad, the more lenders want for holding that much of one country, and they pay less for its
 *   money until it brings them that.
 * - Trade: in the end what a country sells abroad has to pay for what it buys there and owes there. Where it doesn't, its money is
 *   worth less, so that foreigners buy more here and people here buy less abroad.
 * - Prices: where prices rise faster than elsewhere, the money buys less and is worth less.
 *
 * See docs/model/exchange-rates.md. Everything is counted against the start, so what differs between countries at the start stays.
 */

import { heavier, inForeign, type ByMoney } from './claims';
import type { Sells } from './holdsMoney';

/** What decides the worth of a money after a month. All who use one money are added up. */
export interface WorthTold {
  /** Dollars a year at the start: how much this country counts among those who use its money. */
  readonly gdp: number;
  /** What money earns more here than at the start until people expect that to end, after inflation, as a share of it. */
  readonly interest: number;
  /** What is made here costs against the start, as a log. */
  readonly prices: number;
  /** What lenders ask more for all that it owes abroad beyond the start, over the years until trade has paid it back, as a share. */
  readonly asked: number;
  /** By how much less they ask for each part by which the money falls, since what it owns in foreign money is worth more then. */
  readonly askedLess: number;
  /** How far its bank keeps its money down by selling it, 0 where it doesn't: it stands in for the cut that the floor holds back. */
  readonly holds: number;
  /** The same from theory (holdsMoney.ts). Where it is there, `holds` isn't read. */
  readonly sells?: Sells;
  /** How much more trade brings in than at the start at the same prices, and what more is earned abroad, dollars a year. */
  readonly surplus: number;
  /** How much more trade would bring in, in the end, for each part by which the money is worth less, dollars a year. */
  readonly room: number;
  /** What it buys abroad less what it sells there at the start, dollars a year. */
  readonly gap: number;
  /** The largest part by which a money can fall, as a log, before all buyers have moved. */
  readonly reach: number;
}

/** Why a money is worth more or less, as logs that add up. */
export interface WorthNow {
  /** What banks that sell their own money do to it: below zero for theirs, above for the moneys that they buy. */
  readonly held?: number;
  /** Absent where interest doesn't move the money: nobody knows how its bank decides, or the state steers what it is worth. */
  readonly interest?: number;
  /** What it owes abroad beyond the start: who lends to it wants to be paid for holding so much of one country. Absent as interest is. */
  readonly debts?: number;
  readonly trade: number;
  readonly prices: number;
  /**
   * How much dearer what is made here got than what is made by all who decide on this money, as a log. No part of the worth. 0 where
   * the country has a money for itself.
   */
  readonly pricesApart?: number;
}
export const NOTHING_MOVED: WorthNow = { trade: 0, prices: 0 };

const mean = (told: readonly WorthTold[], of: (one: WorthTold) => number): number => {
  const all = told.reduce((sum, one) => sum + one.gdp, 0);
  return all > 0 ? told.reduce((sum, one) => sum + one.gdp * of(one), 0) / all : 0;
};

/**
 * The worth of one money, from all countries that use it. Where buyers hardly move, a money that falls makes trade worse and no worth
 * of it would ever pay for what is owed: then trade says nothing about it.
 */
export function worthOf(told: readonly WorthTold[], followsInterest = true): WorthNow {
  const room = told.reduce((sum, one) => sum + one.room, 0);
  const surplus = told.reduce((sum, one) => sum + one.surplus, 0);
  const gap = told.reduce((sum, one) => sum + one.gap, 0);
  // The room that it would take to close the gap of today as far as a price can go at all.
  const needs = Math.abs(gap) / mean(told, one => one.reach);
  // Where a price could close only a part of that gap, the country lives on what is sent or lent to it for the rest. Trade counts by
  // that part, and less as it nears nothing: a small change of a trade figure never makes it jump.
  const trade = room > 0 ? (surplus * room) / Math.max(room, needs) ** 2 : 0;
  return {
    ...(followsInterest && {
      interest: mean(told, one => one.interest),
      debts: 0 - mean(told, one => one.asked),
    }),
    trade,
    prices: 0 - mean(told, one => one.prices),
  };
}

export const sumOfWorth = ({
  interest = 0,
  debts = 0,
  trade,
  prices,
  held = 0,
}: WorthNow): number => interest + debts + trade + prices + held;

/**
 * What a money is worth and what the country owns abroad settle together, at once: a money that falls makes what is owned in foreign
 * money worth more, lenders ask less, and that holds the money. `wanted` still counts what is owned at the worth of last month.
 */
export const settled = (last: number, wanted: WorthNow, askedLess: number): WorthNow => {
  const { debts } = wanted;
  if (debts === undefined || askedLess <= 0) {
    return wanted;
  }
  const move = sumOfWorth(wanted) - last;
  return { ...wanted, debts: debts - (move * askedLess) / (1 + askedLess) };
};

export interface AccountSetup {
  /** Dollars a year at the start. */
  readonly gdp: number;
  readonly exports: number;
  readonly imports: number;
  /** Part of all that is bought here that is made here. */
  readonly kept: number;
  /** How far buyers move in the end per 1% that prices move apart. */
  readonly moves: number;
  /** Parts of the exports and of the imports that have one price in the whole world. Nobody moves to a cheaper seller of them. */
  readonly onePrice: { readonly exports: number; readonly imports: number };
  /** What a year brings on what it owns abroad and costs on what it owes there, less the growth of the economy that carries it. */
  readonly earnsLessGrowth: number;
  readonly paysLessGrowth: number;
  /** What it owns abroad and what it owes there at the start, dollars, by the money it is written in. */
  readonly owns: ByMoney;
  readonly owes: ByMoney;
}

export interface TradeNow {
  /** Share of the exports that others no longer buy, whatever things cost. */
  readonly exportsLost: number;
  /** Share of the imports that people no longer buy, whatever things cost. */
  readonly importsLost: number;
  /** The parts of both that are missing only while countries make less than in normal times. */
  readonly exportsInSlump: number;
  readonly importsInSlump: number;
  /** What is paid abroad for machines that took over work, dollars a year. It isn't among the imports above. */
  readonly machinesPaid: number;
  /** What people here get from companies abroad, less what owners abroad get from here, against the start, dollars a year. */
  readonly profitsFromAbroad: number;
  readonly sentHome?: number;
  /** What those receipts net of payments will recover when the slump ends. No payment today. */
  readonly profitsReturning?: number;
  /** Net interest on government debt in a linked world, against the start. */
  readonly interestFromAbroad?: number;
  /** The same two with what prices moved. */
  readonly exportsLostInAll: number;
  /** Extra receipts on local sales to foreign buyers, less missing deliveries and extra purchases abroad. */
  readonly extraTrade?: number;
  /** Terms of trade enter national wealth in full, even if a fund saves them abroad. */
  readonly rawGain?: number;
  /** Lasting receipts sold on the exchange market, in the same starting dollars as export orders. */
  readonly toExchange?: number;
  readonly importsLostInAll: number;
  /** What the worth of the money alone saves on all that is bought abroad and adds to what is sold there, see `gainByMoney`. */
  readonly byMoney: number;
  /** What a debt in each money weighs in goods made here, 1 at the start. */
  readonly weigh: ByMoney;
}

/**
 * What a country gains when its money is worth more, in dollars a year at prices of its own goods: what it still buys abroad for itself
 * costs less. Parts that it buys to sell them on cost less too, but whoever buys them abroad pays in other money, so nothing is left. A bill in another money brings its companies less until it is set anew. Where the money falls, both turn round. The companies
 * get it, and hand a part on to buyers in their prices.
 */
export function gainByMoney(now: {
  /** What is bought abroad and sold there, whatever it costs, dollars a year at the start's prices. */
  readonly bought: number;
  readonly sold: number;
  /** Of what is sold abroad, the part that is made here. */
  readonly kept: number;
  /** How much more the money buys abroad, 1 at the start. */
  readonly buysAbroad: number;
  /** What bills in other moneys bring more than at the start, as a share of all that is sold abroad. */
  readonly onBills: number;
  /** Of what is sold abroad, the part that has one price in the whole world. It brings less for good when the money is worth more. */
  readonly onePrice?: number;
}): number {
  const forItself = now.bought - (1 - now.kept) * now.sold;
  const atWorldPrice = now.kept * now.sold * (now.onePrice ?? 0);
  return (forItself - atWorldPrice) * (1 - 1 / now.buysAbroad) + now.sold * now.onBills;
}

export interface Account {
  /** Takes in the trade of a month. */
  step(now: TradeNow): void;
  /** What the country owns abroad less what it owes, against the start, in dollars. */
  owned(): number;
  /** What it owns less what it owes in foreign money, all of it, at what that weighs now. */
  inForeignMoney(): number;
  surplus(): number;
  readonly room: number;
}

/** The account of a country with all others: what it sold, bought and owes. */
export function beginAccount(setup: AccountSetup): Account {
  const at = { saved: 0, ownsMore: 0, owesMore: 0, foreign: 0, surplus: 0 };
  const owned = (): number => at.saved + at.ownsMore - at.owesMore;
  /** What it brings in a year for good. Where the economy outgrows the interest, what is owed fades by itself and asks for nothing. */
  const brings = (): number =>
    Math.max(0, setup.earnsLessGrowth) * (at.ownsMore + Math.max(0, at.saved)) -
    Math.max(0, setup.paysLessGrowth) * (at.owesMore + Math.max(0, -at.saved));
  return {
    // Only the part made here gets cheaper for others, and of each dollar more that is sold, the parts from abroad are bought there. What
    // is still bought abroad for the country itself costs more. What has one price in the world finds no more buyers and brings more
    // of the country's own money.
    room:
      setup.moves *
        setup.kept ** 2 *
        ((1 - setup.onePrice.exports) * setup.exports +
          setup.kept * (1 - setup.onePrice.imports) * setup.imports) +
      setup.kept * setup.onePrice.exports * setup.exports -
      (setup.imports - (1 - setup.kept) * setup.exports),
    step({
      exportsLost,
      importsLost,
      exportsInSlump,
      importsInSlump,
      exportsLostInAll,
      extraTrade = 0,
      rawGain = 0,
      toExchange = 0,
      importsLostInAll,
      machinesPaid,
      profitsFromAbroad,
      sentHome = 0,
      interestFromAbroad = 0,
      profitsReturning = 0,
      byMoney,
      weigh,
    }) {
      const paid = -setup.imports * importsLostInAll;
      const earned = -setup.exports * exportsLostInAll + extraTrade;
      at.ownsMore = heavier(setup.owns, weigh);
      at.owesMore = heavier(setup.owes, weigh);
      at.foreign = inForeign(setup.owns, weigh) - inForeign(setup.owes, weigh);
      const lessGrowth = at.saved > 0 ? setup.earnsLessGrowth : setup.paysLessGrowth;
      at.saved +=
        (earned -
          paid -
          machinesPaid +
          byMoney +
          rawGain +
          profitsFromAbroad +
          sentHome +
          interestFromAbroad +
          lessGrowth * at.saved +
          (setup.earnsLessGrowth * at.ownsMore - setup.paysLessGrowth * at.owesMore)) /
        12;
      // What lasts is what counts: in a slump a country buys less abroad, and that comes back with its sales.
      at.surplus =
        setup.imports * (importsLost - importsInSlump) -
        setup.exports * (exportsLost - exportsInSlump) -
        machinesPaid +
        extraTrade +
        toExchange +
        profitsFromAbroad +
        sentHome +
        profitsReturning +
        interestFromAbroad +
        brings();
    },
    owned,
    inForeignMoney: () => at.foreign,
    surplus: () => at.surplus,
  };
}
