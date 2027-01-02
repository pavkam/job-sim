// Check gross wealth and the six asset shares against the dated national balance sheets.
// Use local currencies throughout and keep the latest distribution distinct from year-end GDP comparisons.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readTable } from './csv.mjs';
import { readXlsx } from './office.mjs';
import { table } from './households/sole_tables.mjs';
import { total, middle as median } from './review-edition.mjs';

const root = 'data/raw/wealth';
const assets = ['equity_listed', 'business_unlisted', 'housing', 'deposits', 'bonds', 'pensions'];
const mix = 'wealth_by_asset';
const stock = 'household_wealth';
const countries = readTable('data/taxonomy/countries.csv');
const byCode = new Map(countries.map(p => [p.iso3, p]));
const digits = (x, d) => Number(x.toPrecision(d));
function checkGroup(r, iso, parts, year, reason, annual, precision = 3) {
  assert.equal(parts.length, 6);
  assert(parts.every(n => n >= 0 && Number.isFinite(n)) && total(parts) > 0, iso);
  const gross = total(parts);
  if (annual) {
    const row = r.known(iso, stock);
    assert.equal(row.year, String(year));
    r.add(
      row,
      digits(gross / annual, precision),
      reason +
        ' Sum of all six assets before debts over GDP for the same year, both in local currency.',
    );
  } else {
    for (const [i, name] of assets.entries()) {
      const f = r.known(iso, mix, name);
      assert.equal(f.year, String(year));
      r.add(
        f,
        digits(parts[i] / gross, precision + 1),
        reason + ' Rebuilt the six amounts before debts and divided this component by their total.',
      );
    }
  }
}

function usa(r) {
  const dfa = readTable(root + '/dfa/dfa-networth-levels-detail.csv');
  for (const period of ['2025:Q4', '2026:Q3']) {
    const rows = dfa.filter(p => p.Date === period);
    assert.equal(rows.length, 5);
    assert.equal(new Set(rows.map(p => p.Category)).size, 5);
    const sum = (...names) => total(rows.map(row => total(names.map(k => +row[k]))));
    const a = [
      sum('Corporate equities and mutual fund shares'),
      sum('Miscellaneous other equity'),
      sum('Real estate'),
      sum('Deposits', 'Money market fund shares'),
      sum('Debt securities'),
      sum(
        'Annuities',
        'DC pension entitlements',
        'DB pension entitlements',
        'Life insurance reserves',
      ),
    ];
    const year = period.slice(0, 4);
    const gdp = period.endsWith('Q4')
      ? json(root + '/wb_gdp_usa.json')[1].find(p => p.date === year).value / 1e6
      : undefined;
    checkGroup(
      r,
      'USA',
      a,
      year,
      'Fed DFA ' +
        period +
        '. All five non-overlapping wealth groups in millions of dollars, including pension claims.',
      gdp,
      4,
    );
  }
}
function europe(r) {
  const isoCodes = new Map(json(root + '/wb_countries.json')[1].map(p => [p.id, p.iso2Code]));
  const price = table(root + '/eurostat_gdp.json');
  const balance = table(root + '/eurostat_f_bs.json');
  const property = table(root + '/eurostat_nfa_bs.json');
  for (const f of r.facts.filter(
    p => p.indicator === stock && p.source_id === 'eurostat_household_balance_sheets',
  )) {
    const { iso3, year: time } = f;
    const geo = iso3 === 'GRC' ? 'EL' : isoCodes.get(iso3);
    const asset = na_item =>
      balance({
        na_item,
        geo,
        time,
        sector: 'S14_S15',
        co_nco: 'NCO',
        finpos: 'ASS',
        unit: 'MIO_NAC',
      }).value;
    const real = asset10 =>
      property({ asset10, geo, time, sector: 'S14_S15', unit: 'CP_MNAC' })?.value;
    const land = real('N211N');
    const amounts = [
      asset('F511') + asset('F52'),
      asset('F512') + asset('F519'),
      real('N111N') + (land ?? 0),
      asset('F2'),
      asset('F3'),
      asset('F62') + asset('F63_F64_F65'),
    ];
    const reason =
      'Eurostat S14_S15, unconsolidated assets, annual prices in millions. ' +
      (land === undefined || land === null
        ? 'Only dwellings available.'
        : 'Land and dwellings included.');
    checkGroup(
      r,
      iso3,
      amounts,
      time,
      reason,
      price({ geo, time, na_item: 'B1GQ', unit: 'CP_MNAC' }).value,
      4,
    );
  }
}

function json(file) {
  return JSON.parse(readFileSync(file, 'utf8'));
}
function regional(iso, peers) {
  const c = byCode.get(iso);
  const levels = ['Low income', 'Lower-middle income', 'Upper-middle income', 'High income'];
  const candidates = peers.filter(p => p.iso3 !== iso && p.iso3 !== 'WLD');
  const distance = p =>
    Math.abs(levels.indexOf(c.income_level) - levels.indexOf(byCode.get(p.iso3).income_level));
  const same = candidates.filter(p => distance(p) === 0);
  return [
    same.filter(p => byCode.get(p.iso3).region === c.region),
    same,
    candidates.filter(p => distance(p) <= 1),
    candidates,
  ].find(list => list.length >= 4);
}
function householdAccounts(path, full) {
  const gdp = new Map(
    json(path + 'gdp.json')[1]
      .filter(p => p.value > 0)
      .map(p => [p.countryiso3code + p.date, p.value]),
  );
  const houses = new Map();
  for (const p of readTable(path + 'homes.csv')) {
    if (
      !p.OBS_VALUE ||
      p.UNIT_MEASURE !== 'XDC' ||
      !(p.PRICE_BASE === 'V' || (!full && p.PRICE_BASE === '_Z'))
    ) {
      continue;
    }
    const k = p.REF_AREA + p.TIME_PERIOD;
    const row = houses.get(k) ?? { iso3: p.REF_AREA, year: p.TIME_PERIOD, produced: gdp.get(k) };
    row[p.INSTR_ASSET] = Number(p.OBS_VALUE) * 10 ** Number(p.UNIT_MULT || 6);
    houses.set(k, row);
  }
  const eligible = [...houses.values()].filter(
    p => byCode.has(p.iso3) && p.N111N > 0 && p.N211N > 0 && p.produced > 0,
  );
  const peers = [...Map.groupBy(eligible, p => p.iso3).values()].map(
    rows => rows.toSorted((a, b) => +b.year - Number(a.year))[0],
  );
  const stockByYear = new Map();
  for (const flow of full
    ? ['DF_T720R_A', 'DF_T710R_A']
    : ['DF_T710R_A', 'DF_T720R_A', 'DF_T720R_Q']) {
    const records = new Map();
    for (const p of readTable(path + flow + '.csv')) {
      if (
        !p.OBS_VALUE ||
        !['T', '_T', '_Z'].includes(p.MATURITY) ||
        !['_T', '_Z'].includes(p.CURRENCY_DENOM)
      ) {
        continue;
      }
      if (p.TIME_PERIOD.includes('-') && !p.TIME_PERIOD.endsWith('-Q4')) {
        continue;
      }
      assert(p.ACCOUNTING_ENTRY === 'A' && p.SECTOR === 'S1M' && p.UNIT_MEASURE === 'XDC');
      const k = p.REF_AREA + p.TIME_PERIOD.slice(0, 4);
      const row = records.get(k) ?? { flow, iso3: p.REF_AREA, time: p.TIME_PERIOD };
      row[p.INSTR_ASSET] = Number(p.OBS_VALUE) * 10 ** Number(p.UNIT_MULT);
      records.set(k, row);
    }
    for (const [key, p] of records) {
      if (stockByYear.has(key)) {
        continue;
      }
      if (!full) {
        const pensions =
          p.F6M ??
          ([p.F63, p.F64, p.F65].some(Number.isFinite)
            ? total([p.F63 ?? 0, p.F64 ?? 0, p.F65 ?? 0])
            : undefined);
        if (
          ![p.F2, p.F3, p.F51, p.F52, p.F62, pensions].every(Number.isFinite) ||
          !byCode.has(p.iso3)
        ) {
          continue;
        }
        p.F6 = p.F62 + pensions;
      }
      stockByYear.set(key, p);
    }
  }
  const rows = [...stockByYear.values()];
  const reference = full
    ? rows
    : [...Map.groupBy(rows, p => p.iso3).values()].map(
        a => a.toSorted((x, y) => y.time.localeCompare(x.time))[0],
      );
  const measured = reference.filter(p => p.F51 > 0 && Number.isFinite(p.F511));
  const direct = median(measured.map(p => p.F511 / p.F51));
  const quoted = median(
    measured.filter(p => Number.isFinite(p.F52)).map(p => (p.F511 + p.F52) / (p.F51 + p.F52)),
  );
  return { gdp, houses, peers, stockByYear, direct, quoted };
}

function portfolio(r, full) {
  const path = root + (full ? '_large/' : '_more/');
  const { gdp, houses, peers, stockByYear, direct, quoted } = householdAccounts(path, full);
  const source = full ? 'oecd_household_accounts' : 'oecd_household_sheets';
  for (const row of r.facts.filter(f => f.indicator === stock && f.source_id === source)) {
    const { iso3, year } = row;
    const k = iso3 + year;
    const financial = stockByYear.get(k);
    const { F2, F3, F5, F6, F51, F511, flow, time } = financial;
    assert(row.locator.includes(flow) && row.locator.includes(time));
    const funds = financial.F52 ?? F5 - F51;
    const securities = F51 === undefined ? F5 : F51 + funds;
    const listed = F51 === undefined ? F5 * quoted : funds + (F511 ?? F51 * direct);
    const { N111N, N211N } = houses.get(k) ?? {};
    const annual = gdp.get(k);
    let home = N111N + N211N;
    let reason =
      'OECD S1M, ' + flow + ' ' + time + '. Units and currency matched to national accounts.';
    if (row.quality !== 'measured' && !(N111N > 0 && N211N > 0)) {
      const sample = regional(iso3, peers);
      const base = full && N111N > 0 ? 'N111N' : full && N211N > 0 ? 'N211N' : 'produced';
      const factor = median(sample.map(p => (p.N111N + p.N211N) / p[base]));
      home = (base === 'produced' ? annual : houses.get(k)[base]) * factor;
      reason += ' Home estimate based on ' + sample.length + ' directly observed ratios.';
    }
    if (F511 === undefined) {
      reason += ' Applied the median listed share.';
    }
    const parts = [listed, securities - listed, home, F2, F3, F6];
    checkGroup(r, iso3, parts, year, reason, annual);
    checkGroup(r, iso3, parts, year, reason);
  }
}
function local(r) {
  const source = root + '_large/';
  const lines = readXlsx(source + 'taiwan.xlsx');
  assert.match(lines[1][3], /民國113年底/);
  assert.match(lines[2][3], /Households/);
  assert.match(lines[4][3], /Assets/);
  const component = (...fields) =>
    total(
      fields.map(k => {
        const candidates = lines.filter(
          row => Number(row[3]) > 0 && row[0].replace(/\s/g, '').includes(k),
        );
        assert.equal(candidates.length, 1, k);
        return +candidates[0][3] * 100;
      }),
    );
  const q = json(source + 'taiwan_gdp.json').data;
  assert.deepEqual(
    q.structure.dimensions.observation[0].values.map(c => c.id),
    ['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4'],
  );
  const quarters = Object.values(q.dataSets[0].series).flatMap(a =>
    Object.values(a.observations).map(x => x[0]),
  );
  assert.equal(quarters.length, 4);
  const items = [
    component('上市上櫃公司股權', '共同基金'),
    component('其他企業權益'),
    component('房屋及營建工程', '1.建地', '2.非建地', '住宅、商業及工業區土地'),
    component('1.通貨', '2.活期性存款', '3.定期性存款'),
    component('附條件交易', '短期票券', '政府債券', '國內公司債', '金融債券'),
    component('人壽保險準備', '退休基金準備'),
  ];
  const sheet = json(source + 'singapore.json').Data.row;
  const sg = (...labels) =>
    total(
      labels.map(id => {
        const line = sheet.find(p => p.rowText.trim() === id);
        const v = line.columns.find(p => p.key === '2025 4Q').value;
        assert(+v > 0);
        return Number(v);
      }),
    );
  const gdp = json(source + 'gdp.json')[1].find(
    p => p.countryiso3code === 'SGP' && p.date === '2025',
  );
  for (const [iso, year, amounts, annual, why] of [
    [
      'TWN',
      2024,
      items,
      total(quarters),
      'DGBAS table 4 and four current-price GDP quarters. Converted 100 million to millions. Unsplit overseas assets excluded.',
    ],
    [
      'SGP',
      2025,
      [
        sg('Listed Shares & Securities', 'Unit Trusts & Investment Funds'),
        sg('Unlisted Shares & Securities'),
        sg('Residential Property Assets'),
        sg('Currency & Deposits'),
        0,
        sg('Life Insurance', 'Central Provident Fund (CPF)', 'Pension Funds'),
      ],
      gdp.value / 1e6,
      'M700981 fourth quarter. Bonds included with securities and assigned no second share.',
    ],
  ]) {
    checkGroup(r, iso, amounts, year, why, annual);
    checkGroup(r, iso, amounts, year, why);
  }
}

function peers(r) {
  const position = iso => {
    const debt = ['mortgage_debt', 'consumer_debt'].map(k => r.known(iso, k));
    const people = +r.known(iso, 'population')?.value;
    const gdp = +r.known(iso, 'gdp_ppp')?.value;
    if (debt.some(f => f?.source_id !== 'imf_gdd') || !(people > 0 && gdp > 0)) {
      return;
    }
    return [Math.log(gdp / people), Math.log(total(debt.map(p => +p.value)))];
  };
  const observations = r.facts.filter(
    p => p.indicator === stock && p.quality === 'measured' && position(p.iso3),
  );
  const points = observations.map(p => ({ p, coords: position(p.iso3) }));
  const axes = [0, 1].map(i => points.map(x => x.coords[i]));
  const sums = axes.map(samples =>
    total(samples.map(x => (x - total(samples) / samples.length) ** 2)),
  );
  for (const row of r.facts.filter(f => f.method_id === 'm_household_wealth_nearest')) {
    const focus = position(row.iso3);
    const distance = point => total(focus.map((n, i) => (n - point.coords[i]) ** 2 / sums[i]));
    assert(focus.every((x, j) => Math.min(...axes[j]) <= x && x <= Math.max(...axes[j])));
    const five = points
      .toSorted((a, b) => distance(a) - distance(b) || a.p.iso3.localeCompare(b.p.iso3))
      .slice(0, 5)
      .map(x => x.p);
    assert(row.locator.endsWith(five.map(p => p.iso3).join(', ')), row.iso3);
    r.add(
      row,
      digits(median(five.map(p => +p.value)), 3),
      'Rebuilt the five nearest countries using standardised log PPP income and total published debt. Checked both bounds, donor order and the median. No asset mix was filled.',
    );
  }
}
export function wealthReview(r) {
  usa(r);
  europe(r);
  portfolio(r, true);
  portfolio(r, false);
  local(r);
  peers(r);
}
