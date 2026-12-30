/** What households, companies and other countries want to buy, compared with the start, by reason. */
import type { Abroad } from './run';
import type { Book } from './book';
import {
  BUYERS,
  EVERYONE,
  OWNERS,
  type MoneyNow,
  type PeopleNow,
  type Wanted,
  type Work,
} from './month';
import { sumOf } from './numbers';
import type { Rules } from './rules';
import type { Start } from './start';

const GROUPS = 8;

export interface DemandSetup {
  readonly start: Start;
  readonly gdp0: number;
  /** Part of what an answer pays to everyone that is spent. */
  readonly spentOfMore: number;
  /** Part of the profits that belongs to owners abroad. */
  readonly ownedAbroad: number;
  readonly abroad: Abroad | undefined;
}

export interface Demand {
  askFor(
    month: number,
    work: Work,
    badLoans: number,
    money: MoneyNow,
    now: PeopleNow,
    book: Book,
  ): Wanted;
}

export function beginDemand(e: Rules, setup: DemandSetup): Demand {
  const byBuyer = new Float64Array(BUYERS);
  const building = new Float64Array(4);
  const { sectors, gdp } = setup.start;
  // Investment of businesses, and what households build and repair, US dollars a year at the start.
  const invested = sectors.invested * gdp;
  const homesNew0 = sectors.building[0]! * gdp;
  const homesRepair0 = sectors.building[1]! * gdp;
  // Households follow what they earn after some months.
  const homes = { push: 0, average: 0 };
  /** What companies sell against the start, as a log, slowly averaged: below it, they wait to invest. */
  const sold = { average: 0, informally: 0 };

  function askFor(
    month: number,
    { payGap, payGapBy, stillAtWork, atUsualPay, pricesGain, informalNet }: Work,
    badLoans: number,
    money: MoneyNow,
    now: PeopleNow,
    book: Book,
  ): Wanted {
    const byJobless = -sumOf(now.spendingLost);
    // People who found work in another group earn what that group pays.
    const moved = Math.max(0, stillAtWork - atUsualPay);
    const extraWork = Math.max(0, atUsualPay - stillAtWork);
    const byPay =
      -(1 - setup.start.taxOnPay) *
      (payGap + (moved - extraWork) * (sumOf(setup.start.mpc) / GROUPS));
    // Of a dollar more profit, households get a part as dividends and spend a part of that. What belongs to owners abroad isn't
    // spent here, and what comes from companies abroad is.
    const perDollar = e.dividends * e.dividendsSpent * e.perOwnedHere;
    const byOwners = now.payoutMoved * perDollar;
    const byOwnersAbroad = -setup.ownedAbroad * byOwners;
    const byProfitsAbroad = (setup.abroad?.profitsReceived?.[month] ?? 0) * perDollar;
    const byHomes = e.wealth * book.change('housePrices', month) * setup.start.consumption;
    const byPolicy = now.levy * setup.spentOfMore;
    // The same by who cuts it, for what each kind of business loses. Owners and everyone shared alike are buyers of their own.
    const keptOfPay = 1 - setup.start.taxOnPay;
    for (let g = 0; g < GROUPS; g++) {
      byBuyer[g] = -now.spendingLost[g]! - keptOfPay * payGapBy[g]! - now.savedOutOfWorry[g]!;
    }
    byBuyer[OWNERS] = byOwners + byOwnersAbroad + byProfitsAbroad;
    // The rate comes last, so that the sum of today's terms keeps its order.
    const byRate = money.spendingPush;
    const byWorry = -sumOf(now.savedOutOfWorry);
    // Pay that buys more is spent as pay is.
    const byPrices = (1 - setup.start.taxOnPay) * pricesGain * (sumOf(setup.start.mpc) / GROUPS);
    // Debts are owed in money. When prices end lower than people expected, those who owe pay more of what they have and cut
    // more than those owed to them spend more: Auclert's measure of the whole, per share of the price level.
    const byDebts = e.fisher * (money.priceLevel - 1) * setup.start.consumption;
    const wantedSpending =
      byJobless +
      byPay +
      byOwners +
      byOwnersAbroad +
      byProfitsAbroad +
      byHomes +
      byPolicy +
      byRate +
      byWorry +
      byPrices +
      byDebts;
    byBuyer[EVERYONE] =
      -keptOfPay * (moved - extraWork) * (sumOf(setup.start.mpc) / GROUPS) +
      byHomes +
      byPolicy +
      byRate +
      byPrices +
      byDebts;
    // Companies go by what they sell themselves.
    const slump = (book.change('gdp', month - 1) - now.madeForState - sold.informally) / setup.gdp0;
    sold.informally = informalNet;
    // Each further point takes a share of the investment that is left, so it never falls to nothing. In step with sales for good,
    // and more for as long as they stand below their own slow average: who waits invests later.
    const sales = Math.log(Math.max(0.01, 1 + slump));
    sold.average += (sales - sold.average) / e.investmentWaitMonths;
    const pushBySales = e.investment * sales + e.investmentWait * (sales - sold.average);
    const pushByBanks = -e.credit * 100 * Math.max(0, badLoans - e.creditFrom);
    const push = pushBySales + pushByBanks + now.taxPush;
    const perPush = push === 0 ? 0 : (invested * Math.expm1(push)) / push;
    const bySales = pushBySales * perPush;
    const byTax = now.taxPush * perPush;
    // Households build and repair by what they earn, against the start. Banks lend as little for new homes as for businesses.
    const earned =
      setup.start.labourIncome > 0
        ? book.change('labourIncome', month - 1) / setup.start.labourIncome
        : 0;
    homes.push += (Math.log(Math.max(0.01, 1 + earned)) - homes.push) / e.homesMonths;
    // In step with income for good, and more for as long as income stands below its own slow average: who waits builds later.
    homes.average += (homes.push - homes.average) / e.homesWaitMonths;
    const pushIncome = e.homesNew * homes.push + e.homesWait * (homes.push - homes.average);
    const pushNew = pushIncome + pushByBanks;
    const perPushNew = pushNew === 0 ? 0 : (homesNew0 * Math.expm1(pushNew)) / pushNew;
    const byHomesNew = pushIncome * perPushNew;
    const byBanksHomes = pushByBanks * perPushNew;
    const byHomesRepair = homesRepair0 * Math.expm1(e.homesRepair * homes.push);
    const byBanks = pushByBanks * perPush + byBanksHomes;
    const businessMove =
      invested > 0
        ? (bySales + byTax + pushByBanks * perPush + money.investmentPush) / invested
        : 0;
    building[0] = byHomesNew + byBanksHomes;
    building[1] = byHomesRepair;
    building[2] = businessMove * sectors.building[2]! * gdp;
    building[3] = 0;
    const lostAbroad = setup.abroad?.exportsLost[month] ?? 0;

    return {
      byJobless,
      byPay,
      byOwners,
      byOwnersAbroad,
      byProfitsAbroad,
      byHomes,
      byPolicy,
      byRate,
      byWorry,
      wantedSpending,
      bySales,
      byBanks,
      byHomesNew,
      byHomesRepair,
      byBanksHomes,
      building,
      byTax,
      informalNet,
      lostAbroad,
      byRateInvesting: money.investmentPush,
      byPrices,
      byDebts,
      byBuyer,
    };
  }

  return { askFor };
}
