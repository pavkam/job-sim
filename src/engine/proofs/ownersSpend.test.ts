/** What people spend who own something, when the rate that they expect moves. Equations: docs/model/equations.md. */
import { describe, expect, it } from 'vitest';
import type { ExpectedNow } from '../model/capitalCost';
import { beginOwnersSpend, type OwnersSetup } from '../model/ownersSpend';
import { comesBack } from '../model/ratePath';
import { random } from '../random';

const FOR_GOOD = Infinity;
const AT_THE_BANK = 0;
const AHEAD = 60;

/** Owners and paths of the rate from one seed each. A failing proof names the seed. */
const CASES = Array.from({ length: 100 }, (_, n) => {
  const seed = 11001 + n;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const setup: OwnersSetup = {
    owned: [AT_THE_BANK, between(1, 20), FOR_GOOD].map(years => ({
      amount0: between(1, 100),
      years,
    })),
    asked: between(0.025, 0.12),
    moves: between(0.1, 0.8),
    ahead: AHEAD,
    shortLater: 0,
  };
  return { name: `seed ${seed}`, setup, next, between };
});
/** What is expected from the distance of the real rate from its start in each month to come. */
const expects = (distance: (month: number) => number): ExpectedNow => {
  const sums = [0];
  return {
    rateMoved: years => {
      const months = Math.max(1, Math.round(years * 12));
      while (sums.length <= months) {
        sums.push(sums[sums.length - 1]! + distance(sums.length - 1));
      }
      return sums[months]! / months;
    },
    inflationMoved: () => 0,
  };
};
const only = (setup: OwnersSetup, years: number): OwnersSetup => ({
  ...setup,
  owned: [{ amount0: 1, years }],
});
const spentBy = (setup: OwnersSetup, now: ExpectedNow): number =>
  beginOwnersSpend(setup)(now).spending;

describe('what owners spend when the rate moves', () => {
  it('OW1 while nobody expects anything to move, owners spend what they did', () => {
    for (const { name, setup } of CASES) {
      const now = beginOwnersSpend(setup)(expects(() => 0));
      expect(now, name).toEqual({ worth: [1, 1, 1], spending: 1, awayAtEnd: 0, withoutEnd: false });
    }
  });

  // The two halves of the design in one: e percent more for who owns what pays for good, 1 - e percent less for who has money.
  it('OW2 a point less for a year makes owners of companies spend more, and those with money at the bank less', () => {
    for (const { name, setup } of CASES) {
      const year = expects(month => (month < 12 ? -0.01 : 0));
      const forGood = 100 * (spentBy(only(setup, FOR_GOOD), year) - 1);
      const money = 100 * (spentBy(only(setup, AT_THE_BANK), year) - 1);
      // Some of the year's cut lies behind some of the spending. What is asked for a year is the most that this can take off.
      const near = 1.5 * setup.asked;
      expect(Math.abs(forGood - setup.moves), name).toBeLessThan(near);
      expect(Math.abs(money + (1 - setup.moves)), name).toBeLessThan(near);
      expect(forGood - money, name).toBeGreaterThan(1 - near);
      expect(forGood, name).toBeGreaterThan(0);
      expect(money, name).toBeLessThan(0);
    }
  });

  // docs/research/owners_and_machines.md, 3: who lives from wealth alone spends e d + (1 - e) r of it, and a steady profit is worth 1 / r.
  it('OW3 where the rate moves for good, owners spend what the textbook says', () => {
    for (const { name, setup, between } of CASES) {
      const { asked, moves } = setup;
      const rate = asked * between(0.6, 1.4);
      const long = { ...setup, ahead: 900 };
      const now = expects(() => rate - asked);
      const part = (moves * asked + (1 - moves) * rate) / asked;
      expect(spentBy(only(long, AT_THE_BANK), now) / part, name).toBeCloseTo(1, 2);
      expect(spentBy(only(long, FOR_GOOD), now) / ((part * asked) / rate), name).toBeCloseTo(1, 2);
    }
    // The example of that page: from 4 to 3%.
    const example: OwnersSetup = { owned: [], asked: 0.04, moves: 0.35, ahead: 900, shortLater: 0 };
    const now = expects(() => -0.01);
    expect(spentBy(only(example, AT_THE_BANK), now)).toBeCloseTo(1 - 0.16, 2);
    expect(spentBy(only(example, FOR_GOOD), now)).toBeCloseTo(1.12, 2);
  });

  // Followed month by month: they spend, and what is left earns the rate of that month. In the end they own what their spending needs.
  it('OW4 the plan is paid for by what they own, to the last month', () => {
    for (const { name, setup, between } of CASES) {
      const { asked, moves } = setup;
      const [deep, fades] = [between(-0.03, 0.03), between(12, 90)];
      const distance = (month: number): number =>
        month < AHEAD * 12 ? deep * Math.exp(-month / fades) : 0;
      const now = beginOwnersSpend(setup)(expects(distance));
      const all0 = setup.owned.reduce((sum, { amount0 }) => sum + amount0, 0);
      const month0 = all0 * (1 - Math.exp(-asked / 12));
      let own = setup.owned.reduce((sum, { amount0 }, k) => sum + amount0 * now.worth[k]!, 0);
      let spends = month0 * now.spending;
      for (let month = 0; month < AHEAD * 12; month++) {
        own = (own - spends) * Math.exp((asked + distance(month)) / 12);
        spends *= Math.exp((moves * distance(month)) / 12);
      }
      // From here on the rate is back, so they spend of a dollar what they did at the start. Counted in dollars of today.
      const today = Math.exp(-asked * AHEAD);
      expect((own * (month0 / all0) - spends) * today, name).toBeCloseTo(0, 9);
    }
  });

  // Move a little spending from one month to another at what it costs between them: nobody is better off by it.
  it('OW5 no other plan that costs the same is better for them', () => {
    for (const { name, setup, next, between } of CASES) {
      const { asked, moves } = setup;
      const [deep, fades] = [between(-0.05, 0.05), between(12, 90)];
      const now = expects(month => deep * Math.exp(-month / fades));
      const added = (month: number): number =>
        month === 0 ? 0 : (now.rateMoved(month / 12) * month) / 12;
      const first = beginOwnersSpend(setup)(now).spending;
      const spends = (month: number): number => first * Math.exp(moves * added(month));
      const joy = (month: number, spent: number): number =>
        (Math.exp((-asked * month) / 12) * spent ** (1 - 1 / moves)) / (1 - 1 / moves);
      for (let k = 0; k < 20; k++) {
        const [one, other] = [Math.floor(600 * next()), Math.floor(600 * next())];
        const price = Math.exp((asked * (other - one)) / 12 + added(other) - added(one));
        // At most a twentieth of what either month has, so that nobody spends less than nothing in this other plan.
        const less = 0.05 * Math.min(spends(one), spends(other) / price) * between(-1, 1);
        const more = less * price;
        const before = joy(one, spends(one)) + joy(other, spends(other));
        const after =
          one === other ? before : joy(one, spends(one) - less) + joy(other, spends(other) + more);
        expect(after, name).toBeLessThanOrEqual(before + 1e-9 * Math.abs(before));
      }
    }
  });

  it('OW6 after a cut, the longer something pays, the more it is worth, and money at the bank is worth what it was', () => {
    for (const { name, setup, between } of CASES) {
      const fades = between(12, 90);
      const spans = [AT_THE_BANK, 1, 5, 10, 30, FOR_GOOD];
      const many = { ...setup, owned: spans.map(years => ({ amount0: 1, years })) };
      const { worth } = beginOwnersSpend(many)(expects(month => -0.02 * Math.exp(-month / fades)));
      expect(worth[0], name).toBe(1);
      worth.slice(1).forEach((one, k) => expect(one, name).toBeGreaterThan(worth[k]!));
    }
  });

  it('OW7 a rate that moves with expected prices moves nobody whose things pay after inflation', () => {
    for (const { name, setup } of CASES) {
      const { rateMoved } = expects(month => -0.03 * Math.exp(-month / 40));
      const now = beginOwnersSpend(setup)({ rateMoved, inflationMoved: rateMoved });
      expect(now.spending, name).toBe(1);
    }
  });

  it('OW8 it says when what pays for good has no end to its worth, and only then', () => {
    for (const { name, setup, between } of CASES) {
      const now = (left: number) =>
        beginOwnersSpend(setup)(expects(() => (left - 1) * setup.asked)).withoutEnd;
      expect(now(-between(0.01, 0.5)), name).toBe(true);
      expect(now(between(0.01, 2)), name).toBe(false);
    }
  });

  // Only where the rate stays away for good is the number of years a choice that moves something.
  it('OW9 where the rate is expected back, it moves next to nothing how far people look ahead', () => {
    for (const { name, setup, between } of CASES) {
      const bank = {
        rate0: 0.05,
        floor: 0,
        gapFades: between(6, 40),
        closesWithin: between(6, 36),
      };
      const path = comesBack({ ...bank, smoothing: 0.9 })({
        needed: -0.1,
        forGap: -0.1,
        forPrices: 0,
      });
      const now: ExpectedNow = { rateMoved: path.moved, inflationMoved: () => 0 };
      const [near, far] = [40, 80].map(ahead => beginOwnersSpend({ ...setup, ahead })(now));
      expect(Math.abs(far!.spending - near!.spending), name).toBeLessThan(1e-4);
      expect(Math.abs(near!.awayAtEnd), name).toBeLessThan(1e-4);
    }
  });

  // Identity: what they own is worth more by just what the same spending costs more. So being worth more is nothing to spend by itself.
  it('OW16 who owns only what pays for good, and never moves spending, spends what they did', () => {
    for (const { name, setup, between } of CASES) {
      const [deep, fades] = [between(-0.05, 0.05), between(12, 90)];
      const never = { ...only(setup, FOR_GOOD), moves: 0 };
      const moved = spentBy(
        never,
        expects(month => deep * Math.exp(-month / fades)),
      );
      // What pays at the end of a month is bought at its beginning, so a month's part of the move is left over.
      expect(Math.abs(moved - 1), name).toBeLessThan(Math.abs(deep) / 12 + 1e-9);
    }
  });

  it('OW17 the likelier they are short of money later, the less a rate of later years moves them, and none at all where that is sure', () => {
    for (const { name, setup, between } of CASES) {
      const now = expects(month => (month < 60 ? 0 : between(-0.03, -0.01)));
      const owners = only(setup, FOR_GOOD);
      const [never, some, many, all] = [0, 0.1, 0.3, 1].map(
        shortLater => spentBy({ ...owners, shortLater }, now) - 1,
      );
      expect(never!, name).toBeGreaterThan(some!);
      expect(some!, name).toBeGreaterThan(many!);
      expect(many!, name).toBeGreaterThan(0);
      expect(all, name).toBe(0);
    }
  });

  // Theory: nobody can count on a rate of a far year, since they may be short by then. So no cut takes the end off what things are worth.
  it('OW18 where one in ten is short a year later, what they own has a worth after any cut, also one that stays', () => {
    for (const { name, setup, between } of CASES) {
      const now = expects(() => -between(0.05, 0.5));
      const { withoutEnd, spending } = beginOwnersSpend({ ...setup, shortLater: 0.1 })(now);
      expect(withoutEnd, name).toBe(false);
      expect(spending, name).toBeLessThan(Infinity);
    }
  });
});
