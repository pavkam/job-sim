/** Nobody lays off people who work for themselves, in whole runs of real countries. Equations: docs/model/equations.md, W14 to W18. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  emptyScenario,
  factKey,
  factOf,
  GROUP_IDS,
  type Country,
  type Run,
  type Scenario,
} from '../../contract';
import { employedOf } from '../model/ownWork';
import type { NewRules } from '../model/simulation';
import { readEffects } from '../model/effects';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { aiStory, byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, places, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const RULES: NewRules = { ownWork: 'nobody lays them off' };
const COUNTRIES = ['ETH', 'IND', 'BRA', 'MEX', 'IDN', 'USA'];

/** The country with this part of the people in every kind of business working for themselves. */
const withOwnWork = (country: Country, share: number): Country => ({
  ...country,
  facts: {
    ...country.facts,
    ...Object.fromEntries(
      TAXONOMY.sectors.flatMap(({ id }) => {
        const found = factOf(country, 'sector_self_employed_share', id);
        return found
          ? [[factKey('sector_self_employed_share', id), { ...found, value: share }]]
          : [];
      }),
    ),
  },
});
/** Every group loses this part of its work, all in the first year. */
const losing = (where: string, part: number): Scenario => {
  const quiet = emptyScenario(where, 2027, 2028);
  return { ...quiet, groups: byGroup(id => ({ ...quiet.groups[id], lost: [part, 0] })) };
};
/** Who works where at the start, and who of them has an employer, from the facts. */
async function atStart(country: Country) {
  const { jobs: jobs0, sectors } = prepare(
    country,
    readEffects(await library.effects(), country),
    TAXONOMY,
  );
  const forThemselves = TAXONOMY.sectors.map(
    ({ id }) => factOf(country, 'sector_self_employed_share', id)?.value ?? 0,
  );
  return { jobs: sectors.jobs, jobs0, employed: employedOf(sectors.jobs, forThemselves, jobs0) };
}
const lastOf = ({ metrics, months }: Run, id: 'jobsLostShock' | 'jobsLostKnockOn'): number =>
  metrics[id].values[months]!;
const most = (values: ArrayLike<number>): number => Math.max(...Array.from(values, Math.abs));

describe('who works for themselves is laid off by nobody', () => {
  // Identity: with an employer for everybody the rule has nothing to say.
  it('W14 where nobody works for themselves, the run is that of today to the last bit', async () => {
    for (const where of COUNTRIES) {
      const country = withOwnWork(await library.country(where), 0);
      const now = await runOf(aiStory(where), country, RULES);
      expect(now, where).toEqual(await runOf(aiStory(where), country));
    }
  });

  // Theory: a layoff needs an employer.
  it('W15 where everybody works for themselves, nobody is laid off, by machines or for want of customers', async () => {
    for (const where of COUNTRIES) {
      const country = withOwnWork(await library.country(where), 1);
      const run = await runOf(aiStory(where), country, RULES);
      expect(most(run.metrics.jobsLostShock.values), where).toBe(0);
      expect(most(run.metrics.jobsLostKnockOn.values), where).toBe(0);
    }
  });

  // Accounting: machines take over the same part of everybody's work, and only employees lose the place.
  it('W16 a drawn part of the work costs that part of the employees their place, in every country', async () => {
    const failed: string[] = [];
    for (const where of await places()) {
      const run = await runOf(losing(where, 0.02), undefined, RULES);
      const country = await library.country(where);
      const { jobs0, employed } = await atStart(country);
      const expected = GROUP_IDS.reduce(
        (sum, _, g) => sum + 0.02 * jobs0[g]! * employed.ofGroup[g]!,
        0,
      );
      if (Math.abs(lastOf(run, 'jobsLostShock') - expected) > 1 + 1e-6 * expected) {
        failed.push(`${where} ${lastOf(run, 'jobsLostShock')} for ${expected}`);
      }
    }
    expect(failed).toEqual([]);
  });

  // Accounting: the jobs that a group loses are those that its kinds of business lose.
  it('W17 what the kinds of business lose adds up to what the group loses, in every country', async () => {
    for (const where of await places()) {
      const { jobs, jobs0, employed } = await atStart(await library.country(where));
      GROUP_IDS.forEach((id, g) => {
        const there = employed.ofKind.reduce(
          (sum, _, s) => sum + jobs[s * GROUP_IDS.length + g]! * employed.losesMore(s, g),
          0,
        );
        expect(Math.abs(there - jobs0[g]!), `${where} ${id}`).toBeLessThan(1e-6 * (1 + jobs0[g]!));
      });
    }
  });

  // Accounting: machines can take over all the work, and still only who has an employer loses a place.
  it('W18 with all the work taken over, all employees lose their place, and never one who has no employer', async () => {
    for (const where of COUNTRIES) {
      const run = await runOf(losing(where, 1), undefined, RULES);
      const { jobs0, employed } = await atStart(await library.country(where));
      const all = (of: (group: number) => number): number =>
        GROUP_IDS.reduce((sum, _, g) => sum + of(g), 0);
      const employees = all(g => jobs0[g]! * employed.ofGroup[g]!);
      const lost = run.metrics.jobsLostShock.values[run.months]!;
      expect(Math.abs(lost - employees), where).toBeLessThanOrEqual(GROUP_IDS.length);
      const fewest = Math.min(...run.metrics.employed.values);
      expect(fewest, where).toBeGreaterThanOrEqual(
        all(g => employed.forThemselves[g]!) - GROUP_IDS.length,
      );
    }
  });
});
