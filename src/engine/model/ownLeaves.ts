/**
 * When people who work for themselves leave that work. A pure part, not tied into a run yet. All money is a share of what a job paid there at
 * the start, after prices. Equations: docs/model/equations.md, "When people stop working for themselves".
 */

export interface OwnLeavesSetup {
  /** What one of them earns at the start. */
  readonly earned: number;
  /** What looking for work was worth at the start, with the chance to find a job in it. */
  readonly looking: number;
  /** The chance that a job ends, and the return that people ask for, both a month. */
  readonly ends: number;
  readonly asked: number;
  /** How strongly people turn to what is worth more, as in payOfWork.ts. */
  readonly turn: number;
}

export interface OwnLeavesNews {
  /** What their customers leave each of them, against the start. */
  readonly earns: number;
  /** What a new job pays now, and what looking for work is worth. */
  readonly pays: number;
  readonly looking: number;
  /** What people have in the hand without any work: support, and what their time is worth to them. */
  readonly without: number;
}

export interface OwnLeaves {
  /** The part that gives up at once. The others get their customers. */
  readonly stop: number;
  /** Of the others, the part that looks for a job. They go on working until they find one. */
  readonly look: number;
  /** What each of the others earns then, against the start. */
  readonly earns: number;
}

/** What a job is worth as an even income for ever: its pay as long as it lasts, and looking for work after it. */
export const worthOfJob = (
  pays: number,
  looking: number,
  { ends, asked }: Pick<OwnLeavesSetup, 'ends' | 'asked'>,
): number => (asked * pays + ends * looking) / (asked + ends);

/**
 * Whoever works alone can look for a job at the same time. So who found a job worth more was looking already, and for all others staying was
 * worth at least a job. Taken as worth just that, the MOST of them leave. How much more it is worth to them nobody can read, and with enough
 * of it nobody leaves.
 */
export function beginOwnLeaves(setup: OwnLeavesSetup): (news: OwnLeavesNews) => OwnLeaves {
  const { earned, turn } = setup;
  if (!(earned > 0)) {
    throw new Error('Who earns nothing from their own work has none to leave');
  }
  // Who earns less than in a job has something else from it: their own hours, a home to look after.
  const atStart = Math.max(earned, worthOfJob(1, setup.looking, setup));
  return ({ earns, pays, looking, without }) => {
    // Nobody goes on for nothing, however much they like the work.
    if (earns <= 0) {
      return { stop: 1, look: 0, earns: 0 };
    }
    // What each has to earn so that staying is worth as much as having no work.
    const least = 1 - (atStart - without) / earned;
    const stay = least > 0 ? Math.min(1, earns / least) : 1;
    const each = stay < 1 ? least : earns;
    const better = worthOfJob(pays, looking, setup) - (atStart - earned * (1 - each));
    return { stop: 1 - stay, look: better > 0 ? 1 - Math.exp(-turn * better) : 0, earns: each };
  };
}
