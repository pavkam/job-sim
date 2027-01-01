/** Output by kind of business: what is asked for, less what can't be made, and GDP and profits from it. */
import { takenOfSales } from './informal';
import type { Book } from './book';
import type { CareInRun } from './careBought';
import type { Goods } from './gapSeen';
import type { HiringNow } from './hiringNow';
import type { Industry, Made, SectorWork } from './industries';
import { BUYERS, EVERYONE, type PeopleNow, type Wanted } from './month';
import { clamp, sumOf } from './numbers';
import type { ByMaterial } from '../commodities';
import type { MaterialsNow } from './materials';
import type { Employed } from './ownWork';
import type { Start } from './start';
import { beyondNormal } from './staffing';
import type { StateStaff } from './stateStaff';
import { basicPartOf, splitTiers, type Tier, type TierSales } from './tiers';

import type { Markets } from './markets';

const GROUPS = 8;

export interface OutputSetup {
  readonly raw?: () => MaterialsNow;
  readonly rawOrders?: {
    readonly mining: number;
    readonly farming: number;
    note(orders: ByMaterial): void;
  };
  readonly markets?: Markets | undefined;
  readonly buysAbroad: () => number;
  readonly byCapital?: boolean;
  readonly start: Start;
  readonly sectors: Start['sectors'];
  readonly industries: readonly Industry[];
  readonly gdp0: number;
  /** Labour income of one worker by group, and jobs at the start. */
  readonly income: readonly number[];
  readonly jobs0: Float64Array;
  /**
   * The labour market's own arrays by group, read only: jobs lost to the shock, new jobs taken as people and as the pay they bring,
   * and jobs lost to sales.
   */
  readonly shock: Float64Array;
  readonly filled: Float64Array;
  readonly filledPay: Float64Array;
  readonly extraTime?: Float64Array;
  readonly lostToSales: Float64Array;
  /** Written here: sales of each sector against the start, and what each sector makes by month. */
  readonly sales: Float64Array;
  readonly sectorSales: readonly Float64Array[];
  readonly orders: readonly Float64Array[];
  readonly changes: readonly Float64Array[];
  /** Cheap and dear places where they are known. Written here: their sales by month, each against its own at the start. */
  readonly tiers: readonly Tier[];
  readonly tierSales: readonly { readonly basic: TierSales; readonly higher: TierSales }[];
  /** Written here: sales weighted by the people each dollar pays, what the jobs follow; sales where there are no tiers. */
  readonly jobSales: Float64Array;
  /**
   * Written here: what the shock left of each kind of business, as a part of the start: less only by the jobs whose output went with them.
   * Jobs whose work machines do leave it whole.
   */
  readonly left: Float64Array;
  /** Written here: what people in new jobs make in each kind of business, a part of what it made at the start. */
  readonly newJobs: Float64Array;
  /** New places open where customers wait (openDoors.ts). */
  readonly placesOpen: boolean;
  /** Household orders moved to industries that are cheaper to enter. Their value added sums to zero. */
  readonly shiftedOrders?: Float64Array | undefined;
  /** Sales weighted by people as in `jobSales`, by month, for what each sector makes. */
  readonly sectorJobSales: readonly Float64Array[];
  /** Under the rule for hiring: where those are whom companies hired or let go. Told here what the shock took of each kind. */
  readonly hiring?: HiringNow | undefined;
  /** Told here how much less the state buys. */
  readonly stateStaff: StateStaff;
  readonly outputKept: number;
  /** By kind of business and month: the share of its jobs at the start that went, where a real crisis tells it (Probe.lostFrom). */
  readonly lostFrom?: readonly ArrayLike<number>[] | undefined;
  /** Who has an employer: jobs go where people do. Without it each kind loses the same share of a group. */
  readonly employed?: Employed | undefined;
  /** By group and year: of the pay of the work machines took over, what the machines cost a year, AI and robots. */
  readonly machineCost: readonly Float64Array[];
  /** Of what companies pay for the machines, the part bought abroad. */
  readonly machinesImported: number;
  readonly statePay: number;
  readonly cheaperHiring: boolean;
  /** The state's answer is training: what it pays out, it buys from schools. */
  readonly buysTraining: boolean;
  /** For experiments only: the state buys this share of GDP at the start a year less in a month. */
  readonly stateCut: (month: number) => number;
  /** Child care follows who is at work (careBought.ts). Without it, what everybody spends on social care. */
  readonly childCare?: CareInRun | undefined;
}

export interface Output {
  /** `byMoney`: what companies gain on what they buy and sell abroad because the country's money is worth more. */
  step(
    month: number,
    wanted: Wanted,
    now: PeopleNow,
    book: Book,
    byMoney: (lost: number) => number,
  ): void;
  /** Pay that companies saved last month on what they still made, less what the machines cost them, dollars a year. */
  savedPay(): number;
  /** The same by kind of business. */
  savedBy(): Float64Array;
  /** Of what the state ordered last month, what could not be made or was destroyed, dollars a year. Nobody is paid for it. */
  undelivered(): number;
  /** What companies made last month against what they could make in normal times, a share of GDP at the start (gapOf). */
  gap(): number;
  /**
   * What was asked for last month against what the country's people make in normal times, a share of GDP at the start: below 0 people
   * are idle, whether machines stand ready for them or not, and above 0 more is asked for than they make. Whom the shock put out of work
   * isn't among them. `byHired` is what people make who were hired beyond the start because more was asked for: it is in neither.
   * `perPerson` is what one more person would make, 1 as one at the start. For the central bank under the new rules.
   */
  unmade(): Pick<
    Goods,
    'goods' | 'byHired' | 'byLetGo' | 'waiting' | 'hires' | 'perPerson' | 'fuller'
  > & {
    /** What companies sell less because buyers go to people who fell back on informal work, a share of GDP. */
    readonly informal: number;
  };
}

/**
 * People whose place stands empty for lack of customers and who work in a place that wasn't there at the start. Places taken beyond
 * those at the start go first to as many people as the shock put out of work; only what is left over was taken by people whose old
 * place still waits. Counted in both, one person would make two people's goods.
 */
export function movedOn(
  shock: ArrayLike<number>,
  filled: ArrayLike<number>,
  lostToSales: ArrayLike<number>,
): number {
  let free = 0;
  let taken = 0;
  let empty = 0;
  for (let g = 0; g < lostToSales.length; g++) {
    free += shock[g]!;
    taken += filled[g]! + Math.max(0, -lostToSales[g]!);
    empty += Math.max(0, lostToSales[g]!);
  }
  return Math.min(empty, Math.max(0, taken - free));
}

/**
 * What a kind of business makes against what it could make in normal times, below 0 where goods stay unsold. Its people could make
 * `people`, and its capital makes as much for each dollar as at the start, the same that investment goes by. What people could make
 * beyond that isn't unsold: nobody built for it. Nor is it a boom where more is made than the capital was built for: while people
 * are free, the same machines run longer. A boom is where more is made than people make in normal times.
 */
export const gapOf = (people: number, capital: number, made: number): number =>
  made > people ? made - people : Math.min(0, made - Math.min(people, capital));

export function beginOutput(setup: OutputSetup): Output {
  const { industries, outputKept } = setup;
  const output = new Float64Array(setup.sectors.count).fill(1);
  const potential = setup.markets && { available: output.slice(), usual: output.slice() };
  const at: SectorWork = { work: 0, missing: 0, extra: 0, grown: 0, perPerson: 1, lessDone: 0 };
  const made: Made = { output: 1, less: 0, more: 0, growth: 0, undone: 0 };
  const state = {
    savedPay: 0,
    undelivered: 0,
    machines: 0,
    gap: 0,
    unmade: {
      goods: 0,
      byHired: 0,
      byLetGo: 0,
      waiting: 0,
      hires: setup.hiring !== undefined,
      perPerson: 1,
      fuller: 0,
      informal: 0,
    },
  };
  const { rawOrders } = setup;
  const eaten =
    rawOrders && rawOrders.farming >= 0
      ? setup.sectors.behind(setup.sectors.household)[rawOrders.farming]!
      : 0;
  let food = 0;
  const savedBy = new Float64Array(setup.sectors.count);
  /** For each kind of business, its place in setup.tiers, where it has tiers. */
  const tierAt = new Map(setup.tiers.map(({ sector }, t) => [sector, t]));

  // What is made here less for a dollar less of what everyone buys: buyers who go to people in informal work take that from
  // companies. What those sell or work with they still buy there, so it is what companies make themselves that is missing.
  const madeHere = sumOf(
    Array.from(setup.start.byBuyer[EVERYONE]!, (part, s) => part * setup.sectors.valueAdded[s]!),
  );

  const { lostFrom, sectors, employed, hiring } = setup;
  const atWork0 = sumOf(setup.jobs0);
  const goneOfGroup = new Float64Array(GROUPS);
  /** Share of each group's jobs at the start that went, by what its kinds of business lost. */
  const wentFrom = new Float64Array(GROUPS);
  /** How much more of a group's lost jobs this kind of business lost than its share of them. 1 where nobody says where they went. */
  const fromHere = (s: number, g: number, month: number): number =>
    lostFrom && wentFrom[g]! > 0
      ? lostFrom[s]![month]! / wentFrom[g]!
      : (employed?.takesMore(s, g) ?? 1);

  function step(
    month: number,
    wanted: Wanted,
    now: PeopleNow,
    book: Book,
    byMoney: (lost: number) => number,
  ): void {
    lostFrom?.forEach((gone, s) => {
      for (let g = 0; g < GROUPS; g++) {
        wentFrom[g] = s === 0 ? 0 : wentFrom[g]!;
        if (setup.jobs0[g]! > 0) {
          wentFrom[g]! += (sectors.jobs[s * GROUPS + g]! * gone[month]!) / setup.jobs0[g]!;
        }
      }
    });
    setup.changes.forEach((line, b) => {
      line[month] = wanted.byBuyer[b]!;
    });
    const toInformal = madeHere > 0 ? wanted.informalNet / (setup.gdp0 * madeHere) : 0;
    const { byJobless, byPay, byHomes, byPolicy, byRate, wantedSpending } = wanted;
    const { bySales, byBanks, byTax, lostAbroad, byRateInvesting, byHomesNew, byHomesRepair } =
      wanted;
    const { byPrices, byDebts } = wanted;
    const border = setup.markets?.border;
    const absent = border?.order(month, 1 - lostAbroad, setup.buysAbroad()) ?? 0;
    // Goods made here instead of bought abroad are those that cross borders, so they are taken to be of the kinds sold abroad.
    const instead0 = setup.start.exports > 0 ? wanted.replaced / setup.start.exports : 0;
    let saved = 0;
    let machines = 0;
    const { gdp, investment } = setup.start;
    const invested = setup.sectors.invested * gdp;
    const investmentMove =
      invested > 0
        ? (byBanks - wanted.byBanksHomes + bySales + byTax + byRateInvesting) / invested
        : 0;
    // Per dollar a year: new homes with what banks lend less for them, and repairs.
    const homesNewMove = (byHomesNew + wanted.byBanksHomes) / gdp;
    const homesRepairMove = byHomesRepair / gdp;
    const homes = byHomesNew + byHomesRepair;
    const year = Math.floor((month - 1) / 12);
    const machineCostNow = setup.machineCost.map(
      cost => cost[Math.min(year, cost.length - 1)] ?? 0,
    );
    let demandGdp = 0;
    // Per dollar a year of what the state buys at the start, in the mix of what it buys.
    const stateCut = setup.stateCut(month);
    const stateMove = setup.sectors.stateBuys > 0 ? -stateCut / setup.sectors.stateBuys : 0;
    setup.stateStaff.cut(month, -stateMove);
    const training = setup.buysTraining ? now.paidOut : 0;
    let capacityLost = 0;
    let capacityAdded = 0;
    let capacityGrown = 0;
    let capacityRebuilt = 0;
    let capacityUndone = 0;
    // What could be made beyond what is sold, and what the empty places could make, as shares of GDP.
    let spare = 0;
    let inEmptyPlaces = 0;
    /** The same with what one person makes now, as the bank counts all who are idle (gapSeen.ts). */
    let byLetGo = 0;
    let emptyPlaces = 0;
    for (let g = 0; g < GROUPS; g++) {
      emptyPlaces += Math.max(0, setup.lostToSales[g]!);
    }
    let shortage = 0;
    let gap = 0;
    let unmade = 0;
    let perPerson = 0;
    /** What people hired for customers make beyond as many in new places, and those let go beyond as many in places that shut. */
    let fuller = 0;
    /** What the machines cost that come along with people hired for customers. No pay is saved on them, so no price falls for them. */
    let machinesMore = 0;
    at.lessDone = now.lessDone;
    // How many per cent households want to spend less than at the start: buyers move to cheap places as they do.
    const below =
      setup.start.consumption > 0 ? (-100 * wanted.wantedSpending) / setup.start.consumption : 0;
    /** What is asked for in a kind of business against the start: of all, of households, and of those who sell without a company. */
    const askedOf = (s: number) => {
      // Each buyer cuts its own way: extras first.
      let bought = setup.shiftedOrders
        ? setup.shiftedOrders[s]! * Math.max(0, 1 + wanted.wantedSpending / setup.start.consumption)
        : 0;
      for (let b = 0; b < BUYERS; b++) {
        bought += wanted.byBuyer[b]! * setup.start.byBuyer[b]![s]!;
      }
      const instead = wanted.informalNetIn
        ? -takenOfSales(wanted.informalNetIn[s]!, setup.gdp0 * setup.sectors.valueAdded[s]!)
        : -toInformal * setup.start.byBuyer[EVERYONE]![s]!;
      bought += instead;
      const move =
        bought +
        investmentMove * setup.sectors.byInvestment[s]! +
        (setup.sectors.building[0]! > 0
          ? (homesNewMove / setup.sectors.building[0]!) * setup.sectors.byHomesNew[s]!
          : 0) +
        (setup.sectors.building[1]! > 0
          ? (homesRepairMove / setup.sectors.building[1]!) * setup.sectors.byHomesRepair[s]!
          : 0) -
        (lostAbroad - instead0) * setup.sectors.byExports[s]! +
        stateMove * setup.sectors.byState[s]! +
        (training / setup.gdp0) * setup.sectors.byTraining[s]! +
        (wanted.health / setup.gdp0) * sectors.byHealth[s]! +
        (wanted.policing / setup.gdp0) * sectors.byPolicing[s]!;
      const value = gdp * setup.sectors.valueAdded[s]!;
      const gone = border && value > 0 ? border.records[s]!.away[month]! / value : 0;
      return { move: move - gone, bought, instead };
    };
    const inCare = setup.childCare && askedOf(setup.childCare.sector);
    const care =
      inCare &&
      setup.childCare?.step(month, {
        atWork: (sumOf(now.atWork) + sumOf(now.hiredByState)) / atWork0,
        sold: Math.max(0, 1 + inCare.move),
        byHouseholds: inCare.bought,
        byState: stateMove,
      });
    for (let s = 0; s < setup.sectors.count; s++) {
      const asked = askedOf(s);
      const { instead } = asked;
      // What families spend on other things because a child is at home, they buy like the rest.
      const besides = care?.others[s] ?? 0;
      const [move, bought] = care
        ? [asked.move + besides, asked.bought + besides]
        : [asked.move, asked.bought];
      const ofCare = s === setup.childCare?.sector ? care : undefined;
      if (s === rawOrders?.farming) {
        food = eaten > 0 ? clamp(-bought / eaten, -1, 1) : 0;
      }
      setup.sales[s] = ofCare?.sales ?? Math.max(0, 1 + move);
      setup.orders[s]![month] = setup.sales[s]!;
      const t = tierAt.get(s) ?? -1;
      const tier = setup.tiers[t];
      if (tier) {
        const { basic, higher } = setup.tierSales[t]!;
        const [basic0, higher0] = [tier.basic0, 1 - tier.basic0];
        // At cheap and expensive places alike, as nobody has measured which of them lose more to informal sellers.
        let basicOfHomes = instead * tier.basic0;
        basic.toInformal[month] = instead;
        higher.toInformal[month] = instead;
        for (let b = 0; b < BUYERS; b++) {
          const part = wanted.byBuyer[b]! * setup.start.byBuyer[b]![s]!;
          const cheap =
            part *
            (tier.byBudget ? basicPartOf(tier.basic0, setup.start.eatingOutTilt[b]!) : tier.basic0);
          basicOfHomes += cheap;
          basic.by[b]![month] = cheap / basic0;
          higher.by[b]![month] = (part - cheap) / higher0;
        }
        const split = splitTiers(tier, move, bought, basicOfHomes, below);
        setup.jobSales[s] = split.forJobs;
        basic.values[month] = split.basic / basic0;
        basic.moved[month] = split.moved / basic0;
        higher.values[month] = split.higher / higher0;
        higher.moved[month] = -split.moved / higher0;
      } else {
        setup.jobSales[s] = ofCare?.jobSales ?? setup.sales[s]!;
      }
      let work = 0;
      let missing = 0;
      const machinesBefore = machines;
      let extra = 0;
      let grown = 0;
      let empty = 0;
      /** The same for all who came or went because of customers, with those whom doors brought along. */
      let staffMoved = 0;
      for (let g = 0; g < GROUPS; g++) {
        const value = setup.sectors.jobs[s * GROUPS + g]! * setup.sectors.pay[s * GROUPS + g]!;
        work += value;
        goneOfGroup[g] = 0;
        if (setup.jobs0[g]! > 0) {
          const gone = setup.shock[g]! * fromHere(s, g, month);
          goneOfGroup[g] = gone / setup.jobs0[g]!;
          missing += (value * gone) / setup.jobs0[g]!;
          // The machines cost what the work they took over paid, by the part of it they do, never more than all of it.
          machines +=
            (Math.min(1, outputKept) * value * gone * machineCostNow[g]!) / setup.jobs0[g]!;
          // New jobs come where the group's employees are, as lost ones go there.
          extra +=
            (value *
              (setup.filledPay[g]! + (setup.extraTime?.[g] ?? 0)) *
              (employed?.takesMore(s, g) ?? 1)) /
            setup.jobs0[g]!;
          // Below zero, more people came back than had left: companies grow because they sell more. Hiring because pay fell
          // adds nothing, those people stand in for machines.
          if (hiring) {
            const each = setup.sectors.pay[s * GROUPS + g]! * hiring.against(s);
            const here = hiring.serving[s * GROUPS + g]! * each;
            grown += Math.max(0, here);
            empty += Math.max(0, -here);
            staffMoved += hiring.staff[s * GROUPS + g]! * each;
          } else {
            grown +=
              (value * Math.max(0, -setup.lostToSales[g]!) * (employed?.takesMore(s, g) ?? 1)) /
              setup.jobs0[g]!;
            empty +=
              (value * Math.max(0, setup.lostToSales[g]!) * (employed?.takesMore(s, g) ?? 1)) /
              setup.jobs0[g]!;
          }
        }
      }
      at.work = work;
      at.missing = missing;
      at.extra = extra;
      setup.newJobs[s] = work > 0 ? extra / work : 0;
      at.grown = grown;
      // Pay of the jobs gone to the shock whose work is still done: what it costs less to make what is sold.
      saved += outputKept * missing;
      savedBy[s] = outputKept * missing - (machines - machinesBefore);
      const byMachinesHere = machines - machinesBefore;
      if (hiring && work > 0) {
        const doneByMachines = Math.min(1, outputKept) * missing;
        hiring.took(s, {
          lost: missing / work,
          ofGroup: goneOfGroup,
          machineCost: doneByMachines > 0 ? byMachinesHere / doneByMachines : 0,
          newJobs: setup.newJobs[s]!,
        });
      }
      const staffing = hiring?.staffing(s);
      at.perPerson = staffing?.makes(1) ?? 1;
      industries[s]!.make(setup.sales[s]!, at, outputKept, made);
      machinesMore += staffing ? (made.growth * byMachinesHere) / staffing.canMake : 0;
      const { byPeople } = industries[s]!;
      // In a normal year a kind needs its part of the staff for the doors, whoever is idle now.
      const inNewPlace = staffing?.onAverage ?? 1;
      perPerson += setup.sectors.valueAdded[s]! * byPeople * inNewPlace;
      if (inNewPlace < at.perPerson && work > 0) {
        fuller +=
          (setup.sectors.valueAdded[s]! *
            byPeople *
            beyondNormal(
              { onAverage: inNewPlace, each: at.perPerson },
              { serving: grown - empty, all: staffMoved },
            )) /
          work;
      }
      const { less, more, growth, undone } = made;
      // What is left of its places, for those who work there: a home that stands serves no customer of an agent.
      setup.left[s] = 1 - less / byPeople;
      output[s] = made.output;
      demandGdp += setup.sectors.valueAdded[s]! * (setup.sales[s]! - 1);
      shortage += setup.sectors.valueAdded[s]! * (setup.sales[s]! - output[s]!);
      capacityLost += setup.sectors.valueAdded[s]! * less;
      capacityAdded += setup.sectors.valueAdded[s]! * more;
      capacityGrown += setup.sectors.valueAdded[s]! * growth;
      capacityUndone += setup.sectors.valueAdded[s]! * undone;
      // People hired beyond the start because sales rose make more this month, but that is the boom itself and not what companies can
      // make in normal times. Were they counted, nothing could stand above it, and the bank would only ever cut.
      // But where new places open in place of those that the shock took, what they make up to that loss is normal again.
      const rebuilt = setup.placesOpen ? Math.min(less, growth) : 0;
      capacityRebuilt += setup.sectors.valueAdded[s]! * rebuilt;
      const people = 1 - less + rebuilt + more - undone;
      if (potential) {
        potential.available[s] = Math.max(0, 1 - less + growth + more - undone);
        potential.usual[s] = people;
      }
      gap += setup.sectors.valueAdded[s]! * gapOf(people, wanted.capital[s]!, output[s]!);
      unmade += setup.sectors.valueAdded[s]! * (setup.sales[s]! - people);
      spare +=
        setup.sectors.valueAdded[s]! * Math.max(0, 1 - less + more + growth - undone - output[s]!);
      const emptyHere = work > 0 ? (setup.sectors.valueAdded[s]! * byPeople * empty) / work : 0;
      inEmptyPlaces += emptyHere;
      byLetGo += emptyHere * at.perPerson;
      setup.sectorSales[s]![month] = output[s]!;
      setup.sectorJobSales[s]![month] =
        setup.sales[s]! > 0 ? (output[s]! * setup.jobSales[s]!) / setup.sales[s]! : output[s]!;
    }
    // Who moved on can't also fill the old place. Only places without customers are empty, so what is made doesn't change.
    const stateBuysLess = care ? stateCut + care.stateKeeps : stateCut;
    const government =
      setup.start.state - stateBuysLess * setup.gdp0 + training + wanted.health + wanted.policing;
    const household = Math.max(0, setup.start.consumption + wantedSpending);
    const capital = Math.max(0, investment + homes + bySales + byBanks + byTax + byRateInvesting);
    const exportOrders = setup.start.exports * (1 - lostAbroad);
    // Keep the orders at the regular price in sales and jobSales. These are the customers
    // who would return if a place opened or hired one more person.
    const sale =
      potential &&
      setup.markets?.clear(month, setup.sales, potential.available, {
        households: household,
        investors: capital,
        state: Math.max(0, government),
        abroad: Math.max(0, exportOrders - absent),
      });
    if (sale && potential) {
      for (let s = 0; s < sectors.count; s++) {
        const share = sectors.valueAdded[s]!;
        if (!(share > 0)) {
          continue;
        }
        const regular = setup.sales[s]!;
        const actual = sale.wanted[s]! / (share * gdp);
        const before = output[s]!;
        const after = Math.min(actual, potential.available[s]!);
        const change = share * (actual - regular);
        demandGdp += change;
        unmade += change;
        shortage += change - share * (after - before);
        spare += share * (before - after);
        const normal = potential.usual[s]!;
        gap +=
          share *
          (gapOf(normal, wanted.capital[s]!, after) - gapOf(normal, wanted.capital[s]!, before));
        output[s] = after;
        setup.sectorSales[s]![month] = after;
        setup.sectorJobSales[s]![month] =
          regular > 0 ? (after * setup.jobSales[s]!) / regular : after;
      }
      shortage = Math.max(0, shortage);
      spare = Math.max(0, spare);
    }
    const replacement = setup.markets?.replace(
      month,
      exportOrders - absent + (sale?.volume.abroad ?? 0),
      sale,
    );
    if (replacement) {
      // The buyer gets the order from an exporter here or a seller abroad. Neither adds
      // output here. Only the unmet orders left after both can be seen as queues.
      const less = Math.min(shortage, replacement.replaced / gdp);
      shortage -= less;
      demandGdp -= less;
      unmade -= less;
    }
    const moved =
      emptyPlaces > 0
        ? Math.min(
            spare / (1 - now.lessDone),
            (inEmptyPlaces * movedOn(setup.shock, setup.filled, setup.lostToSales)) / emptyPlaces,
          )
        : 0;
    book.add('capacity', month, {
      lost: -capacityLost * setup.gdp0,
      created: capacityAdded * setup.gdp0,
      grown: capacityGrown * setup.gdp0,
      moved: -moved * setup.gdp0,
      // Nor does an empty place leave anything undone out of worry.
      worry: -(capacityUndone - now.lessDone * moved) * setup.gdp0,
    });
    // What can't be made or is destroyed is missing for all buyers, in proportion to what they still want.
    const forHomes = Math.max(0, household + (sale?.volume.households ?? 0));
    const forInvestment = Math.max(0, capital + (sale?.volume.investors ?? 0));
    // What the machines cost is no saving: it is paid to those who make and run them, at home or abroad.
    if (rawOrders) {
      // Mines sell inputs to the rest. Counting their own response here
      // would make the price fall a second time for the same lost orders.
      const other = 1 - (setup.sectors.valueAdded[rawOrders.mining] ?? 0);
      const lost = setup.sectors.valueAdded.reduce(
        (sum, part, s) => (s === rawOrders.mining ? sum : sum + part * (1 - output[s]!)),
        0,
      );
      const less = other > 0 ? lost / other : 0;
      rawOrders.note({ fuel: less, metals: less, food });
    }
    state.gap = gap;
    state.unmade = {
      goods: unmade,
      byHired: capacityGrown - capacityRebuilt,
      byLetGo,
      waiting: shortage,
      hires: hiring !== undefined,
      perPerson: hiring || industries.some(({ byPeople }) => byPeople < 1) ? perPerson : 1,
      fuller,
      informal: wanted.informalNet / setup.gdp0,
    };
    state.savedPay = saved - machines;
    state.machines = machines;
    const forState = government + (sale?.volume.state ?? 0);
    const lostExports = border?.lostExports[month] ?? 0;
    const forExports = exportOrders + (sale?.volume.abroad ?? 0) - lostExports;
    const buyers = Math.max(1, forHomes + forInvestment + forState + forExports);
    const missingGoods = Math.min(buyers, shortage * setup.gdp0);
    // Less damage than usual lets suppliers fill outstanding orders, never sell more than was ordered.
    const atRisk = book.change('unrestCost', month);
    const damage = Math.max(
      -missingGoods,
      Math.min(atRisk, Math.max(0, Math.min(buyers, setup.gdp0 * (1 + demandGdp)) - missingGoods)),
    );
    if (damage !== atRisk) {
      // The cost shown is the output actually lost. Preserve the change in risk separately.
      const chance = book.part('unrestCost', 'chance', month);
      book.add('unrestCost', month, { chance, orders: damage - chance });
    }
    book.add('consumption', month, {
      market: sale?.volume.households ?? 0,
      jobless: byJobless,
      pay: byPay,
      owners: wanted.byOwners,
      ownersAbroad: wanted.byOwnersAbroad,
      profitsAbroad: wanted.byProfitsAbroad,
      interest: wanted.byInterest,
      theft: wanted.byTheft,
      homes: byHomes,
      homeTax: wanted.byHomeTax ?? 0,
      shop: wanted.byShop ?? 0,
      rents: wanted.byRents,
      policy: byPolicy,
      rate: byRate,
      worry: wanted.byWorry,
      prices: byPrices,
      debts: byDebts,
      benefits: wanted.byBenefits,
      owned: wanted.byOwned,
      shortage: (-missingGoods * forHomes) / buyers,
      unrest: (-damage * forHomes) / buyers,
    });
    book.add('investment', month, {
      market: sale?.volume.investors ?? 0,
      sales: bySales,
      homes: homes - (wanted.buildByValue ?? 0),
      newHomes: wanted.buildByValue ?? 0,
      credit: setup.byCapital ? 0 : byBanks,
      capital: setup.byCapital ? byBanks : 0,
      policy: byTax,
      rate: byRateInvesting,
      shortage: (-missingGoods * forInvestment) / buyers,
      unrest: (-damage * forInvestment) / buyers,
    });
    // GDP is what is made. The same change by who buys it, so that each part is the number shown elsewhere.
    const notDelivered = (missingGoods + damage) / buyers;
    // A cut in orders has already saved the entire amount. Only additional purchases can fall short.
    // Damage can also destroy priced goods. Return the extra money for that part to its buyer.
    const filled =
      damage > 0 && buyers > missingGoods ? Math.max(0, 1 - damage / (buyers - missingGoods)) : 1;
    if (sale && setup.markets) {
      setup.markets.settle(month, sale, filled, book.series.consumption.values[month]!);
      const own = setup.markets.selfEmployed[month]!;
      book.creditSale('labourIncome', month, own);
      const people = sumOf(now.atWork) + sumOf(now.hiredByState);
      book.creditSale('averagePay', month, people > 0 ? (own * setup.start.payPart) / people : 0);
    }
    if (setup.markets) {
      // These orders never entered pull. Only exports delivered and paid for reach the foreign account.
      setup.markets.trade[month] =
        forExports * (1 - notDelivered) -
        exportOrders +
        setup.markets.buyers.abroad[month]! -
        (border?.extraImports[month] ?? 0) -
        (border?.premium[month] ?? 0);
    }
    state.undelivered =
      notDelivered * (forState - wanted.health - Math.max(0, wanted.policing)) +
      (sale?.paid.state ?? 0) * (1 - filled);
    book.add('healthCost', month, { ill: wanted.health, missing: -notDelivered * wanted.health });
    book.add('policingCost', month, {
      crime: wanted.policing,
      missing: -notDelivered * Math.max(0, wanted.policing),
    });
    const byBuyer = {
      consumption: book.change('consumption', month),
      investment: book.change('investment', month),
      abroad: -setup.start.exports * lostAbroad + (sale?.volume.abroad ?? 0) - lostExports,
      state: -stateBuysLess * setup.gdp0 + (sale?.volume.state ?? 0),
      health: wanted.health,
      policing: wanted.policing,
      missing: -notDelivered * (forState + forExports),
    };
    // What the state makes with the people it hired.
    const madeForState = sumOf(now.hiredByState) * setup.statePay;
    book.add('gdp', month, {
      ...byBuyer,
      imports:
        demandGdp * setup.gdp0 +
        wanted.informalNet -
        missingGoods -
        damage -
        training -
        sumOf(Object.values(byBuyer)),
      policy: madeForState,
      training,
      machines: -setup.machinesImported * (machines + machinesMore),
    });
    const materials = setup.raw?.();
    book.add('profits', month, {
      makers: 0 - (materials?.makersLose ?? 0),
      materials: materials?.usersSave ?? 0,
      // The rest of the price payment was earned by people who work for themselves.
      market: setup.markets?.companies[month] ?? 0,
      sales: book.change('gdp', month) - madeForState - wanted.informalNet,
      pay:
        madeForState +
        wanted.informalNet -
        book.change('labourIncome', month) +
        (setup.markets?.selfEmployed[month] ?? 0),
      policy: setup.cheaperHiring ? now.paidOut : 0,
      theft: -now.stolen,
      // Nobody here made it, so it isn't in GDP: it comes from those abroad.
      moneys: byMoney(lostExports),
    });
  }

  return {
    step,
    savedPay: () => state.savedPay,
    undelivered: () => state.undelivered,
    savedBy: () => savedBy,
    gap: () => state.gap,
    unmade: () => state.unmade,
  };
}
