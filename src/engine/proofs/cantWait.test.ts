/**
 * Who can't wait for a job, by group, from the survey of a country (cantWait.ts). In a run: SR12 to SR14 in startingInRun.test.ts.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { factOf, GROUP_IDS } from '../../contract';
import { cantWaitHere, cantWaitLacks, partAfter } from '../model/cantWait';
import { workHere } from '../model/kindsOfWork';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const { occupations } = TAXONOMY;

describe('who can’t wait for a job', () => {
  // Identity: the way between two known months is a straight line, and nobody is out of money before the pay stops.
  it('NC1 it says what is known in the months that are known, and nobody before', () => {
    const known = [
      [1, 0.1],
      [3, 0.2],
    ] as const;
    expect([-5, 0, 0.5, 1, 2, 3, 40].map(months => partAfter(known, months))).toEqual([
      0, 0, 0.05, 0.1, 0.15000000000000002, 0.2, 0.2,
    ]);
  });

  // Theory: money at home is only spent, so with the months the part can’t fall. And who has nobody else at home who earns bounds it.
  it('NC2 it grows with the months, and never beyond those in whose home nobody else earns', async () => {
    const usa = await library.country('USA');
    const [surveyed, all] = [
      cantWaitHere(usa, occupations, 'as surveyed')!,
      cantWaitHere(usa, occupations, 'where nobody else earns')!,
    ];
    GROUP_IDS.forEach((id, g) => {
      for (let month = 1; month <= 60; month++) {
        expect(surveyed(g, month), `${id}, month ${month}`).toBeGreaterThanOrEqual(
          surveyed(g, month - 1),
        );
        expect(surveyed(g, month), `${id}, month ${month}`).toBeLessThan(all(g, month));
      }
    });
  });

  // Accounting: the groups are made of people, so by their number they add up to what the survey says of each level of schooling.
  it('NC3 all groups together have as many as all levels of schooling together', async () => {
    const usa = await library.country('USA');
    const part = cantWaitHere(usa, occupations, 'as surveyed')!;
    const work = workHere(usa, occupations)!.filter(({ kind }) => kind.schooling > 0);
    const byLevel = work.reduce(
      (sum, { kind, people }) =>
        sum + people * factOf(usa, 'no_choice_after_6_months', `level${kind.schooling}`)!.value,
      0,
    );
    const byGroup = work.reduce(
      (sum, { kind, people }) => sum + people * part(GROUP_IDS.indexOf(kind.group), 6),
      0,
    );
    expect(byGroup).toBeCloseTo(byLevel, 12);
    expect(byLevel).toBeGreaterThan(0.1);
  });

  it('NC4 a country that nobody asked says what it lacks', async () => {
    const chad = await library.country('TCD');
    expect(cantWaitHere(chad, occupations, 'as surveyed')).toBeUndefined();
    expect(cantWaitLacks(chad, 'as surveyed')).toHaveLength(5);
    expect(cantWaitLacks(chad, 'where nobody else earns')).toEqual(['nobody_else_earns']);
  });
});
