/**
 * Starting for oneself, month by month, for one kind of business: how many more or fewer are there than in a quiet run, who doesn't know yet how
 * good they are and who does. Where nothing moves, each number here is exactly 0. trying.ts holds the rule and says where it ends.
 * People take this month for what lasts. Not in a run yet. Design: docs/model/own-business.md. Proofs: tryingNow.test.ts.
 */
import { above, beginTrying, type TryingNow, type TryingSetup } from './trying';

/** A month of it. All counts of people are more or fewer than in a quiet run. */
export interface TryingMonth {
  /** What an average seller earns now. */
  readonly average: number;
  readonly starts: number;
  readonly there: number;
  readonly unsure: number;
  /** What all who are there sell together, in average sellers. */
  readonly sellers: number;
}

/** How finely people are told apart by how much they sell: steps of a twentieth of the spread, four spreads to each side. */
const [STEPS, REACH] = [160, 4];

/**
 * Where a falling `of` is `aim`, between `low` and `high`: along a line through both ends, and where the same end stays put twice it counts
 * half (the Illinois rule). In a dozen steps instead of sixty.
 */
function where(of: (x: number) => number, aim: number, low: number, high: number): number {
  let [atLow, atHigh] = [of(low) - aim, of(high) - aim];
  let stayedPut = 0;
  for (let i = 0; i < 100 && high - low > 1e-14 * high && atLow > atHigh; i++) {
    const x = Number.isFinite(atLow)
      ? (low * atHigh - high * atLow) / (atHigh - atLow)
      : (low + high) / 2;
    if (x <= low || x >= high) {
      return x <= low ? low : high;
    }
    const at = of(x) - aim;
    if (at === 0) {
      return x;
    }
    if (at > 0) {
      [low, atLow, atHigh] = [x, at, stayedPut > 0 ? atHigh / 2 : atHigh];
      stayedPut = 1;
    } else {
      [high, atHigh, atLow] = [x, at, stayedPut < 0 ? atLow / 2 : atLow];
      stayedPut = -1;
    }
  }
  return high;
}

export function beginTryingNow(setup: TryingSetup, atStart: TryingNow) {
  const { differ, finds, stops } = setup;
  const trying = beginTrying(setup);
  const stays = 1 - stops;
  const edges = Array.from({ length: STEPS + 1 }, (_, i) => -REACH + (2 * REACH * i) / STEPS);
  const tails = edges.map((edge, i) => (i === 0 ? { part: 1, over: REACH } : above(edge)));
  /** Of all who start, the part in each step, and how much one of these sells. The last step holds all beyond it. */
  const kinds = Array.from({ length: STEPS }, (_, i) => {
    const [from, to] = [tails[i]!, i + 1 < STEPS ? tails[i + 1]! : { part: 0, over: 0 }];
    const part = from.part - to.part;
    const summed = from.over + edges[i]! * from.part - (to.over + edges[i + 1]! * to.part);
    return { part, sells: 1 + (differ * summed) / part, low: 1 + differ * edges[i]! };
  });
  const width = (differ * 2 * REACH) / STEPS;
  /** Of those in a step who know, the part for whom going on pays. */
  const goesOn = (i: number, average: number, without: number): number =>
    Math.min(1, Math.max(0, (kinds[i]!.low + width - without / average) / width));

  const quiet = trying.settle(atStart);
  const stayed = kinds.map((_, i) => goesOn(i, quiet.average, atStart.without));
  // For one start a month: so many who don't know, and so many in each step who do.
  const unsurePerStart = 1 / (1 - stays * (1 - finds));
  const perStart = kinds.map(
    ({ part }, i) => (stayed[i]! * stays * finds * part * unsurePerStart) / stops,
  );
  const sellersPerStart = perStart.reduce(
    (sum, one, i) => sum + one * kinds[i]!.sells,
    unsurePerStart,
  );
  const quietStarts = (atStart.customers / quiet.average - (atStart.beside ?? 0)) / sellersPerStart;
  const quietUnsure = quietStarts * unsurePerStart;
  const quietKnow = perStart.map(one => quietStarts * one);

  /** What an average seller earns where starting is just worth it. It takes a search, so it is kept until cost or jobs change. */
  let last = { cost: atStart.cost, without: atStart.without, average: quiet.average };
  let unsure = 0;
  let know = new Float64Array(STEPS);
  /** The part of each step, from its best down, where somebody is. Who passed the line once goes only when it rises further. */
  let filled = Float64Array.from(stayed);
  /** Of those of a step who know, how many are still there more than in a quiet run, if an average seller earns this much. */
  function knowIn(i: number, on: number): number {
    const was = filled[i]!;
    const keeps = on < was ? on / was : 1;
    const learn = stays * finds * kinds[i]!.part;
    return (
      keeps * stays * know[i]! +
      (keeps - 1) * stays * quietKnow[i]! +
      on * learn * unsure +
      (on - stayed[i]!) * learn * quietUnsure
    );
  }
  /** What they sell together, in average sellers. */
  function theySell(average: number, without: number): number {
    let sellers = 0;
    for (let i = 0; i < STEPS; i++) {
      sellers += knowIn(i, goesOn(i, average, without)) * kinds[i]!.sells;
    }
    return sellers;
  }
  /** Ends their month: who gave up is gone, and up to where each step is filled. */
  function goOnAt(average: number, without: number): void {
    const [next, reach] = [new Float64Array(STEPS), new Float64Array(STEPS)];
    for (let i = 0; i < STEPS; i++) {
      const [on, was] = [goesOn(i, average, without), filled[i]!];
      next[i] = knowIn(i, on);
      const old = (on < was ? on / was : 1) * stays * (quietKnow[i]! + know[i]!);
      const came = on * stays * finds * kinds[i]!.part * (quietUnsure + unsure);
      reach[i] = on <= was || old + came <= 0 ? on : (old * was + came * on) / (old + came);
    }
    [know, filled] = [next, reach];
  }

  return {
    quiet: { starts: quietStarts, average: quiet.average, sellers: quietStarts * sellersPerStart },
    /** Of those who are there more than in a quiet run, so many stay: the others found a job, fell ill or died. Alike, however good they are. */
    keep(part: number): void {
      unsure *= part;
      know = know.map(one => one * part);
    },
    /** `most`: how many can start this month at the most, all of them, those of a quiet run too. */
    month(now: TryingNow, most = Infinity): TryingMonth {
      if (!(now.customers > 0) || !Number.isFinite(now.without)) {
        throw new Error(
          `Nobody can share ${now.customers} dollars of customers, or compare it with ${now.without}`,
        );
      }
      if (now.cost !== last.cost || now.without !== last.without) {
        last = { cost: now.cost, without: now.without, average: trying.averageAt(now) };
      }
      const free = last.average;
      const carried = stays * (1 - finds) * unsure;
      /** So many more start than in a quiet run if an average seller is to earn this much. */
      const startsAt = (average: number): number =>
        now.customers / average -
        (now.beside ?? 0) -
        (atStart.customers / quiet.average - (atStart.beside ?? 0)) -
        carried -
        theySell(average, now.without);
      const [fewest, all] = [-quietStarts, Math.max(0, most) - quietStarts];
      let average = free;
      let starts = startsAt(free);
      const few = starts < fewest;
      if (few || starts > all) {
        // Nobody starts, or all who can: what each earns then follows from the customers and who is there.
        starts = few ? fewest : all;
        if (starts === Infinity) {
          throw new Error('Everybody would start, and nobody said how many can');
        }
        // Where having no job is worth less than nothing, `free` can be 0.
        let [low, high] = few || free > 0 ? [free, free] : [free, quiet.average];
        while (startsAt(low) < starts) {
          low /= 2;
        }
        while (startsAt(high) > starts) {
          high *= 2;
          if (!Number.isFinite(high)) {
            throw new Error(`No price is high enough for only ${starts} more to start`);
          }
        }
        average = where(startsAt, starts, low, high);
      }
      const sold = theySell(average, now.without);
      goOnAt(average, now.without);
      unsure = carried + starts;
      return {
        average,
        starts,
        unsure,
        there: unsure + know.reduce((sum, one) => sum + one, 0),
        sellers: unsure + sold,
      };
    },
  };
}
