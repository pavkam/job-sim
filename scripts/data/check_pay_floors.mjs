// The second look at wage floors against middle pay, at how far pay spreads within an occupation, and at poverty lines.
// Run: node scripts/data/check_pay_floors.mjs [--write] [--verify]   (without either it only calculates)
// Needs the files named in docs/research/checking_pay_floors.md in data/raw/group8/pay, as they were read for the records.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { records } from '../world/records.mjs';
import { parseLine } from './lib/csv.mjs';
import {
  borderOfTenths,
  giniOfMedian,
  pointWith,
  spreadOfGini,
  spreadWithin,
  topTenthFrom,
} from './lib/pay-spread-review.ts';
import { readXlsx } from './lib/office.mjs';
import { review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';

if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
const RAW = 'data/raw/group8/pay/';
const reviews = await review(
  [
    'minimum_wage_to_middle_pay',
    'agreement_coverage',
    'pay_median',
    'pay_top_tenth_from',
    'pay_spread_within',
    'poverty_line',
  ],
  'job-shock-dev',
);
const scope = reviews.facts.filter(fact => reviews.state(fact) === 'open');
const places = new Map(readTable('data/taxonomy/countries.csv').map(c => [c.iso3, c]));

const rowsOf = text => {
  const [head, ...lines] = text
    .trim()
    .split(/\r?\n/)
    .map(line => parseLine(line));
  return lines.map(cells => Object.fromEntries(cells.map((cell, i) => [head[i], cell])));
};
const zipped = id =>
  rowsOf(
    execFileSync('gzip', ['-dc', RAW + id + '.csv.gz'], { encoding: 'utf8', maxBuffer: 2 ** 30 }),
  );
const plain = file => rowsOf(readFileSync(RAW + file, 'utf8'));
const group = (rows, name) => Map.groupBy(rows, name);

// ---- wage floors
const noteOf = (row, kind) => new RegExp(kind + ':\\d+').exec(row.note_indicator)?.[0];
const minimums = new Map(
  zipped('EAR_INEE_NOC_NB_A')
    .filter(r => Number(r.obs_value) > 0)
    .map(r => [r.ref_area + '/' + r.time, r]),
);
const both = id => r => r.sex === 'SEX_T' && Number(r.obs_value) > 0 && (!id || r.classif1 === id);
const middles = group(zipped('EAR_EMTM_SEX_NB_A').filter(both()), r => r.ref_area + '/' + r.time);
const averages = group(
  zipped('EAR_EMTA_SEX_ECO_NB_A').filter(both('ECO_SECTOR_TOTAL')),
  r => r.ref_area + '/' + r.time,
);
/** The minimum over pay, in the newest year that has both in the same money. */
const newestFloor = (iso3, pays) => {
  const keys = [...minimums.keys()]
    .filter(key => key.startsWith(iso3 + '/'))
    .sort()
    .reverse();
  for (const key of keys) {
    const least = minimums.get(key);
    const pay = (pays.get(key) ?? []).filter(
      r => noteOf(r, 'T30') && noteOf(r, 'T30') === noteOf(least, 'T30'),
    );
    if (pay.length > 0) {
      return { year: key.slice(4), least, pay };
    }
  }
  throw new Error('No year with both for ' + iso3);
};
const oecdFloor = new Map();
for (const r of plain('oecd_min2ave.csv')) {
  if (
    r.AGGREGATION_OPERATION === 'MEDIAN' &&
    Number(r.OBS_VALUE) > 0 &&
    !(oecdFloor.get(r.REF_AREA)?.year >= Number(r.TIME_PERIOD))
  ) {
    oecdFloor.set(r.REF_AREA, { year: Number(r.TIME_PERIOD), value: Number(r.OBS_VALUE) / 100 });
  }
}
/** What the ILO says about a minimum that doesn't hold for the whole country. */
const KINDS = {
  'I19:6285': ' The ILO has the rate for work outside farming. Farms have a lower one.',
  'I19:3445': ' The ILO has the rate of one region.',
  'I19:6295': ' The ILO has the lowest rate of any province outside farming.',
  'I19:6292': ' The ILO has the rate for factories.',
  'I19:6287': ' The ILO has the rate for unskilled workers.',
  'I19:6309': ' The ILO has the average of the rates by size of company.',
};
const words = file =>
  readFileSync(RAW + file, 'utf8')
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>|&nbsp;|&#160;/g, ' ')
    .replace(/\s+/g, ' ');
const sentence = (file, start, names) => {
  const text = words(file);
  const at = text.indexOf(start);
  assert(at >= 0, file + ': ' + start);
  const found = text.slice(at, at + 260);
  for (const name of names) {
    assert(found.includes(name), file + ': ' + name);
  }
  return names;
};
const EUROPE = {
  DNK: 'Denmark',
  ITA: 'Italy',
  AUT: 'Austria',
  FIN: 'Finland',
  SWE: 'Sweden',
  ISL: 'Iceland',
  NOR: 'Norway',
  CHE: 'Switzerland',
};
sentence('eurostat_meta.html', 'Denmark, Italy, Austria', [
  ...Object.values(EUROPE),
  'collective agreements',
]);
sentence('ilo_how_many.html', 'including Singapore', [
  'Singapore',
  'Brunei',
  'Ethiopia',
  'Eritrea',
  'Somalia',
]);
sentence('ilo_how_many.html', 'no minimum wage exists in', ['United Arab Emirates']);
const WITHOUT = new Set([...Object.keys(EUROPE), 'SGP', 'BRN', 'ETH', 'ERI', 'SOM', 'ARE']);

// The lowest legal minimum for a month, in the two countries where the ILO has a high one.
const lowest = {
  IDN: () =>
    Number(
      /tahun 2024 sebesar Rp([\d.]+)\. /.exec(words('idn_jateng.html'))[1].replaceAll('.', ''),
    ),
  KEN: () => {
    const rows = readXlsx(RAW + 'ken_employment.xlsx', 'xl/worksheets/sheet12.xml').map(row =>
      Array.from(row ?? [], cell =>
        String(cell ?? '')
          .replaceAll(/\s+/g, ' ')
          .trim(),
      ).filter(Boolean),
    );
    assert(
      rows.some(row => row[0]?.includes('Table 3.12')) &&
        rows.some(row => row[0]?.startsWith('Farm foreman')),
    );
    const column = rows.find(row => row[0] === 'Type of Employee').indexOf('2019');
    return Number(rows.find(row => row[0]?.startsWith('Unskilled employees'))[column]);
  },
};
const floorOf = fact => {
  const { iso3, source_id, year, locator } = fact;
  if (fact.method_id === 'm_minimum_lowest') {
    const [pay, ...more] = middles.get(iso3 + '/' + year);
    assert(more.length === 0);
    return {
      second: lowest[iso3]() / Number(pay.obs_value),
      note:
        (iso3 === 'IDN'
          ? 'The amount read again on the page of the province.'
          : 'The amount read again in table 3.12 of the statistics office, for unskilled employees on farms in 2019.') +
        ' Divided by the middle pay of the ILO for that year. Whether the law knows a lower one was not looked up.',
    };
  }
  if (Number(fact.value) === 0) {
    assert(WITHOUT.has(iso3) && !oecdFloor.has(iso3), iso3);
    return {
      second: 0,
      check: 'source_reread',
      note: source_id.startsWith('euro')
        ? 'The page of Eurostat names it among the countries where agreements set minimum wages.'
        : 'The guide of the ILO names it among the countries without a minimum wage. The page is from 2015, and a law may have come since.',
    };
  }
  if (source_id === 'oecd_minimum_wage') {
    const found = oecdFloor.get(iso3);
    assert.equal(found.year, Number(year), iso3);
    return {
      second: found.value,
      check: 'source_reread',
      note: 'The same number in the table of the OECD: the minimum over the middle pay of full-time employees. There is no newer year.',
    };
  }
  const isAverage = source_id === 'ilostat_minimum_and_average';
  const { year: newest, least, pay } = newestFloor(iso3, isAverage ? averages : middles);
  assert.equal(newest, String(year), iso3);
  const named = [...locator.matchAll(/_NB_A \((\w+:\d+)\) ([\d.]+)/g)].map(m => [
    m[1],
    Number(m[2]),
  ]);
  const used = pay.find(r => r.source === named[1][0] && Number(r.obs_value) === named[1][1]);
  assert(used && least.source === named[0][0] && Number(least.obs_value) === named[0][1], iso3);
  const share = isAverage ? Number(medians.get(iso3)) : 1;
  return {
    second: Number(least.obs_value) / Number(used.obs_value) / share,
    note:
      'Both amounts read again in the tables of the ILO: for a month, in the same money, of the same year, and no newer year has both.' +
      (isAverage ? ' Divided by our own ratio of middle to average pay.' : '') +
      (KINDS[noteOf(least, 'I19')] ?? ''),
  };
};

// ---- how far pay spreads within an occupation
const jobs = new Map();
const medians = new Map();
for (const { iso3, indicator, category, value } of await records('facts')) {
  if (indicator === 'employment_by_occupation' || indicator === 'pay_by_occupation') {
    const mix = jobs.get(iso3) ?? jobs.set(iso3, new Map()).get(iso3);
    const job = mix.get(category) ?? mix.set(category, {}).get(category);
    job[indicator === 'pay_by_occupation' ? 'pay' : 'share'] = Number(value);
  } else if (indicator === 'pay_median') {
    medians.set(iso3, Number(value));
  }
}
const mixOf = iso3 => [...jobs.get(iso3).values()].filter(job => job.pay > 0 && job.share > 0);
const inYear = group(
  plain('LAP_2LID_QTL_RT_A.csv').filter(r => r.time === '2025'),
  r => r.ref_area,
);
const tenth = (iso3, n) =>
  Number(
    inYear.get(iso3).find(r => r.classif1.endsWith('DECILE_' + String(n).padStart(2, '0')))
      .obs_value,
  );
const total = rows => rows.filter(r => r.sex === 'SEX_T' && Number(r.obs_value) > 0);
const surveyKey = r => [r.ref_area, r.source, r.time].join('/');
const payAverages = new Map(
  total(plain('EAR_EMTA_SEX_NB_A.csv')).map(r => [surveyKey(r), Number(r.obs_value)]),
);
const payGinis = new Map(
  total(plain('EAR_EMTG_SEX_NB_A.csv')).map(r => [surveyKey(r), Number(r.obs_value)]),
);
const surveys = new Map();
for (const r of total(plain('EAR_EMTM_SEX_NB_A.csv'))) {
  const median = Number(r.obs_value) / payAverages.get(surveyKey(r));
  if (median >= 0.3 && median < 1 && !(surveys.get(r.ref_area)?.year >= r.time)) {
    surveys.set(r.ref_area, { year: r.time, median, gini: payGinis.get(surveyKey(r)) });
  }
}
const ninth = new Map();
for (const r of plain('oecd_dec.csv')) {
  if (
    r.SEX === '_T' &&
    r.AGGREGATION_OPERATION === 'D9_5' &&
    !(ninth.get(r.REF_AREA)?.year >= r.TIME_PERIOD)
  ) {
    ninth.set(r.REF_AREA, { year: r.TIME_PERIOD, over: Number(r.OBS_VALUE) });
  }
}
const ofTenths = (iso3, border) =>
  borderOfTenths(tenth(iso3, border) / 100, tenth(iso3, border + 1) / 100, border / 10);
/** Middle pay over the average, from the best table that has the country: a survey, the ninth decile of the OECD, or the tenths of the ILO. */
const medianFor = iso3 => {
  const top = ninth.get(iso3);
  return (
    surveys.get(iso3)?.median ??
    (top ? Math.exp(-((Math.log(top.over) / pointWith(0.9)) ** 2) / 2) : ofTenths(iso3, 5))
  );
};
/** Where the best paid tenth begins. The tenths of the ILO say it themselves. */
const topFor = iso3 =>
  surveys.has(iso3) || ninth.has(iso3) ? topTenthFrom(medianFor(iso3)) : ofTenths(iso3, 9);
/** The Gini index of all pay: the published one, or that of the median. */
const giniFor = iso3 => surveys.get(iso3)?.gini ?? giniOfMedian(medianFor(iso3));

// ---- how many have their pay set by an agreement
const covered = { oecd_agreements: new Map(), ilostat_agreements: new Map() };
for (const [source, iso3, year, value] of [
  ...plain('oecd_coverage.csv').map(r => [
    'oecd_agreements',
    r.REF_AREA,
    r.TIME_PERIOD,
    r.OBS_VALUE,
  ]),
  ...zipped('ILR_CBCT_NOC_RT_A').map(r => ['ilostat_agreements', r.ref_area, r.time, r.obs_value]),
]) {
  if (Number(value) > 0 && !(covered[source].get(iso3)?.year >= Number(year))) {
    covered[source].set(iso3, { year: Number(year), share: Number(value) / 100 });
  }
}
const coverageOf = ({ iso3, source_id, year }) => {
  assert.equal(
    source_id,
    covered.oecd_agreements.has(iso3) ? 'oecd_agreements' : 'ilostat_agreements',
    iso3,
  );
  const found = covered[source_id].get(iso3);
  assert.equal(found.year, Number(year), iso3);
  return Math.min(1, found.share);
};

// The smallest spread that was ever measured within the nine large groups of occupations, where at least five have one.
const hourly = new Map();
for (const r of total(plain('EAR_EHRG_SEX_OCU_NB_A.csv')).filter(row =>
  /ISCO08_[1-9]$/.test(row.classif1),
)) {
  const country = hourly.get(r.ref_area) ?? hourly.set(r.ref_area, new Map()).get(r.ref_area);
  if (!(country.get(r.classif1)?.time >= r.time)) {
    country.set(r.classif1, r);
  }
}
const smallest = Math.min(
  ...[...hourly.values()]
    .filter(groups => groups.size >= 5)
    .map(
      groups =>
        [...groups.values()].reduce((sum, r) => sum + spreadOfGini(Number(r.obs_value)), 0) /
        groups.size,
    ),
);
/** What is lent where the occupations alone lie as far apart as all pay: the middle country of the same income level. */
const lentSpread = iso3 => {
  const alike = reviews.facts
    .filter(
      f =>
        f.indicator === 'pay_spread_within' &&
        f.method_id === 'm_pay_spread_within' &&
        places.get(f.iso3).income_level === places.get(iso3).income_level,
    )
    .map(f => Number(f.value))
    .sort((a, b) => a - b);
  return { value: alike[Math.floor(alike.length / 2)], countries: alike.length };
};

// ---- poverty lines
const ofWorld = file => {
  const found = new Map();
  for (const r of plain(file)) {
    if (r.reporting_level === 'national' || !found.has(r.country_code)) {
      found.set(r.country_code, r);
    }
  }
  return found;
};
const lines = ofWorld('pip83_2025.csv');
const households = ofWorld('pip83.csv');
const bank = id =>
  new Map(
    JSON.parse(readFileSync(RAW + 'wdi_' + id + '.json', 'utf8'))[1]
      .filter(r => r.value !== null)
      .map(r => [r.countryiso3code + r.date, r.value]),
  );
const [rates, levels, real, dollars] = [
  'PA.NUS.FCRF',
  'PA.NUS.PRVT.PP',
  'NY.GDP.MKTP.PP.KD',
  'NY.GDP.MKTP.CD',
].map(bank);
const outlook = code =>
  new Map(
    readFileSync(RAW + 'weo_' + code + '.csv', 'utf8')
      .split('\n')
      .map(line => line.split(','))
      .filter(c => c[0].startsWith('IMF.RES:WEO') && Number(c[5]) > 0)
      .map(c => [c[1] + c[4], Number(c[5])]),
  );
const [prices, moneyGdp, dollarGdp, worldGdp] = ['pcpi', 'ngdp', 'ngdpd', 'pppgdp'].map(outlook);
const apart = (a, b) => a / b > 3 || b / a > 3;
const lineOf = iso3 => {
  const row = lines.get(iso3);
  // The line itself, from the middle income: 1.30 dollars and half of it, at least 3.
  const day = Math.max(3, 1.3 + Number(row.median) / 2);
  assert(Math.abs(Number(row.spl) / day - 1) < 0.005, iso3 + ' ' + day);
  const inSurvey = Number(households.get(iso3)?.ppp);
  const now = levels.get(iso3 + '2021');
  const level = inSurvey > 0 && !(now > 0 && apart(inSurvey, now)) ? inSurvey : now;
  const rate =
    rates.get(iso3 + '2025') ?? moneyGdp.get(iso3 + '2025') / dollarGdp.get(iso3 + '2025');
  const byPrices =
    (365 * Number(row.spl) * level * prices.get(iso3 + '2025')) / prices.get(iso3 + '2021') / rate;
  const ownGdp = dollars.get(iso3 + '2025') / real.get(iso3 + '2025');
  const since = dollars.get('USA2025') / real.get('USA2025');
  const byGdp =
    365 *
    Number(row.spl) *
    (Number.isFinite(ownGdp)
      ? ownGdp
      : (dollarGdp.get(iso3 + '2025') / worldGdp.get(iso3 + '2025')) * since);
  const usual = Number.isFinite(byPrices) && !apart(byPrices, byGdp);
  return {
    value: usual || !Number.isFinite(byGdp) ? byPrices : byGdp,
    method: usual ? 'm_poverty_line' : 'm_poverty_line_gdp',
  };
};

// ---- all together
const rounded = (value, digits) => Number(value.toPrecision(digits));
for (const fact of scope) {
  const { iso3, indicator, method_id } = fact;
  if (indicator === 'minimum_wage_to_middle_pay') {
    const { second, note, check = 'recalculated' } = floorOf(fact);
    reviews.add(fact, second, note, { rounded: Number(second.toFixed(3)), check });
  } else if (indicator === 'agreement_coverage') {
    const second = coverageOf(fact);
    reviews.add(fact, second, 'The same number in the table, and no newer year there.', {
      rounded: Number(second.toFixed(3)),
      check: 'source_reread',
    });
  } else if (indicator === 'pay_median' || indicator === 'pay_top_tenth_from') {
    const second = indicator === 'pay_median' ? medianFor(iso3) : topFor(iso3);
    const from = surveys.has(iso3)
      ? 'middle and average pay in the same survey of the ILO'
      : ninth.has(iso3)
        ? 'the ninth decile over the median at the OECD, for full-time employees'
        : 'the shares of two neighbouring tenths of the ILO';
    reviews.add(
      fact,
      second,
      'Worked out again from ' +
        from +
        ', as if the logarithm of pay were a normal curve. That it is one was not checked.',
      { rounded: rounded(second, 4) },
    );
  } else if (indicator === 'poverty_line') {
    const { value, method } = lineOf(iso3);
    assert.equal(method, method_id, iso3);
    const way =
      method === 'm_poverty_line'
        ? 'the price level of 2021, the rise of prices since and the exchange rate of 2025.'
        : "GDP in dollars over GDP in international dollars, as prices or the exchange rate can't be used here.";
    reviews.add(
      fact,
      value,
      'The line for a day worked out from the middle income of the World Bank, and turned into dollars a year with ' +
        way +
        ' The income is for each member of a household, children counted like adults.',
      { rounded: rounded(value, 4) },
    );
  } else if (method_id === 'm_pay_spread_fill') {
    const own = spreadWithin(mixOf(iso3), giniFor(iso3));
    const { value, countries } = lentSpread(iso3);
    assert(own === undefined || own < smallest, iso3);
    assert.equal(countries, Number(/median of (\d+) countries/.exec(fact.locator)[1]), iso3);
    reviews.add(
      fact,
      value,
      'The middle of ' +
        countries +
        ' countries of the same income, taken again. ' +
        (own === undefined
          ? 'The occupations alone lie further apart than all pay'
          : 'The spread of its own would be ' +
            own.toFixed(3) +
            ', less than in any country that was measured') +
        ', so the reason for lending holds.',
      { rounded: value },
    );
  } else {
    const spread = spreadWithin(mixOf(iso3), giniFor(iso3));
    reviews.add(
      fact,
      spread,
      'Worked out again by adding up the whole distribution of pay, where the record has a formula for each pair of occupations.',
      { rounded: rounded(spread, 4) },
    );
  }
}
console.log('Checked', reviews.checks.length, 'of', scope.length);
for (const [kind, rows] of Map.groupBy(scope, fact => fact.indicator + ' ' + fact.source_id)) {
  console.log(rows.length, kind);
}
await reviews.save();
