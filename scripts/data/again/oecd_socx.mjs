// Second reading of oecd_socx unemployment_spending for KOR, NZL, USA, CHL, CRI (lead, task 385), from the locator:
// DF_SOCX_AGG, public (ES10), all types of spending, programme TP71 unemployment, % of GDP, the record's year.
import { download, readCsv, writeChecks, agrees, diffPct, TODAY } from './lib.mjs';

const url = 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.SPD,DSD_SOCX_AGG@DF_SOCX_AGG,/KOR+NZL+USA+CHL+CRI.......?startPeriod=2019&format=csvfilewithlabels';
const raw = readCsv(download(url, 'socx_five.csv'));
const pick = (iso, year) =>
  raw.filter(
    (r) => r.REF_AREA === iso && r.TIME_PERIOD === year && r.PROGRAMME_TYPE === 'TP71' && r.EXPEND_SOURCE === 'ES10' &&
      r.SPENDING_TYPE === '_T' && r.UNIT_MEASURE === 'PT_B1GQ' && r.OBS_VALUE !== '',
  );
const facts = readCsv('data/facts/economy_cofog.csv')
  .filter((f) => f.source_id === 'oecd_socx' && f.indicator === 'unemployment_spending');
const rows = facts.map((fact) => {
  const hits = pick(fact.iso3, fact.year);
  const second = hits.length ? Number(hits[0].OBS_VALUE) / 100 : null;
  const ok = second !== null && agrees(fact.value, second);
  return {
    iso3: fact.iso3, indicator: fact.indicator, category: '', check: 'source_reread', second_source_id: 'oecd_socx',
    second_value: second ?? '', difference_pct: second === null ? '' : diffPct(Number(fact.value), second).toFixed(3),
    result: ok ? 'agrees' : 'differs_open', checked_by: 'job-shock-dev-3', checked_on: TODAY,
    note: second === null ? 'Not found at the source on reading again' : (ok ? '' : 'ours ' + fact.value + ', read again ') + 'DF_SOCX_AGG ES10 TP71 % of GDP ' + fact.year + ' (' + hits.map((h) => h.SPENDING_TYPE + ' ' + h.UNIT_MEASURE + ' ' + h.OBS_VALUE).join('; ') + ')',
  };
});
writeChecks('data/checks/again_dev3_oecd_socx.csv', rows);
console.log(JSON.stringify(rows.map((r) => [r.iso3, r.result, r.second_value, r.note]), null, 1));
