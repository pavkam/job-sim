/** For whom hiring one more person pays, from the facts of all countries (hiringHere.ts), and that nobody is lost between kinds of business. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GROUP_IDS } from '../../contract';
import { readEffects } from '../model/effects';
import { hiringHere, hiringLacks } from '../model/hiringHere';
import { beginHiringNow } from '../model/hiringNow';
import { staffingOf } from '../model/staffing';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const AS_AT_START = staffingOf({ lost: 0, kept: 1, withDoors: 0 });

const hereOf = async (where: string) => {
  const country = await library.country(where);
  const effects = readEffects(await library.effects(), country);
  const start = prepare(country, effects, TAXONOMY);
  return { country, start, here: hiringHere(country, start, TAXONOMY.occupations, effects) };
};

const whole = TAXONOMY.sectors.map(() => 1);

describe('hiring where customers wait, from the facts', () => {
  // Accounting: where pay takes all that a kind adds, one more person brings nothing.
  it('HI3 no kind hires for customers where pay takes all that it adds, and where a fact is missing nobody guesses', async () => {
    let known = 0;
    for (const iso3 of await places()) {
      if ((await library.country(iso3)).cannotRun) {
        continue;
      }
      const { country, start, here } = await hereOf(iso3);
      known += here ? 1 : 0;
      if (hiringLacks(country).length > 0) {
        expect(here, iso3).toBeUndefined();
        continue;
      }
      const { count, jobs, pay, valueAdded } = start.sectors;
      for (let s = 0; here && s < count; s++) {
        const paid = GROUP_IDS.reduce(
          (sum, _, g) => sum + jobs[s * GROUP_IDS.length + g]! * pay[s * GROUP_IDS.length + g]!,
          0,
        );
        if (paid >= valueAdded[s]! * start.gdp) {
          expect(here.pays(s, AS_AT_START, 0), `${iso3} ${TAXONOMY.sectors[s]!.id}`).toBe(false);
        }
      }
    }
    expect(known).toBeGreaterThan(100);
  });

  // Accounting: who has a new job there serves customers as well. A company that hires for the same customers again pays two people for one
  // sale. Here 5% more customers come for good.
  it('HI8 nobody is hired for customers whom people in new jobs serve already', async () => {
    const { start, here } = await hereOf('USA');
    const { count, jobs } = start.sectors;
    const wanted = (newJobs: number): number => {
      const hiring = beginHiringNow({
        here: { ...here!, pays: () => true },
        ...{ count, jobs, kept: 1, expectMonths: 5, letGoMonths: 6, months: 120 },
        jobsPerSales: () => 0.4,
      });
      const none = new Float64Array(GROUP_IDS.length);
      for (let month = 1; month <= 120; month++) {
        for (let s = 0; s < count; s++) {
          hiring.took(s, { lost: 0, ofGroup: none, machineCost: 0, newJobs });
        }
        hiring.news(
          Array.from({ length: count }, () => 1.05),
          whole,
        );
      }
      return hiring.wants(0, 1) / start.jobs[0]!;
    };
    for (const newJobs of [0, 0.02, 0.05, 0.1]) {
      expect(wanted(newJobs), `${newJobs} made by new jobs`).toBeCloseTo(
        Math.max(0, 0.05 - newJobs),
        9,
      );
    }
  });

  // Identity.
  it('HI4 whom companies hire and let go adds up over the kinds of business to what the labour market counts', async () => {
    const { start, here } = await hereOf('USA');
    const { count, jobs } = start.sectors;
    const hiring = beginHiringNow({
      here: here!,
      count,
      jobs,
      kept: 1,
      expectMonths: 5,
      letGoMonths: 6,
      jobsPerSales: () => 0.4,
      months: 60,
    });
    for (let month = 1; month <= 60; month++) {
      hiring.news(
        Array.from({ length: count }, (_, s) => 1 + 0.03 * Math.sin(month / 9 + s)),
        whole,
      );
      GROUP_IDS.forEach((id, g) => {
        // Only half of those whom they want are found.
        const all = hiring.wants(g, 1) / 2;
        hiring.settle(month, g, all);
        const here = Array.from(
          { length: count },
          (_, s) => hiring.staff[s * GROUP_IDS.length + g]!,
        );
        const sum = here.reduce((a, b) => a + b, 0);
        expect(Math.abs(sum - all) / start.jobs[g]!, `${id}, month ${month}`).toBeLessThan(1e-9);
      });
    }
  });
});
