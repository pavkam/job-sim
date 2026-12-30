/** The state's books: taxes, what it pays, interest and debt. Today's rules, the standard implementation. */
import type { Book } from './book';
import type { PeopleNow, Wanted, Work } from './month';
import { sumOf } from './numbers';
import type { Rules } from './rules';
import type { Start } from './start';

const GROUPS = 8;

export interface StateSetup {
  /** For experiments only: what the state no longer buys, a share of GDP at the start a year. */
  readonly stateCut?: number;
  readonly start: Start;
  readonly taxes: Start['taxes'];
  /** Part of what is bought that is made at home. */
  readonly kept: number;
  readonly gdp0: number;
  readonly profits0: number;
  /** Prices of this month against the start, where the country has money of its own. */
  readonly priceLevel?: () => number;
  /** What one person on benefits gets, by group, and on basic support, dollars a year. */
  readonly benefitPay: readonly number[];
  readonly supportPay: number;
  readonly benefitPayBefore: number;
  readonly support0: number;
  readonly healthPerIll: number;
  readonly policing: number;
  readonly crimeCost0: number;
  readonly insuranceLosses0: number;
  readonly rateOnNewDebt: number;
  readonly statePay: number;
  /** What a place on short hours costs the state, by group. */
  readonly savedCost: (g: number) => number;
}

export interface State {
  step(month: number, work: Work, wanted: Wanted, now: PeopleNow, book: Book): void;
  /** Share by which the country buys less from abroad than at the start, after the last step. */
  importsMoved(): number;
}

export function beginState(e: Rules, setup: StateSetup): State {
  const state = { importsMoved: 0, pricesBefore: 1, debtByPrices: 0 };

  function step(
    month: number,
    { without, labourIncome, jobsPart }: Work,
    { wantedSpending, bySales, byBanks, byTax, lostAbroad, byRateInvesting, ...built }: Wanted,
    now: PeopleNow,
    book: Book,
  ): void {
    const incomeMove = labourIncome / setup.start.labourIncome;
    // Fewer people at work pay less in proportion. Only lower pay also means a lower tax rate.
    const jobsMove = Math.max(0, 1 + jobsPart / setup.start.labourIncome);
    const payMove = jobsMove > 0 ? Math.max(0, incomeMove / jobsMove) : 0;
    // What is sold abroad needs imported parts too, so losing those sales also lowers imports.
    const homes = built.byHomesNew + built.byHomesRepair;
    const wanted =
      wantedSpending +
      homes +
      bySales +
      byBanks +
      byTax +
      byRateInvesting -
      lostAbroad * setup.start.exports;
    const imports = setup.start.imports > 0 ? (wanted * (1 - setup.kept)) / setup.start.imports : 0;
    // No more customs can be lost than there were.
    const customs = wanted === 0 ? 0 : (setup.taxes.trade * Math.max(-1, imports)) / wanted;
    state.importsMoved = imports;
    book.add('taxOnPay', month, {
      pay:
        setup.taxes.income * (jobsMove * payMove ** e.incomeTax - 1) +
        setup.taxes.social * (incomeMove - 1),
    });
    book.add('taxOnSpending', month, {
      spending:
        (setup.taxes.consumption * book.change('consumption', month)) / setup.start.consumption +
        customs * wantedSpending,
      investment: customs * (homes + bySales + byBanks + byTax + byRateInvesting),
      abroad: -customs * lostAbroad * setup.start.exports,
    });
    book.add('taxOnProfits', month, {
      profits: Math.max(
        -setup.taxes.profit,
        setup.taxes.profit *
          (setup.profits0 > 0 ? book.change('profits', month) / setup.profits0 : 0),
      ),
      policy: now.levy,
    });
    book.add('otherStateIncome', month, {
      homes: setup.taxes.property * book.change('housePrices', month),
    });
    book.add('taxRevenue', month, {
      pay: book.change('taxOnPay', month),
      spending: book.change('taxOnSpending', month),
      profits: book.change('taxOnProfits', month),
      property: book.change('otherStateIncome', month),
    });
    let benefits = 0;
    for (let g = 0; g < GROUPS; g++) {
      benefits += now.onBenefits[g]! * setup.benefitPay[g]!;
    }
    book.add('welfareCost', month, {
      benefits,
      support: sumOf(now.onSupport) * setup.supportPay + now.supportInLonger,
      pensions: now.leftForGood.onPension.reduce(
        (sum, count, g) => sum + count * now.leftForGood.pensionPay[g]!,
        0,
      ),
      disability: now.leftForGood.onDisability.reduce(
        (sum, count, g) => sum + count * now.leftForGood.disabilityPay[g]!,
        0,
      ),
      before:
        (now.before.benefits - setup.start.onBenefits) * setup.benefitPayBefore +
        (now.before.support - setup.support0) * setup.supportPay,
    });
    book.add('healthCost', month, { ill: sumOf(now.away.ill) * setup.healthPerIll });
    const theft = Math.max(-1, e.theft * without);
    book.add('policingCost', month, {
      crime:
        setup.policing *
        Math.max(-1, (1 - e.violenceWeight) * theft + e.violenceWeight * e.violence * without),
    });
    book.add('crimeCost', month, { crime: setup.crimeCost0 * theft });
    book.add('insuranceLosses', month, { crime: setup.insuranceLosses0 * theft });
    book.add('interestCost', month, {
      debt: book.change('publicDebt', month - 1) * setup.gdp0 * setup.rateOnNewDebt,
    });
    book.add('policyCost', month, {
      policy:
        now.levy +
        now.paidOut +
        sumOf(now.hiredByState) * setup.statePay +
        sumOf(now.onHours.map((count, g) => count * setup.savedCost(g))),
    });
    book.add('budgetBalance', month, {
      tax: book.change('taxRevenue', month),
      welfare: -book.change('welfareCost', month),
      health: -book.change('healthCost', month),
      policing: -book.change('policingCost', month),
      interest: -book.change('interestCost', month),
      policy: -book.change('policyCost', month),
      spending: (setup.stateCut ?? 0) * setup.gdp0,
    });
    // The debt is owed in money: when prices fall, what was owed last month weighs more in prices of the start.
    const prices = setup.priceLevel?.() ?? 1;
    const owed = book.series.publicDebt.values[month - 1]! * (state.pricesBefore / prices - 1);
    state.pricesBefore = prices;
    const byPricesBefore = state.debtByPrices;
    state.debtByPrices += owed;
    book.add('publicDebt', month, {
      balance:
        book.change('publicDebt', month - 1) -
        byPricesBefore -
        book.change('bankRescue', month - 1) -
        book.change('budgetBalance', month) / 12 / setup.gdp0,
      prices: state.debtByPrices,
      // Paid at once, so it isn't part of the yearly balance. Its interest is, and what falling prices add to it is in `prices`.
      rescue: book.change('bankRescue', month),
    });
  }

  return { step, importsMoved: () => state.importsMoved };
}
