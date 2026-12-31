/**
 * What gap a central bank sees. It looks at what the country could make with its people at work: who is out of work beyond the usual is
 * idle however few machines are left, since machines can be bought and a low rate is what gets them bought. See docs/model/money.md.
 */

export interface Goods {
  /**
   * What is asked for or made, against what people make in normal times, a share of GDP: below 0 goods stay unmade, above 0 they are short.
   * What people make who were hired for more customers than at the start is left out: that is the boom, or the way out of a shortage.
   */
  readonly goods: number;
  /** What those people make, a share of GDP. */
  readonly byHired: number;
  /** People at work beyond the usual, a share of all who look for work: below 0 they are idle. */
  readonly people: number;
  /**
   * What those would make whom companies let go because customers stay away, a share of GDP. They are idle, and the goods they don't make
   * are in `goods` already.
   */
  readonly byLetGo: number;
  /** Companies hire one for one while customers wait (hiringNow.ts), so what more is asked for brings idle people work. */
  readonly hires: boolean;
  /** What one more person at work would make, 1 as much as one at the start: more where machines or open doors are there already. */
  readonly perPerson: number;
  /** How far a bank can be wrong about the first, a share of GDP. */
  readonly unsure: number;
  /**
   * Whether `goods` is what is asked for. Then whoever is idle could make a part of it, and only what is asked for beyond that is short.
   * The other end of an open question: nobody who is idle can do the work that is short, and all of it counts.
   */
  readonly idleCanMakeIt: boolean;
}

export interface GapSeen {
  /** What the bank answers: below 0 it helps, above 0 it holds back. */
  readonly gap: number;
  /** The part of what is asked for that nobody can make, 0 or more. Only for this does it go above its usual rate. */
  readonly short: number;
}

/**
 * Where nobody could make what is asked for, cheaper money brings nobody work, only dearer goods, so then the bank raises. It knows only
 * roughly how near to sold out companies are. Within what it can't tell, the nearer they are, the less it cuts for people, so it goes
 * over from the one to the other and never jumps. Fewer people out of work than usual let it take back its help, and no more than that:
 * machines may make all that is asked for.
 */
export function gapSeen({
  goods,
  byHired,
  byLetGo,
  hires,
  people,
  perPerson,
  unsure,
  idleCanMakeIt,
}: Goods): GapSeen {
  if (hires && idleCanMakeIt) {
    // One sum: what is asked for against what all could make who can work. A dollar more of it closes a dollar of the gap, sold out or not.
    const all = goods + Math.min(0, people * perPerson - byHired + byLetGo);
    return { gap: all, short: Math.max(0, all) };
  }
  // Who was out of work and is hired for a customer who waits is no longer idle, and nothing is shorter for it.
  const short = Math.max(
    0,
    idleCanMakeIt ? goods + Math.min(0, people * perPerson - byHired) : goods,
  );
  if (short > 0) {
    return { gap: short, short };
  }
  // Never less than the unsold goods that it sees call for by themselves: a small slump is closed like a large one.
  const unsold = Math.max(0, -goods);
  const surely = Math.min(1, unsold / Math.min(unsure, Math.max(1e-9, -people)));
  return { gap: people * (people < 0 ? surely : 1), short };
}
