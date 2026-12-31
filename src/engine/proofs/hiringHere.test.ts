/** For whom hiring one more person pays, from the facts of all countries (hiringHere.ts), and that nobody is lost between kinds of business. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GROUP_IDS } from '../../contract';
import { readEffects } from '../model/effects';
import { hiringHere, hiringLacks } from '../model/hiringHere';
import { beginHiringNow } from '../model/hiringNow';
import { staffingOf } from '../model/staffing';
import { beyondNormal } from '../model/staffing';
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

  // Accounting: whoever was found stands at a door that opened or serves customers, and nobody is counted in both. Theory: one more person
  // serves more customers in a place that is open than in a new one, so new doors are the first to go without.
  it('HI10 whoever was found is at a door or serves, and those missing are missing at new doors first', async () => {
    const { start, here } = await hereOf('USA');
    const { count, jobs } = start.sectors;
    const groups = GROUP_IDS.length;
    const lost = 0.1;
    for (const found of [0, 0.3, 0.7, 0.95, 1]) {
      const hiring = beginHiringNow({
        here: { ...here!, pays: () => true },
        ...{ count, jobs, kept: 0, expectMonths: 5, letGoMonths: 6, months: 60 },
        jobsPerSales: () => 0.4,
        places: () => ({ withDoors: 0.4, staffed: 1, sellHere: 1 }),
      });
      for (let s = 0; s < count; s++) {
        hiring.took(s, {
          lost,
          ofGroup: new Float64Array(groups).fill(lost),
          machineCost: 0,
          newJobs: 0,
        });
      }
      for (let month = 1; month <= 60; month++) {
        hiring.news(
          whole,
          TAXONOMY.sectors.map(() => 1 - lost),
        );
      }
      // Of the staff at doors, a tenth of what the kind lost has come back, half of that this month.
      const doors = Array.from({ length: count }, (_, s) => 0.4 * 0.01 * jobs[s * groups]!);
      const serve = hiring.wants(0, 1, { all: doors, opened: doors.map(all => all / 2) });
      const atDoors = doors.reduce((a, b) => a + b, 0);
      hiring.settle(1, 0, found * (serve + atDoors));
      for (let s = 0; s < count; s++) {
        const missing = (1 - found) * ((serve + atDoors) / start.jobs[0]!) * jobs[s * groups]!;
        const staff = hiring.staff[s * groups]!;
        const serving = hiring.serving[s * groups]!;
        const said = `${TAXONOMY.sectors[s]!.id}, ${found} found`;
        const atNew = doors[s]! / 2;
        const without = Math.min(missing, atNew);
        expect(
          (staff - serving - (doors[s]! - without)) / (jobs[s * groups]! || 1),
          said,
        ).toBeCloseTo(0, 9);
        if (atNew > 0) {
          expect(hiring.notFound(s), said).toBeCloseTo(without / atNew, 6);
        }
      }
    }
  });

  // Accounting: what a state makes is counted by what it costs, so one hired is one made, and it buys what is asked of it and no more. A kind
  // that nobody builds places for hires back into those that are left, or it waits for good: nobody knows which.
  it.each(['by its budget', 'where it pays'] as const)(
    'HI11 a kind without counted places takes back just what is asked of it: %s',
    async refills => {
      const { start, here } = await hereOf('USA');
      const { count, jobs } = start.sectors;
      const made = (lost: number, asked: number, mode: typeof refills | undefined): number => {
        const hiring = beginHiringNow({
          here: { ...here!, pays: () => mode !== 'by its budget' },
          ...{ count, jobs, kept: 0, expectMonths: 5, letGoMonths: 6, months: 240 },
          jobsPerSales: () => 0.4,
          refills: () => mode,
        });
        const ofGroup = new Float64Array(GROUP_IDS.length).fill(lost);
        for (let month = 1; month <= 240; month++) {
          for (let s = 0; s < count; s++) {
            hiring.took(s, { lost, ofGroup, machineCost: 0, newJobs: 0 });
          }
          hiring.news(
            TAXONOMY.sectors.map(() => asked),
            TAXONOMY.sectors.map(() => 1 - lost),
          );
        }
        return hiring.wants(0, 1) / start.jobs[0]!;
      };
      // After a loss it comes back to what is asked, also where that is less than at the start.
      for (const asked of [0.92, 0.97, 1, 1.03]) {
        expect(0.9 + made(0.1, asked, refills), `${asked} asked for`).toBeCloseTo(asked, 9);
      }
      // Without a loss nothing changes for fewer customers, and whoever isn't told to waits as before.
      expect(made(0, 0.95, refills)).toBe(made(0, 0.95, undefined));
      expect(made(0.1, 1, undefined)).toBeCloseTo(0, 9);
    },
  );

  // Accounting: hiring counts people, output what they make. Who works alone may sell more or less than one of a staff, so the one has to be
  // turned into the other, or some customers wait for good while others are served twice.
  it('HI12 whom a kind hires for its customers make just what those ask for, whoever works alone beside them', async () => {
    const { start, here } = await hereOf('USA');
    const { count, jobs } = start.sectors;
    const groups = GROUP_IDS.length;
    const lost = 0.02;
    for (const [staffed, sellHere] of [
      [1, 1],
      [0.5, 0.8],
      [0.5, 0.3],
      [0.015, 0.22],
    ] as const) {
      for (const kept of [0, 0.5]) {
        for (const asked of [0.97, 1, 1.01]) {
          const hiring = beginHiringNow({
            here: { ...here!, pays: () => true },
            ...{ count, jobs, kept, expectMonths: 5, letGoMonths: 6, months: 240 },
            jobsPerSales: () => 0.4,
            places: () => ({ withDoors: 0.4, staffed, sellHere }),
          });
          const left = 1 - lost * (1 - kept);
          const ofGroup = new Float64Array(groups).fill(lost);
          for (let month = 1; month <= 240; month++) {
            for (let s = 0; s < count; s++) {
              hiring.took(s, { lost, ofGroup, machineCost: 0, newJobs: 0 });
            }
            hiring.news(
              TAXONOMY.sectors.map(() => asked),
              TAXONOMY.sectors.map(() => left),
            );
            hiring.settle(month, 0, hiring.wants(0, 1));
          }
          // Who works alone serves fewer customers when fewer come, as many as the shock left them at most.
          const alone = (1 - sellHere) * Math.min(1, asked / left);
          const said = `${staffed} of the people sell ${sellHere}, ${kept} kept, ${asked} asked for`;
          for (let s = 0; s < count; s++) {
            const people = jobs[s * groups]!;
            if (people > 0) {
              const each = hiring.staffing(s)!.makes(1) * hiring.against(s);
              const serving = hiring.serving[s * groups]! / people;
              expect(alone + left - (1 - sellHere) + serving * each, said).toBeCloseTo(asked, 6);
              // Everybody counts once: the average for all who are missing, and what is made beyond it, give what isn't made.
              const { onAverage, makes } = hiring.staffing(s)!;
              const beyond = beyondNormal({ onAverage, each: makes(1) }, { serving, all: serving });
              expect(serving * onAverage + beyond, said).toBeCloseTo(serving * makes(1), 12);
            }
          }
        }
      }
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
