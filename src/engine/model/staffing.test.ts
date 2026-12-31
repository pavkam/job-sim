import { describe, expect, it } from 'vitest';
import { hiringPays, jobsEnd, staffingOf } from './staffing';

const nothingLost = { lost: 0, kept: 0, withDoors: 0 };

describe('how many people customers need', () => {
  it('takes one for one where nothing was lost', () => {
    const { canMake, wants, makes } = staffingOf(nothingLost);
    expect([canMake, wants(0.01), makes(0.01)]).toEqual([1, 0.01, 0.01]);
  });

  it('lets machines do their part for new customers where they kept the output', () => {
    const { canMake, wants, makes } = staffingOf({ lost: 0.06, kept: 1, withDoors: 0 });
    expect(canMake).toBe(1);
    expect(wants(0.01)).toBeCloseTo(0.0094, 12);
    expect(makes(0.0094)).toBeCloseTo(0.01, 12);
  });

  it('takes one for one where the output went with the jobs', () => {
    const { canMake, wants } = staffingOf({ lost: 0.06, kept: 0, withDoors: 0 });
    expect(canMake).toBeCloseTo(0.94, 12);
    expect(wants(0.01)).toBeCloseTo(0.01, 12);
  });

  it('needs fewer where a part of the staff is there anyway', () => {
    const { wants, makes } = staffingOf({ ...nothingLost, withDoors: 0.4 });
    expect(wants(0.01)).toBeCloseTo(0.006, 12);
    expect(makes(0.006)).toBeCloseTo(0.01, 12);
  });

  it('has each piece of work done once, by a person or by a machine', () => {
    const { wants, byMachines } = staffingOf({ lost: 0.3, kept: 0.5, withDoors: 0.4 });
    expect(wants(1) + byMachines).toBeCloseTo(0.6, 12);
  });

  it('wants nobody where no customer waits, and refuses a kind without any people', () => {
    expect(staffingOf(nothingLost).wants(-0.1)).toBe(0);
    expect(() => staffingOf({ ...nothingLost, lost: 1 })).toThrow('Nobody can be hired');
  });
});

describe('whether hiring pays', () => {
  const costs = { machineCost: 0.5, asked: 0.003, ends: 0.02 };
  const limit = (hiringCost: number): number => 1 / (1 + hiringCost * 0.023);

  it.each([0.7, 3.6])('stops at the limit that %s months of pay set', hiringCost => {
    const pays = (payShare: number): boolean =>
      hiringPays(staffingOf(nothingLost), { ...costs, hiringCost, payShare });
    expect(pays(limit(hiringCost) - 0.001)).toBe(true);
    expect(pays(limit(hiringCost) + 0.001)).toBe(false);
  });

  it('counts what the machines cost that come along', () => {
    const half = staffingOf({ lost: 0.5, kept: 1, withDoors: 0 });
    const pays = (machineCost: number): boolean =>
      hiringPays(half, { ...costs, machineCost, hiringCost: 0, payShare: 1.2 });
    expect([pays(0.6), pays(0.7)]).toEqual([true, false]);
  });

  it('ends as many jobs as are found', () => {
    expect(jobsEnd(0.38, 0.05)).toBeCloseTo(0.02, 12);
  });
});
