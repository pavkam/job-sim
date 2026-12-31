// Second reading of income_source_by_band by someone who did not enter it: where the income of each fifth of households comes from,
// read again in the OECD's own listing for the year that the record names. Wages are D1 received, own business is mixed income B3G,
// benefits are D62 received. Capital is the operating surplus B2G plus property income D4 received, or its balance where only that is given.
// Where a country has no B3G, own business and surplus are given in one sum, B2A3G, which counts as capital. Sums below nothing count as nothing.
import { download, readCsv, save, summarise, writeChecks } from './lib.mjs';

const listing = readCsv(
  download(
    'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_EGDNA_INC_INC@DF_INC_INC,1.0/all?format=csv',
    'dna_inc_inc_all.csv',
  ),
);
const WHOLE = ['HOUSEHOLD_TYPE', 'MAIN_INCOME_SOURCE', 'HOUSEHOLD_OWNERSHIP', 'AGE', 'SEX', 'ATTAINMENT_LEV', 'LABOUR_MARKET_STATUS'];
const USED = ['D1', 'B3G', 'B2G', 'B2A3G', 'D4', 'D62'];
const idOf = (...parts) => parts.join(' ');
const read = new Map();
const years = new Map();
for (const row of listing) {
  const isWhole = WHOLE.every(part => ['_Z', '_T', undefined].includes(row[part]));
  if (!USED.includes(row.TRANSACTION) || row.UNIT_MEASURE !== 'XDC' || !/^QG[1-5]$/.test(row.INCOME_GROUP) || !isWhole || row.OBS_VALUE === '') {
    continue;
  }
  const id = idOf(row.REF_AREA, row.TIME_PERIOD, row.INCOME_GROUP, row.TRANSACTION, row.ACCOUNTING_ENTRY);
  if (read.has(id) && read.get(id) !== Number(row.OBS_VALUE)) {
    throw new Error(`two values for ${id}`);
  }
  read.set(id, Number(row.OBS_VALUE));
  if (row.TRANSACTION === 'D62' && row.ACCOUNTING_ENTRY === 'C') {
    years.set(row.REF_AREA, Math.max(years.get(row.REF_AREA) ?? 0, Number(row.TIME_PERIOD)));
  }
}

/** The four kinds of income of one fifth, in national money. */
function kindsOf(iso3, year, fifth) {
  const get = (transaction, entry) => read.get(idOf(iso3, year, `QG${fifth}`, transaction, entry));
  const own = get('B3G', 'B');
  const surplus = get('B2G', 'B') ?? (own === undefined ? get('B2A3G', 'B') : 0);
  const property = get('D4', 'C') ?? get('D4', 'N') ?? 0;
  const kinds = { wages: get('D1', 'C'), self_employment: own, capital: surplus === undefined ? undefined : surplus + property, benefits: get('D62', 'C') };
  return Object.fromEntries(Object.entries(kinds).map(([kind, amount]) => [kind, amount === undefined ? undefined : Math.max(0, amount)]));
}

const facts = readCsv('data/facts/economy_income.csv').filter(({ indicator }) => indicator === 'income_source_by_band');
const items = facts.map(fact => {
  const [band, kind] = fact.category.split('|');
  const kinds = kindsOf(fact.iso3, fact.year, Math.ceil(Number(band.slice(1)) / 2));
  const total = Object.values(kinds).reduce((sum, amount) => sum + (amount ?? 0), 0);
  return { fact, second: kinds[kind] === undefined ? null : kinds[kind] / total };
});
const rows = summarise(items, {
  source: 'oecd_dna',
  by: 'developer-1',
  what: 'OECD DNA D1, B3G, B2G or B2A3G, D4 and D62 by fifth, national currency',
});
writeChecks('data/checks/again_dev_oecd_dna_income.csv', rows);
const off = rows.filter(({ result }) => result !== 'agrees');
console.log(`${facts.length} numbers, ${rows.length} rows, ${off.length} don't agree`, off.slice(0, 8));
const older = [...new Set(facts.map(({ iso3, year }) => `${iso3} ${year}`))].filter(one => Number(one.slice(4)) < years.get(one.slice(0, 3)));
console.log('a newer year has benefits:', older.map(one => `${one} < ${years.get(one.slice(0, 3))}`).join(', ') || 'nowhere');
await save();
