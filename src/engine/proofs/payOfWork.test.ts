/**
 * Pay for each kind of work (../model/payOfWork.ts): the parts as pure functions, and all of them together in a small market for work
 * written here. The design with the list of proofs: docs/model/pay-by-kind.md.
 */
import { describe, expect, it } from 'vitest';
import {
  AGREED,
  beginHiring,
  beginPaidOnAverage,
  beginPayOfWork,
  beginWhoLooksWhere,
  meanWhereItReaches,
  meanWithMinimum,
  type Agreed,
  type FromTo,
  type KindOfWork,
  type PaySetup,
} from '../model/payOfWork';
import { random } from '../random';

const SEED = 1317;
const sum = (parts: readonly number[]): number => parts.reduce((all, one) => all + one, 0);
const off = (a: number, b: number): number => Math.abs(a - b);

interface World {
  readonly seen: string;
  readonly jobs: readonly number[];
  readonly kinds: readonly KindOfWork[];
  readonly level: readonly number[];
  readonly open: readonly number[];
  readonly find: number;
  readonly ends: number;
  readonly asked: number;
  readonly without: number;
  readonly elsewhere: number;
  readonly turn: number;
  readonly usualRise: number;
  readonly neverCut: number;
  readonly draw: () => number;
}

/** Drawn markets for work. The first kind is open to all, the last is closed, and those between are open, closed or both in parts. */
function drawn(count: number, change: Partial<World> = {}): World[] {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: count }, (_, k) => {
    const size = 3 + Math.floor(draw() * 6);
    const each = Array.from({ length: size }, (__, h) => h);
    return {
      seen: `seed ${SEED}, case ${k}`,
      jobs: each.map(() => between(1, 20)),
      kinds: each.map(() => ({ above: between(0.03, 0.7), stateSets: 0 })),
      level: each.map(h => (h === 0 ? 1 : 1 + Math.floor(draw() * 4))),
      open: each.map(h =>
        h === size - 1 ? 0 : h === 0 ? 1 : Math.min(1, Math.max(0, (draw() - 0.2) / 0.3)),
      ),
      find: between(0.05, 0.45),
      ends: between(0.005, 0.04),
      asked: between(0.001, 0.01),
      without: between(0.1, 0.8),
      elsewhere: between(0.1, 0.8),
      turn: between(0, 10),
      usualRise: between(0, 0.06),
      neverCut: between(0, 0.6),
      draw,
      ...change,
    };
  });
}

interface Month {
  readonly offered: readonly number[];
  readonly bargain: readonly number[];
  readonly without: readonly number[];
  readonly earns: readonly number[];
  readonly paid: readonly number[];
  readonly jobs: readonly number[];
  readonly looking: readonly number[];
  /** All pay of the month, by adding up: who stayed and who came. */
  readonly bill: readonly number[];
}

/** A small market for work: people lose jobs, look for others and find them. `lost` is the part of the jobs of each kind that goes. */
function market(
  world: World,
  lost: readonly number[],
  months: number,
  {
    agreed = 'with a new job',
    over = 24,
    minimum = 1,
  }: { agreed?: Agreed; over?: number; minimum?: number } = {},
): Month[] {
  const { jobs: jobs0, kinds, find, ends } = world;
  const each = jobs0.map((_, k) => k);
  const looks = beginWhoLooksWhere(world);
  const usual = looks(each.map(() => 1));
  const setup: PaySetup = { ...world, finds: usual.map(row => row.map(part => part * find)) };
  const pay = beginPayOfWork(setup);
  const average = kinds.map(() => beginPaidOnAverage(agreed, world));
  const hire = beginHiring(pay, looks, setup.finds);
  const jobs = [...jobs0];
  // As many look for work in each kind as makes the usual chance true.
  const looking = jobs.map(people => (ends * people) / find);
  let paid: readonly number[] = each.map(() => 1);
  return Array.from({ length: months }, (_, m) => {
    const wanted = jobs0.map((people, k) => people * (1 - lost[k]! * Math.min(1, (m + 1) / over)));
    const open = each.map(h => Math.max(0, wanted[h]! - jobs[h]! * (1 - ends)));
    const { finds, seek, chance, offered } = hire({ open, looking, news: { minimum } });
    const gone = each.map(k => Math.max(ends * jobs[k]!, jobs[k]! - wanted[k]!));
    const came = each.map(h => chance[h]! * seek[h]!);
    const before = [...jobs];
    each.forEach(k => {
      jobs[k] = jobs[k]! - gone[k]! + came[k]!;
      looking[k] = looking[k]! + gone[k]! - looking[k]! * sum(finds[k]!);
    });
    paid = each.map(k =>
      average[k]!({
        offered: offered.pay[k]!,
        without: offered.without[k]!,
        earns: offered.earns[k]!,
        hired: came[k]! / jobs[k]!,
      }),
    );
    return {
      offered: offered.pay,
      bargain: offered.bargain,
      without: offered.without,
      earns: offered.earns,
      paid,
      jobs: [...jobs],
      looking: [...looking],
      bill: each.map(k => (before[k]! - gone[k]!) * paid[k]! + came[k]! * offered.pay[k]!),
    };
  });
}
/** A part of all jobs of every kind that isn't closed goes. */
const crowd = ({ open }: World, part: number): number[] => open.map(one => (one > 0 ? part : 0));

describe('pay for each kind of work', () => {
  // Identity.
  it('PK1 without a shock no pay moves and nobody gets lost', () => {
    for (const agreed of AGREED) {
      for (const world of drawn(60)) {
        const people = sum(world.jobs) * (1 + world.ends / world.find);
        const none = world.jobs.map(() => 0);
        for (const now of market(world, none, 120, { agreed })) {
          now.offered.forEach((pay, k) => {
            expect(off(pay, 1), world.seen).toBeLessThan(1e-9);
            expect(off(now.paid[k]!, 1), world.seen).toBeLessThan(1e-9);
            expect(off(now.jobs[k]! / world.jobs[k]!, 1), world.seen).toBeLessThan(1e-9);
          });
          expect(off((sum(now.jobs) + sum(now.looking)) / people, 1), world.seen).toBeLessThan(
            1e-9,
          );
        }
      }
    }
  });

  it('PK1 nobody gets lost in a slump either', () => {
    for (const world of drawn(60)) {
      const people = sum(world.jobs) * (1 + world.ends / world.find);
      for (const now of market(world, crowd(world, 0.3), 120)) {
        expect(off((sum(now.jobs) + sum(now.looking)) / people, 1), world.seen).toBeLessThan(1e-9);
      }
    }
  });

  // Theory: a crowd that finds a kind full doesn't run there and back. Each month people know how many others look. By the chances of the
  // month before, 51 of these 60 markets swing for ever.
  it('PK12 after a slump pay never swings there and back month after month, however strongly people turn', () => {
    for (const world of drawn(60, { turn: 10 })) {
      const months = market(world, crowd(world, 0.3), 120).slice(24);
      world.jobs.forEach((_, k) => {
        const moves = months.slice(1).map(({ offered }, m) => offered[k]! - months[m]!.offered[k]!);
        moves.slice(2).forEach((move, m) => {
          const [first, second] = [moves[m]!, moves[m + 1]!];
          const swings = first * second < 0 && second * move < 0;
          const size = swings ? Math.min(...[first, second, move].map(Math.abs)) : 0;
          expect(size, world.seen).toBeLessThan(1e-9);
        });
      });
    }
  });

  // Theory: a shock that ends leaves pay on its way to a new rest. It is a long way, since people change their kind only between two jobs.
  it('PK13 after a slump that ends pay moves less from decade to decade', () => {
    for (const world of drawn(60)) {
      const months = market(world, crowd(world, 0.05), 481);
      const inYear = (year: number): number =>
        Math.max(
          ...world.jobs.map((_, k) =>
            off(months[12 * year]!.offered[k]!, months[12 * (year - 1)]!.offered[k]!),
          ),
        );
      expect(inYear(20), world.seen).toBeLessThan(inYear(10) + 1e-9);
      expect(inYear(40), world.seen).toBeLessThan(inYear(20) + 1e-9);
    }
  });

  it('PK12 what people find this month does not hang on what they believed before', () => {
    for (const world of drawn(200)) {
      const { jobs, ends, find, draw } = world;
      const looks = beginWhoLooksWhere(world);
      const usual = looks(jobs.map(() => 1)).map(row => row.map(part => part * find));
      const pay = beginPayOfWork({ ...world, finds: usual });
      const month = () => ({
        open: jobs.map(people => 3 * draw() * ends * people),
        looking: jobs.map(people => (5 * draw() * ends * people) / find),
      });
      const now = month();
      const [first, ...others] = Array.from({ length: 4 }, (_, k) => {
        const hire = beginHiring(pay, looks, usual);
        if (k > 0) {
          hire(month());
        }
        return hire(now).offered.pay;
      });
      others.forEach(other =>
        other.forEach((one, k) => expect(off(one, first![k]!), world.seen).toBeLessThan(1e-9)),
      );
    }
  });

  // Identity: people look by how many work there. No work is closed in parts for one person, so a kind that is open in part is an open and
  // a closed kind side by side.
  it('PK14 a kind that is open in part takes and loses people as an open and a closed kind do together', () => {
    for (const world of drawn(200)) {
      const { jobs, open, level, draw } = world;
      const worth = jobs.map(() => 0.8 + 0.4 * draw());
      const part = open[1]!;
      const cut = (all: readonly number[], first: number, second: number): number[] => [
        all[0]!,
        first,
        ...all.slice(2),
        second,
      ];
      const own = jobs[1]!;
      const whole = beginWhoLooksWhere(world)(worth);
      const apart = beginWhoLooksWhere({
        ...world,
        jobs: cut(jobs, part * own, (1 - part) * own),
        level: cut(level, level[1]!, level[1]!),
        open: cut(open, 1, 0),
      })(cut(worth, worth[1]!, worth[1]!));
      jobs.forEach((_, h) => {
        if (h === 1) {
          return;
        }
        // Nobody can come into the closed half, and as many into the open one as into both together.
        expect(apart[h]!.at(-1), world.seen).toBe(0);
        expect(off(apart[h]![1]!, whole[h]![1]!), world.seen).toBeLessThan(1e-12);
      });
    }
  });

  // Accounting: at the start as many leave each kind for others as come to it.
  it('PK15 in a normal year as many come to each kind as leave it, however much of it is closed', () => {
    for (const world of drawn(200)) {
      const { jobs } = world;
      const looks = beginWhoLooksWhere(world)(jobs.map(() => 1));
      jobs.forEach((people, k) => {
        const came = sum(jobs.map((others, h) => others * looks[h]![k]!));
        expect(off(came, people), world.seen).toBeLessThan(1e-9);
      });
    }
  });

  // Theory: who finds work less easily has less without the job, so asks for less.
  it('PK2 smaller chances to find work never raise what a new job is offered', () => {
    for (const world of drawn(100)) {
      const { draw } = world;
      const looks = beginWhoLooksWhere(world)(world.jobs.map(() => 1));
      const finds = looks.map(row => row.map(part => part * world.find));
      const pay = beginPayOfWork({ ...world, finds });
      const fewer = finds.map(row => row.map(one => one * (0.2 + 0.8 * draw())));
      const [usual, less] = [finds, fewer].map(chances => pay.offered({ finds: chances }).pay);
      // Where nobody can be better off elsewhere at the start, a smaller chance is worse.
      less!.forEach((one, k) => expect(one, world.seen).toBeLessThanOrEqual(usual![k]! + 1e-9));
    }
  });

  // Consequence of the bargain, worked out by hand for one kind of work.
  it('PK3 near the start pay answers the part of people out of work as the formula says', () => {
    for (const world of drawn(200)) {
      const { without, ends, asked, find } = world;
      const pay = beginPayOfWork({ ...world, kinds: [world.kinds[0]!], finds: [[find]] });
      const get = pay.workersGet[0]!;
      const share = (chance: number): number => (asked + ends) / (asked + ends + chance);
      const u = share(find);
      const byHand = (-(1 - without) * (1 - get) * u) / (get + (1 - get) * u);
      const near = find * 1.0001;
      const moved = Math.log(pay.offered({ finds: [[near]] }).pay[0]!) / Math.log(share(near) / u);
      expect(off(moved, byHand), world.seen).toBeLessThan(1e-3);
      expect(byHand, world.seen).toBeLessThan(0);
      expect(byHand, world.seen).toBeGreaterThan(-(1 - without));
    }
  });

  // Theory: nobody works for less than they have without the job, and nobody hires for more than a place earns.
  it('PK4 the bargain lies between what people have without the job and what the place earns', () => {
    for (const world of drawn(60)) {
      for (const now of market(world, crowd(world, 0.4), 90)) {
        now.bargain.forEach((pay, k) => {
          expect(pay, world.seen).toBeGreaterThanOrEqual(now.without[k]! - 1e-9);
          expect(pay, world.seen).toBeLessThanOrEqual(now.earns[k]! + 1e-9);
        });
      }
    }
  });

  // Theory: a crowd reaches as far as the door is open.
  it('PK5, PK6 a crowd lowers new pay where it can do the work, and nowhere else', () => {
    for (const world of drawn(100, { elsewhere: 0.4, turn: 5 })) {
      const size = world.jobs.length;
      // Kind 1 loses jobs. Kind 0 is open to all, the last is closed, and nobody else can leave for it.
      const level = world.level.map((one, k) => (k === 1 ? 2 : one));
      const open = world.open.map((one, k) => (k === 1 ? 1 : one));
      const lost = world.jobs.map((_, k) => (k === 1 ? 0.3 : 0));
      const last = market({ ...world, level, open }, lost, 48).at(-1)!;
      expect(last.offered[0], world.seen).toBeLessThan(1);
      expect(off(last.offered[size - 1]!, 1), world.seen).toBeLessThan(1e-9);
      expect(off(last.jobs[size - 1]! / world.jobs[size - 1]!, 1), world.seen).toBeLessThan(1e-9);
      // With nobody able to change, only the kind that lost jobs pays less.
      const apart = { ...world, level, open: world.open.map(() => 0) };
      market(apart, lost, 48)
        .at(-1)!
        .offered.forEach((pay, k) => {
          if (k === 1) {
            expect(pay, world.seen).toBeLessThan(1);
          } else {
            expect(off(pay, 1), world.seen).toBeLessThan(1e-9);
          }
        });
    }
  });

  // P2: pay that only rises more slowly is no cut, and of a faster fall a part never comes.
  it('PK7 who keeps the job never loses pay faster than pay in money can fall', () => {
    for (const agreed of AGREED) {
      for (const { draw, seen, usualRise, neverCut } of drawn(200)) {
        const average = beginPaidOnAverage(agreed, { usualRise, neverCut });
        let before = 1;
        for (let m = 0; m < 60; m++) {
          const offered = 0.3 + 0.7 * draw();
          const now = average({ offered, without: 0.2 * draw(), earns: 1.2, hired: 0 });
          const wished = agreed === 'every year' ? Math.max(0, before - offered) / 12 : 0;
          const most =
            Math.min(wished, usualRise / 12) +
            (1 - neverCut) * Math.max(0, wished - usualRise / 12);
          expect(before - now, seen).toBeLessThanOrEqual(most + 1e-12);
          before = now;
        }
      }
    }
  });

  it('PK8 nobody is paid below the minimum, and a higher one never lowers the average', () => {
    for (const world of drawn(60)) {
      const { draw } = world;
      const kinds = world.kinds.map(kind => ({
        ...kind,
        minimum: { part: 0.1 + 0.7 * draw(), spread: 0.1 + 0.7 * draw() },
      }));
      const [usual, higher] = [1, 1.1].map(minimum =>
        market({ ...world, kinds }, crowd(world, 0.3), 36, { minimum }),
      );
      usual!.forEach(({ offered }, m) =>
        offered.forEach((pay, k) => {
          expect(pay, world.seen).toBeGreaterThanOrEqual(kinds[k]!.minimum.part - 1e-12);
          expect(higher![m]!.offered[k]!, world.seen).toBeGreaterThanOrEqual(pay - 1e-9);
        }),
      );
    }
  });

  // Against adding up one by one: 100,000 people whose pay is spread as a bell curve of its logarithm.
  it('PK8 the average with a minimum is what adding up one by one gives', () => {
    const draw = random(SEED);
    for (const [mean, least, spread] of [
      [1, 0.5, 0.5],
      [0.9, 0.8, 0.3],
      [1, 0.2, 0.8],
    ] as const) {
      const people = Array.from({ length: 100_000 }, () => {
        const luck = Math.sqrt(-2 * Math.log(1 - draw())) * Math.cos(2 * Math.PI * draw());
        return Math.max(least, mean * Math.exp(spread * luck - spread ** 2 / 2));
      });
      expect(off(sum(people) / people.length, meanWithMinimum(mean, least, spread))).toBeLessThan(
        0.01,
      );
    }
  });

  // Informal jobs pay what both agree on. So the law can ask for more than a whole kind of work earns on average, and still be the law.
  it('PK8 where the minimum reaches only a part, the others are paid what they agree on', () => {
    const draw = random(SEED);
    const [least, spread, reaches] = [1.3, 0.5, 0.25];
    const people = Array.from({ length: 200_000 }, () => {
      const luck = Math.sqrt(-2 * Math.log(1 - draw())) * Math.cos(2 * Math.PI * draw());
      const agreed = 0.8 * Math.exp(spread * luck - spread ** 2 / 2);
      return draw() < reaches ? Math.max(least, agreed) : agreed;
    });
    const mean = meanWhereItReaches(0.8, least, { spread, reaches });
    expect(off(sum(people) / people.length, mean)).toBeLessThan(0.01);
    for (const world of drawn(60)) {
      const finds = world.kinds.map((_, k) =>
        world.kinds.map((__, h) => (h === k ? world.find : 0)),
      );
      const withLaw = (law: { part: number; spread: number; reaches?: number }) =>
        beginPayOfWork({
          ...world,
          finds,
          kinds: world.kinds.map(kind => ({ ...kind, minimum: law })),
        });
      const news = { finds };
      for (const pay of withLaw({ part: least, spread, reaches }).offered(news).pay) {
        expect(off(pay, 1), world.seen).toBeLessThan(1e-9);
      }
      const higher = withLaw({ part: least, spread, reaches }).offered({ ...news, minimum: 1.1 });
      for (const pay of higher.pay) {
        expect(pay, world.seen).toBeGreaterThan(1);
      }
      // Reaching all is as before, to the last bit, and what can't be true is refused.
      const law = { part: 0.6, spread };
      expect(withLaw({ ...law, reaches: 1 }).offered(news)).toEqual(withLaw(law).offered(news));
      expect(() => withLaw({ part: least, spread, reaches: 0.8 })).toThrow('minimum by law');
    }
  });

  it('PK9 where the state sets all pay of a kind, no crowd moves it', () => {
    for (const world of drawn(60)) {
      const kinds = world.kinds.map((kind, k) => (k === 0 ? { ...kind, stateSets: 1 } : kind));
      for (const { offered } of market({ ...world, kinds }, crowd(world, 0.3), 48)) {
        expect(off(offered[0]!, 1), world.seen).toBeLessThan(1e-12);
      }
    }
  });

  // Identity: the pay of all is what those who stayed and those who came are paid, no dollar more or less.
  it('PK10 all pay adds up from who stayed and who came', () => {
    for (const world of drawn(60)) {
      const [kind] = [0];
      let before = { jobs: world.jobs[kind]!, paid: 1 };
      for (const now of market(world, crowd(world, 0.3), 60)) {
        const all = now.jobs[kind]! * now.paid[kind]!;
        const came = now.jobs[kind]! - Math.min(before.jobs * (1 - world.ends), now.jobs[kind]!);
        const stayed = now.jobs[kind]! - came;
        // Nobody who stays is better off without the job, so at this end their pay stands.
        const held = Math.max(before.paid, now.without[kind]!);
        expect(off(all, stayed * held + came * now.offered[kind]!) / all, world.seen).toBeLessThan(
          1e-9,
        );
        before = { jobs: now.jobs[kind]!, paid: now.paid[kind]! };
      }
    }
  });

  it('PK11 one kind cut in two alike halves gives the same as before', () => {
    for (const world of drawn(60)) {
      const twice = <T>(list: readonly T[], half: (one: T) => T = one => one): T[] => [
        half(list[0]!),
        ...list.slice(1),
        half(list[0]!),
      ];
      const cut: World = {
        ...world,
        jobs: twice(world.jobs, one => one / 2),
        kinds: twice(world.kinds),
        level: twice(world.level),
        open: twice(world.open),
      };
      const whole = market(world, crowd(world, 0.2), 60);
      const halves = market(cut, crowd(cut, 0.2), 60);
      whole.forEach(({ offered }, m) =>
        offered.forEach((pay, k) =>
          expect(off(halves[m]!.offered[k]!, pay), world.seen).toBeLessThan(1e-9),
        ),
      );
    }
  });

  it('refuses a kind of work in which there is nothing to share', () => {
    const finds: FromTo = [[0.3]];
    const setup = { ends: 0.02, asked: 0.004, without: 0.6, finds };
    expect(() => beginPayOfWork({ ...setup, kinds: [{ above: 0, stateSets: 0 }] })).toThrow('gain');
    expect(() =>
      beginPayOfWork({ ...setup, without: 1.1, kinds: [{ above: 0.2, stateSets: 0 }] }),
    ).toThrow('gain');
  });
});
