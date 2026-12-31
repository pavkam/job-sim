// Second reading of oecd_tiva sector_export_share, written from the source and the locator,
// not from the author's script. Share = gross exports to the world (EXGR, partner W) over gross output (PROD),
// both summed over the TiVA activities that the locator names ("C13T15+C16" = sum over both).
import { download, readCsv, save, summarise, writeChecks } from './lib.mjs';

const YEAR = 2024;
const CODES = 'A+B+C10T12+C13T15+C16+C17_18+C31T33+C19+C20_21+C22+C23+C24_25+C28+C26_27+C29_30+D_E+F+G+H49+H50+H51+H52+H53+I+J+K+L+M_N+O+P+Q+R+S';
const url =
  'https://sdmx.oecd.org/sti-public/rest/data/OECD.STI.PIE,DSD_TIVA_MAINLV@DF_MAINLV,1.2/EXGR+PROD..' +
  CODES + '.W..A?startPeriod=' + YEAR + '&endPeriod=' + YEAR + '&format=csvfilewithlabels';
const raw = readCsv(download(url, 'tiva_mainlv_exgr_prod_' + YEAR + '.csv'));
const edition = raw[0]?.STRUCTURE_NAME ?? '';

const level = new Map(); // MEASURE|area|activity -> USD millions
for (const r of raw) {
  if (r.COUNTERPART_AREA !== 'W' || r.TIME_PERIOD !== String(YEAR) || r.OBS_VALUE === '') {continue;}
  level.set(r.MEASURE + '|' + r.REF_AREA + '|' + r.ACTIVITY, Number(r.OBS_VALUE) * 10 ** (Number(r.UNIT_MULT || 6) - 6));
}

const facts = readCsv('data/facts/economy_sector_exports.csv').filter(
  f => f.source_id === 'oecd_tiva' && f.indicator === 'sector_export_share',
);
const items = facts.map(fact => {
  const codes = /activity (\S+)/.exec(fact.locator)?.[1]?.split('+') ?? [];
  const sum = m => codes.reduce((s, c) => {
    const v = level.get(m + '|' + fact.iso3 + '|' + c);
    return v === undefined || s === null ? null : s + v;
  }, 0);
  const ex = sum('EXGR');
  const prod = sum('PROD');
  const second = ex === null || prod === null || prod === 0 ? null : ex / prod;
  return { fact, second };
});

const rows = summarise(items, { source: 'oecd_tiva', by: 'developer-3', what: 'EXGR/PROD, partner World, ' + YEAR + ', ' + edition });
writeChecks('data/checks/again_dev3_oecd_tiva.csv', rows);
const off = rows.filter(r => r.result !== 'agrees');
console.log(JSON.stringify({ facts: facts.length, edition, rows: rows.length, notAgreeing: off.length, sample: off.slice(0, 8) }, null, 1));
await save();
