// Helpers for whoever checks the data: CSV reading and World Bank Data360 fetching. Written independently of scripts/data/lib, but for the calls that read and write model/.
import { mkdirSync } from 'node:fs';
import { existsSync, readFileSync, writeFileSync } from '../../scripts/data/lib/tables.mjs';

export { save } from '../../scripts/data/lib/tables.mjs';

export function parseCsv(text) {
  const rows = [];
  let row = [],
    f = '',
    q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          f += '"';
          i++;
        } else {
          q = false;
        }
      } else {
        f += c;
      }
    } else if (c === '"') {
      q = true;
    } else if (c === ',') {
      row.push(f);
      f = '';
    } else if (c === '\n') {
      row.push(f);
      rows.push(row);
      row = [];
      f = '';
    } else if (c !== '\r') {
      f += c;
    }
  }
  if (f || row.length) {
    row.push(f);
    rows.push(row);
  }
  const h = rows.shift();
  return rows.filter(r => r.length > 1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i]])));
}
export const readCsv = p => parseCsv(readFileSync(p, 'utf8'));
export const csvCell = v => {
  v = String(v ?? '');
  return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
};
export function writeCsv(p, cols, rows) {
  writeFileSync(
    p,
    cols.join(',') + '\n' + rows.map(r => cols.map(c => csvCell(r[c])).join(',')).join('\n') + '\n',
  );
}
const UA = 'Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/128.0';
export async function getJson(url, tries = 4) {
  for (let t = 0; t < tries; t++) {
    try {
      const r = await fetch(url, {
        headers: { 'user-agent': UA },
        signal: AbortSignal.timeout(40000),
      });
      if (r.ok) {
        return await r.json();
      }
    } catch (e) {
      console.warn(url.slice(0, 90), String(e).slice(0, 80));
    }
    await new Promise(r => setTimeout(r, 800 * (t + 1)));
  }
  return null;
}
// Data360 WDI series for one country: {year: value}
export async function wdi(indicator, iso3) {
  const cache = '/tmp/evidence-wdi';
  mkdirSync(cache, { recursive: true });
  const f = cache + '/' + indicator + '_' + iso3 + '.json';
  if (existsSync(f)) {
    return JSON.parse(readFileSync(f, 'utf8'));
  }
  const j = await getJson(
    'https://data360api.worldbank.org/data360/data?DATABASE_ID=WB_WDI&INDICATOR=WB_WDI_' +
      indicator.replace(/\./g, '_') +
      '&REF_AREA=' +
      iso3,
  );
  if (!j) {
    return null;
  }
  const out = {};
  for (const o of j.value ?? []) {
    if (
      o.SEX === '_T' &&
      o.URBANISATION === '_T' &&
      (o.AGE === '_T' || /^SP\.POP\./.test(indicator))
    ) {
      out[o.TIME_PERIOD] = Number(o.OBS_VALUE);
    }
  }
  writeFileSync(f, JSON.stringify(out));
  return out;
}
export async function getText(url, tries = 4) {
  for (let t = 0; t < tries; t++) {
    try {
      const r = await fetch(url, {
        headers: { 'user-agent': UA },
        signal: AbortSignal.timeout(90000),
      });
      if (r.ok) {
        return await r.text();
      }
    } catch (e) {
      console.warn(url.slice(0, 90), String(e).slice(0, 80));
    }
    await new Promise(r => setTimeout(r, 800 * (t + 1)));
  }
  return '';
}
export async function pool(items, n, fn) {
  const res = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) {
        const k = i++;
        res[k] = await fn(items[k], k);
      }
    }),
  );
  return res;
}
