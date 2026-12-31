// Second reading of oecd_nrr benefit_replacement and benefit_months, from the locator and the OECD listing:
// DF_NRR, single person without children (S_C0), earlier pay 100% of the average wage (AW100), no partner income (_Z),
// with social assistance (YES), without housing benefits (NO), net replacement rate in % (NHIDU).
// benefit_replacement = rate in month 2 (else 1); benefit_months by m_benefit_months: last month with a rate of at least
// 90% of month 2. Read both ways: over the sampled months the method's text names, and over every month the OECD gives.
import { agrees, download, readCsv, save, summarise, writeChecks } from './lib.mjs';

const url =
  'https://sdmx.oecd.org/public/rest/data/OECD.ELS.JAI,DSD_TAXBEN_NRR@DF_NRR,1.0/.NHIDU.PT_INC_DISP_HH_BJL.S_C0.Y4_6.AW100._Z..YES..A?startPeriod=2015&format=csv';
const raw = readCsv(download(url, 'nrr_single_aw100_all.csv'));
const rate = new Map(); // iso|year|month -> share, without housing benefits
for (const r of raw) {
  if (r.HOUSE_BENEFIT === 'NO' && r.OBS_VALUE !== '') {
    rate.set(r.REF_AREA + '|' + r.TIME_PERIOD + '|' + r.UNEMP_DURATION.slice(1), Number(r.OBS_VALUE) / 100);
  }
}
const SAMPLED = [1, 2, 3, 6, 12, 13, 24, 60];
const EVERY = Array.from({ length: 60 }, (_, i) => i + 1);
function read(iso, indicator, year, months) {
  const at = (m) => rate.get(iso + '|' + year + '|' + m);
  const base = at(2) ?? at(1);
  if (base === undefined) {
    return null;
  }
  if (indicator === 'benefit_replacement') {
    return base;
  }
  let last = null;
  for (const m of months) {
    if ((at(m) ?? -1) >= 0.9 * base) {
      last = m;
    }
  }
  return last;
}
const facts = readCsv('data/facts/economy_oecd.csv').filter((f) => f.source_id === 'oecd_nrr');
const items = facts.map((fact) => {
  const years = [fact.year, ...[2024, 2023, 2022].map(String)];
  for (const y of years) {
    const text = read(fact.iso3, fact.indicator, y, SAMPLED);
    const every = read(fact.iso3, fact.indicator, y, EVERY);
    const notes = [];
    let second = null;
    if (text !== null && agrees(fact.value, text)) {
      second = text;
    } else if (every !== null && agrees(fact.value, every)) {
      second = every;
      notes.push('Matches the OECD rate over every month; the text of m_benefit_months says sampled months only (over those: ' + text + ')');
    }
    if (second === null) {
      continue;
    }
    if (y !== fact.year) {
      notes.push('The OECD has no ' + fact.year + ' figure for this country; ours is its ' + y + ' figure, the record says ' + fact.year);
    }
    return { fact, second, explain: notes.length ? notes.join('. ') : undefined };
  }
  return { fact, second: read(fact.iso3, fact.indicator, fact.year, EVERY) };
});
const rows = summarise(items, { source: 'oecd_nrr', by: 'developer-3', what: 'DF_NRR S_C0 AW100, social assistance, no housing benefit' });
writeChecks('data/checks/again_dev3_oecd_nrr.csv', rows);
const off = rows.filter((r) => r.result !== 'agrees');
console.log(JSON.stringify({ facts: facts.length, rows: rows.length, explained: off.filter((r) => r.result === 'differs_explained').length, open: off.filter((r) => r.result === 'differs_open').map((r) => r.iso3 + ' ' + r.indicator) }, null, 1));
await save();
