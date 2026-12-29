/**
 * The run agrees with the scenario builder: what it drew is what the run counts, and the change in people at work is
 * named line by line. Equations and their marks: docs/model/equations.md, section "The builder and the run".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { GROUP_IDS, WORLD, type Country, type Iso3, type Run } from '../../contract';
import { scenarioFor } from '../../curves/useScenario';
import { drawScenario, type Answers, type Drawn } from '../../scenario/draw';
import { workOf } from '../../scenario/workOf';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

interface BuilderCase {
  readonly seed: number;
  readonly iso3: Iso3;
  readonly answers: Answers;
  readonly drawn: Drawn;
  readonly run: Run;
}

/** Random answers to the builder's questions, from one seed, over the whole range of each dial. */
function answersOf(seed: number): Answers {
  const next = random(seed);
  const year = () => 2027 + Math.floor(next() * 14);
  const years = () => 1 + 19 * next();
  return {
    growth: 0.6 * next(),
    stops: next() < 0.5 ? null : year(),
    leap: next() < 0.5 ? null : { year: year(), times: 1 + 4 * next() },
    useYears: years(),
    robots: next() < 0.5 ? null : { year: year(), useYears: years() },
    costsJobs: next(),
    newWork: { share: next(), later: Math.floor(next() * 10), pay: 0.3 + 1.2 * next() },
  };
}

const told = ({ seed, iso3, answers }: BuilderCase, what: string): string =>
  `${what}\n  seed ${seed}, ${iso3}, answers ${JSON.stringify(answers)}`;

/** What the builder drew for the whole country by the end of year k, weighed by the people the run starts with. */
const drawnBy = ({ drawn, run }: BuilderCase, which: 'lost' | 'created', k: number): number => {
  const start = GROUP_IDS.reduce((sum, _, g) => sum + run.people[g]![0]!, 0);
  return (
    GROUP_IDS.reduce((sum, id, g) => sum + run.people[g]![0]! * drawn.groups[id][which][k]!, 0) /
    start
  );
};
const startOf = (run: Run): number => GROUP_IDS.reduce((sum, _, g) => sum + run.people[g]![0]!, 0);

/** Rounding: the builder's shares are rounded before the engine reads them. */
const ROUNDING = 2e-5;

describe('the builder and the run', () => {
  const cases: BuilderCase[] = [];
  beforeAll(async () => {
    const places = (await library.list()).map(({ iso3 }) => iso3).filter(iso3 => iso3 !== WORLD);
    for (let seed = 1; seed <= 40; seed++) {
      const iso3 = places[Math.floor(random(1000 + seed)() * places.length)]!;
      const country: Country = await library.country(iso3);
      const answers = answersOf(seed);
      const drawn = drawScenario(answers, workOf(country, TAXONOMY));
      const run = await runOf(
        scenarioFor(iso3, { draft: drawn.draft, outputKept: 1, benefits: 1 }),
        country,
      );
      cases.push({ seed, iso3, answers, drawn, run });
    }
  }, 60_000);

  // Theory: the builder draws the jobs lost; the run applies them, so at the end of every year the run's jobs lost to the
  // shock are the builder's share of the jobs at the start (S1).
  it('S1 the jobs lost to the shock are those the builder drew, every year', () => {
    for (const one of cases) {
      const start = startOf(one.run);
      const k = one.drawn.country.lost.findIndex(
        (_, k) =>
          !(
            Math.abs(
              one.run.metrics.jobsLostShock.values[12 * (k + 1)]! / start - drawnBy(one, 'lost', k),
            ) <= ROUNDING
          ),
      );
      expect(
        k,
        told(
          one,
          `year ${k}: run ${one.run.metrics.jobsLostShock.values[12 * (k + 1)]! / start}, drawn ${drawnBy(one, 'lost', k)}`,
        ),
      ).toBe(-1);
    }
  });

  // Theory: a new job is filled at most once, so the run never fills more new jobs than the builder drew (S2).
  it('S2 the run never fills more new jobs than the builder drew', () => {
    for (const one of cases) {
      const start = startOf(one.run);
      const k = one.drawn.country.created.findIndex(
        (_, k) =>
          !(
            one.run.metrics.jobsCreated.values[12 * (k + 1)]! / start <=
            drawnBy(one, 'created', k) + ROUNDING
          ),
      );
      expect(
        k,
        told(
          one,
          `year ${k}: filled ${one.run.metrics.jobsCreated.values[12 * (k + 1)]! / start}, drawn ${drawnBy(one, 'created', k)}`,
        ),
      ).toBe(-1);
    }
  });

  // Theory: every new job the builder drew is either filled or still waiting for someone, and the second must be shown too,
  // or the builder and the sum behind people at work disagree without a word (S3). Finding F6: the run keeps the waiting
  // places to itself (labour.ts, open), so in Italy, seed 28, 0.33% of the jobs at the start are drawn but not in the sum.
  it.fails('S3 every new job the builder drew is filled or named as waiting (F6)', () => {
    for (const one of cases) {
      const start = startOf(one.run);
      const k = one.drawn.country.created.findIndex(
        (_, k) =>
          !(
            Math.abs(
              one.run.metrics.jobsCreated.values[12 * (k + 1)]! / start -
                drawnBy(one, 'created', k),
            ) <= ROUNDING
          ),
      );
      expect(
        k,
        told(
          one,
          `year ${k}: filled ${one.run.metrics.jobsCreated.values[12 * (k + 1)]! / start}, drawn ${drawnBy(one, 'created', k)}`,
        ),
      ).toBe(-1);
    }
  });

  // Theory: the change in people at work is the sum of its named lines: the shock's losses, the new jobs, the jobs lost or
  // gained as a result, those from cheaper pay, the state's answers and informal work. Each line has words, the shock's line
  // is the run's jobs lost to the shock and the new jobs' line its new jobs filled, and nothing is left over (S4).
  it('S4 the change in people at work is named line by line, with nothing left over', () => {
    for (const one of cases) {
      const { employed, jobsLostShock, jobsCreated } = one.run.metrics;
      const line = (id: string) => employed.causes.find(cause => cause.id === id);
      expect(line('shock'), told(one, 'a line for the shock')).toBeDefined();
      expect(line('created'), told(one, 'a line for new jobs')).toBeDefined();
      for (const cause of employed.causes) {
        expect(
          cause.up.length * cause.down.length,
          told(one, `words for ${cause.id}`),
        ).toBeGreaterThan(0);
      }
      const m = Array.from(employed.values).findIndex((value, m) => {
        const named = employed.causes.reduce((sum, cause) => sum + cause.values[m]!, 0);
        return !(
          Math.abs(value - employed.baseline - named) <= 1e-6 * employed.baseline &&
          Math.abs(line('shock')!.values[m]! + jobsLostShock.values[m]!) <=
            1e-6 * employed.baseline &&
          Math.abs(line('created')!.values[m]! - jobsCreated.values[m]!) <= 1e-6 * employed.baseline
        );
      });
      expect(m, told(one, `month ${m}: people at work don't add up to their lines`)).toBe(-1);
    }
  });
});
