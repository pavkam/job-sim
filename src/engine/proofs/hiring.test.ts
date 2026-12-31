/**
 * Whole runs with the new rules on: who is hired where customers wait and people are out of work. Rule and equations: docs/model/equations.md, "Hiring where customers wait".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type Run, type Scenario } from '../../contract';
import { readEffects } from '../model/effects';
import { sumOf } from '../model/numbers';
import { employedOf } from '../model/ownWork';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { byGroup, NEW_RULES, openProofs, withBankHeld } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const WHERE = ['USA', 'DEU', 'BRA'] as const;

/** Machines take 2% of the work of every group in each of three years. They go on making a part `kept` of what those people made. */
function machines(where: string, kept: number): Scenario {
  const quiet = emptyScenario(where, 2027, 2046);
  return {
    ...quiet,
    outputKept: kept,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 3 ? 0.02 : 0)),
    })),
  };
}
/** Of all who work at the start, the part with an employer. */
async function employedIn(where: string): Promise<number> {
  const country = await library.country(where);
  const { jobs, sectors } = prepare(
    country,
    readEffects(await library.effects(), country),
    TAXONOMY,
  );
  const alone = TAXONOMY.sectors.map(
    ({ id }) => factOf(country, 'sector_self_employed_share', id)?.value ?? 0,
  );
  const { forThemselves } = employedOf(sectors.jobs, alone, jobs);
  return 1 - sumOf(forThemselves) / sumOf(jobs);
}
/** Goods that people and companies ask for and nobody makes, a share of GDP at the start. */
const waiting = ({ metrics: { consumption, investment, gdp } }: Run, month: number): number =>
  -[consumption, investment].reduce(
    (sum, { causes }) => sum + causes.find(({ id }) => id === 'shortage')!.values[month]!,
    0,
  ) / gdp.baseline;
/** People out of work beyond the usual, a share of all who had work at the start. */
const idle = ({ metrics: { unemploymentRate: rate } }: Run, month: number): number =>
  (rate.values[month]! - rate.baseline) / (1 - rate.baseline);
/** The last five years of a run. */
const atTheEnd = (run: Run): number[] => Array.from({ length: 60 }, (_, k) => run.months - 59 + k);

// On top of all other new rules. It isn't among them yet, since it doesn't run together with closing.
describe.each(NEW_RULES)('hiring where customers wait, the rate $rate', others => {
  const newRules = { ...others, hiring: 'where customers wait' } as const;
  // Theory: one more person brings a company what customers pay for the work, and costs it the pay and the hiring. While customers wait
  // and somebody is free, that pays. So in the end one of the two runs out. Who hires looks some months ahead, twenty years are enough.
  // A fifth of a percent is room for what still moves then. Without this rule 0.36 people come for each one who is asked for,
  // and the rest of the customers wait for good (F33).
  it('HI1 where all output is kept, in the end no customers wait while people are out of work', async () => {
    for (const where of WHERE) {
      const run = await runOf(machines(where, 1), undefined, newRules);
      for (const month of atTheEnd(run)) {
        const both = Math.min(waiting(run, month), idle(run, month));
        expect(both, `${where}, month ${month}`).toBeLessThan(0.002);
      }
    }
  });

  // The lead, 31 December 2026: what somebody draws is what the shock takes, not how many jobs are gone in the end.
  // It is work that somebody draws. Who works alone keeps the place and earns less, so jobs go as far as an employer can end them.
  it('HI2 what is drawn as lost stays lost as it was drawn, whatever is hired since, and new jobs stand beside it', async () => {
    for (const where of WHERE) {
      const withEmployer = await employedIn(where);
      for (const kept of [0, 0.5, 1]) {
        const {
          metrics: { employed, jobsLostShock },
        } = await runOf(machines(where, kept), undefined, newRules);
        const parts = new Map(employed.causes.map(({ id, values }) => [id, values]));
        for (let month = 1; month <= 240; month++) {
          const seen = `${where}, ${kept} kept, month ${month}`;
          const drawn = (0.02 * withEmployer * Math.min(month, 36)) / 12;
          expect(jobsLostShock.values[month]! / employed.baseline, seen).toBeCloseTo(drawn, 6);
          expect(-parts.get('shock')![month]! / employed.baseline, seen).toBeCloseTo(drawn, 6);
        }
      }
    }
  });

  // Theory: once the shock is over nothing is left that could push jobs down again. Companies build for customers who stay, and orders for
  // machines don't. The rate is held, so that nothing else moves them (with a bank that answers: HI7). A tenth of a percent of all jobs is judgement.
  it('HI5 with the rate held, a shock that is over leaves no swing: jobs that come back stay', async () => {
    for (const where of ['USA', 'BRA', 'IDN', 'IND']) {
      const country = withBankHeld(await library.country(where));
      const {
        metrics: { employed },
      } = await runOf(machines(where, 1), country, newRules);
      let most = -Infinity;
      for (let month = 48; month <= 240; month++) {
        const now = employed.values[month]! / employed.baseline;
        most = Math.max(most, now);
        expect(most - now, `${where}, month ${month}`).toBeLessThan(0.001);
      }
    }
  });

  // Theory: a bank that sees the gap as it is (R10) helps by less as the gap closes, so it doesn't push jobs up and down by turns.
  // The same tenth of a percent as in HI5. The United States miss it where the rate stays low (F34): there the bank also answers last year's
  // prices. When that is solved, `.fails` goes. Indonesia passes, but stands on an edge: it missed this at one end or the other before the
  // facts on what households own came together with who works for themselves.
  const comesBack = others.rate === 'comes back';
  const stay = async (where: string): Promise<void> => {
    const {
      metrics: { employed },
    } = await runOf(machines(where, 1), undefined, newRules);
    let most = -Infinity;
    for (let month = 48; month <= 240; month++) {
      const now = employed.values[month]! / employed.baseline;
      most = Math.max(most, now);
      expect(most - now, `${where}, month ${month}`).toBeLessThan(0.001);
    }
  };
  it.each(['BRA', 'IND', 'IDN'])(
    'HI7 with a bank that answers, jobs that came back stay, %s',
    stay,
  );
  (comesBack ? it : it.fails)('HI7 with a bank that answers, jobs that came back stay, USA', () =>
    stay('USA'),
  );
});
