// Which money a country owes abroad in and which money it owns abroad in: its own, dollar, euro, other. One mix for each side.
// The amounts by kind are the IMF's foreign positions; each kind gets the currencies of the best source there is (see the page docs/research/currency_shares.md).
// Run: node scripts/data/currency_shares.mjs (RESUME=1 reuses the downloads in data/raw/currency_shares)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parseLine, quote, readTable } from './lib/csv.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/currency_shares/';
mkdirSync(RAW, { recursive: true });
const IMF = 'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,';
const fetchTo = (url, file, extra = []) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    execFileSync('curl', ['-sS', '-L', '--fail', '--max-time', '580', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return RAW + file;
};
/** Rows of an IMF table as objects, only those with a value. */
const imf = (path, file) => {
  const [head, ...rows] = readFileSync(fetchTo(IMF + path, file, ['-H', 'Accept: application/vnd.sdmx.data+csv;version=1.0.0']), 'utf8').trim().split(/\r?\n/);
  const names = parseLine(head);
  const at = Object.fromEntries(names.map((n, i) => [n, i]));
  return rows.map((r) => r.split(',')).filter((r) => r[at.OBS_VALUE] !== '' && Number.isFinite(Number(r[at.OBS_VALUE]))).map((r) => ({ iso: r[at.COUNTRY], year: r[at.TIME_PERIOD], value: Number(r[at.OBS_VALUE]), get: (n) => r[at[n]] }));
};
const round = (x, n = 4) => Number(x.toPrecision(n));
const country = Object.fromEntries(readTable('data/taxonomy/countries.csv').map((c) => [c.iso3, c]));
const KEYS = ['own', 'USD', 'EUR', 'other'];
const empty = () => ({ own: 0, USD: 0, EUR: 0, other: 0 });
const add = (into, mix, weight) => KEYS.forEach((k) => (into[k] += mix[k] * weight));
const norm = (mix) => {
  const sum = KEYS.reduce((a, k) => a + Math.max(0, mix[k]), 0);
  return sum > 0 ? Object.fromEntries(KEYS.map((k) => [k, Math.max(0, mix[k]) / sum])) : undefined;
};
const median = (list) => [...list].sort((a, b) => a - b)[Math.floor((list.length - 1) / 2)];

// ---- whose money is whose
const money = {};
for (const file of ['economy_monetary_regime', 'economy_taiwan_money']) {
  for (const r of readTable('data/facts/' + file + '.csv')) {
    if (r.indicator === 'monetary_regime') {
      const [kind, anchor, union] = r.category.split('|');
      money[r.iso3] = union === 'EMU' ? 'EUR' : kind === 'dollarised' ? anchor : 'own';
    }
  }
}
money.USA = 'USD';
if (Object.values(money).filter((m) => m === 'EUR').length < 20) {
  throw new Error('monetary_regime not found');
}
// Places whose books and shares are kept in dollars although they have a money of their own, or none in our table.
for (const iso of ['BMU', 'CYM', 'VGB', 'TCA', 'PRI', 'VIR', 'GUM', 'MHL', 'FSM', 'PLW']) {
  money[iso] = 'USD';
}
const of = (iso, holder) => (money[iso] === 'USD' || money[iso] === 'EUR' ? money[iso] : iso === holder ? 'own' : 'other');

// ---- amounts by kind, IMF
const stock = {};
for (const r of imf('IIP/.A_P+L_P.D_F5+D_FL+D+P_F5_MV+P_F3_MV+O+R.USD.A?startPeriod=2022&detail=dataonly', 'iip_split.csv')) {
  (((stock[r.iso] ??= {})[r.get('BOP_ACCOUNTING_ENTRY')] ??= {})[r.year] ??= {})[r.get('INDICATOR')] = r.value;
}

// ---- currencies of debt: the IMF's own table by currency
const byCurrency = {};
for (const r of imf('IIPCC/.A_P+L_P.DCNRES_DIC+DLNRES_DIC..USD.?startPeriod=2022&detail=dataonly', 'iipcc.csv')) {
  if (r.get('UNIT') === 'USD' && /^D[CL]NRES_DIC$/.test(r.get('INDICATOR'))) {
    (((byCurrency[r.iso] ??= {})[r.get('BOP_ACCOUNTING_ENTRY')] ??= {})[r.year] ??= {})[r.get('CURRENCY')] = r.value;
  }
}
const iipcc = (iso, side) => {
  const years = byCurrency[iso]?.[side] ?? {};
  const home = money[iso] === 'USD' || money[iso] === 'EUR' ? money[iso] : 'own';
  const has = (v, c) => v[c] !== undefined || (home === c && v.XDC !== undefined);
  // Some countries leave a part without a currency. We use the table where at least nine tenths have one.
  const named = (v) => ['XDC', 'USD', 'EUR', 'JPY', 'OTHC'].reduce((a, c) => a + (v[c] ?? 0), 0);
  const year = Object.keys(years).filter((y) => years[y]._T > 0 && has(years[y], 'USD') && has(years[y], 'EUR') && named(years[y]) >= 0.9 * years[y]._T).sort().at(-1);
  if (!year) {
    return undefined;
  }
  const v = years[year];
  const mix = { own: home === 'own' ? (v.XDC ?? 0) : 0, USD: v.USD ?? 0, EUR: v.EUR ?? 0, other: 0 };
  if (home !== 'own') {
    mix[home] = Math.max(mix[home], v.XDC ?? 0);
  }
  mix.other = v._T - mix.own - mix.USD - mix.EUR;
  return { mix: norm(mix), year, source: 'imf_iipcc_sides', word: 'the IMF by currency, ' + year };
};

// ---- own money against foreign money in all debt abroad: World Bank, quarterly
const quarterly = (id) => {
  const out = {};
  const d = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/sources/22/country/all/series/DT.DOD.DECT.CD.' + id + '.US/time/all/data?format=json&per_page=30000', 'qeds_' + id + '.json'), 'utf8'));
  for (const r of d.source.data) {
    const v = Object.fromEntries(r.variable.map((x) => [x.concept, x.id]));
    if (r.value !== null) {
      (out[v.Country] ??= {})[v.Time.slice(2)] = r.value;
    }
  }
  return out;
};
const inOwn = quarterly('DC');
const inForeign = quarterly('FC');
const ownShare = {};
for (const iso of Object.keys(inForeign)) {
  const time = Object.keys(inForeign[iso]).filter((q) => q >= '2023' && inOwn[iso]?.[q] !== undefined && inOwn[iso][q] + inForeign[iso][q] > 0).sort().at(-1);
  if (time) {
    ownShare[iso] = { value: inOwn[iso][time] / (inOwn[iso][time] + inForeign[iso][time]), time };
  }
}

// Where the IMF's table names too little, its share in own money still counts.
for (const [iso, sides] of Object.entries(byCurrency)) {
  const time = Object.keys(sides.L_P ?? {}).sort().at(-1);
  if (time && !ownShare[iso] && sides.L_P[time].XDC !== undefined && sides.L_P[time]._T > 0) {
    ownShare[iso] = { value: sides.L_P[time].XDC / sides.L_P[time]._T, time, imf: true };
  }
}

// ---- the older table for 117 countries, 2012 (Benetrix, Lane and Shambaugh)
const dir = RAW + 'bls/';
if (!existsSync(dir + 'xl/worksheets/sheet2.xml')) {
  mkdirSync(dir, { recursive: true });
  execFileSync('unzip', ['-o', '-q', fetchTo('https://agustinbenetrix.org/wp-content/uploads/2020/05/blsjie2015data.zip', 'bls2015.zip'), '-d', dir]);
  execFileSync('unzip', ['-o', '-q', dir + 'BLSJIE2015data.xls', '-d', dir]);
}
const strings = [...readFileSync(dir + 'xl/sharedStrings.xml', 'utf8').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&'));
const sheet = [...readFileSync(dir + 'xl/worksheets/sheet2.xml', 'utf8').matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)].map((m) =>
  Object.fromEntries([...m[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*)>(?:(?!<\/c>)[\s\S])*?<v>([^<]*)<\/v>/g)].map((c) => [c[1], c[2].includes('t="s"') ? strings[Number(c[3])] : c[3]])),
);
const columns = Object.fromEntries(Object.entries(sheet[0]).map(([col, name]) => [name, col]));
const simple = (s) => s.toLowerCase().replace(/,.*$/, '').replace(/[^a-z ]/g, '').trim();
const ALIAS = { 'hong kong sar of china': 'HKG', korea: 'KOR', congo: 'COG', 'cote divoire': 'CIV', 'kyrgyz republic': 'KGZ', china: 'CHN', 'czech republic': 'CZE', 'slovak republic': 'SVK', macedonia: 'MKD', turkey: 'TUR', vietnam: 'VNM', moldova: 'MDA', venezuela: 'VEN', iran: 'IRN', 'syrian arab republic': 'SYR', russia: 'RUS', tanzania: 'TZA', bolivia: 'BOL', 'united states': 'USA', 'united kingdom': 'GBR' };
const byName = Object.fromEntries(Object.values(country).map((c) => [simple(c.name), c.iso3]));
const old = {};
const strange = [];
for (const row of sheet.slice(1)) {
  const cell = (n) => row[columns[n]];
  if (cell('year') !== '2012') {
    continue;
  }
  const iso = ALIAS[simple(cell('country'))] ?? byName[simple(cell('country'))];
  if (!iso) {
    strange.push(cell('country'));
    continue;
  }
  const mix = (side) => {
    const n = (c) => Number(cell('w_' + side + '_DEBT_' + c));
    const home = money[iso] === 'USD' || money[iso] === 'EUR' ? money[iso] : 'own';
    const m = { own: home === 'own' ? n('DC') : 0, USD: n('USD'), EUR: n('EUR'), other: 0 };
    m.other = Math.max(0, 1 - m.own - m.USD - m.EUR);
    return norm(m);
  };
  old[iso] = { A: mix('A'), L: mix('L') };
}
if (Object.keys(old).length < 110) {
  throw new Error('Countries of the 2012 table not recognised: ' + strange.join(', '));
}

// ---- currencies of the state's debt abroad, already a fact of ours
const state = {};
for (const r of readTable('data/facts/economy_foreign_debt_currency.csv')) {
  if (r.indicator === 'state_foreign_debt_in_currency') {
    (state[r.iso3] ??= { ...empty(), year: r.year })[r.category] = Number(r.value);
  }
}

// ---- shares and bonds owned abroad: by currency, and by the country they are in
const CUR = ['USD', 'EUR', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'CNY', 'OTHC'];
const OWN_NAMED = { GBR: 'GBP', JPN: 'JPY', CHE: 'CHF', CAN: 'CAD', AUS: 'AUD', CHN: 'CNY' };
const held = {};
const codes = ['F51', 'F3'].flatMap((t) => CUR.map((c) => 'P_' + t + '_DIC_' + c + '_P_USD')).join('+');
for (const r of imf('PIP/.A.' + codes + '.S1.S1.G001.A?startPeriod=2023&detail=dataonly', 'pip_cur.csv')) {
  const [, kind, currency] = /^P_(F\d+)_DIC_(\w+?)_P_USD$/.exec(r.get('INDICATOR'));
  (((held[r.iso] ??= {})[kind] ??= {})[r.year] ??= {})[currency] = r.value;
}
const portfolio = (iso, kind) => {
  const years = held[iso]?.[kind] ?? {};
  const year = Object.keys(years).filter((y) => years[y].USD !== undefined && years[y].EUR !== undefined).sort().at(-1);
  if (!year) {
    return undefined;
  }
  const v = years[year];
  const mix = empty();
  for (const [c, x] of Object.entries(v)) {
    mix[c === 'USD' || c === 'EUR' ? c : OWN_NAMED[iso] === c ? 'own' : 'other'] += x;
  }
  return { mix: norm(mix), year, source: 'imf_pip_currency', word: 'the IMF by currency, ' + year };
};
const places = {};
for (const r of imf('PIP/.A.P_F51_P_USD+P_F3_P_USD.S1.S1..A?startPeriod=2023&detail=dataonly', 'pip_cp.csv')) {
  const kind = /^P_(F\d+)_/.exec(r.get('INDICATOR'))[1];
  (((places[r.iso] ??= {})[kind] ??= {})[r.year] ??= {})[r.get('COUNTERPART_COUNTRY')] = r.value;
}
const direct = {};
for (const r of imf('DIP/.O+SCC.OTWD_D_NETAL_F51_ALL..A?startPeriod=2022&detail=dataonly', 'dip_out.csv')) {
  (((direct[r.iso] ??= {})[r.get('DV_TYPE')] ??= {})[r.year] ??= {})[r.get('COUNTERPART_COUNTRY')] = r.value;
}
const byPlace = (years, iso, source, word) => {
  for (const year of Object.keys(years ?? {}).sort().reverse()) {
    const mix = empty();
    for (const [place, x] of Object.entries(years[year])) {
      if (/^[A-Z]{3}$/.test(place) && x > 0 && place !== iso && (country[place] || money[place])) {
        mix[of(place, iso)] += x;
      }
    }
    const m = norm(mix);
    if (m) {
      return { mix: m, year, source, word: word + ', ' + year };
    }
  }
  return undefined;
};

// ---- reserves: the world's mix without gold, and gold apart
const cofer = {};
for (const r of imf('COFER/all?startPeriod=2026&detail=dataonly', 'cofer.csv')) {
  if (r.get('TYPE_OF_TRANSFORMATION') === 'SHRO_PT' && r.get('INDICATOR') === 'AFXRA') {
    (cofer[r.year] ??= {})[r.get('FXR_CURRENCY')] = r.value / 100;
  }
}
const quarter = Object.keys(cofer).filter((q) => cofer[q].CI_USD && cofer[q].CI_EUR).sort().at(-1);
/** Nobody holds reserves in the money that it issues itself, so that one is left out. */
const reserveMix = (iso) => {
  const home = OWN_NAMED[iso] ?? money[iso];
  const mix = empty();
  for (const [code, share] of Object.entries(cofer[quarter])) {
    const c = code.replace('CI_', '');
    if (c !== 'T' && c !== home) {
      mix[c === 'USD' || c === 'EUR' ? c : 'other'] += share;
    }
  }
  return norm(mix);
};
const wb = (id) => {
  const out = {};
  for (const r of JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/all/indicator/' + id + '?format=json&per_page=20000&date=2020:2026', id + '.json'), 'utf8'))[1]) {
    if (r.value) {
      out[r.countryiso3code] ??= r.value;
    }
  }
  return out;
};
const withGold = wb('FI.RES.TOTL.CD');
const noGold = wb('FI.RES.XGLD.CD');

// ---- put together
const LEVELS = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];
const measuredOwn = {};
for (const iso of Object.keys(stock)) {
  const own = iipcc(iso, 'L_P')?.mix.own ?? ownShare[iso]?.value;
  if (own !== undefined && money[iso] === 'own' && country[iso]) {
    (measuredOwn[country[iso].income_level] ??= []).push(own);
  }
}
const ownFill = Object.fromEntries(LEVELS.map((l) => [l, measuredOwn[l]?.length >= 5 ? median(measuredOwn[l]) : undefined]));
ownFill['Low income'] ??= ownFill['Lower-middle income'];
const debtAssets = {};
for (const iso of Object.keys(stock)) {
  const mix = iipcc(iso, 'A_P')?.mix ?? old[iso]?.A;
  if (mix && country[iso] && money[iso] === 'own') {
    (debtAssets[country[iso].income_level] ??= []).push(mix);
  }
}
const assetFill = Object.fromEntries(LEVELS.map((l) => [l, norm(Object.fromEntries(KEYS.map((k) => [k, k === 'own' ? 0 : median((debtAssets[l] ?? debtAssets['Lower-middle income']).map((m) => m[k]))])))]));
const ownMoney = (iso) => ({ ...empty(), [money[iso] === 'USD' || money[iso] === 'EUR' ? money[iso] : money[iso] === 'own' ? 'own' : 'other']: 1 });

// The middle mix of debt in the money of others, for countries with no source: by level of income, and apart for the euro.
const foreignMixes = {};
for (const iso of Object.keys(stock)) {
  const mix = iipcc(iso, 'L_P')?.mix ?? (state[iso] ? norm({ ...state[iso] }) : undefined) ?? old[iso]?.L;
  if (mix && country[iso]) {
    const group = money[iso] === 'EUR' ? 'EUR' : country[iso].income_level;
    (foreignMixes[group] ??= []).push(money[iso] === 'EUR' ? mix : (norm({ ...mix, own: 0 }) ?? { ...empty(), other: 1 }));
  }
}
const foreignFill = Object.fromEntries(Object.entries(foreignMixes).map(([g, list]) => [g, norm(Object.fromEntries(KEYS.map((k) => [k, median(list.map((m) => m[k]))])))]));

const owedDebt = (iso) => {
  const direct1 = iipcc(iso, 'L_P');
  if (direct1) {
    return { ...direct1, sure: true };
  }
  const home = money[iso];
  const share = ownShare[iso];
  const foreign = state[iso] ?? old[iso]?.L ?? foreignFill[home === 'EUR' ? 'EUR' : country[iso].income_level] ?? foreignFill['Lower-middle income'];
  const foreignWord = state[iso] ? "the money of the state's debt abroad, " + state[iso].year : old[iso]?.L ? 'the table of 2012' : 'the middle of similar countries';
  const mix = empty();
  if (home === 'USD' || home === 'EUR') {
    if (state[iso] && !share) {
      return { mix: norm({ own: 0, USD: foreign.USD, EUR: foreign.EUR, other: foreign.other }), year: state[iso].year, source: 'wb_ids_currency_state', word: foreignWord, sure: false };
    }
    if (!share) {
      return { mix: foreign, year: '2012', source: 'bls_2015', word: foreignWord, sure: false };
    }
    const rest = norm({ ...foreign, own: 0, [home]: 0 }) ?? { ...empty(), other: 1 };
    add(mix, rest, 1 - share.value);
    mix[home] += share.value;
  } else {
    const own = share?.value ?? ownFill[country[iso].income_level] ?? ownFill['Lower-middle income'];
    add(mix, norm({ ...foreign, own: 0 }) ?? { ...empty(), other: 1 }, 1 - own);
    mix[home === 'own' ? 'own' : 'other'] += own;
  }
  return { mix, year: share?.time.slice(0, 4) ?? state[iso]?.year ?? '2012', source: state[iso] ? 'wb_ids_currency_state' : 'bls_2015', word: (share ? 'own money from the ' + (share.imf ? 'IMF, ' : 'World Bank, ') + share.time : 'own money filled') + ', the rest as in ' + foreignWord, sure: false };
};

const facts = [];
const checks = [];
const world = { owed: empty(), owned: empty() };
const skipped = [];
const usesOld = {};
const WORDS = { equity: 'Shares and stakes', shares: 'shares', bonds: 'bonds', loans: 'loans and deposits', direct: 'whole companies', reserves: 'reserves', debt: 'bonds and loans' };
const put = (iso, side, year, parts) => {
  const total = parts.reduce((a, p) => a + p.amount, 0);
  if (!(total > 0)) {
    return;
  }
  const mix = empty();
  parts.forEach((p) => add(mix, p.mix, p.amount / total));
  usesOld[iso + side] = parts.some((p) => p.amount / total >= 0.005 && p.word.includes('the table of 2012'));
  const sum = KEYS.reduce((a, k) => a + (k === 'own' && money[iso] !== 'own' ? 0 : mix[k]), 0);
  if (Math.abs(sum - 1) > 0.001) {
    throw new Error(iso + ' ' + side + ' adds up to ' + sum);
  }
  const sure = parts.filter((p) => p.sure).reduce((a, p) => a + p.amount, 0) / total;
  const quality = sure >= 0.95 ? 'measured' : 'estimated';
  const indicator = side === 'owed' ? 'foreign_owed_in_currency' : 'foreign_owned_in_currency';
  const note = parts.filter((p) => p.amount / total >= 0.005).map((p) => WORDS[p.kind] + ' ' + Math.round((100 * p.amount) / total) + '%: ' + p.word).join('; ');
  for (const k of KEYS) {
    if (k === 'own' && money[iso] !== 'own') {
      continue;
    }
    facts.push([iso, indicator, k, round(mix[k]), 'share', year, 'imf_iip_split', 'IMF IIP, ' + iso + ', ' + (side === 'owed' ? 'L_P' : 'A_P') + ', by kind, ' + year + '; currencies of each kind from the sources in the note', quality, quality === 'measured' ? 'm_currency_shares' : 'm_currency_shares_filled', note[0].toUpperCase() + note.slice(1) + (k === money[iso] ? '. This is its own money' : '')]);
  }
  add(world[side], mix, total);
};
for (const iso of Object.keys(stock).sort()) {
  if (!country[iso] || !money[iso]) {
    continue;
  }
  const newest = (side) => Object.keys(stock[iso][side] ?? {}).sort().reverse().find((y) => stock[iso][side][y].O !== undefined && (stock[iso][side][y].D !== undefined || stock[iso][side][y].D_F5 !== undefined));
  const split = (v) => {
    const loans = Math.max(0, v.D_FL ?? 0);
    return { stakes: Math.max(0, v.D_F5 ?? (v.D ?? 0) - loans), loans };
  };
  // Owed
  const y1 = newest('L_P');
  const debt = owedDebt(iso);
  if (y1 && debt) {
    const v = stock[iso].L_P[y1];
    const d = split(v);
    put(iso, 'owed', y1, [
      { kind: 'equity', amount: d.stakes + Math.max(0, v.P_F5_MV ?? 0), mix: ownMoney(iso), sure: true, word: 'its own money, in which they are priced' },
      { kind: 'debt', amount: d.loans + Math.max(0, v.P_F3_MV ?? 0) + Math.max(0, v.O), ...debt },
    ]);
  } else {
    skipped.push(iso + ' owed');
  }
  // Owned
  const y2 = newest('A_P');
  if (y2) {
    const v = stock[iso].A_P[y2];
    const d = split(v);
    const level = country[iso].income_level;
    const cc = iipcc(iso, 'A_P');
    const loans = cc ? { ...cc, sure: true } : old[iso]?.A ? { mix: old[iso].A, word: 'the table of 2012', sure: false } : { mix: assetFill[level] ?? assetFill['Lower-middle income'], word: 'the middle of similar countries', sure: false };
    const bonds = portfolio(iso, 'F3');
    const sharesNamed = portfolio(iso, 'F51');
    const shares = sharesNamed ?? byPlace(places[iso]?.F51, iso, 'imf_pip_currency', 'the money of the countries they are in');
    const stakes = byPlace(direct[iso]?.O, iso, 'imf_dip_stakes', 'the money of the countries they are in') ?? byPlace(direct[iso]?.SCC, iso, 'imf_dip_stakes', 'the money of the countries they are in, as those report it');
    const gold = withGold[iso] && noGold[iso] ? Math.min(1, Math.max(0, 1 - noGold[iso] / withGold[iso])) : 0;
    const reserves = empty();
    add(reserves, reserveMix(iso), 1 - gold);
    reserves.other += gold;
    const parts = [
      { kind: 'direct', amount: d.stakes, ...(stakes ? { ...stakes, sure: false } : loans) },
      { kind: 'shares', amount: Math.max(0, v.P_F5_MV ?? 0), ...(shares ? { ...shares, sure: sharesNamed !== undefined } : loans) },
      { kind: 'bonds', amount: Math.max(0, v.P_F3_MV ?? 0), ...(bonds ? { ...bonds, sure: true } : loans) },
      { kind: 'loans', amount: d.loans + Math.max(0, v.O), ...loans },
      { kind: 'reserves', amount: Math.max(0, v.R ?? 0), mix: reserves, sure: false, word: "the world's mix" + (gold > 0.005 ? ', with ' + Math.round(100 * gold) + '% gold as other' : '') },
    ];
    put(iso, 'owned', y2, parts);
  } else {
    skipped.push(iso + ' owned');
  }
}
const shareOf = Object.fromEntries(facts.map((f) => [f[0] + f[1] + f[2], f[3]]));
const oldRow = Object.fromEntries(sheet.slice(1).filter((r) => r[columns.year] === '2012').map((r) => [ALIAS[simple(r[columns.country])] ?? byName[simple(r[columns.country])], r]));
for (const f of facts) {
  const [iso, indicator, k] = f;
  const side = indicator === 'foreign_owed_in_currency' ? 'L' : 'A';
  const sum = KEYS.reduce((a, c) => a + (shareOf[iso + indicator + c] ?? 0), 0);
  checks.push([iso, indicator, k, 'total', '', '', '', Math.abs(sum - 1) < 0.002 ? 'agrees' : 'differs_open', WHO, READ, 'The shares of this country add up to ' + sum.toFixed(3), '', '']);
  const row = oldRow[iso];
  const code = { own: 'DC', USD: 'USD', EUR: 'EUR' }[k];
  if (!row || !code || usesOld[iso + (side === 'L' ? 'owed' : 'owned')]) {
    checks.push([iso, indicator, k, 'second_source', '', '', '', 'no_second_source', WHO, READ, row && code ? 'The table of 2012 for 117 countries is part of the number itself, so it can not check it' : 'We found no other table with this', '', '']);
    continue;
  }
  const at2012 = (c) => Number(row[columns[c]]);
  const second = at2012('w_' + side + '_' + code);
  const near = Math.abs(f[3] - second) <= 0.1;
  // The authors take debt of most poorer countries in their own money as 0. Where ours is not, that alone can explain the gap.
  const zero = side === 'L' && money[iso] === 'own' && at2012('w_L_DEBT_DC') === 0 && (ownShare[iso]?.value ?? 0) > 0.05;
  checks.push([iso, indicator, k, 'second_source', 'bls_2015', round(second), second ? round((100 * (f[3] - second)) / second, 3) : '', near ? 'agrees' : zero ? 'differs_explained' : 'differs_open', WHO, READ, near ? 'The whole of it in 2012, partly estimated by the authors' : zero ? 'The table is for 2012 and takes debt in own money as 0. Today ' + Math.round(100 * ownShare[iso].value) + '% of the debt abroad is in own money' : 'The table is for 2012. We do not know how much of the gap is real change', '2012', '']);
}

const csv = (rows) => rows.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_currency_shares.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/economy_currency_shares.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...checks]));
writeFileSync(
  'data/sources/currency_shares.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['imf_iip_split', 'International Investment Position, by kind, with loans apart in direct investment', 'International Monetary Fund', IMF + 'IIP/', READ, 'IMF data terms: free to use with attribution'],
    ['imf_iipcc_sides', 'Currency Composition of the International Investment Position: debt owed and owned', 'International Monetary Fund', IMF + 'IIPCC/', READ, 'IMF data terms: free to use with attribution'],
    ['imf_pip_currency', 'Portfolio Investment Positions by Counterpart Economy, by currency and by country', 'International Monetary Fund', IMF + 'PIP/', READ, 'IMF data terms: free to use with attribution'],
    ['imf_dip_stakes', 'Direct Investment Positions by Counterpart Economy, stakes abroad', 'International Monetary Fund', IMF + 'DIP/', READ, 'IMF data terms: free to use with attribution'],
    ['imf_cofer_mix', 'Currency Composition of Official Foreign Exchange Reserves', 'International Monetary Fund', IMF + 'COFER/', READ, 'IMF data terms: free to use with attribution'],
    ['wb_qeds_currency', 'Quarterly External Debt Statistics SDDS: debt in domestic and in foreign currency', 'World Bank', 'https://databank.worldbank.org/source/quarterly-external-debt-statistics-sdds', READ, 'CC BY 4.0'],
    ['bls_2015', 'International Currency Exposures, Valuation Effects and the Global Financial Crisis: data for 117 countries', 'Benetrix, Lane and Shambaugh', 'https://agustinbenetrix.org/data/', READ, 'quoted with the source named; published for research on the page of an author'],
  ]),
);
const FORMULA = ['c_k = \\dfrac{\\sum_j A_j \\, a_{jk}}{\\sum_j A_j}', 'c_k: share in currency k [foreign_owed_in_currency] | A_j: amount of kind j in dollars | a_jk: share of kind j that is in currency k'];
const methods = [
  ['m_currency_shares', 'Which money it is owed and owned in', "What a country owes or owns abroad comes in kinds: whole companies, shares, bonds, loans and deposits, reserves. The IMF has the amount of each. We give each kind its currencies and add them up.\n\nShares and companies that foreigners own count as the country's own money, since they are priced in it. When that money falls, the foreign owner loses and not the country. For bonds and loans we take the IMF's table by currency.", 'sum of (amount of each kind x its share in the currency) / sum of the amounts'],
  ['m_currency_shares_filled', 'Which money it is owed and owned in, filled where nobody tells', "The same sum over the kinds. Where a country doesn't tell the IMF its currencies, we take the next best source, and the note of each record names it.\n\nWhat it owes\n\nThe World Bank has for 45 countries how much of the debt abroad is in the country's own money. For the rest we take the middle of countries with similar income. The part in foreign money is split as the debt abroad of the state is, else as in a table of 117 countries for 2012.\n\nWhat it owns\n\nShares and bonds go by the IMF's table by currency, or by the money of the country where they are. Companies go by the money of the country where they are. Loans and deposits go by the table for 2012, or by the middle of countries with similar income. Reserves get the world's mix, because most central banks keep theirs secret. Gold counts as other.", 'sum of (amount of each kind x its share in the currency) / sum of the amounts'],
];
writeFileSync('data/methods/currency_shares.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], ...methods.map((m) => [...m, 'foreign_debt_in_currency|state_foreign_debt_in_currency'])]));
const FORMULAS = 'data/formulas/methods.csv';
const have = readFileSync(FORMULAS, 'utf8');
const formulas = methods.filter((m) => !have.includes('\n' + m[0] + ',')).map((m) => [m[0], ...FORMULA, '', '']);
if (formulas.length > 0) {
  writeFileSync(FORMULAS, have + csv(formulas));
}
const tn = (x) => Math.round(x / 1e11) / 10;
const count = {};
for (const f of facts) {
  count[f[1] + ' ' + f[2] + ' ' + f[8]] = (count[f[1] + ' ' + f[2] + ' ' + f[8]] ?? 0) + 1;
}
console.log(JSON.stringify({ count, strange, skipped: skipped.length + ': ' + skipped.slice(0, 40).join(', '), ownFill, assetFill, foreignFill, own: Object.keys(ownShare).length, iipcc: [Object.keys(stock).filter((i) => iipcc(i, 'L_P')).join(' '), Object.keys(stock).filter((i) => iipcc(i, 'A_P')).join(' ')], quarter, reserveMix: reserveMix('BRA'), worldTrillions: Object.fromEntries(Object.entries(world).map(([s, m]) => [s, Object.fromEntries(KEYS.map((k) => [k, tn(m[k])]))])), check: checks.reduce((a, c) => ((a[c[7]] = (a[c[7]] ?? 0) + 1), a), {}) }, null, 1));
