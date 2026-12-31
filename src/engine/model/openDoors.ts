/**
 * The places of all kinds of business of a country through a run, and how many people work there: a part of the staff is there as long as
 * the doors are open, the rest follows what is sold. So where a tenth of the customers stay away, places work with fewer people at first,
 * and some close later with everybody in them. Read only under the new rules, and only for kinds whose facts a country has: the others
 * follow today's rule, and the run names them. See docs/model/closing.md.
 */
import type { Country, NoPlaces, RunPlaces, RunUnpaid, Taxonomy } from '../../contract';
import type { CareInRun } from './careBought';
import { closingLacks, closingOf, NOT_BY_SALES, splitHere, type ClosingAssumed } from './closingOf';
import { clamp } from './numbers';
import { unpaidOf, type OwedByKind, type Unpaid } from './leftUnpaid';
import { owedHere, type OwedHere } from './leftUnpaidHere';
import { NoSuchPlaces, openPlacesOf, type PlacesNews, type PlacesOf } from './openPlaces';
import type { Employed } from './ownWork';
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
  /** Other numbers for what theory leaves open, for proofs. */
  readonly assumed?: Partial<ClosingAssumed>;
}

/** Jobs of a kind more or fewer than the shock left there, as parts of those. */
export interface JobsMoved {
  /** With places that closed or opened. They go in the month in which the door closes. */
  readonly byDoors: number;
  /** With what the open places sell. Companies take their time to let go and to hire. */
  readonly bySales: number;
}

export interface OpenDoors {
  /**
   * Months in order. What each kind sells against the start, as companies saw it last month, and what the shock left of it: places that
   * went with what they made are out of the count, and their customers look for others.
   */
  step(month: number, sales: ArrayLike<number>, left: ArrayLike<number>): void;
  /** Undefined where today's rule holds. */
  jobsMoved(sector: number, month: number): JobsMoved | undefined;
  /** For the run, up to a month that is done. */
  told(until: number): RunPlaces;
  /** Child care places that are open, against the start. Undefined where they aren't followed. */
  childCareOpen(until: number): Float64Array | undefined;
}

interface Here {
  readonly kinds: readonly (PlacesOf | undefined)[];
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
      };
      return undefined;
    }
    try {
      return openPlacesOf(kind);
    } catch (error) {
      if (!(error instanceof NoSuchPlaces)) {
        throw error;
      }
      without[id] = { why: 'accounts', missing: [] };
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
  return { kinds, without, owed };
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

/** What nobody pays in all kinds together, month by month. */
function beginUnpaid({ lenders, staff }: OwedHere, months: number) {
  const values = WHO.map(() => new Float64Array(months + 1));
  const normal = WHO.map(() => 0);
  return {
    /** Another sort of places, and what it leaves unpaid in a month without a shock, which month 0 shows too. */
    adds(unpaid: Unpaid): void {
      WHO.forEach((who, k) => {
        normal[k]! += unpaid[who];
        values[k]![0]! += unpaid[who];
      });
    },
    step(month: number, unpaid: Unpaid): void {
      WHO.forEach((who, k) => (values[k]![month]! += unpaid[who]));
    },
    told: (until: number): RunUnpaid => {
      const of = (who: (typeof WHO)[number]) => {
        const k = WHO.indexOf(who);
        return { values: values[k]!.slice(0, until + 1), normal: normal[k]! };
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

export function beginOpenDoors(setup: OpenDoorsSetup): OpenDoors {
  const { start, taxonomy, months, employed, expectMonths, buildMonths } = setup;
  const assumed = { ...CLOSING_ASSUMED, buildMonths, ...setup.assumed };
  const found = (setup.assumed ? undefined : here.get(start)) ?? placesHere(setup, assumed);
  if (!setup.assumed) {
    here.set(start, found);
  }
  const { smallestStaff } = assumed;
  const { childCare } = setup;
  // Prices and costs as at the start: what dearer staff or rent does to places comes with the prices by kind.
  const steady: Omit<PlacesNews, 'customers' | 'expected'> = {
    price: 1,
    dearer: { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 },
    setUp: 1,
  };
  /** Places that share their customers. `staffed`: of all people in the kind, those who work there. `sellHere`: of what is sold, what they sell. */
  const unpaid = beginUnpaid(found.owed, months);
  const beginSort = (places: PlacesOf, owed: OwedByKind, staffed: number, sellHere: number) => {
    const run = places.begin();
    unpaid.adds(unpaidOf(owed, places.begin().step({ ...steady, customers: 1, expected: 1 })));
    /** The part of the places at the start that the shock left, by month, and all places with a lease last month against the first. */
    const spared = new Float64Array(months + 1).fill(1);
    const open = new Float64Array(months + 1).fill(1);
    const sold = new Float64Array(months + 1).fill(1);
    /** Customers for each place that the shock left, against the start: as they are expected to stay. */
    let expected = 1;
    let leased0 = 0;
    let leased = 1;
    return {
      open,
      step(month: number, sales: number, left: number): void {
        // Who works alone has no place that could be taken, so all that went came from the others. Nor do they work longer than at the
        // start, so all customers beyond that go to the places.
        const here = sellHere > 0 ? Math.max(0, 1 - (1 - left) / sellHere) : 1;
        const alone = left > 0 ? Math.min(1, sales / left) : 1;
        const customers = sellHere > 0 ? Math.max(0, sales - (1 - sellHere) * alone) / sellHere : 1;
        const each = here > 0 ? customers / here : 1;
        expected += (each - expected) / expectMonths;
        const now = run.step({
          ...steady,
          customers: each * here,
          expected: expected * here,
          gone: clamp((spared[month - 1]! - here) / leased, 0, 1),
        });
        leased0 ||= now.leased + now.closed.taken;
        leased = now.leased / leased0;
        spared[month] = here;
        open[month] = now.open;
        sold[month] = each;
        unpaid.step(month, unpaidOf(owed, now));
      },
      jobsMoved(month: number): JobsMoved {
        const here = spared[month]!;
        // Who works for themselves has no place that could close, and keeps the work.
        return {
          byDoors: here > 0 ? staffed * smallestStaff * (open[month]! / here - 1) : 0,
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
  const sorts = found.kinds.map(
    (places, s) =>
      places &&
      beginSort(
        places,
        partOf(found.owed.kinds[s]!, s === childCare?.sector ? 1 - careSells : 1),
        employed.ofKind[s]! - (s === childCare?.sector ? ofCare!.staffed : 0),
        employed.soldByPlaces[s]!,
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
    );
  return {
    step(month, sales, left) {
      sorts.forEach((sort, s) => {
        if (!sort) {
          return;
        }
        if (care && s === childCare.sector) {
          const { rest, places } = childCare.now();
          sort.step(month, rest, left[s]!);
          care.step(month, places, left[s]!);
          return;
        }
        sort.step(month, sales[s]!, left[s]!);
      });
    },
    jobsMoved(sector, month) {
      const moved = sorts[sector]?.jobsMoved(month);
      if (!moved || !care || sector !== childCare.sector) {
        return moved;
      }
      const own = care.jobsMoved(month);
      return { byDoors: moved.byDoors + own.byDoors, bySales: moved.bySales + own.bySales };
    },
    childCareOpen: until => care?.open.slice(0, until + 1),
    told: until => ({
      open: Object.fromEntries(
        taxonomy.sectors.flatMap(({ id }, s) =>
          sorts[s] ? [[id, sorts[s].open.slice(0, until + 1)] as const] : [],
        ),
      ),
      without: found.without,
      unpaid: unpaid.told(until),
    }),
  };
}
