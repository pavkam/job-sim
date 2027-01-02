// Read the income groups and the spending bases used in each survey.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { localBls } from './releases.mjs';
import { table } from './households/sole_tables.mjs';
import { readTable } from './csv.mjs';
import { readXlsx } from './office.mjs';
import { total, middle } from './review-edition.mjs';
const ISO2 = {
  BE: 'BEL',
  BG: 'BGR',
  CZ: 'CZE',
  DK: 'DNK',
  DE: 'DEU',
  EE: 'EST',
  IE: 'IRL',
  EL: 'GRC',
  ES: 'ESP',
  FR: 'FRA',
  HR: 'HRV',
  IT: 'ITA',
  CY: 'CYP',
  LV: 'LVA',
  LT: 'LTU',
  LU: 'LUX',
  HU: 'HUN',
  MT: 'MLT',
  NL: 'NLD',
  AT: 'AUT',
  PL: 'POL',
  PT: 'PRT',
  RO: 'ROU',
  SI: 'SVN',
  SK: 'SVK',
  FI: 'FIN',
  SE: 'SWE',
  NO: 'NOR',
  UK: 'GBR',
  ME: 'MNE',
  MK: 'MKD',
  RS: 'SRB',
  TR: 'TUR',
  XK: 'XKX',
};

const root = 'data/raw/buys/';
const weight = 'spending_share_by_band';
const cheap = 'eating_out_cheap_share_by_band';
const paid = 'actual_rent_share_by_income';
const fifths = [0, 1, 2, 3, 4];
const tenths = k => ['d' + (2 * k + 1), 'd' + (2 * k + 2)];
const round = x => Math.round(x * 1000) / 1000;
const income = new Map(readTable('data/taxonomy/countries.csv').map(p => [p.iso3, p.income_level]));
function cheaper() {
  const fractions = [
    [2024, 10],
    [2025, 9],
  ].map(([year, index]) => {
    const rows = readXlsx(
      root + 'ons_wb1_fye' + year + '.xlsx',
      'xl/worksheets/sheet' + index + '.xml',
    );
    const codes = new Map(
      rows.filter(p => /^11\.1\.\d$/.test(p[1]?.trim())).map(p => [p[1].trim(), p]),
    );
    return fifths.map(k => {
      const price = group => {
        const text = codes.get('11.1.' + group)[k + 4];
        assert(/^\d+(\.\d+)?$/.test(text), text);
        return Number(text);
      };
      const count = total([3, 4, 5].map(price));
      return count / (price(1) + count);
    });
  });
  return fifths.map(k => (fractions[0][k] + fractions[1][k]) / 2);
}

function japan() {
  const rows = readXlsx(root + 'jp/y742202000.xlsx');
  return fifths.map(k => {
    const yen = name => {
      const line = rows.find(
        p => p[2]?.trim().replace(/\s+/g, ' ') === name && p[k + 5] && Number.isFinite(+p[k + 5]),
      );
      assert(line, name);
      return +line[k + 5];
    };
    const away = yen('Meals outside the home'),
      lease = yen('Rents for dwelling and land'),
      leisure = yen('Recreational services');
    const base = yen('Consumption expenditures') - yen('Remittance') - yen('Money gifts');
    return {
      base,
      actual: lease,
      amounts: {
        food_home: yen('Food') - away,
        eat_out: away,
        leisure,
        rent: lease,
        travel:
          yen('Transportation and communication') -
          yen('Communication') -
          yen('Private transportation'),
        energy: yen('Fuel, light and water charges') - yen('Water and sewerage charges'),
        home_repair: yen('Housing') - lease,
        goods_everyday:
          yen('Medicines') + yen('Clothing and footwear') + yen('Culture and recreation') - leisure,
        goods_durable: yen('Furniture and household utensils'),
      },
    };
  });
}
function ibge(sheet, variable) {
  const blocks = JSON.parse(readFileSync(root + 'ibge/pof_' + sheet + '.json', 'utf8')).find(
    row => row.id === variable,
  );
  const values = new Map();
  for (const entry of blocks.resultados) {
    const cls = id =>
      Object.keys(entry.classificacoes.find(p => p.id === id)?.categoria ?? {})[0] ?? '';
    const key = cls('339') + '/' + cls('12190');
    assert(!values.has(key) && entry.series.length === 1, key);
    values.set(key, Number(entry.series[0].serie['2018']));
  }
  return (group, name = '') => {
    const x = values.get(group + '/' + name);
    assert(Number.isFinite(x), group + '/' + name);
    return x;
  };
}

export function slices(counts) {
  assert(counts.length > 0 && counts.every(n => Number.isFinite(n) && n > 0));
  const size = total(counts) / 5;
  const result = fifths.map(k =>
    counts.map((n, j) => {
      const start = total(counts.slice(0, j));
      return Math.max(0, Math.min(n, (k + 1) * size - start) - Math.max(0, k * size - start));
    }),
  );
  assert(result.every(w => Math.abs(total(w) - size) < 1e-6));
  return result;
}

function brazil() {
  const spend = ibge(6715, '1201'),
    food = ibge(6972, '1201'),
    pop = ibge(6977, '1211');
  const groups = Array.from({ length: 7 }, (_, i) => 47558 + i);
  return slices(groups.map(c => pop(c))).map(counts => {
    const weighted = f => total(groups.map((c, i) => f(c) * counts[i]));
    const reais = (...codes) => weighted(c => total(codes.map(k => spend(c, k))));
    const away = weighted(c => (spend(c, 103539) * food(c, 103692)) / food(c, 103625));
    return {
      base: reais(103538),
      actual: reais(8007),
      amounts: {
        food_home: reais(103539) - away,
        eat_out: away,
        travel: reais(8012, 103562),
        leisure: reais(8016),
        rent: reais(103541),
        energy: reais(8018, 8022),
        home_repair: reais(8024),
        goods_everyday: reais(103554, 8025, 103575, 103598, 103593, 8015),
        goods_durable: reais(8026, 111442, 103566, 103594),
      },
    };
  });
}
function careWeight(r, iso, k) {
  const data = table('data/raw/spending/hbs_str_t223.json');
  const values = [];
  for (const [geo, code] of Object.entries(ISO2)) {
    const row = r.known(code, weight, 'd' + (2 * k + 1) + '|care');
    if (
      row?.source_id !== 'eurostat_hbs' ||
      row.quality !== 'measured' ||
      income.get(code) !== income.get(iso)
    ) {
      continue;
    }
    const v =
      data({ geo, time: row.year, quant_inc: 'QU' + (k + 1), coicop: 'CP124', unit: 'PM' }).value /
      1000;
    assert.equal(round(v), +row.value);
    values.push(v);
  }
  assert(values.length >= 3);
  if (income.get(iso) !== income.get('USA')) {
    return middle(values);
  }
  const us = Number(r.known('USA', weight, 'd' + (2 * k + 1) + '|care').value);
  // Only the rounded US share is available here. Test whether any value in its interval can move the median.
  const lo = middle([...values, us - 0.0005]),
    hi = middle([...values, us + 0.0005]);
  assert.equal(lo, hi, 'The missing US original could move the care median');
  return middle([...values, us]);
}
export function spendingReview(r) {
  const shares = cheaper();
  const series = ['RNTDWELL', 'TOTALEXP', 'INSPENSN', 'CASHCONT'];
  const name = (item, k) => 'CXU' + item + 'LB010' + (k + 2) + 'M';
  const survey = localBls(
    'rent',
    fifths.flatMap(k => series.map(item => name(item, k))),
    /^A01$/,
  );
  for (const k of fifths) {
    for (const band of tenths(k)) {
      r.add(
        r.known('GBR', cheap, band),
        round(shares[k]),
        'ONS 3.1E5. Computed the share of items 11.1.3–5 in those items and 11.1.1 separately in FYE 2024 and 2025, then averaged the two shares. Both tenths use the same fifth.',
      );
    }
    const amount = item =>
      +survey.find(p => p.seriesID === name(item, k)).data.find(p => p.year === '2023').value;
    const us = amount('RNTDWELL') / (amount('TOTALEXP') - amount('INSPENSN') - amount('CASHCONT'));
    r.add(
      r.known('USA', paid, 'q' + (k + 1)),
      +us.toFixed(4),
      'CE 2023 annual values. Rented dwellings over expenditures less personal insurance, pensions and cash contributions. Matched income group and year.',
    );
  }
  for (const [iso, rows, reason] of [
    [
      'BRA',
      brazil(),
      'POF 2017–18. Reweighted seven classes to equal family counts before division. Food outside uses the corresponding POF 6972 class.',
    ],
    [
      'JPN',
      japan(),
      'FIES 2023. Two or more persons. Deducted gifts and remittances from the fifth’s monthly consumption in yen.',
    ],
  ]) {
    for (const [k, { base, actual, amounts }] of rows.entries()) {
      const values = Object.fromEntries(
        Object.entries(amounts).map(([name, value]) => [name, value / base]),
      );
      values.care = careWeight(r, iso, k);
      values.other = 1 - total(Object.values(values));
      assert(Object.values(values).every(v => v >= 0 && v <= 1));
      for (const band of tenths(k)) {
        for (const [kind, v] of Object.entries(values)) {
          const extra = ['care', 'other'].includes(kind)
            ? ' Checked the median for care before the remainder.'
            : '';
          r.add(r.known(iso, weight, band + '|' + kind), round(v), reason + extra);
        }
      }
      const ratio = actual / base;
      r.add(
        r.known(iso, paid, 'q' + (k + 1)),
        iso === 'BRA' ? +ratio.toFixed(4) : round(ratio),
        reason +
          (iso === 'BRA'
            ? ' Cash rent alone, without the imputed component.'
            : ' Only rent paid, at the spending table’s precision.'),
      );
    }
  }
}
