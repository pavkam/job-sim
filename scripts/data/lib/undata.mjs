// The accounts that countries report to the UN: value added by section of ISIC rev. 4 (UNdata, National Accounts Official Country
// Data, Table 2.4). One download a year. Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { curl } from './download.mjs';

const RAW = 'data/raw/undata';
const UA = 'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0';
const PAGE = 'https://data.un.org/Data.aspx?d=SNA';
const FILE = 'https://data.un.org/legacy/Handlers/DownloadHandler.ashx?DataMartId=SNA&Format=csv&DataFilter=group_code:204;fiscal_year:';
const FROM = 2015;
const TO = 2025;

/** Names that the UN writes in another way here than in its list of countries. */
const ALSO = { 'Cabo Verde': 'CPV', Czechia: 'CZE', Eswatini: 'SWZ', 'Faroe Islands': 'FRO', 'Viet Nam': 'VNM', 'Tanzania - Mainland': 'TZA', 'China, Hong Kong Special Administrative Region': 'HKG', 'China, Macao Special Administrative Region': 'MAC', Curaçao: 'CUW', 'Sint Maarten': 'SXM', Türkiye: 'TUR', 'State of Palestine': 'PSE', Kosovo: 'XKX', 'United Kingdom': 'GBR', Netherlands: 'NLD', "Côte d'Ivoire": 'CIV', "Lao People's Democratic Republic": 'LAO', 'Republic of Moldova': 'MDA' };
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&#39;|\u2019/g, "'").replace(/\(.*?\)/g, '').replace(/^the /i, '').toLowerCase().trim();

/** From a country's name, as the UN writes it, to its iso3. `listOfCountries` holds pairs of name and code. */
export function codesByName(listOfCountries) {
  const iso = new Map(listOfCountries.map(([name, code]) => [plain(name), code]));
  Object.entries(ALSO).forEach(([name, code]) => iso.set(plain(name), code));
  return (name) => iso.get(plain(name));
}

/** iso3 -> list of { year, series, is: code -> value in the country's money }, the newest first and, in a year, the newest series first. */
export function readAccounts(listOfCountries) {
  mkdirSync(RAW, { recursive: true });
  const codeOf = codesByName(listOfCountries);
  const found = new Map();
  const unknown = new Set();
  for (let year = FROM; year <= TO; year += 1) {
    const path = RAW + '/table24_' + year + '.zip';
    if (process.env.RESUME !== '1' || !existsSync(path)) {
      curl(['-g', '-s', '-f', '-L', '-m', '200', '--retry', '3', '-A', UA, '-e', PAGE, '-o', path, FILE + year]);
    }
    const text = execFileSync('unzip', ['-p', path], { encoding: 'utf8', maxBuffer: 1e9 });
    for (const line of text.split('\n').slice(1)) {
      const c = [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1]);
      if (c.length < 11) {
        continue;
      }
      const code = codeOf(c[0]);
      if (!code) {
        unknown.add(c[0]);
        continue;
      }
      const key = code + '|' + c[5] + '|' + c[6];
      const entry = found.get(key) ?? found.set(key, { iso3: code, year: Number(c[5]), series: Number(c[6]), is: {} }).get(key);
      entry.is[c[4] || c[3]] = Number(c[10]);
    }
  }
  const out = new Map();
  for (const e of [...found.values()].sort((a, b) => b.year - a.year || b.series - a.series)) {
    (out.get(e.iso3) ?? out.set(e.iso3, []).get(e.iso3)).push(e);
  }
  return { accounts: out, unknown: [...unknown] };
}
