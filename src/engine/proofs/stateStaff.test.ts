/**
 * Whom the state employs, when the state buys less. Design: docs/model/work.md, "Whom the state employs". Finding F37 in equations.md.
 * What it does to a whole run is UO6 in usualOutput.test.ts.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GROUP_IDS } from '../../contract';
import { readEffects } from '../model/effects';
import { prepare } from '../model/start';
import { alsoGone, beginStateStaff, madeByState, stateStaffLacks } from '../model/stateStaff';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const SEED = 3700;

describe('whom the state employs', () => {
  // Accounting: of the customers that a kind loses or wins, those of the state's own staff cost or bring one job each, all others as many as
  // before.
  it('SP1 each part of what is lost costs its own part of the jobs, and what is won brings it', () => {
    const next = random(SEED);
    for (let k = 0; k < 500; k++) {
      const [usual, made, cut, others] = [next(), next(), 2 * next() - 1, 2 * next() - 1];
      const staff = beginStateStaff(() => [made], 3);
      staff.cut(1, 0.5);
      staff.cut(2, cut);
      const fall = made * cut + others;
      const jobs = usual * fall + alsoGone(usual, staff.less(0));
      const name = `seed ${SEED}, case ${k}`;
      expect(jobs, name).toBeCloseTo(made * cut + usual * others, 12);
      expect(staff.less(0, 1), name).toBe(made * 0.5);
      // Where the state buys as much as before, not a bit moves.
      staff.cut(3, 0);
      expect(usual * fall - alsoGone(usual, staff.less(0)), name).toBe(usual * fall);
    }
  });

  // Accounting: a dollar that the state saves can't take more than a dollar of pay. What it buys from others is in what they sell, so it
  // must not be counted here again. All countries whose facts say whom the state employs.
  it('SP2 the pay of its own staff is less than what the state buys', async () => {
    const records = await library.effects();
    const seen: string[] = [];
    let counted = 0;
    const all = await library.all();
    for (const country of all.filter(one => !one.cannotRun && stateStaffLacks(one).length === 0)) {
      const { sectors, gdp } = prepare(country, readEffects(records, country), TAXONOMY);
      const made = madeByState(country, TAXONOMY, sectors);
      const pay = made.reduce(
        (sum, part, s) =>
          sum +
          part *
            GROUP_IDS.reduce((all, _, g) => {
              const at = s * GROUP_IDS.length + g;
              return all + sectors.jobs[at]! * sectors.pay[at]!;
            }, 0),
        0,
      );
      counted++;
      if (!(pay <= sectors.stateBuys * gdp)) {
        seen.push(`${country.iso3} ${(pay / (sectors.stateBuys * gdp)).toFixed(2)}`);
      }
    }
    expect(seen).toEqual([]);
    expect(counted).toBeGreaterThan(140);
  });

  // Nothing is filled in the engine: where the fact is missing for schools or for health and care, these keep the rule for companies, and the
  // country is named here. Research fills them, so there may only be fewer.
  it('SP3 for at most 35 countries nobody knows whom the state employs in schools or health', async () => {
    const all = (await library.all()).filter(country => !country.cannotRun);
    const lack = all.filter(country => stateStaffLacks(country).length > 0);
    expect(lack.length, lack.map(({ iso3 }) => iso3).join(' ')).toBeLessThanOrEqual(35);
    const sectionOf: Readonly<Record<string, string>> = {
      education: 'P',
      health: 'Q',
      social_care: 'Q',
    };
    const records = await library.effects();
    for (const country of lack) {
      const { sectors } = prepare(country, readEffects(records, country), TAXONOMY);
      const made = madeByState(country, TAXONOMY, sectors);
      const unknown = stateStaffLacks(country);
      TAXONOMY.sectors.forEach(({ id }, s) => {
        if (id !== 'public_admin' && (!(id in sectionOf) || unknown.includes(sectionOf[id]!))) {
          expect(made[s], `${country.iso3} ${id}`).toBe(0);
        }
      });
    }
  });
});
