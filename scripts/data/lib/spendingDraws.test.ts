import { describe, expect, it } from 'vitest';
import { labourBuys } from '../../../model/effects/labourBuys';
import record from '../../../model/spendingUncertainty.json';
import { drawCountries, factorBetween, uncertainty, withinEatingOut } from './spendingDraws.mjs';

const effects = new Map(labourBuys.map(one => [one.id, one]));
const twoDigits = (value: number): number => Math.round(value * 100) / 100;

describe('how sure the middle spending responses are', () => {
  it('covers all 24 and gives back each stored middle and quartile', () => {
    expect(record.rows.map(({ id }) => id).sort()).toEqual([...effects.keys()].sort());
    expect([record.countries.length, record.draws]).toEqual([33, 50_000]);
    for (const row of record.rows) {
      const { default: middle, low, high } = effects.get(row.id)!;
      if ('ofEatingOut' in row) {
        const { median, stepsLow, stepsHigh } = row.ofEatingOut!;
        for (const [whole, part] of [[median, middle], [stepsLow, low], [stepsHigh, high]] as const) {
          for (const factor of row.factor!.between) {
            expect(Math.abs(whole * factor - part), row.id).toBeLessThan(0.00501);
          }
        }
      } else {
        expect([row.median, row.stepsLow, row.stepsHigh].map(twoDigits), row.id).toEqual([middle, low, high]);
      }
    }
  });
  it('says for seven countries of paid care that ten draws had nobody, and for no other', () => {
    const counted = record.rows.filter(row => !('ofEatingOut' in row));
    const care = counted.find(({ id }) => id === 'spending_cut_care_lower')!;
    expect([care.countries, care.steps, care.unsupported]).toEqual([7, 11, 10]);
    expect(care.high).toBeCloseTo(8.092, 3);
    expect(counted.filter(({ unsupported }) => unsupported! > 0)).toEqual([care]);
  });
  it('is no range for a run: the ends that are drawn stay the quartiles of the steps', () => {
    const narrower = record.rows.filter(row => {
      const { low, high } = effects.get(row.id)!;
      const [least, most] = [[row.low].flat()[0]!, [row.high].flat().at(-1)!];
      return most - least < high - low;
    });
    // For nearly all kinds the middle is surer than a single step is.
    expect(narrower.length).toBeGreaterThanOrEqual(20);
    expect(effects.get('spending_cut_energy_lower')).toMatchObject({ default: 0.23, low: -0.16, high: 0.58 });
  });
});

describe('drawing countries again', () => {
  it('is the same every time, and takes places from all of them', () => {
    const draws = drawCountries(33, 200);
    expect(draws).toEqual(drawCountries(33, 200));
    expect(draws).not.toEqual(drawCountries(33, 200, 7));
    expect(new Set(draws.flat()).size).toBe(33);
    // The first number by hand: 20270101 times 16807, less 158 times 2147483647.
    expect(draws[0]![0]).toBe(Math.floor((((20270101 * 16807) % 2147483647) / 2147483647) * 33));
  });
  it('keeps the steps of a country together and leaves out a draw without any', () => {
    const found = uncertainty([[1, 3], [], [5]], [[0, 0, 0], [1, 1, 1], [0, 1, 2], [2, 2, 1]]);
    // The middles are 2, none, 3 and 5.
    expect(found).toMatchObject({ countries: 2, steps: 3, median: 3, unsupported: 1, low: 2 });
    expect(found.error).toBeCloseTo(Math.sqrt(7 / 3), 12);
  });
  it('splits eating out so that both parts alike move as the whole', () => {
    const same = withinEatingOut([1, 2, 3, 4, 5], [2, 4, 6, 8, 10]);
    expect(Object.values(same)).toEqual([1, 1, 1, 1].map(x => expect.closeTo(x, 12) as number));
    expect(() =>
      factorBetween({ median: 1, stepsLow: 1, stepsHigh: 1 }, { id: 'x', default: 1, low: 0.9, high: 1 }),
    ).toThrow('No factor');
  });
});
