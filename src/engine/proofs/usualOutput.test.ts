/**
 * Imports that come back when everybody makes what they can, which decides where trade leaves a money.
 * Design: docs/model/lasting-shortage.md, question 2.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, GROUP_IDS, type Run } from '../../contract';
import type { PackedEffect } from '../files';
import { beginAccount } from '../model/worth';
import { beginRun } from '../model/run';
import type { NewRules } from '../model/simulation';
import { againstUsual } from '../model/usualOutput';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';
import { NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const SEED = 1434;
const BEFORE: NewRules = {
  ...NEW_RULES[0],
  rate: 'is learned',
  moneys: 'by the path',
  hiring: 'where customers wait',
};
const NOW: NewRules = { ...BEFORE, importsReturn: 'at usual output' };

/** What trade does to a money, and how far output is from what all could make, after 5, 10 and 19 years with the state buying less. */
async function where(iso3: string, stateCut: number, newRules: NewRules) {
  const run = beginRun(
    await library.country(iso3),
    emptyScenario(iso3, 2027, 2046),
    await library.effects(),
    TAXONOMY,
    undefined,
    { alone: true, stateCut, newRules },
  );
  const seen: { trade: number; missing: number }[] = [];
  for (let month = 1; month <= 228; month++) {
    run.step(month);
    if ([60, 120, 228].includes(month)) {
      seen.push({
        trade: run.worthNow().trade,
        missing: -(run.moneyTold().fromUsual ?? Number.NaN),
      });
    }
  }
  return seen;
}

interface Seen {
  missing: number;
  made: number;
  people: number;
  sells: number;
}
const soldBy = (metrics: Run['metrics']): number =>
  metrics.informalIncome.causes.find(({ id }) => id === 'companies')!.values[1]! /
  metrics.gdp.baseline;

describe('imports at usual output', () => {
  // Accounting: what someone sells who fell back on informal work is made, only not by a company, and that they aren't out of work any
  // more takes nothing from what they could make. So the way from out of work to informal work changes nothing here.
  it('UO1 it is the same whether people who lost their job have none or do informal work', () => {
    const next = random(SEED);
    const between = (low: number, high: number): number => low + (high - low) * next();
    for (let k = 0; k < 200; k++) {
      const now = {
        goods: between(-0.4, 0.05),
        byHired: between(0, 0.03),
        byLetGo: between(0, 0.1),
        people: between(-0.15, 0.02),
        perPerson: between(1, 1.4),
        fuller: between(0, 0.01),
      };
      const [people, sells] = [between(0, 0.1), between(0, 0.08)];
      const after = { ...now, goods: now.goods - sells, people: now.people + people };
      const name = `seed ${SEED}, case ${k}`;
      const none = againstUsual(now, { people: 0, sells: 0 });
      expect(againstUsual(after, { people, sells }), name).toBeCloseTo(none, 12);
      // Never less missing than the goods that companies can't sell.
      expect(none, name).toBeLessThanOrEqual(now.goods + 1e-12);
    }
  });

  it('UO2 nothing moves without a shock', async () => {
    for (const { trade, missing } of await where('THA', 0, NOW)) {
      expect(Math.abs(trade)).toBeLessThan(1e-9);
      expect(Math.abs(missing)).toBeLessThan(1e-9);
    }
  });

  it('settles imports against the orders of this month even while the bank sees the last month', async () => {
    const country = await library.country('USA');
    const run = beginRun(
      country,
      emptyScenario(country.iso3, 2027, 2028),
      await library.effects(),
      TAXONOMY,
      undefined,
      {
        alone: true,
        // Exports use parts from abroad, unlike the state's local services.
        missing: {
          state: new Float64Array(25),
          exports: Float64Array.from({ length: 25 }, (_, m) => (m === 1 ? -0.03 : 0)),
        },
      },
    );
    run.step(1);
    expect(run.moneyTold().unsold).toBe(0);
    expect(run.importsInSlump()).toBeGreaterThan(0);
    expect(run.importsLost()).toBeGreaterThan(0);
  });

  it('profit payments lost only in a slump change the bills today but not the permanent surplus', () => {
    const none = { own: 0, dollar: 0, euro: 0, other: 0 };
    for (const profitsFromAbroad of [-6, 6]) {
      const account = beginAccount({
        gdp: 100,
        exports: 20,
        imports: 20,
        kept: 0.8,
        moves: 2,
        earnsLessGrowth: 0,
        paysLessGrowth: 0,
        onePrice: { exports: 0, imports: 0 },
        owns: none,
        owes: none,
      });
      account.step({
        exportsLost: 0,
        importsLost: 0,
        exportsInSlump: 0,
        importsInSlump: 0,
        profitsFromAbroad,
        profitsReturning: -profitsFromAbroad,
        exportsLostInAll: 0,
        importsLostInAll: 0,
        byMoney: 0,
        machinesPaid: 0,
        weigh: { own: 1, dollar: 1, euro: 1, other: 1 },
      });
      expect(account.owned()).toBe(profitsFromAbroad / 12);
      expect(account.surplus()).toBe(0);
    }
  });

  // Theory: who buys less doesn't take from people what they can make. In the end a country with the same people and machines has as much
  // to pay for goods from abroad as before, so its money ends no dearer by trade. With today's count it ends up to 3.3% dearer, since
  // in Thailand and Mexico customers who stay away cost people sales and not their work (F37).
  const noDearer = async (iso3: string): Promise<void> => {
    const [before, now] = await Promise.all([where(iso3, 0.03, BEFORE), where(iso3, 0.03, NOW)]);
    now.forEach(({ trade }, k) => {
      expect(trade, iso3).toBeLessThanOrEqual(0);
      expect(trade, iso3).toBeLessThan(before[k]!.trade);
    });
  };
  it('UO3 when the state buys 3% of GDP less for good, trade makes no money dearer', async () => {
    for (const iso3 of ['THA', 'USA', 'SWE']) {
      await noDearer(iso3);
    }
  });
  // F39: Mexico's money is 0.14% dearer by trade after 5 years and 0.08 after 19. It isn't what is left of F37: if all who are too many are let
  // go it is more, 0.3 after 19 years. Nobody knows yet where it comes from.
  it.fails('UO3 the same in Mexico', () => noDearer('MEX'));

  // Theory: once as many have work as usual, nothing is left of a slump and no import should wait for its end.
  const UO6 = 'UO6 with as many at work as usual, no import waits for the end of a slump: %s';
  const nothingWaits = async (iso3: string, rules = NOW): Promise<void> => {
    const end = (await where(iso3, 0.03, rules)).at(-1)!;
    expect(end.missing).toBeLessThan(0.002);
  };
  it.each(['USA', 'SWE', 'POL'])(UO6, iso3 => nothingWaits(iso3));
  // F37: companies keep half of the people they have too many, for good. Nobody is out of work, so nothing brings customers back, and a money
  // counts on imports that don't come.
  it.fails.each(['THA', 'MEX', 'JPN', 'GBR', 'KOR', 'BRA'])(UO6, iso3 => nothingWaits(iso3));
  // Both reasons for it taken away: places that nobody needs shut with everybody in them, and the bank counts those as idle who lost their job
  // and live from informal work. India (0.9%) and Nigeria still miss more, why isn't known.
  it.each(['THA', 'MEX', 'JPN', 'GBR', 'KOR', 'BRA', 'USA', 'SWE', 'POL', 'TUR'])(
    'UO7 nothing waits where places shut and the bank sees who does informal work: %s',
    iso3 => nothingWaits(iso3, { ...NOW, closing: 'whole places', bankSees: 'informal work too' }),
  );
  it.fails.each(['IND', 'NGA'])('UO7 the same in %s', iso3 =>
    nothingWaits(iso3, { ...NOW, closing: 'whole places', bankSees: 'informal work too' }),
  );

  // Accounting, in a whole run: the first people who do informal work for want of a job change what is missing by what they change of GDP.
  // Nobody gives up looking here, or those out of work would become fewer in another way. Only the first month: later, where goods are
  // short, customers who stay away make the queue shorter and leave GDP as it is.
  it('UO5 people who fall back on informal work change what is missing by what they change of GDP', async () => {
    const set = (values: Record<string, number>) => (one: PackedEffect) =>
      one.id in values ? { ...one, default: values[one.id]! } : one;
    const still = (await library.effects()).map(set({ wage_curve: 0, exit_workforce: 0 }));
    const never = still.map(set({ nonwork_time_value: 1e9 }));
    for (const iso3 of ['THA', 'KOR', 'BRA', 'IND', 'USA']) {
      const country = await library.country(iso3);
      const quiet = emptyScenario(iso3, 2027, 2031);
      const groups = Object.fromEntries(
        GROUP_IDS.map(id => [
          id,
          { ...quiet.groups[id], lost: quiet.groups[id].lost.map((_, y) => (y === 0 ? 0.05 : 0)) },
        ]),
      );
      const scenario = { ...quiet, groups: { ...quiet.groups, ...groups } };
      const [taken, none] = [still, never].map(effects => {
        const probe = { alone: true, newRules: NOW };
        const run = beginRun(country, scenario, effects, TAXONOMY, undefined, probe);
        run.step(1);
        run.step(2);
        const missing = -run.moneyTold().fromUsual!;
        const { informal, total, metrics } = run.finish();
        // What was asked for is known a month after.
        const made = metrics.gdp.values[1]! / metrics.gdp.baseline;
        return { missing, made, people: informal[2]! / total, sells: soldBy(metrics) };
      }) as [Seen, Seen];
      expect(taken.people, iso3).toBeGreaterThan(1e-5);
      // The choice is smooth, so a hair of one person is left.
      expect(none.people, iso3).toBeLessThan(1e-9);
      const wrong = taken.missing - none.missing + (taken.made - none.made);
      // Without what they sell it would be 3 to 10% of them, and without counting them all of them.
      expect(Math.abs(wrong), iso3).toBeLessThan(0.01 * taken.people);
      expect(taken.sells, iso3).toBeGreaterThan(0.02 * taken.people);
    }
  });

  it('UO4 it needs companies that hire, or nobody knows what all could make', async () => {
    const { rate, moneys, importsReturn } = NOW;
    const without = { rate, moneys, importsReturn } as NewRules;
    await expect(where('THA', 0, without)).rejects.toThrow('turn on `hiring`');
  });
});
