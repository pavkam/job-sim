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
  /** What one more person at work would make, 1 as much as one at the start: more where machines are there already. */
  readonly perPerson: number;
  /**
   * What those at work make beyond that because fewer places are open and each is fuller, a share of GDP. In new places it takes as many
   * people more to make the same, some of them for the door, so this many of the idle would add nothing. 0 where no places are counted.
   */
  readonly fuller: number;
  /** What is asked for and not made this month, by the kinds of business that are sold out, a share of GDP. Others may have goods to spare. */
  readonly waiting: number;
  /** How far a bank can be wrong about the first, a share of GDP. */
  readonly unsure: number;
  /**
   * Whether `goods` is what is asked for. Then whoever is idle could make a part of it, and only what is asked for beyond that is short.
   * The other end of an open question: nobody who is idle can do the work that is short, and all of it counts.
   */
  readonly idleCanMakeIt: boolean;
}

/** Those who lost their job and live from informal work now. */
export interface FellBack {
  /** A share of all at work at the start. */
  readonly people: number;
  /** What companies sell less because buyers go to them, a share of GDP. It is made all the same, so GDP counts it. */
  readonly sells: number;
}

/** The same country with them counted as idle, and with what they sell counted as made. Who goes from no work to informal work changes neither. */
export const withFellBack = <T extends Pick<Goods, 'goods' | 'people'>>(
  now: T,
  { people, sells }: FellBack,
): T => ({ ...now, goods: now.goods + sells, people: now.people - people });

export interface GapSeen {
  /** What the bank answers: below 0 it helps, above 0 it holds back. */
  readonly gap: number;
  /** The part of what is asked for that nobody can make, 0 or more. Only for this does it go above its usual rate. */
  readonly short: number;
}

/**
 * Where nobody could make what is asked for, cheaper money brings nobody work, only dearer goods, so then the bank raises. It knows only
 * roughly how near to sold out companies are. Within what it can't tell, the nearer they are, the less it cuts for people, so it goes
 * over from the one to the other and never jumps. As many at work as usual, or more, let it take back its help, and no more than that:
 * machines may make all that is asked for. Above its usual rate it goes for goods that are short, and for prices.
 */
export function gapSeen({
  goods,
  byHired,
  byLetGo,
  hires,
  people,
  perPerson,
  fuller,
  waiting,
  unsure,
  idleCanMakeIt,
}: Goods): GapSeen {
  if (hires && idleCanMakeIt) {
    // One sum: what is asked for against what all could make who can work. A dollar more of it closes a dollar of the gap, sold out or not.
    const idle = Math.max(0, -people * perPerson);
    const work = people * perPerson + fuller;
    const spare = Math.max(0, waiting - (goods - byHired + byLetGo));
    // Spare goods are a slump only as long as somebody is out of work, and a bank can't tell nearer than `unsure` what those could make.
    // Where as many as usual have work, what one kind of business has to spare brings no people to another that is sold out, and whoever is
    // hired beyond the usual is taken from others for more pay.
    const all = work + waiting - spare * Math.min(1, idle / unsure);
    // Short is what is asked for beyond what the usual number at work makes, as in the other branch. New jobs that nobody's customers asked
    // for make no goods short: they raise pay, and the bank answers the prices that follow.
    return { gap: all, short: Math.max(0, goods + Math.min(0, work - byHired + byLetGo)) };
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
