import { expect, test } from 'vitest';
import type { PriceCrisis } from '../contract';
import { againstNone, behindClose, behindPrices, sayPrices } from './priceWords';

const crisis = (over: Partial<PriceCrisis>): PriceCrisis => ({
  iso3: 'GRC',
  name: 'Greece',
  from: 2008,
  to: 2016,
  worst: 0.2,
  usual: 0.02,
  usualFrom: 'target',
  without: 0.25,
  model: 0.125,
  real: 0.1,
  fitted: true,
  records: [],
  effects: [],
  ...over,
});

test('prices are held against those without the crisis', () => {
  expect(againstNone(crisis({})).model).toBeCloseTo(-0.1);
  expect(againstNone(crisis({})).real).toBeCloseTo(-0.12);
});

test('where the model comes close and where it misses follows from the numbers', () => {
  const [greece, spain] = [crisis({}), crisis({ iso3: 'ESP', name: 'Spain' })];
  const usa = crisis({ iso3: 'USA', name: 'United States', real: 0.3 });
  const japan = crisis({ iso3: 'JPN', name: 'Japan', real: -0.05 });
  expect(sayPrices([greece, spain, usa, japan])).toBe(
    'It comes close in Greece and Spain. In the United States its prices end too low. In Japan its prices end too high. There people came to expect falling prices, and the model doesn’t know that.',
  );
  expect(sayPrices([greece])).toBe('It comes close in Greece.');
  const { what, steps } = behindClose([greece, spain, usa, japan]);
  expect(what).toBe('In 2 of 4 real crises the prices of the model end close to the real ones.');
  // -10% against -12%, and -10% against +4%.
  expect(steps.map(({ text }) => text)).toEqual(
    expect.arrayContaining(['Greece: 2.0 points too high.', 'United States: 14 points too low.']),
  );
});

test('the sheet says both numbers, what they are held against, and whether the rule was set by them', () => {
  const { what, steps, quality } = behindPrices(crisis({}));
  expect(what).toBe(
    'From 2008 to 2016 prices ended 10% higher in reality and 13% higher in the model. Without the crisis they would have ended 25% higher. Against that they were 12% lower in reality and 10% lower in the model.',
  );
  expect(quality).toBe('simulated');
  const all = steps.map(({ text }) => text).join(' ');
  expect(all).toContain('2.0% a year, what its central bank aims at today');
  expect(all).toContain('it proves little that this fits');
  const japan = behindPrices(crisis({ fitted: false, usualFrom: { from: 1992, to: 1996 } }));
  expect(japan.steps.map(({ text }) => text).join(' ')).toContain('the mean of 1992 to 1996');
});
