// Reproduce the 31 December 2026 review in check_world_bank_rest using the original local files.
// No network or edits. Run through verify_reviewed.mjs.
import { readFileSync } from 'node:fs';
import { records } from '../world/records.mjs';
const WHO = 'researcher-1';
const READ = '2026-12-31';
const RAW = 'data/raw/check_world_bank_rest/';
function get(file) {
  return JSON.parse(readFileSync(RAW + file, 'utf8'));
}

/** A series of the main database: its number for a country and a year. */
const series = new Map();
function wdi(code, iso3, year) {
  if (!series.has(code)) {
    const [head, rows] = get(`${code}.json`);
    if (head.pages !== 1) {
      throw new Error(`${code} has ${head.pages} pages, only one was read`);
    }
    series.set(
      code,
      new Map(
        rows
          .filter(row => row.value !== null)
          .map(row => [row.countryiso3code + row.date, row.value]),
      ),
    );
  }
  return series.get(code).get(iso3 + year);
}
/** A series of one of the debt databases, which name country and time in another way. */
function debt(source, code, iso3, time) {
  if (!series.has(code)) {
    const answer = get(`${source}_${code}.json`);
    if (answer.pages !== 1) {
      throw new Error(`${code} has ${answer.pages} pages, only one was read`);
    }
    const idOf = (row, concept) => row.variable.find(one => one.concept === concept)?.id;
    series.set(
      code,
      new Map(
        answer.source.data
          .filter(row => row.value !== null)
          .map(row => [idOf(row, 'Country') + idOf(row, 'Time'), row.value]),
      ),
    );
  }
  return series.get(code).get(iso3 + time);
}

const ofGdp = (value, iso3, year) => value / wdi('NY.GDP.MKTP.CD', iso3, year);
const net =
  kind =>
  ({ iso3, year }) => {
    const [sold, bought] = ['TX', 'TM'].map(
      way =>
        (wdi(`${way}.VAL.${kind}.ZS.UN`, iso3, year) / 100) *
        wdi(`${way}.VAL.MRCH.CD.WT`, iso3, year),
    );
    return ofGdp(sold - bought, iso3, year);
  };
const part =
  (code, per) =>
  ({ iso3, year }) =>
    wdi(code, iso3, year) / per;
/** Source, indicator, how the number follows from the series, and whether it is one number read again or one worked out. */
const LOOKS = [
  ['wb_electricity', 'electricity_access', part('EG.ELC.ACCS.ZS', 100), 'source_reread'],
  ['wb_internet', 'internet_use', part('IT.NET.USER.ZS', 100), 'source_reread'],
  ['wb_wdi_rents', 'resource_rents_share_gdp', part('NY.GDP.TOTL.RT.ZS', 100), 'source_reread'],
  ['wb_wdi_infant', 'birth_rate', part('SP.DYN.CBRT.IN', 1000), 'source_reread'],
  ['wb_wdi_infant', 'sex_ratio_at_birth', part('SP.POP.BRTH.MF', 1), 'source_reread'],
  ['wb_wdi_infant', 'infant_mortality_girls', part('SP.DYN.IMRT.FE.IN', 1000), 'source_reread'],
  ['wb_wdi_infant', 'infant_mortality_boys', part('SP.DYN.IMRT.MA.IN', 1000), 'source_reread'],
  ['wb_wdi_trade', 'net_food_exports_gdp', net('FOOD'), 'recalculated'],
  ['wb_wdi_trade', 'net_fuel_exports_gdp', net('FUEL'), 'recalculated'],
  ['wb_wdi_trade', 'net_metal_exports_gdp', net('MMTL'), 'recalculated'],
  [
    'wb_reserves',
    'foreign_assets_share_gdp',
    ({ iso3, year }) => ofGdp(wdi('FI.RES.TOTL.CD', iso3, year), iso3, year),
    'recalculated',
  ],
  [
    'wb_qeds',
    'short_debt_abroad_share_gdp',
    ({ iso3, year }) => ofGdp(debt(22, 'DT.DOD.DSTC.CD.US', iso3, `YR${year}Q4`), iso3, year),
    'recalculated',
  ],
  [
    'wb_ids_short',
    'short_debt_abroad_share_gdp',
    ({ iso3, year }) => ofGdp(wdi('DT.DOD.DSTC.CD', iso3, year), iso3, year),
    'recalculated',
  ],
  [
    'wb_net_migration',
    'net_migration_rate',
    ({ iso3 }) => {
      const years = Array.from({ length: 10 }, (_, k) => 2015 + k);
      const sum = code => years.reduce((all, year) => all + wdi(code, iso3, year), 0);
      return sum('SM.POP.NETM') / sum('SP.POP.TOTL');
    },
    'recalculated',
  ],
];

const facts = await records('facts');
const checks = [];
for (const [source, indicator, workOut, check] of LOOKS) {
  const mine = facts.filter(fact => fact.source_id === source && fact.indicator === indicator);
  const [off, unread] = [[], []];
  for (const fact of mine) {
    const [ours, again] = [Number(fact.value), workOut(fact)];
    if (!Number.isFinite(again)) {
      unread.push([fact.iso3, fact.category, fact.year].join(' '));
      continue;
    }
    const agrees = Math.abs(again - ours) <= Math.max(0.005 * Math.abs(ours), 0.0001);
    if (!agrees) {
      off.push(
        [
          fact.iso3,
          fact.category,
          fact.year,
          'ours',
          ours,
          'now',
          Number(again.toPrecision(5)),
        ].join(' '),
      );
    }
    checks.push({
      iso3: fact.iso3,
      indicator,
      category: fact.category,
      check,
      second_source_id: source,
      second_value: Number(again.toPrecision(5)),
      second_year: '',
      compared_value: '',
      difference_pct: ours === 0 ? '' : ((100 * (again - ours)) / ours).toFixed(2),
      result: agrees ? 'agrees' : 'differs_open',
      checked_by: WHO,
      checked_on: READ,
      note:
        check === 'source_reread'
          ? 'Read again at the World Bank'
          : 'Worked out again from the series of the World Bank and the words of the method',
    });
  }
  console.log(
    indicator,
    source,
    'of',
    mine.length,
    'agree',
    mine.length - off.length - unread.length,
    'differ',
    off.length,
    off.slice(0, 14).join('; '),
    'not found',
    unread.length,
    unread.slice(0, 14).join('; '),
  );
}
export { checks };
