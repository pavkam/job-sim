/**
 * Spans of the studies behind the effects that drive a run: from which value to which value of its input each study saw.
 * Where a study names its country and years, the span of the input is read from a public series over those years.
 * Where nothing is stated, low and high stay empty and the note says so. Our own fits write their spans in their own
 * scripts (labour_spending.mjs, labour_worry.mjs).
 * Writes data/spans/literature.csv. Run: node scripts/data/labour_spans.mjs  (RESUME=1 reuses data/raw/spans/)
 */
import { mkdir } from 'node:fs/promises';
import { fetchOpen } from './lib/download.mjs';
import { existsSync, readFile, save, writeFile } from './lib/tables.mjs';

const RAW = 'data/raw/spans';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';

async function download(name, url) {
  const file = RAW + '/' + name;
  if (!(process.env.RESUME && existsSync(file))) {
    const res = await fetchOpen(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) {
      throw new Error(url + ': ' + res.status);
    }
    await writeFile(file, await res.text());
  }
  return readFile(file, 'utf8');
}

await mkdir(RAW, { recursive: true });
// OECD monthly unemployment rate, United States
const oecd = await download('oecd_une_usa.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.TPS,DSD_LFS@DF_IALFS_UNE_M,1.0/USA.UNE_LF_M...Y._T.Y_GE15..M?startPeriod=1960-01&endPeriod=2019-12&format=csvfilewithlabels');
const lines = oecd.trim().split(/\r?\n/);
const head = lines[0].split(',');
const [TIME, VALUE] = [head.indexOf('TIME_PERIOD'), head.indexOf('OBS_VALUE')];
const usMonths = new Map();
for (const line of lines.slice(1)) {
  const c = line.split(',');
  // Labels may hold commas only in fields after the ones we read
  usMonths.set(c[TIME], Number(c[VALUE]));
}
if (usMonths.size < 600) {
  throw new Error('OECD: only ' + usMonths.size + ' months');
}
const us = (from, to) => {
  const v = [...usMonths].filter(([t]) => t >= from && t <= to).map(([, x]) => x);
  return [Math.min(...v) / 100, Math.max(...v) / 100];
};
// World Bank WDI
async function wdi(code, iso, from, to) {
  const json = JSON.parse(await download('wdi_' + code + '_' + iso + '.json', 'https://api.worldbank.org/v2/country/' + iso + '/indicator/' + code + '?format=json&per_page=200&date=' + from + ':' + to));
  const v = (json[1] ?? []).filter((r) => r.value !== null).map((r) => r.value);
  if (v.length < to - from + 1) {
    throw new Error(code + ' ' + iso + ': ' + v.length + ' years');
  }
  return [Math.min(...v) / 100, Math.max(...v) / 100];
}

const OECD = 'oecd_ialfs_une_m';
const OECD_AT = (from, to) => 'OECD DSD_LFS@DF_IALFS_UNE_M, USA, monthly unemployment rate, seasonally adjusted, ' + from + ' to ' + to;
const NONE = ['', ''];
const ours = (id, input) => [id, input, ...NONE, 'share', 'team_model', 'Not stated: a rule of ours (docs/MODEL.md), not measured', 'No study measured this effect, so there is no span; the effect itself says how it was set.'];
const [css, gruber, ganong, dvw, gerardi] = [us('1966-01', '2015-12'), us('1968-01', '1987-12'), us('2014-01', '2016-06'), us('1974-01', '2008-12'), us('2009-01', '2011-12')];
const brazil = await wdi('SL.UEM.TOTL.ZS', 'BRA', 2009, 2017);
const usPrices = await wdi('FP.CPI.TOTL.ZG', 'USA', 1987, 1992);
const r3 = (v) => Math.round(v * 1000) / 1000;
const SPANS = [
  ['precautionary_saving', 'unemployment_rate', ...css, 'share', 'carroll_slacalek_sommer_2019|' + OECD, 'Carroll, Slacalek and Sommer (NBER w26131), PDF p. 3, Figure 1 notes: US saving rate 1966q1-2015q4; the span is ' + OECD_AT('1966-01', '2015-12'), 'US unemployment over the years the study fits. The study reads expected unemployment from the Michigan survey, which moves with it.'],
  ['consumption_drop_benefits', 'unemployment_rate', ...gruber, 'share', 'gruber_1994|' + OECD, 'Gruber (NBER w4750) abstract: food spending 1968-1987 in the PSID; the span is ' + OECD_AT('1968-01', '1987-12'), 'US unemployment over the years of the study. The span of benefit levels (replacement rates) is not stated in the abstract.'],
  ['consumption_drop_no_income', 'unemployment_rate', ...gruber, 'share', 'gruber_1994|' + OECD, 'Gruber (NBER w4750) abstract: PSID 1968-1987; the span is ' + OECD_AT('1968-01', '1987-12'), 'As consumption_drop_benefits.'],
  ['consumption_drop_per_replacement', 'benefit_replacement', ...NONE, 'share', 'gruber_1994', 'Not stated in the abstract of NBER w4750', 'The range of replacement rates the study saw is not in what we read.'],
  ['consumption_drop_job_loss', 'unemployment_rate', ...ganong, 'share', 'ganong_noel_2019|' + OECD, 'Ganong and Noel (2019 working paper), PDF p. 3: 182,000 households with benefits paid into a Chase account in 20 US states, January 2014 to June 2016; the span is ' + OECD_AT('2014-01', '2016-06'), 'A time of falling US unemployment; how spending drops in a deep slump is outside it.'],
  ['consumption_drop_benefits_end', 'unemployment_rate', ...ganong, 'share', 'ganong_noel_2019|' + OECD, 'As consumption_drop_job_loss', 'As consumption_drop_job_loss.'],
  ['consumption_drop_high_earners', 'unemployment_rate', ...ganong, 'share', 'ganong_noel_2019|' + OECD, 'As consumption_drop_job_loss', 'As consumption_drop_job_loss.'],
  ['lasting_pay_loss', 'unemployment_rate', ...dvw, 'share', 'davis_vonwachter_2011|' + OECD, 'Davis and von Wachter (BPEA 2011) abstract: Social Security records 1974-2008, losses for layoffs below 6% and above 8% unemployment; the span is ' + OECD_AT('1974-01', '2008-12'), 'US unemployment over the years of the study; the other studies of this effect (California, Canada) are not counted here.'],
  ['lasting_pay_loss_high_unemployment', 'unemployment_rate', 0.08, dvw[1], 'share', 'davis_vonwachter_2011|' + OECD, 'Davis and von Wachter (BPEA 2011) abstract: "when the unemployment rate exceeds 8 percent"; the top is the highest month in ' + OECD_AT('1974-01', '2008-12'), 'Layoffs at unemployment above 8%, up to the highest US unemployment of 1974-2008.'],
  ['mortgage_default_unemployment', 'unemployment_rate', ...gerardi, 'share', 'gerardi_2017|' + OECD, 'Gerardi et al. (Boston Fed WP 15-13), PDF p. 40, Table 1: PSID 2009-2011; the span is ' + OECD_AT('2009-01', '2011-12'), 'Years of high US unemployment after the housing crash.'],
  ['crime_entry', 'unemployment_rate', ...brazil, 'share', 'britto_2022|wb_wdi_2', 'Britto, Pinotti and Sampaio (IZA DP 13280), PDF p. 3: all male workers in Brazil, 2009-2017; the span is World Bank SL.UEM.TOTL.ZS (ILO modelled), Brazil, 2009 to 2017', 'Brazilian unemployment over the years of the study.'],
  ['crime_entry_duration', 'unemployment_rate', ...brazil, 'share', 'britto_2022|wb_wdi_2', 'As crime_entry', 'As crime_entry.'],
  ['crime_benefit_offset', 'unemployment_rate', ...brazil, 'share', 'britto_2022|wb_wdi_2', 'As crime_entry', 'As crime_entry.'],
  ['crime_violent_unemployment', 'unemployment_change', ...NONE, 'share', 'stuckler_2009', 'Stuckler et al. (Lancet 2009) abstract: 26 EU countries, 1970-2007; it also reports rises of unemployment of more than 3%', 'The span of yearly rises is not stated; rises of more than 3 points were in the sample.'],
  ['unrest_output', 'unrest_event', ...NONE, 'share', 'hadzi_vaskov_2021', 'Hadzi-Vaskov, Pienknagura and Ricci (IMF WP 21/135) abstract', 'Countries and years are not stated in the abstract; the event is a large change in an index built from news reports.'],
  ['company_default_output', 'gdp_change', '', -0.02, 'share', 'wb_npl_gdp|jacobson_linde_roszbach_2011', 'As its effect: 42 slumps from 2000 to 2019 in which real GDP fell at least 2%; Jacobson, Lindé and Roszbach abstract: every Swedish company, 1990-2009', 'Only falls of real GDP of 2% and more; the deepest fall in the sample is not stated in the effect.'],
  ['rate_rule_inflation', 'inflation', r3(usPrices[0]), r3(usPrices[1]), 'share', 'taylor_1993|wb_wdi_2', 'Taylor (1993), PDF p. 8, Figure 1: the rule against the federal funds rate, 1987-1992; the span is World Bank FP.CPI.TOTL.ZG, USA, 1987 to 1992', 'Taylor fitted the rule to a few years of low US inflation; it is a rule of thumb, not an estimate for high inflation.'],
  ['wage_curve', 'local_unemployment_rate', ...NONE, 'share', 'blanchflower_oswald_2005', 'Not stated in the abstract: regions of more than 40 countries', 'The range of regional unemployment is not given as one number.'],
  ['unrest_base', 'protest_events', ...NONE, 'share', 'team_model', 'Not stated: a rule of ours (docs/MODEL.md), not measured', 'No study measured this effect, so there is no span; the effect itself says how it was set.'],
];
for (const [id, input] of [['unrest_unemployment', 'unemployment_rate'], ['unrest_inequality', 'gini'], ['crime_involvement', 'theft_rate'], ['crime_property_unemployment', 'unemployment_rate'], ['loan_default_unemployment', 'unemployment_rate'], ['house_price_unemployment', 'unemployment_rate'], ['shortage_inflation', 'demand_not_met'], ['resentment_pay', 'pay']]) {
  SPANS.push(ours(id, input));
}
const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';
const round = (v) => (typeof v === 'number' ? r3(v) : v);
await mkdir('data/spans', { recursive: true });
await writeFile('data/spans/literature.csv', 'effect_id,input,low,high,unit,source_ids,locator,note\n' + SPANS.map((s) => s.map((v, i) => ([6, 7].includes(i) ? q(v) : round(v))).join(',')).join('\n') + '\n');
console.log(SPANS.length + ' spans');
for (const s of SPANS) {
  console.log(s[0] + ' ' + s[1] + ' ' + round(s[2]) + ' to ' + round(s[3]));
}
await save();
