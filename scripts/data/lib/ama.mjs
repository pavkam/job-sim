// The UN Statistics Division's National Accounts Main Aggregates (AMA): GDP, its parts and value added by group of
// ISIC sections, at current prices in US dollars, for every country and the world, 1970 to the newest year.
// Downloads go to data/raw/economy_ama (not in Git). They are parsed, never executed. With RESUME=1 files already there are reused.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { readXlsx } from './office.mjs';

const RAW = 'data/raw/economy_ama';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';

/** A file of the UN or the World Bank in data/raw/economy_ama, downloaded unless RESUME=1 and it is there. */
export function download(url, name) {
  mkdirSync(RAW, { recursive: true });
  const path = RAW + '/' + name;
  if (!process.env.RESUME || !existsSync(path)) {
    execFileSync('curl', ['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', path, url]);
  }
  return path;
}

/** The rows of the AMA table that are read, by their name in it. */
export const AMA_ITEMS = {
  'Household consumption expenditure (including Non-profit institutions serving households)': 'household_consumption',
  'General government final consumption expenditure': 'government_consumption',
  'Gross fixed capital formation (including Acquisitions less disposals of valuables)': 'investment',
  'Exports of goods and services': 'exports',
  'Imports of goods and services': 'imports',
  'Gross Domestic Product (GDP)': 'gdp',
  'Agriculture, hunting, forestry, fishing (ISIC A-B)': 'va_agri',
  'Mining, Manufacturing, Utilities (ISIC C-E)': 'va_mining_mfg_utilities',
  'Manufacturing (ISIC D)': 'va_manufacturing',
  'Construction (ISIC F)': 'va_construction',
  'Wholesale, retail trade, restaurants and hotels (ISIC G-H)': 'va_trade_hotels',
  'Transport, storage and communication (ISIC I)': 'va_transport_comms',
  'Other Activities (ISIC J-P)': 'va_other',
  'Total Value Added': 'va_total',
};

/** name or M49 code -> { name, years: year -> item -> value } */
function table(path) {
  const rows = readXlsx(path);
  const head = rows.findIndex(r => r.includes('IndicatorName'));
  const years = rows[head].slice(3).map(Number);
  const out = new Map();
  for (const r of rows.slice(head + 1)) {
    const item = AMA_ITEMS[r[2]];
    if (!item) {
      continue;
    }
    const key = r[0] || r[1];
    if (!out.has(key)) {
      out.set(key, { name: r[1], years: new Map() });
    }
    years.forEach((y, i) => {
      const v = r[3 + i];
      if (v !== '' && v !== undefined && Number.isFinite(Number(v))) {
        const at = out.get(key).years;
        if (!at.has(y)) {
          at.set(y, {});
        }
        at.get(y)[item] = Number(v);
      }
    });
  }
  return out;
}

/** M49 codes to ISO alpha-3, from the UN's own list. Kosovo has no ISO code; the World Bank calls it XKX.
 * Of Tanzania the UN gives the mainland and Zanzibar apart: the mainland, 97 of 100 people, stands for the whole, as at the World Bank. */
function isoCodes() {
  const page = readFileSync(download('https://unstats.un.org/unsd/methodology/m49/overview/', 'm49_overview.html'), 'utf8');
  const start = page.indexOf('id = "downloadTableEN"');
  const english = page.slice(start, page.indexOf('</table>', start));
  const iso = new Map([['412', 'XKX'], ['835', 'TZA']]);
  for (const tr of english.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
    const cells = [...tr[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map(c => c[1].trim());
    if (/^\d{3}$/.test(cells[9] ?? '') && /^[A-Z]{3}$/.test(cells[11] ?? '')) {
      iso.set(String(Number(cells[9])), cells[11]);
    }
  }
  if (iso.size < 240) {
    throw new Error('M49 list too short: ' + iso.size);
  }
  return iso;
}

/** ISO alpha-3 (WLD for the world) -> { name, years: year -> item -> value in US dollars } */
export function readAma() {
  const countries = table(download('https://unstats.un.org/unsd/amaapi/api/file/2', 'ama_current_usd.xlsx'));
  const regions = table(download('https://unstats.un.org/unsd/amaapi/api/file/3', 'ama_regions_usd.xlsx'));
  const iso = isoCodes();
  const out = new Map();
  for (const [code, entry] of countries) {
    const k = iso.get(String(Number(code)));
    if (k) {
      out.set(k, entry);
    }
  }
  const world = [...regions.values()].find(e => e.name === 'World');
  if (world) {
    out.set('WLD', world);
  }
  return out;
}
