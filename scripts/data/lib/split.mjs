// A fifth of households given to its two tenths in proportion to their income (lead's decision, task 385, 2026-12-29):
// inside a fifth the same rate, not the same amount. The fifth's own total stays exactly as published.
import { readFileSync } from 'node:fs';

const parse = (l) =>
  [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => (m[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));

/** iso3 -> [income share of d1..d10], from the measured shares (economy_pip), else the filled ones (economy_filled). */
export function incomeShares() {
  const out = new Map();
  for (const f of ['economy_pip.csv', 'economy_filled.csv']) {
    let text;
    try {
      text = readFileSync('data/facts/' + f, 'utf8');
    } catch {
      continue;
    }
    const seen = new Map();
    for (const l of text.split('\n').slice(1)) {
      const c = parse(l);
      if (c[1] === 'income_share_by_band' && /^d([1-9]|10)$/.test(c[2] ?? '')) {
        (seen.get(c[0]) ?? seen.set(c[0], new Array(10).fill(undefined)).get(c[0]))[Number(c[2].slice(1)) - 1] = Number(c[3]);
      }
    }
    for (const [iso, v] of seen) {
      if (!out.has(iso) && v.every((x) => Number.isFinite(x))) {
        out.set(iso, v);
      }
    }
  }
  return out;
}

/** The two tenths' parts of fifth k (1..5) holding `value`; halves when the country has no income shares. */
export function splitFifth(shares, iso, k, value) {
  const inc = shares.get(iso);
  const a = inc?.[2 * k - 2];
  const b = inc?.[2 * k - 1];
  if (a === undefined || b === undefined || !(a + b > 0)) {
    return { parts: [value / 2, value / 2], byIncome: false };
  }
  return { parts: [(value * a) / (a + b), (value * b) / (a + b)], byIncome: true };
}
