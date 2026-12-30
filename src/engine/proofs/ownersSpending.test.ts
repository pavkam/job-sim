/**
 * What owners have of a change in profits, and what they spend of it (../model/ownersSpending.ts), as a pure function. Equations:
 * docs/model/equations.md, "What lasts in an income" and H5.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario } from '../../contract';
import { beginLastingIncome } from '../model/lastingIncome';
import { beginOwnersSpending, type OwnersSetup, type ProfitsNow } from '../model/ownersSpending';
import { paidOutToOwners } from '../model/paidOutToOwners';
import { random } from '../random';
import { aiStory, NEW_RULES, openProofs } from './cases';

const ROOT = join(import.meta.dirname, '../../..');
const { library, runOf } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);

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
        const kept = Math.max(0, Math.min(now.afterTax, now.invested));
        const whole = (1 - setup.abroad) * now.afterTax + now.fromAbroad;
        expect(Math.abs(owners.have() + (1 - setup.abroad) * kept - whole), seen).toBeLessThan(
          1e-9,
        );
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
