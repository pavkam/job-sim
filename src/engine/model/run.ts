/**
 * The model, month by month. docs/MODEL.md describes it in plain words, in the same order.
 * People are worked out in fractions and handed to the Ledger, which moves whole people. Money is a yearly rate.
 */
import {
  effectiveShares,
  factOf,
  GROUP_IDS,
  nodeIndex,
  shareOut,
  yearCount,
  type Country,
  type GroupId,
  type GroupSeries,
  type IndicatorId,
  type MetricId,
  type Run,
  type Scenario,
  type Taxonomy,
} from '../../contract';
import type { PackedEffect } from '../files';
import { hash, random } from '../random';
import { beyondReal } from './beyond';
import { Book } from './book';
import { readEffects, type Effects } from './effects';
import { Distribution } from './distribution';
import { Ledger } from './ledger';
import { splitOccupations } from './occupations';
import { prepare, type Start } from './start';

const GROUPS = GROUP_IDS.length;
/** Months out of work are counted up to this many. Whoever is out longer stays in the last bin. */
const BINS = 61;
const OFFICE_GROUPS = (['office', 'knowledge', 'executive'] as const).map(nodeIndex);
/** The studies saw benefits rise by far less than this factor. Beyond it we don't let the search slow further. */
const MOST_HIGHER = 2;
/** Months that a drawn time of unrest lasts. */
const UNREST_MONTHS = 2;

const clamp = (value: number, low: number, high: number): number =>
  Math.min(high, Math.max(low, value));
const sumOf = (values: Iterable<number>): number => {
  let sum = 0;
  for (const value of values) {
    sum += value;
  }
  return sum;
};
const zeros = (): Float64Array => new Float64Array(GROUPS);

/** Demand from abroad that is lost each month, as a share of starting exports. Used by the world run. */
export interface Abroad {
  readonly exportsLost: ArrayLike<number>;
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
  /** After the last month. */
  finish(): Run;
}

/** The whole run of one country. */
export function simulate(
  country: Country,
  scenario: Scenario,
  records: readonly PackedEffect[],
  taxonomy: Taxonomy,
  abroad?: Abroad,
): Run {
  const simulation = beginRun(country, scenario, records, taxonomy, abroad);
  const months = yearCount(scenario) * 12;
  for (let month = 1; month <= months; month++) {
    simulation.step(month);
  }
  return simulation.finish();
}

/** What a month at work and out of work comes to, for the parts of the model that follow. */
interface Work {
  /** Share of the starting workforce that lost its place at work, wherever it is now. */
  readonly without: number;
  readonly labourIncome: number;
  readonly jobsPart: number;
  readonly payGap: number;
  readonly stillAtWork: number;
  readonly atUsualPay: number;
  readonly payLost: number;
}

/** Changes in what is asked for, US dollars a year: spending of households by reason, then investment. */
interface Wanted {
  /** Spending of what the chosen answer pays to everyone, and investment that its tax on profits prevents. */
  readonly byPolicy: number;
  readonly byTax: number;
  readonly byJobless: number;
  readonly byPay: number;
  readonly byOwners: number;
  readonly byHomes: number;
  readonly wantedSpending: number;
  readonly bySales: number;
  readonly byBanks: number;
  /** Share of the exports that other countries no longer buy. */
  readonly lostAbroad: number;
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
): Simulation {
  if (country.cannotRun) {
    throw new Error(
      `Nobody has counted the people at work in ${country.name}, so nothing can be simulated`,
    );
  }
  const { effects, start } = preparedFor(country, records, taxonomy);
  const fact = (indicator: IndicatorId): number => {
    const found = factOf(country, indicator);
    if (found === undefined) {
      throw new Error(`${country.iso3} has no ${indicator}`);
    }
    return found.value;
  };
  const months = yearCount(scenario) * 12;
  const { total, income, gdp: gdp0, sectors } = start;
  const jobs0 = Float64Array.from(start.jobs);
  const working0 = sumOf(jobs0);

  // Effects, read once
  const e = {
    jobsPerSales: effects.of('jobs_per_sales'),
    jobsMonths: effects.of('jobs_adjust_months'),
    payMonths: effects.of('pay_adjust_months'),
    homeMonths: effects.of('house_price_adjust_months'),
    floor: effects.of('unemployment_floor'),
    wageCurve: effects.of('wage_curve'),
    hiring: effects.of('labour_demand_elasticity'),
    payLoss: effects.of('lasting_pay_loss'),
    longRatio: effects.of('reemployment_long_ratio'),
    earlyRetirement: effects.of('early_retirement'),
    exit: effects.of('exit_workforce'),
    informalFrom: clamp(effects.of('informal_work_from'), 0, 0.99),
    informalMove: effects.of('informal_work_entry'),
    informalLoss: effects.of('informal_pay_loss'),
    informalLooking: effects.of('informal_still_looking'),
    comeBack: effects.of('return_to_workforce'),
    illness: effects.of('illness_normal_entry') * (effects.of('illness_after_job_loss') - 1),
    recovery: effects.of('recovery_from_illness'),
    deaths: effects.of('mortality_after_job_loss') - 1,
    deathsLater: effects.of('mortality_after_job_loss_long') - 1,
    crime: effects.of('crime_involvement') * (effects.of('crime_entry') - 1),
    crimeMonths: effects.of('prison_stay_months'),
    crimeLasts: Math.max(1, Math.round(effects.of('crime_entry_duration'))),
    crimeOnPay: effects.of('crime_benefit_offset'),
    supportFrom: effects.of('support_counts_from'),
    dropNoIncome: effects.of('consumption_drop_no_income'),
    dropPerPay: effects.of('consumption_drop_per_replacement'),
    payout: effects.of('profit_payout'),
    payoutMonths: Math.max(1, effects.of('profit_payout_months')),
    wealth: effects.maybe('housing_wealth_effect') ?? 0,
    investment: effects.of('investment_response'),
    credit: effects.of('credit_tightening'),
    creditFrom: effects.of('credit_threshold') / 100,
    incomeTax: effects.of('tax_elasticity'),
    arrears: effects.of('mortgage_arrears_without_work'),
    equity: effects.of('mortgage_default_unemployment'),
    policyBudget: effects.of('policy_budget'),
    profitShare: effects.of('policy_profit_share'),
    benefitFloor: effects.of('policy_benefit_floor'),
    publicPay: effects.of('policy_public_pay'),
    publicMonths: Math.max(1, effects.of('policy_public_months')),
    pushesOut: effects.of('public_jobs_crowding_out'),
    placeCost: effects.of('almp_cost_per_place'),
    hireCredit: effects.of('policy_hiring_credit'),
    hireJobs: effects.of('hiring_credit_jobs'),
    hireSlump: Math.max(1, effects.of('hiring_credit_slump')),
    hireLasting: effects.of('hiring_credit_lasting'),
    displaced: effects.of('almp_displacement'),
    displacedAt: effects.of('almp_displacement_rate'),
    displacedOver:
      effects.range('almp_displacement_rate').high - effects.range('almp_displacement_rate').low,
    /** Extra chance of having work in the first, the second and the third year after training. */
    trained: [
      effects.of('almp_employment_short'),
      effects.of('almp_employment_medium'),
      effects.of('almp_employment_long'),
    ] as const,
    hoursCost: effects.of('stw_cost_per_place'),
    hoursSave: clamp(effects.of('stw_jobs_saved'), 0.01, 1),
    hoursMonths: Math.max(
      1,
      Math.round(effects.of('policy_short_time_months') + effects.of('stw_after_end')),
    ),
    searchPerMonth: effects.of('benefit_duration_search'),
    searchPerPay: effects.of('benefit_level_search'),
    taxCollected: effects.of('profit_tax_collected'),
    taxOnInvesting: effects.of('profit_tax_investment'),
    walkAway: effects.of('price_fall_alone'),
    loans: effects.of('loan_default_unemployment'),
    homes: effects.of('house_price_unemployment') * 100,
    offices: effects.of('office_vacancy_jobs'),
    officeLoans: effects.of('office_loan_default_vacancy'),
    bankLoss: effects.of('bank_loss_given_default'),
    theft: effects.of('crime_property_unemployment') * 100,
    violence: effects.of('crime_violent_unemployment') * 100,
    violenceWeight: effects.of('violence_in_policing'),
    illCost: effects.of('illness_cost'),
    angerWork: effects.of('resentment_without_work'),
    angerGap: effects.of('resentment_inequality'),
    angerPay: effects.of('resentment_pay'),
    unrestDamage: Math.abs(effects.of('unrest_output')),
  };
  const finding = clamp(fact('job_finding_rate'), 0.005, 0.95);
  const coverage = scenario.benefits > 0 ? fact('benefit_coverage') : 0;
  const benefitMonths = Math.min(BINS - 1, fact('benefit_months') * scenario.benefits);
  const savingsMonths = fact('savings_months');
  const replaced = Math.min(1, fact('benefit_replacement') * scenario.benefits);
  /** Basic income support for those without unemployment benefits. Where it is only food help it is no income. */
  const supportRate = fact('assistance_replacement');
  const supportReach = clamp(fact('assistance_coverage'), 0, 1);
  const supported = supportRate >= e.supportFrom ? supportReach : 0;
  const deathRate = fact('working_age_death_rate') / 100_000 / 12;
  /** Chance in a month that someone without income takes informal work, where most people work that way. */
  const intoInformal =
    e.informalMove * clamp((fact('informal_share') - e.informalFrom) / (1 - e.informalFrom), 0, 1);
  const crimeRate = (e.crime * fact('theft_rate')) / 100_000 / 12;
  const dropWith = (part: number): number =>
    clamp(e.dropNoIncome - e.dropPerPay * part, 0, e.dropNoIncome);
  const dropBenefits = dropWith(replaced);
  /** Pay after tax. The published rates of benefits and support are shares of it. */
  const afterTax = income.map(own => own * (1 - start.taxOnPay));
  const averageAfterTax = (start.labourIncome / working0) * (1 - start.taxOnPay);
  /** Everyone on support gets the same, whatever they earned. */
  const supportPay = averageAfterTax * supportRate;

  /** Part of the people with a right to benefits who still get them after so many months. */
  const paid = Float64Array.from({ length: BINS + 1 }, (_, d) => clamp(benefitMonths - d, 0, 1));
  paid[BINS] = paid[BINS - 1]!;
  /** Part of them who get any money from the state, benefits or support. */
  const onMoney = paid.map(part => part + (1 - part) * supported);
  /** Part of those without unemployment benefits who get money, on support or from the chosen answer. */
  let reached = supported;
  /** Chance to find work after so many months, relative to the start. */
  const chance = Float64Array.from(
    { length: BINS },
    (_, d) => 1 - (1 - e.longRatio) * Math.min(1, d / 8),
  );
  const brokeCovered = Float64Array.from({ length: BINS }, (_, d) =>
    clamp(d - benefitMonths - savingsMonths, 0, 1),
  );
  const brokeOthers = Float64Array.from({ length: BINS }, (_, d) => clamp(d - savingsMonths, 0, 1));

  // People, in fractions
  const jobs = jobs0.slice();
  /** Yearly income of all jobs in a group before crowding lowers it. */
  const payMass = jobs0.map((count, g) => count * income[g]!);
  /** The same as it was agreed when each job was taken. The rest of the change in pay is crowding. */
  const agreedPay = payMass.slice();
  const covered = new Float64Array(GROUPS * BINS);
  const others = new Float64Array(GROUPS * BINS);
  const away = { leftWorkforce: zeros(), ill: zeros(), crime: zeros(), diedEarly: zeros() };
  /** Everyone whose job ended because of the shock, by month. Those who only trade places in normal turnover don't count. */
  const laidOff = Array.from({ length: GROUPS }, () => new Float64Array(months + 1));
  /** The same, by how long ago: within a year, within four years, longer than a year, and as long as the rise in crime lasts. */
  const thisYear = zeros();
  const turnToCrime = zeros();
  const nextYears = zeros();
  const longAgo = zeros();
  /** Extra illnesses and deaths that are due but not yet taken from anyone. */
  const dueIll = zeros();
  const dueDeaths = zeros();
  /** Those who stopped looking but may start again, by the months since they lost their job. The others retired. */
  const pausedCovered = new Float64Array(GROUPS * BINS);
  const pausedOthers = new Float64Array(GROUPS * BINS);
  /** People out of work because of the shock for a year or longer. */
  const longOut = new Float64Array(months + 1);
  const informalOut = new Float64Array(months + 1);
  /** People out of work before the shock: on benefits, on support, or without income. */
  const support0 = Math.round(start.noIncome * supported);
  const beforeAtStart = {
    benefits: start.onBenefits,
    support: support0,
    noIncome: start.noIncome - support0,
  };
  const before = { ...beforeAtStart };
  const allBefore = (): number => before.benefits + before.support + before.noIncome;
  /** Some of them take a job in group g, or with a count below zero others leave one there and take their place. */
  const moveBefore = (g: number, count: number): void => {
    const part = count > 0 ? count / allBefore() : count / unemployed0;
    const { benefits, support, noIncome } = count > 0 ? before : beforeAtStart;
    const group = GROUP_IDS[g]!;
    if (count > 0) {
      ledger.add('benefits', group, (benefits + support) * part);
      ledger.add('noIncome', group, noIncome * part);
    } else {
      ledger.add(group, 'benefits', -(benefits + support) * part);
      ledger.add(group, 'noIncome', -noIncome * part);
    }
    before.benefits -= benefits * part;
    before.support -= support * part;
    before.noIncome -= noIncome * part;
  };
  const unemployed0 = start.onBenefits + start.noIncome;
  const shock = zeros();
  const lostToSales = zeros();
  /** People who took informal work after losing their job. They are at work, but no company hired them. */
  const informal = zeros();
  const atWork = zeros();
  const gainedByPay = zeros();
  const filled = zeros();
  const filledPay = zeros();
  const open = zeros();
  const openPay = zeros();
  const wage = zeros().fill(1);
  /** The same if everyone competed for every kind of work. Only to tell the reasons apart. */
  let wageOverall = 1;
  const sales = new Float64Array(sectors.count).fill(1);
  const output = new Float64Array(sectors.count).fill(1);
  const ledger = new Ledger(
    [...start.jobs, start.onBenefits + support0, start.noIncome - support0, 0, 0, 0, 0],
    months,
  );

  // Money before the shock
  const share = (indicator: IndicatorId): number => fact(indicator) * gdp0;
  const profits0 = gdp0 - start.labourIncome;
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
  const taxOnPay = taxes.income + taxes.social;
  const taxOnSpending = taxes.consumption + taxes.trade;
  const policing = share('police_spending') + share('prison_spending');
  const gini0 = fact('gini');
  const unrestBase = effects.range('unrest_base');
  const unrestWork = effects.range('unrest_unemployment');
  const unrestGap = effects.range('unrest_inequality');
  /** Chance of unrest from its starting chance and pushes in log odds. */
  const chanceOf = (first: number, push: number): number => {
    const known = clamp(first, 0.0001, 0.9);
    return 1 / (1 + ((1 - known) / known) * Math.exp(-push));
  };
  const unrest0 = chanceOf(unrestBase.default, 0);
  const distrust = clamp(1 - fact('trust_in_government'), 0, 1);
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
    otherStateSpending:
      stateSpending -
      share('welfare_spending') -
      share('health_spending') -
      policing -
      debtInterest,
    policyCost: 0,
    budgetBalance: share('government_balance'),
    publicDebt: fact('public_debt'),
    crimeCost: share('business_crime_cost'),
    insuranceLosses: share('insured_theft_losses'),
    officeVacancy: vacancy0,
    mortgageDefaults: fact('mortgage_default_rate'),
    badLoans: fact('bad_loans'),
    bankLosses: e.bankLoss * fact('bad_loans') * allDebts,
    housePrices: 1,
    gini: gini0,
    resentment: distrust,
    unrestChance: unrest0,
    unrestCost: unrest0 * e.unrestDamage * gdp0,
  };
  const book = new Book(base, months);
  const groupPay = GROUP_IDS.map((_, g) =>
    new Float64Array(months + 1).fill(income[g]! * start.payPart),
  );
  const sectorSales = Array.from({ length: sectors.count }, () =>
    new Float64Array(months + 1).fill(1),
  );
  const sectorPeople = Array.from({ length: sectors.count }, () => new Float64Array(months + 1));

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
    owners: effects.of('owners_share') * total,
    payout: e.payout * Math.max(0, profits0 - taxes.profit),
  });
  const unrest: { from: number; to: number }[] = [];
  const unrestRange = {
    low: new Float64Array(months + 1).fill(chanceOf(unrestBase.low, 0)),
    high: new Float64Array(months + 1).fill(chanceOf(unrestBase.high, 0)),
  };
  const draw = random(hash(`${country.iso3} ${scenario.seed}`));

  const lost = GROUP_IDS.map(id => effectiveShares(scenario, id, 'lost'));
  const created = GROUP_IDS.map(id => effectiveShares(scenario, id, 'created'));

  /** Puts people who lost their job on benefits or on nothing. */
  function putOut(g: number, amount: number): void {
    const group = GROUP_IDS[g]!;
    const withRight = amount * coverage;
    covered[g * BINS]! += withRight;
    others[g * BINS]! += amount - withRight;
    const withMoney = withRight * onMoney[0]! + (amount - withRight) * reached;
    ledger.add(group, 'benefits', withMoney);
    ledger.add(group, 'noIncome', amount - withMoney);
  }

  function takeOffTheBooks(g: number, amount: number): void {
    payMass[g]! *= 1 - amount / jobs[g]!;
    agreedPay[g]! *= 1 - amount / jobs[g]!;
    jobs[g]! -= amount;
  }

  /**
   * Companies want fewer people because pay rose. First go those they only hired while pay was low, who had been laid off once
   * already. After that nobody is laid off: companies don't replace those who leave, so there are again as many people out of work
   * as in normal times, and never more.
   */
  function shrink(g: number, wanted: number): void {
    const hiredCheaply = Math.min(wanted, jobs[g]!, Math.max(0, gainedByPay[g]!));
    if (hiredCheaply > 0) {
      takeOffTheBooks(g, hiredCheaply);
      putOut(g, hiredCheaply);
    }
    const room = unemployed0 - allBefore();
    const notReplaced = clamp(wanted - hiredCheaply, 0, Math.min(jobs[g]!, Math.max(0, room)));
    if (notReplaced > 0) {
      takeOffTheBooks(g, notReplaced);
      moveBefore(g, -notReplaced);
    }
    gainedByPay[g]! -= hiredCheaply + notReplaced;
  }

  /** Lays people off. Returns how many, at most those that are left. */
  function endJobs(g: number, wanted: number, month: number): number {
    const amount = Math.min(wanted, jobs[g]!);
    if (amount <= 0) {
      return 0;
    }
    takeOffTheBooks(g, amount);
    dismiss(g, amount, month);
    return amount;
  }

  function dismiss(g: number, amount: number, month: number): void {
    laidOff[g]![month]! += amount;
    const retiring = amount * e.earlyRetirement;
    away.leftWorkforce[g]! += retiring;
    ledger.add(GROUP_IDS[g]!, 'leftWorkforce', retiring);
    putOut(g, amount - retiring);
  }

  /** What is left of so many. Less than a thousandth of a person is nobody, only a trace of the arithmetic. */
  const without = (count: number, gone: number): number =>
    count - gone < 0.001 ? 0 : count - gone;

  /** What the state pays in a year for one job saved. Most of it reaches people whose job wasn't in danger. */
  const savedCost = (g: number): number => (e.hoursCost / e.hoursSave) * income[g]!;

  /**
   * The answer "share the work": part of the people who would be laid off stay, on shorter hours that the state pays for. They are
   * counted as if a few worked no hours at all: they make nothing, and their company doesn't pay them. Returns how many.
   */
  function saveJobs(why: 'drawn' | 'sales', g: number, wanted: number, month: number): number {
    if (scenario.policy !== 'shortTime') {
      return 0;
    }
    const spent = sumOf(onHours.map((count, h) => count * savedCost(h)));
    const room = Math.max(0, budget - spent) / savedCost(g);
    const amount = Math.min(e.hoursSave * Math.min(wanted, jobs[g]!), room);
    if (amount <= 0) {
      return 0;
    }
    takeOffTheBooks(g, amount);
    saved[why][g]![month]! += amount;
    onHours[g]! += amount;
    return amount;
  }

  /** The money for shorter hours ends after a while, and with it the job. */
  function endSaved(g: number, month: number): void {
    const since = month - e.hoursMonths;
    if (onHours[g]! <= 0 || since < 0) {
      return;
    }
    const amount = saved.drawn[g]![since]! + saved.sales[g]![since]!;
    saved.drawn[g]![since] = 0;
    saved.sales[g]![since] = 0;
    onHours[g] = without(onHours[g]!, amount);
    if (amount > 0) {
      dismiss(g, amount, month);
    }
  }

  /** Those longest on shorter hours for want of customers go first. Returns how many. */
  function takeBack(g: number, wanted: number): number {
    let left = onHours[g]! > 0 ? wanted : 0;
    let back = 0;
    for (let month = 1; month <= months && left > 0; month++) {
      const amount = Math.min(left, saved.sales[g]![month]!);
      saved.sales[g]![month]! -= amount;
      left -= amount;
      back += amount;
    }
    if (back > 0) {
      const each = jobs[g]! > 0 ? agreedPay[g]! / jobs[g]! : income[g]!;
      payMass[g]! += back * each;
      agreedPay[g]! += back * each;
      jobs[g]! += back;
      onHours[g] = without(onHours[g]!, back);
      lostToSales[g]! -= back;
    }
    return back;
  }

  /** People out of work because of the shock who look for a job: before anyone finds one this month, and after. */
  const looking = zeros();
  const stillLooking = zeros();
  const applicants = zeros();
  const fromPool = zeros();
  const payOfNew = zeros();
  const vacancies = zeros();
  const returning = zeros();
  const returningPart = zeros();
  const drawnPart = zeros();
  const pushedOut = zeros();
  const hired = Array.from({ length: GROUPS }, zeros);
  const spendingLost = zeros();
  const netPay = zeros();
  const onBenefits = zeros();
  const onSupport = zeros();

  // What the state does about it, if anything. All in dollars a year.
  const budget = e.policyBudget * gdp0;
  /** Tax on the rise in profits, paid out to everyone in equal parts. */
  let levy = 0;
  /** What someone on unemployment benefits gets, as a share of former pay. */
  let rate = replaced;
  /** Jobs saved by shorter hours: by group and the month it began, and all that are left. */
  const saved = {
    drawn: GROUP_IDS.map(() => new Float64Array(months + 1)),
    sales: GROUP_IDS.map(() => new Float64Array(months + 1)),
  };
  const onHours = zeros();
  /** People who get longer benefits, and what longer and higher ones cost. */
  const onLonger = zeros();
  /** Basic support that goes on inside those longer benefits, in dollars a year. */
  let supportInLonger = 0;
  let paidOut = 0;
  /** How hard people out of work look, compared with today. */
  let effort = 1;
  /** How much better they fit the jobs that are open. */
  let fit = 1;
  /** People in jobs that companies couldn't have filled without training. */
  const placed = zeros();
  const averagePay = start.labourIncome / working0;
  /** People in jobs from the state, by the group they come from. They aren't in `jobs`. */
  const hiredByState = zeros();
  const fromInformal = zeros();
  const statePay = e.publicPay * averagePay;
  /** What they make in a year, counted as what it costs, as GDP does. */
  let madeForState = 0;
  /** Private jobs that they push out, and how many more this month. */
  let pushedOutByState = 0;
  let notRefilled = 0;
  /** Of what those out of work live, by group. */
  const money = GROUP_IDS.map(() => ({
    onSavings: 0,
    savingsGone: 0,
    savingsGoneOnSupport: 0,
    paused: 0,
    unpaid: 0,
    broke: 0,
  }));
  /** Push on investment from that tax. Companies need about a year to react. */
  let taxPush = 0;
  const spentOfMore =
    GROUP_IDS.reduce((sum, _, g) => sum + jobs0[g]! * start.mpc[g]!, 0) / working0;

  /** Part of what is bought that is made at home. */
  const kept = start.gdp / (start.gdp + Math.max(0, start.imports));
  let importsMoved = 0;
  let payoutMoved = 0;

  /** What the chosen answer does this month, going by the books of the month before. It waits for the first lost job. */
  function answer(month: number): void {
    if (scenario.policy === 'profitTax' && sumOf(shock) > 0) {
      const profits = book.change('profits', month - 1);
      const risen = profits - (book.change('taxOnProfits', month - 1) - levy);
      levy = Math.min(budget, e.profitShare * e.taxCollected * Math.max(0, risen));
      const points = (100 * levy) / e.taxCollected / Math.max(levy, profits0 + profits);
      taxPush += (e.taxOnInvesting * points - taxPush) / 12;
    }
    const inStateJobs = sumOf(hiredByState);
    const push = (e.pushesOut * inStateJobs - pushedOutByState) / e.jobsMonths;
    pushedOutByState += push;
    notRefilled = Math.max(0, push);
    if (inStateJobs > 0) {
      for (let g = 0; g < GROUPS; g++) {
        // Those whose time is over look for other work, like others who have been out of it for a year.
        // Who came from informal work goes back to it.
        const all = hiredByState[g]! / e.publicMonths;
        const toInformal = fromInformal[g]! / e.publicMonths;
        const over = all - toInformal;
        hiredByState[g]! -= all;
        fromInformal[g]! -= toInformal;
        informal[g]! += toInformal;
        ledger.add('care', GROUP_IDS[g]!, toInformal);
        others[g * BINS + 12]! += over;
        ledger.add('care', 'benefits', over * reached);
        ledger.add('care', 'noIncome', over * (1 - reached));
      }
    }
  }

  function step(month: number): void {
    answer(month);
    loseJobs(month);
    const turnover = fillOpenings();
    findWork(turnover * effort);
    leaveOrWait(month);
    ledger.close(month);
    movePay();
    const work = countWork(month);
    const badLoans = moveDebts(month, work);
    moveSociety(month, work);
    const wanted = askFor(month, work, badLoans);
    makeAndSell(month, wanted);
    keepTheBooks(month, work, wanted);
  }

  /** Jobs that end or open this month: those drawn, those that follow from sales, and those that open because pay fell. */
  function loseJobs(month: number): void {
    const year = Math.floor((month - 1) / 12);
    for (let g = 0; g < GROUPS; g++) {
      endSaved(g, month);
      const drawn = (lost[g]![year]! / 12) * jobs0[g]!;
      const saved = saveJobs('drawn', g, drawn, month);
      const ended = saved + endJobs(g, drawn - saved, month);
      // Where too few people are left, the places that wait for customers to return are given up for good.
      const givenUp = clamp(drawn - ended, 0, Math.max(0, lostToSales[g]!));
      lostToSales[g]! -= givenUp;
      shock[g]! += ended + givenUp;
    }

    for (let g = 0; g < GROUPS; g++) {
      let demand = 0;
      for (let s = 0; s < sectors.count; s++) {
        demand += sectors.jobs[s * GROUPS + g]! * (sales[s]! - 1);
      }
      const remaining = Math.max(0, jobs[g]! + lostToSales[g]! - gainedByPay[g]! - placed[g]!);
      const perJob = jobs0[g]! > 0 ? remaining / jobs0[g]! : 0;
      const part = jobs0[g]! / working0;
      // Jobs that companies drop because the state hires. They let nobody go for it, they don't refill the places of those who leave.
      const refilledLess = Math.min(jobs[g]!, notRefilled * part);
      if (refilledLess > 0) {
        takeOffTheBooks(g, refilledLess);
        putOut(g, refilledLess);
        lostToSales[g]! += refilledLess;
      }
      const forState = pushedOutByState * part;
      const tooMany =
        (forState - e.jobsPerSales * demand * perJob - lostToSales[g]!) / e.jobsMonths;
      // Where customers return, those on shorter hours work as before, ahead of anyone new.
      const gap = tooMany < 0 ? tooMany + takeBack(g, -tooMany) : tooMany;
      const cheaperGap =
        (-e.hiring * Math.log(wage[g]!) * remaining - gainedByPay[g]!) / e.payMonths;
      vacancies[g] = 0;
      if (gap > 0) {
        const saved = saveJobs('sales', g, gap, month);
        lostToSales[g]! += saved + endJobs(g, gap - saved, month);
      } else {
        vacancies[g]! -= gap;
      }
      if (cheaperGap > 0) {
        vacancies[g]! += cheaperGap;
      } else {
        shrink(g, -cheaperGap);
      }
      returning[g] = Math.max(0, -gap);
      const opened = (created[g]![year]! / 12) * jobs0[g]!;
      open[g]! += opened;
      openPay[g]! += opened * Math.max(0, scenario.groups[GROUP_IDS[g]!].pay[year] ?? 1);
    }
  }

  /** Who applies where, and how many openings are filled from which side. Returns the chance that someone else's place comes free. */
  function fillOpenings(): number {
    applicants.fill(0);
    for (let g = 0; g < GROUPS; g++) {
      let count = 0;
      for (let d = g * BINS; d < (g + 1) * BINS; d++) {
        count += covered[d]! + others[d]!;
      }
      looking[g] = count;
      for (let h = 0; h < GROUPS; h++) {
        applicants[h]! += count * start.looks[g]![h]!;
      }
    }
    const allLooking = sumOf(looking);
    const stillBefore = allBefore();
    // In normal times as many people leave jobs as find them. Those out of work share these openings.
    const turnover =
      allLooking + stillBefore > 0
        ? (finding * unemployed0 * (sumOf(jobs) / working0)) / (allLooking + stillBefore)
        : 0;
    for (let h = 0; h < GROUPS; h++) {
      const beforeShock = (stillBefore * jobs0[h]!) / working0;
      // Who took informal work would rather have one of these jobs, in their own group.
      const shocked = applicants[h]! + informal[h]!;
      const looks = finding * (effort * fit * applicants[h]! + informal[h]!);
      const back = Math.min(vacancies[h]!, looks);
      const rest = Math.max(0, looks + finding * beforeShock - back);
      const drawn = Math.min(open[h]!, rest);
      const everyone = shocked + beforeShock;
      const partPool = everyone > 0 ? applicants[h]! / everyone : 0;
      const partInformal = everyone > 0 ? informal[h]! / everyone : 0;
      const pay = open[h]! > 0 ? openPay[h]! / open[h]! : 1;
      const backInformal = shocked > 0 ? (back * informal[h]!) / shocked : 0;
      fromPool[h] = back - backInformal + drawn * partPool;
      payOfNew[h] = pay;
      drawnPart[h] = fromPool[h]! > 0 ? (drawn * partPool) / fromPool[h]! : 0;
      returningPart[h] = vacancies[h]! > 0 ? returning[h]! / vacancies[h]! : 0;
      informal[h]! -= backInformal + drawn * partInformal;
      hire(h, backInformal, (1 - e.payLoss) * income[h]!);
      takeNewJobs(h, drawn * partInformal, pay);
      const fromBefore = drawn * (1 - partPool - partInformal);
      if (fromBefore > 0) {
        // People who were out of work before the shock take some of the new jobs.
        moveBefore(h, fromBefore);
        takeNewJobs(h, fromBefore, pay);
      }
    }
    return turnover;
  }

  /** People find work, or trade places with someone in normal turnover. */
  function findWork(turnover: number): void {
    pushedOut.fill(0);
    for (let g = 0; g < GROUPS; g++) {
      if (looking[g]! <= 0) {
        continue;
      }
      const row = hired[g]!;
      let wanted = 0;
      for (let h = 0; h < GROUPS; h++) {
        const look = looking[g]! * start.looks[g]![h]!;
        row[h] = applicants[h]! > 0 ? (fromPool[h]! * look) / applicants[h]! : 0;
        wanted += row[h]!;
      }
      const cross = looking[g]! * turnover * (1 - start.looks[g]![g]!);
      const own = looking[g]! * turnover * start.looks[g]![g]!;
      let weight = 0;
      for (let d = 0; d < BINS; d++) {
        weight += (covered[g * BINS + d]! + others[g * BINS + d]!) * chance[d]!;
      }
      const leave = (wanted + cross) / weight;
      const renew = own / weight;
      let gone = 0;
      let goneOnBenefits = 0;
      let backOnBenefits = 0;
      let againCovered = 0;
      let againOthers = 0;
      for (let d = 0; d < BINS; d++) {
        const at = g * BINS + d;
        const part = Math.min(1, leave * chance[d]!);
        const c = covered[at]! * part;
        const o = others[at]! * part;
        gone += c + o;
        goneOnBenefits += c * onMoney[d]! + o * reached;
        const again = Math.min(1, renew * chance[d]!);
        const c2 = (covered[at]! - c) * again;
        const o2 = (others[at]! - o) * again;
        // The one who takes this place out of work starts anew, with a right to benefits.
        backOnBenefits += c2 * (onMoney[0]! - onMoney[d]!);
        againCovered += c2;
        againOthers += o2;
        covered[at]! -= c + c2;
        others[at]! -= o + o2;
      }
      covered[g * BINS]! += againCovered;
      others[g * BINS]! += againOthers;
      ledger.add('noIncome', GROUP_IDS[g]!, backOnBenefits);
      ledger.add(GROUP_IDS[g]!, 'benefits', backOnBenefits);

      const fits = wanted + cross > 0 ? gone / (wanted + cross) : 0;
      const onPay = gone > 0 ? goneOnBenefits / gone : 0;
      for (let h = 0; h < GROUPS; h++) {
        const found = row[h]! * fits;
        const swapped = h === g ? 0 : looking[g]! * turnover * start.looks[g]![h]! * fits;
        ledger.add('benefits', GROUP_IDS[h]!, (found + swapped) * onPay);
        ledger.add('noIncome', GROUP_IDS[h]!, (found + swapped) * (1 - onPay));
        pushedOut[h]! += swapped;
        const drawn = found * drawnPart[h]!;
        takeNewJobs(h, drawn, payOfNew[h]!);
        const usual = found - drawn;
        hire(h, usual, Math.min(income[h]!, (1 - e.payLoss) * income[g]!));
      }
    }
    for (let h = 0; h < GROUPS; h++) {
      putOut(h, pushedOut[h]!);
    }
  }

  /** How many more people look for a job than in normal times. */
  const lookingMore = (): number => allBefore() + sumOf(covered) + sumOf(others) - unemployed0;

  /**
   * Chance in a month that someone without income falls back on informal work. In normal times that way is open too, and still some
   * people are out of work. So a shock can bring their number back down to that, but not below.
   */
  function fallingBack(): number {
    if (intoInformal <= 0) {
      return 0;
    }
    let without = 0;
    for (let at = 0; at < covered.length; at++) {
      without += covered[at]! * (1 - onMoney[at % BINS]!) + others[at]! * (1 - reached);
    }
    const wanted = without * intoInformal;
    return wanted > 0 ? intoInformal * clamp(lookingMore() / wanted, 0, 1) : 0;
  }

  /** Where new jobs leave fewer people looking than in normal times, that many of those in informal work look for a job again. */
  function lookAgain(): void {
    const waiting = sumOf(informal);
    const part = waiting > 0 ? clamp(-lookingMore() / waiting, 0, 1) : 0;
    if (part <= 0) {
      return;
    }
    for (let g = 0; g < GROUPS; g++) {
      const back = informal[g]! * part;
      informal[g]! -= back;
      others[g * BINS + 12]! += back;
      ledger.add(GROUP_IDS[g]!, 'benefits', back * reached);
      ledger.add(GROUP_IDS[g]!, 'noIncome', back * (1 - reached));
    }
  }

  /** Some leave for good or for a while. For the rest it is one more month out of work. */
  function leaveOrWait(month: number): void {
    onBenefits.fill(0);
    onSupport.fill(0);
    spendingLost.fill(0);
    const fallBack = fallingBack();
    const more = Math.max(0, lookingMore());
    const poolAll = sumOf(covered) + sumOf(others);
    for (let g = 0; g < GROUPS; g++) {
      // First those on benefits, then those without income.
      const exits: [number, number] = [0, 0];
      const ills: [number, number] = [0, 0];
      const deaths: [number, number] = [0, 0];
      const crimes: [number, number] = [0, 0];
      let toInformal = 0;
      let expired = 0;
      let carriedCovered = 0;
      let carriedOthers = 0;
      let carriedPausedCovered = 0;
      let carriedPausedOthers = 0;
      let backOnPay = 0;
      let backOnNothing = 0;
      // The studies follow everyone laid off on one day, whether they find work again or not. So do we.
      const own = laidOff[g]!;
      const yearAgo = month > 12 ? own[month - 12]! : 0;
      thisYear[g]! += own[month]! - yearAgo;
      longAgo[g]! += yearAgo;
      nextYears[g]! += yearAgo - (month > 48 ? own[month - 48]! : 0);
      turnToCrime[g]! += own[month]! - (month > e.crimeLasts ? own[month - e.crimeLasts]! : 0);
      dueIll[g]! += (e.illness / 2) * (thisYear[g]! / 12 + nextYears[g]! / 36);
      dueDeaths[g]! += deathRate * (e.deaths * thisYear[g]! + e.deathsLater * longAgo[g]!);
      let pool = 0;
      for (let d = 0; d < BINS; d++) {
        pool += covered[g * BINS + d]! + others[g * BINS + d]!;
      }
      // They are taken from those still out of work and those who fell back on informal work.
      const hit = pool + informal[g]!;
      const ill = hit > 0 ? Math.min(0.2, dueIll[g]! / hit) : 0;
      const death = hit > 0 ? Math.min(0.2, dueDeaths[g]! / hit) : 0;
      dueIll[g]! -= ill * hit;
      dueDeaths[g]! -= death * hit;
      const [informalIll, informalDeaths] = [informal[g]! * ill, informal[g]! * death];
      informal[g]! -= informalIll + informalDeaths;
      away.ill[g]! += informalIll;
      away.diedEarly[g]! += informalDeaths;
      ledger.add(GROUP_IDS[g]!, 'ill', informalIll);
      ledger.add(GROUP_IDS[g]!, 'diedEarly', informalDeaths);
      // For everyone laid off as long as the studies saw it last. After that for as many as are still out of work because of the
      // shock: no study says that it ends for them. Less for those who get money from the state.
      // Those in informal work count for the part of their pay that they lost.
      const inWorseWork = informal[g]! * e.informalLoss;
      const stillOut = (poolAll > 0 ? (pool / poolAll) * more : 0) + inWorseWork;
      const tempted = pool + inWorseWork;
      const crime =
        tempted > 0 ? crimeRate * Math.min(1, Math.max(turnToCrime[g]!, stillOut) / tempted) : 0;
      const informalCrime = inWorseWork * crime;
      informal[g]! -= informalCrime;
      away.crime[g]! += informalCrime;
      ledger.add(GROUP_IDS[g]!, 'crime', informalCrime);
      const crimeWithMoney = crime * e.crimeOnPay;

      money[g]!.unpaid = 0;
      money[g]!.broke = 0;
      let paused = 0;
      let onSavings = 0;
      let savingsGone = 0;
      let savingsGoneOnSupport = 0;
      for (let d = 0; d < BINS; d++) {
        const at = g * BINS + d;
        const c = covered[at]!;
        const o = others[at]!;
        covered[at] = carriedCovered;
        others[at] = carriedOthers;
        carriedCovered = 0;
        carriedOthers = 0;
        const pc = pausedCovered[at]!;
        const po = pausedOthers[at]!;
        pausedCovered[at] = carriedPausedCovered;
        pausedOthers[at] = carriedPausedOthers;
        carriedPausedCovered = 0;
        carriedPausedOthers = 0;
        if (c + o + pc + po > 0) {
          const coveredPaid = c * onMoney[d]!;
          const othersPaid = o * reached;
          const withPay = coveredPaid + othersPaid;
          const without = c + o - withPay;
          exits[0] += withPay * e.exit;
          exits[1] += without * e.exit;
          ills[0] += withPay * ill;
          ills[1] += without * ill;
          deaths[0] += withPay * death;
          deaths[1] += without * death;
          crimes[0] += withPay * crimeWithMoney;
          crimes[1] += without * crime;
          toInformal += without * fallBack;
          const stay = 1 - e.exit - ill - death;
          const stayPaid = Math.max(0, stay - crimeWithMoney);
          const stayOut = Math.max(0, stay - crime - fallBack);
          const next = Math.min(d + 1, BINS - 1);
          // Those who look again have the rights and the chances of the others who lost their job when they did.
          const backCovered = pc * e.comeBack;
          const backOthers = po * e.comeBack;
          const backPaid = backCovered * onMoney[next]! + backOthers * reached;
          backOnPay += backPaid;
          backOnNothing += backCovered + backOthers - backPaid;
          const coveredStill = coveredPaid * stayPaid + (c - coveredPaid) * stayOut;
          const othersStill = othersPaid * stayPaid + (o - othersPaid) * stayOut;
          const c2 = coveredStill + backCovered;
          const o2 = othersStill + backOthers;
          const pc2 = pc - backCovered + c * e.exit;
          const po2 = po - backOthers + o * e.exit;
          // Benefits end for some, and support starts for some of those without income.
          expired += withPay * stayPaid - coveredStill * onMoney[next]! - othersStill * reached;
          if (next > d) {
            carriedCovered = c2;
            carriedOthers = o2;
            carriedPausedCovered = pc2;
            carriedPausedOthers = po2;
          } else {
            covered[at] += c2;
            others[at] += o2;
            pausedCovered[at] += pc2;
            pausedOthers[at] += po2;
          }
          paused += pc2 + po2;
          if (next >= 12) {
            longOut[month]! += c2 + o2;
          }
          onBenefits[g]! += c2 * paid[next]!;
          const unpaid = c2 * (1 - paid[next]!) + o2;
          money[g]!.unpaid += unpaid;
          onSupport[g]! += unpaid * supported;
          // Who isn't looking gets neither benefits nor support, but their savings last as long.
          const broke = c2 * brokeCovered[next]! + o2 * brokeOthers[next]!;
          const pausedBroke = pc2 * brokeCovered[next]! + po2 * brokeOthers[next]!;
          money[g]!.broke += broke;
          savingsGoneOnSupport += broke * supported;
          savingsGone += broke * (1 - supported) + pausedBroke;
          onSavings += (unpaid - broke) * (1 - supported) + pc2 + po2 - pausedBroke;
        }
      }
      const leave = (place: keyof typeof away, [a, b]: readonly [number, number]): void => {
        ledger.add('benefits', place, a);
        ledger.add('noIncome', place, b);
        away[place][g]! += a + b;
      };
      ledger.add('benefits', 'noIncome', Math.max(0, expired));
      ledger.add('noIncome', 'benefits', Math.max(0, -expired));
      leave('leftWorkforce', exits);
      leave('ill', ills);
      leave('diedEarly', deaths);
      leave('crime', crimes);
      informal[g]! += toInformal;
      ledger.add('noIncome', GROUP_IDS[g]!, toInformal);
      const recovered = away.ill[g]! * e.recovery;
      const freed = away.crime[g]! / e.crimeMonths;
      away.leftWorkforce[g]! -= backOnPay + backOnNothing;
      away.ill[g]! -= recovered;
      away.crime[g]! -= freed;
      others[g * BINS + 12]! += recovered + freed;
      ledger.add('leftWorkforce', 'benefits', backOnPay);
      ledger.add('leftWorkforce', 'noIncome', backOnNothing);
      for (const [place, back] of [
        ['ill', recovered],
        ['crime', freed],
      ] as const) {
        ledger.add(place, 'benefits', back * reached);
        ledger.add(place, 'noIncome', back * (1 - reached));
      }
      Object.assign(money[g]!, { onSavings, savingsGone, savingsGoneOnSupport, paused });
    }
    lookAgain();
    if (scenario.policy === 'benefits' && sumOf(shock) > 0) {
      payLonger();
    }
    if (scenario.policy === 'publicJobs' && sumOf(shock) > 0) {
      hireForState();
    }
    if (scenario.policy === 'training' && sumOf(shock) > 0) {
      train(month);
    }
    if (scenario.policy === 'cheaperHiring' && sumOf(shock) > 0) {
      payForHires();
    }
    for (let g = 0; g < GROUPS; g++) {
      const { onSavings, savingsGone, savingsGoneOnSupport, paused } = money[g]!;
      const lasting = Math.max(
        start.spending[g]! * e.dropNoIncome,
        Math.min(start.spending[g]!, afterTax[g]! * start.mpc[g]!),
      );
      const supportPart = afterTax[g]! > 0 ? Math.min(1, supportPay / afterTax[g]!) : 0;
      const onSupportLost = start.spending[g]! * dropWith(supportPart);
      spendingLost[g] =
        onBenefits[g]! * start.spending[g]! * dropWith(rate) +
        onLonger[g]! * start.spending[g]! * dropWith(e.benefitFloor) +
        (onSupport[g]! - savingsGoneOnSupport) * onSupportLost +
        savingsGoneOnSupport * Math.max(onSupportLost, lasting * (1 - supportPart)) +
        onSavings * start.spending[g]! * e.dropNoIncome +
        (savingsGone + Math.max(0, away.leftWorkforce[g]! - paused) + away.crime[g]!) * lasting +
        away.ill[g]! * start.spending[g]! * dropBenefits +
        away.diedEarly[g]! * start.spending[g]!;
    }
  }

  /**
   * The answer "longer, higher benefits": a floor for all who lost their job and look for another, as far as the budget reaches.
   * First come those without unemployment benefits, then the rate of the others rises. Both make people search for longer.
   */
  function payLonger(): void {
    // Who got basic support goes on getting it from there. The answer pays what is missing to the floor.
    const goesOn = (g: number): number =>
      supported * Math.min(supportPay, afterTax[g]! * e.benefitFloor);
    const each = (g: number): number => afterTax[g]! * e.benefitFloor - goesOn(g);
    const raise = Math.max(0, e.benefitFloor - replaced);
    let forLonger = 0;
    let forHigher = 0;
    for (let g = 0; g < GROUPS; g++) {
      forLonger += money[g]!.unpaid * each(g);
      forHigher += onBenefits[g]! * afterTax[g]! * raise;
    }
    const part = forLonger > 0 ? Math.min(1, budget / forLonger) : 0;
    const left = budget - part * forLonger;
    const higher = forHigher > 0 ? Math.min(1, left / forHigher) : 0;
    rate = replaced + higher * raise;
    paidOut = part * forLonger + higher * forHigher;
    supportInLonger = 0;

    const now = part + (1 - part) * supported;
    for (let g = 0; g < GROUPS; g++) {
      const own = money[g]!;
      let unpaid = 0;
      for (let d = 0; d < BINS; d++) {
        unpaid += covered[g * BINS + d]! * (1 - paid[d]!) + others[g * BINS + d]!;
      }
      const more = unpaid * (now - reached);
      ledger.add('noIncome', 'benefits', Math.max(0, more));
      ledger.add('benefits', 'noIncome', Math.max(0, -more));
      onLonger[g] = part * own.unpaid;
      supportInLonger += onLonger[g]! * goesOn(g);
      onSupport[g]! *= 1 - part;
      own.onSavings -= part * (own.unpaid - own.broke) * (1 - supported);
      own.savingsGone -= part * own.broke * (1 - supported);
      own.savingsGoneOnSupport *= 1 - part;
    }
    reached = now;
    paid.forEach((share, d) => (onMoney[d] = share + (1 - share) * reached));

    // How much less likely someone finds work in a month, so that they are out of work for as much longer as the studies say.
    const byPay = replaced > 0 ? Math.min(MOST_HIGHER, rate / replaced) ** -e.searchPerPay : 1;
    const byTime = 1 / (1 + e.searchPerMonth);
    const [withBenefits, longer] = [sumOf(onBenefits), sumOf(onLonger)];
    const all = withBenefits + sumOf(money.map(({ unpaid }) => unpaid));
    effort = all > 0 ? 1 - (withBenefits * (1 - byPay) + longer * (1 - byTime)) / all : 1;
  }

  /**
   * The answer "jobs from the state": for those who look for work and get no unemployment benefits, as many as the budget pays.
   * They are counted in the group that cares and teaches.
   */
  function hireForState(): void {
    // Who fell back on informal work would rather have one of these jobs too.
    let waiting = sumOf(informal);
    for (let at = 0; at < covered.length; at++) {
      waiting += covered[at]! * (1 - paid[at % BINS]!) + others[at]!;
    }
    const now = sumOf(hiredByState);
    const room = Math.max(0, budget / statePay - now);
    // Places of those whose time is over are filled at once, new ones take as long as companies need to adapt.
    const wanted = Math.min(waiting, room, room / e.jobsMonths + now / e.publicMonths);
    const part = waiting > 0 ? wanted / waiting : 0;
    for (let g = 0; g < GROUPS; g++) {
      const own = money[g]!;
      let count = 0;
      for (let d = 0; d < BINS; d++) {
        const at = g * BINS + d;
        const [c, o] = [covered[at]! * (1 - paid[d]!) * part, others[at]! * part];
        covered[at]! -= c;
        others[at]! -= o;
        count += c + o;
      }
      const wereInformal = informal[g]! * part;
      informal[g]! -= wereInformal;
      fromInformal[g]! += wereInformal;
      ledger.add(GROUP_IDS[g]!, 'care', wereInformal);
      hiredByState[g]! += count + wereInformal;
      ledger.add('benefits', 'care', count * reached);
      ledger.add('noIncome', 'care', count * (1 - reached));
      onSupport[g]! *= 1 - part;
      own.onSavings -= part * (own.unpaid - own.broke) * (1 - supported);
      own.savingsGone -= part * own.broke * (1 - supported);
      own.savingsGoneOnSupport *= 1 - part;
    }
  }

  /**
   * The answer "help into other work": a place for everyone in the first year out of work, as far as the budget reaches. Studies
   * follow those who were trained. Part of the jobs they find would have gone to others without work: there they only fit the open
   * jobs better. The rest are jobs that companies couldn't fill without them.
   */
  function train(month: number): void {
    // Where jobs are short, trained people mostly take the job of someone else. Where they are plentiful, hardly anyone's.
    const slack = base.unemploymentRate + book.change('unemploymentRate', month - 1);
    const displaced = clamp(e.displaced + (slack - e.displacedAt) / e.displacedOver, 0, 1);
    const [first, second, third] = e.trained;
    const gains = [first, second - first, third - second];
    let places = 0;
    let more = 0;
    let all = 0;
    for (let at = 0; at < covered.length; at++) {
      const count = covered[at]! + others[at]!;
      const d = at % BINS;
      all += count;
      places += d < 12 ? count : 0;
      more += (count * (gains[Math.floor(d / 12)] ?? 0)) / 12;
    }
    const cost = places * e.placeCost * averagePay;
    const part = cost > 0 ? Math.min(1, budget / cost) : 0;
    paidOut = part * cost;
    fit = all > 0 ? Math.max(0, 1 + (displaced * part * more) / (finding * all)) : 1;

    // The studies say how many more of those trained have work at one time. So it never comes to more than that.
    const most = third * part * (1 - displaced);
    for (let g = 0; g < GROUPS; g++) {
      const gainAt = (d: number): number => Math.max(0, gains[Math.floor(d / 12)] ?? 0) / 12;
      let pool = 0;
      let wanted = 0;
      for (let d = 0; d < BINS; d++) {
        const here = covered[g * BINS + d]! + others[g * BINS + d]!;
        pool += here;
        wanted += here * (1 - displaced) * part * gainAt(d);
      }
      const room = Math.max(0, most * (pool + placed[g]!) - placed[g]!);
      const fits = wanted > 0 ? Math.min(1, room / wanted) : 0;
      place(g, pool, d => fits * (1 - displaced) * part * gainAt(d));
    }
  }

  /** Moves people out of work into jobs that wouldn't be there without the answer. */
  function place(g: number, pool: number, shareAt: (d: number) => number): void {
    let count = 0;
    let withMoney = 0;
    for (let d = 0; d < BINS; d++) {
      const at = g * BINS + d;
      const share = shareAt(d);
      const [c, o] = [covered[at]! * share, others[at]! * share];
      covered[at]! -= c;
      others[at]! -= o;
      count += c + o;
      withMoney += c * onMoney[d]! + o * reached;
    }
    if (count <= 0) {
      return;
    }
    ledger.add('benefits', GROUP_IDS[g]!, withMoney);
    ledger.add('noIncome', GROUP_IDS[g]!, count - withMoney);
    const pay = count * (1 - e.payLoss) * income[g]!;
    jobs[g]! += count;
    payMass[g]! += pay;
    agreedPay[g]! += pay;
    placed[g]! += count;
    const gone = count / pool;
    const own = money[g]!;
    onBenefits[g]! *= 1 - gone;
    onSupport[g]! *= 1 - gone;
    own.onSavings -= gone * (own.unpaid - own.broke) * (1 - supported);
    own.savingsGone -= gone * own.broke * (1 - supported);
    own.savingsGoneOnSupport *= 1 - gone;
  }

  /**
   * The answer "cheaper hiring": the state pays a part of each new hire in the kinds of work that pay less than average, as in the
   * study. Most of these people would have been hired anyway. The rest are jobs that wouldn't be there, as long as the money flows.
   */
  function payForHires(): void {
    // In normal times as many are hired as leave. That goes on, whoever is hired.
    // Informal work pays no charges, so nothing can be taken off them there.
    const hiresIn = (g: number): number =>
      income[g]! < averagePay
        ? (12 * finding * unemployed0 * (1 - fact('informal_share')) * jobs[g]!) / working0
        : 0;
    const cost = sumOf(GROUP_IDS.map((_, g) => hiresIn(g) * e.hireCredit * income[g]!));
    const part = cost > 0 ? Math.min(1, budget / cost) : 0;
    paidOut = part * cost;
    // The study looked at a credit for one year. One that goes on brings fewer jobs for its money.
    // It also looked at a slump. In normal times it brings fewer jobs.
    // Those who fell back on informal work compete for these jobs too.
    const slump = clamp((lookingMore() + sumOf(informal)) / total / e.displacedOver, 0, 1);
    const jobsPerHire = e.hireJobs * e.hireLasting;
    const extra = (part * jobsPerHire * (1 + (e.hireSlump - 1) * slump)) / e.hireSlump;
    for (let g = 0; g < GROUPS; g++) {
      const missing = (extra * hiresIn(g) - placed[g]!) / 12;
      if (missing < 0) {
        // Companies don't refill the places of some who leave.
        const fewer = Math.min(-missing, jobs[g]!, placed[g]!);
        takeOffTheBooks(g, fewer);
        putOut(g, fewer);
        placed[g]! -= fewer;
        continue;
      }
      const pool = outOfWork(g);
      const share = pool > 0 ? Math.min(finding, missing / pool) : 0;
      if (share > 0) {
        place(g, pool, () => share);
      }
    }
  }

  const outOfWork = (g: number): number =>
    sumOf(covered.subarray(g * BINS, (g + 1) * BINS)) +
    sumOf(others.subarray(g * BINS, (g + 1) * BINS));

  /** Where pay heads if so many people look for so many jobs, compared with the usual numbers. */
  function wageFor(seeking: number, places: number, usual: number, places0: number): number {
    const rate0 = Math.max(e.floor, usual / Math.max(1, usual + places0));
    const rate = Math.max(e.floor, seeking / Math.max(1, seeking + places));
    return (rate / rate0) ** e.wageCurve;
  }

  function movePay(): void {
    const seekingAll = sumOf(applicants) + e.informalLooking * sumOf(informal) + allBefore();
    wageOverall +=
      (wageFor(seekingAll, sumOf(jobs), unemployed0, working0) - wageOverall) / e.payMonths;
    for (let h = 0; h < GROUPS; h++) {
      const usual = (unemployed0 * jobs0[h]!) / working0;
      // Who took informal work still looks for one of these jobs, so they hold pay down too.
      const seeking =
        applicants[h]! + e.informalLooking * informal[h]! + (allBefore() * jobs0[h]!) / working0;
      wage[h]! += (wageFor(seeking, jobs[h]!, usual, jobs0[h]!) - wage[h]!) / e.payMonths;
    }
  }

  /** Puts work and pay in figures. */
  function countWork(month: number): Work {
    const employed = GROUP_IDS.reduce((sum, id) => sum + ledger.count(id), 0);
    const seeking = ledger.count('benefits') + ledger.count('noIncome');
    const stillSaved = (from: readonly Float64Array[]): number =>
      sumOf(onHours) > 0 ? sumOf(from.map(sumOf)) : 0;
    const shockTotal = Math.round(sumOf(shock) - stillSaved(saved.drawn));
    const knockOnTotal = Math.round(sumOf(lostToSales) - stillSaved(saved.sales));
    const createdTotal = Math.round(sumOf(filled));
    book.add('jobsLostShock', month, { drawn: shockTotal });
    const forState = Math.round(pushedOutByState);
    const byState = Math.round(sumOf(hiredByState));
    const byPlacing = Math.round(sumOf(placed));
    const byHiring = scenario.policy === 'cheaperHiring' ? byPlacing : 0;
    const byTraining = byPlacing - byHiring;
    const informalNow = Math.round(sumOf(informal));
    book.add('jobsLostKnockOn', month, { sales: knockOnTotal - forState, policy: forState });
    book.add('jobsCreated', month, { drawn: createdTotal });
    book.add('employed', month, {
      shock: -shockTotal,
      knockOn: -knockOnTotal,
      created: createdTotal,
      cheaper:
        employed -
        working0 +
        shockTotal +
        knockOnTotal -
        createdTotal -
        byState -
        byPlacing -
        informalNow,
      informal: informalNow,
      policy: byState,
      trained: byTraining,
      hiring: byHiring,
    });
    const rate = seeking / Math.max(1, seeking + employed);
    const byJobs = (working0 - employed) / total;
    book.add('unemploymentRate', month, {
      jobs: byJobs,
      gone: rate - base.unemploymentRate - byJobs,
    });
    let labourIncome = 0;
    let jobsPart = 0;
    let crowdPart = 0;
    let overallPart = 0;
    let newPart = 0;
    let payGap = 0;
    let stillAtWork = 0;
    let atUsualPay = 0;
    let paidByState = 0;
    for (let h = 0; h < GROUPS; h++) {
      const now = payMass[h]! * wage[h]!;
      const usual = jobs[h]! * income[h]!;
      const informalUsual = informal[h]! * income[h]!;
      const informalLost = informalUsual * e.informalLoss;
      const earned = now + informalUsual - informalLost;
      labourIncome += earned;
      jobsPart += (jobs[h]! - jobs0[h]!) * income[h]! + informalUsual;
      crowdPart += now - agreedPay[h]!;
      overallPart += payMass[h]! * (wageOverall - 1);
      newPart += agreedPay[h]! - usual - informalLost;
      const savedUsual = onHours[h]! * income[h]!;
      const savedPay = onHours[h]! * Math.min(income[h]!, savedCost(h));
      paidByState += savedPay;
      const stateUsual = hiredByState[h]! * income[h]!;
      const stateLost = stateUsual - hiredByState[h]! * statePay;
      payGap += (usual - now + informalLost + savedUsual - savedPay + stateLost) * start.mpc[h]!;
      atUsualPay += usual + informalUsual + savedUsual + stateUsual;
      atWork[h] = jobs[h]! + informal[h]! + onHours[h]!;
      let pool = 0;
      for (let d = h * BINS; d < (h + 1) * BINS; d++) {
        pool += covered[d]! + others[d]!;
      }
      stillLooking[h] = pool;
      const gone =
        away.leftWorkforce[h]! + away.ill[h]! + away.crime[h]! + away.diedEarly[h]! + pool;
      stillAtWork += (jobs0[h]! - gone) * income[h]!;
      groupPay[h]![month] =
        (atWork[h]! > 1e-6 ? (earned + savedPay) / atWork[h]! : income[h]! * wage[h]!) *
        start.payPart;
    }
    const stateIncome = sumOf(hiredByState) * statePay;
    labourIncome += stateIncome;
    jobsPart += stateIncome;
    book.add('labourIncome', month, { jobs: jobsPart, pay: crowdPart + newPart });
    informalOut[month] = sumOf(informal);
    const paidNow = sumOf(atWork) + sumOf(hiredByState);
    const average = paidNow > 0 ? (labourIncome + paidByState) / paidNow : 0;
    const crowdEach = paidNow > 0 ? (crowdPart / paidNow) * start.payPart : 0;
    // The rest of it is where people compete: out of work, many end up looking for low-paid work, few for well-paid work.
    const overallEach = paidNow > 0 ? (overallPart / paidNow) * start.payPart : 0;
    const newEach = paidNow > 0 ? (newPart / paidNow) * start.payPart : 0;
    book.add('averagePay', month, {
      crowding: overallEach,
      where: crowdEach - overallEach,
      newJobs: newEach,
      mix: average * start.payPart - base.averagePay - crowdEach - newEach,
    });
    /** Share of the starting workforce that lost its place at work, wherever it is now. Informal work makes up for a part. */
    const without =
      (working0 -
        sumOf(jobs) -
        sumOf(onHours) -
        sumOf(hiredByState) -
        sumOf(informal) * (1 - e.informalLoss)) /
      total;
    /** Share by which pay fell, without the change that comes from which jobs remain. */
    const payLost = base.averagePay > 0 ? -(crowdEach + newEach) / base.averagePay : 0;
    return { without, labourIncome, jobsPart, payGap, stillAtWork, atUsualPay, payLost };
  }

  /** Homes, offices and loans. Returns by how much the share of bad loans has risen. */
  function moveDebts(month: number, { without }: Work): number {
    const homesBefore = book.change('housePrices', month - 1);
    const homes = homesBefore + (-e.homes * without - homesBefore) / e.homeMonths;
    book.add('housePrices', month, { jobless: Math.max(-0.95, homes) });
    const desks = OFFICE_GROUPS.reduce((sum, g) => sum + jobs[g]!, 0);
    const desks0 = OFFICE_GROUPS.reduce((sum, g) => sum + jobs0[g]!, 0);
    const emptied = desks0 > 0 ? e.offices * (1 - desks / desks0) * (1 - vacancy0) : 0;
    const emptyBefore = book.change('officeVacancy', month - 1);
    book.add('officeVacancy', month, {
      desks: clamp(emptyBefore + (emptied - emptyBefore) / 12, -vacancy0, 1 - vacancy0),
    });
    const missed = Math.max(-base.mortgageDefaults, e.arrears * without);
    // So large a fall in what is theirs does as much as losing the job. It counts for all who lost their work, and of the others
    // for those who would walk away: many where a bank can't ask for more than the home, few where they still owe the rest.
    const deep = Math.min(1, Math.max(0, -homes) / e.equity);
    const out = clamp(without, 0, 1);
    const bothTogether = e.arrears * deep * out;
    const underwater = e.arrears * deep * e.walkAway * (1 - out);
    book.set(
      'mortgageDefaults',
      month,
      clamp(base.mortgageDefaults + missed + bothTogether + underwater, 0, 1),
      {
        jobless: missed + bothTogether,
        homes: underwater,
      },
    );
    const failing = {
      homes: (book.change('mortgageDefaults', month) * debts.homes) / allDebts,
      other: (e.loans * without * debts.other) / allDebts,
      offices: (e.officeLoans * book.change('officeVacancy', month) * debts.offices) / allDebts,
    };
    book.set(
      'badLoans',
      month,
      clamp(base.badLoans + sumOf(Object.values(failing)), 0, 1),
      failing,
    );
    const badLoans = book.change('badLoans', month);
    book.add('bankLosses', month, { loans: e.bankLoss * allDebts * badLoans });
    return badLoans;
  }

  /** Inequality, resentment and unrest. */
  function moveSociety(month: number, { without, payLost }: Work): void {
    const profitsBefore = book.change('profits', month - 1);
    // Owners get and spend a change in profits little by little.
    const keptProfits = profitsBefore - book.change('taxOnProfits', month - 1);
    payoutMoved += (keptProfits - payoutMoved) / e.payoutMonths;
    const payout = profits0 - taxes.profit + payoutMoved;
    for (let g = 0; g < GROUPS; g++) {
      netPay[g] = (groupPay[g]![month]! / start.payPart) * (1 - start.taxOnPay);
    }
    const onAny = onBenefits.map((count, g) => count + onLonger[g]!);
    const paidEach = onAny.map((count, g) =>
      count > 0
        ? (afterTax[g]! * (onBenefits[g]! * rate + onLonger[g]! * e.benefitFloor)) / count
        : 0,
    );
    const spread = incomes.at(month, {
      jobs: atWork,
      pay: netPay,
      onBenefits: onAny,
      ...(paidOut > 0 && { benefitPay: paidEach }),
      benefitsBefore: before.benefits,
      onSupport: before.support + sumOf(onSupport),
      noIncome:
        before.noIncome +
        sumOf(stillLooking) -
        sumOf(onAny) -
        sumOf(onSupport) +
        sumOf(away.leftWorkforce) +
        sumOf(away.ill) +
        sumOf(away.crime),
      payout: e.payout * Math.max(0, payout),
      hiredByState: {
        count: sumOf(hiredByState),
        pay: statePay * (1 - start.taxOnPay),
      },
      forEveryone: levy / total,
    });
    book.set('gini', month, clamp(gini0 + spread.total, 0, 1), spread);
    const gap = book.change('gini', month);
    const anger = {
      jobless: e.angerWork * without,
      inequality: e.angerGap * gap,
      pay: e.angerPay * payLost,
    };
    book.set('resentment', month, clamp(distrust + sumOf(Object.values(anger)), 0, 1), anger);
    const [work, inequality] = [without * 100, gap * 100];
    const odds = {
      jobless: unrestWork.default * work,
      inequality: unrestGap.default * inequality,
    };
    const unrestChance = chanceOf(unrestBase.default, sumOf(Object.values(odds)));
    // Each rule at the end that makes unrest least or most likely. Which end that is depends on the direction of the change.
    const ends = [
      [unrestWork.low * work, unrestWork.high * work],
      [unrestGap.low * inequality, unrestGap.high * inequality],
    ] as const;
    unrestRange.low[month] = chanceOf(
      unrestBase.low,
      ends.reduce((sum, [a, b]) => sum + Math.min(a, b), 0),
    );
    unrestRange.high[month] = chanceOf(
      unrestBase.high,
      ends.reduce((sum, [a, b]) => sum + Math.max(a, b), 0),
    );
    book.set('unrestChance', month, unrestChance, odds);
    book.add('unrestCost', month, {
      chance: (unrestChance - unrest0) * e.unrestDamage * gdp0,
    });
    const added = Math.max(0, unrestChance - unrest0);
    const luck = draw();
    if (luck < 1 - (1 - added) ** (1 / 12) && (unrest.at(-1)?.to ?? 0) < month) {
      unrest.push({ from: month, to: Math.min(months, month + UNREST_MONTHS - 1) });
    }
  }

  /** What households, companies and other countries want to buy, compared with the start. */
  function askFor(
    month: number,
    { payGap, stillAtWork, atUsualPay }: Work,
    badLoans: number,
  ): Wanted {
    const byJobless = -sumOf(spendingLost);
    // People who found work in another group earn what that group pays.
    const moved = Math.max(0, stillAtWork - atUsualPay);
    const extraWork = Math.max(0, atUsualPay - stillAtWork);
    const byPay =
      -(1 - start.taxOnPay) * (payGap + (moved - extraWork) * (sumOf(start.mpc) / GROUPS));
    const byOwners = payoutMoved * e.payout * start.mpcOwners;
    const byHomes = e.wealth * book.change('housePrices', month) * start.consumption;
    const byPolicy = levy * spentOfMore;
    const wantedSpending = byJobless + byPay + byOwners + byHomes + byPolicy;
    // Companies go by what they sell themselves.
    const slump = (book.change('gdp', month - 1) - madeForState) / gdp0;
    // Each further point takes a share of the investment that is left, so it never falls to nothing.
    const pushBySales = e.investment * Math.log(Math.max(0.01, 1 + slump));
    const pushByBanks = -e.credit * 100 * Math.max(0, badLoans - e.creditFrom);
    const push = pushBySales + pushByBanks + taxPush;
    const perPush = push === 0 ? 0 : (start.investment * Math.expm1(push)) / push;
    const bySales = pushBySales * perPush;
    const byBanks = pushByBanks * perPush;
    const byTax = taxPush * perPush;
    const lostAbroad = abroad?.exportsLost[month] ?? 0;

    return {
      byJobless,
      byPay,
      byOwners,
      byHomes,
      byPolicy,
      wantedSpending,
      bySales,
      byBanks,
      byTax,
      lostAbroad,
    };
  }

  /** Output by kind of business: what is asked for, less what can't be made. */
  function makeAndSell(month: number, wanted: Wanted): void {
    const { byJobless, byPay, byOwners, byHomes, byPolicy, wantedSpending } = wanted;
    const { bySales, byBanks, byTax, lostAbroad } = wanted;
    const consumptionMove = wantedSpending / start.consumption;
    const investmentMove =
      start.investment > 0 ? (byBanks + bySales + byTax) / start.investment : 0;
    let demandGdp = 0;
    let capacityLost = 0;
    let capacityAdded = 0;
    let capacityGrown = 0;
    let shortage = 0;
    for (let s = 0; s < sectors.count; s++) {
      const move =
        consumptionMove * sectors.byConsumption[s]! +
        investmentMove * sectors.byInvestment[s]! -
        lostAbroad * sectors.byExports[s]!;
      sales[s] = Math.max(0, 1 + move);
      let work = 0;
      let missing = 0;
      let extra = 0;
      let grown = 0;
      for (let g = 0; g < GROUPS; g++) {
        const value = sectors.jobs[s * GROUPS + g]! * income[g]!;
        work += value;
        if (jobs0[g]! > 0) {
          missing += (value * shock[g]!) / jobs0[g]!;
          extra += (value * filledPay[g]!) / jobs0[g]!;
          // Below zero, more people came back than had left: companies grow because they sell more. Hiring because pay fell
          // adds nothing, those people stand in for machines.
          grown += (value * Math.max(0, -lostToSales[g]!)) / jobs0[g]!;
        }
      }
      // A job stands for all that is made there, not only for its pay: machines and buildings make nothing without people.
      const perPay = work > 0 ? 1 / work : 0;
      const less = (1 - scenario.outputKept) * perPay * missing;
      const more = perPay * extra;
      const growth = perPay * grown;
      output[s] = Math.min(sales[s]!, Math.max(0, 1 - less + more + growth));
      demandGdp += sectors.valueAdded[s]! * (sales[s]! - 1);
      shortage += sectors.valueAdded[s]! * (sales[s]! - output[s]!);
      capacityLost += sectors.valueAdded[s]! * less;
      capacityAdded += sectors.valueAdded[s]! * more;
      capacityGrown += sectors.valueAdded[s]! * growth;
      sectorSales[s]![month] = output[s]!;
    }
    book.add('capacity', month, {
      lost: -capacityLost * gdp0,
      created: capacityAdded * gdp0,
      grown: capacityGrown * gdp0,
    });
    // What can't be made or is destroyed is missing for all buyers, in proportion to what they still want.
    const forHomes = Math.max(0, start.consumption + wantedSpending);
    const forInvestment = Math.max(0, start.investment + bySales + byBanks + byTax);
    const buyers = Math.max(
      1,
      forHomes + forInvestment + start.state + start.exports * (1 - lostAbroad),
    );
    const missingGoods = shortage * gdp0;
    // Unrest can't destroy more than is made.
    const damage = Math.min(
      book.change('unrestCost', month),
      Math.max(0, gdp0 * (1 + demandGdp) - missingGoods),
    );
    book.add('consumption', month, {
      jobless: byJobless,
      pay: byPay,
      owners: byOwners,
      homes: byHomes,
      policy: byPolicy,
      shortage: (-missingGoods * forHomes) / buyers,
      unrest: (-damage * forHomes) / buyers,
    });
    book.add('investment', month, {
      sales: bySales,
      credit: byBanks,
      policy: byTax,
      shortage: (-missingGoods * forInvestment) / buyers,
      unrest: (-damage * forInvestment) / buyers,
    });
    // GDP is what is made. The same change by who buys it, so that each part is the number shown elsewhere.
    const notDelivered = (missingGoods + damage) / buyers;
    const byBuyer = {
      consumption: book.change('consumption', month),
      investment: book.change('investment', month),
      abroad: -start.exports * lostAbroad,
      missing: -notDelivered * (start.state + start.exports * (1 - lostAbroad)),
    };
    madeForState = sumOf(hiredByState) * statePay;
    book.add('gdp', month, {
      ...byBuyer,
      imports: demandGdp * gdp0 - missingGoods - damage - sumOf(Object.values(byBuyer)),
      policy: madeForState,
    });
    book.add('profits', month, {
      sales: book.change('gdp', month) - madeForState,
      pay: madeForState - book.change('labourIncome', month),
      policy: scenario.policy === 'cheaperHiring' ? paidOut : 0,
    });
  }

  /** The state. */
  function keepTheBooks(
    month: number,
    { without, labourIncome, jobsPart }: Work,
    { wantedSpending, bySales, byBanks, byTax, lostAbroad }: Wanted,
  ): void {
    const incomeMove = labourIncome / start.labourIncome;
    // Fewer people at work pay less in proportion. Only lower pay also means a lower tax rate.
    const jobsMove = Math.max(0, 1 + jobsPart / start.labourIncome);
    const payMove = jobsMove > 0 ? Math.max(0, incomeMove / jobsMove) : 0;
    // What is sold abroad needs imported parts too, so losing those sales also lowers imports.
    const wanted = wantedSpending + bySales + byBanks + byTax - lostAbroad * start.exports;
    const imports = start.imports > 0 ? (wanted * (1 - kept)) / start.imports : 0;
    // No more customs can be lost than there were.
    const customs = wanted === 0 ? 0 : (taxes.trade * Math.max(-1, imports)) / wanted;
    importsMoved = imports;
    book.add('taxOnPay', month, {
      pay: taxes.income * (jobsMove * payMove ** e.incomeTax - 1) + taxes.social * (incomeMove - 1),
    });
    book.add('taxOnSpending', month, {
      spending:
        (taxes.consumption * book.change('consumption', month)) / start.consumption +
        customs * wantedSpending,
      investment: customs * (bySales + byBanks + byTax),
      abroad: -customs * lostAbroad * start.exports,
    });
    book.add('taxOnProfits', month, {
      profits: Math.max(
        -taxes.profit,
        taxes.profit * (profits0 > 0 ? book.change('profits', month) / profits0 : 0),
      ),
      policy: levy,
    });
    book.add('otherStateIncome', month, {
      homes: taxes.property * book.change('housePrices', month),
    });
    book.add('taxRevenue', month, {
      pay: book.change('taxOnPay', month),
      spending: book.change('taxOnSpending', month),
      profits: book.change('taxOnProfits', month),
      property: book.change('otherStateIncome', month),
    });
    let benefits = 0;
    for (let g = 0; g < GROUPS; g++) {
      benefits += onBenefits[g]! * benefitPay[g]!;
    }
    book.add('welfareCost', month, {
      benefits,
      support: sumOf(onSupport) * supportPay + supportInLonger,
      before:
        (before.benefits - start.onBenefits) * benefitPayBefore +
        (before.support - support0) * supportPay,
    });
    book.add('healthCost', month, { ill: sumOf(away.ill) * healthPerIll });
    const theft = Math.max(-1, e.theft * without);
    book.add('policingCost', month, {
      crime:
        policing *
        Math.max(-1, (1 - e.violenceWeight) * theft + e.violenceWeight * e.violence * without),
    });
    book.add('crimeCost', month, { crime: base.crimeCost * theft });
    book.add('insuranceLosses', month, { crime: base.insuranceLosses * theft });
    book.add('interestCost', month, {
      debt: book.change('publicDebt', month - 1) * gdp0 * fact('interest_rate_debt'),
    });
    book.add('policyCost', month, {
      policy:
        levy +
        paidOut +
        sumOf(hiredByState) * statePay +
        sumOf(onHours.map((count, g) => count * savedCost(g))),
    });
    book.add('budgetBalance', month, {
      tax: book.change('taxRevenue', month),
      welfare: -book.change('welfareCost', month),
      health: -book.change('healthCost', month),
      policing: -book.change('policingCost', month),
      interest: -book.change('interestCost', month),
      policy: -book.change('policyCost', month),
    });
    book.add('publicDebt', month, {
      balance:
        book.change('publicDebt', month - 1) - book.change('budgetBalance', month) / 12 / gdp0,
    });
  }

  function finish(): Run {
    // Whole people by kind of business: the jobs of each group there, moved by its own sales
    for (let m = 0; m <= months; m++) {
      const weights = sectorSales.map((values, s) => {
        let there = 0;
        for (let g = 0; g < GROUPS; g++) {
          if (jobs0[g]! > 0) {
            there += (sectors.jobs[s * GROUPS + g]! * ledger.people[g]![m]!) / jobs0[g]!;
          }
        }
        return there * Math.max(0, 1 + e.jobsPerSales * (values[m]! - 1));
      });
      shareOut(weights, book.series.employed.values[m]!).forEach(
        (count, s) => (sectorPeople[s]![m] = count),
      );
    }
    const beyond = beyondReal({ metrics: book.series, informal: informalOut, total });
    return {
      scenario,
      months,
      total,
      people: ledger.people,
      flows: ledger.flows(),
      metrics: book.series,
      groups: Object.fromEntries(
        GROUP_IDS.map((id, g) => [id, { pay: groupPay[g]! } satisfies GroupSeries]),
      ) as Record<GroupId, GroupSeries>,
      fifths: incomes.fifths,
      unrest,
      unrestRange,
      longOut,
      informal: informalOut,
      occupations: splitOccupations(country, taxonomy, ledger.people, scenario),
      sectors: taxonomy.sectors.map(({ id }, s) => ({
        id,
        sales: sectorSales[s]!,
        people: sectorPeople[s]!,
      })),
      ...(beyond && { beyond }),
    };
  }

  return {
    exports: start.exports,
    imports: Math.max(0, start.imports),
    step,
    importsLost: () => -importsMoved,
    finish,
  };

  /** Fills jobs that came back, or that opened because pay fell. */
  function hire(h: number, count: number, pay: number): void {
    jobs[h]! += count;
    payMass[h]! += count * pay;
    agreedPay[h]! += count * pay;
    lostToSales[h]! -= count * returningPart[h]!;
    gainedByPay[h]! += count * (1 - returningPart[h]!);
  }

  /** Someone takes one of the new jobs drawn. */
  function takeNewJobs(h: number, count: number, pay: number): void {
    if (count <= 0) {
      return;
    }
    jobs[h]! += count;
    // It pays what was drawn. From then on its pay moves with that of the group.
    payMass[h]! += (count * pay * income[h]!) / wage[h]!;
    agreedPay[h]! += count * pay * income[h]!;
    filled[h]! += count;
    filledPay[h]! += count * pay;
    openPay[h]! -= Math.min(openPay[h]!, count * pay);
    open[h] = Math.max(0, open[h]! - count);
  }
}
