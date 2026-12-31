/**
 * Holds the years until state debt falls due (debt_maturity) against what really falls due within a year. The engine renews one part in
 * that many years each year, so a debt of which 15% falls due within a year should have about 7 years. Only checks, no number changes.
 * The ECB counts all debt of the state (Maastricht), the World Bank securities and loans, the IMF, where our years are from, only securities.
 * Files: data/raw/second, read through the door on the day below. Run: node scripts/data/debt_due.mjs
 */
import { readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';

const read = '2026-12-30';
const FACT = 'debt_maturity';
const RAW = 'data/raw/second/';
const YEAR = 2025;
/** Securities and loans have to be at least this part of the public debt that we have. Korea reports next to none, so its row says nothing. */
const COVERED = 0.6;
/** Closer than this the two say the same. They measure different things, so it is wide. */
const CLOSE = 0.25;
const ISO = {
  AT: 'AUT', BE: 'BEL', BG: 'BGR', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', GR: 'GRC', HR: 'HRV', HU: 'HUN',
  IE: 'IRL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK',
};

/** The part of all state debt that falls due within a year, by country, at the end of the year. */
function ofEcb() {
  const [head, ...lines] = readFileSync(RAW + 'gfs_state.csv', 'utf8').trim().split('\n');
  const names = head.split(',');
  // The cells up to the number hold no comma.
  const cell = (line, name) => line.split(',')[names.indexOf(name)];
  const due = new Map();
  for (const line of lines) {
    const iso = ISO[cell(line, 'REF_AREA')];
    const isIt = cell(line, 'INSTR_ASSET') === 'GD' && cell(line, 'MATURITY') === 'TS' && cell(line, 'TIME_PERIOD') === String(YEAR);
    if (iso && isIt && cell(line, 'OBS_VALUE') !== '') {
      if (due.has(iso)) {
        throw new Error('the ECB gives two figures for ' + iso);
      }
      due.set(iso, { share: Number(cell(line, 'OBS_VALUE')) / 100, year: YEAR });
    }
  }
  return due;
}

/** A series of the World Bank: % of GDP by country and quarter. */
function series(code) {
  const out = new Map();
  for (const { countryiso3code: iso, date, value } of JSON.parse(readFileSync(RAW + 'DP.DOD.' + code + '.Z1.json', 'utf8'))[1]) {
    if (value !== null) {
      out.set(iso, (out.get(iso) ?? new Map()).set(date, value));
    }
  }
  return out;
}

/** Securities and loans: sold for a year or less, and longer ones with a year or less to go, over those of any length. The last quarter with all six. */
function ofWorldBank(debtOf) {
  const short = ['DSDS.CR.GG', 'DSLO.CR.GG'].map(series);
  // By the publisher's own names these two are "all maturities", so the short ones are in them.
  const all = ['DLDS.CR.GG', 'DLLO.CR.GG'].map(series);
  const lastYear = ['DLDS.CR.L1.GG', 'DLLO.CR.L1.GG'].map(series);
  const every = [...short, ...all, ...lastYear];
  const due = new Map();
  for (const [iso, first] of short[0]) {
    const quarter = [...first.keys()].filter((date) => every.every((one) => one.get(iso)?.has(date))).sort().at(-1);
    if (!quarter || quarter < '2024') {
      continue;
    }
    const sum = (list) => list.reduce((so, one) => so + one.get(iso).get(quarter), 0);
    const [within, whole] = [sum([...short, ...lastYear]), sum(all)];
    if (within > whole * 1.001) {
      throw new Error(iso + ': more falls due within a year than there is');
    }
    if (!debtOf.has(iso)) {
      continue;
    }
    const covered = whole / 100 / debtOf.get(iso);
    if (!(covered >= COVERED)) {
      console.log(iso + ' left out: securities and loans are ' + (100 * covered).toFixed(0) + '% of its public debt');
      continue;
    }
    // Without a figure for long securities with a year to go, the rest says nothing.
    if (lastYear[0].get(iso).get(quarter) > 0) {
      due.set(iso, { share: within / whole, year: Number(quarter.slice(0, 4)) });
    }
  }
  return due;
}

const all = await records('facts');
const ours = new Map(all.filter((row) => row.indicator === FACT && row.iso3 !== 'WLD').map((row) => [row.iso3, row]));
const debtOf = new Map(all.filter((row) => row.indicator === 'public_debt' && row.category === '').map((row) => [row.iso3, Number(row.value)]));
const COUNTED = { ecb_gfs_debt_due: 'of all state debt', wb_qpsd_due: 'of the state\'s securities and loans' };
const checks = [];
for (const [source, due] of [['ecb_gfs_debt_due', ofEcb()], ['wb_qpsd_due', ofWorldBank(debtOf)]]) {
  for (const [iso3, { share, year }] of [...due].sort(([a], [b]) => (a < b ? -1 : 1))) {
    const own = ours.get(iso3);
    if (!own) {
      continue;
    }
    const years = 1 / share;
    const off = years / Number(own.value) - 1;
    const isClose = Math.abs(off) <= CLOSE;
    checks.push({
      iso3, indicator: FACT, category: '', check: 'second_source', second_source_id: source, second_value: years.toFixed(1), second_year: String(year),
      difference_pct: (100 * off).toFixed(1), result: isClose ? 'agrees' : 'differs_open', checked_by: 'researcher-1', checked_on: read,
      note: (100 * share).toFixed(1) + '% ' + COUNTED[source] + ' falls due within a year. Renewed at that pace it takes ' + years.toFixed(1) + ' years.'
        + (isClose ? '' : ' Our years are of securities alone and an average, so the two can differ. We don\'t know how much of the gap that is'),
    });
  }
}
await keep({
  by: 'researcher-1',
  mine: (row) => row.indicator === FACT,
  checks,
  sources: [
    { source_id: 'ecb_gfs_debt_due', title: 'Government finance statistics: government debt with a year or less until it falls due, % of government debt', publisher: 'European Central Bank', url: 'https://data-api.ecb.europa.eu/service/data/GFS/A.N..W0.S13.S1.C.L.LE.GD.TS._Z.XDC_R_GD._T.F.V.N._T?startPeriod=2023&format=csvdata', accessed: read, licence: 'ECB statistics: free to reuse with attribution' },
    { source_id: 'wb_qpsd_due', title: 'Quarterly Public Sector Debt: general government, debt securities and loans by time until they fall due', publisher: 'World Bank', url: 'https://datacatalog.worldbank.org/search/dataset/0037906/quarterly-public-sector-debt', accessed: read, licence: 'CC BY 4.0' },
  ],
});
const count = (result) => checks.filter((row) => row.result === result).length;
console.log(checks.length + ' checks, ' + count('agrees') + ' agree, ' + count('differs_open') + ' differ');
for (const { iso3, second_source_id: source, second_value: years, difference_pct: off, result } of checks) {
  console.log([iso3, source, ours.get(iso3).value, years, off, result].join(' '));
}
