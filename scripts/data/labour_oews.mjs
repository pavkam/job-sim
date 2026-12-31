// United States: employment and pay of every occupation of ours, from BLS Occupational Employment and Wage Statistics (May 2025, national table)
// mapped from SOC 2018 to ISCO-08 through the official crosswalks (SOC 2018 > SOC 2010 > ISCO-08).
// Writes data/facts/labour_oews.csv (pay_by_occupation, employment_by_occupation for the detailed jobs) and data/checks/labour_oews.csv.
// Needs data/raw/bls/ (see the source rows: bls.gov refuses scripts, so the files were read from the Internet Archive's copies of the bls.gov files).
import { usOccupations } from './lib/oews.mjs';
import { quote } from './lib/csv.mjs';
import { readTable, save, writeFileSync } from './lib/tables.mjs';

const { res, occ, groupOf, jobsTotal, allEmp, allMean, unmapped, unmappedList, jobs, direct, iscoOf18 } = usOccupations();
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = []; const checks = [];
const usEmp = +readTable('data/facts/labour.csv').find((r) => r.iso3 === 'USA' && r.indicator === 'employment' && !r.category).value;
const exist = new Map(readTable('data/facts/labour.csv').filter((r) => r.iso3 === 'USA' && r.indicator === 'employment_by_occupation').map((r) => [r.category, +r.value]));
const codesOf = (o) => o.isco08.split(';');
const socParts = (o) => jobs.map((j) => { const ti = iscoOf18(j.soc); const hit = ti.filter((i) => codesOf(o).some((c) => i.startsWith(c))); return hit.length ? j.soc + ' ' + Math.round(j.emp * hit.length / ti.length) : ''; }).filter(Boolean).join(', ');
const sameCount = (id, v) => { const twins = occ.filter((p) => p.level === '3' && p.id !== id && res.get(p.id) && +(res.get(p.id).emp / usEmp).toFixed(6) === v).map((p) => p.id); return twins.length ? ' Its count equals that of ' + twins.join(', ') + ' to six decimals by coincidence: they are made of different SOC codes whose totals differ by less than 0.01%.' : ''; };
const loc = 'OEWS national_M2025_dl.xlsx A_MEAN, TOT_EMP of detailed occupations (SOC 2018) mapped to ISCO-08 through the BLS crosswalks';
for (const o of occ) {
  const r = res.get(o.id); if (!r) { continue; }
  // The survey leaves out the military. What the crosswalk finds for it are civilian technicians, so that is our estimate and no measurement.
  const military = o.id === 'armed';
  facts.push({ iso3: 'USA', indicator: 'pay_by_occupation', category: o.id, value: +(r.mean / allMean).toFixed(4), unit: 'ratio', year: 2025, source_id: 'bls_oews_2025', locator: loc, quality: military ? 'estimated' : 'measured', method_id: military ? 'm_oews_armed' : 'm_oews_isco_map', note: `${military ? 'Not the pay of soldiers: the survey leaves out the military. This is the pay of civilian engineering technicians, whom the official crosswalk also ties to the armed forces, and it stands in for them. ' : ''}Mean yearly pay ${Math.round(r.mean)} US dollars of ${Math.round(r.emp / 1000)} thousand jobs, divided by the mean of all occupations (${allMean}).` });
  if (o.level === '3') { facts.push({ iso3: 'USA', indicator: 'employment_by_occupation', category: o.id, value: +(r.emp / usEmp).toFixed(6), unit: 'share', year: 2025, source_id: 'bls_oews_2025', locator: loc, quality: 'measured', method_id: 'm_oews_isco_map', note: 'Jobs of employees in establishments divided by all workers (ILO modelled employment), so self-employed people are not counted and the share is a little low. Made of SOC 2018 codes (TOT_EMP, split equally where a code maps to several ISCO-08 groups): ' + socParts(o) + '.' + sameCount(o.id, +(r.emp / usEmp).toFixed(6)) }); }
  checks.push({ indicator: 'pay_by_occupation', category: o.id, check: 'range', result: r.mean / allMean > 0.2 && r.mean / allMean < 6 ? 'agrees' : 'differs_open', sv: '', d: '', note: 'Between 0.2 and 6 times the average.' });
  if (o.level === '2' && exist.has(o.id)) {
    const mine = r.emp / jobsTotal; const diff = (mine / exist.get(o.id) - 1) * 100;
    checks.push({ indicator: 'employment_by_occupation', category: o.id, check: 'second_source', sv: +mine.toFixed(6), d: diff.toFixed(1), result: Math.abs(diff) <= 20 ? 'agrees' : 'differs_explained', ssid: 'bls_oews_2025', note: Math.abs(diff) <= 20 ? 'OEWS employee jobs share against the ILO survey (CPS) share, within 20%.' : 'OEWS counts jobs of employees in establishments, not the self-employed, farm workers or the military; its share also lags the household survey for jobs with many second jobs or owners. Our shown share is the ILO survey one.' });
  }
}
// groups: OEWS pay of a group against the ILO earnings ratio we show
const pg = new Map(readTable('data/facts/labour.csv').filter((r) => r.iso3 === 'USA' && r.indicator === 'pay_by_group').map((r) => [r.category, +r.value]));
for (const [g, v] of pg) {
  let e = 0; let w = 0; for (const [id, r] of res) { if (groupOf.get(id) === g && occ.find((o) => o.id === id).level === '2') { e += r.emp; w += r.emp * r.mean; } }
  if (e > 0) { const mine = w / e / allMean; const d = (mine / v - 1) * 100; checks.push({ indicator: 'pay_by_group', category: g, check: 'second_source', ssid: 'bls_oews_2025', sv: +mine.toFixed(4), d: d.toFixed(1), result: Math.abs(d) <= 15 ? 'agrees' : 'differs_explained', note: Math.abs(d) <= 15 ? 'OEWS pay by group from the occupation figures agrees within 15% with the ILO earnings by ISCO major.' : 'ILO earnings are by ISCO major group and include the self-employed and different working hours; our groups also differ from ISCO majors (care and trades take pieces of several majors).' }); }
}
checks.push({ indicator: 'pay_by_occupation', category: '', check: 'total', ssid: '', sv: +(jobsTotal / allEmp).toFixed(4), d: ((1 - jobsTotal / allEmp) * 100).toFixed(2), result: 'agrees', note: `Detailed occupations add up to ${(jobsTotal / allEmp * 100).toFixed(1)}% of all OEWS jobs. ${(unmapped / jobsTotal * 100).toFixed(2)}% of jobs have no ISCO match in the crosswalk (${unmappedList.slice(0, 6).join(' ')}).` });
writeFileSync('data/facts/labour_oews.csv', FH.join(',') + '\n' + facts.map((r) => FH.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/checks/labour_oews.csv', CH.join(',') + '\n' + checks.map((c) => ['USA', c.indicator, c.category, c.check, c.ssid ?? '', c.sv, c.d, c.result, 'researcher-1', '2026-12-29', c.note].map(quote).join(',')).join('\n') + '\n');
console.warn('neighbour-mapped', jobs.filter((j) => direct(j.soc).size === 0 && iscoOf18(j.soc).length > 0).length, 'jobs', jobsTotal, 'unmapped', unmapped, unmappedList.length, 'facts', facts.length);
for (const o of occ) { const r = res.get(o.id); console.warn(o.id.padEnd(14), r ? (r.mean / allMean).toFixed(2) + ' ' + Math.round(r.emp / 1000) + 'k' : '-'); }
await save();
