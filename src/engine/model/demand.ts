/** What households, companies and other countries want to buy, compared with the start, by reason. */
import type { Pull } from './pull';
import type { Abroad, Missing } from './simulation';
import type { Book } from './book';
import { beginCapital } from './capital';
import type { CapitalPerPlace } from './capitalPerPlace';
import type { LoansHere } from './loansHere';
import type { OwnersHere } from './ownersHere';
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
import type { WorkersSpending } from './workersSpending';
import type { OwnHere } from './ownHere';
import type { ComesOnce } from './comesOnce';
import type { ShopTax } from './taxation';
import type { HomeMarket } from './homeMarket';
import type { IncomeHolders } from './incomeHolders';
import type { OwnersSpending } from './ownersSpending';
import type { Rules } from './rules';
import type { Start } from './start';

const GROUPS = 8;

export interface DemandSetup {
  readonly shopPrices?: (month: number) => ShopTax;
  readonly homeMarket?: HomeMarket;
  readonly start: Start;
  readonly gdp0: number;
  readonly healthPerIll: number;
  readonly policing: number;
  readonly theftRise: () => number;
  /** Part of what an answer pays to everyone that is spent. */
  readonly spentOfMore: number;
  /** The same for people with the least income. */
  readonly spentByPoorest: number;
  /** Part of the profits that belongs to owners abroad. */
  readonly ownedAbroad: number;
  readonly abroad: Abroad | undefined;
  /** For real crises: what is given and not worked out here. */
  readonly missing?: Missing | undefined;
  /** What prices do to trade. */
  readonly pull: Pull;
  /** What each kind of business makes by month against the start, read only: capital follows it. */
  readonly sectorSales: readonly Float64Array[];
  /** Capital of each kind at the start as years of what it adds, and of all together as years of GDP. */
  readonly capitalPerValueAdded: ArrayLike<number>;
  readonly capitalToGdp: number;
  /** The kind of business that is the state itself: its capital follows its budget. */
  readonly stateItself: number;
  /** What the state invests a year, buildings and machines, as a share of GDP. */
  readonly stateInvests: number;
  /** Companies know that orders for machines and buildings end once the gap is closed. Without it they build for such customers too. */
  readonly ordersEnd?: boolean | undefined;
  /**
   * How much capital goes into a place that is built this month, against the start, by the part of it that is replaced in a year. With
   * it the bank's rate moves what companies invest through this alone. Without it, by what money.ts adds.
   */
  readonly capitalPerPlace?: (wear: number) => CapitalPerPlace;
  /**
   * What people who were out of work before the shock get from the state now, against the start, dollars a year. Who finds work has the
   * pay and no longer the benefit. Without it they spend as if they had both.
   */
  readonly paidBefore?: (now: PeopleNow) => number;
  /** What people spend more this month because the state changed what it pays them (benefitsNow.ts), dollars a year. Without it nothing. */
  readonly byBenefits?: (month: number, now: PeopleNow) => number;
  /** What owners spend of a change in profits. Without it, a fixed part of what dividends were measured to be. */
  readonly ownersSpending?: OwnersSpending;
  readonly holders?: IncomeHolders;
  readonly banks?: { readonly lending: Float64Array; readonly kept: Float64Array };
  /** What people at work spend of a change in their pay. Without it, the same part whether it lasts or not. */
  readonly workersSpending?: WorkersSpending;
  /**
   * What people spend more this month because loans that they already have cost less, dollars a year. With it the bank's rate moves what
   * people spend through this alone. Without it, by what money.ts adds.
   */
  readonly byLoans?: LoansHere['spend'];
  /** What people spend more this month who aren't short of money, because the rate moved, dollars a year. Without it they don't answer. */
  readonly byOwning?: OwnersHere['spend'];
  /** What people own against what they want to own (ownBook.ts). Without it nobody counts what was put aside. */
  readonly ownHere?: Pick<OwnHere, 'spend' | 'upkeep'> | undefined;
  /** What people here earn on orders that end. Without it they take it for lasting. */
  readonly comesOnce?: ComesOnce | undefined;
  /** The part of profits that the state takes at the start. Read only with severance. */
  readonly takesOfProfit?: number;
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
  // All investment but homes and what the state builds, US dollars a year at the start.
  const allInvested = sectors.invested * gdp;
  // The state buys its machines, software and arms by its budget too, so only the rest is what companies invest.
  const ofState = Math.max(0, setup.stateInvests - sectors.building[3]!) * gdp;
  const invested = Math.max(0, allInvested - ofState);
  // What households build and repair.
  const homesNew0 = sectors.building[0]! * gdp;
  const homesRepair0 = sectors.building[1]! * gdp;
  // Households follow what they earn after some months.
  const homes = { push: 0, average: 0 };
  const capital = beginCapital({
    valueAdded: sectors.valueAdded,
    perValueAdded: setup.capitalPerValueAdded,
    toGdp: setup.capitalToGdp,
    state: setup.stateItself,
    invested: invested / gdp,
    expectMonths: e.salesExpectedMonths,
    gapMonths: e.capitalGapMonths,
    soldToBuilders:
      setup.ordersEnd && allInvested > 0
        ? sectors.byInvestment.map(part => (part * invested) / allInvested)
        : undefined,
  });
  const perPlace = setup.capitalPerPlace?.(capital.replaced);
  const made = new Float64Array(sectors.count);
  /**
   * Last month, in US dollars a year: what was asked for to go into the capital, the same without what the bank's rate added, and all
   * investment that was asked for.
   */
  const asked = { capital: invested, atUsualRate: invested, all: setup.start.investment };
  /** What companies got delivered last month for their capital, beyond the start, US dollars a year. */
  let investedMore = 0;
  /** What companies paid last month who was let go, US dollars a year. */
  let paidToLeave = 0;

  function askFor(
    month: number,
    {
      without,
      payGap,
      payGapBy,
      shortBy,
      stillAtWork,
      atUsualPay,
      pricesGainKept,
      informalNet,
      informalNetIn,
      severance,
    }: Work,
    badLoans: number,
    money: MoneyNow,
    now: PeopleNow,
    book: Book,
  ): Wanted {
    const byJobless = -sumOf(now.spendingLost);
    // People who found work in another group earn what that group pays.
    const moved = Math.max(0, stillAtWork - atUsualPay);
    const extraWork = Math.max(0, atUsualPay - stillAtWork);
    const perPay = sumOf(setup.start.mpc) / GROUPS;
    const benefitsBefore = setup.paidBefore?.(now);
    // What companies got last month beyond what the capital that they added needs to stay as it is.
    const upkeep = setup.ownHere?.upkeep() ?? 0;
    // Of what was asked for last month, all buyers got the same part.
    const delivered = Math.max(0, setup.start.investment + book.change('investment', month - 1));
    const got = month > 1 && asked.all > 0 ? delivered / asked.all : 1;
    const once = setup.comesOnce?.step(investedMore - upkeep, got);
    const severanceKept = severance?.kept ?? 0;
    const byWorkers = setup.workersSpending?.({
      shortBy,
      byWhere: extraWork - moved + (benefitsBefore ?? 0) + severanceKept,
      byPrices: pricesGainKept,
      ...((once ?? severance) && { once: (once?.pay ?? 0) + severanceKept }),
    });
    const movedPay = -(moved - extraWork - severanceKept) * perPay;
    const byWhere =
      byWorkers?.byWhere ??
      (benefitsBefore === undefined ? movedPay : movedPay + benefitsBefore * perPay);
    const fromPay = -(payGap + (moved - extraWork - severanceKept) * perPay);
    const byPay = byWorkers
      ? sumOf(byWorkers.byGroup) + byWorkers.byWhere
      : benefitsBefore === undefined
        ? fromPay
        : fromPay + benefitsBefore * perPay;
    // Of a dollar more profit, households get a part as dividends and spend a part of that. What belongs to owners abroad isn't
    // spent here, and what comes from companies abroad is.
    const perDollar = e.dividends * e.dividendsSpent * e.perOwnedHere;
    const fromAbroad =
      setup.holders?.received[month] ?? setup.abroad?.profitsReceived?.[month] ?? 0;
    const passed = setup.holders
      ? setup.holders.paidHere[month]! - (1 - setup.ownedAbroad) * now.payoutMoved
      : 0;
    const byOwned = setup.ownHere?.spend() ?? 0;
    const byThem = setup.ownersSpending?.step({
      afterTax:
        book.change('profits', month - 1) -
        book.change('taxOnProfits', month - 1) -
        book.change('taxOnSpending', month - 1) +
        book.part('taxOnSpending', 'changed', month - 1) +
        book.part('taxOnSpending', 'duties', month - 1) -
        (setup.banks?.kept[month - 1] ?? 0),
      invested: investedMore,
      upkeep,
      fromAbroad,
      passed,
      // Profits are those of last month, and so is what companies paid who had to go.
      ...((once ?? paidToLeave > 0) && {
        once: (once?.profit ?? 0) - paidToLeave * (1 - (setup.takesOfProfit ?? 0)),
      }),
    });
    paidToLeave = severance?.paid ?? 0;
    const gross = now.payoutMoved * perDollar;
    const byOwners = byThem?.owners ?? gross + passed * perDollar;
    const byOwnersAbroad = byThem?.ownersAbroad ?? -setup.ownedAbroad * gross;
    const byProfitsAbroad = byThem?.profitsAbroad ?? fromAbroad * perDollar;
    // Interest is income from what someone owns, as dividends are, and is spent alike.
    const byInterest = now.interestHere(month) * e.dividendsSpent;
    const byTheft = now.stolen * setup.spentByPoorest;
    const byHomeTax =
      -(setup.homeMarket?.tax?.(book.change('housePrices', month)) ?? 0) * e.dividendsSpent;
    const byHomes = e.wealth * book.change('housePrices', month) * setup.start.consumption;
    const byPolicy = now.levy * setup.spentOfMore;
    // The same by who cuts it, for what each kind of business loses. Owners and everyone shared alike are buyers of their own.
    for (let g = 0; g < GROUPS; g++) {
      const cut = byWorkers ? -byWorkers.byGroup[g]! : payGapBy[g]!;
      byBuyer[g] = -now.spendingLost[g]! - cut - now.savedOutOfWorry[g]!;
    }
    const byBenefits = setup.byBenefits?.(month, now) ?? 0;
    // Rent only changes hands. It is no part of what companies sell less, see buyersOf in start.ts.
    // The prices behind byPrices are those of everything but rent (kindPrices.ts), so tenants get this gain once.
    const byRents = now.rent.tenantsSpend - now.rent.landlordsCut;
    byBuyer[OWNERS] =
      byHomeTax + byOwners + byOwnersAbroad + byProfitsAbroad + byInterest - now.rent.landlordsCut;
    // The rate comes last, so that the sum of today's terms keeps its order.
    const byLoans = setup.byLoans?.(month, money) ?? money.spendingPush;
    let byRate = byLoans;
    if (setup.byOwning) {
      const byOwning = setup.byOwning(month, money);
      byRate += byOwning;
      // Who isn't short of money isn't the same as who owns companies, but a run has no buyer that is nearer.
      byBuyer[OWNERS] += byOwning;
    }
    const byWorry = -sumOf(now.savedOutOfWorry);
    // Pay that buys more is spent as pay is.
    const byPrices = byWorkers?.byPrices ?? pricesGainKept * perPay;
    // Debts are owed in money. When prices are lower than people expected when they borrowed, those who owe pay more of what they
    // have and cut more than those owed to them spend more: Auclert's measure of the whole, per share of the price level.
    const byDebts = e.fisher * money.pricesAgainstLoans * setup.start.consumption;
    const budget =
      byJobless +
      byPay +
      byOwners +
      byOwnersAbroad +
      byProfitsAbroad +
      byInterest +
      byTheft +
      byHomes +
      byHomeTax +
      byRents +
      byPolicy +
      byRate +
      byWorry +
      byPrices +
      byDebts +
      byBenefits +
      byOwned;
    const atShop = setup.shopPrices?.(month);
    const byShop = atShop?.volume(setup.start.consumption + budget) ?? 0;
    const wantedSpending = budget + byShop;
    byBuyer[EVERYONE] =
      byWhere +
      byShop +
      byTheft +
      byHomes +
      now.rent.tenantsSpend +
      byPolicy +
      byLoans +
      byPrices +
      byDebts +
      byBenefits +
      byOwned;
    // What companies got of what they asked for went into the capital.
    if (month > 1 && asked.all > 0) {
      const part = invested > 0 ? got / invested : 0;
      // Places with less capital in them make as much, so then the capital counts by the places that were built.
      capital.build(
        (perPlace ? asked.atUsualRate : asked.capital) * part,
        asked.atUsualRate * part,
      );
      investedMore = (asked.capital * part - 1) * invested;
    }
    // Each kind of business goes by what it sells itself: it replaces what wears out and closes the gap to what it needs.
    for (let s = 0; s < sectors.count; s++) {
      const sold = setup.sectorSales[s]![month - 1]!;
      made[s] = setup.comesOnce?.staying(s, sold) ?? sold;
    }
    const bySales = (capital.want(made) - 1) * invested;
    // Banks and taxes take a share of what companies still want to invest, so it never falls below nothing.
    // The part banks can still finance multiplies orders after taxes and income. No credit means no financed purchases.
    const { missing } = setup;
    const bank = setup.banks?.lending[month];
    const firmsGiven = missing?.financed?.companies?.[month];
    const financed = firmsGiven ?? bank;
    const forHomes = missing?.financed?.homes?.[month] ?? bank;
    const byDefaults = -e.credit * 100 * Math.max(0, badLoans - e.creditFrom);
    const pushByBanks = financed === undefined ? byDefaults : 0;
    const pushLoans = forHomes === undefined ? byDefaults : 0;
    const push = pushByBanks + now.taxPush;
    const perPush = push === 0 ? 0 : ((invested + bySales) * Math.expm1(push)) / push;
    const byTax = now.taxPush * perPush;
    // Households build and repair by what they earn, against the start. Banks lend as little for new homes as for businesses.
    const earned =
      setup.start.labourIncome > 0
        ? book.change('labourIncome', month - 1) / setup.start.labourIncome
        : 0;
    homes.push += (Math.log(Math.max(0.01, 1 + earned)) - homes.push) / e.homesMonths;
    // In step with income for good, and more for as long as income stands below its own slow average: who waits builds later.
    homes.average += (homes.push - homes.average) / e.homesWaitMonths;
    const market = setup.homeMarket?.building;
    const pushIncome = market
      ? 0
      : e.homesNew * homes.push + e.homesWait * (homes.push - homes.average);
    const pushNew = pushIncome + pushLoans;
    const perPushNew = pushNew === 0 ? 0 : (homesNew0 * Math.expm1(pushNew)) / pushNew;
    // Given for both together, so both move alike, and never by more than all of them.
    const observed = missing?.homes;
    const homes0 = homesNew0 + homesRepair0;
    const given = observed && homes0 > 0 ? Math.max(-1, (observed[month]! * gdp) / homes0) : 0;
    const buildByValue =
      !observed && market ? market.order(book.series.housePrices.values[month]!, homesNew0) : 0;
    const byHomesNew = observed ? homesNew0 * given : pushIncome * perPushNew + buildByValue;
    const byBanksHomes = observed
      ? 0
      : forHomes === undefined
        ? market
          ? Math.expm1(pushLoans) * Math.max(0, homesNew0 + byHomesNew)
          : pushLoans * perPushNew
        : (forHomes - 1) * Math.max(0, homesNew0 + byHomesNew);
    const byHomesRepair =
      homesRepair0 * (observed ? given : Math.expm1(e.homesRepair * homes.push));
    const forFirms =
      financed === undefined
        ? pushByBanks * perPush
        : (financed - 1) * Math.max(0, invested + bySales + byTax);
    const byBanks = forFirms + byBanksHomes;
    const atUsualRate = bySales + byTax + forFirms;
    const byRateInvesting = perPlace
      ? Math.max(0, invested + atUsualRate) * (perPlace(money) - 1)
      : // Only orders that can get finance respond to a lower rate.
        money.investmentPush * (firmsGiven ?? 1);
    const businesses = atUsualRate + byRateInvesting;
    const businessMove = allInvested > 0 ? businesses / allInvested : 0;
    building[0] = byHomesNew + byBanksHomes;
    building[1] = byHomesRepair;
    building[2] = businessMove * sectors.building[2]! * gdp;
    building[3] = 0;
    asked.capital = Math.max(0, invested + businesses);
    asked.atUsualRate = Math.max(0, invested + businesses - byRateInvesting);
    asked.all = setup.start.investment + businesses + byHomesNew + byBanksHomes + byHomesRepair;
    setup.pull.step(money);
    // Never more than all: what other countries no longer buy, less what they buy because goods from here got cheaper.
    const lostAbroad = Math.min(
      1,
      missing && setup.start.exports > 0
        ? (-missing.exports[month]! * gdp) / setup.start.exports
        : (setup.abroad?.exportsLost[month] ?? 0) - setup.pull.exports(month),
    );
    const replaced = Math.min(1, setup.pull.replaced(month)) * Math.max(0, setup.start.imports);

    return {
      health: sumOf(now.away.ill) * setup.healthPerIll,
      policing:
        setup.policing *
        Math.max(
          -1,
          (1 - e.violenceWeight) * setup.theftRise() + e.violenceWeight * e.violence * without,
        ),
      byJobless,
      byPay,
      byOwners,
      byOwnersAbroad,
      byProfitsAbroad,
      byInterest,
      byTheft,
      byHomes,
      byHomeTax,
      buildByValue,
      byRents,
      byPolicy,
      byRate,
      byWorry,
      wantedSpending,
      ...(atShop && { atShop, byShop }),
      bySales,
      byBanks,
      byHomesNew,
      byHomesRepair,
      byBanksHomes,
      building,
      byTax,
      informalNet,
      informalNetIn,
      lostAbroad,
      replaced,
      byRateInvesting,
      byPrices,
      byDebts,
      byBenefits,
      byOwned,
      byBuyer,
      capital: capital.atUsualRate,
      capitalReplaced: capital.replaced,
    };
  }

  return { askFor };
}
