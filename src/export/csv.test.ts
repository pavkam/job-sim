import { expect, test } from 'vitest';
import { emptyScenario, METRICS, NODE_IDS } from '../contract';
import type { Run } from '../contract';
import { cell, runCsv } from './csv';

/** Splits one CSV line, minding quotes. */
function split(line: string): string[] {
  const cells: string[] = [];
  let now = '';
  let quoted = false;
  for (let k = 0; k < line.length; k += 1) {
    const char = line[k]!;
    if (char === '"') {
      if (quoted && line[k + 1] === '"') {
        now += '"';
        k += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === ',' && !quoted) {
      cells.push(now);
      now = '';
    } else {
      now += char;
    }
  }
  return [...cells, now];
}

function quiet(): Run {
  const months = 24;
  const flat = (value: number) => new Float64Array(months + 1).fill(value);
  return {
    scenario: emptyScenario('PRT', 2027, 2028),
    months,
    total: 100,
    people: NODE_IDS.map(() => flat(10)),
    flows: [],
    metrics: Object.fromEntries(
      METRICS.map(({ id }) => [id, { values: flat(5), baseline: 5, causes: [] }]),
    ) as unknown as Run['metrics'],
    groups: Object.fromEntries(
      ['farming', 'factory', 'trades', 'services', 'care', 'office', 'knowledge', 'executive'].map(
        id => [id, { pay: flat(20_000) }],
      ),
    ) as unknown as Run['groups'],
    fifths: [0.05, 0.1, 0.15, 0.25, 0.45].map(flat),
    unrest: [{ from: 3, to: 4 }],
    unrestRange: { low: flat(0.01), high: flat(0.05) },
    longOut: flat(0),
    informal: flat(0),
    occupations: [],
    sectors: [],
  };
}

const about = {
  place: 'Portugal',
  shock: '1 in 10 jobs, from 2027 to 2028',
  saved: '2026-12-29',
  dataVersion: 'abc',
  link: 'http://x/#/country/PRT/watch?s=1',
};

test('a header says what it is, then one row a month', () => {
  const lines = runCsv(quiet(), about).split('\r\n');
  expect(lines[0]).toBe('"# If AI Works, a saved run: Portugal"');
  expect(lines.some(line => line.includes('Simulation, not a forecast'))).toBe(true);
  expect(lines.some(line => line.includes('Data version abc'))).toBe(true);
  const head = lines.findIndex(line => line.startsWith('Month,'));
  const columns = split(lines[head]!).length;
  expect(lines.length - head - 2).toBe(25);
  expect(lines[head + 2]!.startsWith('2026-12 (before the shock),')).toBe(true);
  expect(lines.at(-1)!.startsWith('2028-12,')).toBe(true);
  expect(lines.slice(head + 1).every(line => split(line).length === columns)).toBe(true);
  // Unrest stands in months 3 and 4 only.
  const unrest = split(lines[head]!).findIndex(name => name.startsWith('Unrest in this one'));
  expect(lines.slice(head + 2).map(line => split(line)[unrest])).toEqual(
    Array.from({ length: 25 }, (_, m) => (m === 3 || m === 4 ? '1' : '0')),
  );
});

test('cells with commas or quotes are quoted', () => {
  expect(cell('a, b')).toBe('"a, b"');
  expect(cell('say "x"')).toBe('"say ""x"""');
  expect(cell(Number.NaN)).toBe('');
});
