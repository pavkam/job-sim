// Facts of single countries: housing, losing work, foreign workers, pensions, state income, exports.
// Reads the downloads in data/raw/countries (fetch them with the URLs in data/sources/economy_countries.csv;
// the file name used for each is the first argument of read() or has() below),
// finds each number in the publisher's own text, checks it and writes data/facts/economy_countries.csv.
// Run: node scripts/data/economy_countries.mjs   (needs pdftotext for the PDFs)
// Downloads are data: they are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/countries';
const READ = '2026-12-29';

/** Reports set in two columns read better in reading order than in the layout of the page. */
const TWO_COLUMNS = new Set(['bog_ar_2025.pdf', 'eiti_gha_asm.pdf', 'tha_nso_ebook23.pdf', 'tha_ilo_migrants.pdf', 'tha_lpa_1998.pdf', 'deu_wista_eigentum.pdf']);

/** The text of a download, with all runs of white space made one space. */
const cache = new Map();
function text(name) {
  if (!cache.has(name)) {
    const path = `${RAW}/${name}`;
    const raw = name.endsWith('.pdf')
      ? execFileSync('pdftotext', [...(TWO_COLUMNS.has(name) ? [] : ['-layout']), '-q', path, '-'], { maxBuffer: 1 << 28 }).toString('utf8')
      : readFileSync(path, 'utf8')
          .replace(/<(script|style|noscript)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
          .replace(/<[^>]+>/g, ' ')
          .replace(/&nbsp;|&#160;/g, ' ')
          .replace(/&amp;/g, '&');
    cache.set(name, raw.replace(/\s+/g, ' '));
  }
  return cache.get(name);
}

/** Fails unless a pattern is in a download: for rules written in words. */
function has(name, pattern) {
  if (!pattern.test(text(name))) {
    throw new Error(`${name}: ${pattern} not found`);
  }
}

/** The first number captured by a pattern in a download; fails if it isn't there. */
function read(name, pattern) {
  const found = pattern.exec(text(name));
  if (!found) {
    throw new Error(`${name}: ${pattern} not found`);
  }
  return Number(found[1].replace(/,/g, ''));
}

function expect(what, value, low, high) {
  if (!(value >= low && value <= high)) {
    throw new Error(`${what} = ${value}, outside ${low} to ${high}`);
  }
  return value;
}

const round = (x, digits = 4) => Number(x.toPrecision(digits));
const rows = [];
function fact(iso3, indicator, category, value, unit, year, source, locator, quality, method, note) {
  rows.push({ iso3, indicator, category, value: round(value), unit, year, source, locator, quality, method, note });
}

// Exchange rates, LCU per US$, period average (World Bank PA.NUS.FCRF).
const fx = JSON.parse(readFileSync(`${RAW}/wdi_fx_sgp_gha.json`, 'utf8'))[1];
const rate = (iso3, year) => fx.find(r => r.countryiso3code === iso3 && r.date === String(year)).value;
const sgd2025 = expect('SGD per USD 2025', rate('SGP', 2025), 1.2, 1.45);

// ---------------- Singapore ----------------
const owners = read('singstat_f4de.pdf', /Home ownership rates increased from 87\.9% in 2020 to ([\d.]+)% ?in 2025/);
fact('SGP', 'home_ownership_rate', '', expect('SGP owners', owners, 85, 95) / 100, 'share', 2025,
  'singstat_ghs2025_hh', 'Key findings, p. 1: home ownership rate of resident households, 2025', 'measured', '',
  'Resident households (citizens and permanent residents) that own the home they live in, HDB flats and private homes. An HDB flat is owned on a 99-year lease.');

const inHdb = read('hdb_keystats_2026.pdf', /Percentage of Singapore resident population living in HDB flats¹? ([\d.]+)/);
fact('SGP', 'public_housing_share', '', expect('SGP in HDB', inHdb, 70, 85) / 100, 'share', 2025,
  'hdb_keystats_2026', 'Key Statistics FY2025, Statistical Highlights, p. 7: percentage of Singapore resident population living in HDB flats', 'measured', '',
  'FY2025, as at 31 March 2026. 72.7% live in flats bought from HDB, the rest in HDB rental flats. Foreign workers on work permits are not residents and are not counted.');

const foreign = read('mom_foreign.html', /Total foreign workforce 1,200,400 1,424,200 1,525,500 1,576,500 ([\d,]+)/);
const foreignNoMdw = read('mom_foreign.html', /\(excluding MDWs\) 954,100 1,155,700 1,239,200 1,274,900 ([\d,]+)/);
const permits = read('mom_foreign.html', /Work Permit \(Total\) 849,700 1,033,500 1,113,000 1,165,900 ([\d,]+)/);
const residentLf = read('mom_lf_summary.html', /Resident Labour Force \(\S{1,6}000\) [\d.,]+ ([\d.,]+)/) * 1000;
expect('SGP foreign workforce', foreign, 1.4e6, 1.9e6);
expect('SGP resident labour force', residentLf, 2.3e6, 2.6e6);
fact('SGP', 'foreign_worker_share', '', foreign / (foreign + residentLf), 'share', 2025,
  'mom_foreign_workforce', `Foreign workforce numbers, total foreign workforce Dec 2025 (${foreign}); resident labour force mid-2025 (${residentLf}) from MOM labour force summary table`, 'measured', 'm_foreign_worker_share',
  `Includes ${foreign - foreignNoMdw} migrant domestic workers. Without them the share is ${round(foreignNoMdw / (foreignNoMdw + residentLf), 3)}. The two counts are six months apart.`);
fact('SGP', 'foreign_work_permit_share', '', permits / foreign, 'share', 2025,
  'mom_foreign_workforce', 'Foreign workforce numbers, Work Permit (Total) over total foreign workforce, Dec 2025', 'measured', 'm_work_permit_share',
  'Work Permit holders, domestic workers among them. A work permit is tied to one employer; when the job ends the employer cancels it and the worker must leave unless a new employer takes them on.');

has('mom_pq_median_rb.html', /overall median of retrenchment benefit paid is one month of salary per year of service/);
const median = 1;
fact('SGP', 'severance_months_per_year', '', median, 'months', 2023,
  'mom_pq_retrenchment_benefit_2023', 'Written answer, 21 April 2023, paragraph 3: overall median retrenchment benefit, notifications April 2020 to March 2023', 'measured', '',
  'Median of one month of pay per year of service; 0.8 in companies without a union. Not required by law: the prevailing norm is two weeks to one month. About 90% of eligible employees received it (paragraph 2).');
has('mom_resp_retrench.html', /served the company for at least 2 years are eligible for retrenchment benefit/);
fact('SGP', 'severance_min_service_years', '', 2, 'years', 2026,
  'mom_responsible_retrenchment', 'Responsible retrenchment, section "Retrenchment benefit, who is eligible"', 'measured', '',
  'Employees with less than 2 years of service may get an ex-gratia payment out of goodwill.');

const jsTotal = read('mom_js_factsheet.pdf', /receive up to \$([\d,]+) over six months/);
const jsIncome = read('mom_js_factsheet.pdf', /Earned an average of \$([\d,]+) or less per month/);
has('mom_js_factsheet.pdf', /over six months/);
fact('SGP', 'jobless_support_months', '', 6, 'months', 2025,
  'mom_jobseeker_support_factsheet', 'Annex A, Payout details, p. 2: up to $6,000 over six months', 'measured', '',
  'SkillsFuture Jobseeker Support, citizens from April 2025, permanent residents from 2026. Only for involuntary job loss, with a job search; payouts start at S$1,500 and taper, never above the last monthly pay, and stop with a new job. Once in three years.');
fact('SGP', 'jobless_support_cap_usd', '', jsTotal / sgd2025, 'usd', 2025,
  'mom_jobseeker_support_factsheet', 'Annex A, Payout details, p. 2: up to S$6,000 in all', 'measured', 'm_lcu_to_usd',
  'S$6,000 at the 2025 average rate of the World Bank (PA.NUS.FCRF).');
fact('SGP', 'jobless_support_income_cap_usd', '', (jsIncome * 12) / sgd2025, 'usd_per_year', 2025,
  'mom_jobseeker_support_factsheet', 'Annex A, Eligibility criterion 2a, p. 1: average pay of S$5,000 a month or less over the last 12 months', 'measured', 'm_lcu_to_usd',
  'Also only for those living in a home with an annual value of S$31,000 or less.');

const cpf = read('cpf_rates.html', /55 and below 17 20 (\d+)/);
fact('SGP', 'pension_contribution_rate', '', expect('CPF', cpf, 30, 40) / 100, 'share', 2026,
  'cpf_contribution_rates', 'Contribution rates from 1 January 2026, employee aged 55 and below, monthly wages above $750: employer 17%, employee 20%', 'measured', '',
  'Into the Central Provident Fund, which members use for their home (Ordinary Account), health and old age. Lower above age 55. Foreigners pay none.');

const nirc = read('mof_fy2025_analysis2.pdf', /Revised FY2025 NIRC makes up ([\d.]+)% of Total Revenue/);
fact('SGP', 'fund_returns_share_revenue', '', nirc / 100, 'share', 2025,
  'mof_fy2026_are', 'Section 1.6, p. 7: revised FY2025 NIRC of S$27.53 billion is 17.4% of Total Revenue', 'measured', '',
  'Net Investment Returns Contribution: up to half of the expected long-term real return on the reserves managed by GIC, MAS and Temasek goes into the budget.');

// ---------------- Ghana ----------------
const tenure = text('gss_vol3k_housing.pdf');
const all = /All locality Types Total 8,356,966 100\.0 .*?Owner-occupied 4,047,751 ([\d.]+) .*?Renting 2,893,675 ([\d.]+) .*?Rent-free 1,234,928 ([\d.]+)/.exec(tenure);
if (!all) {throw new Error('GSS Table 5.6 not found');}
fact('GHA', 'home_ownership_rate', '', Number(all[1]) / 100, 'share', 2021,
  'gss_phc2021_vol3k', 'Table 5.6, tenure or holding arrangement of dwelling unit, all locality types (PDF p. 68)', 'measured', '',
  `Households living in a dwelling owned by one of them. Renting ${all[2]}%, rent-free ${all[3]}% (urban: owners 37.6%, renting 46.0%). Table 5.7: 14.9% live in family property; estate developers own 0.3%.`);
has('gha_rent_graphic.html', /cannot demand more than six months rent advance/);
fact('GHA', 'rent_advance_months_max', '', 6, 'months', 1963,
  'graphic_rent_act_2026', 'Graphic Online, 23 November 2026, quoting Rent Act 1963 (Act 220), section 25(5)', 'measured', '',
  'Legal maximum for tenancies of more than six months. The Rent Control Department proposed one year in November 2026. We did not open the Act itself; what landlords really ask is not measured here.');

const ssnitRate = read('gna_ssnit_2025.html', /total contribution rate is ([\d.]+) per cent of basic salary/);
const ssnitMembers = read('gna_ssnit_2025.html', /close to ([\d.]+) million active members/) * 1e6;
fact('GHA', 'pension_contribution_rate', '', ssnitRate / 100, 'share', 2025,
  'gna_ssnit_2025', 'Ghana News Agency, 31 October 2025, quoting the SSNIT Director-General: 13.5% to SSNIT Tier One, 5% to Tier Two', 'measured', '',
  'Of basic salary, worker and employer together. SSNIT says that of the 13.5% it keeps 11%; the rest goes to the National Health Insurance Scheme (SSNIT Omnibus, p. 1).');
const employment = (() => {
  const line = readFileSync('data/facts/labour.csv', 'utf8').split('\n').find(l => l.startsWith('GHA,employment,,'));
  return Number(line.split(',')[3]);
})();
fact('GHA', 'pension_active_share', '', ssnitMembers / employment, 'share', 2025,
  'gna_ssnit_2025', `Close to 2.1 million active members (contributed for at least a year), October 2025, over employment of ${employment} (ILO modelled, data/facts/labour.csv)`, 'measured', 'm_pension_active_share',
  'About 80% of the workforce is informal (same article). Most people who lose a job have no pension account to fall back on.');

const exportsTotal = read('bog_ar_2025.pdf', /Export proceeds in 2025 increased to US\$([\d.]+) billion/);
const goods = {
  gold: read('bog_ar_2025.pdf', /Gold export receipts more than doubled to US\$([\d.]+) billion/),
  cocoa: read('bog_ar_2025.pdf', /Cocoa exports \(beans and products\) rose sharply to US\$([\d.]+) billion/),
  oil: read('bog_ar_2025.pdf', /Crude oil exports fell by [\d.]+ percent to US\$([\d.]+) billion/),
};
for (const [good, value] of Object.entries(goods)) {
  fact('GHA', 'goods_export_share', good, value / exportsTotal, 'share', 2025,
    'bog_ar_2025', `Section 3.9, merchandise exports, printed p. 19: ${good} US$${value} billion of US$${exportsTotal} billion`, 'measured', 'm_goods_export_share',
    good === 'gold' ? 'Gold receipts doubled in 2025 with prices (US$3,400 an ounce, +49.9%) and volume (+35.7%); in 2024 gold was 10.32 of 19.16 billion.' : '');
}
const asmGold = read('eiti_gha_asm.pdf', /ASM accounts for about (\d+)% of total gold production/);
const asmLabour = read('eiti_gha_asm.pdf', /constituting a significant (\d+)% ?of the country/);
fact('GHA', 'artisanal_gold_share', '', asmGold / 100, 'share', 2020,
  'eiti_gha_asm_2020', 'GHEITI ASM report, executive summary, p. 2 (footnote 1 cites the Minerals Commission)', 'modelled', '',
  'About 31% of gold produced. The report says most artisanal and small-scale miners work without a licence, so the true share is uncertain.');
fact('GHA', 'artisanal_mining_labour_share', '', asmLabour / 100, 'share', 2020,
  'eiti_gha_asm_2020', 'GHEITI ASM report, executive summary, p. 2', 'modelled', '',
  'Share of the mining labour force in artisanal and small-scale mining.');

const leap = read('mofep_leap_index.pdf', /By end 2022, LEAP had reached about ([\d,]+) households/);
const households = Number(/All locality Types Total ([\d,]+) 100\.0/.exec(tenure)[1].replace(/,/g, ''));
expect('LEAP households', leap, 1e5, 1e6);
fact('GHA', 'cash_transfer_households', '', leap, 'count', 2022,
  'mofep_leap_indexing_2023', 'Paragraph 2, p. 3: about 346,019 LEAP households by end 2022', 'measured', '',
  `About ${round((100 * leap) / households, 2)}% of the ${households} households of the 2021 census (Table 5.6). LEAP targets poor households with orphans, severe disability, people over 65 or young children, not people who lost a job. From 2023 it pays GH¢64 a month for one person, up to GH¢106 for four or more (Table 1).`);

const credit = read('bog_ar_2025.pdf', /credit to the private sector stood at GH¢([\d.]+) billion/);
const debt = read('bog_ar_2025.pdf', /Total debt stock stood at GH¢([\d.]+) billion at end-December 2025/);
const debtShare = read('bog_ar_2025.pdf', /at end-December 2025 \(([\d.]+)% of GDP\), below the stock/);
fact('GHA', 'private_credit_share_gdp', '', credit / (debt / (debtShare / 100)), 'share_of_gdp', 2025,
  'bog_ar_2025', 'Section 3.5.3, printed p. 17: banks\' credit to the private sector GH¢106.99 billion; GDP from section 3.8.2, p. 18 (debt GH¢641.1 billion = 44.7% of GDP)', 'measured', 'm_private_credit_share_gdp',
  'Credit of deposit money banks only, all kinds. Home loans are a part of it, so they are well below this.');


// ---------------- Thailand ----------------
const thaOwn = read('tha_nso_ebook23.pdf', /about ([\d.]+) percent have their own residence/);
expect('THA home ownership', thaOwn, 60, 95);
fact('THA', 'home_ownership_rate', '', thaOwn / 100, 'share', 2010,
  'nso_census2010_tha', 'English part, Housing, section 2, printed p. 50 (Thai text and Table 15, p. 23): about 78.9% own, hire-purchase included', 'measured', '',
  'Households that own their home, hire-purchase included. Outside municipalities 91.2% own, inside 65.1%; 16.5% of all households rent (28.5% inside municipalities). The censuses show 87.4%, 82.4% and 78.9% owning, falling. The 2020 census was not opened.');

const thaMigrants = read('tha_ilo_migrants.pdf', /Total number of documented workers: ([\d,]+)/);
const thaLabour = read('tha_ilo_migrants.pdf', /Labour Force: ([\d.]+) million/) * 1e6;
expect('THA documented migrants', thaMigrants, 1e6, 6e6);
fact('THA', 'foreign_worker_share', '', thaMigrants / thaLabour, 'share', 2024,
  'ilo_triangle_tha_2024q1', `"Thailand at a glance", p. 6: ${thaMigrants} documented migrant workers; labour force 39.6 million (ILOSTAT 2023)`, 'measured', 'm_foreign_worker_share_tha',
  'Documented workers only, mostly from Myanmar, Cambodia and Laos, in fishing, farming, building, factories and homes. Workers without papers are not counted, so the true share is higher.');

has('tha_tilleke_ui.html', /for a maximum of 180 days per year, at the rate of 60% of the employee’s monthly wages/);
has('tha_tilleke_ui.html', /capped at THB 15,000 per month/);
fact('THA', 'jobless_support_months', '', 6, 'months', 2025,
  'tilleke_tha_ui_2025', 'Paragraph 2: at most 180 days a year, 60% of the monthly wage, wage counted up to THB 15,000 a month', 'measured', '',
  'Social Security Fund pay for employees (Section 33) who are let go, under the Ministerial Regulation of 27 June 2025; 50% before. Read in a law firm summary, not in the Thai regulation.');

has('tha_lpa_1998.pdf', /worked consecutively for one hundred and twenty days but less than one year/);
fact('THA', 'severance_min_service_years', '', round(120 / 365, 3), 'years', 1998,
  'tha_lpa_1998', 'Section 118 (1), p. 24 of the translation: 120 days of work give 30 days of pay', 'measured', '',
  'Severance rises in steps, not per year: 30 days of pay after 120 days, 90 after 1 year, 180 after 3, 240 after 6, 300 after 10 (Section 118 of the 1998 Act; a 2019 amendment, not opened, adds a step for 20 years).');


// ---------------- United States ----------------
const usOwn = read('us_census_hvs_q425.pdf', /The homeownership rate of ([\d.]+) percent/);
expect('USA home ownership', usOwn, 55, 75);
fact('USA', 'home_ownership_rate', '', usOwn / 100, 'share', 2025,
  'census_hvs_2025q4', 'Press release, p. 1: homeownership rate 65.7% in the fourth quarter of 2025', 'measured', '',
  'Share of occupied homes lived in by their owner (Current Population Survey / Housing Vacancy Survey).');


// ---------------- Germany ----------------
const deOwn = read('deu_wista_eigentum.pdf', /Die Eigentumsquote der Wohnungen betrug im Jahr 2022 für Deutschland (\d+,\d) %/);
// read() drops the German decimal comma: 44,3 comes back as 443
expect('DEU home ownership (tenths of a percent)', deOwn, 300, 600);
fact('DEU', 'home_ownership_rate', '', deOwn / 1000, 'share', 2022,
  'destatis_wista_2026_02', 'Section 3.1, p. 3: owner-occupied share of occupied dwellings 44.3% in 2022 (45.9% in 2011), census 2022', 'measured', '',
  'Share of lived-in dwellings whose owner lives in them. Highest at ages 60 to 69 (60.1%).');
has('deu_kschg_1a.html', /Abfindung betr\S{1,8}gt 0,5 Monatsverdienste f\S{1,8}r jedes Jahr des Bestehens/);
fact('DEU', 'severance_months_per_year', '', 0.5, 'months', 2026,
  'deu_kschg', '§ 1a (2) Kündigungsschutzgesetz: 0.5 months of pay for each year of employment', 'measured', '',
  'Only when the employer gives business reasons and the worker does not take the dismissal to court; otherwise severance is negotiated or set by a court. Not a right for every layoff.');
has('deu_sgb3_147.html', /Monate 12 6 16 8 20 10 24 12 30 50\. 15 36 55\. 18 48 58\. 24/);
fact('DEU', 'jobless_support_months', '', 12, 'months', 2026,
  'deu_sgb3', '§ 147 (2) SGB III: 12 months after 24 months of insured work; 15 from age 50, 18 from 55, 24 from 58', 'measured', '',
  'Unemployment benefit (Arbeitslosengeld) pays 60% of net pay, 67% with a child (§ 149). After it ends, the means-tested basic income takes over.');

// ---------------- write ----------------
const columns = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const cell = v => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const keys = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source', 'locator', 'quality', 'method', 'note'];
const out = [columns.join(','), ...rows.map(r => keys.map(k => cell(r[k])).join(','))].join('\n') + '\n';
writeFileSync('data/facts/economy_countries.csv', out);
console.log(`${rows.length} facts, read ${READ}`);
await save();
