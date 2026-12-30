/**
 * The model, month by month. docs/model/month.md describes it in plain words, in the same order; the blocks are in
 * month.ts (the order), society.ts, state.ts and demand.ts.
 * People are worked out in fractions and handed to the Ledger, which moves whole people. Money is a yearly rate.
 */
import {
  factOf,
  GROUP_IDS,
  nodeIndex,
  shareOut,
  yearCount,
  BAND_IDS,
  type Country,
  type GroupId,
  type GroupSeries,
  type IndicatorId,
  type MetricId,
  type Progress,
  type Run,
  type Scenario,
  type Series,
  type Taxonomy,
} from '../../contract';
import type { PackedEffect } from '../files';
import { hash, random } from '../random';
import { beyondLimits, beyondReal } from './beyond';
import { beyondSpans } from './spans';
import { Book } from './book';
import { calmingOf } from './calming';
import { readEffects, type Effects } from './effects';
import { Distribution } from './distribution';
import { beginEarnings, type Earnings } from './earnings';
import { definitionOf, type CountryDefinition } from './define';
import { clamp, sumOf } from './numbers';
import { jobsPerSalesOf, readRules } from './rules';
import { runMonth, type MoneyNow, type PeopleNow, type Stages, type Wanted } from './month';
import { beginDemand } from './demand';
import { beginPull, billedAtHome, oneWorldPrice, type Away, type TradeMoved } from './pull';
import { beginFinance } from './finance';
import { beginHousing } from './housing';
import { beginLabour } from './labour';
import { industriesOf } from './industries';
import { beginOutput } from './output';
import { ownCode, ownCurrency, type Currency } from './currency';
import { beginKindPrices, budgetsOf } from './kindPrices';
import { beginMoney, PASSED_WITHIN, type BankAbroad, type MoneyTold } from './money';
import { sharesOf, timesOf, weighs, yieldLessGrowth } from './claims';
import {
  beginAccount,
  gainByMoney,
  NOTHING_MOVED,
  settled,
  sumOfWorth,
  worthOf,
  type WorthNow,
  type WorthTold,
} from './worth';
import { beginSociety, infantsAt, societyStart } from './society';
import { beginState } from './state';
import { beginStateDebt, HOLDERS_HERE, holdersOf } from './stateDebt';
import { beginTheft } from './theft';
import { splitOccupations } from './occupations';
import { FIFTHS, NO_RENT, tenantsOf } from './tenants';
import { prepare, type Start } from './start';
import { beginRescue } from './rescue';
import { tierSalesOf, tierSeries, tiersOf } from './tiers';
import { beginWorry } from './worry';
import type { Pace } from '../pace';

const GROUPS = GROUP_IDS.length;
const OFFICE_GROUPS = (['office', 'knowledge', 'executive'] as const).map(nodeIndex);

const zeros = (): Float64Array => new Float64Array(GROUPS);

/** What other countries do to this one, month by month. Used by the world run. */
export interface Abroad {
  /** Demand from abroad that is lost, as a share of starting exports. */
  readonly exportsLost: ArrayLike<number>;
  /** What owners here get from companies abroad, compared with the start, dollars a year. */
  readonly profitsReceived?: ArrayLike<number>;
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
  /** For proofs: who is counted there in a month. */
  earnKinds(run: Run, month: number): ReturnType<Earnings['kinds']>;
}

/** The run of a country on its own, with what people earn. */
function finishAlone(simulation: Simulation): Run {
  const run = simulation.finish();
  const earn = simulation.earn(run);
  return earn === undefined ? run : { ...run, earn };
}

/** Index 0 is the start. */
export interface Missing {
  readonly exports: ArrayLike<number>;
  readonly state: ArrayLike<number>;
  /** Homes built new and repaired. */
  readonly homes: ArrayLike<number>;
}

/** For proofs and tests only, never for the app: moves something that nobody draws in a scenario. */
export interface Probe {
  /** Every price this much of what it is, from the start. Nothing in prices of the start may change by it. */
  readonly pricesTimes?: number;
  /** The state buys this share of GDP at the start a year less, from month 1, for experiments with a cut of demand alone. */
  readonly stateCut?: number;
  /**
   * What others buy more or less of than at the start, by month, as a share of GDP at the start: below 0 is less. For real crises, where
   * it is known from the accounts. What is given here is not worked out by the model: what is sold abroad doesn't answer to prices, and
   * homes don't answer to what people earn or to what banks lend. What the state buys comes on top of stateCut.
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

/** The whole run of one country. */
/**
 * By group and year of the scenario: what the machines of all jobs lost to the shock so far cost a year, per dollar of the pay
 * they replace. Each year's losses bring robots and AI in that year's mix.
 */
function machineCostOf(scenario: Scenario, robots: number, ai: number): Float64Array[] {
  return GROUP_IDS.map(id => {
    const { lost } = scenario.groups[id];
    const share = scenario.robotShare?.[id];
    const cost = new Float64Array(lost.length);
    let all = 0;
    let costs = 0;
    lost.forEach((value, y) => {
      const byRobots = clamp(share?.[y] ?? 0, 0, 1);
      all += value;
      costs += value * (byRobots * robots + (1 - byRobots) * ai);
      cost[y] = all > 0 ? costs / all : ai;
    });
    return cost;
  });
}

export function simulate(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
  abroad?: Abroad,
  report?: (progress: Progress) => void,
  probe?: Probe,
): Run {
  const simulation = beginRun(country, scenario, records, taxonomy, abroad, probe);
  const months = yearCount(scenario) * 12;
  for (let month = 1; month <= months; month++) {
    simulation.step(month);
    if (month % 3 === 0) {
      report?.({ part: month / months, doing: 'months', done: month, of: months });
    }
  }
  return finishAlone(simulation);
}

/** The same without what people earn, for ranges: they run a country a hundred times and read none of it. */
export function simulateForRange(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
): Run {
  const simulation = beginRun(country, scenario, records, taxonomy);
  const months = yearCount(scenario) * 12;
  for (let month = 1; month <= months; month++) {
    simulation.step(month);
  }
  return simulation.finish();
}

/** The same, pausing now and then for the worker's messages, so that a cancel stops it there. */
export async function simulatePaced(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
  report: (progress: Progress) => void,
  pace: Pace,
): Promise<Run> {
  const simulation = beginRun(country, scenario, records, taxonomy);
  const months = yearCount(scenario) * 12;
  for (let month = 1; month <= months; month++) {
    simulation.step(month);
    await pace(1);
    if (month % 3 === 0) {
      report({ part: month / months, doing: 'months', done: month, of: months });
    }
  }
  return finishAlone(simulation);
}

interface Prepared {
  readonly effects: Effects;
  readonly start: Start;
}
const prepared = new WeakMap<Country, WeakMap<readonly PackedEffect[], Prepared>>();

/** What doesn't depend on the scenario, worked out once for a country and a set of effects. A run only reads it. */
function preparedFor(
  country: Country,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
): Prepared {
  const own = prepared.get(country) ?? new WeakMap<readonly PackedEffect[], Prepared>();
  prepared.set(country, own);
  const found = own.get(records);
  if (found !== undefined) {
    return found;
  }
  const effects = readEffects(records, country);
  const made = { effects, start: prepare(country, effects, taxonomy) };
  own.set(records, made);
  return made;
}

export function beginRun(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
  abroad?: Abroad,
  probe?: Probe,
  // How this economy is put together: the standard rules, but where the country's facts or its own definition say otherwise.
  definition: CountryDefinition = definitionOf(country),
): Simulation {
  if (country.cannotRun) {
    throw new Error(
      `Nobody has counted the people at work in ${country.name}, so nothing can be simulated`,
    );
  }
  const { effects, start } = preparedFor(country, records, taxonomy);
  const fact = (indicator: IndicatorId, ...category: readonly string[]): number => {
    const found = factOf(country, indicator, ...category);
    if (found === undefined) {
      throw new Error(`${country.iso3} has no ${[indicator, ...category].join(' ')}`);
    }
    return found.value;
  };
  const months = yearCount(scenario) * 12;
  const { total, income, gdp: gdp0, sectors } = start;
  const jobs0 = Float64Array.from(start.jobs);
  const working0 = sumOf(jobs0);

  const e = readRules(effects);
  const unemployed0 = start.onBenefits + start.noIncome;

  // Money before the shock
  const share = (indicator: IndicatorId): number => fact(indicator) * gdp0;
  const profits0 = gdp0 - start.labourIncome;
  /** Part of the profits that belongs to owners abroad. */
  const ownedAbroad = clamp(fact('profit_owned_abroad'), 0, 1);
  /** What owners at home get of the profits, against the countries in which that was measured. */
  const ownedHere = (1 - ownedAbroad) * e.perOwnedHere;
  const debts = {
    homes: share('mortgage_debt'),
    other: share('consumer_debt'),
    offices: share('office_loans'),
  };
  const allDebts = Math.max(1, debts.homes + debts.other + debts.offices);
  const stateSpending = share('government_spending');
  const stateIncome = stateSpending + share('government_balance');
  const { taxes } = start;
  const debtInterest = share('public_debt') * fact('interest_rate_debt');
  const heldAtStart = holdersOf(country);
  const taxOnPay = start.payTax.total;
  const taxOnSpending = taxes.consumption + taxes.trade;
  const policing = share('police_spending') + share('prison_spending');
  const societyAt = societyStart(fact, effects);
  const { gini0, distrust, unrest0 } = societyAt;
  const healthPerIll = (e.illCost * share('health_spending')) / fact('population');
  const vacancy0 = fact('office_vacancy');
  const base: Record<MetricId, number> = {
    employed: working0,
    unemploymentRate: unemployed0 / total,
    jobsLostShock: 0,
    jobsLostKnockOn: 0,
    jobsCreated: 0,
    averagePay: (start.labourIncome / working0) * start.payPart,
    labourIncome: start.labourIncome,
    informalIncome: 0,
    consumption: start.consumption,
    investment: start.investment,
    capacity: gdp0,
    gdp: gdp0,
    profits: profits0,
    taxRevenue: sumOf(Object.values(taxes)),
    taxOnPay,
    taxOnSpending,
    taxOnProfits: taxes.profit,
    otherStateIncome: stateIncome - taxOnPay - taxOnSpending - taxes.profit,
    welfareCost: share('welfare_spending'),
    healthCost: share('health_spending'),
    policingCost: policing,
    interestCost: debtInterest,
    interestHere:
      debtInterest * HOLDERS_HERE.reduce((sum, id) => sum + heldAtStart[id], 0) +
      share('public_debt') * heldAtStart.central_bank * (definition.money.currency.rate ?? 0),
    interestAbroad: debtInterest * heldAtStart.abroad,
    otherStateSpending:
      stateSpending -
      share('welfare_spending') -
      share('health_spending') -
      policing -
      debtInterest,
    policyCost: 0,
    budgetBalance: share('government_balance'),
    debtOwed: share('public_debt'),
    publicDebt: fact('public_debt'),
    crimeCost: share('business_crime_cost'),
    insuranceLosses: share('insured_theft_losses'),
    officeVacancy: vacancy0,
    mortgageDefaults: fact('mortgage_default_rate'),
    badLoans: fact('bad_loans'),
    bankLosses: e.bankLoss * fact('bad_loans') * allDebts,
    bankRescue: 0,
    housePrices: 1,
    gini: gini0,
    worry: 0,
    resentment: distrust,
    unrestChance: unrest0,
    unrestCost: unrest0 * e.unrestDamage * gdp0,
    infantDeaths: 0,
  };
  const book = new Book(base, months);
  const groupPay = GROUP_IDS.map((_, g) =>
    new Float64Array(months + 1).fill(income[g]! * start.payPart),
  );
  const groupMarketPay = groupPay.map(pay => Float64Array.from(pay));
  const sectorSales = Array.from({ length: sectors.count }, () =>
    new Float64Array(months + 1).fill(1),
  );
  const sectorJobSales = Array.from({ length: sectors.count }, () =>
    new Float64Array(months + 1).fill(1),
  );
  const tiers = tiersOf(
    taxonomy.sectors.map(({ id }) => id),
    effects,
  );
  const tierSales = tiers.map(() => ({ basic: tierSalesOf(months), higher: tierSalesOf(months) }));

  const jobsPerSales = jobsPerSalesOf(
    e,
    taxonomy.sectors.map(({ id }) => id),
  );
  let moneyLast: MoneyNow | undefined;
  /** How much prices, and pay with them, usually rise a year. */
  const usualRise =
    factOf(country, 'inflation_expected')?.value ??
    factOf(country, 'inflation_target')?.value ??
    factOf(country, 'inflation')?.value ??
    0;
  const labour = beginLabour({
    usualRise,
    country,
    scenario,
    start,
    fact,
    months,
    total,
    income,
    gdp0,
    sectors,
    jobs0,
    working0,
    e,
    unemployed0,
    profits0,
    base,
    book,
    groupPay,
    groupMarketPay,
    jobsPerSales,
    // Last month's: money runs after the labour market. The same pay buys 1/P - 1 more where prices are P of what they were.
    pricesFell: () => 1 / (moneyLast?.costLevel ?? 1) - 1,
  });
  const {
    replaced,
    afterTax,
    averageAfterTax,
    supportPay,
    jobs,
    away,
    longOut,
    informalOut,
    informalPay,
    informal,
    informalEarned,
    support0,
    before,
    shock,
    lostToSales,
    atWork,
    filled,
    filledPay,
    sales,
    jobSales,
    ledger,
    savedCost,
    stillLooking,
    informal: inInformalWork,
    spendingLost,
    onBenefits,
    onSupport,
    onHours,
    onLonger,
    hiredByState,
    statePay,
    stateKept,
    keptPart,
    answer,
    loseJobs,
    fillOpenings,
    findWork,
    leaveOrWait,
    movePay,
    countWork,
  } = labour;

  const benefitPay = afterTax.map(own => own * replaced);
  /** What someone gets who was on benefits before the shock. Today's rules hold for them, whatever the scenario says. */
  const benefitPayBefore = averageAfterTax * fact('benefit_replacement');
  const incomes = new Distribution(country, months, {
    jobs: jobs0,
    pay: Float64Array.from(afterTax),
    onBenefits: zeros(),
    benefitPay,
    benefitsBefore: start.onBenefits,
    benefitPayBefore,
    onSupport: support0,
    supportPay,
    noIncome: start.noIncome - support0,
    sharing: effects.of('household_sharing'),
    profitsSeen: effects.of('profits_in_inequality'),
    // Where companies belong to owners abroad, fewer owners live here, each as rich as elsewhere.
    owners: effects.of('owners_share') * total * ownedHere,
    payout: e.payout * ownedHere * Math.max(0, profits0 - taxes.profit),
  });

  const draw = random(hash(`${country.iso3} ${scenario.seed}`));

  const spentOfMore =
    GROUP_IDS.reduce((sum, _, g) => sum + jobs0[g]! * start.mpc[g]!, 0) / working0;

  /** Part of what is bought that is made at home. */
  const kept = start.gdp / (start.gdp + Math.max(0, start.imports));

  const society = beginSociety(societyAt, e, {
    start,
    incomes,
    groupPay,
    afterTax,
    stateKept,
    total,
    months,
    gdp0,
    profits0,
    profitTax: taxes.profit,
    owners: { abroad: ownedAbroad, paidOut: e.paidAbroad },
    fromAbroad: abroad?.profitsReceived,
    draw,
    infants: infantsAt(indicator => factOf(country, indicator)?.value, effects),
  });
  const earnings = beginEarnings({
    country,
    taxonomy,
    start,
    working0,
    groupPay,
    groupMarketPay,
    afterTax,
    benefitFloor: e.benefitFloor,
    supportPay,
    statePay,
    total,
    informal,
    informalEarned,
  });
  const tenants = tenantsOf(country, start, effects);
  const rents = tenants && {
    fifths: FIFTHS.map(() => new Float64Array(months + 1).fill(1)),
    saved: new Float64Array(months + 1),
    landlordsLose: new Float64Array(months + 1),
    taxLost: new Float64Array(months + 1),
  };
  const worry = beginWorry(effects, {
    groupPay,
    payPart: start.payPart,
    stateKept,
    unemployment0: base.unemploymentRate,
    months,
  });
  const missing = probe?.missing;
  const stateCut = (month: number): number => (probe?.stateCut ?? 0) - (missing?.state[month] ?? 0);
  const alone = probe?.alone ?? (probe?.stateCut !== undefined || missing !== undefined);
  // Where FIGARO has no table, the share of all goods used that is made abroad stands in, as for machines.
  const madeAbroad = clamp(factOf(country, 'consumption_import_share')?.value ?? 1 - kept, 0, 1);
  const budgets = budgetsOf(country, start, taxonomy, madeAbroad, tenants?.pay);
  const kindPrices =
    budgets &&
    beginKindPrices(budgets, {
      sales: sectors.sales.map(share => share * gdp0),
      months,
      passOn: effects.of('cost_price_pass_through'),
      within: PASSED_WITHIN,
    });
  const moneyCode = ownCode(definition.money.currency);
  /** This month's: why the money is worth what it is, and what debts in each money weigh. */
  let worthNow = NOTHING_MOVED;
  /**
   * How much more of what is made abroad a dollar of what is made here buys. What prices did where the money is decided is in its worth
   * too and cancels against them. Who holds on to the money of others keeps what its own prices did apart from theirs.
   */
  const buysAbroad = (): number =>
    Math.exp(sumOfWorth({ ...worthNow, prices: 0 }) + (worthNow.pricesApart ?? 0));
  const onePrice = {
    exports: oneWorldPrice(country, 'world_price_share_exports'),
    imports: oneWorldPrice(country, 'world_price_share_imports'),
  };
  /** What companies gain this month because of it, dollars a year. */
  let gained = 0;
  let weighNow = weighs({ own: 1, dollar: 1, euro: 1, homePrice: 1 });
  const rateAbroad = factOf(country, 'policy_rate_abroad')?.value;
  /** What other banks do about the same, month by month, from the first month in which they are asked. */
  let others: Simulation | undefined;
  let othersDone = 0;
  /** How far this country and the others were apart when they parted: they count from there. */
  let whenParted: WorthTold | undefined;
  const wishedAbroad = (month: number): number => {
    others ??= beginRun(
      country,
      scenario,
      records,
      taxonomy,
      undefined,
      { ...probe, others: true },
      {
        ...definition,
        money: { ...definition.money, currency: ownCurrency(rateAbroad ?? 0) },
      },
    );
    while (othersDone < month) {
      others.step(++othersDone);
    }
    return others.moneyTold().wished;
  };
  const currency = beginMoney(definition.money.currency, {
    abroad: () => abroad?.bank,
    effects,
    alone,
    gdp0,
    consumption0: start.consumption,
    investment0: start.investment,
    calming: probe?.others ? undefined : calmingOf(country, scenario.from),
    ...(abroad === undefined &&
      !alone &&
      !probe?.others &&
      rateAbroad !== undefined && { rateAbroad, wishedAbroad }),
    unemployment0: base.unemploymentRate,
    payShare: start.labourIncome / gdp0,
    usualRise,
    months,
    // In a run of the world its money is held against all others, else against others that stand still.
    worth: month => {
      worthNow = abroad?.worth?.[month] ?? worthAlone();
      return Math.exp(sumOfWorth(worthNow));
    },
    buysAbroad,
    pricesApart: () => worthNow.pricesApart ?? 0,
    // Read from the month before: output runs after money.
    savedPay: () => production.savedPay(),
    gap: () => production.gap(),
    ...(kindPrices && {
      inPrices: paySaved => kindPrices.save(production.savedBy(), paySaved / start.labourIncome),
    }),
    madeAtHome: 1 - (budgets?.all.abroad ?? madeAbroad),
    ...(tenants && {
      savedOnRent: () => tenants.now().saved / (budgets?.spending ?? start.consumption),
    }),
    ...(probe?.pricesTimes !== undefined && { pricesTimes: probe.pricesTimes }),
  });
  const housing = beginHousing(definition.housing, e, {
    mortgageDefaults0: base.mortgageDefaults,
    pricesAgainstLoans: () => moneyLast?.pricesAgainstLoans ?? 0,
  });
  const finance = beginFinance(e, {
    jobs,
    jobs0,
    officeGroups: OFFICE_GROUPS,
    vacancy0,
    badLoans0: base.badLoans,
    debts,
    allDebts,
  });
  const rescue = beginRescue(effects, base.badLoans);
  const production = beginOutput({
    start,
    sectors,
    industries: industriesOf(
      taxonomy.sectors.map(({ id }) => id),
      definition.industries,
    ),
    gdp0,
    income,
    jobs0,
    shock,
    filled,
    filledPay,
    lostToSales,
    sales,
    sectorSales,
    tiers,
    tierSales,
    jobSales,
    sectorJobSales,
    outputKept: scenario.outputKept,
    lostFrom: probe?.lostFrom,
    machineCost: machineCostOf(
      scenario,
      effects.of('automation_cost_share_robots'),
      effects.of('automation_cost_share_ai'),
    ),
    // Software and computer services, computers and machines: what of them is bought abroad (FIGARO).
    // Where FIGARO has no row (or a test country lacks it), the import share of all that is bought here.
    machinesImported: clamp(factOf(country, 'machine_import_share')?.value ?? 1 - kept, 0, 1),
    statePay,
    cheaperHiring: scenario.policy === 'cheaperHiring',
    buysTraining: scenario.policy === 'training',
    stateCut,
  });
  const theft = beginTheft({
    perWithout: e.theft,
    fromCompanies0: base.crimeCost,
    fromInsurers0: base.insuranceLosses,
  });
  const priceAbroad = (homePrice: number): number =>
    others === undefined
      ? homePrice
      : Math.exp(others.worthTold().prices + (whenParted?.prices ?? 0));
  const pull = beginPull(e, {
    kept,
    onePrice,
    billedAtHome: billedAtHome(country, moneyCode),
    moved: abroad?.moved,
    // The world run compares the prices of all countries itself. In a run of one, others go through the same until their banks can do
    // what this one can't.
    ...(abroad === undefined && !alone && { priceAbroad }),
  });
  const demand = beginDemand(e, {
    start,
    gdp0,
    spentOfMore,
    spentByPoorest: effects.ofBand('mpc_by_band', BAND_IDS[0]),
    ownedAbroad,
    abroad,
    missing,
    pull,
    sectorSales,
    capitalPerValueAdded: taxonomy.sectors.map(({ id }) => fact('capital_per_value_added', id)),
    capitalToGdp: fact('business_capital_to_gdp'),
    stateInvests: fact('state_investment_share_gdp'),
    stateItself: taxonomy.sectors.findIndex(({ id }) => id === 'public_admin'),
  });
  const taxesAtWork = definition.taxation.rule({ brings: taxes, onPay: taxOnPay });
  const debtYears = factOf(country, 'debt_maturity')?.value ?? 1;
  const stateDebt = beginStateDebt({
    owed0: base.debtOwed,
    rate0: fact('interest_rate_debt'),
    inflation: factOf(country, 'inflation_expected')?.value ?? 0,
    years: debtYears,
    heldBy: heldAtStart,
  });
  // What the central bank does to its rate doesn't reach what the state pays yet. First comes a rule for what lenders expect of it in
  // the years ahead: with today's, they'd take each cut to last for ever (docs/model/state-budget-plan.md).
  const bankMoved = (): number => 0;
  const expectedMoved = (): number => 0;
  const state = beginState(e, {
    start,
    taxes: taxesAtWork,
    kept,
    priceLevel: () => moneyLast?.homePrice ?? 1,
    owes: timesOf(
      (factOf(country, 'public_debt')?.value ?? 0) * gdp0,
      sharesOf(country, 'state_debt_in_currency', moneyCode),
    ),
    weigh: () => weighNow,
    gdp0,
    profits0,
    benefitPay,
    supportPay,
    benefitPayBefore,
    support0,
    healthPerIll,
    policing,
    theft,
    debt: stateDebt,
    bankMoved,
    expectedMoved,
    rateOnDebt: fact('interest_rate_debt'),
    stateCut,
    statePay,
    savedCost,
  });
  const rateOnDebt = clamp(fact('interest_rate_debt'), 0, 1);
  const ownedIn = sharesOf(country, 'foreign_owned_in_currency', moneyCode);
  const owedIn = sharesOf(country, 'foreign_owed_in_currency', moneyCode);
  const account = beginAccount({
    gdp: gdp0,
    exports: start.exports,
    imports: Math.max(0, start.imports),
    kept,
    onePrice,
    moves: e.tradeInTheEnd,
    earnsLessGrowth: yieldLessGrowth(country, 'foreign_assets_share_gdp', ownedIn) ?? 0,
    // Where nobody publishes what foreigners get, what the state pays on its debt stands for it.
    paysLessGrowth:
      yieldLessGrowth(country, 'foreign_liabilities_share_gdp', owedIn) ??
      rateOnDebt -
        (factOf(country, 'trend_growth_real')?.value ?? 0) -
        (factOf(country, 'trend_growth_prices')?.value ?? 0),
    owns: timesOf((factOf(country, 'foreign_assets_share_gdp', 'all')?.value ?? 0) * gdp0, ownedIn),
    owes: timesOf(
      (factOf(country, 'foreign_liabilities_share_gdp', 'all')?.value ?? 0) * gdp0,
      owedIn,
    ),
  });
  const worthTold = (): WorthTold => {
    const { interest, homePrices, heldBack } = currency.told();
    const asks =
      ((effects.of('debt_abroad_premium') / 100) * effects.lag('trade_price_years')) / 12 / gdp0;
    return {
      gdp: gdp0,
      interest,
      prices: homePrices,
      // It does this way what its rate can't do any more, and no more than it did in the past.
      holds: account.room > 0 ? Math.min(heldBack, (soldToHold * gdp0) / account.room) : 0,
      surplus: account.surplus(),
      room: account.room,
      asked: -asks * account.owned(),
      askedLess: asks * account.inForeignMoney(),
      gap: Math.max(0, start.imports) - start.exports,
      reach: 1 / (e.tradeInTheEnd * kept),
    };
  };
  const { kind: moneyKind } = definition.money.currency;
  // Only a bank that is known to have done it when its rate was near zero, and no more a year than it bought then.
  const bought = factOf(country, 'money_held_down_bought')?.value ?? 0;
  const soldToHold = factOf(country, 'money_held_down', 'yes') === undefined ? 0 : bought;
  /**
   * What happens everywhere moves the prices, the trade and the debts of the others alike. Only what came between this country and them
   * since their banks could no longer do the same moves its money.
   */
  const againstOthers = (told: WorthTold): WorthTold => {
    const theirs = others?.worthTold() ?? told;
    const less = (of: (one: WorthTold) => number): number => of(told) - of(theirs);
    const now = {
      ...told,
      prices: less(one => one.prices),
      surplus: less(one => one.surplus),
      asked: less(one => one.asked),
    };
    if (others !== undefined) {
      whenParted ??= now;
    }
    return {
      ...now,
      prices: now.prices - (whenParted?.prices ?? 0),
      surplus: now.surplus - (whenParted?.surplus ?? 0),
      asked: now.asked - (whenParted?.asked ?? 0),
    };
  };
  const worthAlone = (): WorthNow => {
    if (probe?.others || (moneyKind !== 'target' && moneyKind !== 'none')) {
      return NOTHING_MOVED;
    }
    const told = alone ? worthTold() : againstOthers(worthTold());
    const now = worthOf([told], moneyKind === 'target');
    const held = Math.min(0, Math.max(-told.holds, -sumOfWorth(now)));
    return settled(sumOfWorth(worthNow), held < 0 ? { ...now, held } : now, told.askedLess);
  };
  // Of each dollar that people and companies ask for, the part that isn't kept is bought abroad.
  const importsInSlump = (): number =>
    start.imports > 0 && kept > 0
      ? (-currency.told().unsold * gdp0 * (1 - kept)) / kept / start.imports
      : 0;
  const trade = (month: number, { lostAbroad }: Wanted): void => {
    const exportsLost =
      missing && start.exports > 0
        ? (-missing.exports[month]! * gdp0) / start.exports
        : (abroad?.exportsLost[month] ?? 0);
    const { byDemand, inAll } = state.importsLost();
    const parts = start.imports > 0 ? (start.exports * (1 - kept)) / start.imports : 0;
    account.step({
      exportsLost,
      // The parts from abroad in what is sold more or less because of prices.
      importsLost: byDemand + (exportsLost - lostAbroad) * parts,
      exportsInSlump: abroad?.exportsInSlump?.[month] ?? 0,
      importsInSlump: importsInSlump(),
      exportsLostInAll: lostAbroad,
      importsLostInAll: inAll,
      profitsFromAbroad: (abroad?.profitsReceived?.[month] ?? 0) - society.profitsSent(),
      byMoney: gained,
      weigh: weighNow,
    });
  };
  const now: PeopleNow = {
    atWork,
    onBenefits,
    onLonger,
    onSupport,
    stillLooking,
    informal: inInformalWork,
    hiredByState,
    onHours,
    away,
    leftForGood: labour.leftForGood,
    before,
    get benefitRate() {
      return labour.rate;
    },
    get paidOut() {
      return labour.paidOut;
    },
    get levy() {
      return labour.levy;
    },
    get supportInLonger() {
      return labour.supportInLonger;
    },
    spendingLost,
    keptPart,
    get taxPush() {
      return labour.taxPush;
    },
    get payoutMoved() {
      return society.payoutMoved();
    },
    get stolen() {
      return theft.stolen();
    },
    get interestHere() {
      const { toSpend, taxed } = stateDebt.interest(bankMoved());
      return toSpend - taxesAtWork.onInterest(taxed, start.labourIncome);
    },
    get rent() {
      return tenants?.now() ?? NO_RENT;
    },
    savedOutOfWorry: worry.saved,
    get lessDone() {
      return worry.lessDone();
    },
  };
  const stages: Stages = {
    answer,
    loseJobs,
    fillOpenings,
    findWork,
    leaveOrWait,
    closePeople: month => ledger.close(month),
    movePay,
    countWork,
    moveWorry: month => worry.step(month, now, book),
    moveHomes: (month, work) => housing.step(month, work, book),
    moveDebts: (month, work) => finance.step(month, work, book),
    rescueBanks: month => rescue.step(month, book),
    moveSociety: (month, work) => {
      theft.step(month, work.without, book);
      society.step(month, work, now, book);
      if (tenants && rents) {
        tenants.step(incomes.incomes(month), moneyLast?.priceLevel ?? 1);
        const rent = tenants.now();
        rents.fifths.forEach((values, q) => (values[month] = rent.rents[q]!));
        rents.saved[month] = rent.saved;
        rents.landlordsLose[month] = rent.landlordsLose;
        rents.taxLost[month] = rent.taxLost;
      }
      earnings.record(month, now);
    },
    moveMoney: (month, work) => {
      moneyLast = currency.step(month, work, book);
      kindPrices?.note(month, moneyLast.importsDearer);
      return moneyLast;
    },
    askFor: (month, work, badLoans, moneyNow) =>
      demand.askFor(month, work, badLoans, moneyNow, now, book),
    makeAndSell: (month, wanted) => {
      gained = gainByMoney({
        // The books of the state count what is bought abroad after this, so it is last month's.
        bought: Math.max(0, start.imports) * (1 - state.importsLost().inAll),
        sold: start.exports * (1 - wanted.lostAbroad),
        kept,
        buysAbroad: buysAbroad(),
        onBills: pull.onBills(),
        onePrice: onePrice.exports,
      });
      production.step(month, wanted, now, book, gained);
    },
    keepTheBooks: (month, work, wanted) => {
      weighNow = weighs({
        own: moneyLast?.value ?? 1,
        dollar: abroad?.moneys?.dollar[month] ?? 1,
        euro: abroad?.moneys?.euro[month] ?? 1,
        homePrice: moneyLast?.homePrice ?? 1,
      });
      state.step(month, work, wanted, now, book);
      trade(month, wanted);
    },
    effort: () => labour.effort,
  };
  const step = (month: number): void => runMonth(month, stages);

  /** Only reads, and copies what it hands out before the end, so that the months can go on after it. */
  function finish(until = months): Run {
    const entries = until + 1;
    const cut = (values: Float64Array): Float64Array =>
      entries === values.length ? values : values.slice(0, entries);
    const cutSeries = (series: Series): Series => ({
      ...series,
      values: cut(series.values),
      causes: series.causes.map(cause => ({ ...cause, values: cut(cause.values) })),
    });
    const isWhole = until === months;
    const people = ledger.people.map(cut);
    const metrics = isWhole
      ? book.series
      : (Object.fromEntries(
          Object.entries(book.series).map(([id, series]) => [id, cutSeries(series)]),
        ) as Record<MetricId, Series>);
    const informal = cut(informalOut);
    // Whole people by kind of business: the jobs of each group there, moved by its own sales
    const inSectors = sectorSales.map(() => new Float64Array(entries));
    const monthsDown = new Float64Array(sectors.count);
    for (let m = 0; m < entries; m++) {
      const weights = sectorJobSales.map((values, s) => {
        monthsDown[s] = values[m]! < 1 ? monthsDown[s]! + 1 : 0;
        let there = 0;
        for (let g = 0; g < GROUPS; g++) {
          if (jobs0[g]! > 0) {
            there += (sectors.jobs[s * GROUPS + g]! * people[g]![m]!) / jobs0[g]!;
          }
        }
        return there * Math.max(0, 1 + jobsPerSales(s, monthsDown[s]) * (values[m]! - 1));
      });
      shareOut(weights, metrics.employed.values[m]!).forEach(
        (count, s) => (inSectors[s]![m] = count),
      );
    }
    const all = currency.finish?.();
    const kinds = all && kindPrices?.finish(all.priceLevel, all.costLevel);
    const money = all && {
      ...all,
      ...(all.policyRate && { policyRate: cutSeries(all.policyRate) }),
      priceLevel: cutSeries(all.priceLevel),
      costLevel: cut(all.costLevel),
      homePrice: cut(all.homePrice),
      worth: cut(all.worth),
      ...(kinds && {
        kinds: {
          necessities: cutSeries(kinds.necessities),
          goods: cutSeries(kinds.goods),
          services: cutSeries(kinds.services),
          ...(kinds.homes && { homes: cutSeries(kinds.homes) }),
        },
      }),
    };
    const pieces = { metrics, informal, total, ...(money && { money }) };
    const beyond = beyondReal(pieces);
    const beyondAll = beyondLimits(pieces);
    const beyondStudies = beyondSpans(pieces);
    return {
      scenario,
      months: until,
      total,
      people,
      flows: ledger.flows().map(flow => ({ ...flow, people: cut(flow.people) })),
      metrics,
      groups: Object.fromEntries(
        GROUP_IDS.map((id, g) => [
          id,
          { pay: cut(groupPay[g]!), marketPay: cut(groupMarketPay[g]!) } satisfies GroupSeries,
        ]),
      ) as Record<GroupId, GroupSeries>,
      fifths: incomes.fifths.map(cut),
      ...(rents && {
        rents: {
          fifths: rents.fifths.map(cut),
          saved: cut(rents.saved),
          landlordsLose: cut(rents.landlordsLose),
          taxLost: cut(rents.taxLost),
        },
      }),
      unrest: society.unrest
        .filter(({ from }) => from <= until)
        .map(({ from, to }) => ({ from, to: Math.min(to, until) })),
      unrestRange: { low: cut(society.unrestRange.low), high: cut(society.unrestRange.high) },
      longOut: cut(longOut),
      informal,
      informalPay: cut(informalPay),
      occupations: splitOccupations(country, taxonomy, people, scenario),
      sectors: taxonomy.sectors.map(({ id }, s) => {
        const t = tiers.findIndex(({ sector }) => sector === s);
        const [tier, its] = [tiers[t], tierSales[t]];
        return {
          id,
          sales: cut(sectorSales[s]!),
          ...(tier &&
            its && {
              tiers: {
                basic: tierSeries(tier, true, its.basic, cut),
                higher: tierSeries(tier, false, its.higher, cut),
              },
            }),
          people: inSectors[s]!,
        };
      }),
      ...(beyond && { beyond }),
      ...(beyondAll.length > 0 && { beyondAll }),
      ...(beyondStudies.length > 0 && { beyondStudies }),
      ...(money && { money }),
      ...(sectors.oversold && { exportsOversold: sectors.oversold }),
    };
  }

  return {
    exports: start.exports,
    imports: Math.max(0, start.imports),
    step,
    currency: definition.money.currency,
    moneyTold: () => currency.told(),
    worthTold,
    worthNow: () => worthNow,
    importsInSlump,
    importsLost: () => -state.importsMoved(),
    away: () => pull.away(),
    profitsSent: () => society.profitsSent(),
    finish,
    earn: run => earnings.finish(run.occupations),
    earnKinds: (run, month) => earnings.kinds(run.occupations, month),
  };
}
