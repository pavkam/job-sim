// Recompute the survey ratios from the public extracts without importing the data generators.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLine, readTable } from './csv.mjs';
import { key, total } from './review-edition.mjs';

const root = 'data/raw/short_of_money/';
const short = 'households_short_of_money';
const home = 'short_of_money_owe_home_loans';
const other = 'short_of_money_owe_other_loans';
const income = 'short_of_money_part_of_income';
const spent = 'short_of_money_part_of_spending';
const gross = 'short_of_money_part_of_wealth';
const fields = [short, home, other, income, spent, gross];
const liquid = 'liquid_savings_months',
  shares = 'equity_holding_share',
  mortgage = 'mortgage_share';
const owners = 'equity_share_by_band';
const codes = [
  'health teachers software business_pro knowledge_other managers health_teaching',
  'cashiers shop_market fast_food hospitality cleaners care_workers protect_armed office_clerks call_centre clerks care_protect shops',
  'builders_drivers farm_workers farm_labour farm_sellers factory builders drivers labourers',
];
const places = new Map(codes.flatMap((list, k) => list.split(' ').map(name => [name, k + 1])));
function numeric(filename, keys) {
  const [header, ...lines] = readFileSync(root + filename + '.csv', 'utf8')
    .trim()
    .split(/\r?\n/);
  const names = parseLine(header.replace(/^\uFEFF/, ''));
  const cols = keys.split(' ').map(name => [name, names.indexOf(name)]);
  for (const [name, index] of cols) {
    assert(index >= 0, name + ' missing from ' + filename);
  }
  return lines.map(line => {
    const row = parseLine(line);
    return Object.fromEntries(
      cols.map(([name, pos]) => {
        assert(Number.isFinite(+row[pos]), name);
        return [name, +row[pos]];
      }),
    );
  });
}
function families(year) {
  return numeric(
    'SCFP' + year,
    'WGT NORMINC AGE OCCAT1 OCCAT2 LIQ CDS SAVBND STOCKS BOND NMMF INCOME MRTHEL RESDBT DEBT RETQLIQ CASHLI OTHMA HOUSES ORESRE NNRESRE BUS HEQUITY HNH_MORT WAGEINC' +
      (year === 2025 ? ' TOTSPENDNH RENT MORTPAY' : ''),
  );
}
const fraction = (rows, get) =>
  total(rows.map(row => get(row) * row.WGT)) / total(rows.map(row => row.WGT));
export function ownership(rows) {
  const sums = new Map();
  assert(rows.length > 0);
  for (const p of rows) {
    assert(
      p.WGT > 0 &&
        Number.isFinite(p.WGT) &&
        Number.isFinite(p.NORMINC) &&
        [0, 1].includes(p.HEQUITY),
    );
    const block = sums.get(p.NORMINC) ?? { people: 0, owners: 0 };
    block.people += p.WGT;
    block.owners += p.WGT * p.HEQUITY;
    sums.set(p.NORMINC, block);
  }
  const weight = total(rows.map(r => r.WGT));
  let start = 0;
  const intervals = [...sums]
    .sort(([a], [b]) => a - b)
    .map(([, cell]) => {
      const end = start + cell.people / weight;
      const result = { start, end, share: cell.owners / cell.people };
      start = end;
      return result;
    });
  return Array.from({ length: 10 }, (_, i) =>
    total(
      intervals.map(
        b => b.share * Math.max(0, Math.min(i + 1, 10 * b.end) - Math.max(i, 10 * b.start)),
      ),
    ),
  );
}
function employeeClasses(rows) {
  const out = new Map();
  for (const kind of [1, 2, 3]) {
    const sample = rows.filter(
      p => p.OCCAT1 === 1 && p.OCCAT2 === kind && p.AGE >= 25 && p.AGE <= 64,
    );
    const cash = sample
      .filter(p => p.WAGEINC > 0)
      .map(p => [(12 * p.LIQ) / p.WAGEINC, p.WGT])
      .sort(([a], [b]) => a - b);
    let remaining = total(cash.map(([, weight]) => weight)) / 2;
    const [median] = cash.find(([, weight]) => (remaining -= weight) <= 0);
    out.set(kind, {
      [liquid]: median,
      [shares]: fraction(sample, p => p.HEQUITY),
      [mortgage]: fraction(sample, p => p.HNH_MORT),
    });
  }
  return out;
}
function american(p) {
  const money = p.LIQ + p.CDS + p.SAVBND + p.STOCKS + p.BOND + p.NMMF;
  const loans = p.MRTHEL + p.RESDBT;
  return {
    weight: p.WGT,
    low: 12 * money < p.INCOME,
    amounts: [
      1,
      loans,
      p.DEBT - loans,
      p.INCOME,
      (p.TOTSPENDNH ?? 0) + 12 * ((p.RENT ?? 0) + (p.MORTPAY ?? 0)),
      money + p.RETQLIQ + p.CASHLI + p.OTHMA + p.HOUSES + p.ORESRE + p.NNRESRE + p.BUS,
    ],
  };
}
function mexican(p) {
  const money = p.V_CTACHQS + p.V_NOMPEN + p.V_CTAGOB + p.V_PRVINVR + p.V_OTROAF;
  return {
    weight: p.FAC_HOG,
    low: 12 * money < p.ING_TOTAL,
    amounts: [
      1,
      p.MTO_HIPOT,
      p.MTO_NOHIPO,
      p.ING_TOTAL,
      0,
      money + p.V_AFORE + p.V_SEGVID + p.VAL_VPAL + p.VAL_VSEC + p.VAL_NGCIO + p.VAL_BPROD,
    ],
  };
}
function shortfalls(rows) {
  const eligible = rows.filter(row => row.low);
  return Object.fromEntries(
    fields.map((k, i) => {
      const amount = sample => total(sample.map(p => p.weight * p.amounts[i]));
      return [k, amount(eligible) / amount(rows)];
    }),
  );
}
// A separate numerical integration of the normal density for the OECD link and the two-country adjustments.
export function normal(z) {
  const x = Math.abs(z);
  assert(x <= 6, 'Outside the verified normal range');
  let term = x;
  let sum = term;
  for (let n = 1; n < 80; n++) {
    term *= (x * x) / (2 * n + 1);
    sum += term;
  }
  return 0.5 + (Math.sign(z) * Math.exp((-z * z) / 2) * sum) / Math.sqrt(2 * Math.PI);
}
export function quantile(p) {
  assert(p >= normal(-6) && p <= normal(6));
  let low = -6,
    high = 6;
  for (let n = 0; n < 50; n++) {
    const m = (low + high) * 0.5;
    if (normal(m) < p) {
      low = m;
    } else {
      high = m;
    }
  }
  return (low + high) / 2;
}
const sig = (x, k) => Number(x.toPrecision(k));
function fromOecd(control, r) {
  const oecd = new Map();
  for (const x of readTable(root + 'oecd_wealth.csv')) {
    if (x.MEASURE !== 'SH_LFA_B' || x.THRESHOLD !== 'PL_25' || !x.OBS_VALUE) {
      continue;
    }
    assert.equal(x.UNIT_MEASURE, 'PT_POP');
    if ((oecd.get(x.REF_AREA)?.year ?? '') < x.TIME_PERIOD) {
      oecd.set(x.REF_AREA, { year: x.TIME_PERIOD, value: +x.OBS_VALUE / 100 });
    }
  }
  assert.equal(oecd.get('USA').year, '2022');
  const adjustment = quantile(control) - quantile(oecd.get('USA').value);
  const linked = new Map();
  for (const [iso3, row] of oecd) {
    const p = normal(quantile(row.value) + adjustment);
    linked.set(iso3, p);
    const f = r.known(iso3, short);
    if (f?.source_id === 'oecd_wealth' && r.state(f) !== 'current') {
      assert.equal(row.year, f.year);
      r.add(
        f,
        sig(p, 3),
        'OECD PL_25, liquid assets below three months of poverty income. Recomputed the shift from US families in 2022.',
      );
    }
  }
  return linked;
}
function world(r, sources, us, mx) {
  const ppp = new Map();
  for (const x of JSON.parse(readFileSync(root + 'wb_gdp_person.json', 'utf8'))[1]) {
    if (x.value > 0 && (ppp.get(x.countryiso3code)?.year ?? '') < x.date) {
      ppp.set(x.countryiso3code, { year: x.date, x: Math.log(x.value) });
    }
  }
  sources.set('USA', us[short]);
  sources.set('MEX', mx[short]);
  const rows = [...sources]
    .filter(([iso3]) => ppp.has(iso3) && r.known(iso3, short))
    .map(([iso3, share]) => [ppp.get(iso3).x, quantile(share)]);
  const mean = v => total(v) / v.length;
  const x = mean(rows.map(p => p[0])),
    y = mean(rows.map(p => p[1]));
  const slope =
    total(rows.map(([a, b]) => (a - x) * (b - y))) / total(rows.map(([a]) => (a - x) ** 2));
  const score = y + slope * (ppp.get('WLD').x - x);
  assert.equal(sig(normal(score), 3), +r.known('WLD', short).value);
  for (const name of fields.slice(1)) {
    const gap = mean([us, mx].map(p => quantile(p[short]) - quantile(p[name])));
    const f = r.known('WLD', name);
    r.add(
      f,
      sig(normal(score - gap), 3),
      'Rebuilt the world estimate from income and the mean of the US and Mexican gaps, retaining the spending proxy.',
    );
  }
}
export function moneyReview(r) {
  const sample = families(2025);
  const bands = ownership(sample);
  const byClass = employeeClasses(sample);
  const us = shortfalls(sample.map(american));
  const older = families(2022);
  const mx = shortfalls(
    numeric(
      'conjunto_de_datos_tconcentradora_enfih_2019',
      'FAC_HOG ING_TOTAL V_CTACHQS V_NOMPEN V_CTAGOB V_PRVINVR V_OTROAF MTO_HIPOT MTO_NOHIPO V_AFORE V_SEGVID VAL_VPAL VAL_VSEC VAL_NGCIO VAL_BPROD',
    ).map(mexican),
  );
  assert.equal(Number(fraction(sample, p => p.HEQUITY).toFixed(4)), 0.5618);
  assert.deepEqual(
    [total(bands.slice(0, 5)) / 5, total(bands.slice(5, 9)) / 4, bands[9]].map(x =>
      Math.round(x * 100),
    ),
    [31, 77, 97],
  );
  for (const f of r.facts.filter(f => f.source_id === 'fed_scf_2025' && r.state(f) !== 'current')) {
    assert.equal(f.year, '2025');
    if (f.indicator === owners) {
      r.add(
        f,
        sig(bands[Number(f.category.slice(1)) - 1], 5),
        'SCF. Intersected each tied usual-income block with the ten population intervals. All ages, WGT and HEQUITY.',
      );
    } else if ([liquid, mortgage, shares].includes(f.indicator)) {
      const kind = places.get(f.category);
      const n = byClass.get(kind)[f.indicator];
      assert(Number.isFinite(n), key(f));
      r.add(
        f,
        Number(n.toFixed(3)),
        'SCF. Weighted employee households aged 25–64 in OCCAT2 class ' +
          kind +
          '. Checked the cohort assignment separately from the estimate.',
      );
    }
  }
  for (const [iso3, values] of [
    ['USA', us],
    ['MEX', mx],
  ]) {
    for (const indicator of fields) {
      if (!Number.isFinite(values[indicator])) {
        continue;
      }
      r.add(
        r.known(iso3, indicator),
        sig(values[indicator], 3),
        'Weighted household extract. Liquid assets below one month of income, denominator specific to this amount.',
      );
    }
  }
  mx[spent] = (mx[short] + mx[income]) / 2;
  const linked = fromOecd(shortfalls(older.map(american))[short], r);
  world(r, linked, us, mx);
}
