// The UN Statistics Division's National Accounts Estimates of Main Aggregates: GDP, its parts and value added by group of
// ISIC sections, at current prices, for every country, 1970 to the newest year. Read from UNdata (data.un.org), whose terms
// let its data be "copied freely, duplicated and further distributed" with UNdata named as the source.
// Downloads go to data/raw/economy_ama (not in Git). They are parsed, never executed. With RESUME=1 files already there are reused.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { parseLine, readTable } from './csv.mjs';
import { curl } from './download.mjs';

const RAW = 'data/raw/economy_ama';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';

/** A file of the UN or the World Bank in data/raw/economy_ama, downloaded unless RESUME=1 and it is there. */
export function download(url, name) {
  mkdirSync(RAW, { recursive: true });
  const path = RAW + '/' + name;
  if (!process.env.RESUME || !existsSync(path)) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, '-o', path, url]);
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

/** Names that UNdata writes another way than data/taxonomy/countries.csv. Of Tanzania the UN gives the mainland and Zanzibar
 * apart: the mainland, 97 of 100 people, stands for the whole, as at the World Bank. */
const NAMES = {
  'Bolivia (Plurinational State of)': 'BOL',
  'Cabo Verde': 'CPV',
  'China (mainland)': 'CHN',
  'China, Hong Kong SAR': 'HKG',
  'China, Macao Special Administrative Region': 'MAC',
  Congo: 'COG',
  Czechia: 'CZE',
  "Democratic People's Republic of Korea": 'PRK',
  Gambia: 'GMB',
  'Iran, Islamic Republic of': 'IRN',
  'Kingdom of Eswatini': 'SWZ',
  "Lao People's Democratic Republic": 'LAO',
  'Micronesia (Federated States of)': 'FSM',
  'Republic of Moldova': 'MDA',
  'Republic of North Macedonia': 'MKD',
  'Sao Tome and Principe': 'STP',
  'Sint Maarten (Dutch part)': 'SXM',
  'State of Palestine': 'PSE',
  'Syrian Arab Republic': 'SYR',
  Türkiye: 'TUR',
  'United Kingdom of Great Britain and Northern Ireland': 'GBR',
  'United Republic of Tanzania: Mainland': 'TZA',
  'Venezuela (Bolivarian Republic of)': 'VEN',
  'Viet Nam': 'VNM',
};
/** States that are no more, and Zanzibar. */
const LEFT_OUT = /^(Former |Yemen: Former |United Republic of Tanzania: Zanzibar)/;

/** The tables of UNdata that are read: GDP by type of expenditure, and value added by kind of economic activity. */
const TABLES = [101, 201];
const PAGE = 'https://data.un.org/legacy/Handlers/DownloadHandler.ashx?DataMartId=SNAAMA&Format=csv&DataFilter=';

/** UNdata lists countries only, so the world is their sum (method m_world_of_accounts). Not before 1993: states that are no more are
 * left out, and until then they were a part of the world. */
function world(countries) {
  const years = new Map();
  for (const entry of countries.values()) {
    for (const [year, items] of entry.years) {
      if (year < 1993 || !(items.gdp > 0)) {
        continue;
      }
      const sum = years.get(year) ?? years.set(year, {}).get(year);
      for (const [item, value] of Object.entries(items)) {
        sum[item] = (sum[item] ?? 0) + value;
      }
    }
  }
  return { name: 'World', years };
}

/** ISO alpha-3 (WLD for the world) -> { name, years: year -> item -> value }, in US dollars or with NCU in national currency. */
export function readAma(currency = 'USD') {
  const iso = new Map(readTable('data/taxonomy/countries.csv').map((r) => [r.name, r.iso3]));
  const out = new Map();
  for (const table of TABLES) {
    const zip = download(PAGE + 'grID%3a' + table + '%3bcurrID%3a' + currency + '%3bpcFlag%3a0', 'undata_' + table + '_' + currency + '.zip');
    const lines = execFileSync('unzip', ['-p', zip], { encoding: 'utf8', maxBuffer: 2 ** 27 }).split(/\r?\n/).filter(Boolean);
    const head = parseLine(lines[0].replace(/^\uFEFF/, ''));
    if (head.join() !== 'Country or Area,Year,Item,Value') {
      throw new Error('UNdata table ' + table + ' has other columns: ' + head.join());
    }
    for (const line of lines.slice(1)) {
      const [name, year, label, value] = parseLine(line);
      const item = AMA_ITEMS[label];
      if (!item || value === '' || !Number.isFinite(Number(value)) || LEFT_OUT.test(name)) {
        continue;
      }
      const code = NAMES[name] ?? iso.get(name) ?? (name === 'Kosovo' ? 'XKX' : undefined);
      if (!code) {
        throw new Error('UNdata has a country that we do not know: ' + name);
      }
      const entry = out.get(code) ?? out.set(code, { name, years: new Map() }).get(code);
      const at = entry.years.get(Number(year)) ?? entry.years.set(Number(year), {}).get(Number(year));
      at[item] = Number(value);
    }
  }
  if (out.size < 200) {
    throw new Error('UNdata gives too few countries: ' + out.size);
  }
  out.set('WLD', world(out));
  return out;
}
