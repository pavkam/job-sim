/**
 * The capital of companies: machines, buildings other than homes and software, by kind of business. It wears out, and investment
 * builds it up again. Companies want as much of it as they had at the start for each dollar they expect to sell. So investment
 * follows from the stock, and nothing about it is read off old slumps. The roads, offices and arms of the state are left out: it
 * builds what its budget says, not what it sells.
 */

export interface CapitalSetup {
  /** Share of GDP that each kind of business adds. */
  readonly valueAdded: ArrayLike<number>;
  /** Capital of each kind at the start, as years of what it adds, the state's own with it. */
  readonly perValueAdded: ArrayLike<number>;
  /** All capital at the start, as years of GDP, the state's own with it. The kinds are scaled to it. */
  readonly toGdp: number;
  /** The kind that is the state itself. */
  readonly state: number;
  /** What companies invest a year at the start, as a share of GDP: neither homes nor what the state builds. */
  readonly invested: number;
  /** Months until news about sales has reached what companies expect. */
  readonly expectMonths: number;
  /** Months until most of a gap between the capital there is and the capital that is needed has been closed. */
  readonly gapMonths: number;
  /**
   * By kind of business, how much more it sells, against its start, when companies invest twice as much as at the start. With it nobody
   * builds for orders that end: what closes a gap in capital is asked for once, and only what replaces wear comes again each year.
   * Without it companies take such orders for customers who stay.
   */
  readonly soldToBuilders?: ArrayLike<number> | undefined;
}

export interface Capital {
  /**
   * What companies want to invest this month against the start, 1 at the start, from what each kind sold last month against its
   * start. Never below 0: capital that is there can only wear out.
   */
  want(sales: ArrayLike<number>): number;
  /**
   * Adds what was really invested, against the start, in the mix that was wanted, and takes off a month of wear. `atUsualRate` is the
   * same without what the bank's rate added or took.
   */
  build(invested: number, atUsualRate?: number): void;
  /** Capital of each kind against its start. Read only. */
  readonly stock: Float64Array;
  /**
   * Of that, what companies would also have with the bank's rate as at the start. What they build beyond it because loans are cheap
   * isn't there to sell more, so a bank that took it for unsold goods would answer its own rate. Read only.
   */
  readonly atUsualRate: Float64Array;
  /**
   * Share of the capital that has to be replaced in a year for it to stay as at the start: what is invested over what is there.
   * That is wear, and the growth that a run without a shock leaves out.
   */
  readonly replaced: number;
}

export function beginCapital(setup: CapitalSetup): Capital {
  const count = setup.valueAdded.length;
  const stock = new Float64Array(count).fill(1);
  const expected = new Float64Array(count).fill(1);
  const wanted = new Float64Array(count).fill(1);
  /** The capital, and what is wanted, if the rate had never moved: only what is asked for because of the rate is left out. */
  const usual = new Float64Array(count).fill(1);
  const wantedUsual = new Float64Array(count).fill(1);
  const atUsualRate = new Float64Array(count).fill(1);
  /** Share of the capital of companies that each kind has at the start. */
  const share = Float64Array.from(
    { length: count },
    (_, s) => setup.valueAdded[s]! * setup.perValueAdded[s]!,
  );
  const all = share.reduce((sum, own) => sum + own, 0);
  const companies = all - (share[setup.state] ?? 0);
  share.forEach((own, s) => (share[s] = s === setup.state ? 0 : own / companies));
  const replaced = setup.invested / ((setup.toGdp * companies) / all);
  /** How many years of the replacement at the start it takes to close a gap as large as all of the capital. */
  const perGap = replaced > 0 ? 12 / setup.gapMonths / replaced : 0;
  const news = 1 / setup.expectMonths;
  let total = 1;
  /** What was invested last month beyond what replaces wear, against all that companies invested at the start. */
  let passes = 0;

  return {
    stock,
    atUsualRate,
    replaced,
    want(sales) {
      // Counted from 1, so that nothing moves by a rounding where sales stand still.
      total = 1;
      for (let s = 0; s < count; s++) {
        const lasting = sales[s]! - passes * (setup.soldToBuilders?.[s] ?? 0);
        expected[s]! += (lasting - expected[s]!) * news;
        // What wears out is replaced, and the gap to what the expected sales need is closed bit by bit.
        wanted[s] = Math.max(0, stock[s]! + (expected[s]! - stock[s]!) * perGap);
        wantedUsual[s] = Math.max(0, usual[s]! + (expected[s]! - usual[s]!) * perGap);
        total += share[s]! * (wanted[s]! - 1);
      }
      total = Math.max(0, total);
      return total;
    },
    build(invested, withoutRate = invested) {
      passes = invested - share.reduce((sum, own, s) => sum + own * stock[s]!, 0);
      for (let s = 0; s < count; s++) {
        // Where nobody wants to invest, what is invested all the same goes to all alike.
        const own = total > 0 ? (wanted[s]! * invested) / total : invested;
        stock[s]! += ((own - stock[s]!) * replaced) / 12;
        const ownUsual = total > 0 ? (wantedUsual[s]! * withoutRate) / total : withoutRate;
        usual[s]! += ((ownUsual - usual[s]!) * replaced) / 12;
        atUsualRate[s] = Math.min(stock[s]!, usual[s]!);
      }
    },
  };
}
