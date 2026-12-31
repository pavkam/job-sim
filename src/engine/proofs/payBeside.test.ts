/** Pay by kind of work beside a run: what it reads and what it says of care (payBeside.ts). It changes no run. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type GroupId, type Iso3, type Scenario } from '../../contract';
import { readEffects, type Effects } from '../model/effects';
import type { PayEnd } from '../model/kindPayNow';
import { payBeside } from '../model/payBeside';
import { AGREED } from '../model/payOfWork';
import { payOfWorkLacks } from '../model/payOfWorkOf';
import { beginRun } from '../model/run';
import { prepare } from '../model/start';
import { TAXONOMY } from '../taxonomy';
import { byGroup, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const ENDS: readonly PayEnd[] = [0, Infinity].flatMap(empty =>
  AGREED.flatMap(agreed =>
    [0, 2 / 3].flatMap(freeTime => [2, 10].map(turn => ({ empty, agreed, freeTime, turn }))),
  ),
);
const MONTHS = 60;

/** 4% of the jobs of these groups go in each of five years. */
const losing =
  (...groups: readonly GroupId[]) =>
  (iso3: Iso3): Scenario => {
    const quiet = emptyScenario(iso3, 2027, 2031);
    return {
      ...quiet,
      groups: byGroup(id => ({
        ...quiet.groups[id],
        lost: quiet.groups[id].lost.map(() => (groups.includes(id) ? 0.04 : 0)),
      })),
    };
  };

async function reader(iso3: Iso3, story: (iso3: Iso3) => Scenario) {
  const [country, records] = await Promise.all([library.country(iso3), library.effects()]);
  const run = beginRun(country, story(iso3), records, TAXONOMY);
  for (let month = 1; month <= MONTHS; month++) {
    run.step(month);
  }
  const effects = readEffects(records, country);
  const given = {
    country,
    start: prepare(country, effects, TAXONOMY),
    occupations: TAXONOMY.occupations,
    market: run.market(),
    people: run.finish().occupations,
    usualRise: 0.02,
  };
  return (end: PayEnd, by: Pick<Effects, 'of'> = effects) =>
    payBeside({ ...given, effects: by, end });
}

describe('pay by kind of work beside a run', () => {
  // Identity: what the run counts as looking and as filled gives the usual chance to find work in every kind.
  it.each(['USA', 'DEU', 'BRA', 'IND'])(
    'PD1 without a shock no pay moves and nobody changes, %s',
    async iso3 => {
      const read = await reader(iso3, losing());
      for (const end of ENDS) {
        const { offered, paid, cameIn } = read(end)!;
        for (const pay of [...offered, ...paid]) {
          expect(Math.max(...pay.map(one => Math.abs(one - 1)))).toBeLessThan(1e-6);
        }
        expect(Math.max(...cameIn.flatMap(one => Array.from(one, Math.abs)))).toBeLessThan(1);
      }
    },
  );

  // Accounting: who comes into one kind of work leaves another.
  it('PD2 who comes into one kind of work comes from another', async () => {
    const read = await reader('USA', losing('services', 'office'));
    for (const end of ENDS) {
      const { work, cameIn } = read(end)!;
      for (const month of [1, 12, MONTHS]) {
        const all = work.reduce((sum, _, k) => sum + cameIn[k]![month]!, 0);
        // Of 170 million at work.
        expect(Math.abs(all)).toBeLessThan(1e-3);
      }
    }
  });

  // Theory, and what the user expects: carers are offered less because others look for their work, not because care loses jobs.
  it.each(['USA', 'DEU', 'BRA', 'IND'])(
    'PD3 where shops and offices lose jobs, new carers are offered less, through who comes, %s',
    async iso3 => {
      const [read, effects] = [
        await reader(iso3, losing('services', 'office')),
        readEffects(await library.effects(), await library.country(iso3)),
      ];
      const nobodyChanges: Pick<Effects, 'of'> = {
        of: id => (id === 'downgrade_share' ? 0 : effects.of(id)),
      };
      for (const end of ENDS) {
        const { work, offered, cameIn } = read(end)!;
        const carers = work.findIndex(({ kind }) => kind.of.includes('care_personal'));
        const alone = read(end, nobodyChanges)!;
        const where = JSON.stringify(end);
        expect(offered[carers]![MONTHS], where).toBeLessThan(1);
        expect(offered[carers]![MONTHS], where).toBeLessThan(alone.offered[carers]![MONTHS]!);
        expect(
          cameIn[carers]!.reduce((sum, one) => sum + one, 0),
          where,
        ).toBeGreaterThan(0);
      }
    },
  );

  // Nothing is filled in: where a fact is missing there is no answer.
  it('PD4 says nothing of a country that lacks a fact', async () => {
    const lacks = payOfWorkLacks(await library.country('BDI'), TAXONOMY.occupations);
    expect(lacks).not.toEqual([]);
    const read = await reader('BDI', losing());
    expect(read(ENDS[0]!)).toBeUndefined();
  });
});
