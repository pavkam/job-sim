import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import file from './soleEarners.json' with { type: 'json' };
import {
  aloneAt,
  at,
  below,
  type Between,
  countsApart,
  type Homes,
  type Level,
  missOf,
  MONTHS,
  newest,
  type Savings,
  shortAfter,
  soleEarners,
  stepOf,
} from './soleEarners.ts';

interface Row {
  iso3: string;
  homes: Homes;
  homesStatus: string;
  savings: Savings[];
  alone: Between;
  miss: number;
  levels: { alone: Between; after: Record<string, Between> }[];
}
const rows = file.rows as unknown as Row[];
const levels = file.levels as unknown as Level[];
const america = file.america as Savings[];
const of = (iso3: string): Row => rows.find(one => one.iso3 === iso3)!;
const percent = ({ low, value, high }: Between): number[] =>
  [low, value, high].map(one => 100 * one);
const near = (ours: readonly number[], note: readonly number[], what: string): void => {
  ours.forEach((one, k) => {
    expect(Math.abs(one - note[k]!), `${what}: ${one} and ${note[k]}`).toBeLessThan(0.0501);
  });
};
/** From the note of 1 January: who is the only one who earns, the miss at six months, and simple work after three months. */
const NOTE: Record<string, [number[], number, number[]]> = {
  AUT: [[26.9, 30.5, 41.1], -4.35, [9.6, 13.7, 24.1]],
  BEL: [[26.9, 32.4, 45.5], -0.35, [12.8, 18.6, 32.6]],
  CZE: [[23.8, 27.4, 40.3], -7.68, [10.5, 14.7, 26.2]],
  DEU: [[32.3, 34.5, 41.5], -1.65, [15.4, 19.8, 30.7]],
  ESP: [[19.9, 29.8, 52.8], 0.3, [10.0, 17.8, 40.1]],
  EST: [[47.6, 50.1, 56.7], -2.26, [26.6, 32.5, 47.5]],
  FIN: [[38.6, 40.1, 44.7], -1.59, [19.7, 24.2, 33.5]],
  FRA: [[33.4, 37.1, 46.7], -0.32, [16.6, 21.9, 35.0]],
  GRC: [[17.3, 28.2, 51.7], -2.57, [11.4, 20.8, 47.8]],
  HRV: [[12.9, 23.2, 50.3], 1.59, [10.9, 21.7, 48.5]],
  HUN: [[20.2, 25.4, 40.2], -3.18, [11.2, 18.4, 36.0]],
  IRL: [[26.3, 29.2, 39.0], -3.2, [16.0, 20.3, 33.6]],
  ITA: [[27.4, 38.1, 59.7], -2.15, [12.5, 21.0, 43.1]],
  LTU: [[52.3, 54.6, 60.7], -5.24, [39.1, 48.5, 56.9]],
  LUX: [[28.1, 35.8, 51.2], 1.73, [13.3, 20.4, 37.1]],
  LVA: [[34.7, 40.3, 53.8], -0.96, [24.5, 31.6, 52.4]],
  NLD: [[30.4, 31.4, 35.8], -8.89, [5.8, 8.1, 15.6]],
  NOR: [[32.9, 34.6, 40.6], -2.14, [11.5, 15.2, 24.5]],
  POL: [[24.1, 30.5, 46.7], -0.43, [14.9, 21.4, 41.3]],
  PRT: [[16.8, 23.1, 40.8], -0.32, [9.1, 14.6, 31.6]],
  SVK: [[8.6, 19.0, 45.8], -3.93, [5.1, 12.9, 38.4]],
  SVN: [[18.9, 24.2, 41.8], 1.0, [13.9, 19.5, 37.8]],
};

describe('who is the only one who earns, in 22 countries', () => {
  it('gives every row of the note, worked out from the counts', () => {
    expect(rows.map(({ iso3 }) => iso3)).toEqual(Object.keys(NOTE));
    for (const { iso3, homes, savings } of rows) {
      const [alone, miss, simple] = NOTE[iso3]!;
      const here = soleEarners(homes);
      near(percent(here), alone, iso3);
      near([100 * missOf(savings, america)], [miss], iso3);
      near(percent(shortAfter(here, levels[0]!, stepOf(savings, america, 3), 3)), simple, iso3);
    }
  });

  it('keeps all 528 guesses between their ends, and never lets fewer be short after more months', () => {
    let count = 0;
    for (const { iso3, homes, savings } of rows) {
      for (const level of levels) {
        const here = soleEarners(homes);
        const after = MONTHS.map(months =>
          shortAfter(here, level, stepOf(savings, america, months), months),
        );
        for (const end of ['low', 'value', 'high'] as const) {
          const line = [...after.map(one => one[end]), aloneAt(here, level)[end]];
          expect(line, iso3).toEqual([...line].sort((a, b) => a - b));
        }
        count += after.length + 1;
      }
    }
    expect(count).toBe(528);
  });

  it('refuses countries whose counts disagree or are missing', () => {
    expect(file.counts.filter(({ apart }) => Math.abs(apart) > 0.5)).toEqual([
      { iso3: 'DNK', year: 2024, apart: 3.47 },
      { iso3: 'DNK', year: 2025, apart: 4.9 },
      { iso3: 'LUX', year: 2024, apart: 1.66 },
    ]);
    expect(file.refused.map(({ iso3 }) => iso3)).toEqual(
      'BGR BIH CYP DNK GBR MKD MLT MNE ROU SRB SWE TUR'.split(' '),
    );
    const { homes } = of('DEU');
    expect(Math.abs(countsApart(homes))).toBeLessThan(0.005);
    expect(() =>
      soleEarners({
        ...homes,
        working: { ...homes.working, couples: homes.working.couples * 1.01 },
      }),
    ).toThrow("don't add up");
  });

  it('keeps the marks and the year of both sources', () => {
    expect(
      rows
        .filter(({ homesStatus }) => homesStatus !== '')
        .map(({ iso3, homesStatus }) => [iso3, homesStatus]),
    ).toEqual([
      ['ESP', 'd'],
      ['FRA', 'd'],
    ]);
    expect([
      newest(of('POL').savings)!.year,
      newest(of('FIN').savings)!.year,
      newest(of('NLD').savings)!.year,
    ]).toEqual([2016, 2019, 2023]);
    expect([newest(of('FRA').savings)!.status, newest(of('ITA').savings)!.status]).toEqual([
      'D',
      'B',
    ]);
  });

  it('has the widest ends where many adults share a home', () => {
    const width = ({ alone }: Row): number => 100 * (alone.high - alone.low);
    const widest = [...rows]
      .sort((a, b) => width(b) - width(a))
      .slice(0, 5)
      .map(({ iso3 }) => iso3);
    expect(widest).toEqual(expect.arrayContaining(['HRV', 'SVK', 'GRC', 'ESP']));
  });

  it('misses six months by 1.93 points in the middle of 30 countries, and by most in the Netherlands and Czechia', () => {
    const sizes = file.misses.map(([, miss]) => Math.abs(Number(miss))).sort((a, b) => a - b);
    expect(sizes).toHaveLength(30);
    expect((sizes[14]! + sizes[15]!) / 2).toBeCloseTo(1.93, 1);
    expect(['NLD', 'CZE', 'LTU'].map(iso3 => of(iso3).miss)).toEqual([-8.89, -7.68, -5.24]);
    const { savings } = of('NLD');
    const { three, six } = newest(savings)!;
    const there = newest(america)!;
    expect(
      [100 * below(at(there.six) + at(three) - at(there.three)), 100 * six].map(one =>
        one.toFixed(0),
      ),
    ).toEqual(['17', '26']);
  });
});

describe('the model', () => {
  const facts = (iso3: string): Record<string, [value: number, ...rest: unknown[]]> =>
    JSON.parse(
      readFileSync(
        join(import.meta.dirname, `../../../../public/data/country/${iso3}.json`),
        'utf8',
      ),
    ) as Record<string, [number, ...unknown[]]>;

  it("has Germany's 24 middle numbers as they come out here", () => {
    const germany = facts('DEU');
    const { homes, savings } = of('DEU');
    const here = soleEarners(homes);
    levels.forEach((level, k) => {
      const stored = (name: string): number => germany[`${name}:level${k + 1}`]![0];
      const three = ({ value }: Between): number => Number(value.toPrecision(3));
      expect(stored('nobody_else_earns')).toBe(three(aloneAt(here, level)));
      for (const months of MONTHS) {
        expect(
          stored(`no_choice_after_${months}_month${months === 1 ? '' : 's'}`),
          `${k} ${months}`,
        ).toBe(three(shortAfter(here, level, stepOf(savings, america, months), months)));
      }
    });
  });

  it('has no such guess for the other 21', () => {
    for (const { iso3 } of rows.filter(one => one.iso3 !== 'DEU')) {
      expect(
        Object.keys(facts(iso3)).filter(key => /^(nobody_else_earns|no_choice_after)/.test(key)),
        iso3,
      ).toEqual([]);
    }
  });
});
