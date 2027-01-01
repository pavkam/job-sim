/**
 * The places of all kinds of business of a country through a run, and how many people work there: a part of the staff is there as long as
 * the doors are open, the rest follows what is sold. So where a tenth of the customers stay away, places work with fewer people at first,
 * and some close later with everybody in them. Read only under the new rules, and only for kinds whose facts a country has: the others
 * follow today's rule, and the run names them. See docs/model/closing.md.
 */
import type { Country, NoPlaces, RunBySize, RunPlaces, RunUnpaid, Taxonomy } from '../../contract';
import type { CareInRun } from './careBought';
import { closingLacks, closingOf, NOT_BY_SALES, splitHere, type ClosingAssumed } from './closingOf';
import { customersOfPlaces, type OwnMoved } from './customersOfPlaces';
import type { PlacesOfKind, Refills } from './hiringNow';
import { OWES_ON_BUILDINGS, sizesHere, type SizeEnds, type SizesHere } from './companySizes';
import { bySize } from './debtsBySize';
import { clamp } from './numbers';
import { unpaidOf, type OwedByKind, type Unpaid } from './leftUnpaid';
import { owedHere, type OwedHere } from './leftUnpaidHere';
import { beginTaken } from './takenPlaces';
import { lostInRun, owedToBanks } from './lostInRun';
import { lostToLenders } from './lostToLenders';
import {
  NoSuchPlaces,
  openPlacesOf,
  type OpenPlacesNow,
  type PlaceKind,
  type PlacesNews,
  type PlacesOf,
} from './openPlaces';
import type { Employed } from './ownWork';
import { beginContracts, type BusinessTerms, type LeaseTerms } from './placeContracts';
import type { Start } from './start';

/**
 * What theory leaves open, see docs/model/closing.md for where each comes from. A new place takes as long to build
 * as other capital.
 */
export const CLOSING_ASSUMED: Omit<ClosingAssumed, 'buildMonths'> = {
  smallestStaff: 0.4,
  newLuck: 0.2,
  lasts: 0.62,
};

export interface OpenDoorsSetup {
  readonly country: Country;
  readonly start: Pick<Start, 'sectors' | 'gdp'>;
  readonly taxonomy: Taxonomy;
  readonly months: number;
  readonly employed: Employed;
  /** Months until news about sales has reached what companies expect, the same that investment goes by. */
  readonly expectMonths: number;
  /** Months until most of a gap between the places there are and those that are needed has been closed. */
  readonly buildMonths: number;
  /** Child care: a part of a kind of business that has customers, and so doors, of its own. */
  readonly childCare?: CareInRun | undefined;
  /** Banks, and kinds whose accounts leave a place nothing, take staff back after a loss. Without it they wait for places that nobody builds. */
  readonly uncounted?: 'take staff back' | undefined;
  /** Small and large companies owe and close each in their own way (companySizes.ts). Only what lenders aren't paid is read from it. */
  readonly debtsBySize?: SizeEnds | undefined;
  /** Of a debt in a closed place, what lenders don't get back. */
  readonly contracts?: { readonly terms: BusinessTerms; readonly vacancy: number };
  readonly lostOfDebt: number;
  /** Other numbers for what theory leaves open, for proofs. */
  readonly assumed?: Partial<ClosingAssumed>;
}

/** Jobs of a kind more or fewer than the shock left there, as parts of those. */
export interface JobsMoved {
  /** With places that closed or opened, without the doors where people in new jobs stand. They go in the month in which the door closes. */
  readonly byDoors: number;
  /** Of those, the ones that places which opened this month need, less those that closed. Never below 0. */
  readonly byNewDoors: number;
  /** With what the open places sell. Companies take their time to let go and to hire. */
  readonly bySales: number;
}

export interface Served {
  readonly here: number;
  readonly each: number;
}

export interface OpenDoors {
  /**
   * Months in order. What each kind sells against the start, as companies saw it last month, and what the shock left of it: places that
   * went with what they made are out of the count, and their customers look for others.
   */
  step(
    month: number,
    sales: ArrayLike<number>,
    left: ArrayLike<number>,
    /** Of the staff that last month's new places of a kind need for the door, the part that wasn't found. Without it all were. */
    notFound?: (sector: number) => number,
    /**
     * What people in new jobs of the shock make in each kind, a part of what it made at the start. They work in normal places, with some of
     * them at the door, so for as many new places nobody else is needed there. Without it there are none.
     */
    newJobs?: ArrayLike<number>,
    /** Who left own work in a kind or began it. `sales` holds what newcomers sell. Without it nobody did. */
    own?: (sector: number) => OwnMoved,
  ): void;
  /** Undefined where today's rule holds. */
  jobsMoved(sector: number, month: number): JobsMoved | undefined;
  /** What the rule for hiring goes by where places of a kind are followed, with child care and the rest of its kind together. */
  placesOf(sector: number): PlacesOfKind | undefined;
  /** The part of the places of a kind that the shock left, and what each of them sells against the start. Undefined with child care in it. */
  served(sector: number, month: number): Served | undefined;
  /** Of a kind whose places nobody counts, whether it takes staff back after a loss. */
  refills(sector: number): Refills | undefined;
  /** Only businesses outside the property sector, whose debts do not also figure as office loans. */
  lostThisMonth(month: number, first: 'staff' | 'lenders'): number | undefined;
  /** For the run, up to a month that is done. */
  told(until: number): RunPlaces;
  /** Child care places that are open, against the start. Undefined where they aren't followed. */
  childCareOpen(until: number): Float64Array | undefined;
}

interface Here {
  readonly kinds: readonly (PlacesOf | undefined)[];
  /** What a place of each of them costs. */
  readonly costs: readonly (PlaceKind | undefined)[];
  readonly without: Readonly<Record<string, NoPlaces>>;
  readonly owed: OwedHere;
}
/** The places as they are at the start don't hang on what is drawn, so all runs of a country share them. */
const here = new WeakMap<OpenDoorsSetup['start'], Here>();

function placesHere({ country, start, taxonomy }: OpenDoorsSetup, assumed: ClosingAssumed): Here {
  const lacks = closingLacks(country, taxonomy);
  const without: Record<string, NoPlaces> = {};
  const costs = closingOf(country, start, taxonomy, assumed);
  const kinds = costs.map((kind, s) => {
    const { id } = taxonomy.sectors[s]!;
    if (!kind) {
      without[id] = {
        why: NOT_BY_SALES.includes(id) ? 'other' : lacks[id] ? 'facts' : 'accounts',
        missing: lacks[id] ?? [],
        partOfGdp: start.sectors.valueAdded[s]!,
      };
      return undefined;
    }
    try {
      return openPlacesOf(kind);
    } catch (error) {
      if (!(error instanceof NoSuchPlaces)) {
        throw error;
      }
      without[id] = { why: 'accounts', missing: [], partOfGdp: start.sectors.valueAdded[s]! };
      return undefined;
    }
  });
  const { gdp, sectors } = start;
  const split = splitHere(country, start, taxonomy, assumed.ownCapital);
  const owed = owedHere(
    country,
    costs,
    split.map(({ ofSales }, s) => sectors.sales[s]! * (1 - ofSales) * gdp),
    {
      gdp,
      smallestStaff: assumed.smallestStaff,
      complete: costs.every((kind, s) => kind ?? NOT_BY_SALES.includes(taxonomy.sectors[s]!.id)),
    },
  );
  return { kinds, costs: costs.map((kind, s) => kinds[s] && kind), without, owed };
}

/** Companies of one size in a kind of business: their places and what they owe. */
interface SizeOfKind {
  readonly places: PlacesOf;
  readonly owed: OwedByKind;
  readonly large: boolean;
}
interface BySize extends SizesHere {
  readonly sizes: readonly (readonly SizeOfKind[] | undefined)[];
}
const bySizeHere = new WeakMap<Here, Map<string, BySize>>();

function sizesOf({ country, taxonomy }: OpenDoorsSetup, found: Here, ends: SizeEnds): BySize {
  const known = bySizeHere.get(found) ?? new Map<string, BySize>();
  bySizeHere.set(found, known);
  const name = Object.values(ends).join();
  const before = known.get(name);
  if (before) {
    return before;
  }
  const here = sizesHere(country, taxonomy, found.costs, found.owed.kinds, ends);
  const sizes = here.kinds.map((own, s) => {
    const [kind, owed] = [found.costs[s], found.owed.kinds[s]];
    return (
      own &&
      kind &&
      owed &&
      bySize(kind, owed, own).map((one, k, { length }) => ({
        places: openPlacesOf(one.kind),
        owed: one.owed,
        large: k === length - 1 && own.smallSells < 1,
      }))
    );
  });
  const told = { ...here, sizes };
  known.set(name, told);
  return told;
}

/**
 * Who works in child care for an employer, a part of all people in social care, and what such places sell, a part of child care's sales.
 * Who works alone there earns against an employee what they do in all of social care: nobody has counted it for child care itself.
 */
function careStaff({ care, sector }: CareInRun, employed: Employed) {
  const [staff, sell] = [employed.ofKind[sector]!, employed.soldByPlaces[sector]!];
  /** What one who works alone sells, against one with an employer. */
  const each = staff < 1 && sell > 0 ? ((1 - sell) / (1 - staff)) * (staff / sell) : 1;
  return {
    staffed: Math.min(staff, care.jobs * (1 - care.alone)),
    sellHere: (1 - care.alone) / (1 - care.alone + care.alone * each),
  };
}

const WHO = [
  'closed',
  'runOn',
  'writtenDown',
  'staff',
  'landlord',
] as const satisfies readonly (keyof Unpaid)[];
/** The same kind with a part of its places. All places of a kind have the same costs for a dollar that they sell. */
const partOf = (kind: OwedByKind, part: number): OwedByKind => ({
  ...kind,
  sales: kind.sales * part,
  debts: kind.debts * part,
  staffPay: kind.staffPay * part,
});

const OF_LENDERS = ['closed', 'runOn', 'writtenDown'] as const;
const NOTHING: Unpaid = { closed: 0, runOn: 0, writtenDown: 0, staff: 0, landlord: 0 };

/** Prices and costs as at the start: what dearer staff or rent does to places comes with the prices by kind. */
const STEADY: Omit<PlacesNews, 'customers' | 'expected'> = {
  price: 1,
  dearer: { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 },
  setUp: 1,
};

/** What a month brings to places that share their customers. Parts of those at the start. */
interface MonthOfPlaces {
  readonly terms?: LeaseTerms | undefined;
  /** Places that the shock left, last month and now. */
  readonly before: number;
  readonly here: number;
  /** Customers of each place that is left, and all of them as they are expected to stay. */
  readonly each: number;
  readonly expected: number;
  /** Of the staff that last month's new places need for the door, the part that wasn't found. */
  readonly notFound: number;
  /** The customers whom people in new jobs serve. */
  readonly byNew: number;
}

/** Places of one sort through a run, and who stands at the doors of the new ones. */
function followPlaces(places: PlacesOf) {
  const run = places.begin();
  let leased0 = 0;
  let leased = 1;
  let open = 1;
  /** All new places that the last month built. */
  let built = 0;
  /** New places beyond those that closed that need somebody for the door, and all open ones but those where people in new jobs stand there. */
  let needs = 0;
  let others = 1;
  return {
    needs: () => needs,
    others: () => others,
    /** Leases that were there last month, against those at the start. */
    still: () => leased,
    step({ before, here, each, expected, notFound, byNew, terms }: MonthOfPlaces): OpenPlacesNow {
      const unstaffed = needs * notFound;
      const now = run.step({
        ...STEADY,
        ...(terms && {
          dearer: { ...STEADY.dearer, rent: terms.paying },
          asking: terms.asking,
          shortfall: terms.shortfall,
        }),
        customers: each * here,
        expected,
        gone: leased > unstaffed ? clamp((before - here) / (leased - unstaffed), 0, 1) : 0,
        unstaffed,
      });
      leased0 ||= now.leased + now.closed.taken;
      leased = now.leased / leased0;
      const stayed = before > 0 ? here / before : 0;
      // A door that was shut and opens again has its lease, and is no new place.
      const grew = clamp(now.open - (open - unstaffed) * stayed, 0, built);
      const othersBefore = (others - unstaffed) * stayed;
      others = now.open - clamp(now.open - here, 0, byNew);
      needs = clamp(others - othersBefore, 0, grew);
      built = now.opened;
      open = now.open;
      return now;
    },
  };
}
/** The same month, every month, as it is without a shock. */
const quietMonth = (places: PlacesOf): OpenPlacesNow =>
  places.begin().step({ ...STEADY, customers: 1, expected: 1 });

/** What nobody pays in all kinds together, month by month. */
function beginUnpaid({ lenders, staff }: OwedHere, months: number) {
  const values = WHO.map(() => new Float64Array(months + 1));
  const usual = WHO.map(() => new Float64Array(months + 1));
  return {
    /**
     * What one sort of places leaves unpaid in a month, and what it does in a month without a shock. `still`: of its leases at the start, the
     * part that is there. Who is gone fails no more, but pays no interest either that would cover the usual losses.
     */
    add(month: number, unpaid: Unpaid, quiet: Unpaid, still: number): void {
      WHO.forEach((who, k) => {
        values[k]![month]! += unpaid[who];
        usual[k]![month]! += quiet[who] * still;
      });
    },
    lostThisMonth(month: number, lost: number, byBanks: number): number {
      const due = (series: Float64Array[]) => ({
        closed: series[WHO.indexOf('closed')]![month]!,
        runOn: series[WHO.indexOf('runOn')]![month]!,
        writtenDown: series[WHO.indexOf('writtenDown')]![month]!,
        staff: 0,
        landlord: 0,
      });
      return lostToLenders(due(values), due(usual), { lost, byBanks }).banks;
    },
    told: (until: number): RunUnpaid => {
      const of = (who: (typeof WHO)[number]) => {
        const k = WHO.indexOf(who);
        return {
          values: values[k]!.slice(0, until + 1),
          normal: usual[k]![0]!,
          usual: usual[k]!.slice(0, until + 1),
        };
      };
      return {
        ...(lenders && {
          closed: of('closed'),
          runOn: of('runOn'),
          writtenDown: of('writtenDown'),
        }),
        ...(staff && { staff: of('staff') }),
        landlord: of('landlord'),
      };
    },
  };
}

/** Of what lenders aren't paid, the part of large companies, and which kinds stay of one size and why. */
function toldBySize(split: BySize, large: RunUnpaid): RunBySize {
  const { ratio, cut, lacks, kindsLack, cannotPay } = split;
  return {
    ...(ratio !== undefined && {
      large: Object.fromEntries(
        OF_LENDERS.flatMap(who => (large[who] ? [[who, large[who]] as const] : [])),
      ),
      ratio,
      cut,
    }),
    missing: lacks,
    missingByKind: kindsLack,
    cannotPay,
  };
}

export function beginOpenDoors(setup: OpenDoorsSetup): OpenDoors {
  const { start, taxonomy, months, employed, expectMonths, buildMonths } = setup;
  const assumed = { ...CLOSING_ASSUMED, buildMonths, ...setup.assumed };
  const found = (setup.assumed ? undefined : here.get(start)) ?? placesHere(setup, assumed);
  if (!setup.assumed) {
    here.set(start, found);
  }
  const { smallestStaff } = assumed;
  const { childCare } = setup;
  const split = setup.debtsBySize && sizesOf(setup, found, setup.debtsBySize);
  /** Places that share their customers. `staffed`: of all people in the kind, those who work there. `sellHere`: of what is sold, what they sell. */
  const unpaid = beginUnpaid(found.owed, months);
  const taken = found.owed.staff && found.owed.lenders ? beginTaken(setup.lostOfDebt) : undefined;
  const ofLarge = beginUnpaid(found.owed, months);
  const ofLandlords = beginUnpaid(found.owed, months);
  const byBanks = owedToBanks(setup.country);
  const contracts =
    setup.contracts &&
    beginContracts({
      ...setup.contracts,
      months,
      sectors: start.sectors,
      taxonomy,
      costs: found.costs,
      owed: found.owed,
      quiet: found.kinds.map(kind => kind && quietMonth(kind)),
      byPlaces: employed.soldByPlaces,
      lostOfDebt: setup.lostOfDebt,
    });
  const beginSort = (
    places: PlacesOf,
    owed: OwedByKind,
    staffed: number,
    sellHere: number,
    sizes: readonly SizeOfKind[] | undefined,
    onBuildings = false,
  ) => {
    /** Without lenders where debts go by the size of companies: doors, staff and rent stay with the kind as a whole. */
    const leavesOf = (now: OpenPlacesNow): Unpaid => {
      const all = unpaidOf(owed, now);
      return sizes ? { ...NOTHING, staff: all.staff, landlord: all.landlord } : all;
    };
    const followed = { places, owed, large: false, of: leavesOf };
    const [kind, ...ofSizes] = [
      followed,
      ...(sizes ?? []).map(one => ({
        ...one,
        of: (now: OpenPlacesNow): Unpaid => ({ ...unpaidOf(one.owed, now), staff: 0, landlord: 0 }),
      })),
    ].map(one => ({
      ...one,
      run: followPlaces(one.places),
      quiet: one.of(quietMonth(one.places)),
    }));
    const run = kind!.run;
    const add = (month: number, one: NonNullable<typeof kind>, own: Unpaid): void => {
      for (const sum of [
        unpaid,
        ...(one.large ? [ofLarge] : []),
        ...(onBuildings ? [ofLandlords] : []),
      ]) {
        sum.add(month, own, one.quiet, month === 0 ? 1 : one.run.still());
      }
    };
    for (const one of [kind!, ...ofSizes]) {
      add(0, one, one.quiet);
    }
    /** The part of the places at the start that the shock left, by month, and all places with a lease last month against the first. */
    const spared = new Float64Array(months + 1).fill(1);
    const open = new Float64Array(months + 1).fill(1);
    const sold = new Float64Array(months + 1).fill(1);
    /** All customers of these places as they are expected to stay, against the start. How many share them everybody sees at once. */
    let believed = 1;
    return {
      open,
      served: (month: number): Served => ({ here: spared[month]!, each: sold[month]! }),
      /** `byNew`: the customers whom people in new jobs serve, against those of all these places at the start. */
      step(
        month: number,
        sales: number,
        left: number,
        notFound: number,
        byNew: number,
        own: OwnMoved | undefined,
        terms: LeaseTerms | undefined,
      ): OpenPlacesNow {
        const { here, customers } = customersOfPlaces({ sales, left, sellHere, ...own });
        const each = here > 0 ? customers / here : 1;
        believed += (customers - believed) / expectMonths;
        const news = {
          terms,
          before: spared[month - 1]!,
          here,
          each,
          expected: here > 0 ? believed : 0,
          notFound,
          byNew,
        };
        const now = run.step(news);
        spared[month] = here;
        open[month] = now.open;
        sold[month] = each;
        add(month, kind!, kind!.of(now));
        // A kind split by size is settled by size only. Do not count the same claims twice.
        if (ofSizes.length === 0 && now.closed.taken > 0) {
          taken?.add(month, owed, now.takenLeave, onBuildings);
        }
        for (const one of ofSizes) {
          const size = one.run.step(news);
          add(month, one, one.of(size));
          if (size.closed.taken > 0) {
            taken?.add(month, one.owed, size.takenLeave, onBuildings);
          }
        }
        return now;
      },
      jobsMoved(month: number): JobsMoved {
        const here = spared[month]!;
        // Who works for themselves has no place that could close, and keeps the work.
        return {
          byDoors: here > 0 ? staffed * smallestStaff * (run.others() / here - 1) : 0,
          byNewDoors: here > 0 ? (staffed * smallestStaff * run.needs()) / here : 0,
          bySales: staffed * (1 - smallestStaff) * (sold[month]! - 1),
        };
      },
    };
  };
  /** Of the people in a kind, those in child care who have an employer, and of what child care sells, what such places sell. */
  const ofCare = childCare && careStaff(childCare, employed);
  /** Of what all places of its kind sell, the part of those for child care. */
  const careSells = childCare
    ? Math.min(
        1,
        (childCare.care.sales * ofCare!.sellHere) / employed.soldByPlaces[childCare.sector]!,
      )
    : 0;
  const sizesFor = (sector: number, part: number): SizeOfKind[] | undefined =>
    split?.sizes[sector]?.map(one => ({ ...one, owed: partOf(one.owed, part) }));
  const sorts = found.kinds.map(
    (places, s) =>
      places &&
      beginSort(
        places,
        partOf(found.owed.kinds[s]!, s === childCare?.sector ? 1 - careSells : 1),
        employed.ofKind[s]! - (s === childCare?.sector ? ofCare!.staffed : 0),
        employed.soldByPlaces[s]!,
        sizesFor(s, s === childCare?.sector ? 1 - careSells : 1),
        OWES_ON_BUILDINGS.includes(taxonomy.sectors[s]!.id),
      ),
  );
  const carePlaces = childCare && found.kinds[childCare.sector];
  const care =
    carePlaces &&
    beginSort(
      carePlaces,
      partOf(found.owed.kinds[childCare.sector]!, careSells),
      ofCare!.staffed,
      ofCare!.sellHere,
      sizesFor(childCare.sector, careSells),
    );
  return {
    step(month, sales, left, notFound = () => 0, newJobs, own) {
      sorts.forEach((sort, s) => {
        if (!sort) {
          return;
        }
        // Who works alone has no new job, so all of these serve customers of places. Child care has its part like the rest.
        const terms = contracts?.of(s, month);
        const byNew = newJobs ? newJobs[s]! / employed.soldByPlaces[s]! : 0;
        if (care && s === childCare.sector) {
          const { rest, places } = childCare.now();
          const began = own?.(s).started ?? 0;
          const others = sort.step(
            month,
            rest + began,
            left[s]!,
            notFound(s),
            byNew,
            own?.(s),
            terms,
          );
          const children = care.step(
            month,
            places + began,
            left[s]!,
            notFound(s),
            byNew,
            own?.(s),
            terms,
          );
          contracts?.record(s, others, 1 - careSells);
          contracts?.record(s, children, careSells);
          return;
        }
        const current = sort.step(month, sales[s]!, left[s]!, notFound(s), byNew, own?.(s), terms);
        contracts?.record(s, current);
      });
      contracts?.settle(month);
    },
    served: (sector, month) =>
      care && sector === childCare.sector ? undefined : sorts[sector]?.served(month),
    jobsMoved(sector, month) {
      const moved = sorts[sector]?.jobsMoved(month);
      if (!moved || !care || sector !== childCare.sector) {
        return moved;
      }
      const own = care.jobsMoved(month);
      return {
        byDoors: moved.byDoors + own.byDoors,
        byNewDoors: moved.byNewDoors + own.byNewDoors,
        bySales: moved.bySales + own.bySales,
      };
    },
    placesOf: sector =>
      sorts[sector] && {
        withDoors: smallestStaff,
        staffed: employed.ofKind[sector]!,
        sellHere: employed.soldByPlaces[sector]!,
      },
    refills: sector => {
      if (sorts[sector]) {
        return undefined;
      }
      if (taxonomy.sectors[sector]!.id === 'public_admin') {
        return 'by its budget';
      }
      // Where facts are missing nobody has decided what happens, so customers wait as before.
      return found.without[taxonomy.sectors[sector]!.id]?.why === 'facts'
        ? undefined
        : setup.uncounted && 'where it pays';
    },
    childCareOpen: until => care?.open.slice(0, until + 1),
    lostThisMonth(month, first) {
      if (typeof byBanks !== 'number' || !found.owed.lenders) {
        return undefined;
      }
      return (
        unpaid.lostThisMonth(month, setup.lostOfDebt, byBanks) -
        ofLandlords.lostThisMonth(month, setup.lostOfDebt, byBanks) +
        (taken?.lostNow(month, byBanks, first) ?? 0)
      );
    },
    told: until => ({
      ...(contracts && { contracts: contracts.told(until) }),
      lost: lostInRun(
        setup.country,
        { all: unpaid.told(until), landlords: ofLandlords.told(until) },
        setup.lostOfDebt,
        taken && (byBanks => taken.told(until, byBanks)),
      ),
      open: Object.fromEntries(
        taxonomy.sectors.flatMap(({ id }, s) =>
          sorts[s] ? [[id, sorts[s].open.slice(0, until + 1)] as const] : [],
        ),
      ),
      without: found.without,
      unpaid: {
        ...unpaid.told(until),
        ...(split && { bySize: toldBySize(split, ofLarge.told(until)) }),
      },
    }),
  };
}
