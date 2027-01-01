/**
 * What people here earn on orders that come once (../model/comesOnce.ts), what they do with it, and what that does in a world. The limits
 * were written down before the first run. See docs/model/lasting-shortage.md, "What comes once".
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, type Country, type Scenario } from '../../contract';
import { holds } from '../model/centralBank';
import { beginCapital } from '../model/capital';
import { beginComesOnce } from '../model/comesOnce';
import { definitionOf } from '../model/define';
import { readEffects } from '../model/effects';
import { beginOwnersSpending } from '../model/ownersSpending';
import { beginRun } from '../model/run';
import type { NewRules, Simulation } from '../model/simulation';
import { EVERYONE } from '../model/month';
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

/** What orders bring in each country that can run, with what the state takes of pay. */
const everywhere = async () => {
  const effects = await library.effects();
  return (await library.all())
    .filter(({ cannotRun }) => !cannotRun)
    .map(country => {
      const start = prepare(country, readEffects(effects, country), TAXONOMY);
      const { sectors, gdp, byBuyer, mpc } = start;
      const setup = {
        sectors,
        gdp,
        takes: { pay: start.taxOnPay, profit: 0, spending: 0 },
        everyone: byBuyer[EVERYONE]!,
        spentAtOnce: mpc.reduce((sum, one) => sum + one, 0) / mpc.length,
      };
      return { iso3: country.iso3, start, setup };
    });
};

describe('what is earned on orders that come once', () => {
  // Accounting: machines from abroad bring nobody here an income, and nobody earns more on a dollar than it is. The tax on what people spend is
  // paid by who sells it, for goods from abroad as well, so where much comes from abroad the profit on that dollar can be less than the tax.
  it('CO1 in every country it lies between nothing and what was built, and the way down is the mirror of the way up', async () => {
    for (const { iso3, start, setup } of await everywhere()) {
      const { labourIncome, taxes, gdp } = start;
      const taken = {
        pay: start.taxOnPay,
        profit: taxes.profit / (gdp - labourIncome),
        spending: taxes.consumption / start.consumption,
      };
      for (const takes of [{ pay: 0, profit: 0, spending: 0 }, taken]) {
        const [up, down] = [1, -1].map(way => {
          const once = beginComesOnce({ ...setup, takes });
          // First an order alone, then a month in which only those buy who were paid for it.
          return [once.step(100 * way, 1), once.step(0, 1)] as const;
        });
        up!.forEach(({ pay, profit }, k) => {
          expect(pay, iso3).toBeGreaterThanOrEqual(0);
          const tax = k === 0 ? 0 : takes.spending * setup.spentAtOnce * up![0].pay;
          expect(profit + tax, iso3).toBeGreaterThanOrEqual(-1e-12);
          expect(pay + profit + tax, iso3).toBeLessThanOrEqual(100 + 1e-9);
          expect(pay + down![k]!.pay, iso3).toBe(0);
          expect(profit + down![k]!.profit, iso3).toBe(0);
        });
      }
    }
  });

  // Accounting: whoever is paid for an order spends a part of it, and so does whoever is paid for that. Round by round it adds up to the sum of
  // the series, and it ends with the order.
  it('CO5 in every country the pay that comes with orders goes to the sum of all rounds, and to nothing once they end', async () => {
    for (const { iso3, setup } of await everywhere()) {
      const { spentAtOnce } = setup;
      const alone = beginComesOnce(setup);
      const onOrder = alone.step(100, 1).pay;
      // What a dollar brings that people spend, from the month after the order.
      const onSpending = alone.step(0, 1).pay / (spentAtOnce * onOrder);
      expect(onSpending * spentAtOnce, iso3).toBeLessThan(1);
      const once = beginComesOnce(setup);
      let before = 0;
      for (let month = 1; month <= 120; month++) {
        const { pay } = once.step(month <= 60 ? 100 : 0, 1);
        expect(month <= 60 ? pay >= before - 1e-9 : pay <= before, iso3).toBe(true);
        before = pay;
        if (month === 60) {
          expect(pay, iso3).toBeCloseTo(onOrder / (1 - spentAtOnce * onSpending), 6);
        }
      }
      expect(before, iso3).toBeCloseTo(0, 6);
    }
  });

  // Theory: an order that ends is no reason to build, and neither is a customer who leaves with it.
  it('CO6 in every country companies build as if neither the orders nor their customers were there, also where goods are short', async () => {
    for (const { iso3, start, setup } of await everywhere()) {
      const { sectors, gdp } = start;
      const { everyone, spentAtOnce } = setup;
      const own = {
        valueAdded: sectors.valueAdded,
        perValueAdded: sectors.valueAdded.map(() => 1),
        toGdp: 2,
        state: -1,
        invested: sectors.invested,
        expectMonths: 6,
        gapMonths: 24,
      };
      const having = beginCapital({ ...own, soldToBuilders: sectors.byInvestment });
      const without = beginCapital(own);
      const once = beginComesOnce(setup);
      let wanted = 0;
      for (let month = 1; month <= 120; month++) {
        const got = month % 3 === 0 ? 0.9 : 1;
        const invested = month <= 60 ? 1.1 : 1;
        // What replaces wear: each kind by its part of all capital, which is that of what it adds here.
        const wear = having.stock.reduce(
          (sum, stock, s) => sum + stock * sectors.valueAdded[s]!,
          0,
        );
        having.build(invested);
        without.build(invested);
        const built = invested - wear;
        const sold = wanted * got;
        const { pay } = once.step(built * sectors.invested * gdp, got);
        wanted = spentAtOnce * pay;
        const sales = Array.from(
          everyone,
          (part, s) => 1 + built * sectors.byInvestment[s]! + sold * part,
        );
        const stay = having.want(sales.map((all, s) => once.staying(s, all)));
        expect(stay, `${iso3} month ${month}`).toBeCloseTo(without.want(sales.map(() => 1)), 9);
        // As a check that the customers matter.
        if (month === 2) {
          expect(
            Math.max(...sales.map((all, s) => all - once.staying(s, all))),
            iso3,
          ).toBeGreaterThan(0);
        }
      }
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

  it('offsetting orders and profits never inflate what each source can contribute', () => {
    const owners = beginOwnersSpending({
      learnMonths: 10,
      ofLasting: 0.7,
      abroad: 0.25,
      ownWhatIsBuilt: true,
    });
    const workers = beginWorkersSpending({
      learnMonths: 10,
      ofLasting: 0.8,
      ofPassing: [0.2, 0.4],
    });
    for (const sign of [-1, 1]) {
      for (const residual of [50, 20, 1, 1e-10, 0, -1e-10, -1, -20]) {
        const planned = sign * 80;
        const once = 50;
        const fromAbroad = -0.75 * planned + residual;
        const spent = owners.step({ afterTax: planned + once, invested: once, once, fromAbroad });
        expect(Math.abs(spent.owners)).toBeLessThanOrEqual(0.7 * Math.abs(planned) + 1e-12);
        expect(spent.ownersAbroad).toBe(-0.25 * spent.owners);
        expect(Math.abs(spent.profitsAbroad)).toBeLessThanOrEqual(
          0.7 * Math.abs(fromAbroad) + 1e-12,
        );
        expect(
          Math.abs(spent.owners + spent.ownersAbroad + spent.profitsAbroad),
        ).toBeLessThanOrEqual(0.7 * Math.abs(residual) + 1e-12);
        // Temporary orders can exceed the total pay change. Only the remainder is a lasting gain or loss.
        const { byWhere } = workers({ shortBy: [0, 0], byPrices: 0, byWhere: residual, once });
        const regular = byWhere - 0.3 * once;
        expect(regular).toBeGreaterThanOrEqual(0.8 * (residual - once) - 1e-12);
        expect(regular).toBeLessThanOrEqual(0.3 * (residual - once) + 1e-12);
      }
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

  // Theory: of each dollar taxes, savings and imports take a part, so what one shock set going dies down, also where no bank answers. It failed
  // while companies built for customers who came with the pay on orders that end. It dies down slowly still: a seventh is left after 30 years.
  it('CO4 three large countries alone in a world come to rest after a small shock, with every bank still', async () => {
    const effects = await library.effects();
    const countries = await Promise.all(['USA', 'DEU', 'JPN'].map(where => library.country(where)));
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
  });
});
