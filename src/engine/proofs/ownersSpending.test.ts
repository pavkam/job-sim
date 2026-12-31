/**
 * What owners have of a change in profits, and what they spend of it (../model/ownersSpending.ts), as a pure function. Equations:
 * docs/model/equations.md, "What lasts in an income" and H5.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf, type IndicatorId } from '../../contract';
import type { PackedEffect } from '../files';
import { beginLastingIncome } from '../model/lastingIncome';
import {
  beginOwnersSpending,
  keptToBuild,
  type OwnersSetup,
  type ProfitsNow,
} from '../model/ownersSpending';
import { paidOutToOwners } from '../model/paidOutToOwners';
import { random } from '../random';
import { aiStory, NEW_RULES, openProofs, spentOfLasting } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const read = (path: string): unknown =>
  JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown;
const { heldAt, library, runOf } = openProofs(path => Promise.resolve(read(path)));
/** The same people, but nobody saves more or puts off buying out of worry. */
const calm = openProofs(path => {
  const data = read(path);
  return Promise.resolve(
    path === 'effects.json'
      ? (data as PackedEffect[]).map(one =>
          /worry|precautionary/.test(one.id) ? { ...one, default: 0 } : one,
        )
      : data,
  );
});

const SEED = 864;
const cases = (() => {
  const draw = random(SEED);
  const between = (low: number, high: number): number => low + draw() * (high - low);
  return Array.from({ length: 200 }, (_, k) => {
    const setup: OwnersSetup = {
      learnMonths: between(1, 60),
      ofLasting: between(0.2, 1),
      abroad: between(0, 0.6),
    };
    const path: ProfitsNow[] = Array.from({ length: 120 }, () => ({
      afterTax: between(-50, 100),
      invested: between(-30, 60),
      fromAbroad: between(-10, 10),
    }));
    return { seen: `seed ${SEED}, case ${k}`, setup, path };
  });
})();

describe('what owners have and spend of profits', () => {
  // Identity: one amount. What owners here spend, by all three reasons, is what they spend of exactly what they have.
  it('OS1 the amount that makes owners richer is the amount that they spend from', () => {
    for (const { setup, path, seen } of cases) {
      const owners = beginOwnersSpending(setup);
      const alone = beginLastingIncome(setup.learnMonths, { lasting: setup.ofLasting, passing: 0 });
      for (const now of path) {
        const spent = owners.step(now);
        const all = spent.owners + spent.ownersAbroad + spent.profitsAbroad;
        expect(Math.abs(all - alone.step(owners.have())), seen).toBeLessThan(1e-9);
      }
    }
  });

  // Accounting: a dollar that a company puts into more places and machines is spent on those. Its owners don't have it as well.
  it("OS2 what a company builds with isn't had a second time, and nobody has more because a company builds less", () => {
    for (const { setup, path, seen } of cases) {
      const owners = beginOwnersSpending(setup);
      for (const now of path) {
        owners.step(now);
        const [low, high] = [now.afterTax, now.invested].sort((a, b) => a - b);
        const kept = Math.max(0, low!) + Math.min(0, high!);
        const whole = (1 - setup.abroad) * now.afterTax + now.fromAbroad;
        expect(Math.abs(owners.have() + (1 - setup.abroad) * kept - whole), seen).toBeLessThan(
          1e-9,
        );
      }
    }
  });

  // Theory: who sees that a gain or a loss comes only once plans as if it weren't there. That holds whatever the company builds with its profit,
  // so what is built is taken off the same amount on both sides.
  it('OS13 what comes once changes nothing in what owners take for lasting', () => {
    const draw = random(SEED + 13);
    for (const { setup, path, seen } of cases) {
      for (const ownWhatIsBuilt of [false, true]) {
        const [told, without] = [0, 1].map(() => beginOwnersSpending({ ...setup, ownWhatIsBuilt }));
        for (const now of path) {
          const once = -40 + 80 * draw();
          const upkeep = 5 * draw();
          const a = told!.step({ ...now, upkeep, afterTax: now.afterTax + once, once });
          const b = without!.step({ ...now, upkeep });
          expect(Math.abs(a.owners - b.owners), seen).toBeLessThan(1e-9);
          expect(Math.abs(a.profitsAbroad - b.profitsAbroad), seen).toBeLessThan(1e-9);
        }
      }
    }
  });

  // Accounting: a company that builds less is a company that builds more, seen backwards.
  it('OS8 the way down is the mirror of the way up', () => {
    for (const { path, seen } of cases) {
      for (const { afterTax, invested } of path) {
        const up = keptToBuild({ afterTax, invested });
        const down = keptToBuild({ afterTax: -afterTax, invested: -invested });
        expect(up + down, seen).toBe(0);
      }
    }
  });

  // Accounting: profit goes to owners or into places, and places are paid for by profit or by loans. Loans come last, up and down.
  it('OS9 every dollar has one place: loans move only once the profit is used up, or made good', () => {
    for (const { setup, path, seen } of cases) {
      const owners = beginOwnersSpending({ ...setup, abroad: 0 });
      for (const { afterTax, invested } of path) {
        owners.step({ afterTax, invested, fromAbroad: 0 });
        const kept = keptToBuild({ afterTax, invested });
        const lent = invested - kept;
        expect(Math.abs(owners.have() + kept - afterTax), seen).toBeLessThan(1e-9);
        // Money borrowed for places and profit paid out in the same month, or paid back and lost: never where both move one way.
        if (afterTax * invested > 0) {
          expect(Math.abs(owners.have() * lent), seen).toBe(0);
          expect(lent * invested, seen).toBeGreaterThanOrEqual(0);
        }
      }
    }
  });

  // Theory: selling off places is no income.
  it('OS10 when profit falls, owners have no more than before and lose no more than the profit that is lost', () => {
    for (const { setup, path, seen } of cases) {
      const owners = beginOwnersSpending({ ...setup, abroad: 0 });
      for (const { afterTax, invested } of path.filter(now => now.afterTax < 0)) {
        owners.step({ afterTax, invested, fromAbroad: 0 });
        expect(owners.have(), seen).toBeLessThanOrEqual(0);
        expect(owners.have(), seen).toBeGreaterThanOrEqual(afterTax);
      }
    }
  });

  // Theory: taxes, imports and what is saved take a part of each dollar out, so a cut that lasts comes to rest, also where the bank stands still.
  it('OS11 in a run, a lasting cut comes to rest where the bank holds its rate', async () => {
    const country = await library.country('USA');
    for (const rules of NEW_RULES) {
      const [cut, none] = await Promise.all(
        [0.01, 0].map(stateCut => heldAt(country, 0, rules, 20, stateCut)),
      );
      const lost = (years: number): number =>
        (none!.metrics.gdp.values[12 * years]! - cut!.metrics.gdp.values[12 * years]!) /
        none!.metrics.gdp.baseline;
      expect(lost(5), rules.lasting).toBeGreaterThan(0.01);
      expect(Math.abs(lost(20) - lost(15)), rules.lasting).toBeLessThan(lost(5) / 10);
    }
  });

  // Theory: each round of a cut takes less out than the one before, by what goes to taxes, what is saved and what is bought abroad.
  // So the country's own accounts say how far it can go at most. That holds for what follows from income. Who fears for a job saves more on
  // top of it while more and more are out of work, which is no round of income, so here nobody worries. With worry Germany goes to 1.55% for
  // some months, and the rounds end at 1.51.
  it('OS12 with the bank held, a lasting cut never takes more than all its rounds together', async () => {
    for (const where of ['USA', 'BRA', 'DEU']) {
      const country = await library.country(where);
      const of = (id: IndicatorId, ...category: string[]): number =>
        factOf(country, id, ...category)!.value;
      const bought = of('household_consumption') + of('investment') + of('government_consumption');
      const abroad = (bought + of('exports') - 1) / bought;
      const taxes = ['income', 'social', 'profit'].reduce(
        (sum, id) => sum + of('tax_by_type', id),
        0,
      );
      const builds = of('investment') - of('state_investment_share_gdp');
      for (const rules of NEW_RULES) {
        const [cut, none] = await Promise.all(
          [0.01, 0].map(stateCut => calm.heldAt(country, 0, rules, 20, stateCut)),
        );
        const spent = spentOfLasting(none!, country, rules.lasting!);
        const again = Math.max(spent.workers, spent.owners) * (1 - taxes) + builds;
        const most = 0.01 / (1 - (1 - abroad) * again);
        const gdp = none!.metrics.gdp;
        const lost = gdp.values.map(
          (value, m) => (value - cut!.metrics.gdp.values[m]!) / gdp.baseline,
        );
        expect(Math.max(...lost), `${where}, ${rules.lasting}`).toBeLessThan(most);
      }
    }
  });

  // Accounting: people have what work and the state bring, and what owning brings. The part that is paid out follows from the two.
  it('OS4 the part that is paid out gives back the part of all income that published figures count as from owning', () => {
    const draw = random(SEED + 1);
    for (let k = 0; k < 200; k++) {
      const tenths = Array.from({ length: 10 }, () => ({
        share: draw(),
        fromOwning: 0.6 * draw(),
      }));
      const [other, have] = [100 * draw() + 1, 1000 * draw() + 1];
      const paid = have * paidOutToOwners(tenths, other, have);
      const all = tenths.reduce((sum, { share }) => sum + share, 0);
      const counted = tenths.reduce((sum, one) => sum + one.share * one.fromOwning, 0) / all;
      const told = `seed ${SEED + 1}, case ${k}`;
      expect(paid, told).toBeLessThanOrEqual(have * (1 + 1e-12));
      if (paid < have * (1 - 1e-12)) {
        expect(Math.abs(paid / (paid + other) - counted), told).toBeLessThan(1e-9);
      } else {
        expect(have / (have + other), told).toBeLessThanOrEqual(counted + 1e-9);
      }
    }
  });

  it('OS3 without a change nobody has or spends more', () => {
    const owners = beginOwnersSpending({ learnMonths: 20, ofLasting: 0.8, abroad: 0.3 });
    const spent = owners.step({ afterTax: 0, invested: 0, fromAbroad: 0 });
    expect(owners.have()).toBe(0);
    expect(Math.abs(spent.owners + spent.ownersAbroad + spent.profitsAbroad)).toBe(0);
  });
});

describe('two gaps between rich and poor', () => {
  // Theory: profits are the most unequal income there is, and more of them count in the one than in the other.
  it('OS5 the gap with every dollar is never below the one that published figures show, and its reasons add up', async () => {
    for (const rules of NEW_RULES) {
      for (const where of ['USA', 'DEU', 'GRC', 'ESP', 'BRA', 'IND', 'JPN']) {
        const { giniAll, metrics } = await runOf(aiStory(where), undefined, rules);
        expect(giniAll, where).toBeDefined();
        const { values, baseline, causes } = giniAll!;
        for (const [m, value] of values.entries()) {
          expect(value, `${where}, month ${m}`).toBeGreaterThanOrEqual(metrics.gini.values[m]!);
          const sum = causes.reduce((all, cause) => all + cause.values[m]!, 0);
          expect(Math.abs(value - baseline - sum), `${where}, month ${m}`).toBeLessThan(1e-12);
        }
      }
    }
  });

  // Whatever was measured with published figures of incomes has to be multiplied by their change, not by one it never saw.
  it('OS6 resentment and unrest go by the gap that published figures show', async () => {
    const effects = await library.effects();
    const sizeOf = (id: string): number => effects.find(effect => effect.id === id)!.default;
    const odds = (chance: number): number => Math.log(chance / (1 - chance));
    for (const rules of NEW_RULES) {
      for (const where of ['USA', 'DEU', 'BRA', 'IND']) {
        const { metrics } = await runOf(aiStory(where), undefined, rules);
        const { values, baseline, causes } = metrics.resentment;
        const m = 120;
        const moved = values[m]! - baseline;
        expect(moved, where).toBeGreaterThan(0);
        const reasons = -Math.log((1 - values[m]!) / (1 - baseline));
        const byGap = (causes.find(({ id }) => id === 'inequality')!.values[m]! / moved) * reasons;
        const gap = metrics.gini.values[m]! - metrics.gini.baseline;
        expect(Math.abs(byGap - sizeOf('resentment_inequality') * gap), where).toBeLessThan(1e-9);
        const unrest = metrics.unrestChance;
        const [then, before] = [unrest.values[m]!, unrest.baseline];
        const part =
          unrest.causes.find(({ id }) => id === 'inequality')!.values[m]! / (then - before);
        const pushed = part * (odds(then) - odds(before));
        expect(Math.abs(pushed - sizeOf('unrest_inequality') * 100 * gap), where).toBeLessThan(
          1e-9,
        );
      }
    }
  });

  it("OS7 without a shock neither moves, and a run of today's rules has only the published one", async () => {
    for (const rules of NEW_RULES) {
      const { giniAll } = await runOf(emptyScenario('USA', 2027, 2030), undefined, rules);
      expect(giniAll!.values.every(value => value === giniAll!.baseline)).toBe(true);
    }
    expect((await runOf(aiStory('USA'))).giniAll).toBeUndefined();
  });
});
