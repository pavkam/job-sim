import type { ShopTax } from '../taxation';

/** Changes in what is asked for, US dollars a year: spending of households by reason, then investment. */
export interface Wanted {
  readonly atShop?: ShopTax;
  readonly byShop?: number;
  /** Extra annual orders for care and public safety. The state pays only for the part delivered. */
  readonly health: number;
  readonly policing: number;
  /** Spending of what the chosen answer pays to everyone, and investment that its tax on profits prevents. */
  readonly byPolicy: number;
  readonly byTax: number;
  readonly byJobless: number;
  readonly byPay: number;
  /** As if all owners lived here, what those abroad take from it, and what owners here spend of profits from abroad. */
  readonly byOwners: number;
  readonly byOwnersAbroad: number;
  readonly byProfitsAbroad: number;
  /** What those who hold the state's debt here spend of the interest they get. */
  readonly byInterest: number;
  /** What those who steal use of it. They live on it, so they use as much of it as people with the least income. */
  readonly byTheft: number;
  readonly byHomes: number;
  readonly byHomeTax?: number;
  readonly buildByValue?: number;
  /** What tenants spend more on other things because they pay less rent, less what their landlords cut. */
  readonly byRents: number;
  readonly wantedSpending: number;
  readonly bySales: number;
  readonly byBanks: number;
  /**
   * What households build and repair less than at the start, US dollars a year, because they earn less (byHomes...) and because banks
   * lend less for new homes (part of byBanks, as bySales and byBanks are for businesses).
   */
  readonly byHomesNew: number;
  readonly byHomesRepair: number;
  readonly byBanksHomes: number;
  /** What builders sell less to each of their buyers, US dollars a year: new homes, repairs, businesses and the state (BUILDERS_BUYERS). */
  readonly building: Float64Array;
  /** What companies sell less because buyers go to people in informal work, dollars a year of what is made here (Work.informalNet). */
  readonly informalNet: number;
  readonly informalNetIn?: ArrayLike<number> | undefined;
  /** Share of the exports that other countries no longer buy. */
  readonly lostAbroad: number;
  /** What people here buy at home instead of abroad because goods from here got cheaper against those, dollars a year. */
  readonly replaced: number;
  /** What the central bank's rate changes in what households and companies spend. The first is part of wantedSpending. */
  readonly byRate: number;
  readonly byRateInvesting: number;
  /** What those in work put aside because they fear for their jobs. Part of wantedSpending. */
  readonly byWorry: number;
  /** What households buy more because their pay buys more, part of wantedSpending, dollars a year. */
  readonly byPrices: number;
  /** What households buy less because their debts weigh more where prices fell, part of wantedSpending, dollars a year. */
  readonly byDebts: number;
  /** What those who get money from the state spend more because it pays them more, part of wantedSpending, dollars a year. */
  readonly byBenefits: number;
  /** What people spend more because they own more than they want to, part of wantedSpending, dollars a year. */
  readonly byOwned: number;
  /**
   * What households spend less than at the start, by who: the 8 groups, owners and everyone (see BUYERS). Adds up to
   * wantedSpending. Sales of each kind of business follow it, because each buyer cuts other things first.
   */
  readonly byBuyer: Float64Array;
  /** The capital each kind of business has and would also have at the bank's usual rate, against its start. Read only. */
  readonly capital: Float64Array;
  /** The part of all capital that is replaced in a year for it to stay as it is (capital.ts). */
  readonly capitalReplaced: number;
}
