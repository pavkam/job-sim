/**
 * How many places in child care are wanted, and who pays for them. A pure part, not tied into a run yet. A small child needs a place while
 * all its parents work, so what a shock moves is who is at home. The design: docs/model/need.md. Equations: docs/model/equations.md,
 * "Need of child care".
 */

/** Families with children, by who is in them, and who of the parents is at work at the start. All parts from 0 to 1. */
export interface Families {
  /** Couples with children and parents alone with them, in the same unit. */
  readonly couples: number;
  readonly alone: number;
  /** The part at work: of the men and women in couples, and of the parents alone. */
  readonly men: number;
  readonly women: number;
  readonly parentAlone: number;
}

export interface ChildCareSetup {
  readonly families: Families;
  /** Of the children who have a parent at home since the start, the part who stay there. Two ends: 0 and 1. */
  readonly staysHome: number;
  /** The part of the bill that the state pays. */
  readonly statePays: number;
}

/** This month, all against the start. */
export interface ChildCareNews {
  /** People at work, for each kind of parent. */
  readonly jobs: { readonly men: number; readonly women: number; readonly parentAlone: number };
  /** What the state pays for each child who needs a place, and what families buy of it at today's incomes and prices. */
  readonly state: number;
  readonly buy: number;
}

export interface ChildCareNow {
  /** Children whose parents all work, and those who have a parent at home since the start and stay there. */
  readonly needed: number;
  readonly atHome: number;
  /** Places wanted, and who pays for them at the prices of the start. */
  readonly places: number;
  readonly paid: { readonly state: number; readonly families: number };
  /** What families have left for other things, since the child is at home or a place was given up. */
  readonly free: number;
}

/**
 * All numbers are parts of the places at the start. Whether one parent works doesn't hang on the other: the engine knows people by their
 * work and not by family. Throws where no family has all its parents at work, since then nobody needs a place.
 */
export function beginChildCare({ families, staysHome, statePays }: ChildCareSetup) {
  const { couples, alone, men, women, parentAlone } = families;
  const allWork = ({ jobs }: Pick<ChildCareNews, 'jobs'>): number => {
    const part = (atWork: number, against: number): number => Math.min(1, atWork * against);
    return (
      couples * part(men, jobs.men) * part(women, jobs.women) +
      alone * part(parentAlone, jobs.parentAlone)
    );
  };
  const start = allWork({ jobs: { men: 1, women: 1, parentAlone: 1 } });
  if (!(start > 0)) {
    throw new Error('No family has all its parents at work, so no child needs a place');
  }
  return (news: ChildCareNews): ChildCareNow => {
    const needed = allWork(news) / start;
    const atHome = staysHome * (1 - needed);
    const come = 1 - atHome;
    const paid = {
      state: come * statePays * news.state,
      families: come * (1 - statePays) * news.buy,
    };
    return {
      needed,
      atHome,
      places: paid.state + paid.families,
      paid,
      free: 1 - statePays - paid.families,
    };
  };
}
