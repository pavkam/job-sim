/** What households, companies and other countries want to buy, compared with the start, by reason. */
import type { Abroad } from './run';
import type { Book } from './book';
import type { MoneyNow, PeopleNow, Wanted, Work } from './month';
import { sumOf } from './numbers';
import type { Rules } from './rules';
import type { Start } from './start';

const GROUPS = 8;

export interface DemandSetup {
  readonly start: Start;
  readonly gdp0: number;
  /** Part of what an answer pays to everyone that is spent. */
  readonly spentOfMore: number;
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
  function askFor(
    month: number,
    { payGap, stillAtWork, atUsualPay }: Work,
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
    const byOwners = now.payoutMoved * e.payout * setup.start.mpcOwners;
    const byHomes = e.wealth * book.change('housePrices', month) * setup.start.consumption;
    const byPolicy = now.levy * setup.spentOfMore;
    // The rate comes last, so that the sum of today's terms keeps its order.
    const byRate = money.spendingPush;
    const wantedSpending = byJobless + byPay + byOwners + byHomes + byPolicy + byRate;
    // Companies go by what they sell themselves.
    const slump = (book.change('gdp', month - 1) - now.madeForState) / setup.gdp0;
    // Each further point takes a share of the investment that is left, so it never falls to nothing.
    const pushBySales = e.investment * Math.log(Math.max(0.01, 1 + slump));
    const pushByBanks = -e.credit * 100 * Math.max(0, badLoans - e.creditFrom);
    const push = pushBySales + pushByBanks + now.taxPush;
    const perPush = push === 0 ? 0 : (setup.start.investment * Math.expm1(push)) / push;
    const bySales = pushBySales * perPush;
    const byBanks = pushByBanks * perPush;
    const byTax = now.taxPush * perPush;
    const lostAbroad = setup.abroad?.exportsLost[month] ?? 0;

    return {
      byJobless,
      byPay,
      byOwners,
      byHomes,
      byPolicy,
      byRate,
      wantedSpending,
      bySales,
      byBanks,
      byTax,
      lostAbroad,
      byRateInvesting: money.investmentPush,
    };
  }

  return { askFor };
}
