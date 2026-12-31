// Shared helpers for the second reading: a CSV reader of our own and the check rows.
import { existsSync, mkdirSync } from 'node:fs';
import { curl } from '../lib/download.mjs';
import { readFileSync, writeFileSync } from '../lib/tables.mjs';

export { save } from '../lib/tables.mjs';

export const UA = 'Mozilla/5.0 (compatible; data-check/1.0)';
export const TODAY = new Date().toISOString().slice(0, 10);

/** RFC 4180 CSV: quotes, doubled quotes, commas and newlines inside quotes. */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {quoted = false;}
      } else {cell += c;}
    } else if (c === '"') {quoted = true;}
    else if (c === ',') {
      row.push(cell);
      cell = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') {i++;}
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {cell += c;}
  }
  if (cell !== '' || row.length) {
    row.push(cell);
    rows.push(row);
  }
  const [head, ...body] = rows.filter(r => r.length > 1 || r[0] !== '');
  return body.map(r => Object.fromEntries(head.map((h, k) => [h, r[k] ?? ''])));
}

export const readCsv = path => parseCsv(readFileSync(path, 'utf8'));

/** Downloads once into data/raw/again (not in Git); curl with a generic User-Agent. */
export function download(url, name, headers = []) {
  mkdirSync('data/raw/again', { recursive: true });
  const path = 'data/raw/again/' + name;
  if (!existsSync(path)) {
    curl(['-sSf', '-A', UA, '-m', '600', ...headers.flatMap((h) => ['-H', h]), '-o', path, url]);
  }
  return path;
}

const esc = v => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};

export const COLUMNS = [
  'iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value',
  'difference_pct', 'result', 'checked_by', 'checked_on', 'note',
];

export function writeChecks(path, rows) {
  const lines = [COLUMNS.join(','), ...rows.map(r => COLUMNS.map(c => esc(r[c])).join(','))];
  writeFileSync(path, lines.join('\n') + '\n');
}

/** Relative difference of ours against the second reading, in percent. */
export const diffPct = (ours, second) =>
  second === 0 ? (ours === 0 ? 0 : Infinity) : ((ours - second) / Math.abs(second)) * 100;

/** Agrees up to 0.5% or up to the rounding of the number as written. */
export function agrees(oursText, second) {
  const ours = Number(oursText);
  if (Math.abs(diffPct(ours, second)) <= 0.5) {return true;}
  const decimals = (oursText.split('.')[1] ?? '').replace(/e.*/i, '').length;
  return Math.abs(ours - second) <= 0.5 * 10 ** -decimals + 1e-12;
}

/**
 * One row per country and indicator when all its categories agree, single rows for the others.
 * items: { fact, second, explain? } where fact is the facts row and second the number read again (or null).
 */
export function summarise(items, { source, by, what }) {
  const groups = new Map();
  for (const it of items) {
    const key = it.fact.iso3 + '|' + it.fact.indicator;
    if (!groups.has(key)) {groups.set(key, []);}
    groups.get(key).push(it);
  }
  const out = [];
  for (const list of groups.values()) {
    const bad = list.filter(it => it.second === null || it.explain || !agrees(it.fact.value, it.second));
    const good = list.filter(it => !bad.includes(it));
    if (good.length) {
      const largest = Math.max(...good.map(it => Math.abs(diffPct(Number(it.fact.value), it.second))));
      const all = good.length === list.length;
      out.push({
        iso3: list[0].fact.iso3, indicator: list[0].fact.indicator, category: all ? '' : good.map(it => it.fact.category).join(' '),
        check: 'source_reread', second_source_id: source, second_value: good.length === 1 ? good[0].second : '',
        difference_pct: largest.toFixed(3), result: 'agrees', checked_by: by, checked_on: TODAY,
        note: `${good.length} number${good.length > 1 ? 's' : ''} read again (${what}); largest difference ${largest.toFixed(3)}%`,
      });
    }
    for (const it of bad) {
      out.push({
        iso3: it.fact.iso3, indicator: it.fact.indicator, category: it.fact.category, check: 'source_reread',
        second_source_id: source, second_value: it.second ?? '',
        difference_pct: it.second === null ? '' : diffPct(Number(it.fact.value), it.second).toFixed(3),
        result: it.explain ? 'differs_explained' : 'differs_open', checked_by: by, checked_on: TODAY,
        note: it.explain ?? (it.second === null ? 'Not found at the source on reading again' : `ours ${it.fact.value}, read again ${it.second}`),
      });
    }
  }
  return out;
}
