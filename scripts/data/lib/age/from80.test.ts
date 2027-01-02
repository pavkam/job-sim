import { describe, expect, it } from 'vitest';
import { type AgeRow, compared, peopleFrom80 } from './from80.ts';

/** Made up: as many thousands at each age, and `last` at 100 and over. */
const place = (iso3: string, each: number, last: number): AgeRow[] =>
  Array.from({ length: 101 }, (_, age) => ({ iso3, age, thousands: age === 100 ? last : each }));

describe('people aged 80 and over', () => {
  it('counts 80 to 99 and the open group of 100 and over once, in people', () => {
    const found = peopleFrom80([...place('AAA', 2, 5), ...place('WLD', 3, 1)]);
    expect(found.get('AAA')).toMatchObject({ all: 205_000, from65: 75_000, from80: 45_000 });
    expect(found.get('AAA')!.of65).toBeCloseTo(0.6, 12);
    expect(found.get('WLD')!.from80).toBe(61_000);
  });

  it('refuses a missing or a second row', () => {
    const rows = place('AAA', 2, 5);
    expect(() => peopleFrom80(rows.slice(0, -1))).toThrow('100 ages');
    expect(() => peopleFrom80([...rows, rows[3]!])).toThrow('second row');
  });

  it('names places without a match and totals far apart, and fills neither', () => {
    const theirs = peopleFrom80([...place('AAA', 2, 5), ...place('BBB', 2, 5)]);
    const ours = new Map([
      ['AAA', 206_000],
      ['BBB', 260_000],
      ['CCC', 10],
    ]);
    expect(compared(ours, theirs)).toEqual({ missing: ['CCC'], apart: ['BBB'] });
  });
});
