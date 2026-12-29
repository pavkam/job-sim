import { describe, expect, it } from 'vitest';
import { beginHousing } from './housing';
import type { Rules } from './rules';

const why = { judgement: 'a test' };
const MORTGAGES = [{ use: 'mortgage_market', share: 'rest', why }] as const;
const LEASES = [{ use: 'public_lease_fund', share: 'rest', why }] as const;

describe('housing', () => {
  it('runs a mortgage market and refuses a way of housing that does not run yet', () => {
    const rules = {} as Rules;
    expect(beginHousing(MORTGAGES, rules, { mortgageDefaults0: 0.01 })).toHaveProperty('step');
    expect(() => beginHousing(LEASES, rules, { mortgageDefaults0: 0.01 })).toThrow(
      /does not run yet/,
    );
  });
});
