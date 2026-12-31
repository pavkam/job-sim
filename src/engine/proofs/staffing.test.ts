/** Who is wanted for more customers, what they make, and when hiring pays (../model/staffing.ts). Equations: docs/model/equations.md. */
import { describe, expect, it } from 'vitest';
import { hiringPays, jobsEnd, staffingOf, waitingFor } from '../model/staffing';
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

describe('which customers wait for somebody to be hired', () => {
  // Accounting: where places are counted, whoever is left and whoever is hired make together just what is asked for.
  it('ST7 where places are counted, those who are left and those who are hired serve every customer', () => {
    for (const { place, customers, seen } of CASES) {
      const staffing = staffingOf(place);
      const counted = 1 + customers;
      const waiting = waitingFor(staffing, { counted, newJobs: 0, places: true });
      const made = staffing.canMake + staffing.makes(staffing.wants(waiting));
      expect(off(made, counted), seen).toBeLessThan(1e-12);
    }
  });

  // Identity: the rule for places says how many more people what they sell brings (openDoors.ts). Where the output went with the jobs both
  // have to say the same, or a run with both would count some customers twice or not at all.
  it('ST8 where nothing is kept, as many are wanted as by the rule for places that close', () => {
    for (const { place, customers, seen } of CASES) {
      const left = 1 - place.lost;
      const staffing = staffingOf({ ...place, kept: 0 });
      const waiting = waitingFor(staffing, { counted: left + customers, newJobs: 0, places: true });
      const byPlaces = left * (1 - place.withDoors) * ((left + customers) / left - 1);
      expect(off(staffing.wants(waiting), byPlaces), seen).toBeLessThan(1e-12);
    }
  });

  // Accounting: whoever stands at the door has a part in what is sold there.
  it('ST11 on average each makes what the kind can make, shared by all who are there', () => {
    for (const { place, seen } of CASES) {
      const { canMake, makes, onAverage } = staffingOf(place);
      expect(off(onAverage * (1 - place.lost), canMake), seen).toBeLessThan(1e-12);
      // Doors don't move it, and without them one more makes just as much.
      const without = staffingOf({ ...place, withDoors: 0 });
      expect(off(without.onAverage, onAverage), seen).toBeLessThan(1e-12);
      expect(without.onAverage, seen).toBe(without.makes(1));
      expect(makes(1), seen).toBeGreaterThanOrEqual(onAverage);
    }
  });

  // Accounting: a customer is served once. And up to the start they wait for a new place where places aren't counted.
  it('ST9 nobody waits whom people in new jobs serve, nor for a place that nobody counts', () => {
    for (const { place, customers, seen } of CASES) {
      const staffing = staffingOf(place);
      const { canMake } = staffing;
      const all = { counted: canMake + customers, newJobs: customers, places: true };
      expect(waitingFor(staffing, all), seen).toBeLessThan(1e-12);
      expect(waitingFor(staffing, { counted: 1, newJobs: 0, places: false }), seen).toBe(0);
      const beyond = waitingFor(staffing, { counted: 1 + customers, newJobs: 0, places: false });
      expect(off(beyond, customers), seen).toBeLessThan(1e-12);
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
  it('ST10 as many jobs end in a month as people find one', () => {
    const draw = random(SEED);
    for (let k = 0; k < 300; k++) {
      const [finding, out] = [0.01 + 0.9 * draw(), 0.01 + 0.4 * draw()];
      const next = out + jobsEnd(finding, out) * (1 - out) - finding * out;
      expect(off(next, out), `seed ${SEED}, case ${k}`).toBeLessThan(1e-12);
    }
  });
});
