import { describe, expect, it } from 'vitest';
import { payOfKinds, payOfWorkers } from './kindPay';
import { sumOf } from './numbers';

describe('pay by kind of business', () => {
  const added = [0.2, 0.3, 0.1, 0.4];
  const employees = [0.5, 0.6, 0.2, 0.1];

  it('is what the accounts say where nobody works for themselves', () => {
    const paid = added.map((value, s) => value * employees[s]!);
    const pay = payOfKinds({ added, employees, ownWork: [0, 0, 0, 0], all: sumOf(paid) });
    pay.forEach((value, s) => expect(value).toBeCloseTo(paid[s]!, 12));
  });

  it('gives the rest to those who work for themselves, up to what their business adds', () => {
    // Employees get 0.1 + 0.18 + 0.02 + 0.04 = 0.34. Of the other 0.16 the third kind has room for 0.08 only.
    const pay = payOfKinds({ added, employees, ownWork: [0.05, 0, 0.5, 0], all: 0.5 });
    expect(sumOf(pay)).toBeCloseTo(0.5, 12);
    expect(pay[0]).toBeCloseTo(0.1 + 0.08, 9);
    expect(pay[1]).toBeCloseTo(0.18, 9);
    expect(pay[2]).toBeCloseTo(0.1, 9);
    expect(pay[3]).toBeCloseTo(0.04, 9);
  });

  it('keeps the proportions of the accounts where they hold more pay than all income from work', () => {
    const pay = payOfKinds({ added, employees, ownWork: [1, 1, 1, 1], all: 0.17 });
    expect(sumOf(pay)).toBeCloseTo(0.17, 12);
    expect(pay[1]! / pay[0]!).toBeCloseTo(1.8, 9);
  });

  it('adds up by kind and by group', () => {
    const jobs = Float64Array.from([10, 0, 5, 20, 3, 8]);
    const ofKind = [30, 70, 20];
    const ofGroup = [50, 70];
    const pay = payOfWorkers(jobs, ofKind, ofGroup);
    ofKind.forEach((all, s) =>
      expect(jobs[2 * s]! * pay[2 * s]! + jobs[2 * s + 1]! * pay[2 * s + 1]!).toBeCloseTo(all, 6),
    );
    ofGroup.forEach((all, g) =>
      expect([0, 1, 2].reduce((sum, s) => sum + jobs[2 * s + g]! * pay[2 * s + g]!, 0)).toBeCloseTo(
        all,
        6,
      ),
    );
  });
});
