/**
 * The month: what each stage hands to the next, and the order in which they run. The order matters to the last bit, so stages
 * don't sort themselves. See docs/ARCHITECTURE.md.
 */
import type { RentNow } from './tenants';

/** What a month at work and out of work comes to, for the parts of the model that follow. */
export interface Work {
  /** Share of the starting workforce that lost its place at work, wherever it is now. */
  readonly without: number;
  /**
   * The same people, each counted by the part of their pay after tax that nothing replaces: 1 without any income, 0.4 on benefits of
   * 60%, and what is missing in informal work, on shorter hours or in a job from the state. Loans fail by this.
   */
  readonly incomeLost: number;
  readonly labourIncome: number;
  /** Income tax and contributions that people at work pay out of their pay, dollars a year (payTax.ts). */
  readonly taxOnPay: number;
  /** What people cut because they are paid less, after tax. */
  readonly payGap: number;
  /** The same by group, the parts of payGap. Labour's own array, read only. */
  readonly payGapBy: Float64Array;
  /** What everyone at work would have after tax at usual pay, by the group they came from, and by the group they work in. */
  readonly stillAtWork: number;
  readonly atUsualPay: number;
  readonly payLost: number;
  /** What the same pay buys more because prices fell, dollars a year. Part of labourIncome. */
  readonly pricesGain: number;
  /** What of it is left after tax. */
  readonly pricesGainKept: number;
  /** What buyers pay people who fell back on informal work and no longer spend at companies, dollars a year (informal.ts). */
  readonly informalNet: number;
  /** What companies pay less for the same work because more people look for it, dollars a year. */
  readonly paySaved: number;
}

/** Changes in what is asked for, US dollars a year: spending of households by reason, then investment. */
export interface Wanted {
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
  /**
   * What households spend less than at the start, by who: the 8 groups, owners and everyone (see BUYERS). Adds up to
   * wantedSpending. Sales of each kind of business follow it, because each buyer cuts other things first.
   */
  readonly byBuyer: Float64Array;
  /** The capital each kind of business has and would also have at the bank's usual rate, against its start. Read only. */
  readonly capital: Float64Array;
}

/**
 * Prices, the central bank's rate and what they do to demand this month. Under the money 'none' prices stand still and the rate
 * stays at its start, so nothing here moves.
 */
export interface MoneyNow {
  /** Rise of all prices over a year, rents among them. */
  readonly inflation: number;
  /** Prices of everything but rent against the start, which is 1. What tenants pay is measured in them. */
  readonly priceLevel: number;
  /** The central bank's rate, a share a year. Where its level isn't known, only its change against the start means something. */
  readonly policyRate: number;
  /** That rate after inflation. */
  readonly realRate: number;
  /** How far the rate pushes demand, in its own units. */
  readonly ratePush: number;
  /** What the rate adds to what households and companies spend, dollars a year. */
  readonly spendingPush: number;
  readonly investmentPush: number;
  /** What households pay against the start for the same goods, from costs alone: what they buy from abroad doesn't get cheaper. */
  readonly costLevel: number;
  /** Prices, without rents, against those that people reckoned with when they took the loans that they still owe: 0 where all came as expected. */
  readonly pricesAgainstLoans: number;
  /** What the country's money is worth against all others, 1 at the start (worth.ts). */
  readonly value: number;
  /** What is made here costs against the start, in the country's own money: all of it, and from what it costs to make it alone. */
  readonly homePrice: number;
  readonly homeCost: number;
  /** How much dearer what is bought abroad is in the shops by now, because the money is worth less. Below 0 cheaper. */
  readonly importsDearer: number;
  /**
   * The mean of the rate people expect over the coming years, a share a year: the bank's rule as they see it. The rate stays as far
   * from its start as now while the gap lasts, as long as its shrinking over the past year says, then comes back to the start
   * within the lag of rate_on_gdp. A long rate is this mean; it needs no number of its own. Undefined where nobody publishes the
   * rate and its anchor isn't in the run: a change of it is still known (`realRate`), its level isn't.
   */
  readonly expectedRate: (years: number) => number | undefined;
  /** How far the bank's rate and that mean have moved from their start: known also where nobody publishes the rate. */
  readonly rateMoved: number;
  readonly expectedMoved: (years: number) => number;
}

/** Who buys: the 8 groups first, then owners, then what everyone shares alike. */
export const OWNERS = 8;
export const EVERYONE = 9;
export const BUYERS = 10;

/**
 * What the labour market and the state's answers hold this month, for the blocks that follow. Read only: the arrays are those of
 * the labour market itself, by group, so nothing is copied.
 */
export interface PeopleNow {
  readonly atWork: Float64Array;
  readonly onBenefits: Float64Array;
  /** On benefits that an answer pays for longer. */
  readonly onLonger: Float64Array;
  readonly onSupport: Float64Array;
  readonly stillLooking: Float64Array;
  /** Who lost their job and lives from informal work. They are among `atWork`. */
  readonly informal: Float64Array;
  readonly hiredByState: Float64Array;
  readonly onHours: Float64Array;
  readonly away: {
    readonly leftWorkforce: Float64Array;
    readonly ill: Float64Array;
    readonly crime: Float64Array;
  };
  /**
   * Who retired after a layoff and gets a pension, and who is too ill to work and gets a disability benefit, by group, and what one
   * of them gets a year, after tax. They are among away.leftWorkforce and away.ill, never on benefits.
   */
  readonly leftForGood: {
    readonly onPension: Float64Array;
    readonly onDisability: Float64Array;
    readonly pensionPay: readonly number[];
    readonly disabilityPay: readonly number[];
  };
  /** Out of work before the shock. */
  readonly before: {
    readonly benefits: number;
    readonly support: number;
    readonly noIncome: number;
  };
  /** Share of pay after tax that benefits replace now. */
  readonly benefitRate: number;
  /** What the chosen answer pays out this month, and takes in as a levy, dollars a year. */
  readonly paidOut: number;
  readonly levy: number;
  /** Basic support paid to those who an answer keeps on benefits for longer. */
  readonly supportInLonger: number;
  /** What households of people out of work spend less than at the start, by group, dollars a year. */
  readonly spendingLost: Float64Array;
  /** Part of what people at work earn that is left after tax, by group. Labour's own array, read only. */
  readonly keptPart: Float64Array;
  /** Push on investment from the answer that taxes profits, in log points. */
  readonly taxPush: number;
  /** What owners have got so far of a change in profits after tax. Written by society. */
  readonly payoutMoved: number;
  /** What those who hold the state's debt here have more to spend from its interest, after tax, dollars a year. Written by that debt. */
  readonly interestHere: number;
  /** What a change in rents moves between tenants, landlords and the state. Written by tenants.ts. */
  readonly rent: Pick<RentNow, 'tenantsSpend' | 'landlordsCut' | 'taxLost'>;
  /** What is stolen from companies more than at the start, dollars a year. Those who steal have it. Written by theft. */
  readonly stolen: number;
  /** What those in work save more because they fear for their jobs, by group, dollars a year. Written by worry. */
  readonly savedOutOfWorry: Float64Array;
  /** Share less that each person in work gets done, for the same reason. Written by worry. */
  readonly lessDone: number;
}

/** The stages of one month, as the run of a country implements them. */
export interface Stages {
  /** What the state does about it, if anything. */
  answer(month: number): void;
  /** Jobs that end or open: drawn, after last month's sales, and because pay fell. */
  loseJobs(month: number): void;
  /** Who applies where. Returns the chance that someone else's place comes free. */
  fillOpenings(): number;
  findWork(turnover: number): void;
  /** Benefits run out, people give up, fall ill, turn to crime or die early. */
  leaveOrWait(month: number): void;
  /** Closes the month of the ledger of people. */
  closePeople(month: number): void;
  movePay(): void;
  countWork(month: number): Work;
  /** How much people fear for their jobs, and what follows from it for those who have one. */
  moveWorry(month: number): void;
  /** Prices and the central bank's rate. */
  moveMoney(month: number, work: Work): MoneyNow;
  /** What homes are worth and how many mortgages go unpaid. */
  moveHomes(month: number, work: Work): void;
  /** Offices, loans and banks. Returns the share of bad loans. */
  moveDebts(month: number, work: Work): number;
  /** What the state pays when too many loans fail. Lending doesn't loosen by it. */
  rescueBanks(month: number): void;
  /** Inequality, resentment and unrest. */
  moveSociety(month: number, work: Work): void;
  askFor(month: number, work: Work, badLoans: number, money: MoneyNow): Wanted;
  makeAndSell(month: number, wanted: Wanted): void;
  keepTheBooks(month: number, work: Work, wanted: Wanted): void;
  /** How hard people look, which some answers change. */
  effort(): number;
}

/** One month, in today's order. */
export function runMonth(month: number, stages: Stages): void {
  stages.answer(month);
  stages.loseJobs(month);
  const turnover = stages.fillOpenings();
  stages.findWork(turnover * stages.effort());
  stages.leaveOrWait(month);
  stages.closePeople(month);
  stages.movePay();
  const work = stages.countWork(month);
  stages.moveWorry(month);
  const money = stages.moveMoney(month, work);
  stages.moveHomes(month, work);
  const badLoans = stages.moveDebts(month, work);
  stages.rescueBanks(month);
  stages.moveSociety(month, work);
  const wanted = stages.askFor(month, work, badLoans, money);
  stages.makeAndSell(month, wanted);
  stages.keepTheBooks(month, work, wanted);
}
