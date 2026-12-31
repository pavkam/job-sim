import { describe, expect, it } from 'vitest';
import { EFFECTS, OWN_RULES, spans, ties } from './effects';
import { effect } from './kit/effect';
import { past } from './kit/past';
import type { Source } from './kit/number';
import { PAST } from './past';
import * as sources from './sources';

describe('what studies found, in model/', () => {
  it('ties and spans only effects that are there', () => {
    const there = new Set(EFFECTS.map(({ id }) => id));
    const used = [
      ...ties.flatMap(({ members }) => members.map(([of]) => of)),
      ...spans.map(one => one.effect),
    ];
    expect(used.filter(id => !there.has(id))).toEqual([]);
  });

  it('names only sources of model/', () => {
    const known = new Set<Source>(Object.values(sources));
    const named = [...EFFECTS, ...ties, ...spans].flatMap(one => one.sources);
    expect(named.filter(one => !known.has(one))).toEqual([]);
  });

  it('keeps the middle between the low and the high', () => {
    const [own] = OWN_RULES;
    expect(() => effect({ ...own!, low: 0.1, default: 0.4, high: 0.3 })).toThrow('lies outside');
    // A fall is at its strongest where the number is lowest.
    expect(effect({ ...own!, low: -0.1, default: -0.2, high: -0.3 }).high).toBe(-0.3);
  });
});

describe('past crises in model/', () => {
  it('are many, each number once', () => {
    const numbers = Object.entries(PAST).flatMap(([indicator, own]) =>
      own.numbers.map(one => [one.country, indicator, one.category, one.year].join(' ')),
    );
    expect(numbers.length).toBeGreaterThan(2000);
    expect(new Set(numbers).size).toBe(numbers.length);
  });

  it('put the country, the year and their own numbers into the words', () => {
    const [source] = Object.values(sources);
    const [one] = past('measured', source!, 'Table 3, {code}, {year}, line {a}', {
      note: 'Read as {b}',
    }).with(['a', 'b'], { ESP: { '2009.y1': [0.18, 12, '18.0'] } });
    expect(one).toMatchObject({
      ...{ country: 'ESP', year: 2009, category: 'y1', value: 0.18 },
      ...{ at: 'Table 3, ESP, 2009, line 12', note: 'Read as 18.0' },
    });
  });
});
