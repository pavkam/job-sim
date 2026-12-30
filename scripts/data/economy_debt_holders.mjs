// To whom the state owes its debt, abroad and at home, as shares that add up to 1: public_debt_held_by, by holder.
// abroad; central_bank; banks; funds (insurers, pension and investment funds, other finance); others (households, companies,
// public bodies). In this order of sources:
//   1. EU and Norway: Eurostat gov_10dd_ggd, consolidated gross debt of general government at face value, by holder.
//   2. United Kingdom: its Debt Management Office, holders of government bonds (figures of the ONS), market value.
//   3. United States: Federal Reserve Z.1, Treasury securities (F3.2.s) and municipal securities (F3.4.s), market value.
//   4. Others: what the central bank, the banks and other finance tell the IMF that the state owes them (Monetary and Financial
//      Statistics, claims on central, state and local government), over its gross debt (IMF WEO). The part abroad is the
//      record public_debt_held_abroad, else public debt abroad from the World Bank (estimated); others are the rest.
// Countries whose parts can't be right (a change of currency, claims that are not in the debt) are left out and listed.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { readTable, toCsv } from './lib/csv.mjs';
import { pdfText } from './lib/pdf.mjs';

const RAW = 'data/raw/debt_holders';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const IMF = 'https://api.imf.org/external/sdmx/2.1/data/';
const CSV = ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0'];
mkdirSync(RAW, { recursive: true });
const get = (name, url, extra = []) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    execFileSync('curl', ['-s', '-f', '-L', '--compressed', '-m', '900', '-A', UA, ...extra, '-o', path, url]);
  }
  return path;
};

const HOLDERS = ['abroad', 'central_bank', 'banks', 'funds', 'others'];
const facts = [];
const checks = [];
const CHK = { checked_by: 'researcher-3', checked_on: READ, second_source_id: '', second_value: '', difference_pct: '', second_year: '' };
const sig = (x) => Number(x.toPrecision(4));
const pct = (x) => (100 * x).toFixed(0) + '%';
const check = (iso3, category, o) => checks.push({ iso3, indicator: 'public_debt_held_by', category, ...CHK, ...o });
const put = (iso3, parts, o) => {
  for (const h of HOLDERS) {
    facts.push({ iso3, indicator: 'public_debt_held_by', category: h, value: sig(parts[h]), unit: 'share', year: o.year, source_id: o.source, locator: o.locator, quality: o.estimated ? 'estimated' : 'measured', method_id: o.method, note: o.note?.[h] ?? o.note?.all ?? '' });
    const sum = HOLDERS.reduce((a, k) => a + parts[k], 0);
    check(iso3, h, { check: 'total', result: Math.abs(sum - 1) < 0.002 ? 'agrees' : 'differs_open', note: 'The five holders add up to ' + sum.toFixed(3) + '.' });
  }
};
const known = new Map(); // public_debt_held_abroad
for (const f of readdirSync('data/facts')) {
  readTable('data/facts/' + f).filter((r) => r.indicator === 'public_debt_held_abroad').forEach((r) => known.set(r.iso3, { v: Number(r.value), source: r.source_id, year: r.year }));
}
const done = new Set();
const compareAbroad = (iso3, v, source) => {
  const k = known.get(iso3);
  if (k && k.source !== source) {
    const gap = Math.abs(k.v - v);
    check(iso3, 'abroad', { check: 'second_source', second_source_id: k.source, second_value: sig(k.v), second_year: k.year, difference_pct: +((k.v / v - 1) * 100).toFixed(1), result: gap <= 0.03 ? 'agrees' : 'differs_open', note: 'The World Bank\'s table of public debt has ' + pct(k.v) + ' owed abroad' + (gap <= 0.03 ? '.' : ', which is ' + (100 * gap).toFixed(0) + ' points away. The reason was not found.') });
  } else {
    check(iso3, 'abroad', { check: 'second_source', result: 'no_second_source', note: 'No second table by holder was found.' });
  }
};

// 4a. The IMF's figures of banks, first read here because they check Eurostat too
const byKey = (path, year, value) => {
  const out = new Map();
  for (const l of readFileSync(path, 'utf8').split('\n').slice(1)) {
    const c = l.split(',');
    if (c.length > value && c[value] !== '') {
      out.set([c[1], c[2], c[year]].join('|'), Number(c[value]));
    }
  }
  return out;
};
const MFS = {
  central_bank: { flow: 'MFS_CBS', codes: ['S121_A_ACO_S1311MIXED_CBS', 'S121_A_ACO_S13M1_CBS'] },
  banks: { flow: 'MFS_ODC', codes: ['ODCORP_A_ACO_S1311MIXED_ODCS', 'ODCORP_A_ACO_S13M1_ODCS'] },
  funds: { flow: 'MFS_OFC', codes: ['S12R_A_ACO_S1311MIXED_OFCS', 'S12R_A_ACO_S13M1_OFCS'] },
};
for (const [h, m] of Object.entries(MFS)) {
  m.data = byKey(get('mfs_' + h + '.csv', IMF + 'IMF.STA,' + m.flow + '/*.' + m.codes.join('+') + '.XDC.A?startPeriod=2023', CSV), 5, 6);
}
const weo = byKey(get('weo_debt.csv', IMF + 'IMF.RES,WEO/*.GGXWDG_NGDP+NGDP+NGDPD.A?startPeriod=2023', CSV), 4, 5);
const debtOf = (iso3, year, money) => ((weo.get(iso3 + '|GGXWDG_NGDP|' + year) ?? NaN) / 100) * (weo.get(iso3 + '|' + money + '|' + year) ?? NaN);
const mfs = (iso3, h, year) => {
  const [central, local] = MFS[h].codes.map((c) => MFS[h].data.get([iso3, c, year].join('|')));
  return central === undefined ? undefined : (central + (local ?? 0)) / debtOf(iso3, year, 'NGDP');
};

// 1. Eurostat
const wb = JSON.parse(readFileSync(get('wb_countries.json', 'https://api.worldbank.org/v2/country?format=json&per_page=400'), 'utf8'))[1];
const iso3Of = (two) => (two === 'EL' ? 'GRC' : wb.find((c) => c.iso2Code === two)?.id);
const eu = JSON.parse(readFileSync(get('eurostat_holders.json', 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_ggd?format=JSON&lang=EN&na_item=GD&sector=S13&maturity=TOTAL&unit=MIO_NAC&sinceTimePeriod=2021'), 'utf8'));
const keys = eu.id.map((d) => Object.entries(eu.dimension[d].category.index).sort((a, b) => a[1] - b[1]).map((e) => e[0]));
const euro = new Map();
for (const [k, v] of Object.entries(eu.value)) {
  let rest = Number(k);
  const at = {};
  for (let i = eu.id.length - 1; i >= 0; i--) {
    at[eu.id[i]] = keys[i][rest % eu.size[i]];
    rest = Math.floor(rest / eu.size[i]);
  }
  const id = at.geo + '|' + at.time;
  euro.set(id, { ...euro.get(id), [at.sector2]: v });
}
const euLeft = [];
for (const two of keys[eu.id.indexOf('geo')].filter((g) => g.length === 2)) {
  const year = [...keys[eu.id.indexOf('time')]].reverse().find((y) => ['S1_S2', 'S2', 'S121', 'S122_S123', 'S124-S129'].every((s) => euro.get(two + '|' + y)?.[s] !== undefined));
  const iso3 = iso3Of(two);
  if (!year || !iso3) {
    euLeft.push(two);
    continue;
  }
  const q = euro.get(two + '|' + year);
  const of = (s) => q[s] / q.S1_S2;
  const parts = { abroad: of('S2'), central_bank: of('S121'), banks: of('S122_S123'), funds: of('S124-S129') };
  parts.others = Math.max(0, 1 - parts.abroad - parts.central_bank - parts.banks - parts.funds);
  put(iso3, parts, { year, source: 'eurostat_gov_10dd_ggd', method: 'm_debt_holders', locator: 'gov_10dd_ggd, GD, S13, TOTAL, MIO_NAC, ' + two + ', ' + year + ', sector2 S2, S121, S122_S123, S124-S129 over S1_S2' });
  done.add(iso3);
  compareAbroad(iso3, parts.abroad, 'eurostat_gov_10dd_ggd');
  for (const h of ['central_bank', 'banks']) {
    const y = [year, String(Number(year) - 1)].find((x) => mfs(iso3, h, x) >= 0);
    // Bulgaria: the IMF has the banks in leva and the debt in euros.
    if (y && iso3 !== 'BGR') {
      const v = mfs(iso3, h, y);
      const gap = Math.abs(v - parts[h]);
      check(iso3, h, { check: 'second_source', second_source_id: 'imf_mfs', second_value: sig(v), second_year: y, difference_pct: parts[h] ? +((v / parts[h] - 1) * 100).toFixed(1) : '', result: gap <= 0.05 ? 'agrees' : 'differs_open', note: 'What the state owes them by their own books, as the IMF has it, over the debt: ' + pct(v) + (gap <= 0.05 ? '.' : '. The reason for the difference was not found.') });
    }
  }
}

// 2. United Kingdom
{
  const t = pdfText(get('dmo_jul_sep26.pdf', 'https://www.dmo.gov.uk/media/rtfb2i0z/jul-sep26.pdf')).replace(/\s+/g, ' ');
  const row = (name) => {
    const m = t.match(new RegExp(name.replace(/[()]/g, '\\$&') + ' (?:[\\d,]+ ){3}([\\d,]+) '));
    if (!m) {
      throw new Error('Debt Management Office: no row ' + name);
    }
    return Number(m[1].replace(/,/g, ''));
  };
  const all = row('TOTAL');
  const parts = {
    abroad: row('Overseas') / all,
    central_bank: row('Bank of England (Asset Purchase Facility)') / all,
    banks: row('Monetary financial institutions') / all,
    // The table joins other finance with companies; nearly all of it is finance, such as investment funds.
    funds: (row('Insurance companies and pension funds') + row('Other financial institutions and private non-financial corporations')) / all,
  };
  parts.others = 1 - parts.abroad - parts.central_bank - parts.banks - parts.funds;
  put('GBR', parts, { year: '2026', source: 'uk_dmo_holders', method: 'm_debt_holders', locator: 'Quarterly Review, July to September 2026, table Gilt holdings, column Q2 2026', note: { all: 'Government bonds only, at market value, middle of 2026.', funds: 'Insurers and pension funds, and other finance together with companies, which the table does not tell apart. Middle of 2026.' } });
  done.add('GBR');
  compareAbroad('GBR', parts.abroad, 'uk_dmo_holders');
}

// 3. United States
{
  const zip = get('z1.zip', 'https://www.federalreserve.gov/releases/z1/current/z1_csv_files.zip');
  const last = (file) => {
    const rows = execFileSync('unzip', ['-p', zip, 'csv/' + file + '.csv']).toString().trim().split(/\r?\n/).map((l) => l.split(','));
    return { quarter: rows.at(-1)[0], at: new Map(rows[0].map((h, i) => [h.replace('.Q', ''), Number(rows.at(-1)[i])])) };
  };
  const GROUPS = {
    abroad: ['LM263061105', 'LM263062003'],
    central_bank: ['LM713061103'],
    banks: ['LM763061100', 'LM753061103', 'LM743061103', 'LM473061105', 'LM733061103', 'LM763062005', 'LM753062003', 'LM743062003', 'LM473062005'],
    others: ['LM153061105', 'LM103061103', 'LM113061003', 'LM213061103', 'LM153062005', 'LM103062003', 'LM113062003', 'LM213062003'],
  };
  const t = last('F3_2_s');
  const m = last('F3_4_s');
  const all = t.at.get('FL893061105') + m.at.get('FL893062005');
  const value = (code) => {
    const v = t.at.get(code) ?? m.at.get(code);
    if (!Number.isFinite(v)) {
      throw new Error('Z.1: no series ' + code);
    }
    return v;
  };
  const parts = Object.fromEntries(Object.entries(GROUPS).map(([h, c]) => [h, c.reduce((a, x) => a + value(x), 0) / all]));
  parts.funds = 1 - parts.abroad - parts.central_bank - parts.banks - parts.others;
  put('USA', parts, { year: t.quarter.slice(0, 4), source: 'us_fed_z1', method: 'm_debt_holders', locator: 'Z.1, ' + t.quarter + ', tables F3.2.s and F3.4.s, holders of Treasury and municipal securities over FL893061105 + FL893062005', note: { all: 'Bonds of the federal state, the states and the towns, at market value. What the federal state owes its own funds is not in it.', others: 'Households, companies, and states and towns that hold federal bonds.' } });
  done.add('USA');
  compareAbroad('USA', parts.abroad, 'us_fed_z1');
}

// 4b. The rest
const ppg = new Map();
for (const r of JSON.parse(readFileSync(get('wb_public_abroad.json', 'https://api.worldbank.org/v2/country/all/indicator/DT.DOD.DPPG.CD?format=json&date=2023:2025&per_page=20000'), 'utf8'))[1]) {
  if (r.value !== null) {
    ppg.set(r.countryiso3code + '|' + r.date, r.value);
  }
}
const left = [];
// Zimbabwe changed its money in 2024, and the books of its banks and its debt are not in the same one for sure.
const CHANGED_MONEY = new Set(['ZWE']);
let guessed = 0;
for (const iso3 of readTable('data/taxonomy/countries.csv').map((c) => c.iso3).sort()) {
  if (done.has(iso3) || CHANGED_MONEY.has(iso3)) {
    continue;
  }
  const year = ['2025', '2024', '2023'].find((y) => mfs(iso3, 'central_bank', y) >= 0 && mfs(iso3, 'banks', y) >= 0);
  if (!year) {
    continue;
  }
  const k = known.get(iso3);
  const owed = ppg.get(iso3 + '|' + year);
  const abroad = k?.v ?? (owed === undefined ? undefined : owed / debtOf(iso3, year, 'NGDPD'));
  const parts = { abroad, central_bank: mfs(iso3, 'central_bank', year), banks: mfs(iso3, 'banks', year), funds: mfs(iso3, 'funds', year) ?? 0 };
  const hasFunds = parts.funds > 0;
  const home = parts.central_bank + parts.banks + parts.funds;
  if (!(abroad >= 0)) {
    left.push(iso3 + ' nothing on what is owed abroad');
    continue;
  }
  if (abroad + home > 1.1 || (home < 0.1 * (1 - abroad) && abroad < 0.8)) {
    left.push(iso3 + ' parts of ' + (abroad + home).toFixed(2));
    continue;
  }
  const over = abroad + home > 1;
  if (over) {
    for (const h of ['central_bank', 'banks', 'funds']) {
      parts[h] *= (1 - abroad) / home;
    }
  }
  parts.others = over ? 0 : 1 - abroad - home;
  guessed += k ? 0 : 1;
  put(iso3, parts, { year, source: 'imf_mfs', method: 'm_debt_holders_books', estimated: !k, locator: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, ' + iso3 + ', ' + year + ', claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP',
    note: {
      abroad: k ? 'The record public_debt_held_abroad, ' + k.year + '.' : 'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.',
      funds: hasFunds ? '' : 'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
      others: (over ? 'The other holders together report ' + pct(abroad + home) + ' of the debt, so nothing is left here and the holders at home were scaled down.' : 'What is left of the debt.') + (hasFunds ? '' : ' Insurers, pension and investment funds are in it.'),
      all: over ? 'Scaled down, as all holders together report ' + pct(abroad + home) + ' of the debt.' : '',
    } });
  for (const h of HOLDERS) {
    check(iso3, h, { check: 'second_source', result: 'no_second_source', note: 'No second table by holder was found for this country.' });
  }
  done.add(iso3);
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/economy_debt_holders.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
const src = (source_id, title, publisher, url, licence) => ({ source_id, title, publisher, url, accessed: READ, licence });
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  src('imf_mfs', 'Monetary and Financial Statistics, claims of central banks, banks and other finance on the state', 'International Monetary Fund', IMF + 'IMF.STA,MFS_CBS/', 'IMF data terms: free to use with attribution'),
  src('uk_dmo_holders', 'Quarterly Review, July to September 2026, holders of government bonds', 'United Kingdom Debt Management Office', 'https://www.dmo.gov.uk/media/rtfb2i0z/jul-sep26.pdf', 'quoted for single figures; no terms found on its site'),
  src('us_fed_z1', 'Financial Accounts of the United States, holders of Treasury and municipal securities', 'Board of Governors of the Federal Reserve System', 'https://www.federalreserve.gov/releases/z1/', 'Public domain (work of the US government)'),
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_debt_holders', title: 'To whom the state owes its debt', explanation: 'One table of the statistical office, the debt office or the central bank lists who holds the debt of the state. We divide each holder by the whole, so the shares add up to 1.\n\nFunds are insurers, pension funds, investment funds and other finance. Others are households, companies and public bodies. In the euro area, what the European Central Bank itself holds counts as abroad.', formula: 'debt held by the group / all the debt in the table', inputs: 'public_debt_held_by' },
  { method_id: 'm_debt_holders_books', title: 'To whom the state owes its debt, from the books of the banks', explanation: 'Where no table lists the holders, we ask the holders. The central bank, the banks and other finance report to the IMF what the state owes them. We divide each by the gross debt of the state. The part abroad comes from another record, and what is then left belongs to others: households, companies and public bodies.\n\nThe pieces come from different tables, and banks count at market value while the debt is counted at its nominal value. So the parts can be a few points off. Where they add up to more than 1.1, we leave the country out.', formula: 'claims on the state / gross debt; others = 1 - abroad - central bank - banks - funds', inputs: 'public_debt_held_abroad' },
]);
const show = (iso3) => iso3 + ' ' + HOLDERS.map((h) => pct(facts.find((f) => f.iso3 === iso3 && f.category === h)?.value ?? NaN)).join('/');
console.log(done.size, 'countries,', guessed, 'with an estimate of the part abroad;', checks.filter((c) => c.result === 'differs_open').length, 'open checks');
console.log([...done].map(show).join(' | '));
console.log('left out:', left.join(', '), '| EU:', euLeft.join(' '));
