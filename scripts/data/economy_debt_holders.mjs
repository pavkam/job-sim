// To whom the state owes its debt, abroad and at home, as shares that add up to 1: public_debt_held_by, by holder.
// abroad; central_bank; banks; funds (insurers, pension and investment funds, other finance); others (households, companies,
// public bodies). In this order of sources:
//   1. EU and Norway: Eurostat gov_10dd_ggd, consolidated gross debt of general government at face value, by holder.
//   2. United Kingdom: its Debt Management Office, holders of government bonds (figures of the ONS), market value.
//   3. United States: Federal Reserve Z.1, Treasury securities (F3.2.s) and municipal securities (F3.4.s), market value.
//   4. Others: what the central bank, the banks and other finance tell the IMF that the state owes them (Monetary and Financial
//      Statistics, claims on central, state and local government), over its gross debt (IMF WEO). The part abroad is the
//      record public_debt_held_abroad, else external debt statistics, else public debt abroad from the World Bank (estimated); others are the rest.
//   5. India: who holds its bonds, from the bulletin of its central bank, for the part that is owed at home.
//   6. The rest of the places that can be simulated: what is known (abroad, central bank, banks), and the middle value of similar
//      countries for what isn't (estimated).
//   7. The world: the shares of all these places, each weighted by what its state owes (estimated).
// Countries whose parts can't be right (a change of currency, claims that are not in the debt) are left out and listed.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { donors, median } from './lib/fill.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/debt_holders';
const READ = '2026-12-30';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const IMF = 'https://api.imf.org/external/sdmx/2.1/data/';
const CSV = ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0'];
mkdirSync(RAW, { recursive: true });
const get = (name, url, extra = []) => {
  const path = RAW + '/' + name;
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-s', '-f', '-L', '--compressed', '-m', '900', '-A', UA, ...extra, '-o', path, url]);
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
const FROM_WORLD_BANK = 'Public debt abroad with a guarantee of the state, from the World Bank, over the debt. It also holds debts of public companies, so the share may be too high.';
// What the state owes abroad by the quarterly external debt statistics, end of the year
const owedAbroad = new Map();
for (const d of JSON.parse(readFileSync(get('qeds_state.json', 'https://api.worldbank.org/v2/sources/22/country/all/series/DT.DOD.DECT.CD.GG.AR.US/time/all?format=json&per_page=30000'), 'utf8')).source.data) {
  const at = Object.fromEntries(d.variable.map((x) => [x.concept, x.id]));
  if (d.value !== null && at.Time.endsWith('Q4')) {
    owedAbroad.set(at.Country + '|' + at.Time.slice(2, 6), d.value);
  }
}
// Taiwan is in neither table. Its central bank: long-term debt abroad of the public sector; the short-term part is its own repo deals.
{
  const row = pdfText(get('tw_edebt.pdf', 'https://www.cbc.gov.tw/public/data/economic/statistics/bop/english/hist_eDebt1.pdf')).match(/^2025 [\d,]+ [\d,]+ ([\d,]+) /m);
  if (!row) {
    throw new Error('Central Bank of Taiwan: no row for 2025');
  }
  owedAbroad.set('TWN|2025', Number(row[1].replaceAll(',', '')) * 1e6);
}
const left = [];
// The part of the debt that is owed abroad: a table of public debt, else external debt statistics, else what the World Bank counts of poorer countries
const abroadOf = (iso3, year) => {
  const k = known.get(iso3);
  if (k) {
    return { v: k.v, measured: true, year: k.year, from: 'public_debt_held_abroad ' + k.year, note: 'The record public_debt_held_abroad, ' + k.year + '.' };
  }
  const q = ['2025', '2024', '2023'].find((y) => owedAbroad.get(iso3 + '|' + y) / debtOf(iso3, y, 'NGDPD') <= 0.98);
  if (q) {
    return { v: owedAbroad.get(iso3 + '|' + q) / debtOf(iso3, q, 'NGDPD'), measured: true, year: q, from: (iso3 === 'TWN' ? 'Central Bank of Taiwan, table A1, long-term external public debt' : 'World Bank external debt statistics DT.DOD.DECT.CD.GG.AR.US') + ' over WEO debt, end of ' + q, note: 'What the state owes abroad at the end of ' + q + ', from external debt statistics, over all its debt.' };
  }
  const v = ppg.get(iso3 + '|' + year) / debtOf(iso3, year, 'NGDPD');
  return v >= 0 ? { v, measured: false, year, from: 'World Bank DT.DOD.DPPG.CD over WEO debt, ' + year, note: FROM_WORLD_BANK } : undefined;
};

// 5. India: central bonds, state bonds and treasury bills, each with its own total
{
  const t = readFileSync(get('rbi_owner.html', 'https://rbi.org.in/Scripts/BS_ViewBulletin.aspx?Id=24642'), 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
  if (!t.includes('Date : Nov 25, 2026') || !t.includes('Mar. Jun. 1 2 3 4 5 (A) Total')) {
    throw new Error('Reserve Bank of India: another table now');
  }
  const LINES = { banks: ['Commercial Banks', 'Co-operative Banks', 'Non-Bank PDs'], funds: ['Insurance Companies', 'Mutual Funds', 'Provident Funds', 'Pension Funds', 'Financial Institutions'], abroad: ['Foreign Portfolio Investors'], central_bank: ['RBI'], others: ['Corporates', 'Others'] };
  const sum = { all: 0 };
  for (const [from, to] of [['(A) Total', '(B) Total'], ['(B) Total', '(C) Total'], ['(C) Total', 'Notes:']]) {
    const part = t.slice(t.indexOf(from), t.indexOf(to));
    const last = (name) => {
      const m = part.match(new RegExp(name.replace(/[()]/g, '\\$&') + '(?: \\(in ₹ Crore\\))?((?: [\\d.]+){5})'));
      if (!m) {
        throw new Error('Reserve Bank of India: no row ' + name);
      }
      return Number(m[1].trim().split(' ')[4]);
    };
    const total = last(from);
    sum.all += total;
    for (const [h, names] of Object.entries(LINES)) {
      sum[h] = (sum[h] ?? 0) + (total * names.reduce((a, n) => a + last('\\d\\. ' + n), 0)) / 100;
    }
  }
  const foreign = abroadOf('IND', '2025');
  const abroad = foreign.v;
  const parts = { abroad };
  for (const h of ['central_bank', 'banks', 'funds', 'others']) {
    parts[h] = ((1 - abroad) * sum[h]) / (sum.all - sum.abroad);
  }
  put('IND', parts, { year: '2026', source: 'rbi_holders', method: 'm_debt_holders_home', estimated: true, locator: 'Bulletin of November 2026, table 45, ownership pattern of central and state government securities, June 2026: (A), (B) and (C) together. Abroad: ' + foreign.from,
    note: { abroad: foreign.note, funds: 'Insurers (about a quarter of the bonds), provident, pension and mutual funds.', others: 'Companies, public bodies, trusts, small savers and foreign central banks, which the table does not tell apart.', all: 'Bonds and treasury bills of the centre and the states.' } });
  for (const h of ['central_bank', 'banks']) {
    const v = mfs('IND', h, '2025');
    check('IND', h, { check: 'second_source', second_source_id: 'imf_mfs', second_value: sig(v), second_year: '2025', difference_pct: +((v / parts[h] - 1) * 100).toFixed(1), result: Math.abs(v - parts[h]) <= 0.05 ? 'agrees' : 'differs_explained', note: 'What the state owes them by their own books, as the IMF has it, over all its debt: ' + pct(v) + '. That debt also holds small savings and other debts that are not bonds, so these shares are lower.' });
  }
  done.add('IND');
}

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
  const source = abroadOf(iso3, year);
  const abroad = source?.v;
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
  guessed += source.measured ? 0 : 1;
  put(iso3, parts, { year, source: 'imf_mfs', method: 'm_debt_holders_books', estimated: !source.measured, locator: 'IMF MFS_CBS, MFS_ODC, MFS_OFC, ' + iso3 + ', ' + year + ', claims on central (S1311MIXED) and on state and local government (S13M1), over WEO GGXWDG_NGDP x NGDP. Abroad: ' + source.from,
    note: {
      abroad: source.note,
      funds: hasFunds ? '' : 'Insurers, pension and investment funds do not report to the IMF here. They are among the others.',
      others: (over ? 'The other holders together report ' + pct(abroad + home) + ' of the debt, so nothing is left here and the holders at home were scaled down.' : 'What is left of the debt.') + (hasFunds ? '' : ' Insurers, pension and investment funds are in it.'),
      all: over ? 'Scaled down, as all holders together report ' + pct(abroad + home) + ' of the debt.' : '',
    } });
  for (const h of HOLDERS) {
    check(iso3, h, { check: 'second_source', result: 'no_second_source', note: 'No second table by holder was found for this country.' });
  }
  done.add(iso3);
}

// 6. The rest of the places that can be simulated (those with a workforce), by similar countries
const meta = new Map(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const AT_HOME = ['central_bank', 'banks', 'funds', 'others'];
const own = new Map();
const homeShare = new Map(AT_HOME.map((h) => [h, new Map()]));
for (const iso3 of done) {
  const of = (h) => facts.find((f) => f.iso3 === iso3 && f.category === h);
  const abroad = of('abroad');
  if (abroad.quality === 'measured') {
    own.set(iso3, abroad.value);
  }
  // Where funds don't report, they are hidden among the others, so such a country can't tell how the two divide.
  if (abroad.value < 0.95 && !of('funds').note.includes('do not report')) {
    AT_HOME.forEach((h) => homeShare.get(h).set(iso3, of(h).value / (1 - abroad.value)));
  }
}
let filled = 0;
const owing = new Set(readdirSync('data/facts').flatMap((f) => readTable('data/facts/' + f).filter((r) => r.indicator === 'workforce').map((r) => r.iso3)));
for (const iso3 of [...owing].filter((c) => !done.has(c) && meta.has(c) && c !== 'WLD').sort()) {
  const year = ['2025', '2024', '2023'].find((y) => abroadOf(iso3, y)) ?? '2025';
  const a = abroadOf(iso3, year);
  const similar = donors(iso3, own, meta);
  const abroad = a && a.v <= 0.98 ? a.v : median(similar.d.map((x) => x.v));
  const book = {};
  for (const h of ['central_bank', 'banks']) {
    const v = CHANGED_MONEY.has(iso3) ? undefined : ['2025', '2024', '2023'].map((y) => mfs(iso3, h, y)).find((x) => x > 0);
    if (v !== undefined && abroad + v + Object.values(book).reduce((x, y) => x + y, 0) < 0.98) {
      book[h] = v;
    }
  }
  const from = donors(iso3, homeShare.get('banks'), meta);
  const open = AT_HOME.filter((h) => book[h] === undefined);
  const typical = Object.fromEntries(open.map((h) => [h, median(from.d.map((x) => homeShare.get(h).get(x.c)))]));
  const total = open.reduce((x, h) => x + typical[h], 0);
  const rest = 1 - abroad - Object.values(book).reduce((x, y) => x + y, 0);
  const parts = { abroad, ...book };
  open.forEach((h) => { parts[h] = (rest * typical[h]) / total; });
  const guess = 'Not published. The middle value of ' + from.d.length + ' countries (' + from.label + '), scaled so that all holders add up to 1.';
  const booked = 'What it says that the state owes it, as the IMF has it, over the debt.';
  put(iso3, parts, { year, source: 'ours_fill', method: 'm_debt_holders_fill', estimated: true, locator: 'Abroad: ' + (a && a.v <= 0.98 ? a.from : 'median over ' + similar.d.map((x) => x.c).join(' ')) + '. At home: ' + (Object.keys(book).length ? 'IMF MFS for ' + Object.keys(book).join(' and ') + ', else ' : '') + 'median over ' + from.d.map((x) => x.c).join(' '),
    note: { ...Object.fromEntries(open.map((h) => [h, guess])), ...Object.fromEntries(Object.keys(book).map((h) => [h, booked])), abroad: a && a.v <= 0.98 ? a.note : 'Not published. The middle value of ' + similar.d.length + ' countries (' + similar.label + ').' } });
  for (const h of HOLDERS) {
    check(iso3, h, { check: 'second_source', result: 'no_second_source', note: 'Our estimate. No table by holder was found for this country.' });
  }
  done.add(iso3);
  filled += 1;
}

// 7. The world, each place weighted by what its state owes in dollars
const all = readdirSync('data/facts').flatMap((f) => readTable('data/facts/' + f).filter((r) => (r.indicator === 'public_debt' || r.indicator === 'gdp') && r.category === ''));
const size = (indicator) => new Map(all.filter((r) => r.indicator === indicator).map((r) => [r.iso3, Number(r.value)]));
const ratio = size('public_debt');
const gdp = size('gdp');
const owed = (iso3) => (ratio.get(iso3) ?? 0) * (gdp.get(iso3) ?? 0);
const total = [...done].reduce((a, c) => a + owed(c), 0);
const every = [...ratio.keys()].filter((c) => c !== 'WLD' && meta.has(c)).reduce((a, c) => a + owed(c), 0);
const world = Object.fromEntries(HOLDERS.map((h) => [h, facts.filter((f) => f.category === h).reduce((a, f) => a + owed(f.iso3) * f.value, 0) / total]));
const published = facts.filter((f) => f.category === 'abroad' && f.quality === 'measured').reduce((a, f) => a + owed(f.iso3), 0) / total;
put('WLD', world, { year: '2025', source: 'ours_fill', method: 'm_debt_holders_world', estimated: true, locator: 'Mean of ' + done.size + ' countries, weighted by public_debt x gdp; they owe ' + pct(total / every) + ' of what all states owe',
  note: { all: pct(published) + ' of this debt is owed by countries that publish who holds it.', abroad: 'Owed to owners outside the country whose state owes it. ' + pct(published) + ' of this debt is owed by countries that publish who holds it.' } });
for (const h of HOLDERS) {
  check('WLD', h, { check: 'second_source', result: 'no_second_source', note: 'Our own mean. No publisher gives it for the whole world.' });
}

const out = (kind, head, rows) => writeFileSync('data/' + kind + '/economy_debt_holders.csv', toCsv(head, rows));
out('facts', ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], facts);
out('checks', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year'], checks);
const src = (source_id, title, publisher, url, licence) => ({ source_id, title, publisher, url, accessed: READ, licence });
out('sources', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  src('imf_mfs', 'Monetary and Financial Statistics, claims of central banks, banks and other finance on the state', 'International Monetary Fund', IMF + 'IMF.STA,MFS_CBS/', 'IMF data terms: free to use with attribution'),
  src('uk_dmo_holders', 'Quarterly Review, July to September 2026, holders of government bonds', 'United Kingdom Debt Management Office', 'https://www.dmo.gov.uk/media/rtfb2i0z/jul-sep26.pdf', 'quoted for single figures; no terms found on its site'),
  src('rbi_holders', 'Bulletin of November 2026, ownership pattern of central and state government securities', 'Reserve Bank of India', 'https://rbi.org.in/Scripts/BS_ViewBulletin.aspx?Id=24642', 'quoted for single figures; free to reproduce accurately with the source named'),
  src('wb_qeds_state', 'Quarterly External Debt Statistics, what states owe abroad', 'World Bank', 'https://databank.worldbank.org/source/quarterly-external-debt-statistics-sdds', 'CC BY 4.0'),
  src('tw_cbc_external_debt', 'External debt by year', 'Central Bank of the Republic of China (Taiwan)', 'https://www.cbc.gov.tw/public/data/economic/statistics/bop/english/hist_eDebt1.pdf', 'quoted for a single figure; the publisher keeps all rights'),
  src('us_fed_z1', 'Financial Accounts of the United States, holders of Treasury and municipal securities', 'Board of Governors of the Federal Reserve System', 'https://www.federalreserve.gov/releases/z1/', 'Public domain (work of the US government)'),
]);
out('methods', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_debt_holders', title: 'To whom the state owes its debt', explanation: 'One table of the statistical office, the debt office or the central bank lists who holds the debt of the state. We divide each holder by the whole, so the shares add up to 1.\n\nFunds are insurers, pension funds, investment funds and other finance. Others are households, companies and public bodies. In the euro area, what the European Central Bank itself holds counts as abroad.', formula: 'debt held by the group / all the debt in the table', inputs: 'public_debt_held_by' },
  { method_id: 'm_debt_holders_books', title: 'To whom the state owes its debt, from the books of the banks', explanation: 'Where no table lists the holders, we ask the holders. The central bank, the banks and other finance report to the IMF what the state owes them. We divide each by the gross debt of the state. The part abroad comes from another table, on public debt or on debt owed abroad, and what is then left belongs to others: households, companies and public bodies.\n\nThe pieces come from different tables, and banks count at market value while the debt is counted at its nominal value. So the parts can be a few points off. Where they add up to more than 1.1, we leave the country out.', formula: 'claims on the state / gross debt; others = 1 - abroad - central bank - banks - funds', inputs: 'public_debt_held_abroad' },
  { method_id: 'm_debt_holders_home', title: 'To whom the state owes its debt, bonds at home and debt abroad', explanation: 'The central bank lists who holds the bonds of the state. It says little about loans from abroad. So we took the part owed abroad from the statistics of external debt, and divided the rest as the bonds held at home are divided.', formula: 'holder = (1 - share abroad) * bonds of the holder / bonds held at home', inputs: 'public_debt_held_by' },
  { method_id: 'm_debt_holders_world', title: 'To whom the states of the world owe their debt', explanation: 'Nobody publishes this for the whole world, so we took the mean of all countries. A state that owes more counts for more: the weight of a country is the debt of its state in dollars. So the United States, Japan and China decide most of it.', formula: 'share of a holder = sum(share_i * debt_i * GDP_i) / sum(debt_i * GDP_i)', inputs: 'public_debt_held_by|public_debt|gdp' },
  { method_id: 'm_debt_holders_fill', title: 'To whom the state owes its debt, where nobody publishes it', explanation: 'This is a guess. We kept what is known: the part abroad, and what the central bank or the banks report to the IMF. For the rest we took the middle value of similar countries that publish it, and scaled it so that all holders add up to 1.\n\nSimilar means the same region and the same level of income, else the same level of income alone, else all. Countries that are themselves filled this way are never used. States differ much in this: a single country can be far from the middle.', formula: 'holder = (1 - what is known) * median of similar countries / sum of these medians', inputs: 'public_debt_held_by|public_debt_held_abroad' },
]);
const show = (iso3) => iso3 + ' ' + HOLDERS.map((h) => pct(facts.find((f) => f.iso3 === iso3 && f.category === h)?.value ?? NaN)).join('/');
console.log(done.size, 'countries,', filled, 'filled from similar ones,', guessed, 'with an estimate of the part abroad;', checks.filter((c) => c.result === 'differs_open').length, 'open checks');
console.log([...done].map(show).join(' | '));
console.log('world', HOLDERS.map((h) => h + ' ' + pct(world[h])).join(', '), '| covers', pct(total / every), '| published', pct(published));
console.log('left out:', left.join(', '), '| EU:', euLeft.join(' '));
await save();
