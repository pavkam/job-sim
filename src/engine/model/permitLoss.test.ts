import { expect, it } from 'vitest';
import type { WorkerLoss, DutchInsurance } from '../../contract';
import { workerResidence } from './permitLoss';

const permit = { kind: 'nl-skilled', heldSince: '2024-05-22', validThrough: '2027-01-31' } as const;
const loss: WorkerLoss = {
  iso3: 'NLD',
  lostOn: '2026-05-22',
  observedOn: '2026-07-14',
  basis: permit,
};
const insurance: DutchInsurance = {
  covered: true,
  available: true,
  incomeLost: true,
  weeksOfLast36: 26,
  usualHours: 10,
  hoursLost: 5,
};
const check = (patch: Partial<WorkerLoss> = {}) => workerResidence({ ...loss, ...patch });

it('applies the Dutch change on the day of loss, including exactly two years and exploitation', () => {
  expect(check().protection).toMatchObject({
    starts: loss.lostOn,
    limitMonths: 6,
    through: '2026-11-21',
  });
  expect(
    check({ lostOn: '2026-05-21', basis: { ...permit, heldSince: '2023-01-01' } }).protection
      .limitMonths,
  ).toBe(3);
  const late = { ...permit, heldSince: '2024-05-23' };
  expect(check({ basis: late }).protection.limitMonths).toBe(3);
  expect(check({ basis: { ...late, exploited: true } }).protection.limitMonths).toBe(6);
  expect(
    check({
      lostOn: '2026-11-30',
      observedOn: '2026-12-01',
      basis: { ...permit, heldSince: '2026-01-01', validThrough: '2027-04-30' },
    }).protection.through,
  ).toBe('2027-02-27');
});
it('keeps early expiry, an observed withdrawal, a WW award and actual departure distinct', () => {
  const spell = {
    basis: { ...permit, validThrough: '2026-06-02' },
    insurance: { ...insurance, award: { from: loss.lostOn, months: 3 } },
    departed: { on: '2026-09-11', destination: 'third-country' },
  } as const;
  const early = check(spell);
  expect(early.protection).toMatchObject({ through: '2026-06-02', decision: 'expired' });
  expect(early.insurance).toMatchObject({
    usualConditions: 'met',
    award: { through: '2026-08-21', inAwardPeriod: true },
  });
  expect(early.departed).toBeUndefined();
  expect(early.revokedOn).toBeUndefined();
  const late = check({ ...spell, observedOn: '2026-09-10' });
  expect(late.insurance?.award?.inAwardPeriod).toBe(false);
  expect(late.departed).toBeUndefined();
  expect(check({ ...spell, observedOn: '2026-09-11' }).departed).toEqual(spell.departed);
  const withdrawn = check({ revokedOn: '2026-06-01' });
  expect(withdrawn.protection.decision).toBe('revoked');
  expect(withdrawn.departed).toBeUndefined();
});
it('does not read later awards, withdrawals, re-employment or early termination ahead of time', () => {
  const later = '2026-07-15';
  const future = check({
    insurance: { ...insurance, award: { from: later, months: 3 } },
    revokedOn: later,
    reemployedOn: later,
  });
  expect(future.insurance?.award).toBeUndefined();
  expect(future.revokedOn).toBeUndefined();
  expect(future.reemployedOn).toBeUndefined();
  expect(future.protection.decision).toBe('search');
  const active = check({
    insurance: { ...insurance, award: { from: loss.lostOn, months: 3, stoppedOn: later } },
  });
  expect(active.insurance?.award?.through).toBe('2026-08-21');
});
it('does not equate taking a job with timely registration or a deadline with revocation', () => {
  const observedOn = '2026-12-18';
  const work = { observedOn, reemployedOn: '2026-07-20' };
  expect(check(work).protection.decision).toBe('review');
  expect(
    check({ ...work, basis: { ...permit, registeredByEmployer: '2026-11-21' } }).protection
      .decision,
  ).toBe('registered');
  expect(
    check({ ...work, basis: { ...permit, registeredByEmployer: '2026-11-22' } }).protection
      .decision,
  ).toBe('review');
  expect(check({ observedOn }).departed).toBeUndefined();
  expect(check({ basis: { kind: 'unknown' } }).protection.decision).toBe('unknown');
  expect(check({ basis: { kind: 'independent' } }).protection.decision).toBe('independent');
});
it('requires registration and gives shorter EU employment at least six months of equal treatment', () => {
  const eu = {
    kind: 'eu-worker',
    employedSince: '2025-05-23',
    involuntary: true,
    registeredOn: '2026-05-23',
  } as const;
  expect(check({ basis: eu }).protection).toMatchObject({
    decision: 'retained',
    through: '2026-11-21',
  });
  expect(check({ basis: { ...eu, registeredOn: '2026-07-15' } }).protection.decision).toBe(
    'unknown',
  );
  expect(check({ basis: { ...eu, involuntary: false } }).protection.decision).toBe('unknown');
  expect(check({ basis: eu, observedOn: '2026-11-22' }).protection.decision).toBe('review');
  expect(
    check({ basis: { ...eu, employedSince: '2025-05-22' }, observedOn: '2027-07-22' }).protection
      .decision,
  ).toBe('retained');
});
it('checks ordinary WW conditions separately, with the half-hours threshold below ten', () => {
  const ww = (patch: Partial<DutchInsurance>) =>
    check({ insurance: { ...insurance, ...patch } }).insurance!;
  for (const p of [
    { available: false },
    { incomeLost: false },
    { covered: false },
    { weeksOfLast36: 25 },
    { hoursLost: 4.99 },
    { usualHours: 8, hoursLost: 3.99 },
  ]) {
    expect(ww(p).usualConditions).toBe('unmet');
  }
  expect(ww({ usualHours: 8, hoursLost: 4 }).usualConditions).toBe('met');
  expect(ww({ covered: false, exception: true }).usualConditions).toBe('exception-review');
  expect(ww({}).award).toBeUndefined();
  expect(
    ww({ award: { from: loss.lostOn, months: 24, stoppedOn: '2026-07-14' } }).award?.inAwardPeriod,
  ).toBe(false);
  expect(() => ww({ weeksOfLast36: 37 })).toThrow();
  expect(() => ww({ award: { from: loss.lostOn, months: 25 } })).toThrow();
  expect(() => check({ lostOn: '2026-02-29' })).toThrow();
  expect(() => check({ lostOn: '2026-09-01' })).toThrow();
});
it('counts only a confirmed Bahrain transfer window and excludes ordinary application cases', () => {
  const route = {
    kind: 'bh-transfer',
    ground: 'employer-cancellation',
    noticeAccepted: true,
    periodStarts: '2026-07-01',
  } as const;
  const bh = (basis: WorkerLoss['basis']) => check({ basis, iso3: 'BHR' }).protection;
  expect(bh(route)).toMatchObject({
    decision: 'search',
    work: 'prohibited',
    through: '2026-07-30',
  });
  expect(bh({ ...route, noticeAccepted: false }).decision).toBe('unknown');
  for (const ground of ['violation', 'lost-condition', 'conviction'] as const) {
    expect(bh({ ...route, ground }).decision).toBe('excluded');
  }
  expect(bh({ ...route, ground: 'other' }).decision).toBe('unknown');
  expect(bh(permit).decision).toBe('unknown');
  expect(bh({ kind: 'unknown' }).through).toBeUndefined();
});
it('limits the US period to named classes, remaining validity, discretion and a single use', () => {
  const visa = {
    kind: 'us-status',
    classification: 'H-1B',
    validThrough: '2026-12-31',
    usedThisPeriod: false,
  } as const;
  const us = (basis: WorkerLoss['basis']) => check({ basis, iso3: 'USA' }).protection;
  for (const classification of ['E-1', 'E-2', 'E-3', 'H-1B', 'H-1B1', 'L-1', 'O-1', 'TN']) {
    expect(us({ ...visa, classification })).toMatchObject({
      through: '2026-07-21',
      work: 'separate-authority',
    });
  }
  expect(us({ ...visa, dependent: true, validThrough: '2026-05-28' }).through).toBe('2026-05-28');
  expect(us({ ...visa, shortenedThrough: '2026-06-15' }).through).toBe('2026-06-15');
  expect(us({ ...visa, classification: 'H-2A' }).decision).toBe('unknown');
  expect(us({ ...visa, denied: true }).decision).toBe('excluded');
  expect(us({ ...visa, usedThisPeriod: true }).decision).toBe('excluded');
});
