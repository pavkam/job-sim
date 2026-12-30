import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { effectiveShares, GROUP_IDS, type Country } from '../contract';
import { scenarioFor } from '../curves/useScenario';
import { parseCsv } from '../engine/csv';
import { TAXONOMY } from '../engine/taxonomy';
import { decode, encode, sameSetup } from '../share/code';
import { DIALS } from './dials';
import {
  closes,
  drawScenario,
  jobsLost,
  robotReach,
  softwareReach,
  YEARS,
  yearsFrom,
  type Answers,
  type Work,
} from './draw';
import {
  AI_START,
  HANDS,
  MEASURED_GROWTH,
  MEASURED_NEW_WORK,
  NEW_WORK_BESIDE_ROBOTS,
  ROBOTS_START,
  SLOWEST_GROWTH,
  START_PER_READINESS,
  startAt,
  US_READINESS,
} from './judgements';
import { FIRST_READY, READY, readyOf } from './ready';
import { workOf } from './workOf';

const published = (file: string) =>
  parseCsv(readFileSync(`data/facts/${file}.csv`, 'utf8')).map(
    ({ indicator, category, value }) =>
      [`${indicator!}:${category!}`, { value: Number(value) }] as const,
  );
/** All occupations with their published scores and shares, as many people in each. */
const work: readonly Work[] = workOf(
  {
    facts: Object.fromEntries([
      ...published('labour_exposure'),
      ...published('labour_robots'),
      ...TAXONOMY.occupations.map(
        ({ id }) => [`employment_by_occupation:${id}`, { value: 1 }] as const,
      ),
    ]),
  } as unknown as Country,
  TAXONOMY,
);

const plain = FIRST_READY.answers;
const draw = (change: Partial<Answers>) => drawScenario({ ...plain, ...change }, work);
const lost = (change: Partial<Answers>) => draw(change).country.lost;
const rises = (values: readonly number[]) =>
  values.every((value, k) => k === 0 || value >= values[k - 1]! - 1e-12);

const MANY: readonly Partial<Answers>[] = [0, 0.35, 2].flatMap(growth =>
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
          expect(course.reach[k]!).toBeLessThanOrEqual(1);
        });
        // Never more jobs than work done, and never fewer than the part that was asked for.
        course.lost.forEach((value, k) => {
          expect(value).toBeLessThanOrEqual(course.use[k]! + 1e-12);
          expect(value).toBeGreaterThanOrEqual((change.costsJobs ?? 0) * course.use[k]! - 1e-12);
        });
      }
      for (const { lost } of Object.values(drawn.draft.groups)) {
        expect(lost.values.reduce((sum, value) => sum + value, 0)).toBeLessThanOrEqual(1 + 1e-9);
      }
    }
  });

  test('half of what is possible is in use after the years that were asked for', () => {
    const steady = draw({ growth: 0, stops: null, useYears: 5 }).country;
    expect(steady.use[4]! / steady.reach[4]!).toBeCloseTo(0.5);
    for (const start of [AI_START, ROBOTS_START]) {
      const left = Array.from({ length: 8 }, (_, k) => 1 - closes(8, start, k + 1));
      expect(left.reduce((product, part) => product * part, 1)).toBeCloseTo(0.5);
    }
  });

  test('it spreads slowly at first, then fast, then slowly, from where firms stand today', () => {
    const robots = { year: 2029, useYears: 8 };
    const [with8, without] = [draw({ robots }).country.use, draw({}).country.use];
    const byRobots = with8.map((value, k) => value - without[k]!);
    const yearly = byRobots.map((value, k) => value - (byRobots[k - 1] ?? 0));
    expect(yearly.slice(0, 2)).toEqual([0, 0]);
    const fastest = yearly.indexOf(Math.max(...yearly));
    expect(fastest).toBeGreaterThan(3);
    expect(yearly.at(-1)!).toBeLessThan(yearly[fastest]! / 2);
    const today = parseCsv(readFileSync('data/effects/labour_uptake.csv', 'utf8')).find(
      row => row.effect_id === 'ai_use_firms_start',
    );
    expect(Number(today?.default)).toBe(AI_START);
  });

  test('a country that is less ready for AI begins with less and is later at every point, at the speed of the US', () => {
    const effect = parseCsv(readFileSync('data/effects/labour_ai_countries.csv', 'utf8')).find(
      row => row.effect_id === 'ai_start_per_preparedness',
    );
    expect(Number(effect?.default)).toBe(START_PER_READINESS);
    const index = new Map(
      parseCsv(readFileSync('data/facts/labour_ai_countries.csv', 'utf8'))
        .filter(row => row.indicator === 'ai_preparedness')
        .map(row => [row.iso3, Number(row.value)]),
    );
    expect(index.get('USA')).toBe(US_READINESS);
    expect(startAt(US_READINESS)).toBe(AI_START);
    expect(startAt(undefined)).toBe(AI_START);
    for (const value of index.values()) {
      expect(startAt(value)).toBeGreaterThan(0);
      expect(startAt(value)).toBeLessThan(0.5);
    }
    const [us, india] = [AI_START, startAt(index.get('IND'))].map(
      from => drawScenario(plain, work, from).country,
    );
    expect(us!.use).toEqual(draw({}).country.use);
    expect(us!.reach).toEqual(india!.reach);
    india!.use.forEach((value, k) => expect(value).toBeLessThan(us!.use[k]!));
    // Half of the rest has it after the years that the dial shows for this country.
    const from = startAt(index.get('IND'));
    const years = yearsFrom(from, 5);
    expect(years).toBeGreaterThan(8);
    const left = (time: number) =>
      Array.from({ length: time }, (_, k) => 1 - closes(5, AI_START, k + 1, from)).reduce(
        (product, part) => product * part,
        1,
      );
    expect(left(Math.floor(years))).toBeGreaterThan(0.5);
    expect(left(Math.ceil(years))).toBeLessThan(0.5);
  });

  test('the ready-made speeds lie where past technologies were', () => {
    const range = (id: string) => {
      const row = parseCsv(readFileSync('data/effects/labour_uptake.csv', 'utf8')).find(
        one => one.effect_id === id,
      )!;
      return [Number(row.low), Number(row.high)] as const;
    };
    /** From 10% to 50%, as the records count, with the same rate. */
    const counted = (years: number, start: number) =>
      (Math.log(9) * years) / Math.log((1 + start) / start);
    for (const { answers } of READY) {
      const [low, high] = range('use_half_years');
      expect(counted(answers.useYears, AI_START)).toBeGreaterThan(low);
      expect(counted(answers.useYears, AI_START)).toBeLessThan(high);
      if (answers.robots) {
        const [slow, slowest] = range('robots_half_years');
        expect(counted(answers.robots.useYears, ROBOTS_START)).toBeGreaterThan(slow);
        expect(counted(answers.robots.useYears, ROBOTS_START)).toBeLessThan(slowest);
      }
    }
  });

  test('AI gets better as measured, the story with robots at the slowest that was measured, and the dial reaches both ends', () => {
    const rows = parseCsv(readFileSync('data/effects/labour_builder.csv', 'utf8'));
    const [growth, costs] = ['ai_ability_growth', 'jobs_per_time_saved'].map(id =>
      rows.find(row => row.effect_id === id),
    );
    const dial = DIALS.find(({ id }) => id === 'growth')!;
    expect(Math.abs(Number(growth?.default) - MEASURED_GROWTH)).toBeLessThanOrEqual(dial.by / 2);
    expect(Number(growth?.low)).toBe(SLOWEST_GROWTH);
    expect(dial.tick).toBe(MEASURED_GROWTH);
    expect(READY.map(({ answers }) => answers.growth)).toEqual([
      MEASURED_GROWTH,
      0.1,
      SLOWEST_GROWTH,
    ]);
    expect(READY.every(({ answers }) => answers.costsJobs === Number(costs?.default))).toBe(true);
  });

  test('new work comes as measured, with robots less of it but inside the ranges, and each dial has a mark there', () => {
    const rows = parseCsv(readFileSync('data/effects/labour_builder.csv', 'utf8'));
    const measured = {
      share: 'new_work_per_job_lost',
      later: 'new_work_years_later',
      pay: 'new_work_pay',
    } as const;
    for (const [id, effect] of Object.entries(measured) as [keyof typeof measured, string][]) {
      const row = rows.find(({ effect_id }) => effect_id === effect)!;
      const dial = DIALS.find(one => one.id === id)!;
      expect(MEASURED_NEW_WORK[id]).toBe(Number(row.default));
      expect(dial.tick).toBe(Number(row.default));
      expect(dial.meaning(dial.tick!, AI_START)).toMatch(/^As /);
      expect(NEW_WORK_BESIDE_ROBOTS[id]).toBeGreaterThanOrEqual(Number(row.low));
      expect(NEW_WORK_BESIDE_ROBOTS[id]).toBeLessThanOrEqual(Number(row.high));
      expect(dial.min).toBeLessThanOrEqual(Number(row.low));
      expect(dial.max).toBeGreaterThanOrEqual(Number(row.high));
    }
    for (const { answers } of READY) {
      expect(answers.newWork).toBe(answers.robots ? NEW_WORK_BESIDE_ROBOTS : MEASURED_NEW_WORK);
    }
  });

  test('the dial says how long it takes until AI is twice as good', () => {
    const { meaning, min, max, by } = DIALS.find(({ id }) => id === 'growth')!;
    const said = [0.05, 0.35, 0.5, MEASURED_GROWTH, 1, 2].map(value => meaning(value, AI_START));
    expect(said).toEqual([
      'Twice as good after 14 years',
      'Twice as good after 2 years',
      'Twice as good after 21 months',
      'As measured since 2025: double in 15 months',
      'Twice as good after 1 year',
      'Twice as good after 8 months',
    ]);
    for (let value = min + by; value <= max; value += by) {
      const [, time, unit] = /(?:after|in) (\d+) (month|year)/.exec(meaning(value, AI_START))!;
      const grown = (1 + value) ** (Number(time) / (unit === 'month' ? 12 : 1));
      expect(Math.abs(Math.log2(grown) - 1)).toBeLessThan(0.2);
    }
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
    expect(lost({ ...slow, leap }).at(-1)!).toBeGreaterThan(lost(slow).at(-1)! * 1.2);
  });

  test('robots get better as AI does, so with them everything can be reached and without them work with hands can not', () => {
    for (const one of work) {
      expect(one.exposure * one.robots).toBeGreaterThan(0);
      expect(robotReach(one, 1)).toBeCloseTo(one.robots);
      const reached = [1, 2, 5, 1000].map(ability => robotReach(one, ability));
      expect(rises(reached)).toBe(true);
      expect(reached.at(-1)!).toBeLessThanOrEqual(one.hands);
      expect(softwareReach(one, 1000) + robotReach(one, 1000)).toBeCloseTo(1, 3);
    }
    const endless = { growth: 0.6, stops: null };
    const [alone, joined] = [
      draw(endless),
      draw({ ...endless, robots: { year: 2027, useYears: 5 } }),
    ];
    expect(joined.country.reach.at(-1)!).toBeGreaterThan(0.999);
    expect(joined.ceiling).toBe(1);
    expect(alone.country.reach.at(-1)!).toBeCloseTo(alone.ceiling, 2);
    // Once AI has stopped, robots stay as good as they were when they came.
    const late = draw({ stops: 2027, robots: { year: 2030, useYears: 5 } }).country.reach;
    expect(late.at(-1)).toBe(late[YEARS.indexOf(2030)]);
  });

  test('a little help costs the part that was asked for, and where nothing is left to do every job goes', () => {
    for (const part of [0, 0.25, 0.5, 1]) {
      expect(jobsLost(0, part)).toBe(0);
      expect(jobsLost(1, part)).toBe(1);
      expect(jobsLost(0.001, part) / 0.001).toBeCloseTo(part, 2);
      const steps = Array.from({ length: 101 }, (_, k) => k / 100);
      expect(rises(steps.map(use => jobsLost(use, part)))).toBe(true);
      expect(steps.every(use => jobsLost(use, part) <= use)).toBe(true);
    }
    expect(jobsLost(0.6, 0.5)).toBeGreaterThan(jobsLost(0.6, 0.25));
  });

  test('robots take work with hands, and little from office clerks', () => {
    const { groups } = draw({ robots: { year: 2029, useYears: 5 } });
    const before = draw({}).groups;
    const more = (id: 'factory' | 'office') => groups[id].lost.at(-1)! - before[id].lost.at(-1)!;
    expect(more('factory')).toBeGreaterThan(0.1);
    expect(more('office')).toBeLessThan(more('factory') / 3);
  });

  test('as many come back as were asked for', () => {
    const { country } = draw({ newWork: { share: 0.5, later: 2, pay: 0.8 } });
    expect(country.created.slice(0, 2)).toEqual([0, 0]);
    expect(country.created[10]!).toBeCloseTo(country.lost[8]! / 2);
  });

  test('more people in an occupation that AI can do means more jobs lost', () => {
    const desk = work.map(one => ({ ...one, people: one.group === 'office' ? 10 : 1 }));
    expect(drawScenario(plain, desk).country.lost.at(-1)!).toBeGreaterThan(lost({}).at(-1)!);
  });

  test('inside a group an occupation loses by what AI and robots do of its work, and a link keeps that', () => {
    const weights = (change: Partial<Answers>) => draw(change).draft.lossesByOccupation!;
    const [alone, joined] = [weights({}), weights({ robots: { year: 2027, useYears: 1 } })];
    // Software takes more of assembling, whose score is higher. Robots take more of running machines.
    expect(alone.assemblers!).toBeGreaterThan(alone.plant_ops!);
    expect(joined.plant_ops! - alone.plant_ops!).toBeGreaterThan(0);
    for (const group of GROUP_IDS) {
      const inGroup = work.filter(one => one.group === group).map(({ id }) => joined[id] ?? 0);
      expect(Math.max(...inGroup)).toBe(1);
    }
    const setup = { draft: draw({}).draft, outputKept: 1, benefits: 1 };
    expect(decode(encode(setup))?.draft.lossesByOccupation).toEqual(alone);
    expect(scenarioFor('USA', setup).lossesByOccupation).toEqual(alone);
  });

  test('robots take a part of the jobs lost each year, none where nothing needs hands, and a link keeps it', () => {
    expect(draw({}).draft.robotShare).toBeUndefined();
    const { draft } = draw({ robots: { year: 2029, useYears: 17 } });
    const shares = draft.robotShare!;
    for (const parts of Object.values(shares)) {
      expect(parts).toHaveLength(YEARS.length);
      expect(parts.slice(0, 2)).toEqual([0, 0]);
      expect(parts.every(part => part >= 0 && part <= 1)).toBe(true);
    }
    // Factories need hands, desks hardly do.
    expect(shares.factory!.at(-1)!).toBeGreaterThan(0.5);
    expect(shares.office?.at(-1) ?? 0).toBeLessThan(shares.factory!.at(-1)! / 2);
    const setup = { draft, outputKept: 1, benefits: 1 };
    expect(decode(encode(setup))).toEqual(setup);
    expect(scenarioFor('USA', setup).robotShare).toEqual(shares);
    const without = { ...setup, draft: { ...draft, robotShare: undefined } };
    expect(sameSetup(setup, without)).toBe(false);
    // Other years keep the part of each year.
    const later = scenarioFor('USA', setup, { from: 2028, to: 2047 }).robotShare!.factory!;
    expect(later.slice(0, -2)).toEqual(shares.factory!.slice(1));
    expect(later.slice(-2)).toEqual([shares.factory!.at(-1), shares.factory!.at(-1)]);
  });

  test('robots take the published share of what software leaves', () => {
    for (const one of work) {
      expect(one.robots).toBeLessThanOrEqual(1 - one.exposure);
    }
    const cooks = work.find(({ id }) => id === 'fast_food')!;
    expect(cooks.robots).toBeCloseTo(0.924 * (1 - 0.1563), 3);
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
