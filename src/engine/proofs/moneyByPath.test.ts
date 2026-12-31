/**
 * What a money is worth goes by the path of the rate that everybody expects (gapAhead.ts), in a run and behind its switch.
 * Design: docs/model/exchange-rates.md, "How long a gap between two rates counts".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, WORLD, type Scenario } from '../../contract';
import { readEffects } from '../model/effects';
import { beginRun } from '../model/run';
import type { NewRules } from '../model/simulation';
import { TAXONOMY } from '../taxonomy';
import { runWorld } from '../world';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
/** Banks with room, banks next to their floor and one that has no money of its own. */
const PLACES = ['USA', 'BRA', 'MEX', 'SWE', 'THA', 'KEN'];
const effects = await library.effects();
const all = await library.all();
const countries = PLACES.map(iso3 => all.find(one => one.iso3 === iso3)!);
/** Months that trade needs to answer prices. */
const TRADE = readEffects(effects, countries[0]!).lag('trade_price_years');
const WAYS = ['comes back', 'is learned', 'stays'] as const;

const story = (part: number): Scenario => {
  const quiet = emptyScenario(WORLD, 2027, 2034);
  return {
    ...quiet,
    outputKept: 1,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 3 ? part : 0)),
    })),
  };
};
/** What each bank told in each month. */
function world(part: number, newRules: NewRules) {
  const told = new Map<string, number[]>();
  const { abroad, kept } = runWorld(story(part), countries, (country, own, given) => {
    const run = beginRun(country, own, effects, TAXONOMY, given, { newRules });
    const interest: number[] = [0];
    told.set(country.iso3, interest);
    return {
      ...run,
      step: (month: number) => {
        run.step(month);
        interest[month] = run.moneyTold().interest;
      },
    };
  });
  return { told, abroad, kept };
}

describe('a money goes by the path of the rate (1472)', () => {
  it('GP1 without a shock no money moves', () => {
    const { told } = world(0, { ...NEW_RULES[0], moneys: 'by the path' });
    for (const [iso3, interest] of told) {
      expect(Math.max(...interest.map(Math.abs)), iso3).toBeLessThan(1e-9);
    }
  });

  // Theory: who believes that a low rate stays pays less for the money today than who expects it back. Whoever takes today's rate for the
  // one of all years to come doesn't see the cut that is still on its way, so that end is the largest only once the bank has cut.
  it('GP2 the longer a gap is believed to last, the more a money with room to cut falls for it', () => {
    const [back, learned, stays] = WAYS.map(rate =>
      world(0.03, { ...NEW_RULES[0], rate, moneys: 'by the path' }).told.get('BRA')!,
    ) as [number[], number[], number[]];
    // In the first month nobody has learned anything yet.
    expect(learned[1]).toBeCloseTo(back[1]!, 12);
    for (const month of [6, 12, 24]) {
      expect(back[month], `month ${month}`).toBeLessThan(0);
      expect(learned[month], `month ${month}`).toBeLessThan(back[month]!);
    }
    expect(stays[24]).toBeLessThan(learned[24]!);
  });

  // Accounting: no gap counts for longer than trade needs. The rate can fall to its floor and by the bonds that the bank buys, and what is
  // left after prices by as much as people expect them to fall, here never more than 10 points.
  it('GP3 no money moves by more than its largest gap over the months of trade', () => {
    for (const rate of WAYS) {
      const { told, kept } = world(0.03, { ...NEW_RULES[0], rate, moneys: 'by the path' });
      for (const [iso3, interest] of told) {
        const rate0 =
          factOf(
            countries.find(one => one.iso3 === iso3)!,
            'policy_rate',
          )?.value ?? 0;
        const most = ((rate0 + 0.1) * TRADE) / 12;
        expect(Math.max(...interest.map(Math.abs)), `${iso3} ${rate}`).toBeLessThan(most);
      }
      expect(kept.months).toBeGreaterThan(60);
    }
  });

  // Identity: the others say what they said, so the country does what it did (EV6).
  it('GP4 from a kept world a country is the same to the last bit', () => {
    const newRules = { ...NEW_RULES[0], rate: 'is learned', moneys: 'by the path' } as const;
    const { abroad } = world(0.03, newRules);
    const again = world(0.03, newRules).abroad;
    for (const iso3 of PLACES) {
      expect(again.get(iso3)!.worth, iso3).toEqual(abroad.get(iso3)!.worth);
    }
  });

  it('GP5 it needs a path to go by', () => {
    expect(() =>
      beginRun(countries[0]!, { ...story(0.03), where: 'USA' }, effects, TAXONOMY, undefined, {
        newRules: { moneys: 'by the path' },
      }),
    ).toThrow('path of the rate');
  });
});
