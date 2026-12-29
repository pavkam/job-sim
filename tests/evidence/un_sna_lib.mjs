// Reads the UN national accounts Excel file (GDP and its breakdown at current prices in US dollars) without running anything in it.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseCsv } from './lib.mjs';

export function loadUn(file) {
  const unzip = name =>
    execFileSync('unzip', ['-p', file, name], { maxBuffer: 1 << 30 }).toString('utf8');
  const decode = s =>
    s
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/&amp;/g, '&');
  const strings = [...unzip('xl/sharedStrings.xml').matchAll(/<si>(.*?)<\/si>/gs)].map(m =>
    decode([...m[1].matchAll(/<t[^>]*>(.*?)<\/t>/gs)].map(t => t[1]).join('')),
  );
  const sheet = unzip('xl/worksheets/sheet1.xml');
  const colYear = {};
  let indCol = 'C'; // the column that holds the indicator name; file 1 (national currency) has a currency column before it
  const un = {}; // name -> indicator -> year -> value
  for (const row of sheet.matchAll(/<row r="(\d+)"[^>]*>(.*?)<\/row>/gs)) {
    const cells = {};
    for (const c of row[2].matchAll(
      /<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>(?:<v>(.*?)<\/v>)?<\/c>)/gs,
    )) {
      if (c[3] === undefined) {
        continue;
      }
      cells[c[1]] = /t="s"/.test(c[2]) ? strings[Number(c[3])] : Number(c[3]);
    }
    if (row[1] === '3') {
      indCol = Object.keys(cells).find(c => cells[c] === 'IndicatorName') ?? 'C';
      for (const [col, v] of Object.entries(cells)) {
        if (typeof v === 'number') {
          colYear[col] = v;
        }
      }
      continue;
    }
    if (typeof cells.A !== 'number' || !cells.B || !cells[indCol]) {
      continue;
    }
    const byInd = (un[cells.B] ||= {});
    const byYear = (byInd[cells[indCol]] ||= {});
    for (const [col, y] of Object.entries(colYear)) {
      if (typeof cells[col] === 'number') {
        byYear[y] = cells[col];
      }
    }
  }
  const countries = parseCsv(readFileSync('data/taxonomy/countries.csv', 'utf8'));
  const alias = {
    "Côte d'Ivoire": 'CIV',
    Czechia: 'CZE',
    Türkiye: 'TUR',
    'United States': 'USA',
    'Russian Federation': 'RUS',
    'Viet Nam': 'VNM',
    'Iran (Islamic Republic of)': 'IRN',
    'Republic of Korea': 'KOR',
    "Dem. People's Rep. of Korea": 'PRK',
    "Lao People's Democratic Republic": 'LAO',
    'Syrian Arab Republic': 'SYR',
    'Bolivia (Plurinational State of)': 'BOL',
    'Venezuela (Bolivarian Republic of)': 'VEN',
    'United Republic of Tanzania': 'TZA',
    'Republic of Moldova': 'MDA',
    'D.R. of the Congo': 'COD',
    Congo: 'COG',
    'China, Hong Kong SAR': 'HKG',
    'China, Macao SAR': 'MAC',
    'State of Palestine': 'PSE',
    Kyrgyzstan: 'KGZ',
    'Brunei Darussalam': 'BRN',
    'Micronesia (FS of)': 'FSM',
    'Cabo Verde': 'CPV',
    Eswatini: 'SWZ',
    'North Macedonia': 'MKD',
    Gambia: 'GMB',
    Bahamas: 'BHS',
    Yemen: 'YEM',
    Egypt: 'EGY',
    Slovakia: 'SVK',
    'Timor-Leste': 'TLS',
    'Sao Tome and Principe': 'STP',
    'Saint Kitts and Nevis': 'KNA',
    'Saint Lucia': 'LCA',
    'Saint Vincent and the Grenadines': 'VCT',
  };
  const norm = s => s.toLowerCase().replace(/[^a-z]/g, '');
  const byName = new Map(countries.map(c => [norm(c.name), c.iso3]));
  const iso = {};
  const unmatched = [];
  for (const name of Object.keys(un)) {
    const code = alias[name] ?? byName.get(norm(name));
    if (code) {
      iso[code] = name;
    } else {
      unmatched.push(name);
    }
  }

  return { un, iso, unmatched };
}
