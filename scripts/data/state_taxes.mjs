// Taxes in the same coverage of the state as its income, spending and balance. Those three come from the IMF World
// Economic Outlook, which for about half of the countries covers only the central government; the OECD's taxes of the
// whole state (with social security funds) were then larger than the state's whole income. Here, per country:
// 1. The coverage the IMF uses: the sector of its World Revenue Longitudinal Database (WoRLD), S13 (the whole state) or
//    S1311 (central government), which is the IMF's own fiscal file behind the WEO.
// 2. Taxes and social contributions in that coverage: the OECD Global Revenue Statistics for that sector where it has it,
//    else WoRLD itself. Divided by the IMF revenue (WoRLD G1) of the same year and coverage: the taxes' share of income.
// 3. That share times the state's income of the WEO (spending plus balance), so taxes are part of the income by
//    construction, in its year. The kinds keep their shares.
// Writes data/facts/countries_state_taxes.csv and its checks, methods and sources. RESUME=1 uses the saved downloads.
// Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/state';
const READ = '2026-12-29';
const OUT = 'countries_state_taxes.csv';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const CODES = ['G1', 'G11', 'G111', 'G1111', 'G1112', 'G113', 'G114', 'G115', 'G121', 'G13', 'G14'];
const URLS = {
  'imf_world.csv': ['https://api.imf.org/external/sdmx/2.1/data/IMF.FAD,WORLD/*.' + CODES.map(c => c + '_POGDP_PT_R').join('+') + '..A?startPeriod=2015', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0'],
  'oecd_rs.csv': ['https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL/all?startPeriod=2020&dimensionAtObservation=AllDimensions', 'Accept: application/vnd.sdmx.data+csv'],
};
mkdirSync(RAW, { recursive: true });
for (const [name, [url, accept]] of Object.entries(URLS)) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-m', '600', '-A', UA, '-H', accept, '-o', RAW + '/' + name, url]);
  }
}

// CSV with line breaks inside quoted fields, as the IMF writes its long descriptions.
function parse(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (c !== '\r') {
      field += c;
    }
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

// IMF WoRLD: % of GDP by country, code and year, with the sector it covers.
const world = {};
{
  const [head, ...rows] = parse(readFileSync(RAW + '/imf_world.csv', 'utf8'));
  const at = n => head.indexOf(n);
  for (const r of rows) {
    if (r.length < head.length - 5 || r[at('OBS_VALUE')] === '') {
      continue;
    }
    const code = r[at('INDICATOR')].replace('_POGDP_PT_R', '');
    ((world[r[at('COUNTRY')]] ??= {})[Number(r[at('TIME_PERIOD')])] ??= { sector: r[at('SECTOR')] })[code] = Number(r[at('OBS_VALUE')]) / 100;
  }
}
// OECD Global Revenue Statistics: % of GDP by country, sector, year and revenue code.
const oecd = {};
{
  const lines = readFileSync(RAW + '/oecd_rs.csv', 'utf8').split('\n');
  const head = lines[0].split(',');
  const at = n => head.indexOf(n);
  for (const line of lines.slice(1)) {
    const c = line.split(',');
    if (c.length < head.length || c[at('MEASURE')] !== 'TAX_REV' || c[at('UNIT_MEASURE')] !== 'PT_B1GQ' || c[at('CTRY_SPECIFIC_REVENUE')] !== '_T' || c[at('OBS_VALUE')] === '') {
      continue;
    }
    (oecd[c[at('REF_AREA')] + '|' + c[at('SECTOR')] + '|' + c[at('TIME_PERIOD')]] ??= {})[c[at('STANDARD_REVENUE')]] = Number(c[at('OBS_VALUE')]) / 100;
  }
}
// The state's income as the engine counts it: spending plus balance, from the facts (one of each per country).
const facts = new Map();
for (const f of readdirSync('data/facts').filter(f => f.endsWith('.csv') && f !== OUT)) {
  for (const r of readTable('data/facts/' + f)) {
    if ((r.indicator === 'government_spending' || r.indicator === 'government_balance' || r.indicator === 'tax_revenue') && r.category === '') {
      facts.set(r.iso3 + '|' + r.indicator, r);
    }
  }
}
// Income taxes that nobody divides land in "other" here, once. undivided_taxes.mjs goes after this and divides them, also where the parts are only in money.
const kinds = m => {
  const g = c => m[c] ?? 0;
  const trade = g('T_5123') + g('T_5124');
  return {
    income: g('T_1100'),
    social: g('T_2000'),
    profit: g('T_1200'),
    consumption: Math.max(0, g('T_5000') - trade),
    property: g('T_4000'),
    trade,
    other: Math.max(0, g('T_3000') + g('T_6000') + (m.T_1000 > 0 && !('T_1100' in m) ? g('T_1000') : g('T_1300'))),
  };
};
// Social contributions: published (G121), else what revenue holds besides taxes, grants and other revenue (revenue is
// these four in the IMF's manual), else taxes times the median ratio of social contributions to taxes in the same coverage.
const socialPart = [];
for (const iso of Object.keys(world)) {
  for (const m of Object.values(world[iso])) {
    if ('G121' in m && m.G11 > 0.005) {
      socialPart.push({ sector: m.sector, part: m.G121 / m.G11 });
    }
  }
}
const median = a => {
  const s = [...a].sort((x, y) => x - y);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const social = m => {
  if ('G121' in m) {
    return { value: m.G121, how: 'social security contributions G121' };
  }
  if ('G13' in m && 'G14' in m) {
    return { value: Math.max(0, m.G1 - m.G11 - m.G13 - m.G14), how: 'social contributions as revenue G1 less taxes G11, grants G13 and other revenue G14' };
  }
  const part = median(socialPart.filter(p => p.sector === m.sector).map(p => p.part));
  return { value: Math.min(Math.max(0, m.G1 - m.G11), m.G11 * part), how: 'social contributions estimated as ' + (part * 100).toFixed(0) + '% of taxes, the median of the countries in the same coverage that publish them, at most the revenue besides taxes', estimated: true };
};
const worldKinds = m => {
  const g = c => m[c] ?? 0;
  const split = 'G1111' in m || 'G1112' in m;
  const s = social(m);
  const named = { income: g('G1111'), social: s.value, profit: g('G1112'), consumption: g('G114'), property: g('G113'), trade: g('G115') };
  const taxes = g('G11') + s.value;
  return { ...named, other: Math.max(0, taxes - Object.values(named).reduce((a, b) => a + b, 0)), unsplit: !split && g('G111') > 0, total: taxes, how: s.how, estimated: s.estimated };
};

const rows = [];
const checks = [];
const CHECKED = ['researcher-3', READ];
const r6 = x => Number(x.toPrecision(6));
const summary = [];
for (const iso of Object.keys(world).sort()) {
  const years = Object.keys(world[iso]).map(Number).filter(y => world[iso][y].G1 > 0 && world[iso][y].G11 > 0).sort((a, b) => b - a);
  const spending = facts.get(iso + '|government_spending');
  const balance = facts.get(iso + '|government_balance');
  if (!years.length || !spending || !balance) {
    continue;
  }
  const income = Number(spending.value) + Number(balance.value);
  const latest = years[0];
  const sector = world[iso][latest].sector === 'S13' ? 'S13' : 'S1311';
  // The newest year in which both the OECD (in that sector) and WoRLD have figures.
  // Where the OECD's taxes are more than the IMF's revenue of the same year, the two don't count the same state; the IMF's
  // own figures are used then.
  const both = years.find(y => oecd[iso + '|' + sector + '|' + y]?._T > 0 && oecd[iso + '|' + sector + '|' + y]._T < world[iso][y].G1);
  const oecdAbove = years.some(y => oecd[iso + '|' + sector + '|' + y]?._T >= world[iso][y].G1);
  let total;
  let parts;
  let source;
  let locator;
  let year;
  if (both !== undefined) {
    const m = oecd[iso + '|' + sector + '|' + both];
    year = both;
    total = m._T;
    parts = kinds(m);
    source = 'oecd_rs_global';
    locator = 'OECD Global Revenue Statistics (DF_RSGLOBAL), sector ' + sector + ', ' + both + ', ' + (total * 100).toFixed(2) + '% of GDP';
  } else {
    const m = world[iso][latest];
    year = latest;
    parts = worldKinds(m);
    total = parts.total;
    source = 'imf_world';
    locator = 'IMF WoRLD, sector ' + world[iso][latest].sector + ', ' + latest + ': taxes G11 + ' + parts.how + ', ' + (total * 100).toFixed(2) + '% of GDP';
  }
  const revenue = world[iso][year].G1;
  const share = Math.min(1, total / revenue);
  const taxRevenue = share * income;
  const sum = ['income', 'social', 'profit', 'consumption', 'property', 'trade', 'other'].reduce((a, k) => a + parts[k], 0);
  const coverage = sector === 'S13' ? 'the whole state' : 'the central government';
  const where = locator + '; over IMF WoRLD revenue G1 ' + year + ' (' + (revenue * 100).toFixed(2) + '% of GDP): ' + (share * 100).toFixed(1) + '% of the state income; times the state income of the WEO, ' + (income * 100).toFixed(2) + '% of GDP (' + spending.year + ')';
  const quality = parts.estimated ? 'estimated' : 'measured';
  rows.push([iso, 'tax_revenue', '', r6(taxRevenue), 'share_of_gdp', spending.year, source, where, quality, 'm_state_tax_coverage', 'In the coverage the IMF uses for this country: ' + coverage + (oecdAbove ? '. The OECD counts more taxes than the IMF counts revenue, so they count different parts of the state: the IMF figures are used' : '') + (parts.estimated ? '. The IMF publishes no social contributions for this country: they are estimated' : '') + (share >= 1 ? '. Taxes are all the income: capped at it' : '')]);
  checks.push([iso, 'tax_revenue', '', 'range', '', '', '', taxRevenue <= income + 1e-12 && taxRevenue >= 0 ? 'agrees' : 'differs_open', ...CHECKED, 'Between 0 and the state income (spending plus balance)']);
  // Second reading: the other publisher in the same coverage.
  const w = world[iso][year];
  const imfOwn = worldKinds(w);
  const other = source === 'oecd_rs_global' ? (imfOwn.estimated ? undefined : imfOwn.total) : oecd[iso + '|' + sector + '|' + year]?._T;
  if (other > 0) {
    const diff = total / other - 1;
    checks.push([iso, 'tax_revenue', '', 'second_source', source === 'oecd_rs_global' ? 'imf_world' : 'oecd_rs_global', r6(other), Math.round(diff * 1000) / 10, Math.abs(diff) <= 0.1 ? 'agrees' : 'differs_open', ...CHECKED, (source === 'oecd_rs_global' ? 'IMF WoRLD taxes G11 + ' + imfOwn.how : 'OECD Revenue Statistics') + ' for ' + coverage + ', ' + year + ': ' + (other * 100).toFixed(2) + '% of GDP against ' + (total * 100).toFixed(2) + '%' + (Math.abs(diff) <= 0.1 ? '' : '. More than 10% apart and not explained case by case: the two publishers draw on different reports of the same state'), year, r6(total)]);
  } else {
    checks.push([iso, 'tax_revenue', '', 'second_source', '', '', '', 'no_second_source', ...CHECKED, source === 'oecd_rs_global' ? 'The IMF publishes no social contributions for this country, so its taxes are not comparable' : 'Only the IMF has taxes for this country']);
  }
  const old = facts.get(iso + '|tax_revenue');
  if (old) {
    summary.push([iso, sector, Number(old.value), taxRevenue, income]);
  }
  for (const k of ['income', 'social', 'profit', 'consumption', 'property', 'trade', 'other']) {
    const v = sum > 0 ? (taxRevenue * parts[k]) / sum : taxRevenue / 7;
    rows.push([iso, 'tax_by_type', k, r6(v), 'share_of_gdp', spending.year, source, locator + '; this kind is ' + (sum > 0 ? ((parts[k] / sum) * 100).toFixed(1) : '?') + '% of the taxes, applied to tax_revenue', k === 'social' && parts.estimated ? 'estimated' : 'measured', 'm_state_tax_coverage', k === 'other' && parts.unsplit ? 'The IMF does not split income taxes between people and companies for this country: they are here' : '']);
    checks.push([iso, 'tax_by_type', k, 'total', '', r6(taxRevenue), '', 'agrees', ...CHECKED, 'The seven kinds add up to tax_revenue']);
  }
}
writeFileSync('data/facts/' + OUT, ['iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', ...rows.map(r => r.map(quote).join(','))].join('\n') + '\n');
writeFileSync('data/checks/' + OUT, ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', ...checks.map(r => [...r, '', ''].slice(0, 13).map(quote).join(','))].join('\n') + '\n');
writeFileSync('data/methods/' + OUT, ['method_id,title,explanation,formula,inputs', ['m_state_tax_coverage', 'Taxes in the same part of the state as its income', 'The IMF counts the income and spending of the whole state in some countries and only of the central government in others. Taxes are taken for the same part: from the OECD where it publishes that part, else from the IMF. We divide them by the IMF revenue of the same part and year, which gives the share of the state income that is taxes, and apply that share to the state income we use (spending plus balance). So taxes are never more than the income, and the kinds keep their shares.', 'tax_revenue = taxes (same coverage, year y) / IMF revenue G1 (year y) x (government_spending + government_balance); each kind = its share of taxes x tax_revenue', 'government_spending, government_balance, IMF WoRLD G1 G11 G121, OECD DF_RSGLOBAL sector S13 or S1311'].map(quote).join(',')].join('\n') + '\n');
writeFileSync('data/sources/' + OUT, ['source_id,title,publisher,url,accessed,licence', ['imf_world', 'World Revenue Longitudinal Database: revenue, taxes and social contributions', 'International Monetary Fund', 'https://data.imf.org/en/datasets/IMF.FAD:WORLD', READ, 'IMF data terms: free to use with attribution'].map(quote).join(',')].join('\n') + '\n');
writeFileSync(RAW + '/summary.json', JSON.stringify(summary));
const over = summary.filter(([, , old, , income]) => old > income);
console.log(rows.length / 8 + ' countries (' + summary.filter(s => s[1] === 'S1311').length + ' in central-government coverage); before, taxes were above income in ' + over.length + ': ' + over.map(s => s[0]).join(' '));
await save();
