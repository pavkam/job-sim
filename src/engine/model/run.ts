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
import { readEffects, type Effects } from './effects';
import { Distribution } from './distribution';
import { beginEarnings, type Earnings } from './earnings';
import { definitionOf, type CountryDefinition } from './define';
import { clamp, sumOf } from './numbers';
import { jobsPerSalesOf, readRules } from './rules';
import { runMonth, type MoneyNow, type PeopleNow, type Stages } from './month';
import { beginDemand } from './demand';
import { beginFinance } from './finance';
import { beginHousing } from './housing';
import { beginLabour } from './labour';
import { industriesOf } from './industries';
import { beginOutput } from './output';
import type { Currency } from './currency';
import { beginMoney, type BankAbroad, type MoneyTold } from './money';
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
  /** What leaves for owners abroad, compared with the start, dollars a year, after the last step. */
  profitsSent(): number;
  /** Its money, and what others hear of it after the last step. */
  readonly currency: Currency;
  moneyTold(): MoneyTold;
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

/** For proofs only: moves something that the model must not see, so that a proof can show it doesn't. */
export interface Probe {
  /** Every price this much of what it is, from the start. Nothing in prices of the start may change by it. */
  readonly pricesTimes?: number;
  /** The state buys this share of GDP at the start a year less, from month 1, for experiments with a cut of demand alone. */
  readonly stateCut?: number;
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
  const taxOnPay = taxes.income + taxes.social;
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
  const labour = beginLabour({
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
    pricesFell: () => {
      const level = moneyLast?.costLevel ?? 1;
      return level < 1 ? 1 / level - 1 : 0;
    },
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
    statePay,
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
    taxOnPay: start.taxOnPay,
    statePay,
    unemployment0: base.unemploymentRate,
    months,
  });
  const currency = beginMoney(definition.money.currency, {
    abroad: () => abroad?.bank,
    effects,
    gdp0,
    consumption0: start.consumption,
    investment0: start.investment,
    inflationAbove0: () => {
      const now = factOf(country, 'inflation')?.value;
      const expected = factOf(country, 'inflation_expected')?.value;
      return now === undefined || expected === undefined ? undefined : now - expected;
    },
    months,
    // Read from the month before: output runs after money.
    savedPay: () => production.savedPay(),
    // Where FIGARO has no table, the share of all goods used that is made abroad stands in, as for machines.
    madeAtHome: 1 - clamp(factOf(country, 'consumption_import_share')?.value ?? 1 - kept, 0, 1),
    ...(probe?.pricesTimes !== undefined && { pricesTimes: probe.pricesTimes }),
  });
  const housing = beginHousing(definition.housing, e, {
    mortgageDefaults0: base.mortgageDefaults,
    priceLevel: () => moneyLast?.priceLevel ?? 1,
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
    stateCut: probe?.stateCut ?? 0,
  });
  const theft = beginTheft({
    perWithout: e.theft,
    fromCompanies0: base.crimeCost,
    fromInsurers0: base.insuranceLosses,
  });
  const demand = beginDemand(e, {
    start,
    gdp0,
    spentOfMore,
    spentByPoorest: effects.ofBand('mpc_by_band', BAND_IDS[0]),
    ownedAbroad,
    abroad,
    sectorSales,
    capitalPerValueAdded: taxonomy.sectors.map(({ id }) => fact('capital_per_value_added', id)),
    capitalToGdp: fact('business_capital_to_gdp'),
    stateInvests: fact('state_investment_share_gdp'),
    stateItself: taxonomy.sectors.findIndex(({ id }) => id === 'public_admin'),
  });
  const taxesAtWork = definition.taxation.rule({ brings: taxes, onIncome: e.incomeTax });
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
    priceLevel: () => moneyLast?.priceLevel ?? 1,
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
    stateCut: probe?.stateCut ?? 0,
    statePay,
    savedCost,
  });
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
    moveMoney: (month, work) => (moneyLast = currency.step(month, work, book)),
    askFor: (month, work, badLoans, moneyNow) =>
      demand.askFor(month, work, badLoans, moneyNow, now, book),
    makeAndSell: (month, wanted) => production.step(month, wanted, now, book),
    keepTheBooks: (month, work, wanted) => state.step(month, work, wanted, now, book),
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
    const money = all && {
      ...all,
      ...(all.policyRate && { policyRate: cutSeries(all.policyRate) }),
      priceLevel: cutSeries(all.priceLevel),
      costLevel: cut(all.costLevel),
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
    importsLost: () => -state.importsMoved(),
    profitsSent: () => society.profitsSent(),
    finish,
    earn: run => earnings.finish(run.occupations),
    earnKinds: (run, month) => earnings.kinds(run.occupations, month),
  };
}
