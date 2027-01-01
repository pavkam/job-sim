/** When people stop working for themselves. Rule and equations: docs/model/equations.md, OL1 to OL9. */
import { describe, expect, it } from 'vitest';
import {
  beginOwnLeaves,
  worthOfJob,
  type OwnLeavesNews,
  type OwnLeavesSetup,
} from '../model/ownLeaves';
import { random } from '../random';

const SEED = 20261231;
/** Own work by chance: from a seventh of the pay of a job, as in Kenya, to more than a job pays, as in Italy. */
function drawn(count: number) {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: count }, (_, k) => {
    const without = between(0, 0.6);
    const setup: OwnLeavesSetup = {
      earned: between(0.14, 1.5),
      looking: without + (1 - without) * between(0.3, 0.98),
      ends: between(0.002, 0.02),
      asked: between(0.0005, 0.005),
      turn: between(1, 6),
    };
    const quiet: OwnLeavesNews = { earns: 1, pays: 1, looking: setup.looking, without, left: 0 };
    return { seen: `seed ${SEED}, case ${k}: ${JSON.stringify({ setup, quiet })}`, setup, quiet };
  });
}
const CASES = drawn(300);

describe('when people stop working for themselves', () => {
  it('a better offer can attract people in one industry even when the average earns more already', () => {
    const setup = { earned: 1.25, looking: 1, asked: 0.01, ends: 0.01, turn: 2 };
    const news = { earns: 1, pays: 1.1, looking: 1, without: 0, left: 0 };
    const mixed = beginOwnLeaves({
      ...setup,
      industries: [
        { people: 1, earned: 0.5 },
        { people: 3, earned: 1.5 },
      ],
    });
    expect(beginOwnLeaves(setup)(news).look).toBe(0);
    const willing = beginOwnLeaves({ ...setup, earned: 0.5 })(news).look / 4;
    expect(willing).toBeGreaterThan(0);
    expect(mixed(news).look).toBeCloseTo(willing, 14);
    expect(mixed({ ...news, left: willing }).look).toBe(0);
    expect(mixed({ ...news, pays: 1 }).look).toBe(0);
  });
  // Identity: to the last bit, or people would leak out of own work in every quiet run.
  it('OL1 at the start nobody leaves, whatever they earn against a job', () => {
    for (const { setup, quiet, seen } of CASES) {
      expect(beginOwnLeaves(setup)(quiet), seen).toEqual({ stop: 0, look: 0, earns: 1 });
    }
  });

  // Theory: the pay of a job month by month until it ends, and looking for work from then on, all at what it is worth today.
  it('OL2 a job is worth what it pays while it lasts and what looking brings after it', () => {
    for (const { setup, quiet, seen } of drawn(20)) {
      const { ends, asked } = setup;
      const later = 1 / (1 + asked);
      let [sum, there, today] = [0, 1, 1];
      for (let month = 0; month < 80_000; month++) {
        sum += today * (there * 0.9 + (1 - there) * quiet.looking);
        there *= 1 - ends;
        today *= later;
      }
      expect(sum * (1 - later), seen).toBeCloseTo(worthOfJob(0.9, quiet.looking, setup), 9);
    }
  });

  // Theory: the better the other choice, the more take it.
  it('OL3 more leave the less their customers bring and the more jobs pay', () => {
    for (const { setup, quiet, seen } of CASES) {
      const leaves = beginOwnLeaves(setup);
      const gone = (news: Partial<OwnLeavesNews>): number => {
        const { stop, look } = leaves({ ...quiet, ...news });
        return stop + (1 - stop) * look;
      };
      const byEarnings = [1, 0.9, 0.7, 0.4, 0.1].map(earns => gone({ earns }));
      const byPay = [0.8, 1, 1.2, 1.5].map(pays => gone({ earns: 0.8, pays }));
      for (const row of [byEarnings, byPay]) {
        row.slice(1).forEach((one, k) => {
          expect(one, seen).toBeGreaterThanOrEqual(row[k]!);
        });
      }
      expect(byEarnings[4], seen).toBeGreaterThanOrEqual(0);
      expect(byEarnings[4], seen).toBeLessThanOrEqual(1);
    }
  });

  // Theory: in a slump jobs get worse too. Who would find nothing better doesn't look.
  it('OL4 nobody looks for a job that is worth no more than staying', () => {
    let some = 0;
    for (const { setup, quiet, seen } of CASES) {
      const news = { ...quiet, earns: 0.95, pays: 0.8, looking: 0.85 * quiet.looking, without: 0 };
      const job = worthOfJob(news.pays, news.looking, setup);
      const stays =
        Math.max(setup.earned, worthOfJob(1, setup.looking, setup)) - 0.05 * setup.earned;
      if (job <= stays) {
        some++;
        expect(beginOwnLeaves(setup)(news).look, seen).toBe(0);
      }
    }
    expect(some).toBeGreaterThan(30);
  });

  // Accounting: customers of who stops go to the others, so all of them together earn what they did.
  it('OL5 what all of them earn is the same before and after some have stopped', () => {
    let some = 0;
    for (const { setup, quiet, seen } of CASES) {
      for (const earns of [0.7, 0.3, 0.05]) {
        const { stop, earns: each } = beginOwnLeaves(setup)({ ...quiet, earns });
        expect(((1 - stop) * each) / earns, seen).toBeCloseTo(1, 12);
        some += Number(stop > 0);
      }
    }
    expect(some).toBeGreaterThan(30);
  });

  // Theory: nobody works for less than they have without it, and nobody gives up who has more.
  it('OL6 only as many stop as it takes until the others are no worse off than without work', () => {
    for (const { setup, quiet, seen } of CASES) {
      const start = Math.max(setup.earned, worthOfJob(1, setup.looking, setup));
      for (const earns of [0.7, 0.3, 0.05]) {
        const { stop, earns: each } = beginOwnLeaves(setup)({ ...quiet, earns });
        const stays = start - setup.earned * (1 - each);
        expect(stays, seen).toBeGreaterThanOrEqual(quiet.without - 1e-12);
        if (stop > 0) {
          expect(stays, seen).toBeCloseTo(quiet.without, 12);
        }
      }
    }
  });

  it('OL7 without own earnings there is nothing to leave, and it says so', () => {
    const { setup } = CASES[0]!;
    expect(() => beginOwnLeaves({ ...setup, earned: 0 })).toThrow('none to leave');
  });

  it('OL8 nobody goes on where customers bring nothing, or less than it costs to work', () => {
    for (const { setup, quiet, seen } of CASES) {
      for (const earns of [0, -0.4]) {
        expect(beginOwnLeaves(setup)({ ...quiet, earns }).stop, seen).toBe(1);
      }
    }
  });

  // Theory: who values their own work least goes first, and those left value it more than a job. A flow that goes on as long as a job is a
  // little better would empty all own work in the end.
  it('OL9 it comes to rest: once those have gone to whom a job is worth more, nobody else looks', () => {
    let some = 0;
    for (const { setup, quiet, seen } of CASES) {
      const news = { ...quiet, earns: 0.8, pays: 1.05 };
      const leaves = beginOwnLeaves(setup);
      const wants = leaves(news).look;
      let left = 0;
      for (let month = 0; month < 600; month++) {
        left += 0.1 * (1 - left) * leaves({ ...news, left }).look;
        expect(left, seen).toBeLessThanOrEqual(wants + 1e-12);
      }
      expect(left, seen).toBeCloseTo(wants, 9);
      some += Number(wants > 0.01 && wants < 0.99);
    }
    expect(some).toBeGreaterThan(100);
  });
});
