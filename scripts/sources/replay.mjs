// Compare the named local originals with the installed database. No network, writes or review sign-offs.
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { localFile, releaseStatus, localBls } from '../data/lib/releases.mjs';
import { recordsBySource } from './audit.mjs';
import { farmTables, capitalAmount, surveyAmount, countryCodes } from './farms.mjs';
import { nationalAccounts, housingRelease, comparisons } from './housing.mjs';
import { compareUs, readInvestment } from './us-investment.mjs';
import releases from './releases.json' with { type: 'json' };

const db = new DatabaseSync('data/build/job-shock.sqlite', { readOnly: true });
const sig = n => Number(n.toPrecision(4));
const usage = recordsBySource(db);
const bls = db
  .prepare(
    "SELECT source_id AS id,title,accessed,licence FROM sources WHERE url LIKE 'https://%.bls.gov/%'",
  )
  .all();
const output = {
  labour: {
    ...usage(bls.map(row => row.id)),
    register: bls.map(row => ({
      ...row,
      usage: usage([row.id]),
      files: Object.keys(releases).filter(k => releases[k].source === row.id),
    })),
  },
  groningen: Object.fromEntries(['pwt_110', 'pwt_1001', 'wiod_2016'].map(id => [id, usage([id])])),
};
const matched = new Set();
for (const key of Object.keys(releases)) {
  const status = releaseStatus(key);
  if (status.state === 'matched') {
    matched.add(key);
  }
  if (status.state === 'mismatch') {
    process.exitCode = 1;
  }
  output[key] = status;
}
function same(row, actual) {
  const stored = row.value ?? row.second_value;
  if (!Number.isFinite(actual) || actual !== stored) {
    throw new Error(
      [row.iso3, row.indicator, row.year ?? row.second_year, row.category].join(' ') +
        ' expected ' +
        stored +
        ', reproduced ' +
        actual,
    );
  }
}
function verify(label, required, fn) {
  const missing = required.filter(k => !matched.has(k));
  if (missing.length) {
    output[label] = { state: 'unavailable', missing };
    return;
  }
  try {
    output[label] = { state: 'reproduced', ...fn() };
  } catch (error) {
    process.exitCode = 1;
    output[label] = { state: 'failed', error: error.message };
  }
}
verify('housing', ['nipa', 'table9b'], () => {
  const data = housingRelease();
  const rows = db
    .prepare("SELECT * FROM facts WHERE source_id='bea_housing_sector' AND iso3='USA'")
    .all();
  if (
    rows.length !== 3 ||
    !['home_tax_share', 'home_upkeep_share', 'home_tax_gdp'].every(id =>
      rows.some(row => row.indicator === id && row.year === data.year),
    )
  ) {
    throw new Error('Need both US tax measures and upkeep together');
  }
  for (const row of rows) {
    same(row, sig(data[row.indicator]));
  }
  return {
    year: data.year,
    input: data.input,
    value: data.value,
    ratios: Object.fromEntries(rows.map(row => [row.indicator, sig(data[row.indicator])])),
  };
});
verify('annualComparisons', ['nipaChecks'], () => {
  const annual = nationalAccounts(readFileSync(localFile('nipaChecks'), 'utf8'));
  const rows = db
    .prepare(
      "SELECT indicator,second_value,NULL as year FROM checks WHERE second_source_id='bea_nipa_annual' UNION ALL SELECT indicator,second_value,year FROM episode_checks WHERE second_source_id='bea_nipa_annual'",
    )
    .all();
  const replay = comparisons(annual);
  if (rows.length !== replay.length) {
    throw new Error('Check the editions of the NIPA comparisons');
  }
  for (const row of rows) {
    const found = replay.find(
      r => row.indicator === r.indicator && (!row.year || row.year === r.year),
    );
    same(row, found?.value);
  }
  return { comparisons: replay };
});
verify('farms', ['cs', 'oea', 'rlis', 'm49'], () => {
  const countries = countryCodes(readFileSync(localFile('m49'), 'utf8'));
  const { capital, work, surveys } = farmTables();
  const area = r => countries[Number(r['Area Code (M49)'].replaceAll("'", ''))] + '|' + r.Year;
  const stock = new Map(capital.filter(r => r.Element === 'Value US$').map(r => [area(r), r]));
  const workers = new Map(
    work
      .filter(
        r =>
          r.Indicator === 'Employment in agriculture - ILO modelled estimates' && r.Sex === 'Total',
      )
      .map(r => [area(r), r]),
  );
  const survey = new Map();
  for (const row of surveys) {
    const [m49, year] = row['Survey Code'].split('_');
    const code = countries[Number(m49)];
    if (!code) {
      continue;
    }
    const indicator =
      row['Indicator Code'] === '24254' ? 'farm_eaten_share' : 'farm_workers_by_status';
    const key = [code, year, indicator].join('|');
    if (survey.has(key)) {
      throw new Error('Duplicate survey ' + key);
    }
    survey.set(key, surveyAmount(row));
  }
  const result = { capital: 0, households: 0, priorSurveys: 0, labour: 0, flags: {} };
  const flag = name => {
    result.flags[name] = (result.flags[name] ?? 0) + 1;
  };
  const rows = db
    .prepare("SELECT * FROM facts WHERE source_id IN ('fao_farm_capital','fao_rulis')")
    .all();
  for (const row of rows) {
    const key = row.iso3 + '|' + row.year;
    if (row.indicator === 'farm_capital_per_worker') {
      const entry = capitalAmount(stock.get(key), workers.get(key));
      same(row, sig(entry.value));
      flag('CS ' + entry.stockFlag);
      flag('OEA ' + entry.workerFlag);
      result.capital++;
    } else {
      const entry = survey.get(key + '|' + row.indicator);
      same(row, sig(entry?.value));
      flag('RLIS ' + entry.flag);
      result.households++;
    }
  }
  for (const row of db.prepare("SELECT * FROM checks WHERE second_source_id='fao_rulis'").all()) {
    const entry = survey.get([row.iso3, row.second_year, row.indicator].join('|'));
    same(row, sig(entry?.value));
    flag('RLIS ' + entry.flag);
    if (row.indicator === 'farm_eaten_share') {
      result.priorSurveys++;
    } else {
      result.labour++;
    }
  }
  return result;
});
verify('rentByFifth', ['rent'], () => {
  const values = rentValues();
  const rows = db
    .prepare(
      "SELECT * FROM facts WHERE source_id='bls_api_ce' AND indicator='actual_rent_share_by_income' AND iso3='USA' ORDER BY category",
    )
    .all();
  if (rows.length !== values.length) {
    throw new Error('Expected five US rent shares');
  }
  rows.forEach((row, i) => same(row, Number(values[i].toFixed(4))));
  return { fifths: rows.length };
});
function rentValues() {
  const fifths = ['02', '03', '04', '05', '06'];
  const byId = new Map(
    localBls(
      'rent',
      fifths.flatMap(k =>
        ['RNTDWELL', 'TOTALEXP', 'INSPENSN', 'CASHCONT'].map(v => 'CXU' + v + 'LB01' + k + 'M'),
      ),
      /^A01$/,
    ).map(s => [s.seriesID, s.data.find(d => d.year === '2023')]),
  );
  return fifths.map(k => {
    const amount = v => Number(byId.get('CXU' + v + 'LB01' + k + 'M')?.value);
    return amount('RNTDWELL') / (amount('TOTALEXP') - amount('INSPENSN') - amount('CASHCONT'));
  });
}
for (const key of ['inward', 'income', 'outward']) {
  verify(key + 'Check', [key], () => {
    const results = readInvestment(key);
    if (key !== 'inward') {
      return { results };
    }
    const target = db
      .prepare("SELECT iso3,category,year,value FROM facts WHERE indicator='foreign_profit_owner'")
      .all();
    const eligible = results.filter(position =>
      target.some(row => row.iso3 === 'USA' && row.year === position.year),
    );
    if (!eligible.length) {
      throw new Error('No matching US position year');
    }
    return { results, comparison: eligible.map(position => compareUs(position, target)) };
  });
}
db.close();
console.log(JSON.stringify(output, null, 2));
