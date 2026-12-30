// How strict banks are with loans to households, by quarter: the net share of banks that tightened their standards
// (tightened minus eased) in the ECB Bank Lending Survey and the Federal Reserve Senior Loan Officer Opinion Survey,
// and the share of new home loans in the euro area with a variable rate (ECB bank interest rate statistics).
// Writes data/build/household_lending.csv. Raw files go to data/raw/lending (RESUME=1 reuses them).
// Downloads are data: they are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { curl } from './lib/download.mjs';

const RAW = 'data/raw/lending';
const UA = 'Mozilla/5.0 (data research)';
const ECB = 'https://data-api.ecb.europa.eu/service/data/';
mkdirSync(RAW + '/sloos', { recursive: true });

const fetchTo = (url, file) => {
  const path = RAW + '/' + file;
  if (!(process.env.RESUME === '1' && existsSync(path))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', path, url]);
  }
  return path;
};
const parseCsv = text => {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
      } else {
        cell += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ',') {
      row.push(cell);
      cell = '';
    } else if (c === '\n') {
      row.push(cell.replace(/\r$/, ''));
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += c;
    }
  }
  if (cell !== '' || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  const [head, ...body] = rows;
  return body.filter(r => r.length === head.length).map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};

const out = [];
// Both surveys date a round by the quarter in which banks are asked; the answers are about the three months before.
// Here each figure is dated by the quarter it describes: the ECB round of January 2009 reads as 2008-Q4, as in its report.
const quarterBefore = period => {
  const [year, quarter] = period.split('-Q').map(Number);
  return quarter === 1 ? year - 1 + '-Q4' : year + '-Q' + (quarter - 1);
};
const add = (iso3, indicator, category, value, unit, period, source, locator, note) =>
  out.push({ iso3, indicator, category, value, unit, period, source, locator, note });

// ECB Bank Lending Survey: credit standards, loans to households, last three months, net percentage.
// The euro area is weighted by each country's loans; a single country's figure is the plain net share of its banks.
const ISO = { U2: 'EMU', DE: 'DEU', ES: 'ESP', FR: 'FRA', GR: 'GRC', IE: 'IRL', IT: 'ITA', NL: 'NLD', PT: 'PRT' };
const PURPOSE = { H: 'house_purchase', C: 'consumer_credit' };
const blsFiles = [
  fetchTo(ECB + 'BLS/Q.U2.ALL.Z.H.H+C.B3.ST.S.WFNET?format=csvdata&startPeriod=2003', 'ecb_bls_u2_net.csv'),
  fetchTo(ECB + 'BLS/Q.DE+ES+FR+GR+IE+IT+NL+PT.ALL.Z.H.H+C.B3.ST.S.FNET?format=csvdata&startPeriod=2003', 'ecb_bls_countries_net.csv'),
];
for (const path of blsFiles) {
  for (const r of parseCsv(readFileSync(path, 'utf8'))) {
    if (r.OBS_VALUE === '') {
      continue;
    }
    add(
      ISO[r.REF_AREA],
      'lending_standards_net_tightening',
      PURPOSE[r.BLS_COUNT_DETAIL],
      Math.round(Number(r.OBS_VALUE) * 100) / 100,
      'percent',
      quarterBefore(r.TIME_PERIOD),
      'ecb_bls',
      r.KEY + ', round ' + r.TIME_PERIOD,
      r.REF_AREA === 'U2'
        ? 'Banks that tightened minus banks that eased, weighted by the loans of each country, past three months'
        : 'Banks that tightened minus banks that eased, past three months; few banks are asked in a small country',
    );
  }
}

// Federal Reserve SLOOS, all domestic banks. Mortgages: all mortgages to 2007 Q1, then prime, then GSE-eligible
// from 2015 when the survey split home loans again. Other consumer loans: excluding credit cards to 2011 Q1,
// excluding credit cards and car loans after it.
const zip = fetchTo('https://www.federalreserve.gov/datadownload/Output.aspx?rel=SLOOS&filetype=zip', 'sloos_ddp.zip');
execFileSync('unzip', ['-o', '-q', zip, 'SLOOS_data.xml', '-d', RAW + '/sloos']);
const xml = readFileSync(RAW + '/sloos/SLOOS_data.xml', 'utf8');
const SLOOS = {};
for (const m of xml.matchAll(/<kf:Series [^>]*SERIES_NAME="([^"]+)"[^>]*>([\s\S]*?)<\/kf:Series>/g)) {
  SLOOS[m[1]] = [...m[2].matchAll(/OBS_VALUE="([^"]*)" TIME_PERIOD="(\d{4})-(\d\d)-\d\d"/g)]
    .filter(o => o[1] !== '' && o[1] !== 'NA')
    .map(o => [o[2] + '-Q' + Math.ceil(Number(o[3]) / 3), Number(o[1])]);
}
const US = [
  ['house_purchase', 'H0.SUBLPDHMS_N.Q', '', '2007-Q1', 'All home loans'],
  ['house_purchase', 'SUBLPDHMSP_N.Q', '2007-Q2', '2014-Q4', 'Prime home loans'],
  ['house_purchase', 'SUBLPDHMSE_N.Q', '2015-Q1', '9999', 'Home loans that Fannie Mae or Freddie Mac can buy'],
  ['credit_cards', 'SUBLPDCLCS_N.Q', '', '9999', 'Credit cards'],
  ['consumer_other', 'SUBLPDCLOS_N.Q', '', '2011-Q1', 'Other consumer loans, car loans included'],
  ['consumer_other', 'SUBLPDCLXS_N.Q', '2011-Q2', '9999', 'Other consumer loans, car loans not included'],
  ['car_loans', 'SUBLPDCLAS_N.Q', '', '9999', 'Car loans'],
];
for (const [category, name, from, to, words] of US) {
  if (!SLOOS[name]) {
    throw new Error('SLOOS has no series ' + name);
  }
  for (const [period, value] of SLOOS[name]) {
    if (period >= from && period <= to) {
      add('USA', 'lending_standards_net_tightening', category, value, 'percent', quarterBefore(period), 'fed_sloos', name + ', round ' + period, words + ': banks that tightened minus banks that eased, past three months');
    }
  }
}

// Euro area: share of new home loans with a variable rate or one fixed for a year at most, by year.
const mir = parseCsv(readFileSync(fetchTo(ECB + 'MIR/M.U2.B.A2C.F+A.B.A.2250.EUR.N?format=csvdata&startPeriod=2003', 'ecb_mir_u2_hp.csv'), 'utf8'));
const sums = {};
for (const r of mir) {
  const year = r.TIME_PERIOD.slice(0, 4);
  sums[year] ??= { F: 0, A: 0, months: 0 };
  sums[year][r.KEY.split('.')[5]] += Number(r.OBS_VALUE);
  if (r.KEY.split('.')[5] === 'A') {
    sums[year].months++;
  }
}
for (const [year, s] of Object.entries(sums)) {
  if (s.months === 12 && s.F > 0) {
    add('EMU', 'variable_rate_share_new_mortgages', '', Math.round((s.F / s.A) * 10000) / 10000, 'share', year, 'ecb_mir', 'MIR.M.U2.B.A2C.F.B.A.2250.EUR.N over MIR.M.U2.B.A2C.A.B.A.2250.EUR.N, summed over the 12 months', 'New home loans with a variable rate or a rate fixed for a year at most, as a share of all new home loans');
  }
}

const q = v => (/[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
const cols = ['iso3', 'indicator', 'category', 'value', 'unit', 'period', 'source', 'locator', 'note'];
out.sort((a, b) => (a.iso3 + a.indicator + a.category + a.period).localeCompare(b.iso3 + b.indicator + b.category + b.period));
mkdirSync('data/build', { recursive: true });
writeFileSync('data/build/household_lending.csv', [cols.join(','), ...out.map(r => cols.map(c => q(r[c])).join(','))].join('\n') + '\n');
console.log(out.length + ' rows');
