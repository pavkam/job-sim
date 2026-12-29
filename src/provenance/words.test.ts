import { expect, test } from 'vitest';
import { emptyScenario } from '../contract';
import {
  amountWords,
  changeWords,
  shortSteps,
  sayChange,
  sayStart,
  sayValue,
  shortTitle,
  webAddress,
  whenOf,
  worthSaying,
} from './words';

test('changes are said in words, shares in points', () => {
  expect(changeWords(89.6, 100, false)).toBe('10% lower than without the shock');
  expect(changeWords(96.4, 100, false)).toBe('3.6% lower than without the shock');
  expect(changeWords(0.08, 0.05, true)).toBe('3 percentage points higher than without the shock');
  expect(changeWords(5, 0, false)).toBe('none without the shock');
  expect(changeWords(0, 0, false)).toBe('none so far');
  expect(changeWords(100, 100, false)).toBe('the same as without the shock');
});

test('a simulated number names its month', () => {
  const scenario = emptyScenario('USA', 2027, 2035);
  const figure = { of: 'metric', id: 'gdp' } as const;
  expect(whenOf({ kind: 'simulated', scenario, month: 0, figure })).toBe('January 2027');
  expect(whenOf({ kind: 'simulated', scenario, month: 83, figure })).toBe('December 2033');
});

test('only web addresses become links', () => {
  expect(webAddress('https://ilostat.ilo.org/')).toBeDefined();
  expect(webAddress('javascript:alert(1)')).toBeUndefined();
});

test('a long method shrinks to one sentence for each step', () => {
  expect(
    shortSteps(
      'Step 1: the ILO counts workers (ISCO-08, major groups). It does so yearly. Step 2: we divide by the total, 1.5 million.',
    ),
  ).toEqual(['The ILO counts workers.', 'We divide by the total, 1.5 million.']);
  expect(shortSteps('Taken from the source as it is.')).toEqual([
    'Taken from the source as it is.',
  ]);
});

test('a change stands in its own unit, and a tiny one says so', () => {
  expect(amountWords(-1.1e12, 'usd_per_year')).toBe('$1.1 trillion less in a year');
  expect(amountWords(-2e7, 'people')).toBe('20 million fewer');
  expect(amountWords(0.01, 'share')).toBe('1 percentage point more');
  expect(amountWords(0.00001, 'share')).toBe('almost the same');
});

test('a rest of rounding is no step of a calculation', () => {
  const steps = [
    { text: 'Before', value: 100 },
    { text: 'Spending', value: -10 },
    { text: 'Rounding', value: 0.0001 },
    { text: 'Now', value: 90 },
  ];
  expect(worthSaying(steps).map(({ text }) => text)).toEqual(['Before', 'Spending', 'Now']);
});

test('a study goes by its authors and year, anything else by its publisher', () => {
  const short = (title: string) => shortTitle({ title, publisher: 'Eurostat' });
  expect(short('Daniel G. Sullivan, Till M. von Wachter (2009). Job Displacement.')).toBe(
    'Sullivan and von Wachter 2009',
  );
  expect(short('David J. Roelfs et al. (2011). Losing life and livelihood.')).toBe(
    'Roelfs and others 2011',
  );
  expect(short('Jonathan Gruber A B (1994). The Consumption Smoothing Benefits.')).toBe(
    'Gruber 1994',
  );
  expect(short('Estimates of Earnings Losses (2002). Population Studies Center')).toBe(
    'Eurostat 2002',
  );
  expect(short('Labour market transitions - quarterly data (lfsi_long_q)')).toBe('Eurostat');
});

test('resentment is said as on the screen, and its parts finely enough to add up', () => {
  expect(sayValue(0.849, 'index', 'resentment')).toBe('85%');
  const parts = [0.639, 0.124, 0.061, 0.025];
  const [start, ...changes] = [
    sayStart(parts[0]!, 'index', 'resentment'),
    ...parts.slice(1).map(part => sayChange(part, 'index', 'resentment')),
  ];
  expect([start, ...changes]).toEqual(['63.9%', '+12.4', '+6.1', '+2.5']);
  expect(Math.round(63.9 + 12.4 + 6.1 + 2.5)).toBe(85);
});
