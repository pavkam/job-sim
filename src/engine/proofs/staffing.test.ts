/** Who is wanted for more customers, what they make, and when hiring pays (../model/staffing.ts). Equations: docs/model/equations.md. */
import { describe, expect, it } from 'vitest';
import { hiringPays, jobsEnd, staffingOf } from '../model/staffing';
import { random } from '../random';

const SEED = 1404;
const off = (a: number, b: number): number => Math.abs(a - b);

/** Kinds of business by chance: what the shock took, what is still made of it, and the staff that a place needs with its doors open. */
const CASES = (() => {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: 300 }, (_, k) => {
    const place = { lost: between(0, 0.9), kept: between(0, 1), withDoors: between(0, 0.6) };
    const hiring = {
      payShare: between(0.3, 2),
      hiringCost: between(0, 6),
      machineCost: between(0, 1),
      asked: between(0.001, 0.01),
      ends: between(0.005, 0.06),
    };
    const seen = `seed ${SEED}, case ${k}: ${JSON.stringify({ place, hiring })}`;
    return { place, hiring, seen, customers: between(0.001, 0.1) };
  });
})();

describe('who is wanted for more customers, and what they make', () => {
  // Accounting: one ratio both ways. Otherwise some customers wait for good, or people stand idle in the shop.
  it('ST1 whoever is hired for some customers serves just these', () => {
    for (const { place, customers, seen } of CASES) {
      const { wants, makes } = staffingOf(place);
      expect(off(makes(wants(customers)), customers), seen).toBeLessThan(1e-12);
    }
  });

  // Accounting: the work that a customer brings is done once, by a person or by a machine. What the doors need is there already.
  it('ST2 people and machines together do the work of one more customer, no more and no less', () => {
    for (const { place, seen } of CASES) {
      const { wants, byMachines } = staffingOf(place);
      expect(off(wants(1) + byMachines, 1 - place.withDoors), seen).toBeLessThan(1e-12);
    }
  });

  // Theory: where the shock took places with all they made, those that are left are places like any other.
  it('ST3 it is one for one where nothing was taken, and where everything went with the places', () => {
    for (const { place, customers, seen } of CASES) {
      for (const one of [
        { ...place, lost: 0 },
        { ...place, kept: 0 },
      ]) {
        const { wants, byMachines } = staffingOf({ ...one, withDoors: 0 });
        expect(off(wants(customers), customers), seen).toBeLessThan(1e-12);
        expect(byMachines, seen).toBe(0);
      }
    }
  });

  it('ST4 what the places that are left can make is what was made, less what went with the jobs', () => {
    for (const { place, seen } of CASES) {
      const gone = place.lost * (1 - place.kept);
      expect(off(staffingOf(place).canMake, 1 - gone), seen).toBeLessThan(1e-12);
    }
  });
});

describe('when hiring for a customer pays', () => {
  // Theory, added up month by month and not by the formula: somebody is hired once, and each month brings what the customer pays, less
  // pay and machines, for as long as the job lasts, worth less the later it comes.
  it('ST5 a kind hires just where all months together bring in more than hiring costs', () => {
    let [yes, no] = [0, 0];
    for (const { place, hiring, seen } of CASES) {
      const staffing = staffingOf(place);
      const { payShare, hiringCost, machineCost, asked, ends } = hiring;
      const pay = payShare * staffing.wants(1);
      const month = 1 - pay - payShare * staffing.byMachines * machineCost;
      let [worth, there] = [-hiringCost * pay, 1];
      for (let k = 0; k < 6000; k++) {
        there /= 1 + asked;
        worth += month * there;
        there *= 1 - ends;
      }
      // So near to nothing that rounding decides.
      if (Math.abs(worth) < 1e-9) {
        continue;
      }
      expect(hiringPays(staffing, hiring), seen).toBe(worth > 0);
      yes += worth > 0 ? 1 : 0;
      no += worth > 0 ? 0 : 1;
    }
    // Both answers have to come up, or this says nothing.
    expect(Math.min(yes, no)).toBeGreaterThan(30);
  });

  it('ST6 dearer hiring, dearer machines, higher pay or shorter jobs never make it pay', () => {
    for (const { place, hiring, seen } of CASES) {
      const staffing = staffingOf(place);
      if (hiringPays(staffing, hiring)) {
        continue;
      }
      for (const id of ['hiringCost', 'machineCost', 'payShare', 'ends', 'asked'] as const) {
        const worse = { ...hiring, [id]: hiring[id] * 1.5 };
        expect(hiringPays(staffing, worse), `${id}, ${seen}`).toBe(false);
      }
    }
  });

  // Accounting: in a normal year as many people are out of work next month as this month.
  it('ST7 as many jobs end in a month as people find one', () => {
    const draw = random(SEED);
    for (let k = 0; k < 300; k++) {
      const [finding, out] = [0.01 + 0.9 * draw(), 0.01 + 0.4 * draw()];
      const next = out + jobsEnd(finding, out) * (1 - out) - finding * out;
      expect(off(next, out), `seed ${SEED}, case ${k}`).toBeLessThan(1e-12);
    }
  });
});
