// Where people who lose formal jobs go in countries with much informal work, and what happens to informal pay when more of them enter.
// (1) Net changes in formal and informal employment in five downturns, from ILOSTAT's quarterly and yearly labour force survey series
//     (EMP_NIFL_SEX_NB informal employment, EMP_TEMP_SEX_AGE_NB all employment, 15+; formal = all - informal).
// (2) Brazil's trade liberalisation of the early 1990s: Dix-Carneiro and Kovak (2019), Table 5 and Table 6, and Ponczek and Ulyssea (2022).
// (3) Bosch and Maloney (2008) on the flows, and the India Forum (2022) on India's salaried workers in 2020-2021.
// Each quoted sentence is checked in the text. Writes data/effects/informal_absorption.csv and data/sources/informal_absorption.csv.
// RESUME=1 reuses data/raw/informal. Downloads are parsed, never executed. Needs pdftotext and zcat.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/informal/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const text = (url, file) => execFileSync('pdftotext', ['-q', fetchTo(url, file), '-']).toString().replace(/\s+/g, ' ');
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};

// ---- (1) downturns in the survey series
const ilo = (id) => {
  const file = fetchTo('https://rplumber.ilo.org/data/indicator/?id=' + id + '&type=code&format=.csv.gz&timefrom=1990', 'ilo_' + id + '.csv.gz');
  const [head, ...lines] = execFileSync('zcat', [file], { maxBuffer: 1 << 30 }).toString().split('\n');
  const cols = parseLine(head);
  const out = {};
  for (const line of lines.filter(Boolean)) {
    const r = Object.fromEntries(parseLine(line).map((v, i) => [cols[i], v]));
    if (r.sex === 'SEX_T' && (r.classif1 === undefined || r.classif1 === 'AGE_YTHADULT_YGE15')) {
      out[r.ref_area + '|' + r.source + '|' + r.time] = Number(r.obs_value);
    }
  }
  return out;
};
const informal = { ...ilo('EMP_NIFL_SEX_NB_Q'), ...ilo('EMP_NIFL_SEX_NB_A') };
const all = { ...ilo('EMP_TEMP_SEX_AGE_NB_Q'), ...ilo('EMP_TEMP_SEX_AGE_NB_A') };
const DOWNTURNS = [
  ['MEX', 'BA:463', '2008Q3', '2009Q2', 'Mexico, the 2009 recession'],
  ['BRA', 'BX:6355', '2015Q4', '2017Q1', 'Brazil, the 2015-2016 recession'],
  ['ZAF', 'BA:595', '2009Q2', '2010Q1', 'South Africa, the 2009 recession'],
  ['COL', 'BA:358', '2019Q4', '2020Q4', 'Colombia, 2020'],
  ['MEX', 'BA:463', '2019Q4', '2020Q4', 'Mexico, 2020'],
  ['IND', 'BA:14121', '2019', '2020', 'India, survey year 2020-21 against 2019-20'],
];
const episodes = DOWNTURNS.map(([iso, src, from, till, name]) => {
  const at = (m, t) => m[iso + '|' + src + '|' + t];
  const f = (t) => at(all, t) - at(informal, t);
  const dF = f(till) - f(from);
  const dI = at(informal, till) - at(informal, from);
  if (![dF, dI].every(Number.isFinite)) {
    throw new Error('no series for ' + name);
  }
  return { name, iso, from, till, dF: Math.round(dF), dI: Math.round(dI) };
});

// ---- (2) and (3) studies
const dck = text('https://www.andrew.cmu.edu/user/bkovak/DCK_Margins.pdf', 'dck_2019.pdf');
const DCK1 = must(dck, 'Dix-Carneiro and Kovak', 'by 2000 a region facing a 10 percentage point larger regional tariff reduction exhibited a 3.01 percentage point larger increase in the non-employed share');
const DCK2 = must(dck, 'Dix-Carneiro and Kovak', 'in the long run (1991 to 2010) non-employment does not respond, and informal employment strongly increases');
const DCK3 = must(dck, 'Dix-Carneiro and Kovak', 'a region facing a 10 percentage point larger tariff decline experienced a 4.33 percentage point larger proportional decline in earnings among informal workers. In contrast, by 2010, these effects have largely disappeared');
const DCK4 = must(dck, 'Dix-Carneiro and Kovak', 'transitions to informal employment often occurred following a lengthy spell of non-employment');
const layout = execFileSync('pdftotext', ['-q', '-layout', RAW + 'dck_2019.pdf', '-']).toString();
const t5 = layout.slice(layout.indexOf('Panel A: not-employed'), layout.indexOf('Panel B: informal') + 1200);
const coef = (panel) => [...t5.slice(t5.indexOf(panel)).split('\n')[1].matchAll(/−?[0-9]\.[0-9]{3}/g)].map((m) => Number(m[0].replace('−', '-')));
const [notEmp, inf] = [coef('Panel A: not-employed'), coef('Panel B: informal')];
if (notEmp[2] !== 0.301 || inf[2] !== 0.213 || inf[5] !== 0.528) {
  throw new Error('Table 5 reads differently: ' + notEmp + ' / ' + inf);
}
const medium = inf[2] / (inf[2] + notEmp[2]);
const long = inf[5] / (inf[5] + Math.max(0, notEmp[5]));
const pu = text('https://discovery.ucl.ac.uk/10130712/1/ueab052.pdf', 'ponczek_ulyssea_2022.pdf');
const PU1 = must(pu, 'Ponczek and Ulyssea', 'a region with very low enforcement capacity (90th percentile of the distance distribution) would experience an increase of 10 percentage points on informality, but nearly zero effects on non-employment');
const PU2 = must(pu, 'Ponczek and Ulyssea', 'a region with high enforcement capacity (10th percentile of the distance distribution) would experience a 3 percentage points increase in informality but a much stronger increase in non-employment, of 3.9 percentage points');
const bm = text('https://docs.iza.org/dp3514.pdf', 'bosch_maloney_2008.pdf');
const BM1 = must(bm, 'Bosch and Maloney', 'flows from formality into informality are not countercyclical, but, if anything, pro-cyclical');
const BM2 = must(bm, 'Bosch and Maloney', 'the share of formal employment is countercyclical because of the difficulty of finding formal jobs from inactivity, unemployment and other informal jobs during recessions rather than because of increased separation from formal jobs');
const ind = text('https://theindiaforum.in/sites/default/files/article_pdf/2022/01/07/954-1641533407.pdf', 'india_forum_2022.pdf');
const IN1 = must(ind, 'India Forum', 'A year and a half later, only 48% of these permanent salaried workers were able to retain or come back to the same kind of employment. The rest continued in informal work (largely men) or left the workforce (largely women).');

const k = (n) => (n >= 0 ? '+' : '') + (n / 1000).toFixed(2) + ' million';
const ep = episodes.map((e) => e.name + ' (' + e.from + ' to ' + e.till + '): formal ' + k(e.dF) + ', informal ' + k(e.dI)).join('; ');
// Informal earnings per informal worker: Table 4 puts the informal share of the working-age population at 0.418 in 1991.
const crowding = -0.433 / (inf[2] / 0.418);
const r2 = (x) => Number(x.toFixed(2));

const effects = [
  ['informal_absorption_share', 'formal_job_loss', 'informal_employment', 'share', 0.4, 0, 1, 'share of the people who lost formal jobs who work informally some years later; the rest are out of work', 60, 'WLD',
    'dix_carneiro_kovak_2019|ponczek_ulyssea_2022|bosch_maloney_2008|ilostat_informal',
    'Dix-Carneiro and Kovak (2019), Brazil, Table 5 col. 3 and 6: by 2000 informal ' + inf[2] + ' and not employed ' + notEmp[2] + ' per point of regional tariff cut, so ' + r2(medium) + ' of the loss went to informal work; by 2010 ' + inf[5] + ' and ' + notEmp[5] + ', so ' + r2(long) + '. "' + DCK1 + '"; "' + DCK2 + '"; "' + DCK4 + '". Ponczek and Ulyssea (2022): "' + PU1 + '"; "' + PU2 + '" (0.43). Bosch and Maloney (2008), Brazil and Mexico: "' + BM1 + '"; "' + BM2 + '". ILOSTAT, net changes: ' + ep + '.',
    'low',
    'Default 0.4 after about five years, as in Brazil in the 1990s and in its regions with strict labour inspection. Within the first year it is near 0 where the informal sector shrinks too (Brazil 2015-2017, South Africa 2009, Colombia and Mexico 2020); near 1 where inspection is weak or after 20 years. That 85% of lost jobs end in informal work at once is not what the evidence shows: in downturns fewer formal workers move to informal work, not more, and the informal share grows because new and jobless people cannot find formal jobs. India 2020: "' + IN1 + '" The split between informal work and leaving was not published.'],
  ['informal_pay_crowding', 'informal_employment', 'informal_earnings', 'elasticity', -0.5, 0, r2(crowding), 'per cent change of informal earnings per per cent more informal workers outside farming, for some years, fading to nothing (lag_months: the mean time over which it fades)', 60, 'WLD',
    'dix_carneiro_kovak_2019',
    'Dix-Carneiro and Kovak (2019), Brazil, Table 6 panel E col. 1: "' + DCK3 + '"; with Table 5 (informal share of the working-age population +' + inf[2] + ' points per point of tariff cut, on 0.418 in 1991, Table 4)',
    'low',
    'High ' + r2(crowding) + ', the study itself, is an upper bound: regions hit harder also lost demand, so not all of the fall comes from more people competing for informal work. The tariffs were cut from 1990 to 1995; the fall was there in 2000 and had gone by 2010, while informal work was still larger. So it lasts about 5 to 10 years and is gone after 15 to 20: a mean time of 60 months to fade leaves about 5% after 15 years. Default -0.5 halfway, low 0 as in 2010 (the lead, 2026-12-30). Per 1% of the pool, so a larger pool already thins it; nothing shows the elasticity itself changes with the size of the pool. Meant for informal work outside farming (informal_share_nonfarm), where laid-off city workers go.'],
];
const SOURCES = [
  ['dix_carneiro_kovak_2019', 'Margins of labor market adjustment to trade. R. Dix-Carneiro and B. K. Kovak, Journal of International Economics 117 (2019) 125-142 (author copy)', 'Carnegie Mellon University (author page)', 'https://www.andrew.cmu.edu/user/bkovak/DCK_Margins.pdf', 'quoted for findings; the authors and the publisher keep all rights'],
  ['ponczek_ulyssea_2022', 'Enforcement of labour regulation and the labour market effects of trade: evidence from Brazil. V. Ponczek and G. Ulyssea, The Economic Journal 132 (2022) 361-390', 'UCL Discovery (author copy)', 'https://discovery.ucl.ac.uk/10130712/1/ueab052.pdf', 'quoted for findings; the authors and the publisher keep all rights'],
  ['bosch_maloney_2008', 'Cyclical movements in unemployment and informality in developing countries. M. Bosch and W. Maloney, IZA Discussion Paper 3514 (2008)', 'IZA Institute of Labor Economics', 'https://docs.iza.org/dp3514.pdf', 'quoted for findings; the authors keep all rights'],
  ['india_forum_2022', 'Covid-19 and the informalisation of India\'s salaried workers. The India Forum, January 2022 (CMIE-CPHS)', 'The India Forum', 'https://theindiaforum.in/sites/default/files/article_pdf/2022/01/07/954-1641533407.pdf', 'quoted for findings; the authors keep all rights'],
  ['ilostat_informal', 'Informal employment (EMP_NIFL_SEX_NB) and employment (EMP_TEMP_SEX_AGE_NB), quarterly and annual, labour force surveys', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
];
const csv = (header, list) => header + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/informal_absorption.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/sources/informal_absorption.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
console.log('medium', r2(medium), 'long', r2(long), 'crowding', r2(crowding));
console.log(ep);
await save();
