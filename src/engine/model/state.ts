/** The state's books: taxes, what it pays, interest and debt. Today's rules, the standard implementation. */
import { byMoneys, type ByMoney } from './claims';
import { againstGdp } from './debt';
import type { Book } from './book';
import type { PeopleNow, Wanted, Work } from './month';
import { sumOf } from './numbers';
import type { Rules } from './rules';
import type { Start } from './start';
import type { Theft } from './theft';
import type { StateDebt } from './stateDebt';
import type { TaxesAtWork } from './taxation';

const GROUPS = 8;

export interface StateSetup {
  /** For experiments only: what the state no longer buys in a month, a share of GDP at the start a year. */
  readonly stateCut?: (month: number) => number;
  readonly start: Start;
  readonly taxes: TaxesAtWork;
  /** Part of what is bought that is made at home. */
  readonly kept: number;
  readonly gdp0: number;
  readonly profits0: number;
  /** Prices of this month against the start, where the country has money of its own. */
  readonly priceLevel?: () => number;
  /** What the state owed at the start by the money it is written in, dollars, and what a debt in each weighs this month. */
  readonly owes?: ByMoney;
  readonly weigh?: () => ByMoney;
  /** What one person on benefits gets, by group, and on basic support, dollars a year. */
  readonly benefitPay: readonly number[];
  readonly supportPay: number;
  readonly benefitPayBefore: number;
  readonly support0: number;
  readonly healthPerIll: number;
  readonly policing: number;
  readonly theft: Theft;
  /** What the state owes, to whom and at what rate, and the rate on it at the start. */
  readonly debt: StateDebt;
  readonly rateOnDebt: number;
  /** How far the central bank's rate, and what lenders expect of it over the years of a loan, stand from the start. */
  readonly bankMoved: () => number;
  readonly expectedMoved: () => number;
  readonly statePay: number;
  /** What a place on short hours costs the state, by group. */
  readonly savedCost: (g: number) => number;
}

export interface State {
  step(month: number, work: Work, wanted: Wanted, now: PeopleNow, book: Book): void;
  /** Share by which the country buys less from abroad than at the start, after the last step. */
  importsMoved(): number;
  /** The same by what people and companies want alone, and with what they buy at home instead. */
  importsLost(): { readonly byDemand: number; readonly inAll: number };
}

export function beginState(e: Rules, setup: StateSetup): State {
  const state = {
    importsMoved: 0,
    byDemand: 0,
    instead: 0,
    pricesBefore: 1,
    debtByPrices: 0,
    wornAway: 0,
  };

  function step(
    month: number,
    { without, labourIncome, jobsPart, informalNet }: Work,
    {
      wantedSpending,
      bySales,
      byBanks,
      byTax,
      lostAbroad,
      replaced,
      byRateInvesting,
      ...built
    }: Wanted,
    now: PeopleNow,
    book: Book,
  ): void {
    // Informal pay is paid in the hand, without income tax or social contributions.
    const incomeMove = (labourIncome - informalNet) / setup.start.labourIncome;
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
    const customs = wanted === 0 ? 0 : setup.taxes.onImports(imports) / wanted;
    // Buyers who take goods from here instead of foreign ones, less the parts from abroad that those need in turn.
    const instead = setup.start.imports > 0 ? (replaced * setup.kept) / setup.start.imports : 0;
    // Whom the others lose to is found by prices (trade.ts); only the parts are bought on top.
    state.byDemand = -imports;
    state.instead = instead;
    state.importsMoved =
      imports + (setup.start.imports > 0 ? replaced / setup.start.imports - instead : 0);
    const customsInstead =
      setup.taxes.onImports(imports - instead) - setup.taxes.onImports(imports);
    book.add('taxOnPay', month, {
      pay: setup.taxes.onPay({ jobs: jobsMove, pay: payMove, income: incomeMove }),
    });
    book.add('taxOnSpending', month, {
      spending:
        setup.taxes.onSpending(book.change('consumption', month), setup.start.consumption) +
        customs * wantedSpending,
      investment: customs * (homes + bySales + byBanks + byTax + byRateInvesting),
      abroad: -customs * lostAbroad * setup.start.exports,
      instead: customsInstead,
    });
    book.add('taxOnProfits', month, {
      profits: setup.taxes.onProfits(
        setup.profits0 > 0 ? book.change('profits', month) / setup.profits0 : 0,
      ),
      policy: now.levy,
    });
    const interest = setup.debt.interest(setup.bankMoved());
    const { byHolder, onReserves } = interest;
    book.add('interestHere', month, {
      banks: byHolder.banks,
      funds: byHolder.funds,
      others: byHolder.others,
      reserves: onReserves,
    });
    // Who lends in foreign money is taken to live abroad. What the state owes them weighs more when its own money falls.
    const inOtherMoney = book.part('debtOwed', 'moneys', month - 1) * setup.rateOnDebt;
    book.add('interestAbroad', month, { lenders: byHolder.abroad + inOtherMoney });
    const taxOnInterest = setup.taxes.onInterest(
      book.change('interestHere', month),
      setup.start.labourIncome,
    );
    const homesTax = setup.taxes.onHomes(book.change('housePrices', month));
    // The central bank belongs to the state: what it earns on the state's debt, less what it pays banks, comes back.
    const fromCentralBank = byHolder.central_bank - onReserves;
    const rentsTax = -now.rent.taxLost;
    book.add('otherStateIncome', month, {
      homes: homesTax,
      interest: taxOnInterest,
      centralBank: fromCentralBank,
      rents: rentsTax,
    });
    book.add('taxRevenue', month, {
      pay: book.change('taxOnPay', month),
      spending: book.change('taxOnSpending', month),
      profits: book.change('taxOnProfits', month),
      property: homesTax,
      interest: taxOnInterest,
      rents: rentsTax,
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
    book.add('policingCost', month, {
      crime:
        setup.policing *
        Math.max(
          -1,
          (1 - e.violenceWeight) * setup.theft.rise() + e.violenceWeight * e.violence * without,
        ),
    });
    book.add('interestCost', month, {
      debt: book.change('debtOwed', month - 1) * setup.rateOnDebt,
      bank: interest.byBank,
    });
    book.add('policyCost', month, {
      policy:
        now.levy +
        now.paidOut +
        sumOf(now.hiredByState) * setup.statePay +
        sumOf(now.onHours.map((count, g) => count * setup.savedCost(g))),
    });
    book.add('otherStateSpending', month, {
      bought: -(setup.stateCut?.(month) ?? 0) * setup.gdp0,
    });
    book.add('budgetBalance', month, {
      tax: book.change('taxRevenue', month),
      centralBank: fromCentralBank,
      welfare: -book.change('welfareCost', month),
      health: -book.change('healthCost', month),
      policing: -book.change('policingCost', month),
      interest: -book.change('interestCost', month),
      policy: -book.change('policyCost', month),
      spending: -book.change('otherStateSpending', month),
    });
    // The debt is owed in money: when prices fall, what was owed last month weighs more in prices of the start.
    const prices = setup.priceLevel?.() ?? 1;
    const weighsMore = state.pricesBefore / prices;
    // What is owed in foreign money is weighed anew each month, at what it and prices are worth then.
    const moneysBefore = book.part('debtOwed', 'moneys', month - 1);
    const owed = (book.series.debtOwed.values[month - 1]! - moneysBefore) * (weighsMore - 1);
    state.pricesBefore = prices;
    // What was borrowed since the start weighs less each year as prices rise as people expect. Its interest is counted in money.
    const worn = setup.debt.wornAway();
    const wornBefore = state.wornAway;
    state.wornAway += worn;
    const byPricesBefore = state.debtByPrices;
    state.debtByPrices += owed;
    const parts = {
      balance:
        book.change('debtOwed', month - 1) -
        byPricesBefore -
        moneysBefore +
        wornBefore -
        book.change('bankRescue', month - 1) * setup.gdp0 -
        book.change('budgetBalance', month) / 12,
      prices: state.debtByPrices,
      inflation: -state.wornAway,
      // The old debt in foreign money. New debt is taken to be made in its own.
      moneys: setup.owes && setup.weigh ? byMoneys(setup.owes, setup.weigh()) : 0,
      // Paid at once, so it isn't part of the yearly balance. Its interest is, and what falling prices add to it is in `prices`.
      rescue: book.change('bankRescue', month) * setup.gdp0,
    };
    book.add('debtOwed', month, parts);
    // Against the GDP of the same month, as statistics do. Both are in prices of the start, so prices are in it only once.
    book.add(
      'publicDebt',
      month,
      againstGdp(
        parts,
        book.series.debtOwed.values[month]!,
        setup.gdp0,
        book.series.gdp.values[month]!,
      ),
    );
    setup.debt.borrow({
      // A money that falls makes old debt in other moneys weigh more. That is no new loan.
      borrows:
        book.change('debtOwed', month) -
        parts.moneys -
        (book.change('debtOwed', month - 1) - moneysBefore) -
        owed +
        worn,
      weighsMore,
      expectedMoved: setup.expectedMoved(),
    });
  }

  return {
    step,
    importsMoved: () => state.importsMoved,
    importsLost: () => ({ byDemand: state.byDemand, inAll: state.byDemand + state.instead }),
  };
}
