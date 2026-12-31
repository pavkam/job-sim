/**
 * The places of all kinds of business of a country through a run, and how many people work there: a part of the staff is there as long as
 * the doors are open, the rest follows what is sold. So where a tenth of the customers stay away, places work with fewer people at first,
 * and some close later with everybody in them. Read only under the new rules, and only for kinds whose facts a country has: the others
 * follow today's rule, and the run names them. See docs/model/closing.md.
 */
import type { Country, NoPlaces, RunPlaces, Taxonomy } from '../../contract';
import { closingLacks, closingOf, NOT_BY_SALES, type ClosingAssumed } from './closingOf';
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
  /** Other numbers for what theory leaves open, for proofs. */
  readonly assumed?: Partial<ClosingAssumed>;
}

/** Jobs of a kind more or fewer than at the start, as parts of all it had. */
export interface JobsMoved {
  /** With places that closed or opened. They go in the month in which the door closes. */
  readonly byDoors: number;
  /** With what the open places sell. Companies take their time to let go and to hire. */
  readonly bySales: number;
}

export interface OpenDoors {
  /** Months in order. What each kind sells against the start, as companies saw it last month. */
  step(month: number, sales: ArrayLike<number>): void;
  /** Undefined where today's rule holds. */
  jobsMoved(sector: number, month: number): JobsMoved | undefined;
  /** For the run, up to a month that is done. */
  told(until: number): RunPlaces;
}

interface Here {
  readonly kinds: readonly (PlacesOf | undefined)[];
  readonly without: Readonly<Record<string, NoPlaces>>;
}
/** The places as they are at the start don't hang on what is drawn, so all runs of a country share them. */
const here = new WeakMap<OpenDoorsSetup['start'], Here>();

function placesHere({ country, start, taxonomy }: OpenDoorsSetup, assumed: ClosingAssumed): Here {
  const lacks = closingLacks(country, taxonomy);
  const without: Record<string, NoPlaces> = {};
  const kinds = closingOf(country, start, taxonomy, assumed).map((kind, s) => {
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
  return { kinds, without };
}

export function beginOpenDoors(setup: OpenDoorsSetup): OpenDoors {
  const { start, taxonomy, months, employed, expectMonths, buildMonths } = setup;
  const assumed = { ...CLOSING_ASSUMED, buildMonths, ...setup.assumed };
  const found = (setup.assumed ? undefined : here.get(start)) ?? placesHere(setup, assumed);
  if (!setup.assumed) {
    here.set(start, found);
  }
  const { smallestStaff } = assumed;
  const runs = found.kinds.map(places => places?.begin());
  const expected = runs.map(() => 1);
  const open = runs.map(run => run && new Float64Array(months + 1).fill(1));
  const sold = runs.map(run => run && new Float64Array(months + 1).fill(1));
  // Prices and costs as at the start: what dearer staff or rent does to places comes with the prices by kind.
  const steady: Omit<PlacesNews, 'customers' | 'expected'> = {
    price: 1,
    dearer: { followsSales: 1, endsWithDoor: 1, rent: 1, debts: 1 },
    setUp: 1,
  };
  return {
    step(month, sales) {
      runs.forEach((run, s) => {
        if (run) {
          const customers = sales[s]!;
          expected[s]! += (customers - expected[s]!) / expectMonths;
          open[s]![month] = run.step({ ...steady, customers, expected: expected[s]! }).open;
          sold[s]![month] = customers;
        }
      });
    },
    jobsMoved(sector, month) {
      const [doors, sales] = [open[sector], sold[sector]];
      // Who works for themselves has no place that could close, and keeps the work.
      const withEmployer = employed.ofKind[sector]!;
      return doors && sales
        ? {
            byDoors: withEmployer * smallestStaff * (doors[month]! - 1),
            bySales: withEmployer * (1 - smallestStaff) * (sales[month]! - 1),
          }
        : undefined;
    },
    told: until => ({
      open: Object.fromEntries(
        taxonomy.sectors.flatMap(({ id }, s) =>
          open[s] ? [[id, open[s].slice(0, until + 1)] as const] : [],
        ),
      ),
      without: found.without,
    }),
  };
}
