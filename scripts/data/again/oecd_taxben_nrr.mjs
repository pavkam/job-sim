// Second reading of oecd_taxben_nrr assistance_replacement, published rows only, from the locator: DF_NRR NHIDU,
// single person without children (S_C0), earlier pay 100% of the average wage, month 60, with social assistance and rent
// supplements (housing benefit YES), the record's year.
import { download, readCsv, save, summarise, writeChecks } from './lib.mjs';

const url =
  'https://sdmx.oecd.org/public/rest/data/OECD.ELS.JAI,DSD_TAXBEN_NRR@DF_NRR,1.0/.NHIDU.PT_INC_DISP_HH_BJL.S_C0.Y4_6.AW100._Z..YES..A?startPeriod=2015&format=csv';
const raw = readCsv(download(url, 'nrr_single_aw100_all.csv'));
const rate = new Map();
for (const r of raw) {
  if (r.HOUSE_BENEFIT === 'YES' && r.UNEMP_DURATION === 'M60' && r.OBS_VALUE !== '') {
    rate.set(r.REF_AREA + '|' + r.TIME_PERIOD, Number(r.OBS_VALUE) / 100);
  }
}
const facts = readCsv('data/facts/support.csv').filter((f) => f.source_id === 'oecd_taxben_nrr' && f.quality !== 'estimated');
const items = facts.map((fact) => ({ fact, second: rate.get(fact.iso3 + '|' + fact.year) ?? null }));
const rows = summarise(items, { source: 'oecd_taxben_nrr', by: 'developer-3', what: 'DF_NRR S_C0 AW100 M60, social assistance and housing' });
writeChecks('data/checks/again_dev3_oecd_taxben_nrr.csv', rows);
const off = rows.filter((r) => r.result !== 'agrees');
console.log(JSON.stringify({ facts: facts.length, rows: rows.length, off: off.map((r) => [r.iso3, r.indicator, r.second_value, r.note]) }, null, 1));
await save();
