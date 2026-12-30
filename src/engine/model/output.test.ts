import { describe, expect, it } from 'vitest';
import { movedOn } from './output';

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
