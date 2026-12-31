/**
 * Industries: how a kind of business makes what it sells with the people it has. A country can say in its definition that a sector
 * works by other rules, such as mining by hand, where output falls one for one with the people. 'standard' is the model as it was.
 */
import type { Implementation, Mix } from './define';

/** The pay of the jobs of a sector, and of those lost, filled and grown, each weighted by the jobs of the group at the start. */
export interface SectorWork {
  work: number;
  missing: number;
  extra: number;
  grown: number;
  /** What one person hired for customers makes, 1 as one at the start: more where machines come along. */
  perPerson: number;
  /** Share less that each person gets done, out of worry about their job. */
  lessDone: number;
}

/** What a sector makes against the start, and what it lost, gained and grew, as shares of its output at the start. */
export interface Made {
  output: number;
  less: number;
  more: number;
  growth: number;
  /** What those in work leave undone. */
  undone: number;
}

export interface Industry {
  /** The part of what it makes that needs its people. The rest is there without them. */
  readonly byPeople: number;
  /** Writes into made, so that a month allocates nothing. */
  make(sales: number, at: Readonly<SectorWork>, outputKept: number, made: Made): void;
}

/** A job stands for all that is made there, not only for its pay: machines and buildings make nothing without people. */
const standard = (byPeople: number): Industry => ({
  byPeople,
  make(sales, { work, missing, extra, grown, perPerson, lessDone }, outputKept, made) {
    const perPay = work > 0 ? byPeople / work : 0;
    made.less = (1 - outputKept) * perPay * missing;
    made.more = perPay * extra;
    made.growth = perPay * grown * perPerson;
    const possible = Math.max(0, 1 - made.less + made.more + made.growth);
    // Only what people make: machines that took over a job don't worry.
    made.undone = lessDone * Math.max(0, byPeople - perPay * missing + made.more + perPay * grown);
    made.output = Math.min(sales, possible - made.undone);
  },
});

const INDUSTRY: Partial<Record<Implementation<'industry'>, (byPeople: number) => Industry>> = {
  standard,
};

/**
 * The industry of each sector, in the order of the taxonomy. A sector the definition leaves out is standard. Until a sector can
 * run parts side by side, its mix has one part.
 */
export function industriesOf(
  sectorIds: readonly string[],
  chosen: Readonly<Partial<Record<string, Mix<Implementation<'industry'>>>>>,
  /** The part of a kind that needs its people, where not all of it does (buildingsStandOf.ts). */
  byPeople: ReadonlyMap<string, number> = new Map(),
): readonly Industry[] {
  return sectorIds.map(id => {
    const mix = chosen[id];
    const needsPeople = byPeople.get(id) ?? 1;
    if (mix === undefined) {
      return standard(needsPeople);
    }
    const found = mix.length === 1 ? INDUSTRY[mix[0]!.use] : undefined;
    if (found === undefined) {
      throw new Error(`Sector ${id}: ${mix.map(({ use }) => use).join(' and ')} does not run yet`);
    }
    return found(needsPeople);
  });
}
