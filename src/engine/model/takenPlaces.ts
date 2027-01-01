/**
 * What places owe that the shock took whole, and who loses it, dollars by who it is owed to: lenders, staff by the law, the landlord until
 * the lease ends. Unlike places that ran out of money they still had what they kept for bad times, and that pays first. This is the upper
 * end of what a shock leaves unpaid: a tenth less work takes a tenth of the places whole. At the other end every place does a tenth less,
 * goes on and pays its loan. See docs/model/closing.md, "What places owe that the shock takes".
 */
import type { RunTaken, TakenByPriority } from '../../contract';
import { lossesOf, type Losses, type OwedByKind, type PaidFirst } from './leftUnpaid';
import type { TakenLeave } from './openPlaces';

export interface OwedByTaken {
  readonly lenders: number;
  readonly staff: number;
  readonly landlord: number;
  /** The money that they had for bad times. It counts as full: nobody follows how much of it a place has used up. */
  readonly reserves: number;
}

/** What the places of one kind owed and had that the shock took this month. */
export function owedByTaken(
  { debts, sales, smallestStaff, staffPay, lawMonths }: OwedByKind,
  taken: TakenLeave,
): OwedByTaken {
  // The smallest staff goes by places, the rest by what they sell.
  const staff = smallestStaff * taken.withStaff.places + (1 - smallestStaff) * taken.withStaff.sold;
  return {
    lenders: debts * taken.debts,
    staff: staff * staffPay * (lawMonths / 12),
    landlord: sales * taken.rent,
    reserves: sales * taken.reserves,
  };
}

export interface TakenLosses extends Losses {
  /** What the reserves paid, and what of them is left to the owners. */
  readonly paid: number;
  readonly kept: number;
}

/**
 * Who loses what. The reserves pay in the order in which the things of a closed place do, the landlord last. For what is still open the
 * rule of places without money holds (lossesOf). `lost`: of a debt in a closed place, what lenders don't get back.
 */
export function lossesOfTaken(owed: OwedByTaken, lost: number, first: PaidFirst): TakenLosses {
  let money = owed.reserves;
  const open = (due: number): number => {
    const paid = Math.min(money, due);
    money -= paid;
    return due - paid;
  };
  const [one, other] =
    first === 'staff'
      ? [open(owed.staff), open(owed.lenders)]
      : [open(owed.lenders), open(owed.staff)];
  const [staff, closed] = first === 'staff' ? [one, other] : [other, one];
  const landlord = open(owed.landlord);
  return {
    ...lossesOf({ closed, staff, landlord }, lost, first),
    paid: owed.reserves - money,
    kept: money,
  };
}

/** Settle each kind and size separately. One firm's cash cannot cover another's debts. */
export function beginTaken(lost: number) {
  interface Claim {
    readonly owed: OwedByTaken;
    readonly building: boolean;
    readonly month: number;
  }
  const claims: Claim[] = [];
  return {
    add(month: number, kind: OwedByKind, taken: TakenLeave, building: boolean): void {
      claims.push({ month, owed: owedByTaken(kind, taken), building });
    },
    /** Claims are recorded in month order. Only this month's non-property debts reach banks. */
    lostNow(month: number, byBanks: number, first: PaidFirst): number {
      let total = 0;
      for (let k = claims.length - 1; k >= 0; k--) {
        const claim = claims[k]!;
        if (claim.month < month) {
          break;
        }
        if (claim.month === month && !claim.building) {
          total += byBanks * lossesOfTaken(claim.owed, lost, first).lenders;
        }
      }
      return total;
    },
    told(until: number, byBanks: number): RunTaken {
      const series = () => new Float64Array(until + 1);
      const owed = series();
      const reserves = series();
      for (const { month, owed: due } of claims) {
        if (month <= until) {
          owed[month]! += due.lenders + due.staff + due.landlord;
          reserves[month]! += due.reserves;
        }
      }
      const losses = (first: PaidFirst): TakenByPriority => {
        const sums = {
          paid: series(),
          kept: series(),
          things: series(),
          banks: series(),
          others: series(),
          onBuildings: series(),
          staff: series(),
          landlord: series(),
        };
        for (const { month, owed: due, building } of claims) {
          if (month > until) {
            continue;
          }
          const one = lossesOfTaken(due, lost, first);
          for (const key of ['paid', 'kept', 'things', 'staff', 'landlord'] as const) {
            sums[key][month]! += one[key];
          }
          if (building) {
            sums.onBuildings[month]! += one.lenders;
          } else {
            sums.banks[month]! += byBanks * one.lenders;
            sums.others[month]! += (1 - byBanks) * one.lenders;
          }
        }
        return sums;
      };
      return { owed, reserves, staffFirst: losses('staff'), lendersFirst: losses('lenders') };
    },
  };
}
