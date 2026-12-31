/**
 * Starting for oneself, month by month, for one kind of business: how many more or fewer are there than in a quiet run, who doesn't know yet how
 * good they are and who does. Where nothing moves, each number here is exactly 0. trying.ts holds the rule and says where it ends.
 * People take this month for what lasts. Design: docs/model/own-business.md. Proofs: tryingNow.test.ts.
 */
import { above, beginTrying, type TryingNow, type TryingSetup } from './trying';
import { where } from './where';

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
  /**
   * Some of those who are there. `always` is how many of them there are in a quiet run. All else is counted from that: how many more or fewer
   * don't know yet, and how many know, by step.
   */
  const some = (always: { readonly unsure: number; readonly know: readonly number[] }) => ({
    always,
    unsure: 0,
    know: new Float64Array(STEPS),
    /** The part of each step, from its best down, where somebody is. Who passed the line once goes only when it rises further. */
    filled: Float64Array.from(stayed),
  });
  type Some = ReturnType<typeof some>;
  /** Those of a quiet run with the ones who follow them, and those who came on top. The first like it best, so each go by their own worth. */
  const those = some({ unsure: quietUnsure, know: quietKnow });
  const others = some({ unsure: 0, know: quietKnow.map(() => 0) });
  /** Of those of a step who know, how many are still there more than in a quiet run, if an average seller earns this much. */
  function knowIn({ always, unsure, know, filled }: Some, i: number, on: number): number {
    const was = filled[i]!;
    const keeps = on < was ? on / was : 1;
    const learn = stays * finds * kinds[i]!.part;
    return (
      keeps * stays * know[i]! +
      (keeps - 1) * stays * always.know[i]! +
      on * learn * unsure +
      (on - stayed[i]!) * learn * always.unsure
    );
  }
  const worthTo = (one: Some, now: TryingNow): number =>
    one === those ? (now.toThose ?? now.without) : now.without;
  /** Of a step, all who know. */
  const allIn = (i: number, average: number, now: TryingNow): number =>
    knowIn(those, i, goesOn(i, average, worthTo(those, now))) +
    knowIn(others, i, goesOn(i, average, worthTo(others, now)));
  /** What they sell together, in average sellers. */
  function theySell(average: number, now: TryingNow): number {
    let sellers = 0;
    for (let i = 0; i < STEPS; i++) {
      sellers += allIn(i, average, now) * kinds[i]!.sells;
    }
    return sellers;
  }
  /** Ends their month: who gave up is gone, and up to where each step is filled. */
  function goOnAt(one: Some, average: number, without: number): void {
    const { always, unsure, know, filled } = one;
    const [next, reach] = [new Float64Array(STEPS), new Float64Array(STEPS)];
    for (let i = 0; i < STEPS; i++) {
      const [on, was] = [goesOn(i, average, without), filled[i]!];
      next[i] = knowIn(one, i, on);
      const old = (on < was ? on / was : 1) * stays * (always.know[i]! + know[i]!);
      const came = on * stays * finds * kinds[i]!.part * (always.unsure + unsure);
      reach[i] = on <= was || old + came <= 0 ? on : (old * was + came * on) / (old + came);
    }
    [one.know, one.filled] = [next, reach];
  }

  return {
    quiet: { starts: quietStarts, average: quiet.average, sellers: quietStarts * sellersPerStart },
    /** Of those who are there more than in a quiet run, so many stay: the others found a job, fell ill or died. Alike, however good they are. */
    keep(part: number): void {
      for (const one of [those, others]) {
        one.unsure *= part;
        one.know = one.know.map(all => all * part);
      }
    },
    /** What a month would bring. Nothing moves by asking. */
    wouldBe: (now: TryingNow, most = Infinity): TryingMonth => plan(now, most).month,
    /** `most`: how many can start this month at the most, all of them, those of a quiet run too. */
    month(now: TryingNow, most = Infinity): TryingMonth {
      const { month } = plan(now, most);
      for (const one of [those, others]) {
        goOnAt(one, month.average, worthTo(one, now));
        one.unsure *= stays * (1 - finds);
      }
      // Where fewer start than in a quiet run, those are missing who would have followed.
      those.unsure += Math.min(0, month.starts);
      others.unsure += Math.max(0, month.starts);
      return month;
    },
  };

  function plan(now: TryingNow, most: number): { readonly month: TryingMonth } {
    if (!(now.customers > 0) || !Number.isFinite(now.without)) {
      throw new Error(
        `Nobody can share ${now.customers} dollars of customers, or compare it with ${now.without}`,
      );
    }
    if (now.cost !== last.cost || now.without !== last.without) {
      last = { cost: now.cost, without: now.without, average: trying.averageAt(now) };
    }
    const free = last.average;
    const carried = stays * (1 - finds) * (those.unsure + others.unsure);
    /** So many more start than in a quiet run if an average seller is to earn this much. */
    const startsAt = (average: number): number =>
      now.customers / average -
      (now.beside ?? 0) -
      (atStart.customers / quiet.average - (atStart.beside ?? 0)) -
      carried -
      theySell(average, now);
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
    let whoKnow = 0;
    let sold = 0;
    for (let i = 0; i < STEPS; i++) {
      const one = allIn(i, average, now);
      whoKnow += one;
      sold += one * kinds[i]!.sells;
    }
    const unsureNow = carried + starts;
    return {
      month: {
        average,
        starts,
        unsure: unsureNow,
        there: unsureNow + whoKnow,
        sellers: unsureNow + sold,
      },
    };
  }
}
