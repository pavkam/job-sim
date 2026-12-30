import { expect, test } from 'vitest';
import type { Country, Fact } from '../contract';
import { dearerFrom, heldTo, tiedListWords, tiedWords } from './tied';

const fact: Fact = { value: 1, year: 2025, quality: 'measured' };
const withFacts = (...keys: string[]): Pick<Country, 'facts'> => ({
  facts: Object.fromEntries(keys.map(key => [key, fact])),
});

test('names the money that a country holds on to or uses, from its own facts', () => {
  const tied = (...keys: string[]) => {
    const held = heldTo(withFacts(...keys));
    return held && tiedWords(held);
  };
  expect(tied('monetary_regime:peg|USD|none')).toBe(
    'Its money is tied to the dollar. Our model probably makes its loss too large.',
  );
  expect(tied('monetary_regime:union|EUR|WAEMU')).toMatch(/^Its money is tied to the euro\./);
  expect(tied('monetary_regime:dollarised|USD|none')).toMatch(/^It uses the dollar\./);
  expect(tied('monetary_regime:peg|other|none', 'anchor_currency:INR')).toMatch(/Indian rupee/);
});

test('says nothing of a money that moves freely, of a member of the euro or of a mix that nobody names', () => {
  for (const kind of [
    'target|none|none',
    'union|none|EMU',
    'basket|composite|none',
    'none|none|none',
  ]) {
    expect(heldTo(withFacts(`monetary_regime:${kind}`)), kind).toBeUndefined();
  }
  expect(heldTo(withFacts())).toBeUndefined();
});

test('begins when the money has got dearer, and never where it hasn’t', () => {
  const worth = (...values: number[]) =>
    dearerFrom({ money: { worth: Float64Array.from(values) } } as Parameters<typeof dearerFrom>[0]);
  expect(worth(1, 1.002, 1.01, 0.99)).toBe(2);
  expect(worth(1, 0.98, 1.001)).toBe(Infinity);
  expect(dearerFrom({})).toBe(Infinity);
});

test('says it once for all countries of a list with the same money', () => {
  const dollar = { money: 'the dollar', isUsed: false };
  const qatar = { name: 'Qatar', held: dollar };
  const oman = { name: 'Oman', held: dollar };
  expect(tiedListWords([qatar], 5)).toBe(
    'The money of Qatar is tied to the dollar. Our model probably makes its loss too large.',
  );
  expect(tiedListWords([qatar, oman], 5)).toBe(
    'The money of Qatar and Oman is tied to the dollar. Our model probably makes their losses too large.',
  );
  expect(tiedListWords([qatar, oman], 2)).toBe(
    'Their money is tied to the dollar. Our model probably makes their losses too large.',
  );
});
