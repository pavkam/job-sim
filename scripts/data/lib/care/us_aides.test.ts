import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { usa } from '../../../../model/countries/usa.ts';
import {
  AIDE_SOURCES,
  type Entry,
  FEDERAL,
  PARTS_OF_CARE,
  STATES,
  wholeGroup,
} from './us_aides.ts';

describe('training of aides in the United States', () => {
  it('has a way without any course in both federal rules', () => {
    for (const { where, ways } of FEDERAL) {
      expect(
        ways.some(({ by }) => by === 'test alone'),
        where,
      ).toBe(true);
      // The 16 hours of practice are part of the 75.
      expect(
        ways.find(({ by }) => by === 'course and test'),
        where,
      ).toEqual({
        by: 'course and test',
        hours: 75,
        practice: 16,
      });
    }
  });

  it('keeps the states that differ apart', () => {
    const hours = STATES.map(({ where, ways }) => [where, ways[0]!.hours]);
    expect(Object.fromEntries(hours)).toEqual({ California: 160, Texas: 100, Florida: undefined });
    for (const { source } of [...FEDERAL, ...STATES]) {
      expect(AIDE_SOURCES[source].url).toMatch(/^https:/);
    }
  });

  it('closes no whole group by a title, a test by choice, training on the job or a gap', () => {
    const some: readonly Entry[] = [
      'protected title',
      'test by choice',
      'training on the job',
      'no rule found',
    ];
    for (const entry of some) {
      expect(wholeGroup({ one: entry }), entry).toBe('unknown');
      expect(wholeGroup({ one: 'training before work', other: entry }), entry).toBe('unknown');
      expect(wholeGroup({ one: 'open by law', other: entry }), entry).toBe('unknown');
    }
    expect(wholeGroup({})).toBe('unknown');
    expect(wholeGroup({ one: 'training before work' })).toBe('closed');
    expect(wholeGroup({ one: 'open by law' })).toBe('open');
  });

  it('leaves the US group unknown, also in the model and in the script that fills it', () => {
    expect(wholeGroup(PARTS_OF_CARE)).toBe('unknown');
    const law = JSON.stringify(usa.jobs.trainingByLaw);
    expect(law).toContain('nurses');
    expect(law).not.toContain('care_personal');
    const script = readFileSync('scripts/data/licences_and_hiring.mjs', 'utf8');
    expect(script).not.toMatch(/'USA', 'care_personal'/);
  });
});
