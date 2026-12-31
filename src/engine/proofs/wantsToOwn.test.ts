/**
 * What a dollar of pay, of money from the state and of profit wants to be owned as, read from every country that has the facts
 * (wantsToOwn.ts). Design and limits: docs/model/lasting-shortage.md.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type Country } from '../../contract';
import { simulate } from '../model/run';
import { wantsLack, wantsToOwn, type WantsToOwn } from '../model/wantsToOwn';
import { TAXONOMY } from '../taxonomy';
import { openProofs, spentOfLasting } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const PLACES = readdirSync(join(ROOT, 'public/data/country'))
  .filter(name => /^[A-Z]{3}\.json$/.test(name))
  .map(name => name.slice(0, 3));
/** The upper end of what people spend in a year of one more dollar in shares (docs/model/lasting-shortage.md). */
const FASTEST = 0.05;

describe('what people here want to own (1658)', () => {
  const known: { country: Country; income: number }[] = [];
  const without: Country[] = [];
  beforeAll(async () => {
    const effects = await library.effects();
    for (const where of PLACES) {
      const country = await library.country(where);
      if (wantsLack(country).length > 0) {
        without.push(country);
        continue;
      }
      const run = simulate(country, emptyScenario(where, 2027, 2027), effects, TAXONOMY);
      const { consumption, gdp } = run.metrics;
      const income =
        consumption.baseline / gdp.baseline / spentOfLasting(run, country, 'alike').workers;
      known.push({ country, income });
    }
  }, 60_000);
  const eachWay = (check: (wants: WantsToOwn, country: Country, name: string) => void): void => {
    for (const { country, income } of known) {
      for (const way of ['as surveys say', 'to who owns'] as const) {
        check(wantsToOwn(country, income, way)!, country, `${country.iso3}, profit goes ${way}`);
      }
    }
  };

  it('WO1 it is known where the facts are, and nothing is filled in elsewhere', () => {
    // 48 countries on 31 December 2026. More is welcome.
    expect(known.length).toBeGreaterThanOrEqual(48);
    for (const country of without) {
      expect(wantsToOwn(country, 0.75, 'as surveys say'), country.iso3).toBeUndefined();
    }
  });

  // Identity: every dollar that is owned belongs to a tenth, and every dollar of its income comes from somewhere.
  it('WO2 by where all income comes from, it adds up to what people own after debts', () => {
    const TENTHS = Array.from({ length: 10 }, (_, k) => `d${k + 1}`);
    for (const { country, income } of known) {
      const value = (key: Parameters<typeof factOf>[1], category?: string): number =>
        (category === undefined ? factOf(country, key) : factOf(country, key, category))?.value ??
        0;
      const all = TENTHS.reduce((sum, band) => sum + value('income_share_by_band', band), 0);
      const from = (...sources: string[]): number =>
        TENTHS.reduce(
          (sum, band) =>
            sum +
            (value('income_share_by_band', band) / all) *
              sources.reduce(
                (part, one) => part + value('income_source_by_band', `${band}|${one}`),
                0,
              ),
          0,
        );
      const wants = wantsToOwn(country, income, 'as surveys say')!;
      const owned =
        from('wages', 'self_employment') * wants.pay +
        from('benefits', 'pensions') * wants.fromState +
        from('capital') * wants.profit;
      const net = value('household_wealth') - value('mortgage_debt') - value('consumer_debt');
      // The sources of a tenth are rounded to five digits.
      expect(owned * income, country.iso3).toBeCloseTo(net, 3);
    }
  });

  // Limit 3 on the page: nobody spends less because they earn more, also where they save to keep up with growth.
  it('WO3 at the fastest that studies found, everybody still spends a part of a new dollar at once', () => {
    eachWay((wants, country, name) => {
      const grows = Math.max(0, factOf(country, 'trend_growth_real')?.value ?? 0);
      for (const years of [wants.pay, wants.fromState, wants.profit]) {
        expect((FASTEST + grows) * years, name).toBeLessThan(1);
      }
    });
  });

  // Theory: who owns more for each dollar they earn gets more of what is owned, so profit by who owns wants the most years.
  it('WO4 a dollar that goes to who owns wants to be owned longer than one that goes to all alike', () => {
    for (const { country, income } of known) {
      const owns = wantsToOwn(country, income, 'to who owns')!;
      expect(owns.profit, country.iso3).toBeGreaterThan(owns.pay);
      expect(owns.profit, country.iso3).toBeGreaterThan(owns.fromState);
    }
  });
});
