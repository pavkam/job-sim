/**
 * The labour market: who loses work, who finds it, what they live on meanwhile, and what pay does. The chosen answer of the state is
 * still part of it; it moves out to answers of its own in the next step.
 * People are worked out in fractions and handed to the Ledger, which moves whole people. Money is a yearly rate.
 */
import { equation } from './named';
import {
  effectiveShares,
  GROUP_IDS,
  type Country,
  type IndicatorId,
  type MetricId,
  type Scenario,
} from '../../contract';
import type { Book } from './book';
import { takes } from './choice';
import { informalBooks, informalPressure } from './informal';
import type { GroupPay } from './groupPay';
import type { WhereNow } from './kindPayNow';
import type { HiringHere } from './hiringHere';
import { beginHiringNow } from './hiringNow';
import { benefitSchedule, groupedPayments } from './benefitSchedule';
import { basicNeeds, beginJobSavings } from './jobSavings';
import { readFacts, type ReadFacts } from './readFacts';
import { Ledger } from './ledger';
import type { LettingLaw } from './letting';
import type { Work } from './month';
import { clamp, sumOf } from './numbers';
import type { WhoSells } from './customersOfPlaces';
import type { OpenDoors } from './openDoors';
import { beginEntrants, type EntryPlan } from './entrants';
import type { Partners } from './partners';
import type { Migration } from './migration';
import type { OwnIncome } from './ownIncome';
import type { StartingNow } from './startingOwn';
import type { StartingHere } from './startingOwnOf';
import type { Employed } from './ownWork';
import type { Rules } from './rules';
import { payStep } from './pay';
import type { Start } from './start';
import { alsoGone, type StateStaff } from './stateStaff';

const GROUPS = GROUP_IDS.length;
/** Months out of work are counted up to this many. Whoever is out longer stays in the last bin. */
const BINS = 61;
const CARE = GROUP_IDS.indexOf('care');
/** The studies saw benefits rise by far less than this factor. Beyond it, and beyond its mirror, the search changes no further. */
const MOST_HIGHER = 2;

const zeros = (): Float64Array => new Float64Array(GROUPS);

export interface LabourInput {
  readonly migration?: Migration | undefined;
  readonly partners?: Partners | undefined;
  readonly entrants?: EntryPlan | undefined;
  readonly linksOnly?: boolean;
  readonly priceFixedWork?: boolean;
  readonly lessPressure?: boolean;
  readonly skillLoss?: 'none' | 'as fewer offers' | undefined;
  readonly hearFallback?: boolean;
  readonly saving?: ReadFacts | undefined;
  readonly country: Country;
  readonly inputs?: ReadFacts;
  readonly scenario: Scenario;
  readonly start: Start;
  readonly fact: (indicator: IndicatorId) => number;
  readonly months: number;
  readonly total: number;
  readonly income: Start['income'];
  readonly gdp0: number;
  readonly sectors: Start['sectors'];
  readonly jobs0: Float64Array;
  readonly working0: number;
  readonly e: Rules;
  /** Out of work at the start, on benefits or not. */
  readonly unemployed0: number;
  readonly profits0: number;
  readonly base: Readonly<Record<MetricId, number>>;
  readonly book: Book;
  /** Pay of each group by month, written here. */
  readonly groupPay: readonly Float64Array[];
  /** The same without what cheaper goods add: as the labour market sets it. */
  readonly groupMarketPay: readonly Float64Array[];
  /** How many jobs follow 1% less sales of a kind of business, by how long they have been down (jobsPerSalesOf in rules.ts). */
  readonly jobsPerSales: (sector: number, monthsDown: number) => number;
  /** What the state's own staff makes less since it buys less (stateStaff.ts). */
  readonly stateStaff: StateStaff;
  /**
   * How much more the same pay buys because companies sell for less what they make with fewer people, a share, as of last month.
   * Pay holds in money terms, so it buys this much more; the profits of companies are less by as much. Without it nothing changes.
   */
  readonly pricesFell?: () => number;
  /** How fast prices usually rise here, a share a year, and pay with them. */
  readonly usualRise: number;
  /** Of a lasting dollar, what people spend. Without it, as much as of one that may pass. */
  readonly ofLasting?: number | undefined;
  /** Who has an employer. Without it companies can lay off everybody at work. */
  readonly employed?: Employed | undefined;
  /** What those who work alone earn at the start, by group, US dollars a year. Comes with `employed`. */
  readonly ownPay?: ArrayLike<number> | undefined;
  /** What is left of it for those whose earnings follow their customers and their price. Without it all of it moves with pay. */
  readonly ownIncome?: OwnIncome | undefined;
  /** Places that close as a whole. Without it, or for a kind that it doesn't know, jobs follow sales by `jobsPerSales`. */
  readonly doors?: OpenDoors | undefined;
  /** The part of all benefits that the state still pays in a month (partPaid). */
  readonly benefitsPart: (month: number) => number;
  /** By which part tax on pay is higher in a month than the law of the start says (higherBy). */
  readonly payTaxHigher: (month: number) => number;
  /** In which kinds of business one more person pays. Without it more customers bring as few people as fewer customers cost. */
  readonly hiring?: HiringHere | undefined;
  /** By what law companies let each group go (letting.ts). Only with `hiring`. */
  readonly letting?: readonly LettingLaw[] | undefined;
  /** What each group is paid by its kinds of work. Without it one curve says so for all, by how many are out of work. */
  readonly payOfWork?: GroupPay | undefined;
  /** Who works alone may leave for a job, or give up. Only with `payOfWork` and `ownIncome`. */
  readonly ownLeaves?: boolean | undefined;
  /** Who starts for themselves for want of a job, in place of the way into informal work. Only with `payOfWork` and `ownIncome`. */
  readonly starting?: StartingHere | undefined;
}

/** Where no law pays for hours without work. */
const NO_HOURS = { gets: 1, toPerson: 1, companyPays: 1 };

export function beginLabour(input: LabourInput) {
  const {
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
  } = input;
  const { starting, migration, partners } = input;
  if (migration && migration.afterMonths >= BINS - 1) {
    throw new Error('Emigration needs a wait before the last pooled unemployment period');
  }
  /** What those who started for want of a job are and earn this month, and what they take from others. */
  let started: StartingNow | undefined;
  /** Of those who started and are still there, the ones who had no choice. */
  const neededOf = (g: number): number =>
    started && started.came[g]! > 0 ? (started.needed[g]! * informal[g]!) / started.came[g]! : 0;
  // Choosing to leave a job to start a business is not a layoff. Those founders
  // have no reason to look for the very job they left or suffer a layoff's effects.
  const fellBack = (g: number) => Math.max(0, informal[g]! - (started?.fromJobs[g] ?? 0));
  const startedEarn = (g: number): number =>
    started && started.came[g]! > 0 ? started.earn[g]! / started.came[g]! : 0;
  const finding = clamp(fact('job_finding_rate'), 0.005, 0.95);
  // Of those who have just lost a job more have a right to benefits than of all the unemployed, who include people out of work
  // for long and those who never had a job. Where that share is not known it is taken as the share of all.
  const inputs = input.inputs ?? readFacts(country);
  const coverage =
    scenario.benefits > 0
      ? (inputs.whenKnown('benefit_right_after_job_loss', 'coverage among all unemployed people') ??
        fact('benefit_coverage'))
      : 0;
  const schedule = benefitSchedule(inputs, scenario.benefits, BINS - 1);
  const benefitMonths =
    schedule?.months ?? Math.min(BINS - 1, fact('benefit_months') * scenario.benefits);
  const savingsMonths = fact('savings_months');
  const replaced = Math.min(1, fact('benefit_replacement') * scenario.benefits);
  /** Basic income support for those without unemployment benefits. Where it is only food help it is no income. */
  const supportRate = fact('assistance_replacement');
  const supportReach = clamp(fact('assistance_coverage'), 0, 1);
  const supported = supportRate >= e.supportFrom ? supportReach : 0;
  const deathRate = fact('working_age_death_rate') / 100_000 / 12;
  /** People in informal work at the start. Those who fall back share what its customers spend with them. */
  const informal0 = fact('informal_share') * working0;
  /**
   * The part of their old pay that those who fell back on informal work lose. More of them crowd the same customers, so the pay
   * of each falls by informal_pay_crowding per cent for each per cent more informal workers.
   */
  /**
   * Those who fall back crowd informal work outside farming, where laid-off people go: ILO's informal share outside agriculture
   * times the workers outside farming. Where it isn't published, farm work is taken as all informal and the rest is what is left.
   */
  const farmJobs = jobs0[GROUP_IDS.indexOf('farming')] ?? 0;
  const nonFarmShare = inputs.whenKnown(
    'informal_share_nonfarm',
    'informal workers left after counting work on farms',
  );
  const nonFarm =
    nonFarmShare === undefined
      ? Math.max(0, informal0 - farmJobs)
      : clamp(nonFarmShare, 0, 1) * Math.max(0, working0 - farmJobs);
  const crowdedBase = nonFarm > 0 ? nonFarm : informal0;
  /** What crowding leaves of informal pay: 1 at the start. One demand curve: it stays while the people do. */
  const crowded = (): number =>
    crowdedBase > 0 ? (1 + sumOf(informal) / crowdedBase) ** e.informalCrowding : 0;
  /**
   * How many of those out of work find a place in informal work in a month, in normal times: the country's `job_finding_rate`, times
   * the part of the places that is informal, on farms and outside them. The chance of one person doesn't fall when more look: who
   * starts something small needs customers, not a vacancy, and more customers come with lower pay (`crowded`).
   */
  const farmInformal = farmJobs > 0 ? clamp((informal0 - nonFarm) / farmJobs, 0, 1) : 0;
  const cityInformal = working0 > farmJobs ? clamp(nonFarm / (working0 - farmJobs), 0, 1) : 0;
  /** The part of the people of a group who are in the informal work that newcomers crowd: outside farming. */
  const informalThere = GROUP_IDS.map(id => (id === 'farming' ? 0 : cityInformal));
  // A hired farm worker who loses a job can seek the same outside work as other employees.
  // Existing family helpers are already counted in their household, never as an extra opening.
  const places = GROUP_IDS.map(
    id => finding * (id === 'farming' && !start.farms ? farmInformal : cityInformal),
  );
  /**
   * What someone who fell back earns, as a share of the group's usual pay, before crowding. Two things: losing a job costs
   * `lasting_pay_loss` whatever comes next, as for those hired again; and informal work pays the same person `informal_pay_gap`
   * less than formal work. The group's usual pay already mixes both kinds: W = s w_i + (1 - s) w_f with w_i = (1 - g) w_f, so
   * w_i / W = (1 - g) / (1 - g s). Where all work is formal it is 1 - g; where most is informal, as in India, the usual pay is
   * mostly informal pay already, and the gap is not counted again on top of it. Who is hired back from there takes
   * `lasting_pay_loss` on the new job instead, once.
   */
  const informalToUsual = (1 - e.informalGap) / (1 - e.informalGap * fact('informal_share'));
  const informalPaid = (1 - e.payLoss) * informalToUsual;
  /** The same for a group where people start by a rule of their own: what is left of what a job there paid after tax. */
  const informalLost = (g: number): number =>
    starting
      ? 1 - (afterTax[g]! > 0 ? Math.min(1, startedEarn(g) / afterTax[g]!) : 0)
      : 1 - informalPaid * crowded();
  const crimeRate = (e.crime * fact('theft_rate')) / 100_000 / 12;
  const dropWith = (part: number): number =>
    clamp(e.dropNoIncome - e.dropPerPay * part, 0, e.dropNoIncome);
  /** Pay after tax. The published rates of benefits and support are shares of it. */
  const { afterTax, payTax } = start;
  const payments = schedule && groupedPayments(schedule, afterTax, e.benefitFloor);
  const jobSavings =
    input.saving &&
    beginJobSavings({
      months,
      jobs: jobs0,
      without: unemployed0,
      working: working0,
      finding,
      covered: schedule ? coverage : coverage * replaced,
      ...(schedule && { schedule }),
      benefitMonths,
      usualPay: afterTax,
      basics: basicNeeds(input.saving, working0),
      debtService: input.saving.or(0, 'household_debt_service_ratio'),
      slumpMonths: fact('slump_months'),
    });
  const owed0 = income.map((own, g) => payTax.owed(g, own));
  /** Part of pay that is left after tax at the start, by group. */
  const kept0 = afterTax.map((own, g) => (income[g]! > 0 ? own / income[g]! : 1));
  /**
   * Of those laid off, who retire and who leave work as disabled, from the age of this country's workers (early_exit_*). Each
   * person takes one route. Of them, those that the state's pensions and disability benefits reach get one, by group, a year.
   */
  const retireShare = clamp(fact('early_exit_retire_share'), 0, 1);
  const disabledShare = clamp(fact('early_exit_disabled_share'), 0, 1 - retireShare);
  const pensionReach = clamp(fact('pension_coverage'), 0, 1);
  const disabilityReach = clamp(fact('disability_coverage'), 0, 1);
  const pensionRate = clamp(fact('pension_replacement'), 0, 1);
  const disabilityRate = clamp(fact('benefit_replacement') * e.disabilityPay, 0, 1);
  /**
   * Leaving early lasts until the usual pension age: then a young person takes the place, and the pension is no extra cost. Share
   * of those who left early who reach it in a month, from the mean years until it (early_exit_*_years).
   */
  const ageOut = (years: number): number => 1 / Math.max(1, 12 * years);
  const retiredReach = ageOut(fact('early_exit_retire_years'));
  const disabledReach = ageOut(fact('early_exit_disabled_years'));
  const leftForGood = {
    onPension: zeros(),
    onDisability: zeros(),
    pensionPay: afterTax.map(own => own * pensionRate),
    disabilityPay: afterTax.map(own => own * disabilityRate),
  };
  /** Those who retired after a layoff and haven't reached the pension age yet. */
  const retiredEarly = zeros();
  /** Those who left work as disabled after a layoff. They don't get well again: recovery skips them. */
  const disabledEarly = zeros();
  const averageAfterTax = (start.labourIncome / working0) * (1 - start.taxOnPay);
  /** Everyone on support gets the same, whatever they earned. */
  const supportPay = averageAfterTax * supportRate;
  /**
   * What time without work is worth to someone, a year: for the family, the home, rest. It was measured as a share of pay before
   * tax. Labour income also holds what companies pay on top of that, and in some countries more than surveys of pay find, so it is
   * at least pay after tax and at most all of it.
   */
  const ownTime = income.map((own, g) => e.ownTime * clamp(own * start.payPart, afterTax[g]!, own));
  /**
   * What someone from each group has in the hand from informal work. The gap to formal pay was measured before tax, where most pay no
   * income tax. Where they do, people would move until both leave them about as much, so it is taken from pay after tax everywhere.
   */
  const informalInHand = (g: number): number =>
    starting ? startedEarn(g) : afterTax[g]! * informalPaid * crowded();

  /** Part of the people with a right to benefits who still get them after so many months. */
  const paid =
    schedule?.fraction ??
    Float64Array.from({ length: BINS + 1 }, (_, d) => clamp(benefitMonths - d, 0, 1));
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
  /** The same for those still on benefits: savings only have to cover what is missing, so they last longer. */
  const brokeOnBenefits = Float64Array.from(
    { length: BINS },
    (_, d) =>
      schedule?.broke(d, savingsMonths) ??
      (replaced < 1 ? clamp(d - savingsMonths / (1 - replaced), 0, 1) : 0),
  );

  // People, in fractions
  const jobs = jobs0.slice();
  /** Yearly income of all jobs in a group before crowding lowers it. */
  const payMass = jobs0.map((count, g) => count * income[g]!);
  /** The same as it was agreed when each job was taken. The rest of the change in pay is crowding. */
  const agreedPay = payMass.slice();
  /**
   * What those who work alone earn a year at usual pay, by group, and what one employee earns. Nobody lays them off, so all who come and
   * go are employees and move the pay of the group by what an employee gets.
   */
  const ownPay = GROUP_IDS.map((_, g) => input.ownPay?.[g] ?? 0);
  const ownHeads = GROUP_IDS.map((_, g) => (input.ownPay ? input.employed!.forThemselves[g]! : 0));
  /** Who gave up their own work since the start, by group, and the part of those who could that is still there. */
  const leftOwn = zeros();
  const stillOwn = zeros().fill(1);
  /** Of those from before who gave up their own work, how many have found no job yet. */
  const gaveUpOwn = zeros();
  /** How many were out of work when the rule for starting last looked, and how many have come since. */
  const poolThen = zeros();
  const put = zeros();
  const joined = zeros();
  const mayLeave = input.ownLeaves ? input.ownIncome : undefined;
  /** Where people leave own work or begin it, customers move between them and the places. */
  const ownMoves = input.ownLeaves || input.starting ? input.ownIncome : undefined;
  const employeePay = jobs0.map((count, g) =>
    input.ownPay && count > ownHeads[g]!
      ? (count * income[g]! - ownPay[g]!) / (count - ownHeads[g]!)
      : income[g]!,
  );
  const covered = new Float64Array(GROUPS * BINS);
  const others = new Float64Array(GROUPS * BINS);
  // A returner gets the same offers and support as someone a year out. We have no
  // evidence of a year spent looking for work. Within a bin the exit rates are proportional.
  // Keep the share who just returned until they really have been out for a year.
  const recent = new Float64Array(others.length);
  const recentPaused = new Float64Array(others.length);
  function addReturners(g: number, count: number): void {
    const at = g * BINS + 12;
    const before = others[at]!;
    others[at]! += count;
    recent[at] = others[at]! > 0 ? (recent[at]! * before + count) / others[at]! : 0;
  }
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
  // Only the explicit loss end attributes the existing fall in offers to skills. Do
  // not lower the chance of an offer again, or take anyone off the unemployment list.
  const lostSkill = input.skillLoss === 'as fewer offers' ? clamp(1 - e.longRatio, 0, 1) : 0;
  const skillLoss = input.skillLoss ? new Float64Array(months + 1) : undefined;
  const bySkill = lostSkill > 0 ? zeros() : undefined;
  const reduced = bySkill ? zeros() : undefined;
  const informalOut = new Float64Array(months + 1);
  const returnToJobs = input.hearFallback
    ? { seeking: new Float64Array(months + 1), hired: new Float64Array(months + 1) }
    : undefined;
  /** What those earn who worked alone from the start, and those who fell back on informal work, dollars a year in prices of the start. */
  const ownOut = new Float64Array(months + 1);
  const fellBackOut = new Float64Array(months + 1);
  /** People who still work for themselves, by month. */
  const aloneOut = new Float64Array(months + 1).fill(sumOf(ownHeads));
  ownOut[0] = sumOf(ownPay);
  const informalPay = new Float64Array(months + 1).fill(1);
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
  const shock = zeros();
  const lostToSales = zeros();
  /**
   * Of those, the ones that went with places whose doors closed, below 0 where more places opened. Where a place has opened again and
   * hasn't found its people yet, they still count as gone: `closedDoors` is what it would be with everybody found.
   */
  const goneWithDoors = zeros();
  const closedDoors = zeros();
  /** The same by kind of business, for the group that is counted right now. */
  const byDoors = {
    all: new Float64Array(sectors.count),
    opened: new Float64Array(sectors.count),
  };
  const lostLastMonth = zeros();
  /** Whom companies let go this month because of their customers, by group. Counted only where the law says who goes. */
  const letGo = zeros();
  /** What companies pay those of a group who are let go this month, US dollars a year. */
  const severance = zeros();
  /** Who has a job and no work and is on shorter hours by the law, by group. They are in `jobs`. Whom an answer keeps so is in `onHours`. */
  const hoursByLaw = zeros();
  /** Of the jobs that machines took this month and last month, the part whose people are really gone, by group. */
  const went = zeros().fill(1);
  const wentBefore = zeros().fill(1);
  /** People who took informal work after losing their job. They are at work, but no company hired them. */
  const informal = zeros();
  /** What all of them together earn a year, by group, at prices as they are. */
  const informalEarned = zeros();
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
  /** Sales weighted by the people each dollar pays, written by output: the jobs follow these. Sales where there are no tiers. */
  const jobSales = new Float64Array(sectors.count).fill(1);
  /**
   * What the shock left of each kind of business, written by output. Under the rule for closing customers count against this: where places
   * went with what they made, those that are left let nobody go for it.
   */
  const left = new Float64Array(sectors.count).fill(1);
  /** What people in new jobs make in each kind of business, a part of what it made at the start, written by output. */
  const newJobs = new Float64Array(sectors.count);
  /** Months that the sales of each kind of business have been below the start, and the jobs that follow 1% of them now. */
  const monthsDown = new Float64Array(sectors.count);
  const followSales = new Float64Array(sectors.count);
  const ledger = new Ledger(
    [...start.jobs, start.onBenefits + support0, start.noIncome - support0, 0, 0, 0, 0],
    input.linksOnly ? 0 : months,
  );

  const { employed, doors } = input;
  const hiring =
    input.hiring &&
    beginHiringNow({
      here: input.hiring,
      count: sectors.count,
      jobs: sectors.jobs,
      kept: scenario.outputKept,
      expectMonths: e.salesExpectedMonths,
      letGoMonths: e.jobsMonths,
      ...(input.letting &&
        employed && { letting: { laws: input.letting, employed: employed.ofKind } }),
      jobsPerSales: input.jobsPerSales,
      stateStaff: input.stateStaff,
      places: doors && (s => doors.placesOf(s)),
      refills: doors && (s => doors.refills(s)),
      months,
    });
  /** Both curves are drawn over the same work, so of both only the part of the employees is places. */
  const drawnOf = (which: 'lost' | 'created'): number[][] =>
    GROUP_IDS.map((id, g) => {
      const drawn = effectiveShares(scenario, id, which);
      return employed ? drawn.map(share => share * employed.ofGroup[g]!) : drawn;
    });
  const [lost, created] = [drawnOf('lost'), drawnOf('created')];
  /** Of so many people of a group at work, those whom a company can let go. */
  const withEmployer = (g: number, atWork: number): number =>
    employed ? Math.max(0, atWork - (employed.forThemselves[g]! - leftOwn[g]!)) : atWork;
  const staffAtStart = GROUP_IDS.map((_, g) => withEmployer(g, jobs0[g]!));
  const entrants = input.entrants && beginEntrants(input.entrants, months, staffAtStart);

  /** So many give up their own work, or below 0 so many more go on. What they earned was never pay of a company. */
  function leaveOwn(g: number, count: number): void {
    const each = ownMoves!.start[g]! / ownMoves!.people[g]!;
    leftOwn[g]! += count;
    stillOwn[g] = Math.max(0, 1 - leftOwn[g]! / ownMoves!.people[g]!);
    ownHeads[g]! -= count;
    ownPay[g]! -= count * each;
    payMass[g]! -= count * each;
    agreedPay[g]! -= count * each;
    jobs[g]! -= count;
  }

  /**
   * Who earns less from their own work than they have without any gives up. Nobody insured them, so they have no right to unemployment
   * benefits, only to support as far as it reaches. The books count both under one name.
   */
  function giveUp(): void {
    joined.fill(0);
    if (!mayLeave) {
      return;
    }
    for (let g = 0; g < GROUPS; g++) {
      const count = input.payOfWork!.kinds.giveUp(g, mayLeave.now(g));
      if (count > 0) {
        giveUpOwn(g, count);
      }
    }
  }

  function giveUpOwn(g: number, count: number): void {
    leaveOwn(g, count);
    put[g]! += count;
    gaveUpOwn[g]! += count;
    others[g * BINS]! += count;
    ledger.add(GROUP_IDS[g]!, 'benefits', count * reached);
    ledger.add(GROUP_IDS[g]!, 'noIncome', count * (1 - reached));
  }

  /** So many who would have looked for a job go on with their own work, or take it up as in normal times. No more than are out of work. */
  function goOnAlone(g: number, count: number): void {
    const bins = [g * BINS, (g + 1) * BINS] as const;
    const pool = sumOf(covered.subarray(...bins)) + sumOf(others.subarray(...bins));
    const part = pool > 0 ? Math.min(1, count / pool) : 0;
    let paidUntilNow = 0;
    for (let d = 0; d < BINS; d++) {
      const at = g * BINS + d;
      paidUntilNow += part * (covered[at]! * onMoney[d]! + others[at]! * reached);
      covered[at]! *= 1 - part;
      others[at]! *= 1 - part;
    }
    leaveOwn(g, -part * pool);
    ledger.add('benefits', GROUP_IDS[g]!, paidUntilNow);
    ledger.add('noIncome', GROUP_IDS[g]!, part * pool - paidUntilNow);
  }

  /**
   * Everybody of a group who is out of work since the shock, each counted once by what they live on now. Of those who live on neither some
   * can't wait for a job, by the months since it went, or since their benefits ended.
   */
  function outOfWorkBy(g: number) {
    const by = { benefits: 0, support: 0, neither: 0, cantWait: 0 };
    const without = (count: number, months: number): void => {
      const neither = count * (1 - reached);
      by.support += count * reached;
      by.neither += neither;
      by.cantWait += neither * (starting?.noChoice?.(g, months) ?? 0);
    };
    for (let d = 0; d < BINS; d++) {
      const had = covered[g * BINS + d]!;
      by.benefits += had * paid[d]!;
      without(had * (1 - paid[d]!), d - benefitMonths);
      without(others[g * BINS + d]!, d);
    }
    return by;
  }

  /** Puts people who lost their job on benefits or on nothing. */
  function putOut(g: number, amount: number): void {
    const group = GROUP_IDS[g]!;
    const withRight = amount * coverage;
    put[g]! += amount;
    covered[g * BINS]! += withRight;
    others[g * BINS]! += amount - withRight;
    const withMoney = withRight * onMoney[0]! + (amount - withRight) * reached;
    ledger.add(group, 'benefits', withMoney);
    ledger.add(group, 'noIncome', amount - withMoney);
  }

  function takeOffTheBooks(g: number, amount: number): void {
    const employees = jobs[g]! - ownHeads[g]!;
    const stays = 1 - (employees > 0 ? Math.min(1, amount / employees) : 0);
    entrants?.retain(g, stays);
    payMass[g] = ownPay[g]! + (payMass[g]! - ownPay[g]!) * stays;
    agreedPay[g] = ownPay[g]! + (agreedPay[g]! - ownPay[g]!) * stays;
    jobs[g]! -= amount;
  }

  /**
   * Companies want fewer people because pay rose. First go those they only hired while pay was low, who had been laid off once
   * already. After that nobody is laid off: companies don't replace those who leave, so there are again as many people out of work
   * as in normal times, and never more.
   */
  function shrink(g: number, wanted: number): void {
    const hiredCheaply = Math.min(wanted, withEmployer(g, jobs[g]!), Math.max(0, gainedByPay[g]!));
    if (hiredCheaply > 0) {
      takeOffTheBooks(g, hiredCheaply);
      putOut(g, hiredCheaply);
    }
    const room = unemployed0 - allBefore();
    const notReplaced = clamp(
      wanted - hiredCheaply,
      0,
      Math.min(withEmployer(g, jobs[g]!), Math.max(0, room)),
    );
    if (notReplaced > 0) {
      takeOffTheBooks(g, notReplaced);
      moveBefore(g, -notReplaced);
    }
    gainedByPay[g]! -= hiredCheaply + notReplaced;
  }

  /** Lays people off. Returns how many, at most those that a company can let go. */
  function endJobs(g: number, wanted: number, month: number): number {
    const amount = Math.min(wanted, withEmployer(g, jobs[g]!));
    if (amount <= 0) {
      return 0;
    }
    takeOffTheBooks(g, amount);
    dismiss(g, amount, month);
    return amount;
  }

  function dismiss(g: number, amount: number, month: number): void {
    laidOff[g]![month]! += amount;
    const retiring = amount * retireShare;
    away.leftWorkforce[g]! += retiring;
    ledger.add(GROUP_IDS[g]!, 'leftWorkforce', retiring);
    retiredEarly[g]! += retiring;
    leftForGood.onPension[g] = retiredEarly[g]! * pensionReach;
    // Those who leave as disabled are part of the illness that losing a job brings, so they are taken off what is still due.
    const disabled = amount * disabledShare;
    away.ill[g]! += disabled;
    ledger.add(GROUP_IDS[g]!, 'ill', disabled);
    disabledEarly[g]! += disabled;
    dueIll[g]! -= disabled;
    putOut(g, amount - retiring - disabled);
  }

  /** What is left of so many. Less than a thousandth of a person is nobody, only a trace of the arithmetic. */
  const without = (count: number, gone: number): number =>
    count - gone < 0.001 ? 0 : count - gone;

  /** What the state pays in a year for one job saved. Most of it reaches people whose job wasn't in danger. */
  const savedCost = (g: number): number => (e.hoursCost / e.hoursSave) * income[g]!;
  // The short-time scheme pays the same fraction of starting pay each month.
  const savedIncome = income.map((each, g) => Math.min(each, savedCost(g)));
  const savedTaxes = savedIncome.map((each, g) => payTax.owed(g, each));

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
    const amount = Math.min(e.hoursSave * Math.min(wanted, withEmployer(g, jobs[g]!)), room);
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
      const employees = jobs[g]! - ownHeads[g]!;
      const each = employees > 0 ? (agreedPay[g]! - ownPay[g]!) / employees : employeePay[g]!;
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
  /** Who looks where: as in normal times, and with pay by kind of work as that rule says, month by month. */
  let where: readonly (readonly number[])[] = start.looks;
  /** Of what changes hands as in normal times, how much more or less than on average there is for each who looks there. */
  const turnsOver = zeros().fill(1);
  const detailed = !input.linksOnly || !!input.saving || !!starting;
  const byMonth = (): Float64Array[] =>
    detailed ? GROUP_IDS.map(() => new Float64Array(months + 1)) : [];
  /**
   * For who reads the run (payBeside.ts): who looks for work at the start of a month, by their old group, and the places filled in it. Then who
   * came into a group from the pool of others, less who left it: as the run moved them, and as pay by kind of work counted on.
   */
  const market = {
    seeking: byMonth(),
    filled: byMonth(),
    cameIn: byMonth(),
    cameInByPay: byMonth(),
    ownEach: byMonth(),
    ownStill: byMonth(),
    outOfWork: byMonth(),
    started: byMonth(),
    leftToStart: byMonth(),
    ownGone: byMonth(),
    waitingToFill: byMonth(),
    /** Everybody out of work since the shock by what they live on: unemployment benefits, support, or neither. */
    benefits: byMonth(),
    support: byMonth(),
    neither: byMonth(),
    /** Of these, who can't wait for a job. */
    cantWait: byMonth(),
    /** Everybody who began for want of a job and is still there, and those of them who had no choice. */
    begun: byMonth(),
    needed: byMonth(),
  };
  /** The same of those out of work as in normal times, all groups together. */
  const usual = { paid: new Float64Array(months + 1), neither: new Float64Array(months + 1) };
  /** For proofs: what a kind sold when companies last looked, who left own work there or began it, and what the rules for places made of it. */
  let whoSells: ((sector: number) => WhoSells) | undefined;
  const fromPool = zeros();
  /** Who works alone and looks for a job this month, and who of them took the place of somebody who left it as in normal times. */
  const ownLook = zeros();
  const ownInstead = zeros();
  const payOfNew = zeros();
  const vacancies = zeros();
  /** Of the advertised jobs, vacancies left by people who started their own business.
   * Filling one restores a job and does not create another machine or workplace. */
  const leftToFill = zeros();
  const returning = zeros();
  const returningPart = zeros();
  const drawnPart = zeros();
  const pushedOut = zeros();
  /** Of those who were to go from a group to new work this month, the part that did. */
  const wentFrom = zeros();
  const hired = Array.from({ length: GROUPS }, zeros);
  const spendingLost = zeros();
  const onBenefits = zeros();
  const onSupport = zeros();

  // What the state does about it, if anything. All in dollars a year.
  const budget = e.policyBudget * gdp0;
  /** Tax on the rise in profits, paid out to everyone in equal parts. */
  let levy = 0;
  /** What someone on unemployment benefits gets, as a share of former pay. */
  let rate = replaced;
  const rateFor = (g: number) => payments?.rates[g] ?? rate;
  const rateAt = (d: number) => payments?.rateAt(d) ?? rate;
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
  /** Part of those without unemployment benefits who get longer ones from the answer. */
  let longerPart = 0;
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
  /** The same after tax. These jobs are counted in the group that cares and teaches. */
  const stateKept = statePay - payTax.owed(CARE, statePay);
  /** What they make in a year, counted as what it costs, as GDP does. */
  /** Private jobs that they push out, and how many more this month. */
  let pushedOutByState = 0;
  let notRefilled = 0;
  /** Of what those out of work live, by group. */
  const money = GROUP_IDS.map(() => ({
    onSavings: 0,
    savingsGone: 0,
    savingsGoneOnSupport: 0,
    /** Part of those on benefits who have no savings left. */
    brokeOnBenefits: 0,
    paused: 0,
    unpaid: 0,
    broke: 0,
  }));
  /** Push on investment from that tax. Companies need about a year to react. */
  let taxPush = 0;
  /** What the chosen answer does this month, going by the books of the month before. It waits for the first lost job. */
  function answer(month: number): void {
    const profits = book.change('profits', month - 1);
    if (scenario.policy === 'profitTax' && sumOf(shock) > 0) {
      const risen = profits - (book.change('taxOnProfits', month - 1) - levy);
      levy = Math.min(budget, e.profitShare * e.taxCollected * Math.max(0, risen));
    }
    // Companies invest by the tax on profits, whatever it is raised for.
    const more = levy + book.part('taxOnProfits', 'changed', month - 1);
    if (more !== 0 || taxPush !== 0) {
      const points = (100 * more) / e.taxCollected / Math.max(Math.abs(more), profits0 + profits);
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
        addReturners(g, over);
        ledger.add('care', 'benefits', over * reached);
        ledger.add('care', 'noIncome', over * (1 - reached));
      }
    }
  }
  /** What is asked of a kind of business, with what newcomers sell in it. */
  const asked = (s: number): number => jobSales[s]! + (ownMoves?.moved(s).started ?? 0);
  /** What each part of a kind of business that the shock left sells, against the start. Today's rule takes all of the start. */
  const soldEach = (s: number): number => {
    const whole = doors ? left[s]! : 1;
    if (ownMoves) {
      return ownMoves.placesSell(s, asked(s), whole);
    }
    return whole > 0 ? jobSales[s]! / whole : 1;
  };
  /** Jobs that end or open this month: those drawn, those that follow from sales, and those that open because pay fell. */
  function loseJobs(month: number): void {
    giveUp();
    const year = Math.floor((month - 1) / 12);
    for (let g = 0; g < GROUPS; g++) {
      endSaved(g, month);
      const drawn = (lost[g]![year]! / 12) * jobs0[g]!;
      const saved = saveJobs('drawn', g, drawn, month);
      const out = endJobs(g, drawn - saved, month);
      const ended = saved + out;
      wentBefore[g] = went[g]!;
      went[g] = ended > 0 ? out / ended : 1;
      // Where too few people are left, the places that wait for customers to return are given up for good.
      const givenUp = clamp(drawn - ended, 0, Math.max(0, lostToSales[g]!));
      lostToSales[g]! -= givenUp;
      shock[g]! += ended + givenUp;
    }

    for (let s = 0; s < sectors.count; s++) {
      monthsDown[s] = soldEach(s) < 1 ? monthsDown[s]! + 1 : 0;
      followSales[s] = input.jobsPerSales(s, monthsDown[s]!);
    }
    const all = ownMoves ? jobSales.map((_, s) => asked(s)) : jobSales;
    if (ownMoves) {
      const [sales, spared] = [jobSales.slice(), left.slice()];
      const moved = Array.from(sales, (_, s) => ownMoves.moved(s));
      const each = Array.from(sales, (_, s) => soldEach(s));
      whoSells = s => ({
        ...{ sales: sales[s]!, left: spared[s]!, sellHere: input.employed!.soldByPlaces[s]! },
        ...{ ...moved[s]!, alike: each[s]!, doors: doors?.served(s, month) },
        hiring: hiring?.asks(s),
      });
    }
    doors?.step(
      month,
      all,
      left,
      hiring && (s => hiring.notFound(s)),
      newJobs,
      ownMoves && (s => ownMoves.moved(s)),
    );
    hiring?.news(all, left, ownMoves);
    for (let g = 0; g < GROUPS; g++) {
      let demand = 0;
      /** Of the jobs that places with closed doors took along, less those of new places. */
      let withDoors = 0;
      byDoors.all.fill(0);
      byDoors.opened.fill(0);
      for (let s = 0; s < sectors.count; s++) {
        const places = doors?.jobsMoved(s, month);
        const here = sectors.jobs[s * GROUPS + g]!;
        demand += places
          ? here * places.bySales
          : here * followSales[s]! * (soldEach(s) - 1) -
            here * alsoGone(followSales[s]!, input.stateStaff.less(s));
        withDoors += places ? here * places.byDoors : 0;
        byDoors.all[s] = places ? here * places.byDoors : 0;
        byDoors.opened[s] = places ? here * places.byNewDoors : 0;
      }
      const remaining = Math.max(0, jobs[g]! + lostToSales[g]! - gainedByPay[g]! - placed[g]!);
      const withEmployer0 = staffAtStart[g]!;
      const perJob = withEmployer0 > 0 ? withEmployer(g, remaining) / withEmployer0 : 0;
      const part = jobs0[g]! / working0;
      // Jobs that companies drop because the state hires. They let nobody go for it, they don't refill the places of those who leave.
      const refilledLess = Math.min(withEmployer(g, jobs[g]!), notRefilled * part);
      if (refilledLess > 0) {
        takeOffTheBooks(g, refilledLess);
        putOut(g, refilledLess);
        lostToSales[g]! += refilledLess;
      }
      const forState = pushedOutByState * part;
      // A door that closes takes everybody in that month. What else follows sales is a decision, and takes its time.
      const found = Math.max(0, lostLastMonth[g]! - lostToSales[g]!);
      const still = Math.max(closedDoors[g]!, goneWithDoors[g]! - found);
      const gone = -withDoors * perJob;
      const more = hiring ? hiring.wants(g, perJob, byDoors) : demand * perJob;
      const off = forState - more - (lostToSales[g]! - still);
      // Whom they don't need they keep for a while. Once hiring pays, waiting saves nothing: it goes as fast as people are found.
      const tooMany = gone - still + off / (hiring && off < 0 ? 1 : e.jobsMonths);
      closedDoors[g] = gone;
      goneWithDoors[g] = Math.max(gone, still);
      // Where customers return, those on shorter hours work as before, ahead of anyone new.
      const lets = input.letting && hiring?.lets(g, forState);
      const gap = lets
        ? takeBack(g, lets.looked) - lets.looked
        : tooMany < 0
          ? tooMany + takeBack(g, -tooMany)
          : tooMany;
      const cheaperGap =
        (-e.hiring * Math.log(wage[g]!) * withEmployer(g, remaining) - gainedByPay[g]!) /
        e.payMonths;
      vacancies[g] = 0;
      if (lets) {
        const kept = saveJobs('sales', g, lets.leave, month);
        const gone = endJobs(g, lets.leave - kept, month);
        letGo[g] = kept + gone;
        // Months of pay, paid in this one month: at yearly rates, as all money here, that many times a year of pay.
        const really = lets.leave > 0 ? gone / lets.leave : 0;
        // The kinds hear a month later whose work machines took. Who stayed on shorter hours gets nothing for going.
        severance[g] =
          (lets.severance * really + lets.byMachines * wentBefore[g]!) * income[g]! * wage[g]!;
        lostToSales[g]! += letGo[g]!;
        hoursByLaw[g] = lets.onHours;
      }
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
      lostLastMonth[g] = lostToSales[g]!;
      const opened = (created[g]![year]! / 12) * jobs0[g]!;
      open[g]! += opened;
      openPay[g]! += opened * Math.max(0, scenario.groups[GROUP_IDS[g]!].pay[year] ?? 1);
    }
  }

  /** Whose places change hands. The rule for pay by kind of work counts those with an employer only: nobody hires who works alone. */
  const staff = (h: number): number => (input.payOfWork ? withEmployer(h, jobs[h]!) : jobs[h]!);
  const staff0 = GROUP_IDS.reduce((sum, _, h) => sum + staff(h), 0);
  /** What changes hands in a group as in normal times. */
  const usualTurnover = (h: number): number => (finding * unemployed0 * effort * staff(h)) / staff0;

  /** Places filled in a group when so many look there: those that came back, and those that are new. */
  function takenUp(h: number, applying: number, beforeShock: number, alone = 0) {
    const looks = finding * (effort * fit * applying + fellBack(h) + alone);
    const back = Math.min(vacancies[h]!, looks);
    const rest = Math.max(0, looks + finding * beforeShock - back);
    return { back, drawn: Math.min(open[h]!, rest) };
  }

  // The comparison is with an employee's job after tax and after the part the state would replace if the job ended.
  const competing = (g: number, month: number): number => {
    const hand = afterTax[g]!;
    return (
      fellBack(g) *
      informalPressure(
        hand,
        informalInHand(g),
        hand * coverage * rateAt(1) * input.benefitsPart(month),
      )
    );
  };
  /** Where people look goes by what work pays, and pay by who looks. Both are settled before anybody is hired. */
  function meetPay(rule: GroupPay, month: number, stillBefore: number): readonly number[] {
    const applying = (pool: WhereNow['pool'], h: number): number =>
      pool.reduce((sum, row, g) => sum + looking[g]! * row[h]!, 0);
    const met = rule.meet(month, {
      pool: Array.from(looking),
      ...(bySkill && {
        poolForPay: Array.from(looking, (count, g) => Math.max(0, count - bySkill[g]!)),
      }),
      atHome: Array.from(informal, (_, g) =>
        input.lessPressure ? competing(g, month) : fellBack(g),
      ),
      before: stillBefore,
      ...(mayLeave && {
        alone: {
          earns: GROUP_IDS.map((_, h) => mayLeave.now(h)),
        },
      }),
      filled: ({ pool, before: calm }, alone) => {
        const taken = GROUP_IDS.map((_, h) => {
          const here = applying(pool, h);
          const own = alone[h]!;
          const { back, drawn } = takenUp(h, here, calm[h]!, own);
          const usual = usualTurnover(h);
          // As fillOpenings and findWork share them out: what came back goes to who lost work, what is usual to nobody with informal work.
          const each = (of: number, among: number): number => (among > 0 ? of / among : 0);
          const toAll =
            each(drawn, here + fellBack(h) + calm[h]! + own) + each(usual, here + calm[h]! + own);
          return {
            all: back + drawn + usual,
            pool: here * (each(back, here + fellBack(h) + own) + toAll),
            before: calm[h]! * toAll,
          };
        });
        return {
          all: taken.map(one => one.all),
          pool: taken.map(one => one.pool),
          before: taken.map(one => one.before),
        };
      },
      jobs: GROUP_IDS.map((_, h) => staff(h)),
    });
    where = met.pool;
    const alone = rule.kinds.aloneLook;
    ownLook.set(alone);
    const all = sumOf(looking) + stillBefore + sumOf(ownLook);
    const working = GROUP_IDS.reduce((sum, _, h) => sum + staff(h), 0);
    for (let h = 0; h < GROUPS; h++) {
      const there = applying(where, h) + met.before[h]! + ownLook[h]!;
      turnsOver[h] = there > 0 && working > 0 ? (staff(h) / working) * (all / there) : 0;
    }
    return met.before;
  }

  /** Who applies where, and how many openings are filled from which side. Returns the chance that someone else's place comes free. */
  function fillOpenings(month: number): number {
    applicants.fill(0);
    reduced?.fill(0);
    for (let g = 0; g < GROUPS; g++) {
      let count = 0;
      let long = 0;
      for (let d = g * BINS; d < (g + 1) * BINS; d++) {
        const people = covered[d]! + others[d]!;
        count += people;
        if (bySkill && d - g * BINS >= 12) {
          long += covered[d]! + others[d]! * (1 - recent[d]!);
        }
      }
      looking[g] = count;
      if (bySkill) {
        bySkill[g] = long * lostSkill;
      }
    }
    const stillBefore = allBefore();
    const calm = input.payOfWork && meetPay(input.payOfWork, month, stillBefore);
    for (let g = 0; g < GROUPS; g++) {
      for (let h = 0; h < GROUPS; h++) {
        applicants[h]! += looking[g]! * where[g]![h]!;
        if (bySkill && reduced) {
          reduced[h]! += bySkill[g]! * where[g]![h]!;
        }
      }
    }
    const allLooking = sumOf(looking) + sumOf(ownLook);
    // In normal times as many people leave jobs as find them. Those out of work share these openings.
    const turnover =
      allLooking + stillBefore > 0
        ? (finding * unemployed0 * (GROUP_IDS.reduce((sum, _, h) => sum + staff(h), 0) / staff0)) /
          (allLooking + stillBefore)
        : 0;
    for (let h = 0; h < GROUPS; h++) {
      const beforeShock = calm ? calm[h]! : (stillBefore * jobs0[h]!) / working0;
      // Who took informal work would rather have one of these jobs, in their own group.
      const own = ownLook[h]!;
      const shocked = applicants[h]! + fellBack(h) + own;
      const { back, drawn } = takenUp(h, applicants[h]!, beforeShock, own);
      if (detailed) {
        market.seeking[h]![month] = looking[h]! + fellBack(h) + beforeShock + own;
        // What changes hands as in normal times comes on top of what is new.
        market.filled[h]![month] = back + drawn + usualTurnover(h);
      }
      const everyone = shocked + beforeShock;
      const partPool = everyone > 0 ? applicants[h]! / everyone : 0;
      const partInformal = everyone > 0 ? fellBack(h) / everyone : 0;
      const pay = open[h]! > 0 ? openPay[h]! / open[h]! : 1;
      const backInformal = shocked > 0 ? (back * fellBack(h)) / shocked : 0;
      const partOwn = own > 0 ? own / everyone : 0;
      const backOwn = own > 0 ? (back * own) / shocked : 0;
      fromPool[h] = back - backInformal - backOwn + drawn * partPool;
      payOfNew[h] = pay;
      drawnPart[h] = fromPool[h]! > 0 ? (drawn * partPool) / fromPool[h]! : 0;
      returningPart[h] = vacancies[h]! > 0 ? returning[h]! / vacancies[h]! : 0;
      if (returnToJobs) {
        returnToJobs.seeking[month]! += fellBack(h);
        returnToJobs.hired[month]! += backInformal + drawn * partInformal;
      }
      informal[h]! -= backInformal + drawn * partInformal;
      hire(h, backInformal, (1 - e.payLoss) * employeePay[h]!);
      takeNewJobs(h, drawn * partInformal, pay);
      if (own > 0) {
        ownInstead[h] = own * turnover * turnsOver[h]!;
        joined[h] = backOwn + drawn * partOwn + ownInstead[h]!;
        leaveOwn(h, joined[h]!);
        hire(h, backOwn, employeePay[h]!);
        takeNewJobs(h, drawn * partOwn, pay);
      }
      const fromBefore = drawn * (1 - partPool - partInformal - partOwn);
      if (fromBefore > 0) {
        // People who were out of work before the shock take some of the new jobs.
        moveBefore(h, fromBefore);
        takeNewJobs(h, fromBefore, pay);
      }
    }
    return turnover;
  }

  /** People find work, or trade places with someone in normal turnover. */
  function findWork(month: number, turnover: number): void {
    // Who worked alone and took somebody's place: that one looks for work now.
    pushedOut.set(ownInstead);
    ownInstead.fill(0);
    wentFrom.fill(1);
    for (let g = 0; g < GROUPS; g++) {
      if (looking[g]! <= 0) {
        continue;
      }
      const row = hired[g]!;
      let wanted = 0;
      for (let h = 0; h < GROUPS; h++) {
        const look = looking[g]! * where[g]![h]!;
        row[h] = applicants[h]! > 0 ? (fromPool[h]! * look) / applicants[h]! : 0;
        wanted += row[h]!;
      }
      const cross = input.payOfWork
        ? looking[g]! *
          turnover *
          where[g]!.reduce((sum, part, h) => (h === g ? sum : sum + part * turnsOver[h]!), 0)
        : looking[g]! * turnover * (1 - where[g]![g]!);
      const own = looking[g]! * turnover * where[g]![g]! * turnsOver[g]!;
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
      wentFrom[g] = fits;
      const onPay = gone > 0 ? goneOnBenefits / gone : 0;
      for (let h = 0; h < GROUPS; h++) {
        const found = row[h]! * fits;
        const swapped = h === g ? 0 : looking[g]! * turnover * where[g]![h]! * turnsOver[h]! * fits;
        ledger.add('benefits', GROUP_IDS[h]!, (found + swapped) * onPay);
        ledger.add('noIncome', GROUP_IDS[h]!, (found + swapped) * (1 - onPay));
        pushedOut[h]! += swapped;
        if (detailed && h !== g) {
          market.cameIn[h]![month]! += found + swapped;
          market.cameIn[g]![month]! -= found + swapped;
        }
        const drawn = found * drawnPart[h]!;
        takeNewJobs(h, drawn, payOfNew[h]!);
        const usual = found - drawn;
        hire(h, usual, Math.min(employeePay[h]!, (1 - e.payLoss) * employeePay[g]!));
      }
    }
    for (let h = 0; h < GROUPS; h++) {
      putOut(h, pushedOut[h]!);
    }
    input.payOfWork
      ?.settle(Array.from(wentFrom), mayLeave && Array.from(joined))
      .forEach((came, h) => {
        if (detailed) {
          market.cameInByPay[h]![month] = came;
        }
      });
  }

  /** Keep the order of addition within each queue when counting them together. */
  function waitingNow() {
    let onCover = 0;
    let withoutCover = 0;
    for (let i = 0; i < covered.length; i++) {
      onCover += covered[i]!;
      withoutCover += others[i]!;
    }
    return {
      all: onCover + withoutCover,
      more: allBefore() + onCover + withoutCover - unemployed0,
    };
  }

  /**
   * Chance in a month that someone out of work takes informal work, by group and by what they live on: benefits, longer benefits from
   * the answer, support, or nothing. Who works loses the money for people out of work, so each compares the two. In normal times that
   * way is open too, and still some people are out of work: those who come and go then are in `turnover`. So more places come only
   * for those who look beyond that number.
   */
  function fallingBack(month: number, all: number, more: number) {
    if (starting) {
      return startOwn(month, starting);
    }
    const still = input.benefitsPart(month);
    const beyond = all > 0 ? clamp(more / all, 0, 1) : 0;
    return GROUP_IDS.map((_, g) => {
      const offer = informalInHand(g);
      const own = afterTax[g]!;
      const chanceWith = (has: number): number =>
        places[g]! * beyond * takes(offer, has, ownTime[g]!);
      const support = chanceWith(Math.min(supportPay, own) * still);
      return {
        benefits: (d: number) => chanceWith(own * rateAt(d) * still),
        // Of those whom the state reaches without unemployment benefits, some have the answer's longer benefits, some support.
        reached:
          reached > 0
            ? (longerPart * chanceWith(own * e.benefitFloor * still) +
                (1 - longerPart) * supported * support) /
              reached
            : 0,
        nothing: chanceWith(0),
      };
    });
  }

  /**
   * The chance in a month that someone out of work starts for themselves, by group, so that as many are there as the rule finds room for.
   * Who gives up looks for a job again. The rule first hears how many found a job, fell ill or died since a month ago.
   */
  function startOwn(month: number, { rule, able, could, noChoice, cheaper }: StartingHere) {
    const pools = zeros();
    /** The same, each by the chance of an offer after so many months. */
    const byOffers = zeros();
    for (let g = 0; g < GROUPS; g++) {
      for (let d = 0; d < BINS; d++) {
        const here = covered[g * BINS + d]! + others[g * BINS + d]!;
        pools[g]! += here;
      }
    }
    // Who gave up finds a job like everybody else who is out of work.
    const still = pools.map((pool, g) =>
      poolThen[g]! > 0 ? clamp((pool - put[g]!) / poolThen[g]!, 0, 1) : 0,
    );
    gaveUpOwn.forEach((one, g) => (gaveUpOwn[g] = Math.min(pools[g]!, one * still[g]!)));
    if (started) {
      const { came, fromJobs } = started;
      rule.keep(
        came.map((one, g) => (one > fromJobs[g]! ? fellBack(g) / (one - fromJobs[g]!) : 1)),
        still,
        cheaper?.fromJobs
          ? fromJobs.map((count, g) => (count > 0 ? Math.min(1, informal[g]! / count) : 1))
          : undefined,
      );
    }
    const all = sumOf(pools);
    const beyond = all > 0 ? clamp(waitingNow().more / all, 0, 1) : 0;
    // Whoever gave up knows what it brings and doesn't begin again.
    const mayBegin = pools.map((pool, g) => (pool - gaveUpOwn[g]!) * beyond);
    /** Of those who began since and gave up again, how many have found no job yet, and those of them who have no choice. */
    const triedOf = (all?: ArrayLike<number>): Float64Array =>
      zeros().map((_, g) => (all ? all[g]! * still[g]! * beyond : 0));
    const [tried, triedNeeded] = [triedOf(started?.tried), triedOf(started?.triedNeeded)];
    // All who lost their job, with those who started since. Who has the money for it goes by what they like, and who lacks it can't however
    // long they wait. Who has no choice comes without asking for either. Of both, those who haven't started yet are left.
    const lost = mayBegin.map((one, g) => one + fellBack(g));
    const needed = lost.map((_, g) => neededOf(g));
    const must = lost.map((all, g) =>
      pools[g]! > 0
        ? Math.max(0, (all * outOfWorkBy(g).cantWait) / pools[g]! - needed[g]! - triedNeeded[g]!)
        : 0,
    );
    const choose = lost.map((all, g) =>
      Math.max(0, able * all - (fellBack(g) - needed[g]!) - (tried[g]! - triedNeeded[g]!)),
    );
    const idle = must.map((one, g) =>
      Math.min(Math.max(0, mayBegin[g]! - tried[g]!), one + choose[g]!),
    );
    const staffNow = cheaper?.fromJobs
      ? jobs.map((count, g) => Math.max(0, count - ownHeads[g]!))
      : undefined;
    started = rule.month({
      looking: input.payOfWork!.kinds.looking,
      looking0: input.payOfWork!.kinds.looking0,
      earned: input.ownIncome!.together,
      ...(cheaper && { workLeft: cheaper.workLeft }),
      ...(staffNow && {
        held: {
          people: staffNow,
          could: staffNow.map(count => count * able * could),
          worth: wage.map(value => value - 1),
        },
      }),
      could: idle.map(one => one * could),
      idle,
      ...(noChoice && {
        must: must.map((one, g) => (idle[g]! > 0 ? Math.min(1, one / idle[g]!) : 0)),
      }),
    });
    byOffers.fill(0);
    for (let g = 0; g < GROUPS; g++) {
      // Those from before are ordinary people at work: fewer of them look for a job, and more go on who would have looked for one.
      const goes = started.left[g]! - started.stayed[g]! - leftOwn[g]!;
      if (goes > 0) {
        giveUpOwn(g, goes);
      } else if (goes < 0) {
        goOnAlone(g, -goes);
      }
      for (let d = 0; d < BINS; d++) {
        byOffers[g]! += (covered[g * BINS + d]! + others[g * BINS + d]!) * chance[d]!;
      }
    }
    return GROUP_IDS.map((id, g) => {
      const left = started!.beganFromJobs[g]!;
      if (left > 0) {
        // Both in the same group of the ledger. Move pay and jobs once. Unlike
        // layoffs, a voluntary departure triggers neither benefits nor severance.
        const staff = staffNow![g]!;
        if (left > staff + 1e-6) {
          throw new Error('More employees started businesses than held jobs in ' + id);
        }
        const pay =
          staff > 0 && income[g]! > 0
            ? ((payMass[g]! - ownPay[g]!) * wage[g]!) / (staff * income[g]!)
            : 0;
        takeOffTheBooks(g, left);
        informal[g]! += left;
        open[g]! += left;
        openPay[g]! += left * pay;
        leftToFill[g]! += left;
        market.leftToStart[g]![month] = left;
      }
      market.waitingToFill[g]![month] = leftToFill[g]!;
      market.ownGone[g]![month] = leftOwn[g]!;
      const more = started!.came[g]! - informal[g]!;
      if (more < 0) {
        informal[g]! += more;
        addReturners(g, -more);
        ledger.add(id, 'benefits', -more * reached);
        ledger.add(id, 'noIncome', -more * (1 - reached));
      }
      poolThen[g] =
        sumOf(covered.subarray(g * BINS, (g + 1) * BINS)) +
        sumOf(others.subarray(g * BINS, (g + 1) * BINS));
      put[g] = 0;
      // How many the rule finds room for. A few of them retire, fall ill or die in the same month instead.
      market.started[g]![month] = more;
      const part = more > 0 && byOffers[g]! > 0 ? Math.min(1, more / byOffers[g]!) : 0;
      return { benefits: () => part, reached: part, nothing: part };
    });
  }

  /** Where new jobs leave fewer people looking than in normal times, that many of those in informal work look for a job again. */
  function lookAgain(): void {
    if (starting) {
      return;
    }
    const waiting = sumOf(informal);
    const part = waiting > 0 ? clamp(-waitingNow().more / waiting, 0, 1) : 0;
    if (part <= 0) {
      return;
    }
    for (let g = 0; g < GROUPS; g++) {
      const back = informal[g]! * part;
      informal[g]! -= back;
      addReturners(g, back);
      ledger.add(GROUP_IDS[g]!, 'benefits', back * reached);
      ledger.add(GROUP_IDS[g]!, 'noIncome', back * (1 - reached));
    }
  }

  /** Some leave for good or for a while. For the rest it is one more month out of work. */
  function leaveOrWait(month: number): void {
    onBenefits.fill(0);
    payments?.reset();
    onSupport.fill(0);
    spendingLost.fill(0);
    const waiting = waitingNow();
    const poolAll = waiting.all;
    const more = Math.max(0, waiting.more);
    const fallBack = fallingBack(month, poolAll, more);
    for (let g = 0; g < GROUPS; g++) {
      // First those on benefits, then those without income.
      const exits: [number, number] = [0, 0];
      const ills: [number, number] = [0, 0];
      const deaths: [number, number] = [0, 0];
      const crimes: [number, number] = [0, 0];
      /** Into informal work, from benefits or support and from nothing. */
      const toInformal: [number, number] = [0, 0];
      const falls = fallBack[g]!;
      let expired = 0;
      let carriedCovered = 0;
      let carriedOthers = 0;
      let carriedPausedCovered = 0;
      let carriedPausedOthers = 0;
      let nextRecent = 0;
      let nextPaused = 0;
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
      const hit = pool + fellBack(g);
      // Below 0 where more left as disabled at once than the rule has made due so far.
      const ill = hit > 0 ? clamp(dueIll[g]! / hit, 0, 0.2) : 0;
      const death = hit > 0 ? Math.min(0.2, dueDeaths[g]! / hit) : 0;
      dueIll[g]! -= ill * hit;
      dueDeaths[g]! -= death * hit;
      const [informalIll, informalDeaths] = [fellBack(g) * ill, fellBack(g) * death];
      informal[g]! -= informalIll + informalDeaths;
      away.ill[g]! += informalIll;
      away.diedEarly[g]! += informalDeaths;
      ledger.add(GROUP_IDS[g]!, 'ill', informalIll);
      ledger.add(GROUP_IDS[g]!, 'diedEarly', informalDeaths);
      // For everyone laid off as long as the studies saw it last. After that for as many as are still out of work because of the
      // shock: no study says that it ends for them. Less for those who get money from the state.
      // Those in informal work count for the part of their pay that they lost.
      const inWorseWork = fellBack(g) * informalLost(g);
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
      let savingsGoneOnBenefits = 0;
      for (let d = 0; d < BINS; d++) {
        const at = g * BINS + d;
        let c = covered[at]!;
        let o = others[at]!;
        // One opportunity after a given wait. A departure precedes this month's benefits and cannot also be a domestic exit.
        const leaving = migration?.part(g, d) ?? 0;
        if (migration && leaving > 0) {
          const moved = (c + o) * leaving;
          const withPay = (c * onMoney[d]! + o * reached) * leaving;
          ledger.add('benefits', 'leftWorkforce', withPay);
          ledger.add('noIncome', 'leftWorkforce', Math.max(0, moved - withPay));
          migration.go(month, g, moved);
          c *= 1 - leaving;
          o *= 1 - leaving;
        }
        covered[at] = carriedCovered;
        others[at] = carriedOthers;
        carriedCovered = 0;
        carriedOthers = 0;
        const pc = pausedCovered[at]!;
        const po = pausedOthers[at]!;
        const returning = recent[at]!;
        const returningPaused = recentPaused[at]!;
        recent[at] = nextRecent;
        recentPaused[at] = nextPaused;
        nextRecent = 0;
        nextPaused = 0;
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
          const stay = 1 - e.exit - ill - death;
          // Nobody starts who has just retired, fallen ill or died. Only a rule that counts on everybody comes near to that.
          const most = starting ? Math.max(0, stay - crime) : Infinity;
          // The longer without work, the fewer offers of any kind.
          const offers = chance[d]!;
          const fallCovered =
            onMoney[d]! > 0
              ? Math.min(
                  most,
                  (offers *
                    (paid[d]! * falls.benefits(d) + (1 - paid[d]!) * reached * falls.reached)) /
                    onMoney[d]!,
                )
              : 0;
          const fallReached = Math.min(most, offers * falls.reached);
          const fallOut = Math.min(most, offers * falls.nothing);
          toInformal[0] += coveredPaid * fallCovered + othersPaid * fallReached;
          toInformal[1] += without * fallOut;
          const stayCovered = Math.max(0, stay - crimeWithMoney - fallCovered);
          const stayReached = Math.max(0, stay - crimeWithMoney - fallReached);
          const stayOut = Math.max(0, stay - crime - fallOut);
          const next = Math.min(d + 1, BINS - 1);
          // Those who look again have the rights and the chances of the others who lost their job when they did.
          const backCovered = pc * e.comeBack;
          const backOthers = po * e.comeBack;
          const backPaid = backCovered * onMoney[next]! + backOthers * reached;
          backOnPay += backPaid;
          backOnNothing += backCovered + backOthers - backPaid;
          const coveredStill = coveredPaid * stayCovered + (c - coveredPaid) * stayOut;
          const othersStill = othersPaid * stayReached + (o - othersPaid) * stayOut;
          const c2 = coveredStill + backCovered;
          const o2 = othersStill + backOthers;
          const pc2 = pc - backCovered + c * e.exit;
          const po2 = po - backOthers + o * e.exit;
          // Benefits end for some, and support starts for some of those without income.
          expired +=
            coveredPaid * stayCovered +
            othersPaid * stayReached -
            coveredStill * onMoney[next]! -
            othersStill * reached;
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
          // Those who entered at month 12 reach a full year at 24. A pause
          // preserves the same duration as it does for the other job seekers.
          if (d >= 12 && next < 24) {
            nextRecent =
              o2 > 0
                ? clamp((returning * othersStill + returningPaused * backOthers) / o2, 0, 1)
                : 0;
            nextPaused =
              po2 > 0
                ? clamp((returningPaused * (po - backOthers) + returning * o * e.exit) / po2, 0, 1)
                : 0;
          }
          paused += pc2 + po2;
          if (next >= 12) {
            const out = c2 + o2 * (1 - nextRecent);
            longOut[month]! += out;
            if (skillLoss) {
              skillLoss[month]! += out * lostSkill;
            }
          }
          onBenefits[g]! += c2 * paid[next]!;
          payments?.include(g, next, c2 * paid[next]!);
          // These workers left with what they had put aside by the start of their first month without work.
          const extra = jobSavings?.extra(g, month - next + 1) ?? 0;
          const brokeWithPay = extra
            ? (schedule?.broke(next, savingsMonths + extra) ??
              (replaced < 1 ? clamp(next - (savingsMonths + extra) / (1 - replaced), 0, 1) : 0))
            : brokeOnBenefits[next]!;
          savingsGoneOnBenefits += c2 * paid[next]! * brokeWithPay;
          const unpaid = c2 * (1 - paid[next]!) + o2;
          money[g]!.unpaid += unpaid;
          onSupport[g]! += unpaid * supported;
          // Who isn't looking gets neither benefits nor support, but their savings last as long.
          const withRight = extra
            ? clamp(next - benefitMonths - savingsMonths - extra, 0, 1)
            : brokeCovered[next]!;
          const noRight = extra ? clamp(next - savingsMonths - extra, 0, 1) : brokeOthers[next]!;
          const broke = c2 * withRight + o2 * noRight;
          const pausedBroke = pc2 * withRight + po2 * noRight;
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
      informal[g]! += toInformal[0] + toInformal[1];
      ledger.add('benefits', GROUP_IDS[g]!, toInformal[0]);
      ledger.add('noIncome', GROUP_IDS[g]!, toInformal[1]);
      const recovered = Math.max(0, away.ill[g]! - disabledEarly[g]!) * e.recovery;
      // Those who left early reach the usual pension age. Someone young looks for work in their place, without a right to benefits.
      const retiredOld = retiredEarly[g]! * retiredReach;
      const disabledOld = disabledEarly[g]! * disabledReach;
      retiredEarly[g]! -= retiredOld;
      disabledEarly[g]! -= disabledOld;
      leftForGood.onPension[g] = retiredEarly[g]! * pensionReach;
      away.leftWorkforce[g]! -= retiredOld;
      away.ill[g]! -= disabledOld;
      others[g * BINS]! += retiredOld + disabledOld;
      // Support reaches them as it does everybody without benefits.
      ledger.add('leftWorkforce', 'benefits', retiredOld * reached);
      ledger.add('leftWorkforce', 'noIncome', retiredOld * (1 - reached));
      ledger.add('ill', 'benefits', disabledOld * reached);
      ledger.add('ill', 'noIncome', disabledOld * (1 - reached));
      const freed = away.crime[g]! / e.crimeMonths;
      away.leftWorkforce[g]! -= backOnPay + backOnNothing;
      away.ill[g]! -= recovered;
      away.crime[g]! -= freed;
      addReturners(g, recovered + freed);
      ledger.add('leftWorkforce', 'benefits', backOnPay);
      ledger.add('leftWorkforce', 'noIncome', backOnNothing);
      for (const [place, back] of [
        ['ill', recovered],
        ['crime', freed],
      ] as const) {
        ledger.add(place, 'benefits', back * reached);
        ledger.add(place, 'noIncome', back * (1 - reached));
      }
      payments?.average(g, onBenefits[g]!);
      Object.assign(money[g]!, {
        onSavings,
        savingsGone,
        savingsGoneOnSupport,
        brokeOnBenefits: onBenefits[g]! > 0 ? savingsGoneOnBenefits / onBenefits[g]! : 0,
        paused,
      });
    }
    migration?.settle(month);
    lookAgain();
    if (scenario.policy === 'benefits' && sumOf(shock) > 0) {
      payLonger();
    }
    search(month);
    if (scenario.policy === 'publicJobs' && sumOf(shock) > 0) {
      hireForState(month);
    }
    if (scenario.policy === 'training' && sumOf(shock) > 0) {
      train(month);
    }
    if (scenario.policy === 'cheaperHiring' && sumOf(shock) > 0) {
      payForHires();
    }
    if (partners) {
      // Only positions still unfilled after ordinary hiring and measures such as training.
      const offeredPay = open.map((count, g) => (count > 0 ? openPay[g]! / count : 0));
      partners.step(
        month,
        GROUP_IDS.map((_, g) => outOfWork(g)),
        jobs.map((count, g) => withEmployer(g, count)),
        allBefore(),
        open.map((count, g) => Math.max(0, count - leftToFill[g]!)),
        offeredPay,
        finding,
        (g, count) => {
          moveBefore(g, count);
          takeNewJobs(g, count, offeredPay[g]!);
          if (detailed) {
            market.filled[g]![month]! += count;
          }
        },
      );
    }
    for (let g = 0; g < GROUPS; g++) {
      const { onSavings, savingsGone, savingsGoneOnSupport, paused } = money[g]!;
      // The study counted those who go on disability benefit, so all who are too ill get it, as far as it reaches in the country.
      const onDisability = away.ill[g]! * disabilityReach;
      leftForGood.onDisability[g] = onDisability;
      const lasting = Math.max(
        start.spending[g]! * e.dropNoIncome,
        Math.min(start.spending[g]!, afterTax[g]! * (input.ofLasting ?? start.mpc[g]!)),
      );
      const supportPart = afterTax[g]! > 0 ? Math.min(1, supportPay / afterTax[g]!) : 0;
      const onSupportLost = start.spending[g]! * dropWith(supportPart);
      spendingLost[g] =
        onBenefits[g]! * start.spending[g]! * dropWith(rateFor(g)) +
        onLonger[g]! * start.spending[g]! * dropWith(e.benefitFloor) +
        (onSupport[g]! - savingsGoneOnSupport) * onSupportLost +
        savingsGoneOnSupport * Math.max(onSupportLost, lasting * (1 - supportPart)) +
        onSavings * start.spending[g]! * e.dropNoIncome +
        (savingsGone +
          Math.max(0, away.leftWorkforce[g]! - paused - leftForGood.onPension[g]!) +
          away.ill[g]! -
          onDisability +
          away.crime[g]!) *
          lasting +
        leftForGood.onPension[g]! * start.spending[g]! * dropWith(pensionRate) +
        onDisability * start.spending[g]! * dropWith(disabilityRate) +
        away.diedEarly[g]! * start.spending[g]!;
      if (partners) {
        // Observed spending cuts already include help from partners. For responding couples, use the actual gap
        // after benefits instead. Pay for the added work reaches spending once, in exactly the same way as other pay.
        const count = outOfWork(g);
        const replacement =
          (onBenefits[g]! * rateFor(g) +
            onLonger[g]! * e.benefitFloor +
            onSupport[g]! * supportPart) *
          input.benefitsPart(month);
        const gap =
          Math.max(0, count - replacement) *
          Math.min(start.spending[g]!, afterTax[g]! * start.mpc[g]!);
        const measured =
          onBenefits[g]! * start.spending[g]! * dropWith(rateFor(g)) +
          onLonger[g]! * start.spending[g]! * dropWith(e.benefitFloor) +
          (onSupport[g]! - savingsGoneOnSupport) * onSupportLost +
          savingsGoneOnSupport * Math.max(onSupportLost, lasting * (1 - supportPart)) +
          Math.max(0, count - onBenefits[g]! - onLonger[g]! - onSupport[g]!) *
            start.spending[g]! *
            e.dropNoIncome;
        spendingLost[g]! += partners.responding(g) * (gap - measured);
      }
      if (migration) {
        // The worker no longer buys here. Only the part the family spends comes back into demand.
        spendingLost[g]! +=
          migration.away[g]! * start.spending[g]! - migration.receipts[g]! * start.mpc[g]!;
      }
      if (input.ofLasting !== undefined) {
        // Savings pay for a while for what is missing. Without them, and with a pension for good, people live on what comes in.
        const cutMore = (part: number): number =>
          Math.max(0, lasting * (1 - Math.min(1, part)) - start.spending[g]! * dropWith(part));
        spendingLost[g]! +=
          onBenefits[g]! * money[g]!.brokeOnBenefits * cutMore(rateFor(g)) +
          leftForGood.onPension[g]! * cutMore(pensionRate) +
          onDisability * cutMore(disabilityRate);
      }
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
      forHigher += onBenefits[g]! * afterTax[g]! * (payments?.raises[g] ?? raise);
    }
    const part = forLonger > 0 ? Math.min(1, budget / forLonger) : 0;
    const left = budget - part * forLonger;
    const higher = forHigher > 0 ? Math.min(1, left / forHigher) : 0;
    rate = replaced + higher * raise;
    payments?.raise(higher);
    paidOut = part * forLonger + higher * forHigher;
    supportInLonger = 0;

    longerPart = part;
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
  }

  /**
   * How likely someone finds work in a month against the start, by what they get while they look: out of work for as much longer or
   * shorter as the studies say.
   */
  function search(month: number): void {
    const beforeRaise = payments
      ? onBenefits.reduce(
          (sum, n, g) => sum + n * (afterTax[g]! > 0 ? payments.ordinaryPay[g]! / afterTax[g]! : 0),
          0,
        )
      : replaced;
    const afterRaise = payments
      ? onBenefits.reduce((sum, n, g) => sum + (afterTax[g]! > 0 ? n * rateFor(g) : 0), 0)
      : rate;
    const byPay =
      beforeRaise > 0
        ? clamp(
            (afterRaise * input.benefitsPart(month)) / beforeRaise,
            1 / MOST_HIGHER,
            MOST_HIGHER,
          ) ** -e.searchPerPay
        : 1;
    const byTime = 1 / (1 + e.searchPerMonth);
    const [withBenefits, longer] = [sumOf(onBenefits), sumOf(onLonger)];
    const all = withBenefits + sumOf(money.map(({ unpaid }) => unpaid));
    effort = all > 0 ? 1 - (withBenefits * (1 - byPay) + longer * (1 - byTime)) / all : 1;
  }

  /**
   * The answer "jobs from the state": for those who look for work and get no unemployment benefits, and for those in informal work, as
   * many as the budget pays and as want one. They compare what it pays with what they have. They are counted in the group that cares
   * and teaches.
   */
  function hireForState(month: number): void {
    const offer = stateKept;
    const still = input.benefitsPart(month);
    const crowd = sumOf(informal);
    let waiting = 0;
    const willing = GROUP_IDS.map((_, g) => {
      const own = afterTax[g]!;
      const fromSupport = takes(offer, Math.min(supportPay, own) * still, ownTime[g]!);
      const fromNothing = takes(offer, 0, ownTime[g]!);
      let unpaid = 0;
      for (let d = 0; d < BINS; d++) {
        unpaid += covered[g * BINS + d]! * (1 - paid[d]!) + others[g * BINS + d]!;
      }
      // Both are work. So many leave informal work that what it pays the others rises to what the state pays.
      const usual = own * informalPaid;
      const equal = starting
        ? // They share the same customers: so many stay that each has what the state pays.
          (crowd * startedEarn(g)) / offer
        : e.informalCrowding < 0 && usual > 0
          ? crowdedBase * ((offer / usual) ** (1 / e.informalCrowding) - 1)
          : offer > usual
            ? 0
            : Infinity;
      const leaving = crowd > 0 ? fellBack(g) * clamp(1 - Math.max(0, equal) / crowd, 0, 1) : 0;
      // How many of both together take the job. In the books they leave alike: support reaches a fixed part of whoever is left, so
      // counted apart more people without income would leave than there are.
      const taking = supported * fromSupport + (1 - supported) * fromNothing;
      waiting += unpaid * taking + leaving;
      return { taking, leaving };
    });
    const now = sumOf(hiredByState);
    const room = Math.max(0, budget / statePay - now);
    // Places of those whose time is over are filled at once, new ones take as long as companies need to adapt.
    const wanted = Math.min(waiting, room, room / e.jobsMonths + now / e.publicMonths);
    const part = waiting > 0 ? wanted / waiting : 0;
    for (let g = 0; g < GROUPS; g++) {
      const own = money[g]!;
      const { taking, leaving } = willing[g]!;
      const taken = part * taking;
      let unpaid = 0;
      for (let d = 0; d < BINS; d++) {
        const at = g * BINS + d;
        const [c, o] = [covered[at]! * (1 - paid[d]!), others[at]!];
        covered[at]! -= c * taken;
        others[at]! -= o * taken;
        unpaid += c + o;
      }
      const wereInformal = part * leaving;
      informal[g]! -= wereInformal;
      fromInformal[g]! += wereInformal;
      ledger.add(GROUP_IDS[g]!, 'care', wereInformal);
      hiredByState[g]! += unpaid * taken + wereInformal;
      ledger.add('benefits', 'care', unpaid * taken * reached);
      ledger.add('noIncome', 'care', unpaid * taken * (1 - reached));
      onSupport[g]! *= 1 - taken;
      own.onSavings -= taken * (own.unpaid - own.broke) * (1 - supported);
      own.savingsGone -= taken * own.broke * (1 - supported);
      own.savingsGoneOnSupport *= 1 - taken;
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
    const pay = count * (1 - e.payLoss) * employeePay[g]!;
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
    const slump = clamp(
      (waitingNow().more + sumOf(informal.map((_, g) => fellBack(g)))) / total / e.displacedOver,
      0,
      1,
    );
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

  function movePay(month: number): void {
    if (input.payOfWork) {
      const now = input.payOfWork.pay(
        month,
        GROUP_IDS.map((_, h) => staff(h)),
      );
      let [all, paid] = [0, 0];
      for (let h = 0; h < GROUPS; h++) {
        wage[h] = now[h]!;
        all += payMass[h]!;
        paid += payMass[h]! * now[h]!;
      }
      wageOverall = all > 0 ? paid / all : 1;
      return;
    }
    const pressing = input.lessPressure ? informal.map((_, g) => competing(g, month)) : undefined;
    const forPay = reduced ? applicants.map((n, g) => Math.max(0, n - reduced[g]!)) : applicants;
    const seekingAll =
      sumOf(forPay) +
      (pressing ? sumOf(pressing) : e.informalLooking * sumOf(informal)) +
      allBefore();
    wageOverall += payStep(
      wageOverall,
      wageFor(seekingAll, sumOf(jobs), unemployed0, working0),
      input.usualRise,
      e,
    );
    for (let h = 0; h < GROUPS; h++) {
      const usual = (unemployed0 * jobs0[h]!) / working0;
      // Who took informal work still looks for one of these jobs, so they hold pay down too.
      const seeking =
        forPay[h]! +
        (pressing?.[h] ?? e.informalLooking * informal[h]!) +
        (allBefore() * jobs0[h]!) / working0;
      const heads = wageFor(seeking, jobs[h]!, usual, jobs0[h]!);
      wage[h]! += payStep(wage[h]!, heads, input.usualRise, e);
    }
  }

  /** Spending lost to lower pay, by group: the parts of payGap. */
  const payGapBy = zeros();
  /** What people at work have less after tax than at usual pay, by group. */
  const shortBy = zeros();
  /** Part of what people at work earn that is left after tax, by group. */
  const keptPart = Float64Array.from(kept0);

  /** Puts work and pay in figures. */
  function countWork(month: number): Work {
    for (let g = 0; g < GROUPS; g++) {
      hiring?.settle(month, g, -lostToSales[g]!, input.letting && letGo[g]!);
    }
    const employed = equation(
      'employed',
      GROUP_IDS.reduce((sum, id) => sum + ledger.count(id), 0),
    );
    const seeking = equation('seeking', ledger.count('benefits') + ledger.count('noIncome'));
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
    // A worker who changed from a job to a business added no employment until the job was filled.
    const informalNow = Math.round(sumOf(informal) - sumOf(leftToFill));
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
    const rate = equation(
      'unemployment',
      seeking / equation('active', Math.max(1, seeking + employed)),
    );
    const byJobs = (working0 - employed) / total;
    book.add('unemploymentRate', month, {
      jobs: byJobs,
      gone: rate - base.unemploymentRate - byJobs,
    });
    /** Of what those who started earn by the rule, the part that is earned after this month's illness and deaths. They took so much. */
    const earnedStill =
      started && sumOf(started.earn) > 0
        ? informal.reduce((all, one, g) => all + one * startedEarn(g), 0) / sumOf(started.earn)
        : 1;
    const takenIn = started?.fromPlacesIn.map(one => one * earnedStill);
    const takenFrom = started && sumOf(started.fromOthers) * earnedStill;
    const left = crowded();
    /** What those from before lose who still work alone, and what they would have if nobody had come or gone. */
    let [othersLess, othersHad] = [0, 0];
    let earnedInformally = 0;
    let othersEarned = 0;
    let informalShort = 0;
    /** Of that, what those who fell back lose themselves. `without` counts it already. */
    let ownShort = 0;
    let informalAsPay = 0;
    let labourIncome = 0;
    let jobsPart = 0;
    let crowdPart = 0;
    let overallPart = 0;
    let newPart = 0;
    /** What those who work alone earn, and what they lose because more people share their customers. */
    let ownEarned = 0;
    let ownShared = 0;
    /** What their earnings moved with their customers and their price. No company saves that. */
    let ownMoved = 0;
    let payGap = 0;
    let stillAtWork = 0;
    let atUsualPay = 0;
    let paidByState = 0;
    let taxed = 0;
    let taxedByState = 0;
    /** Of the pay for hours without work that the law pays for: what companies no longer pay, what they owe the state, and what it pays. */
    let [companiesSave, companiesOwe, byLaw] = [0, 0, 0];
    const higher = input.payTaxHigher(month);
    let taxedHigher = 0;
    const groupPricesFell = input.pricesFell?.() ?? 0;
    for (let h = 0; h < GROUPS; h++) {
      // Whose earnings follow their own customers has no wage: the rest of the group's pay moves with it.
      const following = (input.ownIncome?.start[h] ?? 0) * stillOwn[h]!;
      const theirs = following > 0 ? following * input.ownIncome!.now(h) : 0;
      const usualContracts =
        following > 0 ? (payMass[h]! - following) * wage[h]! + theirs : payMass[h]! * wage[h]!;
      const missed =
        entrants?.step(
          month,
          h,
          rate - base.unemploymentRate,
          employeePay[h]! * wage[h]!,
          (payMass[h]! - ownPay[h]!) * wage[h]!,
        ) ?? 0;
      const extraPay = (partners?.timePay[h] ?? 0) * income[h]!;
      const now = usualContracts - missed + extraPay;
      ownMoved += theirs - following;
      const usual = jobs[h]! * income[h]!;
      // At usual pay to the last digit, so that without a shock nothing moves.
      const owed =
        now === usual
          ? jobs[h]! * owed0[h]!
          : jobs[h]! > 0
            ? jobs[h]! * payTax.owed(h, now / jobs[h]!)
            : 0;
      taxed += owed;
      const informalUsual = informal[h]! * income[h]!;
      const ownInformal = informal[h]! * informalInHand(h);
      // Those there before: the usual pay of the group holds theirs already, so they only lose what crowding takes.
      const thereBefore = jobs[h]! * informalThere[h]! * afterTax[h]! * informalToUsual;
      // Who is gone earns nothing there any more, and that is out of `now` already.
      const without = started ? input.ownIncome!.start[h]! * input.ownIncome!.now(h) - theirs : 0;
      const othersLose = started
        ? started.fromOthers[h]! * earnedStill - without
        : thereBefore * (1 - left);
      othersLess += othersLose;
      othersHad += theirs;
      earnedInformally += ownInformal;
      othersEarned += thereBefore;
      labourIncome += now + ownInformal - othersLose;
      // Pay is shown before tax. What someone has in the hand without paying any counts as the pay that leaves as much.
      const asPay = (ownInformal - othersLose) / kept0[h]!;
      informalAsPay += asPay;
      informalShort += informalUsual - asPay;
      ownShort += informalUsual - ownInformal / kept0[h]!;
      // As pay before tax too, and without what those there before lose: that comes off the rest of the group.
      informalEarned[h] = ownInformal / kept0[h]!;
      // For an hour without work the company pays its part, the state tops it up to what the law gives, and the rest is missing.
      const { gets, toPerson, companyPays } = input.letting?.[h]?.hours ?? NO_HOURS;
      const idle = Math.min(hoursByLaw[h]!, jobs[h]!) * income[h]! * wage[h]!;
      const missing = idle * (1 - gets);
      const taxMissing = now > 0 ? (missing * owed) / now : 0;
      companiesSave += idle * (1 - companyPays);
      companiesOwe += idle * (companyPays - toPerson);
      byLaw += idle * Math.max(0, gets - toPerson);
      taxed -= taxMissing;
      const earned = now + asPay - missing;
      // Only employees come and go. Where they earn more than who works alone, more pay goes with their jobs, and nobody's pay fell.
      const mix = (jobs[h]! - jobs0[h]!) * (employeePay[h]! - income[h]!);
      jobsPart += (jobs[h]! - jobs0[h]!) * income[h]! + mix;
      crowdPart += usualContracts - agreedPay[h]!;
      overallPart += (payMass[h]! - following) * (wageOverall - 1);
      newPart += agreedPay[h]! - usual - mix - missed + extraPay;
      const own = (ownPay[h]! - following) * wage[h]! + theirs;
      ownShared += Math.min(othersLose, Math.max(0, own));
      ownEarned += own;
      const savedPay = onHours[h]! * savedIncome[h]!;
      const savedOwed = onHours[h]! * savedTaxes[h]!;
      paidByState += savedPay;
      taxedByState += savedOwed;
      const higherInStateJobs = higher * hiredByState[h]! * (statePay - stateKept);
      const higherHere = higher * (owed - taxMissing + savedOwed) + higherInStateJobs;
      taxedHigher += higherHere;
      const all = jobs[h]! + informal[h]! + onHours[h]! + hiredByState[h]!;
      // What everyone here would have after tax at usual pay, less what they have. Each part is nothing at the start.
      const short =
        usual -
        now -
        (jobs[h]! * owed0[h]! - owed) +
        (informal[h]! * afterTax[h]! - ownInformal) +
        othersLose +
        (onHours[h]! * afterTax[h]! - (savedPay - savedOwed)) +
        hiredByState[h]! * (afterTax[h]! - stateKept) +
        (missing - taxMissing) +
        higherHere;
      const has = all * afterTax[h]! - hiredByState[h]! * stateKept + higherInStateJobs - short;
      const gap = short * start.mpc[h]!;
      payGap += gap;
      payGapBy[h] = gap;
      shortBy[h] = short;
      atUsualPay += all * afterTax[h]!;
      atWork[h] = jobs[h]! + informal[h]! + onHours[h]!;
      let pool = 0;
      for (let d = h * BINS; d < (h + 1) * BINS; d++) {
        pool += covered[d]! + others[d]!;
      }
      stillLooking[h] = pool;
      const gone =
        away.leftWorkforce[h]! +
        away.ill[h]! +
        away.crime[h]! +
        away.diedEarly[h]! +
        pool +
        (migration?.away[h] ?? 0);
      stillAtWork += (jobs0[h]! - gone) * afterTax[h]!;
      keptPart[h] = earned + savedPay > 0 ? has / (earned + savedPay) : kept0[h]!;
      const market =
        (atWork[h]! > 1e-6 ? (earned + savedPay) / atWork[h]! : income[h]! * wage[h]!) *
        start.payPart;
      input.groupMarketPay[h]![month] = market;
      groupPay[h]![month] = equation(
        'groupPay',
        equation('groupBefore', market) * equation('groupPower', 1 + groupPricesFell),
      );
    }
    if (detailed) {
      GROUP_IDS.forEach((_, h) => {
        market.ownEach[h]![month] = input.ownIncome?.now(h) ?? 1;
        market.ownStill[h]![month] = stillOwn[h]!;
        const by = outOfWorkBy(h);
        market.benefits[h]![month] = by.benefits;
        market.support[h]![month] = by.support;
        market.neither[h]![month] = by.neither;
        market.cantWait[h]![month] = by.cantWait;
        market.begun[h]![month] = starting ? informal[h]! : 0;
        market.needed[h]![month] = neededOf(h);
        market.outOfWork[h]![month] =
          (allBefore() * jobs0[h]!) / working0 +
          sumOf(covered.subarray(h * BINS, (h + 1) * BINS)) +
          sumOf(others.subarray(h * BINS, (h + 1) * BINS));
      });
      usual.paid[month] = before.benefits + before.support;
      usual.neither[month] = before.noIncome;
    }
    labourIncome -= companiesSave;
    taxed += companiesOwe;
    const stateIncome = sumOf(hiredByState) * statePay;
    labourIncome += stateIncome;
    jobsPart += stateIncome;
    taxed += sumOf(hiredByState) * (statePay - stateKept);
    // All pay here is what it buys, in prices of the start. Where companies sell for less what they make with fewer people, and pay
    // holds in money, it buys more by as much: a part of its own, which the wage curve doesn't set.
    const pricesFell = input.pricesFell?.() ?? 0;
    const pricesGain = labourIncome * pricesFell;
    // The steps of the law hold in money too, so tax buys more by as much.
    const taxedMore = taxed * pricesFell;
    const paidByBuyers =
      takenFrom === undefined
        ? informalBooks(earnedInformally, othersEarned, left)
        : {
            earned: earnedInformally,
            fromOthers: takenFrom,
            fromCompanies: earnedInformally - takenFrom,
          };
    // What companies pay who is let go. It is pay in this month and no month's work, so average pay leaves it out. Taxed as the usual pay
    // of the group is: our assumption, since some countries leave a part of it free.
    const paidToLeave = sumOf(severance);
    const taxedToLeave = severance.reduce((sum, paid, g) => sum + paid * (1 - kept0[g]!), 0);
    /** Of what companies sell less, the rest is what those have less who gave up. It is counted with their work. */
    const ofInformal = started ? earnedInformally - othersLess : paidByBuyers.fromCompanies;
    book.add('informalIncome', month, {
      others: paidByBuyers.fromOthers,
      companies: paidByBuyers.fromCompanies,
    });
    book.add('labourIncome', month, {
      market: 0,
      jobs: jobsPart,
      pay: crowdPart + newPart + paidToLeave - companiesSave,
      informal: ofInformal,
      prices: pricesGain,
    });
    informalOut[month] = sumOf(informal);
    // Only who has customers of their own can lose them to others.
    ownOut[month] = (ownEarned - ownShared) * (1 + pricesFell);
    aloneOut[month] = sumOf(ownHeads);
    fellBackOut[month] = earnedInformally * (1 + pricesFell);
    informalPay[month] = started ? 1 - othersLess / Math.max(1, othersHad) : left;
    const paidNow = equation('paid', sumOf(atWork) + sumOf(hiredByState));
    const average =
      paidNow > 0
        ? equation(
            'payPerWorker',
            equation(
              'payroll',
              labourIncome - companiesOwe - ofInformal + informalAsPay + paidByState + byLaw,
            ) / paidNow,
          )
        : 0;
    const crowdEach = paidNow > 0 ? (crowdPart / paidNow) * start.payPart : 0;
    // The rest of it is where people compete: out of work, many end up looking for low-paid work, few for well-paid work.
    const overallEach = paidNow > 0 ? (overallPart / paidNow) * start.payPart : 0;
    const newEach = paidNow > 0 ? ((newPart - informalShort) / paidNow) * start.payPart : 0;
    const quote = equation('quotedPay', average * equation('wagePart', start.payPart));
    book.add('averagePay', month, {
      market: 0,
      crowding: overallEach,
      where: crowdEach - overallEach,
      newJobs: newEach,
      mix: quote - base.averagePay - crowdEach - newEach,
      prices: equation('pricesPay', quote * equation('power', pricesFell)),
    });
    /** Share of the starting workforce that lost its place at work, wherever it is now. Informal work makes up for a part. */
    const without =
      (working0 -
        sumOf(jobs) -
        sumOf(onHours) -
        sumOf(hiredByState) -
        (starting
          ? informal.reduce((sum, one, g) => sum + one * (1 - informalLost(g)), 0)
          : sumOf(informal) * (1 - informalLost(0)))) /
      total;
    const incomeLost = without - replacedNow(without * total, input.benefitsPart(month)) / total;
    /** Share by which pay fell, without the change that comes from which jobs remain and without what those who fell back lose. */
    const ownEach = paidNow > 0 ? (ownShort / paidNow) * start.payPart : 0;
    const payLost = base.averagePay > 0 ? -(crowdEach + newEach + ownEach) / base.averagePay : 0;
    return {
      without,
      ...(skillLoss && { skillLoss: skillLoss[month]! }),
      incomeLost,
      labourIncome: labourIncome + pricesGain + paidToLeave,
      taxOnPay: equation(
        payTax.ofOne ? 'payTax' : 'payTaxFallback',
        equation('payTaxes', taxed) +
          equation('revaluedTaxes', taxedMore) +
          equation('stateTaxes', taxedByState) +
          equation('severanceTaxes', taxedToLeave),
      ),
      taxOnPayHigher: taxedHigher + higher * (taxedMore + taxedToLeave),
      ...(paidToLeave > 0 && {
        severance: { paid: paidToLeave, kept: paidToLeave - (1 + higher) * taxedToLeave },
      }),
      ...(byLaw > 0 && { forShorterHours: byLaw }),
      payGap,
      payGapBy,
      shortBy,
      stillAtWork,
      atUsualPay,
      payLost,
      pricesGain,
      pricesGainKept: pricesGain - taxedMore - higher * taxedMore,
      informalNet: paidByBuyers.fromCompanies,
      informalNetIn: takenIn,
      paySaved: ownMoved - crowdPart,
      // Price the same hours in the same occupations as at the start. In
      // particular a switch to low-paid jobs is not a cut to anyone's rate.
      ...(input.priceFixedWork &&
        start.labourIncome > 0 && {
          payIndex:
            1 +
            jobs0.reduce((sum, n, g) => sum + n * income[g]! * (wage[g]! - 1), 0) /
              start.labourIncome,
        }),
    };
  }
  /**
   * How much of the pay they had reaches those who lost their place, in whole pays after tax: two people on benefits of 60% count 1.2.
   * `still` is the part of its money that the state still pays them.
   * Less what those miss who count as at work, on shorter hours or in a job from the state.
   */
  function replacedNow(lost: number, still: number): number {
    // Who was out of work before the shock and found one of the jobs counts as at work, so the money they no longer get counts too.
    let pays =
      (before.benefits * still - beforeAtStart.benefits) * fact('benefit_replacement') +
      (before.support * still - beforeAtStart.support) * supportRate +
      // What a tax on profits pays to everyone, they get too.
      lost * Math.min(1, levy / total / averageAfterTax);
    for (let g = 0; g < GROUPS; g++) {
      const own = afterTax[g]!;
      if (own <= 0) {
        continue;
      }
      const fromState =
        onBenefits[g]! * rateFor(g) +
        onLonger[g]! * e.benefitFloor +
        onSupport[g]! * Math.min(1, supportPay / own) +
        leftForGood.onPension[g]! * pensionRate +
        leftForGood.onDisability[g]! * disabilityRate;
      const missing =
        onHours[g]! * (1 - Math.min(1, savedCost(g) / income[g]!)) +
        hoursByLaw[g]! * (1 - (input.letting?.[g]?.hours ?? NO_HOURS).gets) +
        hiredByState[g]! * (1 - Math.min(1, statePay / income[g]!));
      pays += fromState * still - missing;
    }
    return pays;
  }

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
    const refill = open[h]! > 0 ? Math.min(leftToFill[h]!, count * (leftToFill[h]! / open[h]!)) : 0;
    leftToFill[h]! -= refill;
    filled[h]! += count - refill;
    filledPay[h]! += (count - refill) * pay;
    openPay[h]! -= Math.min(openPay[h]!, count * pay);
    open[h] = Math.max(0, open[h]! - count);
  }

  return {
    migration,
    entrants,
    jobSavings,
    laidOff,
    spells: () => ({ covered, others, months: BINS, paid, supported: reached }),
    payments,
    replaced,
    afterTax,
    averageAfterTax,
    supportPay,
    jobs,
    away,
    leftForGood,
    longOut,
    skillLoss,
    informalOut,
    fromInformal: returnToJobs,
    informalPay,
    ownOut,
    aloneOut,
    stillOwn: mayLeave && stillOwn,
    fellBackOut,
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
    hiring,
    left,
    newJobs,
    ledger,
    savedCost,
    stillLooking,
    informal,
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
    market: { ...market, usual },
    whoSells: (sector: number): WhoSells | undefined => whoSells?.(sector),
    findWork,
    leaveOrWait,
    movePay,
    countWork,
    get levy() {
      return levy;
    },
    get rate() {
      return rate;
    },
    get supportInLonger() {
      return supportInLonger;
    },
    get paidOut() {
      return paidOut;
    },
    get effort() {
      return effort;
    },
    get taxPush() {
      return taxPush;
    },
  };
}

export type Labour = ReturnType<typeof beginLabour>;
