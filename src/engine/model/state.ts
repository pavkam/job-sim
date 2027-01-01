/** The state's books: taxes, what it pays, interest and debt. Today's rules, the standard implementation. */
import { equation } from './named';
import type { FundHere } from './fundHere';
import type { MaterialsNow } from './materials';
import type { Benefits } from './benefitsNow';
import { byMoneys, type ByMoney } from './claims';
import { againstGdp } from './debt';
import type { Book } from './book';
import type { PeopleNow, Wanted, Work } from './month';
import { sumOf } from './numbers';
import type { Start } from './start';
import type { HoldingNow } from './reserves';
import type { StateDebt } from './stateDebt';
import type { TaxesAtWork } from './taxation';

export interface StateSetup {
  readonly raw?: () => MaterialsNow;
  readonly fund?: FundHere;

  readonly localSales?: {
    readonly households: Float64Array;
    readonly selfEmployed: Float64Array;
    readonly imports: Float64Array | undefined;
  };
  readonly property?: (month: number) => number;
  readonly interestReceived?: (month: number) => number;
  /** For experiments only: what the state no longer buys in a month, a share of GDP at the start a year. */
  readonly stateCut?: (month: number) => number;
  /** Of what it ordered this month, what never came, dollars a year (output.ts). */
  readonly undelivered: () => number;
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
  /** By which part the tax on profits is higher in a month than at the start (higherBy). */
  readonly profitTaxHigher: (month: number) => number;
  /** What it pays people, as those who get it read it too. */
  readonly benefits: Benefits;
  /** What the state owes, to whom and at what rate, and the rate on it at the start. */
  readonly debt: StateDebt;
  readonly rateOnDebt: number;
  /** How far the central bank's rate, and what lenders expect of it over the years of a loan, stand from the start. */
  readonly bankMoved: () => number;
  readonly expectedMoved: () => number;
  /** What the central bank brings and pays by holding its money close to another. Absent where it holds none. */
  readonly holding?: () => HoldingNow | undefined;
  readonly statePay: number;
  /** What a place on short hours costs the state, by group. */
  readonly savedCost: (g: number) => number;
}

export interface State {
  interestSent(): number;
  step(month: number, work: Work, wanted: Wanted, now: PeopleNow, book: Book): void;
  /** Share by which the country buys less from abroad than at the start, after the last step. */
  importsMoved(): number;
  /** The same by what people and companies want alone, and with what they buy at home instead. */
  importsLost(): { readonly byDemand: number; readonly inAll: number };
}

export function beginState(setup: StateSetup): State {
  const state = {
    interestSent: 0,
    importsMoved: 0,
    byDemand: 0,
    instead: 0,
    pricesBefore: 1,
    debtByPrices: 0,
    wornAway: 0,
  };

  function step(
    month: number,
    { taxOnPay, taxOnPayHigher, forShorterHours }: Work,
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
    // Replacement imports and the parts saved on cancelled exports enter the foreign
    // account together with the missing export invoices. Do not book them again in byDemand.
    const extra =
      setup.start.imports > 0 ? (setup.localSales?.imports?.[month] ?? 0) / setup.start.imports : 0;
    state.importsMoved += extra;
    const customsInstead =
      setup.taxes.onImports(imports - instead + extra) - setup.taxes.onImports(imports);
    book.add('taxOnPay', month, {
      pay: equation(
        'taxMove',
        setup.taxes.onPay(
          taxOnPay + (setup.localSales?.selfEmployed[month] ?? 0) * setup.start.taxOnPay,
        ),
      ),
      changed: equation('extraTax', taxOnPayHigher),
    });
    const paidExtra = setup.localSales?.households[month] ?? 0;
    const bought = Math.max(0, book.series.consumption.values[month]! + paidExtra);
    book.add('taxOnSpending', month, {
      changed: (built.atShop?.sales ?? 0) * bought,
      duties: (built.atShop?.customs ?? 0) * bought,
      spending:
        setup.taxes.onSpending(
          book.change('consumption', month) + paidExtra,
          setup.start.consumption,
        ) +
        customs * wantedSpending,
      investment: customs * (homes + bySales + byBanks + byTax + byRateInvesting),
      abroad: -customs * lostAbroad * setup.start.exports,
      instead: customsInstead,
    });
    const raw = setup.raw?.();
    // Mining royalties and profit tax on producers are already in the state's share.
    const onProfits = setup.taxes.onProfits(
      setup.profits0 > 0
        ? (book.change('profits', month) + (raw?.makersLose ?? 0)) / setup.profits0
        : 0,
    );
    book.add('taxOnProfits', month, {
      profits: onProfits,
      policy: now.levy,
      changed: setup.profitTaxHigher(month) * (book.series.taxOnProfits.baseline + onProfits),
    });
    const interest = setup.debt.interest(setup.bankMoved());
    const { byHolder, onReserves } = interest;
    const holding = setup.holding?.();
    book.add('interestHere', month, {
      abroad: setup.interestReceived?.(month) ?? 0,
      banks: byHolder.banks,
      funds: byHolder.funds,
      others: byHolder.others,
      reserves: holding ? onReserves + holding.paidHere : onReserves,
    });
    // Who lends in foreign money is taken to live abroad. What the state owes them weighs more when its own money falls.
    const inOtherMoney = book.part('debtOwed', 'moneys', month - 1) * setup.rateOnDebt;
    const toLenders = byHolder.abroad + inOtherMoney;
    state.interestSent = toLenders;
    // What the central bank earns on the money of others comes from abroad, and goes to the state and to those here who hold its paper.
    book.add('interestAbroad', month, {
      lenders: holding ? toLenders - holding.brings - holding.paidHere : toLenders,
    });
    const taxOnInterest = setup.taxes.onInterest(
      book.change('interestHere', month),
      setup.start.labourIncome,
    );
    const homesTax = setup.taxes.onHomes(book.change('housePrices', month));
    // The central bank belongs to the state: what it earns on the state's debt, less what it pays banks, comes back. So does what it earns
    // on the money of others that it bought to hold its own, less what it pays for that.
    const onDebt = byHolder.central_bank - onReserves;
    const fromCentralBank = holding ? onDebt + holding.brings : onDebt;
    const rentsTax = -now.rent.taxLost;
    const property = setup.property?.(month) ?? 0;
    const materials = 0 - (raw?.stateLoses ?? 0);
    book.add('taxRevenue', month, {
      materials,
      pay: book.change('taxOnPay', month),
      spending: book.change('taxOnSpending', month),
      profits: book.change('taxOnProfits', month),
      property: homesTax,
      interest: taxOnInterest,
      rents: rentsTax,
    });
    const paid = setup.benefits.now(month, now);
    book.add('welfareCost', month, {
      ...paid.more,
      // By law it is a benefit for the hours without work.
      ...(forShorterHours && { benefits: paid.more.benefits + forShorterHours }),
      changed: 0 - paid.less,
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
      missing: -setup.undelivered(),
    });
    const beforeFund = {
      property,
      tax: book.change('taxRevenue', month),
      centralBank: fromCentralBank,
      welfare: -book.change('welfareCost', month),
      health: -book.change('healthCost', month),
      policing: -book.change('policingCost', month),
      interest: -book.change('interestCost', month),
      policy: -book.change('policyCost', month),
      spending: -book.change('otherStateSpending', month),
    };
    // Receipts of the budget and those of the fund together still equal gross
    // mining income. The fund settles only after every other bill is known.
    const fund =
      setup.fund?.settle(month, -materials, materials - sumOf(Object.values(beforeFund))) ?? 0;
    book.add('otherStateIncome', month, {
      property,
      homes: homesTax,
      interest: taxOnInterest,
      centralBank: fromCentralBank,
      rents: rentsTax,
      materials,
      fund,
    });
    book.add('budgetBalance', month, { ...beforeFund, fund });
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
      balance: equation(
        'balances',
        book.change('debtOwed', month - 1) -
          byPricesBefore -
          moneysBefore +
          wornBefore -
          book.change('bankRescue', month - 1) * setup.gdp0 -
          equation('newDebt', equation('balanceChange', book.change('budgetBalance', month)) / 12),
      ),
      prices: equation('pricesDebt', state.debtByPrices),
      inflation: equation('inflationDebt', -state.wornAway),
      // The old debt in foreign money. New debt is taken to be made in its own.
      moneys: equation(
        'foreignDebt',
        setup.owes && setup.weigh ? byMoneys(setup.owes, setup.weigh()) : 0,
      ),
      // Paid at once, so it isn't part of the yearly balance. Its interest is, and what falling prices add to it is in `prices`.
      rescue: equation('bankDebt', book.change('bankRescue', month) * setup.gdp0),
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
    interestSent: () => state.interestSent,
    importsMoved: () => state.importsMoved,
    importsLost: () => ({ byDemand: state.byDemand, inAll: state.byDemand + state.instead }),
  };
}
