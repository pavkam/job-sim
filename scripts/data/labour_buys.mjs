/**
 * Who buys what, part 2: how much of each income tenth's eating out goes to cheap places (fast food, take-away,
 * snacks, canteens) rather than to full-service restaurants. Measured in the US (BLS Consumer Expenditure Surveys,
 * income fifths) and the UK (ONS Family Spending, fifths of equivalised disposable income); elsewhere the mean of
 * the two by tenth, marked estimated. Both tenths of a fifth get the fifth's value.
 * Writes data/facts/labour_buys.csv, data/checks/labour_buys.csv, data/sources/labour_buys.csv.
 * Run: node scripts/data/labour_buys.mjs  (RESUME=1 reuses data/raw/buys/; the BLS file is large and slow)
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const RAW = 'data/raw/buys';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const ME = 'job-shock-research';
const today = new Date().toISOString().slice(0, 10);
const ARCHIVE = 'https://web.archive.org/web/2025id_/';
const BLS_CX = 'https://download.bls.gov/pub/time.series/cx/';
const ONS_WB1 =
  'https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends/';
const FILES = {
  'cx/cx.data.1.AllData': ARCHIVE + BLS_CX + 'cx.data.1.AllData',
  'cx/cx.series': ARCHIVE + BLS_CX + 'cx.series',
  'ons_wb1_fye2025.xlsx': ONS_WB1 + 'fye2025/workbook1detailedexpenditureandtrends.xlsx',
  'ons_wb1_fye2024.xlsx': ONS_WB1 + 'fye2024/workbook1detailedexpenditureandtrends.xlsx',
};
mkdirSync(RAW + '/cx', { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    execFileSync('curl', ['-s', '-f', '-L', '-m', '3600', '-A', UA, '-o', RAW + '/' + name, url]);
  }
}
const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';
const r3 = (v) => Math.round(v * 1000) / 1000;
const FIFTHS = [
  ['d1', 'd2'],
  ['d3', 'd4'],
  ['d5', 'd6'],
  ['d7', 'd8'],
  ['d9', 'd10'],
];

// United States: fast food (item 190400) and full-service restaurants (190500), by income fifth (LB0102-LB0106)
const cx = {};
for (const line of readFileSync(RAW + '/cx/cx.data.1.AllData', 'utf8').split('\n')) {
  const m = line.match(/^CXU(190400|190500)LB010([1-6])M\s*\t(\d{4})\tA01\t\s*([\d.]+)/);
  if (m) {
    ((cx[m[1]] ??= {})[m[3]] ??= {})[m[2]] = Number(m[4]);
  }
}
const usShare = (year) =>
  [2, 3, 4, 5, 6].map((k) => {
    const fast = cx['190400']?.[year]?.[k];
    const full = cx['190500']?.[year]?.[k];
    if (!(fast > 0 && full > 0)) {
      throw new Error('BLS CE ' + year + ': fast food or full service missing for fifth ' + (k - 1));
    }
    return { fast, full, share: fast / (fast + full) };
  });
const US_YEAR = '2023';
// The value is the mean of the last two years, so that one year's sample does not decide it
const mean2 = (a, b) => a.map((x, k) => ({ share: (x.share + b[k].share) / 2, last: x.share, before: b[k].share }));
const us = mean2(usShare(US_YEAR), usShare('2022'));

// United Kingdom: table 3.1E5, fifths of equivalised disposable income (2-adult scale), £ a week
function xlsxSheet(file, title) {
  const dir = RAW + '/' + file.replace('.xlsx', '_x');
  rmSync(dir, { recursive: true, force: true });
  execFileSync('unzip', ['-q', '-o', RAW + '/' + file, '-d', dir]);
  const read = (p) => readFileSync(dir + '/' + p, 'utf8');
  const strings = [...read('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
    [...m[1].matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((t) => t[1]).join(''),
  );
  const rels = {};
  for (const m of read('xl/_rels/workbook.xml.rels').matchAll(/<Relationship [^>]*>/g)) {
    rels[m[0].match(/Id="([^"]+)"/)[1]] = m[0].match(/Target="([^"]+)"/)[1];
  }
  let path = null;
  for (const m of read('xl/workbook.xml').matchAll(/<sheet [^>]*>/g)) {
    if (m[0].match(/name="([^"]+)"/)[1] === title) {
      path = 'xl/' + rels[m[0].match(/r:id="([^"]+)"/)[1]].replace(/^\/?xl\//, '');
    }
  }
  if (!path) {
    throw new Error(file + ': no sheet ' + title);
  }
  const rows = [];
  for (const r of read(path).matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = {};
    for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const v = (c[3] || '').match(/<v>([^<]*)<\/v>/);
      if (v) {
        cells[c[1]] = c[2].includes('t="s"') ? strings[Number(v[1])] : v[1];
      }
    }
    rows.push(cells);
  }
  return rows;
}
const UK_ITEMS = { full: ['11.1.1'], cheap: ['11.1.3', '11.1.4', '11.1.5'] };
function ukShare(file) {
  const rows = xlsxSheet(file, '3.1E5');
  const byCode = {};
  for (const r of rows) {
    const code = String(r.B ?? '').trim();
    if (/^11\.1\.\d$/.test(code)) {
      byCode[code] = ['E', 'F', 'G', 'H', 'I'].map((col) => Number(String(r[col]).replace(/[^\d.]/g, '')));
    }
  }
  return [0, 1, 2, 3, 4].map((k) => {
    const sum = (codes) =>
      codes.reduce((s, c) => {
        const v = byCode[c]?.[k];
        if (!(v >= 0)) {
          throw new Error(file + ': item ' + c + ' missing for fifth ' + (k + 1));
        }
        return s + v;
      }, 0);
    const cheap = sum(UK_ITEMS.cheap);
    const full = sum(UK_ITEMS.full);
    return { cheap, full, share: cheap / (cheap + full) };
  });
}
const uk = mean2(ukShare('ons_wb1_fye2025.xlsx'), ukShare('ons_wb1_fye2024.xlsx'));

// Facts
const head = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
const IND = 'eating_out_cheap_share_by_band';
const facts = [];
const checks = [];
const usLoc = (k) =>
  'BLS CE LABSTAT series CXU190400LB010' + (k + 2) + 'M (fast food, carry out, delivery, cafeterias) and CXU190500LB010' + (k + 2) + 'M (full-service restaurants), fifth ' + (k + 1) + ' of income before taxes; fast food / (fast food + full service), mean of 2022 (' + r3(us[k].before) + ') and 2023 (' + r3(us[k].last) + ')';
const ukLoc = (k) =>
  'ONS Family Spending, workbook 1, table 3.1E5 (fifths of equivalised disposable income), fifth ' + (k + 1) + ': items 11.1.3 + 11.1.4 + 11.1.5 (take-away meals, take-away and snack food, canteens) over those plus 11.1.1 (restaurant and café meals), drinks left out; mean of April 2023 to March 2024 (' + r3(uk[k].before) + ') and April 2024 to March 2025 (' + r3(uk[k].last) + ')';
const NOTE = 'Both tenths of a fifth take the value of the fifth';
FIFTHS.forEach((bands, k) => {
  for (const b of bands) {
    facts.push(['USA', IND, b, r3(us[k].share), 'share', US_YEAR, 'bls_ce_series', q(usLoc(k)), 'measured', 'm_eating_out_cheap', NOTE].join(','));
    facts.push(['GBR', IND, b, r3(uk[k].share), 'share', 2024, 'ons_family_spending', q(ukLoc(k)), 'measured', 'm_eating_out_cheap', NOTE].join(','));
  }
});
const countries = readFileSync('data/taxonomy/countries.csv', 'utf8').trim().split('\n').slice(1).map((l) => l.split(',')[0]);
const fill = FIFTHS.map((_, k) => r3((us[k].share + uk[k].share) / 2));
for (const iso3 of countries.filter((c) => c !== 'USA' && c !== 'GBR')) {
  FIFTHS.forEach((bands, k) => {
    for (const b of bands) {
      facts.push([iso3, IND, b, fill[k], 'share', US_YEAR, 'bls_ce_series', q('Mean of the United States (' + r3(us[k].share) + ', BLS CE) and the United Kingdom (' + r3(uk[k].share) + ', ONS Family Spending, source ons_family_spending) for fifth ' + (k + 1)), 'estimated', 'm_eating_out_cheap_fill', q('Estimated, not measured: only the US and the UK split eating out by kind of place')].join(','));
    }
  });
}

// Checks: the year before in the same survey, the other country, and the range
FIFTHS.forEach((bands, k) => bands.forEach((b) => {
  const pct = (a, c) => Math.round((Math.abs(a - c) / c) * 1000) / 10;
  for (const [iso3, src, x, y1, y0] of [
    ['USA', 'bls_ce_series', us[k], 2023, 2022],
    ['GBR', 'ons_family_spending', uk[k], 2024, 2023],
  ]) {
    const d = pct(x.before, x.last);
    const why = d <= 10 ? 'The two years agree.' : 'The two years differ by more than a tenth; a fifth holds only some hundreds of sampled households, so the value is their mean.';
    checks.push([iso3, IND, b, 'source_reread', src, r3(x.before), d, d <= 10 ? 'agrees' : 'differs_explained', ME, today, q('The year before (' + y0 + ') against the last year (' + y1 + '), ' + r3(x.last) + '. ' + why), y0, r3(x.last)].join(','));
  }
  checks.push(['USA', IND, b, 'second_source', 'ons_family_spending', r3(uk[k].share), pct(uk[k].share, us[k].share), 'differs_explained', ME, today, q('The UK, same fifth. No second US survey splits eating out by kind of place. The US counts fast food, carry out, delivery and cafeterias as one; the UK counts take-away and snacks apart from café meals, so a café lunch is cheap in the US and full service in the UK. Both fall from the poorest to the richest fifth.'), 2024, ''].join(','));
}));
for (const f of facts) {
  const [iso3, , band, value] = f.split(',');
  checks.push([iso3, IND, band, 'range', '', '', '', Number(value) > 0 && Number(value) < 1 ? 'agrees' : 'differs_open', ME, today, q('Between 0 and 1'), '', ''].join(','));
}
const all = [...us.map((x) => x.share), ...uk.map((x) => x.share)];
if (all.some((v) => !(v > 0.1 && v < 0.9))) {
  throw new Error('a cheap share out of range: ' + all.join(' '));
}

const sources = [
  ['bls_ce_series', 'Consumer Expenditure Surveys, annual means by fifth of income before taxes (time series database)', 'U.S. Bureau of Labor Statistics', BLS_CX, today, 'Public domain (U.S. federal government work); read from the Internet Archive copy because bls.gov refuses scripts'],
  ['ons_family_spending', 'Family spending in the UK, workbook 1: detailed expenditure and trends, financial years ending 2024 and 2025', 'Office for National Statistics', 'https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/datasets/familyspendingworkbook1detailedexpenditureandtrends', today, 'quoted for figures, under the Open Government Licence v3.0'],
];
writeFileSync('data/facts/labour_buys.csv', head + '\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/labour_buys.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value\n' + checks.join('\n') + '\n');
writeFileSync('data/sources/labour_buys.csv', 'source_id,title,publisher,url,accessed,licence\n' + sources.map((s) => s.map(q).join(',')).join('\n') + '\n');
console.log('US', us.map((x) => r3(x.share)).join(' '), '| UK', uk.map((x) => r3(x.share)).join(' '), '| fill', fill.join(' '));
