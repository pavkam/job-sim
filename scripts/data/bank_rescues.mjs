// Loans to companies and bank rescues.
// 1. company_debt: debt (loans and debt securities) of non-financial companies as a share of GDP, from the IMF Global
//    Debt Database (F3T4_S11_POGDP_PT), latest year from 2015; checked against the BIS total credit statistics. Countries
//    without a figure take the median of their income level, marked estimated.
// 2. Effects: how many loans go bad when output falls below trend (World Bank bad loans and real GDP in past slumps), at
//    what share of bad loans a state rescues its banks and what that costs (Laeven and Valencia 2018, Table 2).
// Writes data/facts/countries_company_debt.csv, data/checks/countries_company_debt.csv, data/methods/countries_company_debt.csv,
// data/effects/bank_rescues.csv and data/sources/bank_rescues.csv. RESUME=1 uses the saved downloads. Needs pdftotext and unzip.
// Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/banks';
const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const URLS = {
  gdd: 'https://api.imf.org/external/sdmx/2.1/data/IMF.FAD,GDD/*.F3T4_S11_POGDP_PT.A?startPeriod=2015',
  bis: 'https://data.bis.org/static/bulk/WS_TC_csv_flat.zip',
  // Not fetched: imf.org refuses programs. A person saves the working paper from
  // https://www.imf.org/-/media/Files/Publications/WP/2018/wp18206.ashx to data/raw/banks/laeven_valencia_2018.pdf.
  lv: undefined,
  npl: 'https://api.worldbank.org/v2/country/all/indicator/FB.AST.NPER.ZS?format=json&per_page=20000&date=1995:2025',
  gdp: 'https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.KD?format=json&per_page=20000&date=1995:2025',
  credit: 'https://api.worldbank.org/v2/country/all/indicator/FS.AST.PRVT.GD.ZS?format=json&per_page=20000&date=2015:2025',
};
const FILES = {
  'imf_gdd_s11.csv': [URLS.gdd, ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']],
  'bis_ws_tc.zip': [URLS.bis, []],
  'laeven_valencia_2018.pdf': [URLS.lv, []],
  'wb_npl.json': [URLS.npl, []],
  'wb_gdp_kd.json': [URLS.gdp, []],
  'wb_private_credit.json': [URLS.credit, []],
};
mkdirSync(RAW, { recursive: true });
for (const [name, [url, extra]] of Object.entries(FILES)) {
  if (url === undefined) {
    if (!existsSync(RAW + '/' + name)) {
      throw new Error('Save ' + RAW + '/' + name + ' by hand first: see the note at its name.');
    }
  } else if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '300', '-A', UA, ...extra, '-o', RAW + '/' + name, url]);
  }
}
const countries = readTable('data/taxonomy/countries.csv');
const levelOf = new Map(countries.map(c => [c.iso3, c.income_level]));
const quantile = (a, p) => {
  const s = a.filter(Number.isFinite).sort((x, y) => x - y);
  const i = (s.length - 1) * p;
  return s[Math.floor(i)] + (s[Math.ceil(i)] - s[Math.floor(i)]) * (i - Math.floor(i));
};
const r2 = x => Math.round(x * 100) / 100;
const r4 = x => Math.round(x * 10000) / 10000;

// World Bank: banks' credit to the private sector, % of GDP, latest year from 2015.
const privateCredit = new Map();
for (const o of JSON.parse(readFileSync(RAW + '/wb_private_credit.json', 'utf8'))[1]) {
  const iso = o.countryiso3code;
  if (o.value !== null && levelOf.has(iso) && (!privateCredit.has(iso) || privateCredit.get(iso).year < Number(o.date))) {
    privateCredit.set(iso, { year: Number(o.date), value: o.value / 100 });
  }
}

// 1. Company debt.
const gddLines = readFileSync(RAW + '/imf_gdd_s11.csv', 'utf8').trim().split('\n');
const gddHead = parseLine(gddLines[0]);
const col = name => gddHead.indexOf(name);
const gdd = new Map();
for (const line of gddLines.slice(1)) {
  const cells = parseLine(line);
  const [iso, year, raw] = [cells[col('COUNTRY')], Number(cells[col('TIME_PERIOD')]), cells[col('OBS_VALUE')]];
  const value = raw === '' ? NaN : Number(raw);
  if (cells[col('INDICATOR')] !== 'F3T4_S11_POGDP_PT' || !Number.isFinite(value) || !levelOf.has(iso)) {
    continue;
  }
  if (!gdd.has(iso) || gdd.get(iso).year < year) {
    gdd.set(iso, { year, value: value / 100 });
  }
}
if (gdd.size < 40 || !(gdd.get('USA')?.value > 0.5 && gdd.get('USA').value < 1.2)) {
  throw new Error('IMF GDD: unexpected company debt, ' + gdd.size + ' countries');
}
// BIS: credit to non-financial corporations from all sectors, market value, % of GDP, adjusted for breaks; fourth quarter.
const bisCsv = execFileSync('unzip', ['-p', RAW + '/bis_ws_tc.zip'], { maxBuffer: 1 << 28 }).toString('utf8');
// The World Bank file carries both codes of each country.
const iso2to3 = new Map(JSON.parse(readFileSync(RAW + '/wb_gdp_kd.json', 'utf8'))[1].map(o => [o.country.id, o.countryiso3code]));
const bis = new Map();
for (const line of bisCsv.split('\n')) {
  if (!line.includes('N: Non-financial corporations,A: All sectors,M: Market value,770: Percentage of GDP,A: Adjusted')) {
    continue;
  }
  const cells = parseLine(line);
  const iso = iso2to3.get(cells[4].split(':')[0]);
  const [period, value] = [cells[10], cells[11] === '' ? NaN : Number(cells[11])];
  if (iso && /-Q4$/.test(period) && Number.isFinite(value)) {
    bis.set(iso + '|' + period.slice(0, 4), value / 100);
  }
}
const facts = [];
const checks = [];
const CHECKED = ['researcher-3', READ];
const measured = [...gdd.entries()];
const byLevel = {};
const shareByLevel = {};
for (const [iso, { value }] of measured) {
  (byLevel[levelOf.get(iso)] ??= []).push(value);
  if (privateCredit.has(iso)) {
    (shareByLevel[levelOf.get(iso)] ??= []).push(value / privateCredit.get(iso).value);
  }
}
for (const c of countries) {
  const m = gdd.get(c.iso3);
  if (m) {
    facts.push([c.iso3, 'company_debt', '', r4(m.value), 'share_of_gdp', m.year, 'imf_gdd_companies', 'IMF Global Debt Database, F3T4_S11_POGDP_PT (non-financial corporations, loans and debt securities, % of GDP)', 'measured', '', '']);
    const b = bis.get(c.iso3 + '|' + m.year);
    checks.push(b === undefined
      ? [c.iso3, 'company_debt', '', 'second_source', '', '', '', 'no_second_source', ...CHECKED, 'The BIS total credit statistics have no figure for this country and year']
      : [c.iso3, 'company_debt', '', 'second_source', 'bis_total_credit', r4(b), r2((m.value / b - 1) * 100), Math.abs(m.value / b - 1) <= 0.15 ? 'agrees' : 'differs_open', ...CHECKED,
        'BIS credit to non-financial corporations from all sectors, market value, end of ' + m.year + (Math.abs(m.value / b - 1) <= 0.15 ? '' : '. Not explained yet: the BIS counts debt securities at market value, the IMF at face value, and the two may cover lenders differently')]);
  } else {
    const level = levelOf.get(c.iso3);
    const credit = privateCredit.get(c.iso3);
    const shares = shareByLevel[level] ?? [];
    if (credit && shares.length >= 5) {
      const ratio = quantile(shares, 0.5);
      facts.push([c.iso3, 'company_debt', '', r4(credit.value * ratio), 'share_of_gdp', credit.year, 'wb_private_credit', 'World Bank FS.AST.PRVT.GD.ZS ' + credit.year + ' (' + Math.round(credit.value * 1000) / 10 + '% of GDP) times ' + r2(ratio) + ', the median ratio of company debt (IMF GDD) to it in ' + shares.length + ' countries of ' + level.toLowerCase(), 'estimated', 'm_company_debt_fill', 'No figure for this country in the IMF Global Debt Database']);
    } else {
      const pool = byLevel[level] ?? measured.map(([, m2]) => m2.value);
      facts.push([c.iso3, 'company_debt', '', r4(quantile(pool, 0.5)), 'share_of_gdp', 2024, 'imf_gdd_companies', 'median of the ' + pool.length + ' countries ' + (byLevel[level] ? 'of ' + level.toLowerCase() + ' ' : '') + 'in the IMF Global Debt Database (F3T4_S11_POGDP_PT, latest year)', 'estimated', 'm_company_debt_fill', 'No figure for this country in the IMF Global Debt Database, nor bank credit from the World Bank']);
    }
    checks.push([c.iso3, 'company_debt', '', 'second_source', '', '', '', 'no_second_source', ...CHECKED, 'A guess from other countries: there is nothing to compare it with']);
  }
  const v = facts[facts.length - 1][3];
  checks.push([c.iso3, 'company_debt', '', 'range', '', '', '', v >= 0 && v <= 4 ? 'agrees' : 'differs_open', ...CHECKED, 'Between 0 and 400% of GDP']);
}

// 2a. Laeven and Valencia, Table 2 (PDF p. 35-38): one row per crisis.
const layout = execFileSync('pdftotext', ['-layout', '-q', RAW + '/laeven_valencia_2018.pdf', '-'], { maxBuffer: 1 << 28 }).toString('utf8');
const flat = layout.replace(/\s+/g, ' ');
const tableAt = layout.lastIndexOf('Table 2. Banking Crises Resolution and Outcomes');
if (tableAt < 0) {
  throw new Error('Laeven and Valencia: Table 2 not found');
}
const NAMES = {
  'Cape Verde': 'CPV', 'China, Mainland': 'CHN', 'Congo, Dem Rep': 'COD', 'Congo, Rep': 'COG', "Cote d'Ivoire": 'CIV', 'Dominican Rep': 'DOM', Korea: 'KOR',
  'Kyrgyz Rep': 'KGZ', 'Macedonia, FYR': 'MKD', 'Slovak Rep': 'SVK', Swaziland: 'SWZ', Rep: 'CAF', Herzegovina: 'BIH', Russia: 'RUS', 'Russian Federation': 'RUS', Turkey: 'TUR',
};
const byName = new Map(countries.map(c => [c.name.toLowerCase(), c.iso3]));
const missing = v => (/^(\.\.\.|…)$/.test(v) ? NaN : Number(v));
const crises = [];
const unknown = new Set();
for (const line of layout.slice(tableAt).split('\n')) {
  const m = /^(?:Assets )?([A-Z][A-Za-z.,'’() -]*?)(?: \d\/)?\s+(\d{4})\s+(\d{4})(?: \d\/)?\s+(.*)$/.exec(line.trim());
  const values = m ? m[4].trim().split(/\s+/) : [];
  if (!m || values.length !== 8) {
    continue;
  }
  const name = m[1].trim();
  const iso = NAMES[name] ?? byName.get(name.toLowerCase());
  if (!iso) {
    unknown.add(name);
    continue;
  }
  const [loss, gross, net, , , , npl, debt] = values.map(missing);
  crises.push({ iso, name, start: Number(m[2]), loss, gross, net, npl, debt, rich: levelOf.get(iso) === 'High income' });
}
if (crises.length < 140) {
  throw new Error('Laeven and Valencia: only ' + crises.length + ' crises read; unknown names ' + [...unknown].join(', '));
}
const usa = crises.find(c => c.iso === 'USA' && c.start === 2007);
if (!usa || usa.gross !== 4.5 || usa.npl !== 5) {
  throw new Error('Laeven and Valencia: not the table read on 2026-12-29');
}
// The paper's own medians, by income level at the time (PDF p. 20-22).
const said = (pattern, who) => {
  const m = pattern.exec(flat);
  if (!m) {
    throw new Error('Laeven and Valencia: ' + who + ' not found');
  }
  return m.slice(1).map(Number);
};
const [grossRich, grossPoorer] = said(/the median cost for crises in high-income countries is (\d+\.\d) percent of GDP and (\d+) percent of GDP for low and middle-income/, 'median fiscal cost');
const [netRich, netPoorer] = said(/median net fiscal cost reaches (\d+\.\d) percent of GDP for high-income countries and (\d+\.\d) percent/, 'median net cost');
const [debtRich, debtPoorer] = said(/reaches (\d+\.\d) percent of GDP in high-income countries compared to (\d+\.\d) percent of GDP in low- and middle-income/, 'public debt');
const [nplRich] = said(/median peak NPL among crises in countries within this income bracket slightly exceeds (\d+) percent/, 'peak bad loans');
const [nplPoorer] = said(/median peak NPL reaches (\d+) percent among crises episodes in low and middle-income/, 'peak bad loans, poorer');
const [systemic] = said(/share of nonperforming loans above (\d+) percent of total loans/, 'definition');

const group = rich => crises.filter(c => c.rich === rich);
// Share of GDP per 1 of bad loans as a share of loans: both in percent, so the ratio needs no scaling.
const costPerPoint = rich => group(rich).filter(c => Number.isFinite(c.gross) && c.npl > 0).map(c => c.gross / c.npl);
const peak = rich => group(rich).map(c => c.npl);

// 2b. World Bank: bad loans and real GDP in slumps from 2000 to 2019 (2020 is left out: loan holidays and state guarantees kept defaults down).
const wb = name => {
  const out = {};
  for (const o of JSON.parse(readFileSync(RAW + '/' + name, 'utf8'))[1]) {
    if (o.value !== null && levelOf.has(o.countryiso3code)) {
      (out[o.countryiso3code] ??= {})[Number(o.date)] = o.value;
    }
  }
  return out;
};
const [bad, gdp] = [wb('wb_npl.json'), wb('wb_gdp_kd.json')];
const slumps = [];
for (const [iso, g] of Object.entries(gdp)) {
  for (let y = 2000; y <= 2018; y++) {
    if (!(g[y] >= g[y - 1]) || !g[y - 5]) {
      continue;
    }
    let trough = y;
    for (let k = 1; k <= 3; k++) {
      if (g[y + k] < g[trough]) {
        trough = y + k;
      }
    }
    if (trough >= 2020 || 1 - g[trough] / g[y] < 0.02) {
      continue;
    }
    const trend = Math.pow(g[y] / g[y - 5], 1 / 5);
    const gap = (1 - g[trough] / (g[y] * Math.pow(trend, trough - y))) * 100;
    const before = bad[iso]?.[y];
    const after = Math.max(...[0, 1, 2, 3, 4].map(k => bad[iso]?.[y + k]).filter(Number.isFinite));
    if (Number.isFinite(before) && Number.isFinite(after) && gap > 0) {
      slumps.push({ iso, from: y, to: trough, gap, rise: after - before, rich: levelOf.get(iso) === 'High income' });
    }
    y = trough + 2;
  }
}
const perPoint = list => list.map(s => s.rise / 100 / s.gap);
const allSlopes = perPoint(slumps);
if (slumps.length < 30) {
  throw new Error('World Bank: only ' + slumps.length + ' slumps with bad loans');
}

const SOURCES_LV = 'laeven_valencia_2018';
const effects = [
  ['company_default_output', 'output_below_trend', 'bad_loans', 'points', r4(quantile(allSlopes, 0.5)), r4(quantile(allSlopes, 0.25)), r4(quantile(allSlopes, 0.75)), 'share of bank loans that go bad per 1% that output falls below its trend', 12, 'WLD', 'wb_npl_gdp|jacobson_linde_roszbach_2011',
    'World Bank FB.AST.NPER.ZS (bad loans, % of loans) and NY.GDP.MKTP.KD (real GDP): ' + slumps.length + ' slumps from 2000 to 2019 in which real GDP fell at least 2% (' + slumps.filter(s => s.rich).length + ' in high income countries); rise of bad loans from the last good year to their highest in the next four years, against how far GDP fell below its trend of the five years before; median and middle half',
    'low', 'All bank loans, not only those to companies, and only slumps for which the World Bank has bad loans from before the fall: few rich countries before 2008. Jacobson, Lindé and Roszbach find for every Swedish company from 1990 to 2009 that the output gap and the interest rate drive how many companies default, beyond the companies\' own accounts. Beside loan_default_unemployment, which is for households.'],
];
for (const rich of [true, false]) {
  const where = rich ? 'HIC' : 'LIC|LMC|UMC';
  const label = rich ? 'high income' : 'low and middle income';
  const slopes = costPerPoint(rich);
  effects.push(
    ['bank_rescue_threshold', 'bad_loans', 'bank_rescue', 'share', (rich ? nplRich : nplPoorer) / 100, r2(quantile(peak(rich), 0.25) / 100), Math.max(systemic, rich ? nplRich : nplPoorer) / 100, 'share of bank loans gone bad at which the state rescues its banks', 0, where, SOURCES_LV,
      'PDF p. 22: median peak bad loans in banking crises ' + (rich ? 'slightly exceeds ' + nplRich : 'reaches ' + nplPoorer) + '% in ' + label + ' countries; PDF p. 6: a crisis counts as systemic when bad loans pass ' + systemic + '% of loans; low: lower quarter of peak bad loans in Table 2 (PDF p. 35-38), by income level today',
      'low', 'The typical peak of bad loans in past banking crises in ' + label + ' countries, not a rule any state follows: rescues start when banks run out of capital or money, which depends on how much capital they hold.' + (rich ? '' : ' High: the default itself, which is above the ' + systemic + '% of the definition.')],
    ['bank_rescue_cost_per_bad_loans', 'bad_loans', 'public_spending', 'share', r4(quantile(slopes, 0.5)), r4(quantile(slopes, 0.25)), r4(quantile(slopes, 0.75)), 'direct cost of a bank rescue as a share of GDP, per 1 of peak bad loans as a share of loans (0.56 means 5.6% of GDP when a tenth of loans go bad)', 0, where, SOURCES_LV,
      'Table 2 (PDF p. 35-38): gross fiscal cost (% of GDP) over peak bad loans (% of loans) for ' + slopes.length + ' crises in countries of ' + label + ' today; median and middle half. PDF p. 20: median cost ' + (rich ? grossRich : grossPoorer) + '% of GDP, ' + (rich ? netRich : netPoorer) + '% after what states later got back',
      'low', 'Capital for banks, bad-loan agencies and guarantees paid out, as the state pays them; part comes back later (median ' + (rich ? netRich : netPoorer) + '% instead of ' + (rich ? grossRich : grossPoorer) + '% of GDP). The link between bad loans and cost is loose across crises. Public debt rose a median ' + (rich ? debtRich : debtPoorer) + ' points of GDP over four years, but most of that is the slump itself, which the simulation makes anyway; use that only as a check.'],
  );
}
const header = 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note';
writeFileSync('data/effects/bank_rescues.csv', [header, ...effects.map(r => r.map(quote).join(','))].join('\n') + '\n');
writeFileSync('data/facts/countries_company_debt.csv', ['iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', ...facts.map(r => r.map(quote).join(','))].join('\n') + '\n');
writeFileSync('data/checks/countries_company_debt.csv', ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', ...checks.map(r => r.map(quote).join(','))].join('\n') + '\n');
const methods = [['m_company_debt_fill', 'Company debt for countries without a figure', 'Where the IMF Global Debt Database has no figure, we start from what banks lend to people and companies in that country (World Bank) and take the part that goes to companies as in the measured countries of the same income level (median ratio of company debt to bank credit). Where the World Bank has no bank credit either, we take the median company debt of that income level. Company debt also includes bonds, which poorer countries seldom issue, so this is a rough guess.', 'company_debt = bank credit to the private sector x median(company_debt / bank credit) over measured countries of the same income level; else median company_debt of that level', 'company_debt, World Bank FS.AST.PRVT.GD.ZS']];
writeFileSync('data/methods/countries_company_debt.csv', ['method_id,title,explanation,formula,inputs', ...methods.map(r => r.map(quote).join(','))].join('\n') + '\n');
const sources = [
  ['imf_gdd_companies', 'Global Debt Database: debt of non-financial corporations, loans and debt securities, % of GDP', 'International Monetary Fund', URLS.gdd, READ, 'IMF data terms: free to use with attribution'],
  ['bis_total_credit', 'Total credit to the non-financial sector: credit to non-financial corporations from all sectors, % of GDP', 'Bank for International Settlements', 'https://data.bis.org/topics/TOTAL_CREDIT', READ, 'BIS terms of use: free with attribution'],
  ['laeven_valencia_2018', 'Systemic Banking Crises Revisited, Laeven and Valencia, IMF Working Paper 18/206, September 2018', 'International Monetary Fund (read from the Internet Archive copy, because imf.org refuses programs)', 'https://www.imf.org/en/Publications/WP/Issues/2018/09/14/Systemic-Banking-Crises-Revisited-46232', READ, 'IMF copyright; quoted for figures'],
  ['wb_private_credit', 'World Development Indicators: domestic credit to private sector by banks, % of GDP', 'World Bank', 'https://data.worldbank.org/indicator/FS.AST.PRVT.GD.ZS', READ, 'CC BY 4.0'],
  ['wb_npl_gdp', 'World Development Indicators: bank nonperforming loans to total gross loans, and GDP in constant 2015 US dollars', 'World Bank', 'https://data.worldbank.org/indicator/FB.AST.NPER.ZS', READ, 'CC BY 4.0'],
  ['jacobson_linde_roszbach_2011', 'Firm Default and Aggregate Fluctuations, Jacobson, Lindé and Roszbach, July 2011', 'Sveriges Riksbank (author copy)', 'https://www.riksbank.se/globalassets/media/forskning/medarbetare/2011/jacobsonlinderoszbach_2011_final.pdf', READ, 'quoted for findings; the authors keep all rights'],
];
writeFileSync('data/sources/bank_rescues.csv', ['source_id,title,publisher,url,accessed,licence', ...sources.map(r => r.map(quote).join(','))].join('\n') + '\n');
console.log(effects.map(e => e[0] + ' ' + e[9] + ' ' + e[4] + ' (' + e[5] + '..' + e[6] + ')').join('\n'));
console.log('company_debt: ' + gdd.size + ' measured, ' + (countries.length - gdd.size) + ' estimated; BIS compared ' + checks.filter(c => c[4] === 'bis_total_credit').length + ', differing ' + checks.filter(c => c[4] === 'bis_total_credit' && c[7] !== 'agrees').length + '; crises ' + crises.length + ', unknown names: ' + [...unknown].join(', ') + '; slumps ' + slumps.length);
await save();
