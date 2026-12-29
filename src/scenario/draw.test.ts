import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { effectiveShares, GROUP_IDS } from '../contract';
import { scenarioFor } from '../curves/useScenario';
import { parseCsv } from '../engine/csv';
import { TAXONOMY } from '../engine/taxonomy';
import { decode, encode, sameSetup } from '../share/code';
import { closes, drawScenario, softwareReach, YEARS, type Answers, type Work } from './draw';
import { HANDS } from './judgements';
import { FIRST_READY, READY, readyOf } from './ready';

const scores = new Map(
  parseCsv(readFileSync('data/facts/labour_exposure.csv', 'utf8')).map(row => [
    row.category!,
    Number(row.value),
  ]),
);
/** All occupations with their published scores, as many people in each. */
const work: readonly Work[] = TAXONOMY.occupations
  .filter(({ parent }) => parent === undefined)
  .map(({ id, group }) => ({
    id,
    group,
    people: 1,
    exposure: scores.get(id) ?? 0.17,
    ...HANDS[id]!,
  }));

const plain = FIRST_READY.answers;
const draw = (change: Partial<Answers>) => drawScenario({ ...plain, ...change }, work);
const lost = (change: Partial<Answers>) => draw(change).country.lost;
const rises = (values: readonly number[]) =>
  values.every((value, k) => k === 0 || value >= values[k - 1]! - 1e-12);

const MANY: readonly Partial<Answers>[] = [0, 0.1, 0.6].flatMap(growth =>
  [2027, null].flatMap(stops =>
    [null, { year: 2031, times: 5 }].flatMap(leap =>
      [null, { year: 2027, useYears: 1 }].flatMap(robots =>
        [0, 0.5, 1].map(costsJobs => ({ growth, stops, leap, robots, costsJobs, useYears: 1 })),
      ),
    ),
  ),
);

describe('the tables', () => {
  test('every occupation has its share of work with hands, and software reaches today what the scores say', () => {
    expect(Object.keys(HANDS).toSorted()).toEqual(work.map(({ id }) => id).toSorted());
    for (const one of work) {
      expect(one.robots).toBeLessThanOrEqual(one.hands);
      expect(one.exposure + one.hands).toBeLessThan(1);
      expect(softwareReach(one, 1)).toBeCloseTo(one.exposure);
    }
  });
});

describe('the curves', () => {
  test('nothing falls, nobody loses a job twice and use never passes what is possible', () => {
    for (const change of MANY) {
      const drawn = draw(change);
      for (const course of [drawn.country, ...Object.values(drawn.groups)]) {
        expect(rises(course.reach) && rises(course.use) && rises(course.lost)).toBe(true);
        course.use.forEach((value, k) => {
          expect(value).toBeLessThanOrEqual(course.reach[k]!);
          expect(course.reach[k]!).toBeLessThan(1);
        });
        expect(course.lost.at(-1)!).toBeLessThanOrEqual((change.costsJobs ?? 0) + 1e-12);
      }
    }
  });

  test('half of what is possible is in use after the years that were asked for', () => {
    const steady = draw({ growth: 0, stops: null, useYears: 5 }).country;
    expect(steady.use[4]! / steady.reach[4]!).toBeCloseTo(0.5);
    expect(closes(1)).toBe(0.5);
  });

  test('people go on losing jobs for years after AI has stopped improving', () => {
    const { reach, lost } = draw({ stops: 2027 }).country;
    expect(reach.at(-1)).toBe(reach[0]);
    expect(lost.at(-1)! - lost.at(-2)!).toBeGreaterThan(0);
    expect(lost[8]!).toBeGreaterThan(2 * lost[0]!);
  });

  test('a leap changes nothing before its year, and much after it', () => {
    const [with3, without] = [
      lost({ stops: null, leap: { year: 2032, times: 3 } }),
      lost({ stops: null }),
    ];
    const k = YEARS.indexOf(2032);
    expect(with3.slice(0, k)).toEqual(without.slice(0, k));
    // From fast growth little is left to leap to. From slow growth much is.
    expect(with3[k]!).toBeGreaterThan(without[k]!);
    const slow = { growth: 0.05, stops: null };
    const leap = { year: 2030, times: 3 };
    expect(lost({ ...slow, leap }).at(-1)!).toBeGreaterThan(lost(slow).at(-1)! * 1.25);
  });

  test('robots take work with hands and leave office clerks alone', () => {
    const { groups } = draw({ robots: { year: 2029, useYears: 5 } });
    const before = draw({}).groups;
    const more = (id: 'factory' | 'office') => groups[id].lost.at(-1)! - before[id].lost.at(-1)!;
    expect(more('factory')).toBeGreaterThan(0.1);
    expect(more('office')).toBeLessThan(0.05);
  });

  test('without jobs lost there are none, and as many come back as were asked for', () => {
    expect(lost({ costsJobs: 0 }).every(value => value === 0)).toBe(true);
    const { country } = draw({ newWork: { share: 0.5, later: 2, pay: 0.8 } });
    expect(country.created.slice(0, 2)).toEqual([0, 0]);
    expect(country.created[10]!).toBeCloseTo(country.lost[8]! / 2);
  });

  test('more people in an occupation that AI can do means more jobs lost', () => {
    const desk = work.map(one => ({ ...one, people: one.group === 'office' ? 10 : 1 }));
    expect(drawScenario(plain, desk).country.lost.at(-1)!).toBeGreaterThan(lost({}).at(-1)!);
  });

  test('the engine and a link take them as they are', () => {
    for (const { answers } of READY) {
      const { draft } = drawScenario(answers, work);
      const setup = { draft, outputKept: 1, benefits: 1 };
      const scenario = scenarioFor('USA', setup);
      for (const id of GROUP_IDS) {
        expect(effectiveShares(scenario, id, 'lost')).toEqual(draft.groups[id].lost.values);
      }
      expect(sameSetup(decode(encode(setup))!, setup)).toBe(true);
      expect(drawScenario(answers, work)).toEqual(drawScenario({ ...answers }, work));
    }
  });
});

test('the ready-made answers are known again, also from a link', () => {
  for (const ready of READY) {
    expect(readyOf(structuredClone(ready.answers))).toBe(ready);
  }
  expect(readyOf({ ...plain, growth: 0.3 })).toBeUndefined();
});
