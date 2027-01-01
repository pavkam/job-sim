import { spending_kinds } from '../../model/kit/taxonomy/spending_kinds';
import type { Industry } from '../../model/kit/names';

export interface KindPart {
  readonly sector: Industry;
  /** Share of the kind's spending that goes to this kind of business. The parts of a kind add up to 1. */
  readonly share: number;
}

function readKinds(): ReadonlyMap<string, readonly KindPart[]> {
  const kinds = new Map<string, KindPart[]>();
  for (const { kind, sector, share } of spending_kinds) {
    const parts = kinds.get(kind) ?? [];
    parts.push({ sector, share });
    kinds.set(kind, parts);
  }
  return kinds;
}

/** Eating out is one kind in the budgets and two in the cuts: cheap places and those with table service. */
export const SPENDING_KINDS: ReadonlyMap<string, readonly KindPart[]> = readKinds();

/** The kind of spending that buys no work: a home is there whoever pays for it, and whatever they pay. */
export const RENT = 'rent';

/** The kinds that people cut when they have less. Less rent for the same home is a lower price, see model/tenants.ts. */
export const CUT_KINDS: readonly string[] = [...SPENDING_KINDS.keys()].filter(
  kind => kind !== RENT,
);
