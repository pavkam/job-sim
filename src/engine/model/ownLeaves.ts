/**
 * When people who work for themselves leave that work. A decision taken before jobs are filled. All money is a share of what a job paid there at
 * the start, after prices. Equations: docs/model/equations.md, "When people stop working for themselves".
 */

export interface EarningsHere {
  /** People working for themselves in one industry, in this group. */
  readonly people: number;
  /** Their earnings per person relative to a job in the group. */
  readonly earned: number;
}

export interface OwnLeavesSetup {
  /** Where there is more than one kind of business, take the decision to look before averaging. */
  readonly industries?: readonly EarningsHere[];
  /** What one of them earns at the start. */
  readonly earned: number;
  /** What looking for work was worth at the start, with the chance to find a job in it. */
  readonly looking: number;
  /** The chance that a job ends, and the return that people ask for, both a month. */
  readonly ends: number;
  readonly asked: number;
  /** How strongly people turn from own work to a job that is worth more: the more alike they are, the more turn at once. */
  readonly turn: number;
}

/** What theory leaves open here, one end of it. */
export interface OwnLeavesEnd {
  /** How strongly people turn from own work to a job that is worth more, and not how strongly they turn between two kinds of work. */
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
  /** The part of all at the start who have left already, those first to whom staying was worth least. */
  readonly left: number;
}

export interface OwnLeaves {
  /** The part of those still there that gives up at once. The others get their customers. */
  readonly stop: number;
  /** Of the others, the part that looks for a job. They go on working until they find one. */
  readonly look: number;
  /** What each of the others earns then, against the start. */
  readonly earns: number;
}

/** What jobs pay is worked out to twelve digits (meet.ts). Nobody leaves for less than that. */
const SEEN = 1e-10;

/** What a job is worth as an even income for ever: its pay as long as it lasts, and looking for work after it. */
export const worthOfJob = (
  pays: number,
  looking: number,
  { ends, asked }: Pick<OwnLeavesSetup, 'ends' | 'asked'>,
): number => (asked * pays + ends * looking) / (asked + ends);

/**
 * Whoever works alone can look for a job at the same time. So who found a job worth more was looking already, and to all others staying was
 * worth at least a job. How much more differs from one to the next, and nobody can read it. It is taken as spread like the other tastes for
 * work: to most by little, to few by much, on average by 1 / `turn`. So a job that gets better by so much is worth more to a part of them,
 * and once that part has gone nobody else goes.
 */
export function beginOwnLeaves(setup: OwnLeavesSetup): (news: OwnLeavesNews) => OwnLeaves {
  const { earned, turn } = setup;
  if (!(earned > 0)) {
    throw new Error('Who earns nothing from their own work has none to leave');
  }
  // Who earns less than in a job has something else from it: their own hours, a home to look after.
  const job = worthOfJob(1, setup.looking, setup);
  const atStart = Math.max(earned, job);
  const kinds = setup.industries ?? [{ people: 1, earned }];
  const all = kinds.reduce((sum, kind) => sum + kind.people, 0);
  const choices = kinds.map(kind => ({
    part: kind.people / all,
    before: Math.max(kind.earned, job),
    income: kind.earned,
  }));
  return ({ earns, pays, looking, without, left }) => {
    // Nobody goes on for nothing, however much they like the work.
    if (earns <= 0) {
      return { stop: 1, look: 0, earns: 0 };
    }
    // What each has to earn so that staying is worth as much as having no work.
    const least = 1 - (atStart - without) / earned;
    const stay = least > 0 ? Math.min(1, earns / least) : 1;
    const each = stay < 1 ? least : earns;
    // A group may earn more on average working for itself even where a job is worth more
    // in some industries. Apply the same change in earnings to each. Vacancies and previous
    // departures are shared across the group, so count those who left only once, below.
    const offer = worthOfJob(pays, looking, setup);
    let wants = 0;
    for (const { part, before, income } of choices) {
      const better = offer - (before - income * (1 - each));
      if (better > SEEN) {
        wants += part * (1 - Math.exp(-turn * better));
      }
    }
    wants = Math.min(1, wants);
    return { stop: 1 - stay, look: wants > left ? (wants - left) / (1 - left) : 0, earns: each };
  };
}
