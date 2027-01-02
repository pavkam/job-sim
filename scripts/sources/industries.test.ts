import { divideSection, readSections, sum } from '../data/lib/industry-accounts.mjs';
import { test, expect } from 'vitest';
import { withinSection, flagFor } from '../data/lib/within-section.mjs';

test('reserve multiple estimates and distribute the remainder without changing the section', () => {
  const rows = [
    { key: 'a', share: 0.03 },
    { key: 'b', share: 0.07 },
    { key: 'c', share: 0, estimate: 0.011 },
    { key: 'd', share: 0, estimate: 0.009 },
  ];
  const { total, left, shares } = withinSection(rows);
  expect(total).toBe(0.1);
  expect(left).toBe(0.08);
  expect(Object.fromEntries(shares)).toEqual({ a: 0.024, b: 0.056, c: 0.011, d: 0.009 });
  expect(withinSection(rows.toReversed()).shares).toEqual(shares);
  expect(() =>
    withinSection([
      { key: 'a', share: 0.03 },
      { key: 'b', share: 0, estimate: 0.03 },
    ]),
  ).toThrow();
  expect(() =>
    withinSection([
      { key: 'a', share: 0.03 },
      { key: 'b', share: 0 },
    ]),
  ).toThrow();
});
test('a zero, a missing division and an unreliable blank are different survey results', () => {
  expect(() => flagFor([{ value: '0', status: 'U' }])).toThrow();
  expect(flagFor([])).toBe('absent');
  expect(flagFor([{ value: '', status: 'U' }])).toBe('unreliable');
});

test('an industry loss survives, and a missing line cannot masquerade as an observation', () => {
  const loss = { line: 'D', categories: ['utilities'], share: -0.01406 };
  expect(divideSection(loss, () => 1)).toMatchObject([{ estimated: false, value: -0.01406 }]);
  expect(
    divideSection(
      { line: 'A absent', categories: ['agri'], share: 0, missing: true, high: 0.91 },
      () => 1,
    ),
  ).toMatchObject([{ estimated: true, value: 0, high: 0.91 }]);
});
test('Malta retains its water figure whatever the split of the undisclosed remainder', () => {
  const both = {
    line: 'B+C+D+E less C',
    categories: ['mining', 'utilities'],
    floor: 0.00482,
    share: 0.01325,
  };
  const rows = divideSection(both, k => (k === 'mining' ? 3 : 1));
  expect(rows[0]?.value).toBeCloseTo((0.01325 - 0.00482) * 0.75, 12);
  expect(rows[0]?.high).toBeCloseTo(0.00843, 12);
  expect(rows[1]?.low).toBe(0.00482);
  expect(sum(rows.map(r => r.value))).toBeCloseTo(0.01325, 12);
  expect(() => divideSection({ ...both, share: 0.004 }, () => 1)).toThrow();
});
test('UNIDO assigns food only a share of manufacturing inside a line including mines', () => {
  const items = ['mining', 'mfg_food', 'mfg_light', 'mfg_metal', 'mfg_elec_veh', 'mfg_process'];
  const pieces = divideSection({ categories: items, line: 'C', share: 0.12 }, () => 1, 0.3);
  expect(pieces[0]?.value).toBeCloseTo(0.02, 12);
  expect(pieces[1]?.value).toBeCloseTo(0.03, 12);
  expect(sum(pieces.map(p => p.value))).toBeCloseTo(0.12, 12);
});
test('Vanuatu keeps the whole of O apart from P through T and rejects a lost footnote', () => {
  const amounts = {
    A: 41185,
    B: 536,
    C: 6262,
    D: 2438,
    F: 6327,
    G: 24884,
    H: 5124,
    I: 3926,
    J: 6683,
    K: 7220,
    L: 6827,
    M: 10081,
    O: 20706,
    P: 2348,
    'B.1g': 144547,
    'B.1*g': 154671,
  };
  const foot: Record<string, string> = {
    D: 'Water supply',
    M: 'Administrative',
    P: 'Human health and Private households',
  };
  const entries = Object.fromEntries(
    Object.entries(amounts).map(([k, value]) => [k, { value, notes: [foot[k] ?? ''] }]),
  );
  const { parts, total } = readSections('VUT', entries);
  expect(total).toBeCloseTo(144547 / 154671, 12);
  expect(parts.find(p => p.line === 'O')).toMatchObject({
    categories: ['public_admin'],
    share: 20706 / 154671,
  });
  expect(parts.find(p => p.line === 'P')?.categories).toEqual([
    'education',
    'health',
    'social_care',
    'arts_sport',
    'personal_household',
  ]);
  expect(() => readSections('VUT', { ...entries, P: { value: 2348, notes: [] } })).toThrow(/P/);
});
