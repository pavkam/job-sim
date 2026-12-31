import { describe, expect, it } from 'vitest';
import { industriesOf, type Made } from './industries';

const why = { judgement: 'a test' };

describe('industries', () => {
  it('makes what is sold, less what the missing people made, and never more than is sold', () => {
    const [standard] = industriesOf(['mining'], {});
    const made: Made = { output: 1, less: 0, more: 0, growth: 0, undone: 0 };
    standard!.make(
      1,
      { work: 100, missing: 10, extra: 0, grown: 0, perPerson: 1, lessDone: 0 },
      0.8,
      made,
    );
    expect(made.less).toBeCloseTo(0.02);
    expect(made.output).toBeCloseTo(0.98);
    standard!.make(
      0.9,
      { work: 100, missing: 0, extra: 5, grown: 0, perPerson: 1, lessDone: 0 },
      0.8,
      made,
    );
    expect(made.output).toBe(0.9);
  });

  it('makes less when worried people get less done, but only where all of it would have been sold', () => {
    const [standard] = industriesOf(['mining'], {});
    const made: Made = { output: 1, less: 0, more: 0, growth: 0, undone: 0 };
    const work = { work: 100, missing: 0, extra: 0, grown: 0, perPerson: 1, lessDone: 0.01 };
    standard!.make(1, work, 0.8, made);
    expect(made.output).toBeCloseTo(0.99);
    expect(made.undone).toBeCloseTo(0.01);
    standard!.make(0.9, work, 0.8, made);
    expect(made.output).toBe(0.9);
  });

  it('refuses a way of working that does not run yet', () => {
    expect(() =>
      industriesOf(['mining'], { mining: [{ use: 'byHand', share: 'rest', why }] }),
    ).toThrow(/does not run yet/);
  });
});
