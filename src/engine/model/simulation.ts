import type { ByMaterial, MaterialRules, MaterialTrade } from '../commodities';
/** A run from the outside: what it is given by other countries and by proofs, and what it hands out month by month. */
import type { OwnerPlan } from '../lastOwners';
import type { PartnerPlan } from './partners';
import type { EntryPlan } from './entrants';
import type { TownPlan } from './towns';
import type { MigrationPlan } from './migration';
import type { SharingPlan } from './sharedPay';
import type { BusinessTerms } from './placeContracts';
import type { MarketPlan } from './markets';
import type { HousingPlan } from './homeMarket';
import type { PaymentPlan } from './incomeHolders';
import type { ForeignLoans } from './repayment';
import type { BankTerms } from './bankCapital';
import type { Farms } from './farmMix';
import type { Buyers } from './ownEarnings';
import type { PriceGoal, Run, WorkerLoss } from '../../contract';
import type { StaysHome } from './careBought';
import type { WhoSells } from './customersOfPlaces';
import type { Currency, PlanEnd } from './currency';
import type { Earnings } from './earnings';
import type { LOSS_COUNTED } from './holdsMoney';
import type { PayEnd } from './kindPayNow';
import type { OwnLeavesEnd } from './ownLeaves';
import type { BankAbroad, MoneyTold } from './money';
import type { StartingEnd } from './startingOwnOf';
import type { Closes } from './parts/ends';
import type { Away, TradeMoved } from './pull';
import type { SizeEnds } from './companySizes';
import type { ProfitGoes } from './wantsToOwn';
import type { WorthNow, WorthTold } from './worth';

/** What other countries do to this one, month by month. Used by the world run. */
export interface Abroad {
  /** Terms of trade at a single world price. Shared monthly paths have one entry per material. */
  readonly materials?: MaterialTrade;
  /** Demand from abroad that is lost, as a share of starting exports. */
  readonly exportsLost: ArrayLike<number>;
  /** What owners here get from companies abroad, compared with the start, dollars a year. */
  readonly profitsReceived?: ArrayLike<number>;
  /** Foreign profits missing only in the slump, in dollars a year. */
  readonly profitsInSlump?: ArrayLike<number>;
  readonly interestReceived?: ArrayLike<number>;
  readonly recipients?: Run['recipients'];
  /** What its central bank hears from others. */
  readonly bank?: BankAbroad;
  /** Why its money is worth more or less than at the start, by month. Absent where the others aren't run. */
  readonly worth?: readonly WorthNow[];
  /** What the dollar and the euro are worth against all moneys, by month, 1 at the start. */
  readonly moneys?: { readonly dollar: ArrayLike<number>; readonly euro: ArrayLike<number> };
  /** Share of its exports that is missing only while the buyers make less than in normal times, by month. */
  readonly exportsInSlump?: ArrayLike<number>;
  /** What prices here and elsewhere did to its trade. Absent where the others aren't run: their prices stand still. */
  readonly moved?: TradeMoved;
}

/** A run that goes one month at a time, so that countries can go together and feel each other's losses. */
export interface Simulation {
  readonly materials?: {
    readonly used: ByMaterial;
    readonly rules: MaterialRules;
    wanted(): ByMaterial;
  };
  /** Months in order, from 1. */
  step(month: number): void;
  /** Dollars a year at the start. */
  readonly exports: number;
  readonly imports: number;
  /** Share by which the country buys less from abroad than at the start, after the last step. */
  importsLost(): number;
  /** How far buyers move away from what is made here because of its price and its money, after the last step (pull.ts). */
  away(): Away;
  /** What leaves for owners abroad, compared with the start, dollars a year, after the last step. */
  profitsSent(): number;
  /** How much less leaves because of the slump, in dollars a year. */
  readonly withheld?: () => number;
  readonly payments?: NewRules['payments'];
  readonly interestSent?: () => number;
  /** What companies here pay abroad for machines that took over work, dollars a year, after the last step. 0 under today's rules. */
  machinesPaid(): number;
  /** Its money, and what others hear of it after the last step. */
  readonly currency: Currency;
  moneyTold(): MoneyTold;
  worthTold(): WorthTold;
  /** Why its money is worth more or less than at the start. */
  worthNow(): WorthNow;
  /** Share of its imports that is missing only while it makes less than in normal times. */
  importsInSlump(): number;
  /** The run up to a month that is done, or all of it. It changes nothing, so the months can go on after it. */
  finish(until?: number): Run;
  /** What people earn, of the months that are done. Apart from the run, because it takes time that a world of countries doesn't have. */
  earn(run: Run): Run['earn'];
  /**
   * By group and month, index 0 stays empty: who looks for work, by their old group, and the places filled. Then who came into a group from
   * the pool of others, less who left it: as the run moved them, and as pay by kind of work counted on.
   * Then what is left of what each earns who works alone, and the part of them that is still there. Last who is out of work, those of normal
   * times too, and who starts for want of a job this month, below 0 where more give up. And those out of work since the shock by what they
   * live on: unemployment benefits, support or neither, and who of the last can't wait for a job. `begun` are all who started for want of one
   * and are still there, `needed` those of them who had no choice. `usual` holds the same of those out of work as in normal times, all groups together.
   */
  market(): Readonly<
    Record<
      | 'seeking'
      | 'filled'
      | 'cameIn'
      | 'cameInByPay'
      | 'ownEach'
      | 'ownStill'
      | 'outOfWork'
      | 'started'
      | 'leftToStart'
      | 'ownGone'
      | 'waitingToFill'
      | 'benefits'
      | 'support'
      | 'neither'
      | 'cantWait'
      | 'begun'
      | 'needed',
      readonly Float64Array[]
    > &
      Record<'usual', Readonly<Record<'paid' | 'neither', Float64Array>>>
  >;
  /** For proofs: who sells what in a kind of business, as companies last saw it. Undefined where nobody can leave own work or begin it. */
  whoSells(sector: number): WhoSells | undefined;
  /** For proofs: who is counted there in a month. */
  earnKinds(run: Run, month: number): ReturnType<Earnings['kinds']>;
}

/** Index 0 is the start. */
export interface Missing {
  readonly exports: ArrayLike<number>;
  readonly state: ArrayLike<number>;
  /** Observed changes in building and repairs. Omit for a crisis where orders respond to income and credit. */
  readonly homes?: ArrayLike<number>;
  /** Share of desired orders that can be financed each month, 1 for full credit. */
  readonly financed?: {
    readonly companies?: ArrayLike<number>;
    /** For new homes only. Mutually exclusive with observed building. */
    readonly homes?: ArrayLike<number>;
  };
}

/**
 * The set of new rules that waits for its table of all countries: the path of the rate that everybody expects, owners who spend, new
 * places, the bank's rate through what is owed, a state that answers (docs/model/map.md). One switch for all, never shown in the app.
 * Only the files that put the parts together (parts/, atStart.ts) read it and choose. What theory leaves open has two ends here, and no
 * middle. Each rule can be on alone, to see what it does by itself, but `investment` and `interest` need `rate`, and `owners` needs both `rate` and `interest`. What isn't named is today's rule. Switch and old rules go once the
 * set is live.
 */
export interface NewRules {
  /** Extra liquid savings to cover the expected uninsured part of a spell without work. */
  readonly savings?: 'by job risk';
  readonly housing?: HousingPlan;
  /** Distribution inside each country. Shares and payment dates must be supplied by the scenario. */
  readonly passThrough?: PaymentPlan;
  readonly arrears?: 'savings first';
  readonly foreignLoans?: ForeignLoans;
  /** Bank accounts. Requires a scenario for the lending terms that aren't in the country data yet. */
  readonly lending?: BankTerms;
  /** Pass profits and interest by country in a linked world. Each can be tried separately. */
  readonly payments?: {
    readonly profits?: 'by owner' | 'by owner and shares';
    /** In the split experiment only, estimate missing direct owners from named positions through one intermediary. */
    readonly oneStep?: OwnerPlan;
    readonly interest?: 'by lender';
  };
  /**
   * What people expect of the bank's rate: to come back as the gap closes, to stay as it is today, or the first at the start and more and
   * more of the second the longer the gap is there.
   */
  readonly rate?: 'comes back' | 'stays' | 'is learned';
  /**
   * What the rate does where the bank plans how much money there is: it is the one at which people want to hold just that much
   * (moneyPlan.ts). A held currency needs heldClose too.
   */
  readonly plans?: PlanEnd;
  /** Prices by industry, behind a switch. Unavailable public services remain in a queue. */
  readonly markets?: MarketPlan;
  /** Alternative to a still rate or a money plan where the central bank can set its own rate but publishes no target. */
  readonly bankWatches?: 'prices and work';
  /** Once a cut is blocked by its floor, this bank announces a higher goal from the next month on. */
  readonly priceGoal?: PriceGoal & { readonly where: string };
  /** Trust the bank's aim only from a year in which it was public. */
  readonly trust?: 'stated aim';
  /**
   * What a money is worth whose bank holds it close to another without a promise: what that other one is worth. Its bank buys and sells for
   * it, so its trade counts for both together. Without it that money moves with its own trade, as if it floated.
   */
  readonly heldClose?: 'goes with the other';
  /**
   * Which imports come back with the work of people here: all that they would buy abroad if everybody made what they can, and not only for
   * the goods that stay unsold next to a machine (lasting-shortage.md, question 2). Only with `bankCounts` and `hiring`.
   */
  readonly importsReturn?: 'at usual output';
  /**
   * Whom the bank counts as idle: all of them, and not only those for whom machines stand ready. It takes companies that hire for whoever
   * waits, so only with `hiring`: without it the bank sees everybody one month and nobody the next (F38). The second is for proofs of one
   * rule at a time, never for the app.
   */
  readonly bankCounts?: 'all idle' | 'all idle, though nobody hires them';
  /**
   * Whether the bank counts those as idle who lost their job and live from informal work: they would take a job, and what they sell is made
   * already. Without it a country in which they are many never gets its customers back (F37). Only with `bankCounts` and `hiring`.
   */
  readonly bankSees?: 'informal work too';
  /** Informal earnings reduce how much a job would improve pay. Hiring still counts people. */
  readonly payPressure?: 'by what a job adds';
  /** At one end, fewer offers after a year reflect a loss of immediately usable skills.
   * At the other, all can do the work and the difference is in hiring alone. */
  readonly skillLoss?: 'none' | 'as fewer offers';
  /**
   * Which prices the bank answers: those that people expect to go on rising or falling, and not all of last year's. Once its rate works
   * the gap is closed, and what cheaper goods or a gap did to prices before is over by then.
   */
  readonly bankPrices?: 'those to come';
  /**
   * What people do with a dollar that lasts: as with all their income today, workers and owners alike, or less of it, and the richest
   * least (parts/ends.ts). Until they take it for lasting, workers go by what is measured for a passing one, and owners save it.
   */
  readonly lasting?: 'alike' | 'pile up';
  /**
   * People save until they own as many years of their income as today and spend what is too much (ownBook.ts), in place of `lasting`, which
   * isn't read then. Who gets a dollar of profit has two ends. Only where a country has every fact (wantsToOwn.ts).
   */
  readonly wants?: ProfitGoes;
  /** How the bank's rate reaches what companies invest: through what capital costs (capitalPerPlace.ts). Only with `rate`, whose path it reads. */
  readonly investment?: 'by what capital costs';
  /**
   * How the bank's rate reaches what people spend: through the interest on loans that they already have (loansHere.ts). Only with
   * `rate`, whose path it reads. What people spend who aren't short of money isn't in it: they answer by `owners`, and without that not at all.
   */
  readonly interest?: 'from who pays to who gets it';
  /** Apply the law to indexed mortgages only where the schedule has been read. Requires interest. */
  readonly homeReference?: 'by law';
  /**
   * What people who are short of money do with a dollar less of interest: spend all of it. Without it, as much as the poorest tenth spends
   * of a dollar that comes once. The two are the ends of what they may do. Only with `interest`.
   */
  readonly shortSpend?: 'all of it';
  /**
   * What people spend who aren't short of money when the rate moves: by what they own and by what a later year costs them (ownersHere.ts).
   * No fact says how many of the bonds that people own pay the rate of the day, so those are worth no more after a cut: none, or all. Only with `rate`, whose path it reads, and `interest`, which takes out the line that would move the same spending a second time.
   */
  readonly owners?: 'bonds run for years' | 'bonds pay the rate of the day';
  /** Include what owners owe indirectly and, at the other end, the state's future bill for taxpayers. */
  readonly borrowers?: 'companies' | 'companies and taxpayers';
  /** Who was on benefits before the shock and finds work no longer spends them (paidBefore.ts). */
  readonly endedBenefits?: 'not spent';
  /**
   * What a drawn loss of jobs means for people who work for themselves (ownWork.ts). Machines take over that part of the work of a
   * group: who has an employer loses the place, who works for themselves keeps it. Fewer customers cost only employees their place too.
   * That those who keep the work earn less is a rule of its own, `ownEarns`.
   */
  readonly ownWork?: 'nobody lays them off';
  /**
   * What people earn who work for themselves: what their customers bring at the price that they get (ownIncome.ts), and no longer what the
   * pay of employees does. No fact says how readily buyers change to a cheaper place, so there are two ends. Only with `ownWork`.
   */
  readonly ownEarns?: Buyers;
  /** Household farming alongside staffed farms, with a stated share of production or equal output per worker. */
  readonly farms?: Farms;
  /**
   * How jobs follow what is sold: a part of the staff stays as long as the doors are open, and places close as a whole when their lease
   * or their money ends (openDoors.ts). Only with `ownWork`, since who works alone has no such place.
   */
  readonly closing?: 'whole places';
  /** Commercial leases and bills owed to suppliers. Requires whole places. */
  readonly businessTerms?: BusinessTerms;
  /** Pool the actual incomes of two earners, including after a layoff. */
  readonly sharing?: SharingPlan;
  readonly migration?: MigrationPlan;
  readonly permitCases?: readonly WorkerLoss[];
  readonly towns?: TownPlan;
  readonly entrants?: EntryPlan;
  readonly partners?: PartnerPlan;
  /**
   * Whom companies let go when customers stay away: who leaves by themselves, whose contract runs out, then who was told, after the notice of
   * the law (letting.ts). In the end all for whom there is no work, where studies of five years kept half of them for good. Only with
   * `closing`, which knows who holds an open door, and with `hiring`: else half of those who go would never be hired back.
   */
  readonly letting?: 'by the law';
  /**
   * A kind of business hires one for one while customers wait, people are free and one more of them pays (hiringNow.ts). Without it, more
   * customers bring as few people as fewer customers cost, and the rest of them wait for good.
   */
  readonly hiring?: 'where customers wait';
  /**
   * After a loss banks take staff back where one more pays, as well as the few kinds whose accounts leave a place nothing. Nobody knows what
   * a place costs there, so there are two ends. Without it they wait for places that nobody builds. Only with `closing` and `hiring`.
   */
  readonly uncounted?: 'take staff back';
  /**
   * Whose debts fail goes by the size of companies: small ones close often and owe little, large ones hardly ever close and owe most
   * (companySizes.ts). Nobody has counted who owes the bonds and what landlords owe, how often large ones close elsewhere and why, so each
   * has two ends. Only told, nothing in a run reads it. Only with `closing`.
   */
  readonly debtsBySize?: SizeEnds;
  /**
   * What each kind of work pays: what a new job there is worth to who takes it and to who offers it, and who else looks for it
   * (kindPayNow.ts), in place of one curve for all by how many are out of work. The ends of what theory leaves open come from outside.
   */
  readonly payOfWork?: PayEnd;
  /**
   * People who work for themselves leave for a job that is worth more, and give up where they earn less than they have without work
   * (ownLeaves.ts). This is the end at which the most of them leave, and without it nobody does. Farmers stay until it is known how much of
   * a harvest households make. Only with `payOfWork` and `ownEarns`, which say what a job and what their own work is worth.
   */
  readonly ownLeaves?: OwnLeavesEnd;
  /**
   * People without a job start for themselves as long as a try is worth what it costs, and give up once it brings less than what they have
   * without it (startingOwn.ts). More of them share the same customers. It takes the place of the way into informal work. Only with `payOfWork`
   * and `ownEarns`, and not together with `ownLeaves` yet.
   */
  readonly starting?: StartingEnd;
  /**
   * How many places in child care are wanted: a child needs one while all its parents work (careBought.ts). No fact says how many children
   * stay at home with a parent who lost the job, so there are two ends. Only where a country has every fact, which the run tells.
   */
  readonly childCare?: StaysHome;
  /**
   * Homes, offices and shops are there whoever works in property: only what its agents and managers do goes with their jobs
   * (buildingsStandOf.ts). Without it, a home is gone with the job of who managed it.
   */
  readonly buildings?: 'stand without staff';
  /**
   * Who gets what companies pay abroad for machines: those who make them, and the buyer owes it (docs/model/machines-abroad.md). Without it,
   * the money leaves the country and arrives nowhere.
   */
  readonly machines?: 'paid to makers';
  /**
   * How long a gap between the rates of two banks counts for what a money is worth: along the path that everybody expects, for as long as trade
   * needs to answer prices (gapAhead.ts). Without it the gap of the day counts 20 months, every month anew. Only with `rate`.
   */
  readonly moneys?: 'by the path';
  /**
   * What a bank does about its own money when its rate can fall no further and lenders make that money dearer (holdsMoney.ts). It lets it rise,
   * or it sells it as long as the country wins more than the bank stands to lose. The third is a trial only: it sells whatever it takes. Without
   * it, only banks that did so before sell, and no more than they did then.
   */
  readonly ownMoney?: keyof typeof LOSS_COUNTED;
  /**
   * What the state does about money that it lacks or has over for good: it taxes and spends until its books close, by its law or within
   * the years of parts/ends.ts (stateActs.ts). Without it, it borrows for ever. Only with `rate`, since it goes by what its loans will cost.
   */
  readonly state?: Closes;
  /** Alternative primary balance rule once added debt has been repaid. */
  readonly debtFalls?: 'interest counts';
}

/** For proofs and tests only, never for the app: moves something that nobody draws in a scenario. */
export interface Probe {
  /** A trading partner. Keep only the history needed by future months, without building detail views. */
  readonly linksOnly?: true;
  readonly newRules?: NewRules;
  /** Every price this much of what it is, from the start. Nothing in prices of the start may change by it. */
  readonly pricesTimes?: number;
  /** The state buys this share of GDP at the start a year less, from month 1, for experiments with a cut of demand alone. */
  readonly stateCut?: number;
  /**
   * By which part the state pays everybody less who gets money from it, by month: pensions, benefits and support. Below 0 it pays more.
   * For proofs, until the state decides it itself (stateAnswers.ts).
   */
  readonly benefitsLower?: (month: number) => number;
  /** By which part the state sets its taxes higher, by who pays them and by month. Below 0 they are lower. For proofs, as benefitsLower. */
  readonly taxesHigher?: {
    readonly consumption?: (month: number) => number;
    readonly customs?: (month: number) => number;
    readonly pay?: (month: number) => number;
    readonly profits?: (month: number) => number;
  };
  /**
   * What others buy more or less of than at the start, by month, as a share of GDP at the start: below 0 is less. For real crises, where
   * it is known from the accounts. What is given here is not worked out by the model: what is sold abroad doesn't answer to prices, and
   * where observed, homes don't answer to what people earn or what banks lend. What the state buys comes on top of stateCut.
   */
  readonly missing?: Missing;
  /**
   * For real crises, where the accounts tell it: by kind of business and month, the share of its jobs at the start that went so far,
   * never below 0: jobs that a kind won aren't taken off, they are new jobs of the scenario. The
   * jobs that the scenario takes from a group then come from these kinds. Without it each kind loses the same share of a group. The
   * number of people by kind that a run gives back doesn't follow it.
   */
  readonly lostFrom?: readonly ArrayLike<number>[];
  /**
   * Whether what happens here happens in this country alone, as in a crisis of the past. A drawn story happens everywhere: machines are
   * for sale to all. By default a cut of what the state buys is alone and a story is not.
   */
  readonly alone?: boolean;
  /**
   * The banks of the others: they see the same happen to a country like this one, from the mean rate abroad, and its money stands
   * still. The run makes this one itself.
   */
  readonly others?: boolean;
  /** For proofs: false turns off the way back from a lasting fall of demand. Not built yet, so off and on are the same. */
  readonly wayBack?: boolean;
}
