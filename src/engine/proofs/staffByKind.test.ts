/** In which kind of business the people are who were hired or let go (../model/staffByKind.ts). Equations: docs/model/equations.md. */
import { describe, expect, it } from 'vitest';
import { sumOf } from '../model/numbers';
import { beginStaffByKind } from '../model/staffByKind';
import { random } from '../random';

const SEED = 1404;
const MONTHS = 120;
const off = (a: number, b: number): number => Math.abs(a - b);

/** Kinds of business by chance, and what each of them wants and all of them have, month by month, with jumps in both. */
const CASES = (() => {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: 100 }, (_, k) => {
    const people = Array.from({ length: 2 + Math.floor(between(0, 6)) }, () => between(1, 100));
    let wanted = people.map(() => 0);
    let all = 0;
    const months = Array.from({ length: MONTHS }, (_month, m) => {
      if (m % 12 === 0) {
        wanted = people.map(size => size * between(-0.5, 0.5));
      }
      // All together move toward what is wanted, now and then past it, as when the state hires people away.
      all += (sumOf(wanted) - all) * between(-0.1, 1.2);
      return { wanted, all };
    });
    return { people, months, letGo: between(1, 12), seen: `seed ${SEED}, case ${k}` };
  });
})();

describe('in which kind of business people are hired and let go', () => {
  it('SK1 where nothing changes nobody moves', () => {
    for (const { people, letGo, seen } of CASES) {
      const step = beginStaffByKind(people, letGo);
      for (let month = 0; month < 12; month++) {
        const has = step({ wanted: people.map(() => 0), all: 0 });
        expect(
          has.every(now => now === 0),
          seen,
        ).toBe(true);
      }
    }
  });

  // Accounting: everybody at work is in one kind, and in one only.
  it('SK2 all kinds together have as many as the run counts, every month', () => {
    for (const { people, months, letGo, seen } of CASES) {
      const step = beginStaffByKind(people, letGo);
      months.forEach((news, m) => {
        expect(off(sumOf(step(news)), news.all), `${seen}, month ${m}`).toBeLessThan(1e-9);
      });
    }
  });

  // Accounting: a stock. Nobody can work where nobody is.
  it('SK3 no kind ever has fewer than nobody', () => {
    for (const { people, months, letGo, seen } of CASES) {
      const step = beginStaffByKind(people, letGo);
      months.forEach((news, m) => {
        step(news).forEach((now, s) => {
          expect(people[s]! + now, `${seen}, month ${m}, kind ${s}`).toBeGreaterThan(-1e-9);
        });
      });
    }
  });

  // Theory: companies need time to let people go, so nobody is in a new kind before leaving the old one.
  it('SK4 a kind that wants more gets no more than who was hired and who left the others at their pace', () => {
    for (const { letGo, seen } of CASES) {
      const step = beginStaffByKind([50, 50], letGo);
      const [first, second] = [...step({ wanted: [-10, 10], all: 0 })];
      expect(off(second!, 10 / letGo), seen).toBeLessThan(1e-9);
      expect(off(first!, -10 / letGo), seen).toBeLessThan(1e-9);
      // Three people were hired from outside as well.
      const again = beginStaffByKind([50, 50], letGo)({ wanted: [-10, 10], all: 3 });
      expect(off(again[1]!, Math.min(10, 3 + 10 / letGo)), seen).toBeLessThan(1e-9);
    }
  });

  it('SK5 no kind moves away from what it wants, or past it, unless all together did what none of them asked for', () => {
    let looked = 0;
    for (const { people, months, letGo, seen } of CASES) {
      const step = beginStaffByKind(people, letGo);
      let before = people.map(() => 0);
      months.forEach((news, m) => {
        const gaps = before.map((had, s) => news.wanted[s]! - had);
        const more = news.all - sumOf(before);
        const now = [...step(news)];
        const asked =
          more <= sumOf(gaps.map(gap => Math.max(0, gap))) &&
          -more <= sumOf(gaps.map(gap => Math.max(0, -gap)));
        if (asked) {
          looked++;
          now.forEach((has, s) => {
            const [low, high] = [
              Math.min(before[s]!, news.wanted[s]!),
              Math.max(before[s]!, news.wanted[s]!),
            ];
            expect(has, `${seen}, month ${m}, kind ${s}`).toBeGreaterThan(low - 1e-9);
            expect(has, `${seen}, month ${m}, kind ${s}`).toBeLessThan(high + 1e-9);
          });
        }
        before = now;
      });
    }
    expect(looked).toBeGreaterThan(3000);
  });

  // Consequence: the pace says how long it takes, not where it ends.
  it('SK6 where all together have what all want, each kind has it in the end', () => {
    for (const { people, months, letGo, seen } of CASES) {
      const step = beginStaffByKind(people, letGo);
      months.forEach(step);
      const { wanted } = months.at(-1)!;
      let has: readonly number[] = [];
      for (let month = 0; month < 30 * letGo; month++) {
        has = [...step({ wanted, all: sumOf(wanted) })];
      }
      has.forEach((now, s) => {
        expect(off(now, wanted[s]!), `${seen}, kind ${s}`).toBeLessThan(1e-6);
      });
    }
  });

  it('SK7 one kind cut into two alike halves gives the same', () => {
    for (const { people, months, letGo, seen } of CASES) {
      const whole = beginStaffByKind(people, letGo);
      const cut = (of: ArrayLike<number>): number[] => [
        of[0]! / 2,
        of[0]! / 2,
        ...Array.from(of).slice(1),
      ];
      const halves = beginStaffByKind(cut(people), letGo);
      months.forEach(({ wanted, all }, m) => {
        const one = whole({ wanted, all });
        const two = halves({ wanted: cut(wanted), all });
        expect(off(two[0]! + two[1]!, one[0]!), `${seen}, month ${m}`).toBeLessThan(1e-9);
      });
    }
  });
});
