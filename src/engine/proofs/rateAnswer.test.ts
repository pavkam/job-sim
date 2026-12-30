/** What a central bank learns about its own rate, before the run. Equations: docs/model/equations.md. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { emptyScenario, factOf } from '../../contract';
import type { BankRule } from '../model/centralBank';
import { definitionOf } from '../model/define';
import { askRate, beginOwnPart } from '../model/rateAnswer';
import { beginRun } from '../model/run';
import { random } from '../random';
import { TAXONOMY } from '../taxonomy';
import { openProofs } from './cases';

const MONTHS = 36;
/** Countries in which every month's rate acts on the gaps after it, by weights of their own. A failing proof names the seed. */
const CASES = Array.from({ length: 200 }, (_, n) => {
  const seed = 14001 + n;
  const next = random(seed);
  const between = (low: number, high: number): number => low + (high - low) * next();
  const fades = between(6, 60);
  const [size, slow, lasts] = [between(0.02, 0.5), between(1, 12), between(6, 48)];
  const weight = (age: number): number =>
    -size * (1 - Math.exp(-(age + 1) / slow)) * Math.exp(-age / lasts);
  const gapsOf = (rate: ArrayLike<number>): number[] =>
    Array.from({ length: rate.length }, (_, m) => {
      let gap = 0;
      for (let k = 0; k <= m; k++) {
        gap += rate[k]! * weight(m - k);
      }
      return gap;
    });
  const higher = between(0.001, 0.02);
  const answer = askRate({ fades, months: MONTHS, higher, run: gapsOf });
  return { name: `seed ${seed}`, fades, gapsOf, higher, answer, between };
});

describe('what the bank learns about its rate', () => {
  it('RA1 its part in the gap is what its rates did, whatever way they went', () => {
    for (const { name, fades, gapsOf, answer, between } of CASES) {
      const rates = Array.from({ length: MONTHS }, () => between(-0.05, 0.05));
      const own = beginOwnPart(answer, fades);
      const did = gapsOf(rates);
      rates.forEach((rate, m) => {
        expect(own.step(rate), `${name} month ${m}`).toBeCloseTo(did[m]!, 12);
      });
    }
  });

  it('RA2 no other size of the change leaves smaller gaps', () => {
    for (const { name, fades, gapsOf, answer, between } of CASES) {
      const gap = between(-0.1, 0.1);
      const leaves = (size: number): number => {
        const path = Array.from({ length: MONTHS }, (_, m) => Math.exp(-m / fades));
        const helped = gapsOf(path.map(part => size * part));
        return path.reduce((sum, part, m) => sum + (gap * part + helped[m]!) ** 2, 0);
      };
      const best = answer.closes(gap);
      for (let k = 0; k < 20; k++) {
        expect(leaves(best), name).toBeLessThanOrEqual(
          leaves(best + between(-0.5, 0.5) * Math.abs(best)) + 1e-15,
        );
      }
    }
  });

  it('RA3 a slump calls for a lower rate, twice the slump for twice the change, and no gap for none', () => {
    for (const { name, answer, between } of CASES) {
      const gap = between(-0.1, -0.001);
      expect(answer.closes(gap), name).toBeLessThan(0);
      expect(answer.closes(2 * gap), name).toBeCloseTo(2 * answer.closes(gap), 12);
      expect(answer.closes(0), name).toBeCloseTo(0, 12);
    }
  });

  it('RA4 asked again each month, it keeps to its plan as long as the slump fades as it expected', () => {
    for (const { name, fades, gapsOf, answer, between } of CASES) {
      const gap0 = between(-0.1, -0.001);
      const own = beginOwnPart(answer, fades);
      const rates: number[] = [];
      let [seen, mine] = [gap0, 0];
      for (let m = 0; m < MONTHS; m++) {
        rates.push(answer.closes(seen - mine));
        mine = own.step(rates[m]!);
        seen = gap0 * Math.exp(-m / fades) + gapsOf(rates)[m]!;
        // The gap that it sees is that of the month before.
        const planned = answer.closes(gap0) * Math.exp(-Math.max(0, m - 1) / fades);
        expect(rates[m], `${name} month ${m}`).toBeCloseTo(planned, 10);
      }
    }
  });

  it('RA5 it learns the same from a small question as from a large one', () => {
    for (const { name, fades, gapsOf, answer, higher } of CASES) {
      const small = askRate({ fades, months: MONTHS, higher: higher / 10, run: gapsOf });
      expect(small.within, name).toEqual(answer.within);
      expect(small.closes(-0.05), name).toBeCloseTo(answer.closes(-0.05), 9);
    }
  });

  it('RA6 where a lower rate does nothing or makes a slump worse, the bank says that it cannot help and leaves its rate', () => {
    for (const { name, fades, gapsOf, higher } of CASES) {
      for (const times of [0, -1]) {
        const run = (rate: ArrayLike<number>): number[] => gapsOf(rate).map(gap => times * gap);
        const answer = askRate({ fades, months: MONTHS, higher, run });
        expect(answer.helps, name).toBe(false);
        expect(answer.closes(-0.1), name).toBe(0);
        expect(answer.within, name).toBeUndefined();
      }
    }
  });

  it('RA7 where the effect still grows in the last month, it says that its rate takes at least that long', () => {
    const fades = 20;
    const ask = (gap: (month: number) => number) =>
      askRate({
        fades,
        months: MONTHS,
        higher: 1,
        run: rate => Array.from(rate, (_, month) => gap(month)),
      });
    const grows = ask(month => -month);
    expect(grows.helps).toBe(true);
    expect(grows.within).toEqual({ months: MONTHS, atLeast: true });
    // Largest in the month of index 20, so 1 - 1/e of it is there in that of index 13, the 14th.
    expect(ask(month => -Math.min(month, 40 - month)).within).toEqual({
      months: 14,
      atLeast: false,
    });
  });
});

const ROOT = join(import.meta.dirname, '../../..');
const { library } = openProofs(path =>
  Promise.resolve(JSON.parse(readFileSync(join(ROOT, 'public/data', path), 'utf8')) as unknown),
);
const sets =
  (rate: ArrayLike<number>): BankRule =>
  () => {
    let month = 0;
    return {
      moves: true,
      wish: () => {
        const forGap = rate[month++] ?? 0;
        return { forPrices: 0, forGap, needed: forGap };
      },
    };
  };

describe('the question, asked of real countries at rest', () => {
  // Theory: at rest companies sell all they can make, so more demand makes goods short and gives nobody work. Less demand does cost work.
  it('RA8 a higher rate costs work and a lower one brings none, so the bank asks about the higher one', async () => {
    const effects = await library.effects();
    for (const where of ['USA', 'DEU', 'JPN', 'BRA', 'IND', 'ZAF']) {
      const country = await library.country(where);
      const own = definitionOf(country);
      const ask = (higher: number) =>
        askRate({
          fades: factOf(country, 'slump_months')!.value,
          months: MONTHS,
          higher,
          run: rate => {
            const currency = { ...own.money.currency, bank: sets(rate) };
            const run = beginRun(
              country,
              emptyScenario(where, 2027, 2029),
              effects,
              TAXONOMY,
              undefined,
              { alone: true, newRules: { rate: 'comes back' } },
              { ...own, money: { ...own.money, currency } },
            );
            return Array.from(rate, (_, m) => {
              run.step(m + 1);
              return run.moneyTold().outputGap;
            });
          },
        });
      const [up, small, down] = [ask(0.01), ask(0.001), ask(-0.01)];
      expect(up.closes(-0.01), where).toBeLessThan(0);
      expect(up.within?.atLeast, where).toBe(false);
      expect(small.closes(-0.01) / up.closes(-0.01), where).toBeGreaterThan(0.9);
      expect(small.closes(-0.01) / up.closes(-0.01), where).toBeLessThan(1.1);
      expect(down.helps, where).toBe(false);
    }
  });
});
