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
import { sumOfWorth, type WorthNow } from '../model/worth';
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
type Held = (iso3: string, month: number) => WorthNow;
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

  // Theory: a country alone is held against a twin that has the mean rate of the others. Its money rises where its bank runs out of room
  // and the twin's doesn't. Thailand's can do 1 point and 1.2 by bonds, and this slump asks for more. In Sweden the two together do all that
  // it asks for, so there it takes a deeper one.
  it('GP7 alone, nothing moves without a shock, and a bank at its floor that lacks room gets a dearer money', () => {
    const newRules = { ...NEW_RULES[0], rate: 'is learned', moneys: 'by the path' } as const;
    for (const country of countries) {
      const alone = (part: number) => {
        const run = beginRun(
          country,
          { ...story(part), where: country.iso3 },
          effects,
          TAXONOMY,
          undefined,
          { newRules },
        );
        return Array.from({ length: 84 }, (_, month) => {
          run.step(month + 1);
          const { interest, heldBack } = run.moneyTold();
          return { interest, heldBack };
        });
      };
      const most = (told: ReturnType<typeof alone>): number =>
        Math.max(...told.map(one => one.heldBack));
      expect(Math.max(...alone(0).map(one => Math.abs(one.interest))), country.iso3).toBeLessThan(
        1e-9,
      );
      const slump = alone(0.03);
      const interest = slump.map(one => one.interest);
      if (country.iso3 === 'THA') {
        expect(most(slump), country.iso3).toBeGreaterThan(0);
        expect(interest[59], country.iso3).toBeGreaterThan(0.01);
      }
      if (country.iso3 === 'SWE') {
        expect(most(slump), country.iso3).toBeLessThan(1e-9);
        expect(Math.max(...interest), country.iso3).toBeLessThan(0.01);
        const deeper = alone(0.12);
        expect(most(deeper), country.iso3).toBeGreaterThan(0);
        expect(deeper[35]!.interest, country.iso3).toBeGreaterThan(0.01);
      }
      // Bonds that came all at once at the floor would be worth 1.2 points over the months of trade, 0.1, in one month.
      const jumps = interest.slice(1).map((now, k) => Math.abs(now - interest[k]!));
      expect(Math.max(...jumps), country.iso3).toBeLessThan(0.05);
    }
  });

  // Theory: a bank at its floor that sells its money keeps it cheaper, and lifts those of banks that aren't there (1748).
  it('GP6 a bank at its floor keeps its money cheaper the more it sells, in this order', () => {
    const [left, pays, takes] = (
      ['left to rise', 'sold while it pays', 'sold as it takes'] as const
    ).map(ownMoney => {
      const newRules = {
        ...NEW_RULES[0],
        rate: 'is learned',
        moneys: 'by the path',
        ownMoney,
      } as const;
      const { abroad } = world(0.03, newRules);
      return (iso3: string, month: number) => abroad.get(iso3)!.worth![month]!;
    }) as [Held, Held, Held];
    for (const iso3 of PLACES) {
      expect(left(iso3, 60).held, iso3).toBeCloseTo(0, 12);
    }
    expect(pays('THA', 60).held).toBeLessThan(-0.005);
    expect(takes('THA', 60).held).toBeLessThan(pays('THA', 60).held! + 1e-9);
    expect(sumOfWorth(pays('THA', 60))).toBeLessThan(sumOfWorth(left('THA', 60)));
    expect(pays('BRA', 60).held).toBeGreaterThan(0);
  });

  // Accounting: whoever sells a money buys another, and who buys from a cheaper seller leaves another. Two banks that both sell gain nothing
  // on each other (BH5).
  it('GP8 where all banks at their floor sell at once, moneys and sales abroad still add up to nothing', () => {
    const { abroad, kept } = world(0.03, {
      ...NEW_RULES[0],
      rate: 'is learned',
      moneys: 'by the path',
      ownMoney: 'sold as it takes',
    });
    const all = kept.countries.map(({ country, exports, imports }) => ({
      ...abroad.get(country.iso3)!,
      exports,
      imports,
    }));
    const sum = (of: (one: (typeof all)[0]) => number): number =>
      all.reduce((so, one) => so + of(one), 0);
    for (const month of [24, 60, kept.months]) {
      const held = (one: (typeof all)[0]): number =>
        (one.exports + one.imports) * (one.worth![month]!.held ?? 0);
      const moved = ({ moved, exports, imports }: (typeof all)[0]): number =>
        exports * moved!.exports[month]! + imports * moved!.replaced[month]!;
      for (const of of [held, moved]) {
        const size = sum(one => Math.abs(of(one)));
        expect(size, `month ${month}`).toBeGreaterThan(0);
        expect(sum(of) / size, `month ${month}`).toBeCloseTo(0, 9);
      }
    }
  });
});
