import { describe, expect, it } from 'vitest';
import { gapOf, movedOn } from './output';

describe('people who work elsewhere now', () => {
  it('are those in added places that nobody freed by the shock can have taken', () => {
    // 30 places stand empty for lack of customers, 20 people work in places that weren't there: they can only come from the 30.
    expect(movedOn([0, 0], [0, 0], [30, -20])).toBe(20);
    expect(movedOn([0, 0], [20, 0], [30, 0])).toBe(20);
  });

  it('are none while the shock put more people out of work than found new places', () => {
    expect(movedOn([25, 0], [0, 0], [30, -20])).toBe(0);
    expect(movedOn([15, 0], [0, 0], [30, -20])).toBe(5);
  });

  it('are never more than there are empty places', () => {
    expect(movedOn([0, 0], [0, 0], [5, -20])).toBe(5);
    expect(movedOn([0, 0], [0, 0], [0, -20])).toBe(0);
  });
});

describe('what companies make against what they could make', () => {
  it('counts as unsold only what people are there for and what was built for', () => {
    expect(gapOf(1, 1, 0.9)).toBeCloseTo(-0.1, 12);
    expect(gapOf(1, 0.95, 0.9)).toBeCloseTo(-0.05, 12);
    expect(gapOf(0.95, 1, 0.9)).toBeCloseTo(-0.05, 12);
    // New work that nobody has built for yet isn't unsold.
    expect(gapOf(1.13, 1, 1)).toBe(0);
  });

  it('is a boom only where more is made than people make in normal times', () => {
    expect(gapOf(1, 1, 1.02)).toBeCloseTo(0.02, 12);
    expect(gapOf(1, 0.9, 0.95)).toBe(0);
    expect(gapOf(0.9, 0.8, 0.95)).toBeCloseTo(0.05, 12);
  });
});
