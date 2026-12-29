import { readFileSync, readdirSync } from 'node:fs';
import { expect, test } from 'vitest';

// Lead, task 385: two limits on guesses, held for every country.
interface Row {
  value: number;
  method: string;
}
function facts(): Map<string, Row> {
  const out = new Map<string, Row>();
  for (const f of readdirSync('data/facts').filter((x) => /^economy.*\.csv$/.test(x))) {
    for (const line of readFileSync('data/facts/' + f, 'utf8').split('\n').slice(1)) {
      const c = [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) => (m[1] ?? '').replace(/^"|"$/g, ''));
      if (c[2] === '' && c[0]) {
        out.set(c[0] + '|' + (c[1] ?? ''), { value: Number(c[3]), method: c[9] ?? '' });
      }
    }
  }
  return out;
}
const all = facts();
const isos = [...new Set([...all.keys()].map((k) => k.split('|')[0] ?? ''))].filter((i) => i !== 'WLD');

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
    const parts = ['household_consumption', 'government_consumption', 'investment', 'exports', 'imports'].map((i) => all.get(iso + '|' + i));
    if (parts.some((p) => !p) || !parts.some((p) => p?.method === 'm_fill_median')) {
      continue;
    }
    const [c, g, inv, x, m] = parts.map((p) => p?.value ?? 0);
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
  const zero = isos.filter((iso) => ['investment', 'household_consumption'].some((i) => {
    const r = all.get(iso + '|' + i);
    return r !== undefined && !(r.value > 0);
  }));
  expect(zero).toEqual([]);
});
