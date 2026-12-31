// Second reading of oecd_dna saving_rate_by_band and consumption_share_by_band, from the OECD's own listing and the
// locator: per fifth k of households (INCOME_GROUP QGk), disposable income B6G (DF_INC_INC) and consumption P31DC (DF_CONS_INC),
// national currency (XDC), all other breakdowns total. The OECD gives P31DC by purpose only (COICOP CP01..CP12), so C_k is their sum. Tenths 2k-1 and 2k get the fifth's figure:
// saving rate = 1 - C_k / Y_k; consumption share = C_k / sum of the five C, divided over the two tenths by their income.
import { download, readCsv, save, summarise, writeChecks } from './lib.mjs';
import { incomeShares, splitFifth } from '../lib/split.mjs';

const SHARES = incomeShares();

const BASE = 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,';
const inc = readCsv(download(BASE + 'DSD_EGDNA_INC_INC@DF_INC_INC,1.0/all?format=csv', 'dna_inc_inc_all.csv'));
const cons = readCsv(download(BASE + 'DSD_EGDNA_CONS_INC@DF_CONS_INC,1.0/all?format=csv', 'dna_cons_inc_all.csv'));
const OTHER = ['HOUSEHOLD_TYPE', 'MAIN_INCOME_SOURCE', 'HOUSEHOLD_OWNERSHIP', 'AGE', 'SEX', 'ATTAINMENT_LEV', 'LABOUR_MARKET_STATUS'];
const plain = (r) => OTHER.every((d) => r[d] === undefined || r[d] === '_Z' || r[d] === '_T');

const Y = new Map(); // iso|year|k -> value
for (const r of inc) {
  if (r.TRANSACTION === 'B6G' && r.UNIT_MEASURE === 'XDC' && /^QG[1-5]$/.test(r.INCOME_GROUP) && plain(r) && r.OBS_VALUE !== '') {
    Y.set(r.REF_AREA + '|' + r.TIME_PERIOD + '|' + r.INCOME_GROUP.slice(2), Number(r.OBS_VALUE));
  }
}
const parts = new Map(); // iso|year|k -> purpose -> value
for (const r of cons) {
  if (r.TRANSACTION === 'P31DC' && /^CP(0[1-9]|1[0-2])$/.test(r.EXPENDITURE) && r.UNIT_MEASURE === 'XDC' && /^QG[1-5]$/.test(r.INCOME_GROUP) && plain(r) && r.OBS_VALUE !== '') {
    const k = r.REF_AREA + '|' + r.TIME_PERIOD + '|' + r.INCOME_GROUP.slice(2);
    (parts.get(k) ?? parts.set(k, new Map()).get(k)).set(r.EXPENDITURE, Number(r.OBS_VALUE));
  }
}
const C = new Map([...parts].filter(([, m]) => m.size === 12).map(([k, m]) => [k, [...m.values()].reduce((s, v) => s + v, 0)]));

const facts = ['economy_income.csv', 'economy_bands.csv']
  .flatMap((f) => readCsv('data/facts/' + f))
  .filter((f) => f.source_id === 'oecd_dna' && (f.indicator === 'saving_rate_by_band' || f.indicator === 'consumption_share_by_band'));
const items = facts.map((fact) => {
  const d = Number(fact.category.slice(1));
  const k = Math.ceil(d / 2);
  const key = (q) => fact.iso3 + '|' + fact.year + '|' + q;
  const c = C.get(key(k));
  let second;
  if (fact.indicator === 'saving_rate_by_band') {
    const y = Y.get(key(k));
    second = c === undefined || y === undefined ? null : 1 - c / y;
  } else {
    const all = [1, 2, 3, 4, 5].map((q) => C.get(key(q)));
    // since 69ed91f the fifth is divided over its two tenths by their income (m_quintile_to_decile)
    second = c === undefined || all.some((x) => x === undefined) ? null : splitFifth(SHARES, fact.iso3, k, c / all.reduce((s, x) => s + x, 0)).parts[(d - 1) % 2];
  }
  return { fact, second };
});
const rows = summarise(items, { source: 'oecd_dna', by: 'developer-3', what: 'OECD DNA B6G and P31DC by fifth, XDC' });
writeChecks('data/checks/again_dev3_oecd_dna.csv', rows);
const off = rows.filter((r) => r.result !== 'agrees');
console.log(JSON.stringify({ facts: facts.length, rows: rows.length, notAgreeing: off.length, sample: off.slice(0, 6) }, null, 1));
await save();
