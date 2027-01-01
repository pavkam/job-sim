import type { RunContracts, Taxonomy } from '../../contract';
import type { OwedHere } from './leftUnpaidHere';
import { clamp } from './numbers';
import type { PlaceKind, OpenPlacesNow } from './openPlaces';
import type { SectorStart } from './start';

export interface BusinessTerms {
  /** A unit of space is worth the rent it earns on average, including the time it stands empty. */
  readonly rent?: 'by occupancy';
  /** The share sold on account and the mean months to collection are scenario inputs. */
  readonly supplierCredit?: {
    readonly share: number;
    readonly months: number;
    /** Of an unpaid bill, the part lost after recovery. Defaults to the loss on other debts. */
    readonly loss?: number;
  };
}

export interface LeaseTerms {
  readonly asking: number;
  readonly paying: number;
  readonly shortfall: number;
}

interface Setup {
  readonly terms: BusinessTerms;
  readonly vacancy: number;
  readonly months: number;
  readonly sectors: SectorStart;
  readonly taxonomy: Taxonomy;
  readonly costs: readonly (PlaceKind | undefined)[];
  readonly quiet: readonly (OpenPlacesNow | undefined)[];
  readonly owed: OwedHere;
  readonly byPlaces: ArrayLike<number>;
  readonly lostOfDebt: number;
}

/** One bill has two sides. A closure can cost a supplier money on *past* sales, even if its new sales are unchanged.
 * The same bill never becomes a bank loss, a second fall in demand, or a deduction from output already made. */
export function beginContracts({
  terms,
  vacancy,
  months,
  sectors,
  taxonomy,
  costs,
  quiet,
  owed,
  byPlaces,
  lostOfDebt,
}: Setup) {
  const credit = terms.supplierCredit;
  const lost = credit?.loss ?? lostOfDebt;
  if (
    credit &&
    (!(
      credit.share >= 0 &&
      credit.share <= 1 &&
      credit.months >= 1 &&
      Number.isFinite(credit.months) &&
      lost >= 0 &&
      lost <= 1
    ) ||
      !sectors.customers)
  ) {
    throw new Error(
      'Supplier bills need trade by industry, shares in [0,1] and a payment term of at least one month',
    );
  }
  if (terms.rent && !(vacancy >= 0 && vacancy < 1)) {
    throw new Error('Commercial leases need the starting share of space standing empty');
  }
  const lines = costs.map(
    kind =>
      kind &&
      ({
        asking: new Float64Array(months + 1).fill(1),
        paying: new Float64Array(months + 1).fill(1),
        rentSaved: new Float64Array(months + 1),
        leftUnpaid: new Float64Array(months + 1),
        lostOnBills: new Float64Array(months + 1),
      } satisfies RunContracts),
  );
  const balance = costs.map((kind, s) => {
    const normal = quiet[s];
    if (!normal || !kind) {
      return undefined;
    }
    const sales = owed.kinds[s]!.sales;
    const failure = normal.closed.money / normal.leased;
    // At rest last month's invoices and the older ones still due replace the bills paid or lost.
    const rolls = credit ? 1 - 1 / credit.months : 0;
    const stock = credit ? 1 / (1 - rolls * (1 - failure)) : 0;
    return {
      sales,
      failure,
      rolls,
      stock,
      leased: 1,
      paying: 1,
      asking: 1,
      month: { leased: 0, closed: 0, failed: 0, opened: 0, sales: 0 },
    };
  });
  return {
    of(s: number, month: number): LeaseTerms {
      const row = balance[s]!;
      const missed = lines[s]!.lostOnBills[month - 1] ?? 0;
      const base = row.sales * row.leased;
      return {
        asking: row.asking,
        paying: row.paying,
        shortfall: base > 0 ? (12 * missed) / base : 0,
      };
    },
    /** Child care and other businesses in its industry use the same local market, each once. */
    record(s: number, now: OpenPlacesNow, share = 1): void {
      const current = balance[s]!.month;
      current.leased += share * now.leased;
      current.closed += share * (now.closed.lease + now.closed.money + now.closed.other);
      current.failed += share * (now.closed.money + now.closed.taken);
      current.opened += share * now.opened;
      current.sales += share * now.books.sales;
    },
    settle(month: number): void {
      balance.forEach((row, buyer) => {
        if (!row) {
          return;
        }
        const now = row.month;
        const normal = quiet[buyer]!;
        const kind = costs[buyer]!;
        const line = lines[buyer]!;
        const staying = Math.max(0, now.leased - now.closed);
        const next = staying + now.opened;
        if (terms.rent) {
          line.asking[month] = row.asking;
          line.paying[month] = row.paying;
          line.rentSaved[month] =
            (row.sales * (1 - row.paying) * kind.costs.rent * now.leased) / (12 * normal.leased);
          // New leases sign at the quoted rent. Of the rest, only those expiring this month reprice.
          const renewed = Math.min(1, 1 / (12 * kind.leaseYears));
          const fixed = next > 0 ? (staying * (1 - renewed)) / next : 0;
          row.paying += (1 - fixed) * (row.asking - row.paying);
          const occupied = Math.min(1, ((1 - vacancy) * next) / normal.leased);
          row.asking = occupied / (1 - vacancy);
        }
        if (credit) {
          const failed =
            row.leased > 0 ? clamp(now.failed / (row.leased * normal.leased), 0, 1) : 0;
          // Normal failures are already in the starting terms. Only unexpected defaults draw down suppliers' cash.
          const extra = Math.max(0, failed - row.failure) * row.stock;
          if (extra > 0) {
            balance.forEach((supplier, seller) => {
              if (!supplier) {
                return;
              }
              const sales = supplier.sales * sectors.customers![seller]![buyer]! * byPlaces[buyer]!;
              const bill = (sales / 12) * credit.share * extra * lost;
              lines[seller]!.lostOnBills[month]! += bill;
              line.leftUnpaid[month]! += bill;
            });
          }
          // The remaining balance survives until collection. Today's deliveries can first default next month.
          row.stock =
            row.stock * (1 - failed) * row.rolls +
            (normal.books.sales > 0 ? now.sales / normal.books.sales : 0);
        }
        row.leased = next / normal.leased;
        row.month = { leased: 0, closed: 0, failed: 0, opened: 0, sales: 0 };
      });
    },
    told(until: number): Readonly<Record<string, RunContracts>> {
      return Object.fromEntries(
        taxonomy.sectors.flatMap(({ id }, s) => {
          const one = lines[s];
          return one
            ? [
                [
                  id,
                  {
                    asking: one.asking.slice(0, until + 1),
                    paying: one.paying.slice(0, until + 1),
                    rentSaved: one.rentSaved.slice(0, until + 1),
                    leftUnpaid: one.leftUnpaid.slice(0, until + 1),
                    lostOnBills: one.lostOnBills.slice(0, until + 1),
                  },
                ] as const,
              ]
            : [];
        }),
      );
    },
  };
}
