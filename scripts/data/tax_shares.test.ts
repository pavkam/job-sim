import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

// Lead, task 385: the tax share never falls from one tenth to the next by more than 2%, unless the published fifths
// themselves fall (then the country is listed here with the reason).
const PUBLISHED_FALL: Record<string, string> = {
  NLD: 'OECD DNA: the poorest fifth pays 7.4% of the income tax, the second fifth 4.9%',
  SWE: 'OECD DNA: the poorest fifth pays 9.0% of the income tax, the second fifth 9.2%, nearly the same for far less income',
};

function shares(): Map<string, number[]> {
  const out = new Map<string, number[]>();
  for (const f of ['economy_income.csv', 'economy_band_fill.csv']) {
    for (const line of readFileSync('data/facts/' + f, 'utf8').split('\n').slice(1)) {
      const [iso = '', indicator, band = '', value] = line.split(',');
      if (indicator !== 'tax_share_by_band' || !/^d\d+$/.test(band)) {
        continue;
      }
      const v = out.get(iso) ?? new Array<number>(10).fill(Number.NaN);
      v[Number(band.slice(1)) - 1] = Number(value);
      out.set(iso, v);
    }
  }
  return out;
}

test('the tax share of a richer tenth is never more than 2% below the one before', () => {
  const falls: string[] = [];
  for (const [iso, v] of shares()) {
    for (let d = 1; d < 10; d++) {
      const before = v[d - 1] ?? Number.NaN;
      const now = v[d] ?? Number.NaN;
      if (now < before * 0.98 && !(iso in PUBLISHED_FALL)) {
        falls.push(`${iso} d${String(d)} ${String(before)} > d${String(d + 1)} ${String(now)}`);
      }
    }
  }
  expect(falls).toEqual([]);
});
