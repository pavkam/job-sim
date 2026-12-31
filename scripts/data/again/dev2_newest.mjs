// Second reading of the records that were entered last and that nobody had read again:
// (1) unemployment_spending filled by m_unemployment_spending, worked out again from the method's own words;
// (2) tax_revenue of GRC, HRV, CUB, read again from OECD Global Revenue Statistics (S13, _T, % of GDP);
// (3) gdp and population of TWN, read again from the IMF WEO (NGDPD, LP).
// Run: node scripts/data/again/dev2_newest.mjs. Writes data/checks/again_dev3_dev2_newest.csv.
import { agrees, diffPct, download, readCsv, save, TODAY, writeChecks } from './lib.mjs';
import { donors, median } from '../lib/fill.mjs';
import { readdirSync } from '../lib/tables.mjs';

const BY = 'developer-3';
const rows = [];
const add = (fact, check, source, second, explain) => {
  const ok = second !== null && agrees(fact.value, second);
  rows.push({
    iso3: fact.iso3, indicator: fact.indicator, category: fact.category ?? '', check, second_source_id: source,
    second_value: second ?? '', difference_pct: second === null ? '' : diffPct(Number(fact.value), second).toFixed(3),
    result: ok ? 'agrees' : 'differs_open', checked_by: BY, checked_on: TODAY, note: (ok ? '' : 'ours ' + fact.value + '; ') + explain,
  });
};

// (1) unemployment spending
const meta = new Map(readCsv('data/taxonomy/countries.csv').map((c) => [c.iso3, { region: c.region, income: c.income_level }]));
const files = readdirSync('data/facts').filter((f) => /^economy.*\.csv$/.test(f) && f !== 'economy_filled.csv');
const published = (ind) => {
  const m = new Map();
  for (const f of files) {
    for (const r of readCsv('data/facts/' + f)) {
      if (r.indicator === ind && r.category === '' && r.iso3 !== 'WLD') {
        m.set(r.iso3, Number(r.value));
      }
    }
  }
  return m;
};
const filled = readCsv('data/facts/economy_filled.csv');
const spendPub = published('unemployment_spending');
const covPub = published('benefit_coverage');
const covAll = new Map(covPub);
for (const r of filled) {
  if (r.indicator === 'benefit_coverage' && r.category === '') {
    covAll.set(r.iso3, Number(r.value));
  }
}
const paying = new Map([...spendPub].filter(([c, v]) => v > 0 && covPub.get(c) > 0));
for (const fact of filled.filter((r) => r.method_id === 'm_unemployment_spending')) {
  const cov = covAll.get(fact.iso3);
  if (!(cov > 0)) {
    add(fact, 'source_reread', 'ours_fill', 0, 'Recalculated: benefit_coverage ' + (cov === undefined ? 'missing' : cov) + (covPub.has(fact.iso3) ? ' (published)' : ' (itself a guess)') + ', so 0 by the method');
    continue;
  }
  const r = donors(fact.iso3, paying, meta);
  const v = median(r.d.map((x) => x.v));
  add(fact, 'source_reread', 'ours_fill', v, 'Recalculated: median of ' + r.d.length + ' paying countries (' + r.label + ') ' + v.toPrecision(4));
}

// (2) tax totals
const rsUrl = 'https://sdmx.oecd.org/public/rest/data/OECD.CTP.TPS,DSD_REV_COMP_GLOBAL@DF_RSGLOBAL/GRC+HRV+CUB.TAX_REV.S13.._T.PT_B1GQ.A?startPeriod=2022&format=csvfile';
const rs = readCsv(download(rsUrl, 'rs_global_grc_hrv_cub.csv'));
for (const fact of readCsv('data/facts/economy_tax.csv').filter((r) => r.indicator === 'tax_revenue' && ['GRC', 'HRV', 'CUB'].includes(r.iso3))) {
  const hit = rs.find((x) => x.REF_AREA === fact.iso3 && x.STANDARD_REVENUE === '_T' && x.TIME_PERIOD === fact.year && x.OBS_VALUE !== '');
  add(fact, 'source_reread', 'oecd_rs_global', hit ? Number(hit.OBS_VALUE) / 100 : null, hit ? 'DF_RSGLOBAL TAX_REV S13 _T PT_B1GQ ' + fact.year + ': ' + hit.OBS_VALUE + '% of GDP' : 'Not found on reading again');
}

// (3) Taiwan
const weoUrl = 'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/TWN.NGDPD+LP.A?startPeriod=2024&endPeriod=2024';
const weo = readCsv(download(weoUrl, 'weo_twn_2024.csv', ['Accept: application/vnd.sdmx.data+csv;version=1.0.0']));
const CODE = { gdp: 'NGDPD', population: 'LP' };
for (const fact of readCsv('data/facts/economy_taiwan.csv').filter((r) => r.iso3 === 'TWN' && r.indicator in CODE && r.source_id === 'imf_weo')) {
  const hit = weo.find((x) => x.INDICATOR === CODE[fact.indicator] && x.TIME_PERIOD === fact.year);
  add(fact, 'source_reread', 'imf_weo', hit ? Number(hit.OBS_VALUE) : null, hit ? 'WEO ' + CODE[fact.indicator] + ' ' + fact.year + ' (SDMX, scale ' + hit.SCALE + '): ' + hit.OBS_VALUE : 'Not found on reading again');
}

writeChecks('data/checks/again_dev3_dev2_newest.csv', rows);
const bad = rows.filter((r) => r.result !== 'agrees');
console.log(JSON.stringify({ rows: rows.length, unemployment: rows.filter((r) => r.indicator === 'unemployment_spending').length, notAgreeing: bad.length, bad: bad.slice(0, 15).map((r) => r.iso3 + ' ' + r.indicator + ' ' + r.note) }, null, 1));
await save();
