import { GROUP_IDS, type GroupId } from './ids';
import type { Run } from './run';

/** Store one monthly spending change per buyer, and the shares needed to explain it.
 * A run of the world need not store buyer × industry × month in every country. */
export interface Customers {
  /** The eight groups, then owners and the change common to everyone, dollars a year. */
  readonly changes: readonly Float64Array[];
  /** Change in sales relative to the start per dollar of each buyer, by industry. */
  readonly perDollar: readonly Float64Array[];
  /** The same, weighted by where people in each group worked at the start. */
  readonly nearJobs: readonly Float64Array[];
  /** Orders before the limits of production, against the start. One row per industry. */
  readonly orders: readonly Float64Array[];
}

export const BUYER_NAMES: Readonly<Record<GroupId, string>> = {
  farming: 'People in farming and fishing',
  factory: 'People in factories',
  trades: 'People in building and transport',
  services: 'People in shops, food and hotels',
  care: 'People in care, health and teaching',
  office: 'People in office work',
  knowledge: 'Professionals',
  executive: 'Managers and lawmakers',
};

/** Only household cuts assigned to a working group. Owners, shared costs and unfilled
 * orders are kept separate. This measures a loss of orders, not a count of lost jobs. */
export function biggestCut(
  run: Run,
  month: number,
  where?: { group: GroupId } | { sector: string },
): GroupId | undefined {
  const c = run.customers;
  if (!c) {
    return undefined;
  }
  const at = where && 'group' in where ? GROUP_IDS.indexOf(where.group) : -1;
  const s = where && 'sector' in where ? run.sectors.findIndex(row => row.id === where.sector) : -1;
  if (where && s < 0 && at < 0) {
    return undefined;
  }
  let most = 0;
  let buyer: GroupId | undefined;
  GROUP_IDS.forEach((id, b) => {
    const part = s >= 0 ? c.perDollar[b]![s]! : at >= 0 ? c.nearJobs[b]![at]! : 1;
    const less = -(c.changes[b]![month] ?? 0) * part;
    if (less > most) {
      most = less;
      buyer = id;
    } else if (less === most) {
      buyer = undefined;
    }
  });
  return buyer;
}
