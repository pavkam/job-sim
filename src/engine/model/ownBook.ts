/**
 * What people own more or less than at the start, against what they want to own: so many years of their income. They save until they
 * have it and spend what is too much. So of a new dollar that lasts they spend a part at first and all of it in the end, and the part is
 * no number of its own. A dollar that is owned is spent alike whoever owns it, so one book for all is enough: what differs is how many
 * years a dollar of pay, from the state and of profit is wanted to be owned. All against the start, dollars. Design:
 * docs/model/lasting-shortage.md, "The rule, before any code".
 */

export interface OwnedSetup {
  /** Of one more dollar that they own, what people spend in a year. */
  readonly perOwned: number;
  /**
   * How fast the economy grows, a share a year, where the state's debt is counted against it too (stateDebt.ts). What was put aside once then
   * weighs less each year, and people save to keep up. 0 where the debt is counted as if nothing grew. Both have to go by the same.
   */
  readonly grows: number;
}

/** What of it the state owes them, more than at the start, and what a year of rising prices and growth takes from that part. */
export interface OwedByState {
  readonly owed: number;
  readonly worn: number;
}

/** Of a dollar that lasts, what is spent before anything of it is put aside. `years`: of their income after taxes, that they want to own. */
export function spentAtFirst(years: number, { perOwned, grows }: OwnedSetup): number {
  const spent = 1 - (perOwned + grows) * years;
  if (!(spent > 0)) {
    throw new RangeError(
      `people who want to own ${years} years of their income and spend ${perOwned} of each dollar they own would spend less because they earn more`,
    );
  }
  return spent;
}

export function beginOwned({ perOwned, grows }: OwnedSetup) {
  let owned = 0;
  return {
    /** What they spend more because they own more, dollars a year. */
    spend: (): number => perOwned * owned,
    /**
     * Ends a month: what came in and wasn't spent, on whatever ground, dollars a year. `stands`: what of it stood in companies and homes when
     * the month began. What growth takes from that is in what they need to stay as they are, so it is off `saved` already.
     */
    close(saved: number, { owed, worn }: OwedByState = { owed: 0, worn: 0 }, stands = 0): void {
      owned += (saved - worn - grows * (owned - owed - stands)) / 12;
    },
    /** What they own more than at the start, put aside by themselves. What it is worth more by its price isn't in it. */
    owned: (): number => owned,
  };
}
export type Owned = ReturnType<typeof beginOwned>;
