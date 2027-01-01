/**
 * Starting for oneself, month by month, for one kind of business: how many more or fewer are there than in a quiet run, who doesn't know yet how
 * good they are and who does. Where nothing moves, each number here is exactly 0. trying.ts holds the rule and says where it ends.
 * People take this month for what lasts. Design: docs/model/own-business.md. Proofs: tryingNow.test.ts.
 */
import { above, beginTrying, type TryingNow, type TryingSetup } from './trying';
import { sumOf } from './numbers';
import { where } from './where';

/** A month of it. All counts of people are more or fewer than in a quiet run. */
export interface TryingMonth {
  /** What an average seller earns now. */
  readonly average: number;
  readonly starts: number;
  /** Of those who have nothing else, so many begin. They aren't in `starts`. */
  readonly needStarts: number;
  readonly there: number;
  readonly unsure: number;
  /** What all who are there sell together, in average sellers. */
  readonly sellers: number;
  /** Of these, those who came on top. Never fewer than none. */
  readonly came: Count;
  /** Those of them who have nothing else to live on are counted here instead. */
  readonly need: Count;
  /** And those of a quiet run with who follows them: fewer have gone for good, more have stayed longer. */
  readonly before: Count;
}
/** So many people, and what they sell together, in average sellers. */
export interface Count {
  readonly there: number;
  readonly sellers: number;
}

/** So many times as many as there are is as good as everybody. */
const FAR_MORE = 1e6;
/** How close the search for who stops first comes, a part of the answer, and how near to nobody it goes. */
const [NEAR, NEARLY] = [1e-9, 1e-6];
/** How finely people are told apart by how much they sell: steps of a twentieth of the spread, four spreads to each side. */
const [STEPS, REACH] = [160, 4];

/** Counted in pairs: people, and what they sell. From the first step up to each, and from each up to the last. */
interface Sums {
  readonly below: Float64Array;
  readonly above: Float64Array;
}

/** How those from before differ in what it is worth to them to be their own master, in money a month. */
export interface FromBefore {
  /** In equal parts of them, the last ones first: how much more it is worth to each part than to the last one. */
  readonly more: readonly number[];
  /** The part of them to whom it is worth no more than `by` more. */
  readonly within: (by: number) => number;
}
/** All alike. */
const SAME: FromBefore = { more: [0], within: by => (by > 0 ? 1 : 0) };
/** Everything a month asks. What a start costs those from before hangs on what a month is worth to them, and is `cost` without it. */
export interface TryingThen extends TryingNow {
  readonly costAt?: (without: number) => number;
  /**
   * Who has nothing else to live on: how many could begin this month, what a try costs them and what a month without it is worth to them.
   * They come first. At a worth of 0 they go on for whatever it brings.
   */
  readonly need?: { readonly most: number; readonly cost: number; readonly without: number };
}

export function beginTryingNow(
  setup: TryingSetup,
  atStart: TryingNow,
  { more: likeMore, within }: FromBefore = SAME,
) {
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
  /** What somebody has to sell for it to pay, in average sellers. Who has nothing else needs to sell anything at all, whatever it brings. */
  const lineAt = (average: number, without: number): number =>
    without === 0 ? 0 : without / average;
  /** Of those in a step who know, the part for whom going on pays. */
  const goesOn = (i: number, average: number, without: number): number =>
    Math.min(1, Math.max(0, (kinds[i]!.low + width - lineAt(average, without)) / width));

  const quiet = trying.settle(atStart);
  const quietSellers = atStart.customers / quiet.average - (atStart.beside ?? 0);
  // For one start a month: so many who don't know, and so many in each step who do.
  const unsurePerStart = 1 / (1 - stays * (1 - finds));
  const parts = likeMore.map(more => {
    const stayed = kinds.map((_, i) => goesOn(i, quiet.average, atStart.without - more));
    const know = kinds.map(
      ({ part }, i) => (stayed[i]! * stays * finds * part * unsurePerStart) / stops,
    );
    return {
      ...{ more, stayed, know },
      people: unsurePerStart + sumOf(know),
      sellers: know.reduce((sum, one, i) => sum + one * kinds[i]!.sells, unsurePerStart),
    };
  });
  /** People in each part. All parts are the same size, and together they sell what those of a quiet run sell. */
  const inPart = quietSellers / parts.reduce((sum, one) => sum + one.sellers / one.people, 0);
  const startsOf = parts.map(({ people }) => inPart / people);
  const quietStarts = sumOf(startsOf);

  /** Where fewer start than in a quiet run: to whom it is worth no more than so much more than to the last one, they have stopped starting. */
  let [line, lineNow] = [0, 0];
  /** What an average seller earns where starting is just worth it. It takes a search, so it is kept until cost or jobs change. */
  let last = { cost: atStart.cost, without: atStart.without, average: quiet.average };
  /**
   * Some of those who are there. `always` is how many of them there are in a quiet run. All else is counted from that: how many more or fewer
   * don't know yet, and how many know, by step.
   */
  const some = (
    always: { readonly unsure: number; readonly know: readonly number[] },
    stayed: readonly number[],
    more?: number,
  ) => ({
    ...{ always, stayed, more },
    unsure: 0,
    know: new Float64Array(STEPS),
    /** The part of each step, from its best down, where somebody is. Who passed the line once goes only when it rises further. */
    filled: Float64Array.from(stayed),
    sums: undefined as Sums | undefined,
  });
  type Some = ReturnType<typeof some>;
  /** Those of a quiet run with the ones who follow them, and those who came on top. The first like it best, so each go by their own worth. */
  const those = parts.map(({ know, stayed, more }, p) =>
    some(
      { unsure: startsOf[p]! * unsurePerStart, know: know.map(one => startsOf[p]! * one) },
      stayed,
      more,
    ),
  );
  const others = some({ unsure: 0, know: kinds.map(() => 0) }, parts[0]!.stayed);
  const inNeed = some({ unsure: 0, know: kinds.map(() => 0) }, parts[0]!.stayed);
  const everybody = [...those, others, inNeed];
  /** Of those of a step who know, how many are still there more than in a quiet run, if an average seller earns this much. */
  function knowIn({ always, stayed, unsure, know, filled }: Some, i: number, on: number): number {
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
  const worthTo = (one: Some, now: TryingThen): number =>
    one === inNeed
      ? (now.need?.without ?? now.without)
      : one.more === undefined
        ? now.without
        : (now.toThose ?? now.without) - one.more;
  /**
   * Of those who know, how many are there and what they sell, if nobody of the steps below goes on and all above do. They are added up once a
   * month: for each average only the step with the line in it is worked out anew.
   */
  function addUp(one: Some): Sums {
    const [below, above] = [new Float64Array(2 * STEPS + 2), new Float64Array(2 * STEPS + 2)];
    for (let i = 0; i < STEPS; i++) {
      const [none, j] = [knowIn(one, i, 0), STEPS - 1 - i];
      below[2 * i + 2] = below[2 * i]! + none;
      below[2 * i + 3] = below[2 * i + 1]! + none * kinds[i]!.sells;
      const all = knowIn(one, j, 1);
      above[2 * j] = above[2 * j + 2]! + all;
      above[2 * j + 1] = above[2 * j + 3]! + all * kinds[j]!.sells;
    }
    return { below, above };
  }
  function whoKnow(one: Some, average: number, now: TryingThen): Count {
    const without = worthTo(one, now);
    const { below, above } = (one.sums ??= addUp(one));
    const at = Math.floor((lineAt(average, without) - kinds[0]!.low) / width);
    // One step to each side, in case rounding puts the line there.
    const from = Math.min(STEPS, Math.max(0, at - 1));
    const to = Math.min(STEPS, Math.max(from, at + 2));
    let [there, sellers] = [
      below[2 * from]! + above[2 * to]!,
      below[2 * from + 1]! + above[2 * to + 1]!,
    ];
    for (let i = from; i < to; i++) {
      const know = knowIn(one, i, goesOn(i, average, without));
      there += know;
      sellers += know * kinds[i]!.sells;
    }
    return { there, sellers };
  }
  /** What they sell together, in average sellers. */
  const theySell = (average: number, now: TryingThen): number =>
    everybody.reduce((sum, one) => sum + whoKnow(one, average, now).sellers, 0);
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
    [one.know, one.filled, one.sums] = [next, reach, undefined];
  }

  return {
    quiet: { starts: quietStarts, average: quiet.average, sellers: quietSellers },
    /** Of those who came, so many stay: the others found a job, fell ill or died. Alike, however good they are. */
    keep(part: number, ofNeed = part): void {
      for (const [one, stay] of [
        [others, part],
        [inNeed, ofNeed],
      ] as const) {
        one.unsure *= stay;
        one.know = one.know.map(all => all * stay);
        one.sums = undefined;
      }
    },
    /** What a month would bring. Nothing moves by asking. */
    wouldBe: (now: TryingThen, most = Infinity): TryingMonth => plan(now, most),
    /** `most`: how many can start this month at the most, all of them, those of a quiet run too. */
    month(now: TryingThen, most = Infinity): TryingMonth {
      const month = plan(now, most);
      for (const one of everybody) {
        goOnAt(one, month.average, worthTo(one, now));
        one.unsure *= stays * (1 - finds);
      }
      const fewer = missing(-month.starts);
      // What those who don't know yet bring to each step next month hangs on how many they are.
      those.forEach((one, p) => (one.unsure -= fewer[p]!));
      others.unsure += Math.max(0, month.starts);
      inNeed.unsure += month.needStarts;
      everybody.forEach(one => (one.sums = undefined));
      line = month.starts < 0 ? lineNow : 0;
      return month;
    },
  };

  /** Where fewer start than in a quiet run, those are missing who would have followed: the ones who like it least first. */
  function missing(fewer: number): number[] {
    let left = Math.max(0, fewer);
    return startsOf.map(one => {
      const here = Math.min(one, left);
      left -= here;
      return here;
    });
  }
  /** How many fewer start where it isn't worth it for those to whom it is worth no more than `by` more than to the last one. */
  function fewerWithin(by: number): number {
    const parted = within(by) * startsOf.length;
    return startsOf.reduce((sum, one, p) => sum + one * Math.min(1, Math.max(0, parted - p)), 0);
  }

  function plan(now: TryingThen, most: number): TryingMonth {
    if (!(now.customers > 0) || !Number.isFinite(now.without)) {
      throw new Error(
        `Nobody can share ${now.customers} dollars of customers, or compare it with ${now.without}`,
      );
    }
    if (now.cost !== last.cost || now.without !== last.without) {
      last = { cost: now.cost, without: now.without, average: trying.averageAt(now) };
    }
    const free = last.average;
    const carried = stays * (1 - finds) * everybody.reduce((sum, { unsure }) => sum + unsure, 0);
    let needStarts = now.need?.most ?? 0;
    /** So many more start than in a quiet run if an average seller is to earn this much. */
    const startsAt = (average: number): number =>
      now.customers / average -
      (now.beside ?? 0) -
      (atStart.customers / quiet.average - (atStart.beside ?? 0)) -
      carried -
      needStarts -
      theySell(average, now);
    const [fewest, all] = [-quietStarts, Math.max(0, most) - quietStarts];
    /** Who starts beside those in need, and what an average seller earns then. */
    const settled = (): readonly [average: number, starts: number] => {
      const wanted = startsAt(free);
      const [average, starts] = wanted < 0 ? fewerStart(now, free, startsAt) : [free, wanted];
      const few = starts < fewest;
      if (!few && !(starts > all)) {
        return [average, starts];
      }
      // Nobody starts, or all who can: what each earns then follows from the customers and who is there.
      const those = few ? fewest : all;
      if (those === Infinity) {
        throw new Error('Everybody would start, and nobody said how many can');
      }
      // Where having no job is worth less than nothing, `free` can be 0.
      let [low, high] = few || average > 0 ? [average, average] : [average, quiet.average];
      while (startsAt(low) < those) {
        low /= 2;
      }
      while (startsAt(high) > those) {
        high *= 2;
        if (!Number.isFinite(high)) {
          throw new Error(`No price is high enough for only ${those} more to start`);
        }
      }
      return [where(startsAt, those, low, high), those];
    };
    let [average, starts] = settled();
    if (now.need && needStarts > 0) {
      const lowest = trying.averageAt({ cost: now.need.cost, without: worthTo(inNeed, now) });
      if (average < lowest) {
        // Not all in need find a try worth its cost. Then nobody else begins, and of those from before only who likes it enough.
        const fewer = fewerAt(now, lowest);
        needStarts = 0;
        const room = startsAt(lowest) + fewer;
        if (room > 0) {
          [average, starts, needStarts] = [lowest, -fewer, Math.min(now.need.most, room)];
        } else {
          // Nor does any of them, and each earns what customers leave.
          [average, starts] = settled();
        }
      }
    }
    const waits = stays * (1 - finds);
    const count = (one: Some, more: number): Count => {
      const [unsure, know] = [waits * one.unsure + more, whoKnow(one, average, now)];
      return { there: unsure + know.there, sellers: unsure + know.sellers };
    };
    const fewer = missing(-starts);
    const [came, need] = [count(others, Math.max(0, starts)), count(inNeed, needStarts)];
    const before = those
      .map((one, p) => count(one, -fewer[p]!))
      .reduce((sum, one) => ({
        there: sum.there + one.there,
        sellers: sum.sellers + one.sellers,
      }));
    return {
      ...{ average, starts, needStarts, came, need, before },
      unsure: carried + starts + needStarts,
      there: came.there + need.there + before.there,
      sellers: came.sellers + need.sellers + before.sellers,
    };
  }
  /** How many fewer of those from before start where an average seller earns this little. Marks who has stopped. */
  function fewerAt(now: TryingThen, average: number): number {
    const theirs = now.toThose ?? now.without;
    const need = (by: number): number => {
      const without = theirs - by;
      return -trying.averageAt({ cost: now.costAt?.(without) ?? now.cost, without });
    };
    lineNow = 0;
    if (need(0) >= -average) {
      return 0;
    }
    let high = likeMore[1] ?? 0;
    while (high > 0 && need(high) < -average && fewerWithin(high) < (1 - NEARLY) * quietStarts) {
      high *= 2;
    }
    lineNow =
      high > 0 && need(high) >= -average ? where(by => -need(by), average, 0, high, NEAR) : high;
    return high > 0 ? fewerWithin(lineNow) : quietStarts;
  }
  /**
   * Nobody comes on top at `free`. As long as a start is worth it to the last one from before, all of these go on starting, and each earns what
   * customers leave. Below that the last ones stop first, up to where it is worth it to the next.
   */
  function fewerStart(
    now: TryingThen,
    free: number,
    startsAt: (average: number) => number,
  ): readonly [average: number, starts: number] {
    const theirs = now.toThose ?? now.without;
    const need = (by: number): number => {
      const without = theirs - by;
      return trying.averageAt({ cost: now.costAt?.(without) ?? now.cost, without });
    };
    const lowest = theirs === now.without ? free : need(0);
    if (lowest < free && startsAt(lowest) >= 0) {
      return [where(startsAt, 0, lowest, free), 0];
    }
    lineNow = 0;
    if (likeMore.length > 1) {
      // Where it is worth it however little it brings, there is room for everybody. The search needs a number for that.
      const over = (by: number): number =>
        Math.max(-FAR_MORE * quietSellers, -startsAt(need(by))) - fewerWithin(by);
      let [low, high] = [0, line > 0 ? line : likeMore[1]! / 8];
      while (over(high) > 0 && fewerWithin(high) < (1 - NEARLY) * quietStarts) {
        [low, high] = [high, 2 * high];
      }
      lineNow = over(high) > 0 ? high : where(over, 0, low, high, NEAR);
      const average = need(lineNow);
      return [average, Math.min(0, startsAt(average))];
    }
    return [lowest, startsAt(lowest)];
  }
}
