// Facts by cohort for the United States (data/facts/cohorts.csv once checked) and their methods (data/methods/cohorts.csv), from
// data/build/cohorts_dws.json (CPS) and data/build/cohorts_scf.json (SCF). Run cohorts_dws.mjs and cohorts_scf.mjs first.
import { readFileSync, writeFileSync } from 'node:fs';
import { readTable } from './lib/csv.mjs';

const dws = JSON.parse(readFileSync('data/build/cohorts_dws.json', 'utf8'));
const scf = JSON.parse(readFileSync('data/build/cohorts_scf.json', 'utf8'));
const cohorts = readTable('data/taxonomy/cohorts.csv');
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
// The public SCF knows only three classes of occupation; each cohort takes the class most of its people are in.
export const scfClass = {
  health: 'employee_managerial_professional', teachers: 'employee_managerial_professional', software: 'employee_managerial_professional',
  business_pro: 'employee_managerial_professional', knowledge_other: 'employee_managerial_professional', managers: 'employee_managerial_professional',
  cashiers: 'employee_technical_sales_services', shop_market: 'employee_technical_sales_services', fast_food: 'employee_technical_sales_services',
  hospitality: 'employee_technical_sales_services', cleaners: 'employee_technical_sales_services', care_workers: 'employee_technical_sales_services',
  protect_armed: 'employee_technical_sales_services', office_clerks: 'employee_technical_sales_services', call_centre: 'employee_technical_sales_services',
  builders_drivers: 'employee_other_manual', clerks: 'employee_technical_sales_services', health_teaching: 'employee_managerial_professional',
  farm_workers: 'employee_other_manual', care_protect: 'employee_technical_sales_services', shops: 'employee_technical_sales_services',
  farm_labour: 'employee_other_manual', farm_sellers: 'employee_other_manual', factory: 'employee_other_manual',
  builders: 'employee_other_manual', drivers: 'employee_other_manual', labourers: 'employee_other_manual',
};
const className = { employee_managerial_professional: 'managerial or professional', employee_technical_sales_services: 'technical, sales or services', employee_other_manual: 'other (production, craft, repair, operators, labourers, farm work)' };
const cps = 'CPS January 2020, 2022, 2024 and 2026 basic monthly microdata, employed people (PEMLR 1-2) weighted by PWCMPWGT, occupation PTIO1OCD (PEIO1OCD in 2020) mapped Census 2018 > SOC 2018 > ISCO-08 > cohort';
const rows = [];
const add = (c, indicator, value, unit, year, source, locator, quality, method, note) => rows.push(['USA', indicator, c, Math.round(value * 1000) / 1000, unit, year, source, locator, quality, method, note]);
const merged = [...new Set(cohorts.filter((c) => c.coarse !== c.cohort_id).map((c) => c.coarse))]
  .map((id) => ({ cohort_id: id, name: cohorts.find((c) => c.coarse === id).coarse_name }));
for (const c of [...cohorts, ...merged]) {
  if (c.cohort_id === 'subsistence') { continue; }
  const k = 'cohort:' + c.cohort_id; const p = dws.pooled[k]; const w = dws.workers[k];
  add(c.cohort_id, 'displaced_per_year', p.displaced_per_year_per_100 / dws.pooled.all.displaced_per_year_per_100, 'ratio', 2025, 'cps_dws_2026',
    'CPS Displaced Worker Supplements January 2020-2026 (PESD2 1-3, PESD3 1-3, PESCOW1 1-5, weight PWSUPWGT) over employed people of the same surveys (PWCMPWGT)', 'measured', 'm_cohort_displaced_per_year',
    `${c.name}: ${p.displaced_per_year_per_100.toFixed(2)} in 100 lose a job in a layoff each year, all workers ${dws.pooled.all.displaced_per_year_per_100.toFixed(2)} (layoffs of 2017-2025).`);
  add(c.cohort_id, 'degree_share', w.degree, 'share', 2025, 'cps_dws_2026', cps + ', PEEDUCA 43 or more', 'measured', 'm_cohort_from_cps', `${c.name}: share with a bachelor's degree or more, people at work in January 2020-2026.`);
  add(c.cohort_id, 'median_age', w.age_median, 'years', 2025, 'cps_dws_2026', cps + ', PRTAGE', 'measured', 'm_cohort_from_cps', `${c.name}: age of the middle person at work, January 2020-2026.`);
  add(c.cohort_id, 'homeowner_share', w.homeowner, 'share', 2025, 'cps_dws_2026', cps + ', HETENURE 1 (living quarters owned by a member of the household)', 'measured', 'm_cohort_from_cps',
    `${c.name}: share living in a home their household owns (CPS asks about the household, not who holds the deed).`);
  const s = scf[scfClass[c.cohort_id]];
  const sl = `SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 "${className[scfClass[c.cohort_id]]}", weight WGT over the five implicates`;
  add(c.cohort_id, 'liquid_savings_months', s.liquid_savings_months, 'months', 2022, 'scf_2022', sl + '; median of LIQ / (WAGEINC / 12)', 'estimated', 'm_cohort_from_scf_class',
    `Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval ${s.liquid_savings_months_90.map((x) => x.toFixed(2)).join(' to ')}. Same for every cohort of the class.`);
  add(c.cohort_id, 'mortgage_share', s.mortgage_share, 'share', 2022, 'scf_2022', sl + '; HNH_MORT', 'estimated', 'm_cohort_from_scf_class',
    `Share of families with a mortgage or home-equity loan on their home, 90% interval ${s.mortgage_share_90.map((x) => x.toFixed(2)).join(' to ')}. Same for every cohort of the class.`);
  add(c.cohort_id, 'equity_holding_share', s.equity_holding_share, 'share', 2022, 'scf_2022', sl + '; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)', 'estimated', 'm_cohort_from_scf_class',
    `Share of families holding any shares, directly or through funds or retirement accounts, 90% interval ${s.equity_holding_share_90.map((x) => x.toFixed(2)).join(' to ')}. Same for every cohort of the class.`);
}
// Until somebody else has checked them (data/checks/cohorts.csv), the facts wait in data/build/; then they move to
// data/facts/cohorts.csv. Pass --land to write them there.
const target = process.argv.includes('--land') ? 'data/facts/cohorts.csv' : 'data/build/cohorts_facts.csv';
const head = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n';
const isMerged = new Set(merged.map((c) => c.cohort_id));
const out = (list) => head + list.map((r) => r.map(q).join(',')).join('\n') + '\n';
// The 22 cohorts first, then the merged cohorts of the coarser cut.
writeFileSync(target, out([...rows.filter((r) => !isMerged.has(r[2])), ...rows.filter((r) => isMerged.has(r[2]))]));
const methods = [
  ['m_cohort_displaced_per_year', 'How often a cohort loses jobs in layoffs, against all workers',
    'Every two years the US Current Population Survey asks everyone aged 20 or more whether they lost a job in the last three years because their workplace closed, there was not enough work or their position was abolished. We count those people by the occupation of the job they lost, using the survey weights, and divide by the number of people working in that occupation in the same month, then by three for one year. Four surveys (2020 to 2026) are pooled. The number shown is that rate divided by the rate of all workers, so 2 means twice as often as the average worker.',
    'displaced_per_year = [sum PWSUPWGT of displaced from cohort / sum PWCMPWGT of employed in cohort / 3] / [same for all workers]', 'cps_dws_2020;cps_dws_2022;cps_dws_2024;cps_dws_2026'],
  ['m_cohort_from_cps', 'A cohort counted in the US monthly labour survey',
    'People at work in the January surveys of 2020, 2022, 2024 and 2026 are sorted into cohorts by the occupation of their main job. The Census occupation code is turned into the standard US code (SOC 2018), then into the international one (ISCO-08) with the crosswalks of the US Bureau of Labor Statistics, then into our occupations and cohorts. A code that fits several occupations is shared equally. The share or median is weighted with the survey weights.',
    'value = weighted share or median over employed people of the cohort', 'cps_dws_2026;census_occ_2018;bls_soc_crosswalks'],
  ['m_cohort_from_scf_class', 'Savings, home loans and shares, from three broad classes of work',
    'The Federal Reserve survey of family finances publishes the occupation of the head of the family in only three classes: managerial or professional; technical, sales or services; and other work with the hands. We take families whose head works for someone else and is 25 to 64, and work out the figure for each class. Each cohort gets the figure of the class most of its people belong to, so all cohorts of a class show the same number. This is an estimate: inside a class, software developers and teachers surely differ, but the public data cannot show it.',
    'value(cohort) = value(SCF class of the cohort)', 'scf_2022'],
];
writeFileSync('data/methods/cohorts.csv', 'method_id,title,explanation,formula,inputs\n' + methods.map((r) => r.map(q).join(',')).join('\n') + '\n');
console.error(rows.length, 'facts');
