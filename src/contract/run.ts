/**
 * A finished run. It is computed at once for all months, so every month can be shown at any time.
 *
 * The world also comes in parts while it is still worked out: runs of its first months, see `Simulator.world`.
 *
 * Time: every array has `months + 1` entries. Entry 0 is the state before the first month. Entry m is the end of month m,
 * and month 1 is January of `scenario.from`.
 *
 * People: whole numbers. Everyone who works or looks for work at the start is in exactly one node, all the time, so the nodes
 * always add up to `total`. For every node and month: people[m] = people[m - 1] + flows in at m - flows out at m.
 * New workers replace those who retire at the normal age, so ageing is left out. People already out of work before the shock are in
 * 'benefits' and 'noIncome' from the start. The other places start empty: they count only what the job losses add.
 */
import { factOf, type Country, type Taxonomy } from './country';
import type { WorkerResidence } from './workerResidence';
import type { Customers } from './customers';
import type { GroupId } from './ids';
import type { IndicatorId } from './indicators';
import type { MetricId, WorldMetricId } from './metrics';
import type { Scenario } from './scenario';

export interface Flow {
  /** Positions in NODE_IDS. */
  readonly from: number;
  readonly to: number;
  /** People who move during each month. Entry 0 is 0. */
  readonly people: Float64Array;
}

/** One part of a change. All causes of a series add up to its value minus its baseline, in its own unit. */
export interface Cause {
  readonly id: string;
  /** Plain words for when it pushes the series up, and when it pushes it down: "People earn more", "People earn less". */
  readonly up: string;
  readonly down: string;
  /** The series this comes from, so that a click can follow the chain. Absent at the start of a chain. */
  readonly from?: MetricId;
  /** Whether it pushes the same way as the series it comes from has moved. Absent where that may differ. */
  readonly moves?: 'same' | 'opposite';
  /** IDs of the records in model/effects that set its strength. */
  readonly effects: readonly string[];
  readonly values: Float64Array;
}

export interface Series {
  readonly values: Float64Array;
  /** The same country without the shock. One number, because the model holds everything else still. */
  readonly baseline: number;
  readonly causes: readonly Cause[];
}

export interface GroupSeries {
  /** Average yearly pay in the group, US dollars in prices of the start: what it buys. Entry 0 is the baseline. */
  readonly pay: Float64Array;
  /**
   * The same as the labour market sets it, without what cheaper goods add: `pay` is this times 1 / (prices from cheaper goods
   * alone, last month), see RunMoney.costLevel. The same as `pay` where nothing got cheaper.
   */
  readonly marketPay: Float64Array;
}

export interface OccupationSeries {
  readonly id: string;
  readonly people: Float64Array;
}

export interface SectorSeries {
  readonly id: string;
  /** Yearly sales, 1 at the start. */
  readonly sales: Float64Array;
  /**
   * Where a kind of business has cheap and dear places (restaurants and shops): the sales of each, 1 at their own start. A dollar
   * at the dear places pays more people, so when buyers move to cheap places fewer people work there for the same sales. The
   * causes say who cuts.
   */
  readonly tiers?: { readonly basic: Series; readonly higher: Series };
  readonly people: Float64Array;
}

/** From entry `from` on, the run is outside the range in which the model means anything. */
export interface Beyond {
  readonly from: number;
  /** 'jobs': more jobs are missing than in any real crisis that the model is compared with. */
  readonly why: 'jobs';
}

/** The figures whose move a real crisis bounds. */
export type BeyondWhy =
  'jobs' | 'unemployment' | 'gdp' | 'consumption' | 'pay' | 'prices' | 'badLoans' | 'publicDebt';

/**
 * How a figure is measured against the crises. 'fall': the part of its start that is gone. 'rise': how much a share has grown
 * since the start, in shares (0.1 is 10 percentage points). 'change': as 'rise', up or down, the larger way.
 */
export type BeyondMeasure = 'fall' | 'rise' | 'change';

/**
 * From entry `from` on, a figure of the run has moved further than in any real crisis on record: more than `limit`, the largest
 * move measured, in `measuredIn`. Read from model/past, never typed in.
 */
export interface BeyondLimit {
  readonly from: number;
  readonly why: BeyondWhy;
  readonly measure: BeyondMeasure;
  /** How far the figure of the run has moved in entry `from`, measured as `measure` says. */
  readonly value: number;
  readonly limit: number;
  /** Where and when the limit was measured, in words: "Greece, 2008 to 2013". */
  readonly measuredIn: string;
  readonly iso3: string;
  /** The last year before the crisis and the year of the largest move. */
  readonly years: readonly [number, number];
  /**
   * For a figure that builds up, as state debt: `value` is the largest rise over at most this many months, as long as the crisis
   * took, not the rise since the start. A slow rise over many years is no faster than what was measured.
   */
  readonly within?: number;
}

/**
 * From entry `from` on, an effect is used with an input outside the span in which its study saw it: `value` against the bound
 * `limit` it crossed. The span is `low` to `high`, of which one end may be open.
 */
export interface BeyondStudy {
  readonly from: number;
  /** Its ID in model/effects. */
  readonly effect: string;
  /** What the study saw, as in model/effects/spans.ts: 'unemployment_rate', 'unemployment_change_12m', … */
  readonly input: string;
  readonly low?: number;
  readonly high?: number;
  readonly value: number;
  readonly limit: number;
  /** Where the study saw it, in the words of model/effects/spans.ts: "US unemployment over the years the study fits." */
  readonly measuredIn: string;
}

/** How a country's money is run. `unknown`: nothing is known of how its bank decides, so its rate stays and is absent; prices move. */
export type MoneyRegime = 'target' | 'union' | 'peg' | 'basket' | 'dollarised' | 'unknown';

/** What households buy, in four lines: food at home, power and water; rent and upkeep; clothes, cars and other goods; all else. */
export type KindLine = 'necessities' | 'homes' | 'goods' | 'services';

/** Rents at market prices, by month. In dollars a year at prices of the start, against the start. */
export interface RunRents {
  /** Average rent of the tenants in each fifth of incomes, the poorest first, against the start and after inflation. */
  readonly fifths: readonly Float64Array[];
  /** What all tenants pay less, below 0 where they pay more. It is what the next two add up to. */
  readonly saved: Float64Array;
  /** What landlords have less after tax, and what the state gets less in tax on it. */
  readonly landlordsLose: Float64Array;
  readonly taxLost: Float64Array;
}

export interface PriceGoal {
  /** Increase in the annual inflation goal, as a share. */
  readonly by: number;
  readonly believed: 'nobody' | 'everybody';
}

export interface MarketKind {
  /** Orders at the regular price, orders at the clearing price, supply, and how much is delivered. Dollars a year at starting prices. */
  readonly asked: Float64Array;
  readonly wanted: Float64Array;
  readonly capacity: Float64Array;
  readonly delivered: Float64Array;
  /** Price of the value added in this industry, relative to its usual price. */
  readonly price: Float64Array;
  /** Price of the finished product, including all inputs. A small input can be dear even when the product is not. */
  readonly finalPrice: Float64Array;
  /** Money above the usual price kept by local sellers after imported inputs. Negative for a discount or loss. */
  readonly received: Float64Array;
}
/** Goods available elsewhere when a shortage is confined to one country. All amounts are annual. */
export interface ShortTrade {
  /** Domestic value added at starting prices. An export of this kind goes first. */
  readonly diverted: Float64Array;
  /** Earlier customers who still buy elsewhere, at starting prices, domestic part only. */
  readonly away: Float64Array;
  /** Substitutes bought from abroad after the orders for export of this kind ran out. */
  readonly imported: Float64Array;
}
export interface RunBorder {
  readonly kinds: Readonly<Record<string, ShortTrade>>;
  /** Export invoices lost including parts bought abroad. The saved parts are in imports. */
  readonly lostExports: Float64Array;
  /** Net change in imports at starting prices, including what was saved on parts of exports. */
  readonly extraImports: Float64Array;
  /** The additional money paid to foreign suppliers above the cost at starting prices. */
  readonly premium: Float64Array;
  /** Price of a traded good at home relative to its price at the start. */
  readonly price: Float64Array;
}
export interface RunMarkets {
  /** Only a country hit by itself can count on other countries having the goods that are missing. */
  readonly border?: RunBorder | 'others also affected';

  readonly kinds: Readonly<Record<string, MarketKind>>;
  readonly households: Float64Array;
  readonly investors: Float64Array;
  readonly state: Float64Array;
  readonly abroad: Float64Array;
  readonly selfEmployed: Float64Array;
  readonly companies: Float64Array;
  /** Price of the household basket against its cost without premiums, less 1. */
  readonly basket: Float64Array;
  /** Industries without a measured running-cost floor keep the usual price while there is room. */
  readonly noCost: readonly string[];
}

export interface RunMoney {
  /** The evidence for expecting the bank to bring inflation back to its target. */
  readonly aim?:
    | { readonly basis: 'observed prices' }
    | {
        readonly basis: 'published target' | 'start of target';
        readonly year: number;
        readonly month: number;
      };
  /** The first month in which the higher goal is in force. Only a bank that sets its own rate can announce one. */
  readonly priceGoal?: PriceGoal & { readonly month: number };
  /** Facts needed to decide whose rate to follow or how to set it. */
  readonly missing?: readonly IndicatorId[];
  readonly regime: MoneyRegime;
  /** Who sets the rate, in plain words: "the European Central Bank". Absent where nobody at home or abroad sets it, as when dollarised. */
  readonly decidedBy?: string;
  /** In a union or a peg, what the members use: "the euro", "the West African CFA franc". */
  readonly members?: string;
  /** The central bank's rate, a share a year. Its baseline is the rate at the start. Absent where nobody publishes it: it isn't 0. */
  readonly policyRate?: Series;
  /** Prices against the start, which is 1. Without the shock they would stay at 1. */
  readonly priceLevel: Series;
  /**
   * Prices from cheaper goods alone: 1 less what companies pass on of the pay they save on what they still make, as a share of
   * GDP at the start. Pay and labour income buy 1 / (last month's) - 1 more by it; profits are less by as much.
   */
  readonly costLevel: Float64Array;
  /**
   * What is made here costs this much of the start, without what is bought abroad: `priceLevel` moves also with the worth of the
   * country's money. GDP and debts are counted in these prices.
   */
  readonly homePrice: Float64Array;
  /**
   * What the country's money is worth against all others, 1 at the start and more when it buys more. Of a member of a union or a money
   * tied to another, the worth of that money. In a run of one country it stays at 1 until its bank can do less than those abroad.
   */
  readonly worth: Float64Array;
  /**
   * What each line of the things households buy costs, read like `priceLevel`, which is their sum by what households spend on them.
   * Absent where nobody publishes which business buys from which. `homes` is absent where nobody knows what tenants pay.
   */
  readonly kinds?: Readonly<Record<Exclude<KindLine, 'homes'>, Series>> & {
    readonly homes?: Series;
  };
}

/**
 * What people at work earn in a year. The first three stand on one scale: US dollars a year before tax, in prices of the start, as
 * `metrics.averagePay`. They have no causes of their own yet.
 */
export interface RunEarn {
  /** Pay of the middle person at work: half earn less. */
  readonly medianPay: Series;
  /** Pay at which the best paid tenth begins. */
  readonly topTenthPay: Series;
  /**
   * What one person at work must earn before tax so that everyone who lives from it reaches the poverty line of the country (the World
   * Bank's societal line). It keeps what it buys, so in prices of the start it doesn't move: it doesn't follow the middle person.
   */
  readonly povertyLine: Series;
  /** Share of all people who live below that line. Absent where the model's own start is too far from what is published. */
  readonly belowPovertyLine?: Series;
}

/**
 * What a move of the bank's rate changes in the interest on loans that were there already, by month, dollars a year against the rates
 * of the start: below 0 is less. What is paid and what is got add up to the same in every month. The lenders are banks here and their
 * savers, funds, and lenders abroad. They stand together, since nobody splits them by country. A part of it does cross the border and
 * isn't in the country's account with others yet.
 */
export interface RunInterest {
  /** Absent for whom nobody knows which loans follow the bank's rate. */
  readonly paid: { readonly households?: Float64Array; readonly companies?: Float64Array };
  readonly got: { readonly lenders: Float64Array };
}

/**
 * What people who aren't short of money spend because the rate that everybody expects has moved, by month. What they don't spend they
 * save. That saving stands in `RunOwned` where a run keeps that book, and nowhere else.
 */
export interface RunOwners {
  /** Dollars a year more than at the start, below 0 less. */
  readonly spending: Float64Array;
  /** How far the rate still stands from its start when the years end that people look ahead, a share a year. */
  readonly awayAtEnd: Float64Array;
  /** Facts that nobody has for this country. With one of them missing the rate moves nothing that these people spend. */
  readonly missing: readonly IndicatorId[];
}

/**
 * What people here own more than at the start, by month, dollars, put aside by themselves. What it is worth more by its price isn't in it.
 * The rest of it is owed by other countries, or was paid by the state for what nobody in a run gets.
 */
export interface RunOwned {
  readonly owned: Float64Array;
  /** Of that, what was built and still stands: machines and buildings of companies here, and homes. */
  readonly inCompanies: Float64Array;
  readonly inHomes: Float64Array;
  /** What the state owes people here more at the start of the month. */
  readonly byState: Float64Array;
}

/**
 * What work earns, by who earns it: US dollars a year before tax, in prices of the start. The three add up to `metrics.labourIncome` in
 * every month. They have no causes of their own yet.
 */
/** People and output may have quite different shares. The reported ownership of farms has a separate definition. */
export interface RunFarms {
  readonly source: 'farm_workers_by_status' | 'sector_self_employed_share';
  readonly hired: number;
  readonly employers: number;
  readonly households: number;
  readonly householdOutput: number;
  readonly basis: 'same output per worker' | 'scenario';
  readonly familyOutput?: number;
}

export interface WorkTaken {
  /** Share with an employer at the start, in GROUP_IDS order. Applies to both lines. */
  readonly employees: Float64Array;
  /** Work taken over, measured in starting jobs, including the self-employed. */
  readonly drawn: Float64Array;
  /** Of that, the work of people without an employer. These are exposed earnings, not a count of layoffs. */
  readonly alone: Float64Array;
}

export interface RunOwnWork {
  /** Only where both employment and earnings distinguish those who work for themselves. */
  readonly workTaken?: WorkTaken;
  /** People who work for themselves at the start. Nobody can lay them off. */
  readonly people: number;
  /** How many of them still do, by month. Absent where none of them can leave: then they are as many in every month. */
  readonly still?: Float64Array;
  /** What these people earn, all together. */
  readonly earned: Series;
  /** What people with an employer earn, those in jobs from the state included. */
  readonly employees: Series;
  /** What people earn who lost their job and took informal work. */
  readonly fellBack: Series;
  /** Kinds of business whose accounts contradict each other, so that everybody in them is taken to earn the same at the start. */
  readonly alike: readonly string[];
}

/** Child care by who is at work: a child needs a place while all its parents work. */
export interface RunChildCare {
  /** Places that are paid for, and children who are at home with a parent instead, by month, parts of the places at the start. */
  readonly places?: Float64Array;
  readonly atHome?: Float64Array;
  /** Centres that are open, against the start, where the run follows places that close as a whole. */
  readonly open?: Float64Array | undefined;
  /** The facts that the country lacks for it, as indicator and category. Then there is nothing by month. */
  readonly missing: readonly string[];
}

/** Why the places of a kind of business aren't followed in a run. */
export interface NoPlaces {
  /**
   * `facts`: the country lacks some. `accounts`: its accounts leave a place nothing after staff, goods and rent, or can't all be true.
   * `other`: they close by another rule, as offices of the state do by its budget.
   */
  readonly why: 'facts' | 'accounts' | 'other';
  readonly missing: readonly IndicatorId[];
  /** What the kind adds, a part of GDP at the start. */
  readonly partOfGdp: number;
}

/** Dollars of the month that nobody pays, and what they are in a month without a shock. */
export interface UnpaidByMonth {
  readonly values: Float64Array;
  readonly normal: number;
  /** The same as `normal` for the places that are still there, by month. Only what is beyond it is a loss that nobody reckoned with. */
  readonly usual: Float64Array;
}

/**
 * Whose debts fail, by the size of companies: small ones close often and owe little, large ones hardly ever close and owe most. Doors, jobs,
 * staff and rent don't go by it.
 */
export interface RunBySize {
  /** What large companies owe of each part. The rest is that of small ones and of kinds that stay of one size. Absent where all do. */
  readonly large?: Pick<RunUnpaid, 'closed' | 'runOn' | 'writtenDown'>;
  /** What small companies owe for a dollar sold, against large ones. */
  readonly ratio?: number;
  /** One size would have owed more interest than it can pay, so the nearest that can be is taken. */
  readonly cut?: boolean;
  /** Facts that the country lacks, for all kinds and by kind of business. */
  readonly missing: readonly IndicatorId[];
  readonly missingByKind: Readonly<Record<string, readonly IndicatorId[]>>;
  /** Kinds of business that can't be split so that both sizes can pay. Then the whole country stays of one size. */
  readonly cannotPay: readonly string[];
}

/**
 * What places can't pay when their money is gone: what was owed, before anything comes back from what they leave. All kinds that `open` names
 * together. Wages for work already done aren't in it. A part whose facts the country lacks isn't there.
 */
export interface RunUnpaid {
  /** To lenders, by places that close and by those that a new owner runs on. */
  readonly closed?: UnpaidByMonth;
  readonly runOn?: UnpaidByMonth;
  /** Of `runOn`, what the place can't bear, so what its lenders write off. */
  readonly writtenDown?: UnpaidByMonth;
  /** Pay through the notice and on top of it that the law gives to staff. */
  readonly staff?: UnpaidByMonth;
  /** Rent on leases that nobody pays any more. */
  readonly landlord: UnpaidByMonth;
  /** Absent where the run doesn't tell companies apart by size. */
  readonly bySize?: RunBySize;
}

/** If work disappears in whole places, the extra claims in the month they go. */
export interface RunTaken {
  readonly owed: Float64Array;
  readonly reserves: Float64Array;
  readonly staffFirst: TakenByPriority;
  readonly lendersFirst: TakenByPriority;
}

export interface TakenByPriority {
  /** Reserves paid to creditors, reserves left, and proceeds of selling the assets. */
  readonly paid: Float64Array;
  readonly kept: Float64Array;
  readonly things: Float64Array;
  /** Losses after both recoveries. Loans on buildings are separate as in RunLost. */
  readonly banks: Float64Array;
  readonly others: Float64Array;
  readonly onBuildings: Float64Array;
  readonly staff: Float64Array;
  readonly landlord: Float64Array;
}

/**
 * What lenders lose on what places can't pay, dollars of the month beyond the usual, by who lent it. Below 0 they lose less.
 * The usual losses on the loans that are still there are in the interest that these pay, so nobody is poorer for them.
 */
export interface RunLost {
  /** All non-property lenders together, even where who lent is unknown. */
  readonly all?: Float64Array;
  /** A breakdown of others. Never add these to banks and others a second time. */
  readonly abroad?: Float64Array;
  readonly othersHere?: Float64Array;
  /** Extra loans lost on takeovers when the bank share cannot be assigned. */
  readonly unassignedTaken?: {
    readonly lendersFirst: Float64Array;
    readonly staffFirst: Float64Array;
  };
  /** What prevents a comparable split, if anything. */
  readonly combinedBecause?: string;
  /** Upper end only. Kept apart from ordinary losses since each business could instead shrink. Absent without staff or lender facts. */
  readonly taken?: RunTaken;
  /** Banks here, and all others: funds, who holds bonds, other companies and lenders abroad. Absent where facts are missing. */
  readonly banks?: Float64Array;
  readonly others?: Float64Array;
  /** What all of them lose on companies that let buildings. It isn't in the two above: `bankLosses` has loans on empty offices already. */
  readonly onBuildings?: Float64Array;
  /** Facts that nobody has, or that can't both be true. */
  readonly missing: readonly IndicatorId[];
}

/** A local allocation of the country totals. All sums in dollars a year, house prices an index at one. */
export interface RunTown {
  readonly id: string;
  readonly residents: number;
  readonly employed: Float64Array;
  readonly earnings: Float64Array;
  readonly spending: Float64Array;
  readonly homePrices: Float64Array;
  readonly taxRevenue: Float64Array;
  readonly budgetBalance: Float64Array;
  readonly industries: readonly {
    readonly id: string;
    readonly people: Float64Array;
    readonly sales: Float64Array;
  }[];
}

export interface RunPartners {
  /** Extra work sought in full jobs, and new starters, by group. */
  readonly offered: readonly Float64Array[];
  readonly starts: readonly Float64Array[];
  /** Extra hours as full jobs. The jobs covered this way can be filled next month. */
  readonly hours: readonly Float64Array[];
  /** Earnings from new starts and extra hours this month, at an annual rate. Continuing jobs enter ordinary pay. */
  readonly extraPay: readonly Float64Array[];
}

export interface RunEntrants {
  /** New workers replacing retiring employees, and those whose pay has yet to catch up, by kind of work. */
  readonly entered: readonly Float64Array[];
  readonly earningLess: readonly Float64Array[];
  /** Part of a starter's first wage lost this month, and total foregone pay across cohorts, dollars a year before tax. */
  readonly loss: Float64Array;
  readonly missed: readonly Float64Array[];
}

export interface RunMigration {
  /** Citizens who went this month, those abroad and receipts by their former group. A subset of those outside the workforce here. */
  readonly leaving: readonly Float64Array[];
  readonly abroad: readonly Float64Array[];
  readonly citizens: readonly number[];
  /** New money sent to households here. Dollars a year as for other household income. */
  readonly paid: readonly Float64Array[];
  readonly received: Float64Array;
}

export interface RunSharing {
  /** Fraction deliberately matched within the same group of workers. A scenario choice. */
  readonly sameWork: number;
  /** Of workers in each group, who has another earner, and how much is known by schooling. */
  readonly paired: readonly {
    readonly group: GroupId;
    readonly withOther: number;
    readonly bySchool: number;
  }[];
}

/** Rent changes and losses on invoices, separate from loans and lost orders. */
export interface RunContracts {
  /** Terms of a new lease and of the leases in force, relative to the start. */
  readonly asking: Float64Array;
  readonly paying: Float64Array;
  /** Dollars saved by tenants this month, also lost to landlords. Negative for a rise. */
  readonly rentSaved: Float64Array;
  /** Extra bills left unpaid by customers after recovery, and losses on sales to other businesses. Dollars this month. */
  readonly leftUnpaid: Float64Array;
  readonly lostOnBills: Float64Array;
}

/** Shops, workshops and offices that close or open as a whole, by kind of business. */
export interface RunPlaces {
  /** The same bills seen from both sides, by kind of business. */
  readonly contracts?: Readonly<Record<string, RunContracts>>;
  /** Places with open doors against the start, by month: 0.9 is a tenth fewer. */
  readonly open: Readonly<Record<string, Float64Array>>;
  /** The kinds whose jobs still follow what is sold by one strength for all, and why. */
  readonly without: Readonly<Record<string, NoPlaces>>;
  readonly unpaid: RunUnpaid;
  readonly lost: RunLost;
}

export interface RunState {
  /**
   * The first month in which its books don't close, whatever it cuts and taxes: it can't pay its debt. What lenders do then has no
   * rule yet, so later months aren't to be shown as a result. Absent while it can.
   */
  readonly cannotPayFrom?: number;
}

/** An absent input, and what the calculation used instead. A table is named once even when many rows are missing. */
export interface FactGap {
  readonly indicator: IndicatorId;
  readonly instead: number | string;
}

/** A sensitivity range for direct investment. The shares refer to the full input world, before any portfolio split. */
export interface OwnerEstimate {
  readonly quality: 'estimated';
  readonly investors: number;
  readonly firstYear: number;
  readonly lastYear: number;
  readonly residual: number;
  readonly allowance: number;
  readonly owners: readonly {
    readonly iso3: string;
    readonly share: number;
    readonly low: number;
    readonly high: number;
  }[];
}

export interface Recipients {
  /** Portion of the payment using the trial and the part of its estimated distribution absent from this world. */
  readonly oneStep?: OwnerEstimate & {
    readonly directFraction: number;
    readonly outside: number;
  };
  /** Share accounted for by a named owner or a reported holding. What is left is allocated as an estimate. */
  readonly known: number;
  readonly to: readonly {
    readonly iso3: string;
    readonly share: number;
    readonly reported: number;
  }[];
  readonly basis: string;
}

export interface RunFund {
  readonly abroad: number;
  readonly rule: 'part of fund' | 'same sum' | 'what is missing' | 'loans' | 'nothing';
  readonly size: Float64Array;
  readonly holdsLess: Float64Array;
  readonly goesInLess: Float64Array;
  readonly comesOutMore: Float64Array;
  readonly earnsLess: Float64Array;
  readonly budgetFeels: Float64Array;
}

export interface RunMaterials {
  /** World prices relative to the start, then domestic receipts in dollars a year. */
  readonly prices: Readonly<Record<'fuel' | 'metals' | 'food', Float64Array>>;
  readonly net: Float64Array;
  readonly stateLoses: Float64Array;
  readonly makersLose: Float64Array;
  readonly usersSave: Float64Array;
  readonly householdsSave: Float64Array;
}

export interface Run {
  readonly sharing?: RunSharing;
  readonly migration?: RunMigration;
  /** Individually observed noncitizen spells. Unweighted and separate from citizen flows. */
  readonly permitCases?: readonly WorkerResidence[];
  readonly entrants?: RunEntrants;
  readonly partners?: RunPartners;
  readonly towns?: readonly RunTown[];
  readonly materials?: RunMaterials;
  readonly fund?: RunFund;
  readonly customers?: Customers;
  readonly markets?: RunMarkets;
  /** Cash above usual savings held by workers, new saving and amounts taken away on leaving, in dollars each month. */
  readonly jobSavings?: {
    readonly held: Float64Array;
    readonly wanted: Float64Array;
    readonly saved: Float64Array;
    readonly taken: Float64Array;
  };
  readonly housing?: {
    /** Price, rent on a new contract and purchasing power against the start. Stock excludes land, in dollars of the start. */
    readonly worth?: Float64Array;
    readonly newLease?: Float64Array;
    readonly ceiling?: Float64Array;
    readonly stock?: Float64Array;
    /** Only with an optional rule for the tax on homes: what it moves, in dollars a year at the start, and whether that tax is on record. */
    readonly tax?: {
      readonly basis: 'fixed assessment' | 'current value' | 'dated assessment';
      readonly coverage: 'known' | 'zero' | 'missing';
      readonly property: number;
      readonly base: number;
    };
  };
  /** Income that reaches people and the state, dollars a year, and the change in savings held on their behalf, dollars. */
  readonly distributions?: {
    readonly paidHere: Float64Array;
    readonly received: Float64Array;
    readonly interest: Float64Array;
    readonly state: Float64Array;
    readonly fromHere: Float64Array;
    readonly held: Float64Array;
  };
  readonly privateLoans?: {
    /** Change in principal due to exchange rates, and extra company loans in arrears, dollars. */
    readonly householdsOwe: Float64Array;
    readonly companiesOwe: Float64Array;
    /** Currency changes in dollars since the start. Loss is the change in the uncovered net debt this month. */
    readonly banks?: {
      readonly owed: Float64Array;
      readonly held: Float64Array;
      readonly net: Float64Array;
      readonly loss: Float64Array;
    };
    readonly unpaid: Float64Array;
    /** Share of household payments missed, and how much the currency adds to it. */
    readonly missed: Float64Array;
    readonly foreignMissed: Float64Array;
  };
  /** Bank capital as a fraction of GDP, lending relative to the start, earnings retained in dollars a year. */
  readonly banks?: {
    readonly capital: Float64Array;
    readonly lending: Float64Array;
    readonly kept: Float64Array;
    readonly companies: boolean;
  };
  /** Only for a world that passes these payments by country. */
  readonly recipients?: { readonly profits?: Recipients; readonly interest?: Recipients };
  readonly factGaps?: readonly FactGap[];
  readonly scenario: Scenario;
  readonly months: number;
  /** People in the model. The same in every month. */
  readonly total: number;
  /** One array for each node, in the order of NODE_IDS. */
  readonly people: readonly Float64Array[];
  readonly flows: readonly Flow[];
  readonly metrics: Readonly<Record<MetricId, Series>>;
  readonly groups: Readonly<Record<GroupId, GroupSeries>>;
  /** Share of all income that goes to each fifth of the people, poorest first. Adds up to 1. */
  readonly fifths: readonly Float64Array[];
  /**
   * The gap between rich and poor with every dollar that owners here have. `metrics.gini` is the gap as published figures count it.
   * The difference is the profits that nobody sees as income: what stays in companies here, and what owners here have in companies
   * abroad and don't get paid out. Absent in a run of today's rules.
   */
  readonly giniAll?: Series;
  /** Interest on running loans, from who pays it to who gets it. Absent in a run of today's rules. */
  readonly interestMoved?: RunInterest;
  /** What people spend who aren't short of money because the rate moved. Absent in a run of today's rules. */
  readonly ownersMoved?: RunOwners;
  /** What people own more than at the start. Absent in a run of today's rules, which counts it nowhere. */
  readonly owned?: RunOwned;
  /** What people earn who work for themselves. Absent in a run of today's rules, and where nobody does. */
  readonly farms?: RunFarms;
  readonly ownWork?: RunOwnWork;
  /** Places in child care that families and the state pay for. Absent in a run of today's rules. */
  readonly childCare?: RunChildCare;
  /** Places that closed or opened. Absent in a run of today's rules. */
  readonly places?: RunPlaces;
  /** What a state that answers can't do. Absent in a run of today's rules, where it borrows for ever. */
  readonly state?: RunState;
  /** What tenants pay, where it is known who rents. */
  readonly rents?: RunRents;
  /**
   * Times of serious unrest in this one run, drawn with the seed from the chance in `metrics.unrestChance`.
   * From entry `from` up to and including entry `to`. An example of what may happen: the money series use the expected damage.
   */
  readonly unrest: readonly { readonly from: number; readonly to: number }[];
  /**
   * How low and how high the chance of unrest may be, with each of the three rules behind it at its least or its most.
   * `metrics.unrestChance` lies between them. Show the range, not the single chance: it is the least certain result of all.
   */
  readonly unrestRange: { readonly low: Float64Array; readonly high: Float64Array };
  /** People out of work because of the shock for a year or longer. They are among those in 'benefits' and 'noIncome'. */
  readonly longOut: Float64Array;
  /** How much less work the long-term unemployed could take up at once, in people.
   * A reduction in immediate capacity only. Everyone still seeks work. */
  readonly skillLoss?: Float64Array;
  /** Workers who fell back on informal earnings and could take a vacancy at the start of the month, and how many did. */
  readonly fromInformal?: { readonly seeking: Float64Array; readonly hired: Float64Array };
  /** People who lost their job and took informal work for less pay. They count as working. What they earn is in informalIncome. */
  readonly informal: Float64Array;
  /** What informal work outside farming pays against the start, since more people share the same customers: 0.9 is a tenth less. The world has none. */
  readonly informalPay?: Float64Array;
  /** People of the occupations of a group add up to the people working in it. */
  readonly occupations: readonly OccupationSeries[];
  readonly sectors: readonly SectorSeries[];
  /** Absent while the run stays within what was ever seen. The app must say so on screen when it doesn't. */
  readonly beyond?: Beyond;
  /** Every figure that leaves what was ever measured, earliest first. Absent while none does. Replaces `beyond` once the screen reads it. */
  readonly beyondAll?: readonly BeyondLimit[];
  /**
   * Every effect whose input the run takes further outside than at the start of what its study saw, earliest first. Absent while
   * none does. Quieter than `beyondAll`: the run is not beyond all experience, one rule of it is used further out than measured.
   */
  readonly beyondStudies?: readonly BeyondStudy[];
  /**
   * Prices and the central bank's rate. Absent where the model keeps both as they were, as it does for most countries: then the
   * app shows no rate, rather than one nobody measured.
   */
  readonly money?: RunMoney;
  /** Only in the run of one country, and absent where the facts for it are missing. The world as a whole has none. */
  readonly earn?: RunEarn;
  /**
   * Absent while the kinds of business in the data can make what the country exports. Where they can't, the sources disagree, and
   * the app says so as it does for Turkmenistan and Guyana: a kind of business loses at most all its sales when nothing goes abroad,
   * and the rest of what is lost abroad falls on shops, so the jobs lost abroad are counted but sit partly in the wrong place.
   */
  readonly exportsOversold?: {
    /** Share of exports that the data's kinds of business can't make, 0 to 1. */
    readonly share: number;
    /** The kinds of business that would lose more than all their sales, largest first. */
    readonly sectors: readonly string[];
  };
}

/**
 * Average yearly pay in an occupation by month, US dollars. It moves with the pay of its group and keeps its distance to the others.
 * Undefined where the pay of the occupation isn't known.
 */
export function occupationPay(
  { occupations }: Taxonomy,
  country: Country,
  run: Pick<Run, 'groups'>,
  id: string,
): Float64Array | undefined {
  const group = occupations.find(one => one.id === id)?.group;
  const ratio = factOf(country, 'pay_by_occupation', id)?.value;
  if (group === undefined || ratio === undefined) {
    return undefined;
  }
  let people = 0;
  let paid = 0;
  for (const one of occupations) {
    const pay = factOf(country, 'pay_by_occupation', one.id)?.value;
    if (one.group === group && one.parent === undefined && pay !== undefined) {
      const share = factOf(country, 'employment_by_occupation', one.id)?.value ?? 0;
      people += share;
      paid += share * pay;
    }
  }
  return paid > 0 ? run.groups[group].pay.map(pay => (pay * ratio * people) / paid) : undefined;
}

/** Beyond this the lowest fifth earns next to nothing, and the exact ratio says no more. */
export const MOST_TIMES = 99;

/** How many times the income of the highest fifth is that of the lowest, by month. At most MOST_TIMES. */
export function fifthsRatio({ fifths }: Pick<Run, 'fifths'>): Float64Array {
  const [lowest, , , , highest] = fifths;
  return highest!.map((share, m) => Math.min(MOST_TIMES, share / lowest![m]!));
}

/** Every country at once: the sum in full, and for each country the series that colour the map. */
export interface WorldRun {
  readonly total: Run;
  readonly countries: readonly string[];
  /** For each country, in the same order: its times of serious unrest, the same as in its own run inside the world. */
  readonly unrest: readonly Run['unrest'][];
  /** For each country, in the same order: from when on it is outside the range of the model. */
  readonly beyond: readonly Run['beyond'][];
  /** For each country, in the same order: where its sources disagree on what it can sell abroad, see Run.exportsOversold. */
  readonly exportsOversold: readonly Run['exportsOversold'][];
  /** Value of country c at month m is at `c * (months + 1) + m`. */
  readonly series: Readonly<Record<WorldMetricId, Float32Array>>;
  /**
   * People who lost their place at work and fell back on informal work, by country and month, laid out as `series`. They are
   * part of `employed`, so the jobs that companies lost are the fall of `employed` and these together.
   */
  readonly informal: Float32Array;
}

export interface CauseShare {
  readonly cause: Cause;
  /** The words that fit the way it pushes in this month. */
  readonly name: string;
  /** In the unit of the series. */
  readonly amount: number;
  /** Part of all pushes in either direction, 0 to 1. */
  readonly share: number;
}

/** Why a series stands where it does at a month, largest cause first. */
export function causesAt(series: Series, month: number): CauseShare[] {
  const amounts = series.causes.map(cause => ({ cause, amount: cause.values[month] ?? 0 }));
  const all = amounts.reduce((sum, { amount }) => sum + Math.abs(amount), 0);
  return amounts
    .filter(({ amount }) => amount !== 0)
    .map(({ cause, amount }) => ({
      cause,
      name: amount > 0 ? cause.up : cause.down,
      amount,
      share: Math.abs(amount) / all,
    }))
    .sort((a, b) => b.share - a.share);
}

/** Calendar year and month (1 to 12) of an entry. Entry 0 is the December before the scenario. */
export function dateOf(
  scenario: Pick<Scenario, 'from'>,
  entry: number,
): { year: number; month: number } {
  const months = scenario.from * 12 + entry - 1;
  return { year: Math.floor(months / 12), month: (months % 12) + 1 };
}
