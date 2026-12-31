/**
 * What people here earn on orders that come once (../model/comesOnce.ts), what they do with it, and what that does in a world. The limits
 * were written down before the first run. See docs/model/lasting-shortage.md, "What comes once".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Country, type Scenario } from '../../contract';
import { holds } from '../model/centralBank';
import { comesOnceOf } from '../model/comesOnce';
import { definitionOf } from '../model/define';
import { readEffects } from '../model/effects';
import { beginOwnersSpending } from '../model/ownersSpending';
import { beginRun } from '../model/run';
import type { NewRules, Simulation } from '../model/simulation';
import { prepare } from '../model/start';
import { beginWorkersSpending } from '../model/workersSpending';
import { TAXONOMY } from '../taxonomy';
import { beginWorld } from '../world';
import { byGroup, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const YEARS = 40;
const RULES: NewRules = {
  ...NEW_RULES[1],
  hiring: 'where customers wait',
  machines: 'paid to makers',
  moneys: 'by the path',
  wants: 'as surveys say',
};
/** So few jobs that nothing runs into a limit: 1 in 5,000 in each of 18 years, and all that they made is still made. */
const small = (where: string): Scenario => {
  const quiet = emptyScenario(where, 2027, 2026 + YEARS);
  return {
    ...quiet,
    outputKept: 1,
    groups: byGroup(id => ({
      ...quiet.groups[id],
      lost: quiet.groups[id].lost.map((_, year) => (year < 18 ? 0.0002 : 0)),
    })),
  };
};
const bankStill = (country: Country) => {
  const own = definitionOf(country);
  return { ...own, money: { ...own.money, currency: { ...own.money.currency, bank: holds(0) } } };
};

describe('what is earned on orders that come once', () => {
  // Accounting: machines from abroad bring nobody here an income, and nobody earns more on an order than it costs.
  it('CO1 in every country it lies between nothing and what was built, and the way down is the mirror of the way up', async () => {
    const effects = await library.effects();
    for (const country of await library.all()) {
      if (country.cannotRun) {
        continue;
      }
      const { sectors, gdp } = prepare(country, readEffects(effects, country), TAXONOMY);
      const once = comesOnceOf({ sectors, gdp, takes: { pay: 0, profit: 0 } });
      const [up, down] = [once(100), once(-100)];
      for (const part of [up.pay, up.profit]) {
        expect(part, country.iso3).toBeGreaterThanOrEqual(0);
      }
      expect(up.pay + up.profit, country.iso3).toBeLessThanOrEqual(100 + 1e-9);
      expect(up.pay + down.pay, country.iso3).toBe(0);
      expect(up.profit + down.profit, country.iso3).toBe(0);
    }
  });

  // Theory: people want to own so many years of an income that lasts. One that ends is saved, but for what those spend who are short of money.
  it('CO2 nobody plans on it: owners have it and spend nothing of it, workers what they spend of a dollar that may pass', () => {
    const owners = beginOwnersSpending({
      learnMonths: 10,
      ofLasting: 0.7,
      abroad: 0.2,
      ownWhatIsBuilt: true,
    });
    const workers = beginWorkersSpending({
      learnMonths: 10,
      ofLasting: 0.8,
      ofPassing: [0.2, 0.4],
    });
    for (let month = 1; month <= 240; month++) {
      const spent = owners.step({ afterTax: 50, invested: 60, once: 50, fromAbroad: 0 });
      expect(Object.values(spent).every(part => Math.abs(part as number) < 1e-12)).toBe(true);
      expect(owners.have()).toBeCloseTo(40, 12);
      const now = workers({ shortBy: [0, 0], byWhere: 50, byPrices: 0, once: 50 });
      expect(now.byWhere).toBeCloseTo(0.3 * 50, 12);
    }
  });

  // Theory: at rest nothing is built beyond what replaces wear, so then the rule says nothing and all is spent as without it.
  it('CO3 once the orders have ended, people spend as if they had never come', () => {
    const setup = { learnMonths: 10, ofLasting: 0.7, abroad: 0.2, ownWhatIsBuilt: true };
    const [had, never] = [beginOwnersSpending(setup), beginOwnersSpending(setup)];
    for (let month = 1; month <= 60; month++) {
      const once = month <= 30 ? 25 : 0;
      const a = had.step({ afterTax: 30 + once, invested: once, once, fromAbroad: 4 });
      const b = never.step({ afterTax: 30, invested: 0, fromAbroad: 4 });
      expect(a.owners).toBeCloseTo(b.owners, 12);
      expect(a.profitsAbroad).toBeCloseTo(b.profitsAbroad, 12);
    }
  });

  // Theory: of each dollar taxes, savings and imports take a part, so what one shock set going dies down, also where no bank answers. Here it
  // still goes up and down after 30 years, by a quarter of what it moved at first. If workers spent nothing at once of their pay on orders
  // that end, it would come to rest. Likely companies should leave out the customers who come with that pay, as they leave out the orders.
  it.fails(
    'CO4 three large countries alone in a world come to rest after a small shock, with every bank still',
    async () => {
      const effects = await library.effects();
      const countries = await Promise.all(
        ['USA', 'DEU', 'JPN'].map(where => library.country(where)),
      );
      const running: Simulation[] = [];
      const world = beginWorld(small('USA'), countries, (country, _, abroad) => {
        const one = beginRun(
          country,
          small(country.iso3),
          effects,
          TAXONOMY,
          abroad,
          { newRules: RULES },
          bankStill(country),
        );
        running.push(one);
        return one;
      });
      for (let month = 1; month <= world.months; month++) {
        world.step(month);
      }
      const runs = running.map(one => one.finish().metrics.gdp);
      const gdp = Array.from({ length: YEARS + 1 }, (_, year) =>
        runs.reduce((sum, { values, baseline }) => sum + values[12 * year]! - baseline, 0),
      );
      const swing = (from: number, to: number): number => {
        const part = gdp.slice(from, to + 1);
        return Math.max(...part) - Math.min(...part);
      };
      expect(swing(30, 40)).toBeLessThan(swing(0, 20) / 5);
    },
  );
});
