/** Limits on our guesses, held for every country. */
import { expect, test } from 'vitest';
import { tablesOfModel } from './rows';

const facts = tablesOfModel().facts.map(({ cells }) => cells);
const all = new Map(
  facts
    .filter(({ category }) => category === '')
    .map(({ iso3, indicator, value, method_id: method }) => [
      `${iso3}|${indicator}`,
      { value: Number(value), method },
    ]),
);
const isos = [...new Set([...all.keys()].map(k => k.split('|')[0] ?? ''))].filter(i => i !== 'WLD');

test('a guessed tax total is never more than all the state takes in, published or guessed', () => {
  const over: string[] = [];
  for (const iso of isos) {
    const tax = all.get(iso + '|tax_revenue');
    const spend = all.get(iso + '|government_spending');
    const balance = all.get(iso + '|government_balance');
    if (tax?.method !== 'm_fill_median' || !spend) {
      continue;
    }
    const income = spend.value + (balance?.value ?? 0);
    if (income > 0 && tax.value > income * 1.0001) {
      over.push(iso);
    }
  }
  expect(over).toEqual([]);
});

// Countries whose published parts alone don't add up, with the reason (none guessed to correct them).
const PARTS_LISTED: Record<string, string> = {
  SSD: 'Published imports are 225% of GDP (UN, 2015, against an old GDP); the guesses would need a factor of 3. Medians kept; the import figure is on the list for later',
  MNP: 'Published parts leave far more than the guessed medians make (factor 1.7, above 1.5): medians kept',
  NRU: 'Published parts leave far more than the guessed medians make (factor 1.8, above 1.5): medians kept',
  VIR: 'Published parts leave far less than the guessed medians make (factor 0.33, below 0.5): medians kept',
};

test('the parts of GDP add up to 90 to 110% wherever one of them is guessed, and no guessed part is 0', () => {
  const off: string[] = [];
  for (const iso of isos) {
    const parts = [
      'household_consumption',
      'government_consumption',
      'investment',
      'exports',
      'imports',
    ].map(i => all.get(iso + '|' + i));
    if (parts.some(p => !p) || !parts.some(p => p?.method === 'm_fill_median')) {
      continue;
    }
    const [c, g, inv, x, m] = parts.map(p => p?.value ?? 0);
    const sum = (c ?? 0) + (g ?? 0) + (inv ?? 0) + (x ?? 0) - (m ?? 0);
    parts.forEach((p, k) => {
      if (p?.method === 'm_fill_median' && !(p.value > 0)) {
        off.push(iso + ' part ' + String(k) + ' is 0');
      }
    });
    if ((sum < 0.9 || sum > 1.1) && !(iso in PARTS_LISTED)) {
      off.push(iso + ' ' + sum.toFixed(2));
    }
  }
  expect(off).toEqual([]);
});

test('investment and household consumption are above 0 in every country', () => {
  const zero = isos.filter(iso =>
    ['investment', 'household_consumption'].some(i => {
      const r = all.get(iso + '|' + i);
      return r !== undefined && !(r.value > 0);
    }),
  );
  expect(zero).toEqual([]);
});

// The tax share never falls from one tenth to the next by more than 2%, unless the published fifths
// themselves fall (then the country is listed here with the reason).
const PUBLISHED_FALL: Record<string, string> = {
  NLD: 'OECD DNA: the poorest fifth pays 7.4% of the income tax, the second fifth 4.9%',
  SWE: 'OECD DNA: the poorest fifth pays 9.0% of the income tax, the second fifth 9.2%, nearly the same for far less income',
};

const shares = new Map<string, number[]>();
for (const { iso3 = '', indicator, category = '', value } of facts) {
  if (indicator === 'tax_share_by_band' && /^d\d+$/.test(category)) {
    const own = shares.get(iso3) ?? new Array<number>(10).fill(Number.NaN);
    own[Number(category.slice(1)) - 1] = Number(value);
    shares.set(iso3, own);
  }
}

test('the tax share of a richer tenth is never more than 2% below the one before', () => {
  const falls: string[] = [];
  for (const [iso, v] of shares) {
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
