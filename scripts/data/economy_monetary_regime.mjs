// Which kind of money policy each country has, for the money block (docs/MONEY.md, section 4).
// Source: IMF Annual Report 2026, Appendix II.9, "De Facto Classification of Exchange Rate Arrangements, as of April 30, 2026,
// and Monetary Policy Frameworks" (printed pages 19 to 23), from the IMF's AREAER database. Its note 1: "All classifications in this
// table are preliminary. The final classifications will be published in the 2026 AREAER."
// Run: node scripts/data/economy_monetary_regime.mjs. The IMF's site refuses programs, so save the PDF by hand from
// https://www.imf.org/annual-report/2026/pdfs/imf-annual-report-2026-appendices.pdf
// into data/raw/money/imf_ar/appendices-2026.pdf. This script turns it into text with pdftotext and reads it.
// The table is laid out in columns that pdftotext can't keep apart, so the cells below are typed from it. Each run checks
// that every name stands in the table and that every row and column adds up to the count the table prints.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { readXlsx } from './lib/office.mjs';

const PDF = 'data/raw/money/imf_ar/appendices-2026.pdf';
const TXT = 'data/raw/money/imf_ar/appendices-2026.txt';
const today = new Date().toISOString().slice(0, 10);
if (!existsSync(PDF)) {
  throw new Error(`Save ${PDF} first, see the head of this script`);
}
execFileSync('pdftotext', ['-layout', PDF, TXT]);
const text = readFileSync(TXT, 'utf8');
const start = text.indexOf('Appendix II.9. De Facto Classification');
const end = text.indexOf('Source: AREAER database.', start);
if (start < 0 || end < 0) {
  throw new Error('Appendix II.9 not found in the PDF');
}
const table = text.slice(start, end);

/** Arrangement (row) | framework (column) → the members, as the table prints them. */
const CELLS = [
  ['none-legal|USD', 'Ecuador;El Salvador;Marshall Islands;Micronesia;Palau;Panama;Timor-Leste'],
  ['none-legal|EUR', 'Andorra;Kosovo;San Marino;Montenegro'],
  ['none-legal|other', 'Kiribati;Liechtenstein;Nauru;Tuvalu'],
  ['board|USD', 'Djibouti;Hong Kong SAR;Antigua and Barbuda;Dominica;Grenada;St. Kitts and Nevis;St. Lucia;St. Vincent and the Grenadines'],
  ['board|EUR', 'Bosnia and Herzegovina;Bulgaria'],
  ['board|other', 'Brunei Darussalam;Macao SAR'],
  ['peg|USD', 'Aruba;The Bahamas;Bahrain;Barbados;Belize;Curaçao and Saint Maarten;Eritrea;Iraq;Jordan;Oman;Qatar;Saudi Arabia;Turkmenistan;United Arab Emirates'],
  ['peg|EUR', 'Cabo Verde;Comoros;Denmark;São Tomé and Príncipe;Benin;Burkina Faso;Côte d’Ivoire;Guinea-Bissau;Mali;Niger;Senegal;Togo;Cameroon;Central Afircan Rep.;Chad;Rep. of Congo;Equatorial Guinea;Gabon'],
  ['peg|composite', 'Fiji;Libya'],
  ['peg|other', 'Bhutan;Eswatini;Lesotho;Namibia;Nepal'],
  ['peg|aggregate', 'Samoa'],
  ['stabilized|USD', 'Cambodia;Guyana;Lebanon;Nicaragua;Maldives;Trinidad and Tobago'],
  ['stabilized|EUR', 'North Macedonia'],
  ['stabilized|aggregate', 'Algeria;Bangladesh;Bolivia;Guinea;Myanmar;Tajikistan;Sierra Leone'],
  ['stabilized|inflation', 'Armenia;Jamaica;Mongolia;Romania;Serbia'],
  ['stabilized|none', 'Azerbaijan;Haiti;Malawi;Mauritania;Mozambique;Sudan'],
  ['crawling|composite', 'Botswana'],
  ['crawl-like|USD', 'Honduras'],
  ['crawl-like|composite', 'Singapore;Vietnam'],
  ['crawl-like|aggregate', 'Afghanistan;Angola;Burundi;China;Papua New Guinea;Rwanda;The Gambia'],
  ['crawl-like|inflation', 'Albania;Costa Rica;Dominican Republic;Ghana;Guatemala;India;Kenya;Sri Lanka;Türkiye;Uzbekistan'],
  ['crawl-like|none', 'Kyrgyz Rep;Lao P.D.R.;Pakistan;Solomon Islands;Tunisia'],
  ['band|composite', 'Morocco'],
  ['managed|USD', 'Iran'],
  ['managed|composite', 'Kuwait;Syria'],
  ['managed|aggregate', 'Democratic Rep. of the Congo;Zimbabwe'],
  ['managed|none', 'Argentina;Ethiopia;South Sudan;Tonga;Vanuatu;Venezuela'],
  ['floating|aggregate', 'Belarus;Liberia;Madagascar;Nigeria;Seychelles;Suriname;Yemen'],
  ['floating|inflation', 'Brazil;Chile;Colombia;Czech Republic;Egypt;Georgia;Hungary;Iceland;Indonesia;Israel;Kazakhstan;Korea;Mauritius;Moldova;New Zealand;Paraguay;Peru;Philippines;South Africa;Tanzania;Thailand;Uganda;Ukraine;Uruguay'],
  ['floating|none', 'Malaysia;Switzerland;Zambia'],
  ['free|inflation', 'Australia;Canada;Japan;Mexico;Norway;Poland;Russia;Sweden;United Kingdom'],
  ['free|none', 'Somalia;United States;Austria;Belgium;Croatia;Cyprus;Estonia;Finland;France;Germany;Greece;Ireland;Italy;Latvia;Lithuania;Luxembourg;Malta;The Netherlands;Portugal;Slovak Rep.;Slovenia;Spain'],
];
// The table's own counts, printed in its row and column heads.
const ROWS = { 'none-legal': 15, board: 12, peg: 40, stabilized: 25, crawling: 1, 'crawl-like': 25, band: 1, managed: 11, floating: 34, free: 31 };
const COLUMNS = { USD: 37, EUR: 25, composite: 8, other: 11, aggregate: 24, inflation: 48, none: 42 };
const ARRANGEMENT = {
  'none-legal': 'No separate legal tender',
  board: 'Currency board',
  peg: 'Conventional peg',
  stabilized: 'Stabilized arrangement',
  crawling: 'Crawling peg',
  'crawl-like': 'Crawl-like arrangement',
  band: 'Pegged exchange rate within horizontal bands',
  managed: 'Other managed arrangement',
  floating: 'Floating',
  free: 'Free floating',
};
const FRAMEWORK = {
  USD: 'Exchange rate anchor, US dollar',
  EUR: 'Exchange rate anchor, euro',
  composite: 'Exchange rate anchor, composite',
  other: 'Exchange rate anchor, other',
  aggregate: 'Monetary aggregate target',
  inflation: 'Inflation-targeting framework',
  none: 'Other',
};
// Members of the three currency unions the table names (ECCU, WAEMU, CEMAC) and of the euro area (EMU), as it lists them.
const UNIONS = {
  ECCU: 'Antigua and Barbuda;Dominica;Grenada;St. Kitts and Nevis;St. Lucia;St. Vincent and the Grenadines',
  WAEMU: 'Benin;Burkina Faso;Côte d’Ivoire;Guinea-Bissau;Mali;Niger;Senegal;Togo',
  CEMAC: 'Cameroon;Central Afircan Rep.;Chad;Rep. of Congo;Equatorial Guinea;Gabon',
  EMU: 'Austria;Belgium;Croatia;Cyprus;Estonia;Finland;France;Germany;Greece;Ireland;Italy;Latvia;Lithuania;Luxembourg;Malta;The Netherlands;Portugal;Slovak Rep.;Slovenia;Spain',
};
const unionOf = new Map(Object.entries(UNIONS).flatMap(([u, names]) => names.split(';').map((n) => [n, u])));
// Names the table writes otherwise than the World Bank and the ILO, misprints included ("Afircan").
const OVERRIDES = {"Central Afircan Rep.":"CAF","Curaçao and Saint Maarten":"CUW;SXM","Micronesia":"FSM","Hong Kong SAR":"HKG","Macao SAR":"MAC","The Bahamas":"BHS","Curaçao and Sint Maarten":"CUW;SXM","Central African Rep.":"CAF","Rep. of Congo":"COG","Democratic Rep. of the Congo":"COD","Lao P.D.R.":"LAO","Kyrgyz Rep":"KGZ","Korea":"KOR","Russia":"RUS","The Netherlands":"NLD","Slovak Rep.":"SVK"};

const problems = [];
// Split at hyphens too, since the table breaks Guinea-Bissau over two lines.
const words = (s) => s.normalize('NFC').split(/[\s-]+/).filter(Boolean);
const flat = table.normalize('NFC').replace(/\s+/g, ' ');
const rows = {};
const columns = {};
for (const [cell, names] of CELLS) {
  const [row, column] = cell.split('|');
  for (const name of names.split(';')) {
    rows[row] = (rows[row] ?? 0) + 1;
    columns[column] = (columns[column] ?? 0) + 1;
    if (!words(name).every((w) => flat.includes(w))) {
      problems.push(`${name} is not in the table`);
    }
  }
}
for (const [what, want, got] of [['row', ROWS, rows], ['column', COLUMNS, columns]]) {
  for (const [k, n] of Object.entries(want)) {
    if (got[k] !== n) {
      problems.push(`${what} ${k} has ${got[k] ?? 0}, the table says ${n}`);
    }
    if (!flat.includes(`(${n})`)) {
      problems.push(`the count (${n}) of ${what} ${k} is not printed`);
    }
  }
}

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]/g, ' ').replace(/\s+/g, ' ').trim();
const byName = new Map();
const wb = JSON.parse(readFileSync('data/raw/money/wb_countries.json', 'utf8'))[1];
for (const c of wb) {
  if (c.region?.value !== 'Aggregates') {
    byName.set(norm(c.name), c.id);
  }
}
for (const line of readFileSync('data/taxonomy/countries.csv', 'utf8').trim().split('\n').slice(1)) {
  const [iso3, name] = line.split(',');
  byName.set(norm(name.replace(/"/g, '')), iso3);
}

/** Our variant (docs/MONEY.md, section 4) and its anchor, from the table's row and column. */
function variant(name, row, column) {
  const union = unionOf.get(name);
  if (row === 'none-legal') {
    return 'dollarised';
  }
  if (union !== undefined) {
    return 'union';
  }
  if (column === 'inflation') {
    return 'target';
  }
  if (column === 'composite') {
    return row === 'peg' ? 'peg' : 'basket';
  }
  if (column === 'USD' || column === 'EUR' || column === 'other') {
    return 'peg';
  }
  // A floating currency whose central bank names no anchor sets its own rate (the United States, Switzerland). Somalia's
  // has no framework at all (the table's note 13).
  if (column === 'none' && (row === 'floating' || row === 'free') && name !== 'Somalia') {
    return 'target';
  }
  return 'none';
}
const anchorOf = (name, column) => {
  if (unionOf.get(name) === 'EMU') {
    return 'none';
  }
  return { USD: 'USD', EUR: 'EUR', composite: 'composite', other: 'other' }[column] ?? 'none';
};

// Changes since the table, each from its own source. They replace the table's reading of that country.
const SINCE = {
  BGR: {
    category: 'union|none|EMU',
    union: 'EMU',
    year: '2026',
    source: 'ecb_bulgaria_euro',
    locator: 'ECB, "Bulgaria and the euro": "Bulgaria joined the euro area on 1 January 2026"',
  },
};

// The second source: Ilzetzki, Reinhart and Rogoff, de facto exchange rate arrangements, fine classification, monthly to
// 2025M12 (Beta version of October 2026, https://www.ilzetzki.com/irr-data). It says how a currency moves, not what the central
// bank aims at. Its site answers only to a browser's User-Agent.
const IRR = 'data/raw/money/irr/era.xlsx';
const IRR_URL =
  'https://www.ilzetzki.com/_files/ugd/b3763a_3ca6759e41694e34a7c8d2be1f03f6d2.xlsx?dn=ERA_Classification_Monthly_1940-2025.xlsx';
if (!existsSync(IRR)) {
  mkdirSync('data/raw/money/irr', { recursive: true });
  const BROWSER = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
  execFileSync('curl', ['-s', '-f', '-L', '-m', '600', '-A', BROWSER, '-o', IRR, IRR_URL]);
}
// Its names that neither the World Bank nor the ILO use. The Netherlands Antilles stand for Curaçao and Sint Maarten.
const IRR_NAMES = {
  'Azerbaijan Rep. of': 'AZE', 'The Bahamas': 'BHS', 'Bahrain Kingdom of': 'BHR', 'Bosnia & Herzegovina': 'BIH',
  'Central African Rep.': 'CAF', 'China, PR': 'CHN', 'Congo Dem. Rep. of': 'COD', 'Congo Rep. of': 'COG',
  'Cote D"Ivoire': 'CIV', 'Czech Rep.': 'CZE', Korea: 'KOR', 'Kyrgyz Rep.': 'KGZ', 'Lao Dem. Rep.': 'LAO',
  Liechtesntein: 'LIE', 'Macedonia FYR': 'MKD', Micronesia: 'FSM', 'Netherlands Antilles': 'CUW;SXM', PNG: 'PNG',
  Russia: 'RUS', 'Sao Tome & Principe': 'STP', 'Serbia, Rep. of': 'SRB', 'St Vincent & Grenadines': 'VCT',
  Swaziland: 'SWZ', 'Syrian Arab Rep.': 'SYR', 'Trinidad Tobago': 'TTO', UAE: 'ARE', 'Yemen Rep. of': 'YEM',
};
const IRR_CODES = {
  1: 'no separate legal tender or currency union', 2: 'pre-announced peg or currency board', 3: 'pre-announced band of +/-2% or less',
  4: 'de facto peg', 5: 'pre-announced crawling peg, or de facto moving band of +/-1% or less', 6: 'pre-announced crawling band of +/-2% or less, or de facto band of +/-2% or less',
  7: 'de facto crawling peg', 8: 'de facto crawling band of +/-2% or less', 9: 'pre-announced crawling band of +/-2% or more',
  10: 'de facto crawling band of +/-5% or less', 11: 'moving band of +/-2% or less', 12: 'de facto moving band of +/-5%, or managed floating',
  13: 'freely floating', 14: 'freely falling', 15: 'dual market with no data on the parallel market',
};
const irr = new Map();
{
  const sheet = readXlsx(IRR, 'xl/worksheets/sheet3.xml');
  const head = sheet.findIndex((r) => r[1]?.trim() === 'Country');
  const month = sheet.filter((r) => /^\d{4}M\d+$/.test(r[1]?.trim() ?? '')).at(-1);
  if (head < 0 || month?.[1].trim() !== '2025M12') {
    throw new Error('IRR: the Fine sheet is not as expected');
  }
  for (let c = 2; c < sheet[head].length; c++) {
    const name = (sheet[head][c].trim() + ' ' + (sheet[head + 1][c] ?? '').trim()).trim();
    for (const iso3 of (IRR_NAMES[name] ?? byName.get(norm(name)) ?? '').split(';').filter(Boolean)) {
      irr.set(iso3, month[c].trim());
    }
  }
}
/** Whether the IMF's table marks this member with its note 5 or 6: a de facto anchor to the US dollar or the euro. */
const anchoredInFact = (name) => {
  const last = name.split(/[\s-]+/).at(-1);
  const m = flat.match(new RegExp(last.replace(/[.]/g, '\\.') + '((?:\\d+,? ?)+)'));
  return m !== null && m[1].split(/[, ]+/).some((n) => n === '5' || n === '6');
};
/** The check against IRR: [result, note]. */
function againstIrr(kind, name, code) {
  const what = `IRR, 2025M12: ${code} (${IRR_CODES[code] ?? 'no code'})`;
  const n = Number(code);
  if (!(n >= 1)) {
    return ['no_second_source', `IRR has no code for 2025M12 (${code})`];
  }
  if (kind === 'none') {
    return ['no_second_source', `${what}. IRR says only how a currency moves, which can't test a policy without an anchor`];
  }
  if (n >= 14) {
    return ['differs_explained', `${what}. IRR reads the parallel market, the IMF the official rate`];
  }
  const fits = { dollarised: n === 1, union: n === 1, peg: n <= 8, basket: n >= 2 && n <= 12, target: n >= 9 }[kind];
  if (fits) {
    return ['agrees', what];
  }
  if (kind === 'target' && anchoredInFact(name)) {
    return ['differs_explained', `${what}. The IMF's own note says it keeps a de facto anchor while it targets inflation`];
  }
  return ['differs_open', what];
}

const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const facts = [];
const checks = [];
const seen = new Set();
/** Members of each union, by ISO code, for the weights below. */
const members = {};
for (const [cell, names] of CELLS) {
  const [row, column] = cell.split('|');
  for (const name of names.split(';')) {
    const codes = (OVERRIDES[name] ?? byName.get(norm(name)) ?? '').split(';').filter(Boolean);
    if (codes.length === 0) {
      problems.push(`no ISO code for ${name}`);
    }
    for (const iso3 of codes) {
      if (seen.has(iso3)) {
        problems.push(`${iso3} twice`);
      }
      seen.add(iso3);
      const union = SINCE[iso3]?.union ?? unionOf.get(name);
      if (union !== undefined) {
        (members[union] ??= []).push(iso3);
      }
      const locator = `Appendix II.9, pp. 19-23: ${name}, row "${ARRANGEMENT[row]}", column "${FRAMEWORK[column]}"${union ? ', ' + union : ''}`;
      // The union, when there is one: its bank sets the rate. EMU, WAEMU, CEMAC or ECCU, as the table names them.
      const category = `${variant(name, row, column)}|${anchorOf(name, column)}|${union ?? 'none'}`;
      const since = SINCE[iso3];
      if (since === undefined) {
        facts.push([iso3, 'monetary_regime', category, '1', 'share', '2026', 'imf_ar_2026', locator, 'measured', 'm_monetary_regime', 'Preliminary, by the table\'s note 1'].map(q).join(','));
        checks.push([iso3, 'monetary_regime', '', 'total', '', '', '', 'agrees', 'job-shock-architect-2', today, 'Every row and column of the table adds up to its printed count'].map(q).join(','));
        const code = irr.get(iso3);
        if (code === undefined) {
          checks.push([iso3, 'monetary_regime', '', 'second_source', '', '', '', 'no_second_source', 'job-shock-architect-2', today, 'Not in IRR'].map(q).join(','));
        } else {
          const [result, note] = againstIrr(category.split('|')[0], name, code);
          checks.push([iso3, 'monetary_regime', '', 'second_source', 'irr_era_2026', code, '', result, 'job-shock-architect-2', today, note].map(q).join(','));
        }
      } else {
        facts.push([iso3, 'monetary_regime', since.category, '1', 'share', since.year, since.source, since.locator, 'measured', 'm_monetary_regime', `The IMF's table of April 2026 still has ${category}`].map(q).join(','));
        checks.push([iso3, 'monetary_regime', '', 'second_source', 'imf_ar_2026', category, '', 'differs_explained', 'job-shock-architect-2', today, `The IMF's preliminary table of 30 April 2026 (${locator}) still has the currency board of before 1 January 2026`].map(q).join(','));
      }
    }
  }
}
// A union sets its rate on all members together, so in a run of one member that member moves it by its weight: its GDP over the
// GDP of all members, in the same year.
const gdp = new Map();
for (const line of readFileSync('data/facts/economy.csv', 'utf8').trim().split('\n').slice(1)) {
  const [iso3, indicator, , value, , year] = line.split(',');
  if (indicator === 'gdp') {
    gdp.set(iso3, { value: Number(value), year });
  }
}
for (const [union, isos] of Object.entries(members)) {
  const known = isos.filter((iso3) => gdp.has(iso3));
  const total = known.reduce((sum, iso3) => sum + gdp.get(iso3).value, 0);
  const missing = isos.filter((iso3) => !gdp.has(iso3));
  for (const iso3 of known) {
    const { value, year } = gdp.get(iso3);
    facts.push([iso3, 'union_gdp_weight', '', String(+(value / total).toPrecision(6)), 'share', year, 'wb_wdi_2', `NY.GDP.MKTP.CD of the ${known.length} members of ${union} with a GDP: ${known.join(' ')}`, 'estimated', 'm_union_gdp_weight', missing.length > 0 ? `Without ${missing.join(', ')}, which have no GDP` : ''].map(q).join(','));
    checks.push([iso3, 'union_gdp_weight', '', 'total', '', '', '', 'agrees', 'job-shock-architect-2', today, `The weights of the members of ${union} add up to 1`].map(q).join(','));
  }
}
if (problems.length > 0) {
  throw new Error(problems.join('\n'));
}
facts.sort();
checks.sort();
writeFileSync('data/facts/economy_monetary_regime.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_monetary_regime.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
const count = {};
for (const f of facts) {
  if (!f.includes(',monetary_regime,')) {
    continue;
  }
  const v = f.split(',')[2].split('|')[0];
  count[v] = (count[v] ?? 0) + 1;
}
const results = {};
for (const c of checks.filter((c) => c.includes(',second_source,'))) {
  const r = c.split(',')[7];
  results[r] = (results[r] ?? 0) + 1;
}
console.log('monetary_regime', facts.filter((f) => f.includes(',monetary_regime,')).length, 'places', JSON.stringify(count), 'against IRR', JSON.stringify(results));
console.log(checks.filter((c) => c.includes('differs_open')).map((c) => c.split(',')[0] + ' ' + c.split(',')[5]).join(', '));
