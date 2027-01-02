import { describe, expect, it } from 'vitest';
import { shortestWays, yearsFrom } from './training-levels.ts';

describe('years of training from a level of the list', () => {
  it('knows each level and tells an unnamed one from none', () => {
    expect(yearsFrom('Attestation of competence , Art. 11 a')).toBe(0);
    expect(yearsFrom('Diploma (post-secondary education), Art. 11 c')).toBe(1);
    expect(yearsFrom('Diploma of post-secondary level (3-4 years)')).toBe(3);
    expect(yearsFrom('Diploma from post-secondary level (more than 4 years)')).toBe(4);
    expect(yearsFrom(null)).toBeUndefined();
    expect(yearsFrom('Not applicable')).toBeUndefined();
    expect(() => yearsFrom('Something new')).toThrow('Unknown level');
  });
  it('takes the shortest way in and leaves out what a country reported before it left', () => {
    const long = 'Diploma from post-secondary level (more than 4 years)';
    const short = 'Diploma of post-secondary level (3-4 years)';
    expect(
      shortestWays([
        { country: 'Austria', qualification_level: long },
        { country: 'Austria', qualification_level: short },
        { country: 'Austria', qualification_level: null },
        { country: 'United Kingdom (archived data)', qualification_level: short },
      ]),
    ).toEqual(new Map([['Austria', 3]]));
  });
});
