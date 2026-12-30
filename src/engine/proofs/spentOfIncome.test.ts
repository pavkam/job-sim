/**
 * What part of their income people spend (../model/spentOfIncome.ts). Equations: docs/model/equations.md, "What lasts in an income".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario } from '../../contract';
import { incomeHere, spentOfIncome } from '../model/spentOfIncome';
import { openProofs, spentOfLasting } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

describe('what part of their income people spend', () => {
  // Accounting: in a closed country all that is made goes to somebody. A state that pays out all it takes changes nothing, and what is
  // left after wear is all that people can spend for good.
  it('SI1 pay, profits and what the state passes on add up to what is made less what wears out', () => {
    const made = 100;
    const closed = { pay: 60, profits: 40, fromAbroad: 0, wear: 15 };
    expect(incomeHere({ ...closed, taxes: 30, fromState: 30 })).toBe(made - 15);
    // What the state keeps for its own work is no income of people.
    expect(incomeHere({ ...closed, taxes: 30, fromState: 10 })).toBe(made - 15 - 20);
  });

  it('SI2 is a part: above nothing, and never more than all', () => {
    expect(spentOfIncome(50, 100)).toBe(0.5);
    expect(spentOfIncome(120, 100)).toBe(1);
    expect(spentOfIncome(50, -10)).toBe(1);
  });

  // Theory: at both ends owners spend no more of a lasting dollar than workers, and at the lower end both spend less than at the other.
  it('SI3 holds in every country', async () => {
    for (const where of await places()) {
      const run = await runOf(emptyScenario(where, 2027, 2027));
      const country = await library.country(where);
      const alike = spentOfLasting(run, country, 'alike');
      const pileUp = spentOfLasting(run, country, 'pile up');
      expect(alike.workers, where).toBeGreaterThan(0.1);
      expect(alike.workers, where).toBeLessThanOrEqual(1);
      expect(alike.owners, where).toBe(alike.workers);
      expect(pileUp.workers, where).toBeLessThan(alike.workers);
      expect(pileUp.owners, where).toBeLessThan(pileUp.workers);
    }
  });
});
