/** What households spend on, in research's kinds, and which kinds of business each kind buys from. data/taxonomy/spending_kinds.csv */
import kindsCsv from '../../data/taxonomy/spending_kinds.csv?raw';
import { parseCsv } from './csv';

export interface KindPart {
  readonly sector: string;
  /** Share of the kind's spending that goes to this kind of business. The parts of a kind add up to 1. */
  readonly share: number;
}

function readKinds(): ReadonlyMap<string, readonly KindPart[]> {
  const kinds = new Map<string, KindPart[]>();
  for (const { kind = '', sector = '', share = '' } of parseCsv(kindsCsv)) {
    const parts = kinds.get(kind) ?? [];
    parts.push({ sector, share: Number(share) });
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
