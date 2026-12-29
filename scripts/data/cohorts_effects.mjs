// Effects by cohort (data/effects/cohorts.csv) from data/build/cohorts_dws.json (run cohorts_dws.mjs first).
// Each row is a ratio to all displaced US workers (1 = what the model does today), with the 90% bootstrap interval of
// the cohort divided by the value of all, which is known much more precisely. Only for the United States.
import { readFileSync, writeFileSync } from 'node:fs';
import { readTable } from './lib/csv.mjs';

const dws = JSON.parse(readFileSync('data/build/cohorts_dws.json', 'utf8'));
const cohorts = readTable('data/taxonomy/cohorts.csv');
const all = dws.pooled.all;
const read = '2026-12-29';
const dwsSources = 'cps_dws_2020|cps_dws_2022|cps_dws_2024|cps_dws_2026|census_occ_2018|bls_soc_crosswalks';
const locator = (what) => `CPS January 2020, 2022, 2024 and 2026 Displaced Worker Supplement microdata (layoffs of 2017-2025): ${what}; lost-job occupation PES1OCD mapped Census 2018 > SOC 2018 > ISCO-08 > our occupations (scripts/data/cohorts_dws.mjs)`;
export const params = [
  { id: 'job_finding_rate', stat: 'finding_hazard', outcome: 'job_finding', what: 'chance of finding a job, as -ln(share of the labour force still unemployed at the survey), PEMLR' },
  { id: 'exit_workforce', stat: 'out_of_workforce', outcome: 'leaves_workforce', what: 'share not in the labour force at the survey, PEMLR 5-7' },
  { id: 'early_retirement', stat: 'retired_now', outcome: 'retires', what: 'share retired at the survey, PEMLR 5' },
  { id: 'disabled_after_job_loss', stat: 'disabled_now', outcome: 'too_ill_to_work', what: 'share disabled at the survey, PEMLR 6' },
  { id: 'lasting_pay_loss', stat: 'pay_down_20pct_or_more', outcome: 'pay_after_job_loss', what: 'share of the reemployed whose weekly pay PRSCWKLY is 80% or less of the lost job PRSLWKLY' },
  { id: 'downgrade_share', stat: 'other_group_now', outcome: 'changes_group', what: 'share of the reemployed now in another of our 8 groups (PTIO1OCD against PES1OCD)' },
  { id: 'benefit_coverage', stat: 'got_unemployment_insurance', outcome: 'gets_benefits', what: 'share who received unemployment insurance, PESD20' },
  { id: 'self_employment_after_job_loss', stat: 'self_employed_now', outcome: 'works_for_themselves', what: 'share of the reemployed who are self-employed now, PEIO1COW 6-7' },
  { id: 'moved_for_work', stat: 'moved_for_work', outcome: 'moves_for_work', what: 'share who moved to another city or county to look for or take work, PESD22-23' },
  { id: 'layoff_risk', stat: 'displaced_per_year_per_100', outcome: 'job_loss', what: 'displaced a year per 100 workers of the occupation in the same four January surveys (PWSUPWGT over PWCMPWGT, divided by 3)' },
];
const round = (x) => Math.round(x * 100) / 100;
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
// The 22 cohorts, then the merged cohorts of the coarser cut (column coarse) that are not one of the 22.
const merged = [...new Set(cohorts.filter((c) => c.coarse !== c.cohort_id).map((c) => c.coarse))]
  .map((id) => ({ cohort_id: id, name: cohorts.find((c) => c.coarse === id).coarse_name, group: cohorts.find((c) => c.coarse === id).group }));
const rows = []; const skipped = [];
for (const c of [...cohorts, ...merged]) {
  if (c.cohort_id === 'subsistence') { continue; } // no layoff survey covers farmers who grow their own food
  const v = dws.pooled['cohort:' + c.cohort_id];
  for (const p of params) {
    const base = all[p.stat]; const val = v[p.stat];
    if (val === null || base === null || !(base > 0)) { continue; }
    let [lo, hi] = p.stat === 'displaced_per_year_per_100'
      ? (() => { const r = Object.values(dws.byWave).map((w) => w['cohort:' + c.cohort_id]?.displaced_per_year_per_100 / w.all.displaced_per_year_per_100).filter(Number.isFinite); return [Math.min(...r), Math.max(...r)]; })()
      : (v[p.stat + '_90'] ?? [null, null]).map((x) => (x === null ? null : x / base));
    const def = val / base;
    if (lo === null || hi === null) { continue; }
    // Fewer than 5 people with the behaviour (or still looking, for the job finding rate) is no measurement: leave
    // the row out, so that the model keeps 1.
    if ((v[p.stat + '_cases'] ?? 0) < 5) { skipped.push(`${c.cohort_id} ${p.id} (${v[p.stat + '_cases'] ?? 0} cases)`); continue; }
    lo = Math.min(lo, def); hi = Math.max(hi, def);
    const confidence = v.n >= 300 && hi - lo <= 0.5 ? 'medium' : 'low';
    const range = p.stat === 'displaced_per_year_per_100' ? 'low and high are the lowest and highest of the four surveys' : 'low and high: 90% bootstrap interval of the cohort over the value of all';
    const farm = c.group === 'farming' ? ' US farm workers, not the farmers of poor countries.' : '';
    rows.push([`cohort_${p.id}`, c.cohort_id, 'job_displacement', p.outcome, 'multiplier', round(def), round(lo), round(hi), 'ratio', 0, 'USA', dwsSources,
      locator(p.what), confidence,
      `${c.name}: ${round(val)} against ${round(base)} for all displaced US workers (${v.n} people in the survey, ${range}). Measured in the United States only; elsewhere the model keeps 1.${farm}`]);
  }
}
const head = 'effect_id,cohort,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note';
writeFileSync('data/effects/cohorts.csv', head + '\n' + rows.map((r) => r.map(q).join(',')).join('\n') + '\n');
const src = [
  ['cps_dws_2026', 'Current Population Survey, January 2026: Displaced Worker, Employee Tenure and Occupational Mobility Supplement, public use file and technical documentation', 'U.S. Census Bureau for the Bureau of Labor Statistics', 'https://www2.census.gov/programs-surveys/cps/datasets/2026/supp/jan26pub.csv', read, 'Public domain (US government work)'],
  ['cps_dws_2024', 'Current Population Survey, January 2024: Displaced Worker, Employee Tenure and Occupational Mobility Supplement, public use file and technical documentation', 'U.S. Census Bureau for the Bureau of Labor Statistics', 'https://www2.census.gov/programs-surveys/cps/datasets/2024/supp/jan24pub.csv', read, 'Public domain (US government work)'],
  ['cps_dws_2022', 'Current Population Survey, January 2022: Displaced Worker, Employee Tenure and Occupational Mobility Supplement, public use file and technical documentation', 'U.S. Census Bureau for the Bureau of Labor Statistics', 'https://www2.census.gov/programs-surveys/cps/datasets/2022/supp/jan22pub.csv', read, 'Public domain (US government work)'],
  ['cps_dws_2020', 'Current Population Survey, January 2020: Displaced Worker, Employee Tenure and Occupational Mobility Supplement, public use file and technical documentation', 'U.S. Census Bureau for the Bureau of Labor Statistics', 'https://www2.census.gov/programs-surveys/cps/datasets/2020/supp/jan20pub.csv', read, 'Public domain (US government work)'],
  ['cps_dws_2010', 'Current Population Survey, January 2010: Displaced Worker Supplement, public use file and technical documentation', 'U.S. Census Bureau for the Bureau of Labor Statistics', 'https://www2.census.gov/programs-surveys/cps/datasets/2010/supp/jan10pub.dat.gz', read, 'Public domain (US government work)'],
  ['cps_dws_2004', 'Current Population Survey, January 2004: Displaced Worker Supplement, full supplement file (NBER copy) and technical documentation (Census)', 'U.S. Census Bureau for the Bureau of Labor Statistics; file copy by the National Bureau of Economic Research', 'https://data.nber.org/cps/cpsjan04.zip', read, 'Public domain (US government work)'],
  ['cps_dws_2002', 'Current Population Survey, January 2002: Displaced Worker Supplement, full supplement file (NBER copy) and technical documentation (Census)', 'U.S. Census Bureau for the Bureau of Labor Statistics; file copy by the National Bureau of Economic Research', 'https://data.nber.org/cps/cpsjan02.zip', read, 'Public domain (US government work)'],
  ['census_occ_2018', '2018 Census Occupation Code List with SOC equivalents, sheet "2018 Census Occ Code List"', 'U.S. Census Bureau', 'https://www2.census.gov/programs-surveys/demo/guidance/industry-occupation/2018-occupation-code-list-and-crosswalk.xlsx', read, 'Public domain (US government work)'],
  ['bls_disp_2010', 'Worker Displacement: 2007-2009, news release of 26 August 2010', 'U.S. Bureau of Labor Statistics', 'https://www.bls.gov/news.release/archives/disp_08262010.htm', read, 'Public domain (US government work); read from the Internet Archive copy of 6 November 2010 because bls.gov refuses scripts'],
  ['scf_2022', 'Survey of Consumer Finances 2022, summary extract public data, with the variable definitions of the Federal Reserve', 'Board of Governors of the Federal Reserve System', 'https://www.federalreserve.gov/econres/files/scfp2022excel.zip', read, 'Public domain (US government work)'],
];
writeFileSync('data/sources/cohorts.csv', 'source_id,title,publisher,url,accessed,licence\n' + src.map((r) => r.map(q).join(',')).join('\n') + '\n');
console.error(rows.length, 'effects; left out:', skipped.join(', '));
