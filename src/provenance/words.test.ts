import { expect, test } from 'vitest';
import { emptyScenario, type CheckRecord } from '../contract';
import {
  amountWords,
  changeWords,
  checkWords,
  inOurUnit,
  mainCheck,
  shortSteps,
  sayChange,
  sayStart,
  sayValue,
  shortTitle,
  webAddress,
  whenOf,
  worthSaying,
} from './words';

const check = (over: Partial<CheckRecord>): CheckRecord => ({
  check: 'second_source',
  result: 'agrees',
  checkedBy: '',
  checkedOn: '2026-12-28',
  note: '',
  ...over,
});

test('a check says what was found, and a difference is never hidden', () => {
  expect(checkWords(check({ differencePct: 0.4 })).text).toBe('Second source agrees within 0.4%');
  const inPoints = check({ differencePct: 0.4, note: 'Difference in percentage points.' });
  expect(checkWords(inPoints).text).toBe('Second source agrees within 0.4 percentage points');
  expect(checkWords(check({ differencePct: 0 })).text).toBe('Second source agrees exactly');
  // Labour cost for each worker against pay, for example: allowed, and still not the same.
  expect(checkWords(check({ differencePct: 25.6 }))).toEqual({
    good: false,
    text: 'Differs from a second source by 25.6%, within what this check allows',
  });
  expect(checkWords(check({ result: 'differs_open', differencePct: -7 }))).toEqual({
    good: false,
    text: 'Differs from a second source by 7%, reason not found',
  });
  expect(mainCheck([]).good).toBe(false);
  expect(mainCheck([check({ check: 'range' }), check({ result: 'no_second_source' })]).text).toBe(
    'No second source found',
  );
  const none = check({ result: 'no_second_source' });
  expect(mainCheck([none, check({ differencePct: 0 })]).text).toBe('Second source agrees exactly');
  expect(mainCheck([none, check({ result: 'differs_open', differencePct: 7 })]).text).toBe(
    'Differs from a second source by 7%, reason not found',
  );
});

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

test('a second value is said in our unit', () => {
  expect(inOurUnit(0.5407, 54.07, 0)).toBeCloseTo(0.5407);
  expect(inOurUnit(0.337, 33.7, 0)).toBeCloseTo(0.337);
  expect(inOurUnit(5.12e12, 5.13e12, 0.2)).toBe(5.13e12);
  // Ten times as much and called a difference stays what it is.
  expect(inOurUnit(0.02, 0.2, 900)).toBe(0.2);
});

test('a large difference says why in one plain line, where that is known', () => {
  const secondSource = { id: 'ilostat_earnings' } as NonNullable<CheckRecord['secondSource']>;
  const far = check({ result: 'differs_explained', differencePct: 93.8, secondSource });
  expect(checkWords(far, 'average_pay').text).toMatch(
    /^Differs from a second source by 93.8%: it is a survey that can leave out informal work/,
  );
  expect(checkWords(far).text).toBe('Differs from a second source by 93.8%, for a known reason');
});

test('resentment is said as on the screen, and its parts finely enough to add up', () => {
  expect(sayValue(0.849, 'index', 'resentment')).toBe('85 of 100');
  const parts = [0.639, 0.124, 0.061, 0.025];
  const [start, ...changes] = [
    sayStart(parts[0]!, 'index', 'resentment'),
    ...parts.slice(1).map(part => sayChange(part, 'index', 'resentment')),
  ];
  expect([start, ...changes]).toEqual(['63.9', '+12.4', '+6.1', '+2.5']);
  expect(Math.round(63.9 + 12.4 + 6.1 + 2.5)).toBe(85);
});

test('it says who read or worked out a number again, and hides no difference', () => {
  const again = check({ check: 'recalculated', result: 'agrees' });
  expect(mainCheck([check({ check: 'range' }), again]).text).toBe(
    'Worked out again by someone else: the same',
  );
  expect(checkWords(check({ check: 'source_reread', own: true })).text).toBe(
    'Read again at the source: the same',
  );
  const open = { result: 'differs_open', differencePct: 7 } as const;
  expect(mainCheck([check({}), check({ ...open, check: 'recalculated' })])).toEqual({
    good: false,
    text: 'Worked out again by someone else: differs by 7%, reason not found',
  });
  expect(mainCheck([check({}), check(open)])).toEqual({
    good: false,
    text: 'One source agrees, another differs, reason not found',
  });
  expect(mainCheck([check({ check: 'range', result: 'differs_open' })]).text).toBe(
    'Looks unusual, reason not found',
  );
});
