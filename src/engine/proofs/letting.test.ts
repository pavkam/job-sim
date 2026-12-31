/**
 * How people leave a company that has too many of them (../model/letting.ts), as a pure rule. Design with its limits: docs/model/letting-go.md.
 */
import { describe, expect, it } from 'vitest';
import {
  hoursPay,
  lettingBy,
  type ByYears,
  type LettingLaw,
  type ShorterHours,
} from '../model/letting';
import { random } from '../random';

const SEED = 1799;
const cases = (() => {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + (high - low) * draw();
  const rising = (most: number): ByYears => {
    const [a, b, c] = [draw(), draw(), draw()].sort((x, y) => x - y) as [number, number, number];
    return [a * most, b * most, c * most];
  };
  return Array.from({ length: 200 }, (_, k) => ({
    name: `seed ${SEED}, case ${k}`,
    law: {
      notice: rising(6),
      severance: rising(12),
      tenure: between(0.5, 15),
      leave: between(0, 0.03),
      runOut: between(0, 0.05),
    } satisfies LettingLaw,
    staff: between(1, 1000),
    fall: between(0.01, 0.9),
  }));
})();

/** The people of a kind whose customers fall by `fall` for good, month by month. */
function follow(law: LettingLaw, staff: number, fall: (month: number) => number, months: number) {
  const cell = lettingBy(law)();
  let there = staff;
  return Array.from({ length: months }, (_, m) => {
    const gone = cell.step(there, there - staff * (1 - fall(m)));
    there -= gone.people;
    return { there, ...gone, waiting: cell.waiting() };
  });
}

describe('letting people go', () => {
  // Accounting, limit 2: who goes is no longer there, and nobody goes for whom there is work.
  it('LG1 people who left and those who are left add up, and never more go than are too many', () => {
    for (const { name, law, staff, fall } of cases) {
      const path = follow(law, staff, () => fall, 120);
      const gone = path.reduce((sum, { people }) => sum + people, 0);
      expect(gone + path.at(-1)!.there, name).toBeCloseTo(staff, 6);
      for (const { there, people, waiting } of path) {
        expect(people, name).toBeGreaterThanOrEqual(0);
        expect(there, name).toBeGreaterThanOrEqual(staff * (1 - fall) - 1e-7);
        expect(waiting, name).toBeLessThanOrEqual(there - staff * (1 - fall) + 1e-7);
      }
    }
  });

  // Theory, limits 3 and 5: keeping people whom nobody needs costs their pay for ever, so in the end as many have gone as customers.
  it('LG2 if customers stay away for good, nobody is idle once the longest notice has run out', () => {
    for (const { name, law, staff, fall } of cases) {
      const end = follow(law, staff, () => fall, Math.ceil(law.notice[2]) + 2).at(-1)!;
      expect(end.there, name).toBeCloseTo(staff * (1 - fall), 6);
    }
  });

  // Accounting, limit 1: who leaves by themselves gets nothing, and nobody gets more than the law gives after ten years.
  it('LG3 severance is paid once, only to who was told to go', () => {
    for (const { name, law, staff, fall } of cases) {
      const path = follow(law, staff, () => fall, 24);
      const own = Math.max(law.leave, law.runOut);
      let there = staff;
      let most = 0;
      for (const { people } of path) {
        most += Math.max(0, people - Math.min(people, own * there)) * law.severance[2];
        there -= people;
      }
      const paid = path.reduce((sum, { severance }) => sum + severance, 0);
      expect(paid, name).toBeLessThanOrEqual(most + 1e-7);
      if (own * staff >= staff * fall) {
        expect(paid, name).toBe(0);
      }
    }
  });

  // Theory, limit 4: a longer notice keeps people longer and never sends them away sooner.
  it('LG4 with a longer notice no more people have gone in any month', () => {
    for (const { name, law, staff, fall } of cases) {
      const longer = {
        ...law,
        notice: law.notice.map(months => months + 1.5) as unknown as ByYears,
      };
      const [as, slow] = [law, longer].map(one => follow(one, staff, () => fall, 24));
      as!.forEach(({ there }, m) => {
        expect(slow![m]!.there, `${name}, month ${m}`).toBeGreaterThanOrEqual(there - 1e-7);
      });
    }
  });

  // Accounting: who was let go first isn't there to be let go again. So the same people get the same, in one wave or in many.
  it('LG16 the law owes the same whether customers leave at once or bit by bit', () => {
    for (const { name, law, staff, fall } of cases) {
      const nobodyLeaves = { ...law, leave: 0, runOut: 0 };
      const paid = (months: number): number =>
        follow(nobodyLeaves, staff, month => fall * Math.min(1, (month + 1) / months), 60).reduce(
          (sum, { severance }) => sum + severance,
          0,
        );
      const once = paid(1);
      expect(Math.abs(paid(2) - once), name).toBeLessThan(1e-6 * (1 + once));
      expect(Math.abs(paid(30) - once), name).toBeLessThan(1e-6 * (1 + once));
    }
  });

  // Theory: nobody has to be paid to go where enough leave by themselves and aren't replaced. So machines that come slowly cost a company
  // nothing, and the same machines all at once cost it for nearly everybody.
  it('LG13 machines cost severance only where they come faster than people leave by themselves', () => {
    for (const { name, law, staff, fall } of cases) {
      const own = Math.max(law.leave, law.runOut);
      const slow = lettingBy(law)().step(staff, 0, 0.99 * own * staff);
      expect(slow.byMachines, name).toBe(0);
      const taken = fall * staff;
      const fast = lettingBy(law)().step(staff - taken, 0, taken);
      expect(fast.people, name).toBe(0);
      expect(fast.byMachines, name).toBeLessThanOrEqual(
        Math.max(0, taken - own * staff) * law.severance[2] + 1e-7,
      );
      if (fall > own + 0.01) {
        expect(fast.byMachines, name).toBeGreaterThan(0);
      }
      const half = lettingBy(law)();
      const twice =
        half.step(staff - taken / 2, 0, taken / 2).byMachines +
        half.step(staff - taken, 0, taken / 2).byMachines;
      expect(twice, name).toBeLessThanOrEqual(fast.byMachines + 1e-7);
    }
  });

  // Theory, limit 6: who has been told and is needed again before the notice has run out stays, and nobody pays severance.
  it('LG5 if customers return before the notice has run out, only those have gone who left by themselves', () => {
    for (const { name, law, staff, fall } of cases) {
      const slow = { ...law, notice: [3, 4, 5] as const };
      const path = follow(slow, staff, month => (month < 2 ? fall : 0), 24);
      const own = Math.max(law.leave, law.runOut);
      expect(path.at(-1)!.there, name).toBeGreaterThanOrEqual(staff * (1 - own) ** 2 - 1e-7);
      expect(
        path.reduce((sum, { severance }) => sum + severance, 0),
        name,
      ).toBe(0);
      expect(path.at(-1)!.waiting, name).toBe(0);
    }
  });
});

describe('shorter hours that the law pays for', () => {
  const laws = (() => {
    const draw = random(SEED + 1);
    return cases.map(one => ({
      ...one,
      hours: {
        months: 1 + Math.floor(24 * draw()),
        gets: 0.6,
        toPerson: 0,
        companyPays: draw() < 0.3 ? 0 : 0.5 * draw(),
        away: 6 + 50 * draw(),
        again: 4 * draw(),
        reach: draw() < 0.5 ? 1 : draw(),
      } satisfies ShorterHours,
    }));
  })();

  // Accounting: each of them has nothing to do for one reason and is counted once.
  it('SH1 who is on shorter hours and who has been told to go are together never more than are too many', () => {
    for (const { name, law, hours, staff, fall } of laws) {
      for (const { there, waiting, onHours } of follow({ ...law, hours }, staff, () => fall, 60)) {
        expect(onHours, name).toBeGreaterThanOrEqual(0);
        expect(waiting + onHours, name).toBeLessThanOrEqual(there - staff * (1 - fall) + 1e-7);
      }
    }
  });

  // Theory: if customers stay away for good, the law only puts off the notice.
  it('SH2 in the end as many go as without the law, and nobody is on shorter hours for longer than it allows', () => {
    for (const { name, law, hours, staff, fall } of laws) {
      const path = follow({ ...law, hours }, staff, () => fall, 80);
      expect(
        path.slice(hours.months).every(({ onHours }) => onHours === 0),
        name,
      ).toBe(true);
      const end = path[hours.months + Math.ceil(law.notice[2]) + 2]!;
      expect(end.there, name).toBeCloseTo(staff * (1 - fall), 6);
    }
  });

  it('SH3 without such a law nothing changes, to the last bit', () => {
    for (const { law, hours, staff, fall } of laws) {
      const none = follow(law, staff, () => fall, 60);
      expect(follow({ ...law, hours: { ...hours, months: 0 } }, staff, () => fall, 60)).toEqual(
        none,
      );
      expect(follow({ ...law, hours: { ...hours, reach: 0 } }, staff, () => fall, 60)).toEqual(
        none,
      );
    }
  });

  // Theory: keeping somebody never sends another one away sooner.
  it('SH4 with the law no more people have gone in any month', () => {
    for (const { name, law, hours, staff, fall } of laws) {
      const none = follow(law, staff, () => fall, 60);
      follow({ ...law, hours }, staff, () => fall, 60).forEach(({ there }, m) => {
        expect(there, `${name}, month ${m}`).toBeGreaterThanOrEqual(none[m]!.there - 1e-7);
      });
    }
  });

  // Theory: the state's money keeps people only where the company's own part costs less than letting them go.
  it('SH5 a company that pays nothing keeps everybody, and one for whom letting go is always cheaper keeps nobody', () => {
    for (const { name, law, hours, staff, fall } of laws) {
      const free = follow(
        { ...law, hours: { ...hours, companyPays: 0, again: 1, reach: 1 } },
        staff,
        () => fall,
        hours.months,
      );
      expect(
        free.every(({ waiting }) => waiting === 0),
        name,
      ).toBe(true);
      const most = law.notice[2] + law.severance[2];
      const dear = { ...hours, companyPays: 1, away: most + 1.01, again: 1, reach: 1 };
      expect(hoursPay(most, dear), name).toBe(false);
      expect(
        follow({ ...law, hours: dear }, staff, () => fall, 60).every(
          ({ onHours }) => onHours === 0,
        ),
        name,
      ).toBe(true);
    }
  });

  // Theory: that is what the law is for.
  it('SH6 if customers return before it ends, only those have gone who left by themselves', () => {
    for (const { name, law, hours, staff, fall } of laws) {
      const kept = { ...law, hours: { ...hours, companyPays: 0, again: 1, reach: 1, months: 9 } };
      const path = follow(kept, staff, month => (month < 8 ? fall : 0), 24);
      const own = Math.max(law.leave, law.runOut);
      expect(path.at(-1)!.there, name).toBeGreaterThanOrEqual(staff * (1 - own) ** 8 - 1e-7);
      expect(
        path.every(({ severance }) => severance === 0),
        name,
      ).toBe(true);
      expect(path.at(-1)!.onHours, name).toBe(0);
    }
  });

  // Arithmetic behind the rule: customers return in each month with the same chance, 1 / away. Then it is the same company that finds shorter
  // hours cheaper, however long the law lasts.
  it('SH7 what a company expects to pay, added up month by month, decides as the rule does', () => {
    for (const { name, hours, law } of laws) {
      const goes = law.notice[1] + law.severance[1];
      const stays = 1 - 1 / hours.away;
      let [chance, expected] = [1, 0];
      for (let month = 0; month < hours.months; month++) {
        expected += chance * hours.companyPays;
        chance *= stays;
      }
      const kept = expected + chance * (goes + hours.again);
      expect(kept < goes + hours.again, name).toBe(hoursPay(goes, hours));
    }
  });
});
