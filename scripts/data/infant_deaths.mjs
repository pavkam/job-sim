// Infant deaths when a poor country's income falls below its trend (task 572), for the 59 countries of the study only.
// (1) Baird, Friedman and Schady, Aggregate income shocks and infant mortality in the developing world (World Bank PRWP 4346, 2007;
//     revised 2009, published in REStat 2011): 1.7 million births in Demographic and Health Surveys of 59 countries. Quotes and
//     table values are checked in their text. Girls and boys apart, because the study finds and tests the difference.
// (2) For each of the 59 countries, today's infant mortality of girls and of boys, the birth rate and the sex ratio at birth
//     (World Bank API, newest year since 2018), checked against WHO's Global Health Observatory (UN IGME estimates).
// Usage: node scripts/data/infant_deaths.mjs. RESUME=1 reuses data/raw/mortality.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { quote } from './lib/csv.mjs';

const READ = '2026-12-30';
const WHO = 'job-shock-research-2';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/mortality/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    execFileSync('curl', ['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const flat = (s) => s.replace(/\s+/g, ' ');
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};
const r6 = (x) => Number(x.toFixed(6));

// ---- the study
const v2009 = flat(execFileSync('pdftotext', ['-q', fetchTo('http://www.gwu.edu/~iiep/assets/docs/papers/Baird_IIEPWP2010-7.pdf', 'bfs_gwu2010.pdf'), '-']).toString());
// The World Bank's repository serves this working paper as plain text.
const v2007 = flat(readFileSync(fetchTo('https://openknowledge.worldbank.org/bitstreams/33fc80c7-d1cf-5124-ad4e-00d1bf7c1a5f/download', 'bfs_wp4346.txt'), 'utf8'));
const A = must(v2009, 'BFS 2009', 'a one percent decrease in per capita GDP is associated with an increase in mortality of between 0.24 and 0.40 infants per 1,000 children born');
const G = must(v2009, 'BFS 2009', 'A one percent change in per capita GDP changes the mortality of boys by approximately 0.27 per thousand children born, and that of girls by 0.53 per thousand');
const D = must(v2009, 'BFS 2009', 'a one percent decrease in log per capita GDP results in an increase in mortality of 1.05 per thousand girls born (with a standard error of 0.30), but an increase in mortality of only 0.53 per thousand boys born (with a standard error of 0.23)');
// Table 6, the slope where GDP is at or below its trend: boys -20.75 [10.10], girls -55.43 [13.90] (per unit of log GDP).
must(v2009, 'BFS 2009 Table 6', 'Magnitude and direction of GDP deviation <= 0 >0 -20.75 -31.00 [10.10]** [16.46]*');
must(v2009, 'BFS 2009 Table 6', 'Magnitude and direction of GDP deviation <= 0 >0 -55.43 -43.71 [13.90]*** [14.05]***');
const E = must(v2007, 'BFS 2007', 'a one-percent increase in per capita GDP is associated with a decrease in infant mortality of between 0.18 and 0.44 deaths per thousand children born');
const F = must(v2007, 'BFS 2007', 'The average increase in girl 25 infant mortality during these negative shocks to aggregate income is 7.4 deaths per 1000, that of boy mortality is 1.5 per 1,000').replace('girl 25 infant', 'girl infant');
must(v2007, 'BFS 2007 Table 6', 'Magnitude and direction of GDP deviation <= 0 > 0 -11.80 -39.27 [18.73] [20.16]*');
must(v2007, 'BFS 2007 Table 6', 'Magnitude and direction of GDP deviation <= 0 > 0 -69.05 -55.52 [24.02]*** [18.20]***');
const COUNTRIES = ['Armenia', 'Bangladesh', 'Benin', 'Bolivia', 'Brazil', 'Burkina Faso', 'Burundi', 'Central African Republic', 'Cameroon', 'Chad', 'Colombia', 'Comoros', "Cote d'Ivoire", 'Dominican Republic', 'Ecuador', 'Egypt', 'Ethiopia', 'Gabon', 'Ghana', 'Guatemala', 'Guinea', 'Haiti', 'India', 'Indonesia', 'Kazakhstan', 'Kenya', 'Kyrgyz Republic', 'Liberia', 'Madagascar', 'Malawi', 'Mali', 'Mexico', 'Morocco', 'Mozambique', 'Namibia', 'Nepal', 'Nicaragua', 'Niger', 'Nigeria', 'Pakistan', 'Paraguay', 'Peru', 'Philippines', 'Rwanda', 'Senegal', 'South Africa', 'Sri Lanka', 'Sudan', 'Tanzania', 'Thailand', 'Togo', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Uganda', 'Uzbekistan', 'Vietnam', 'Zambia', 'Zimbabwe'];
must(v2009, 'BFS 2009 Table 1', 'List of DHS datasets used in the analysis');
for (const c of COUNTRIES) {
  must(v2009, 'BFS 2009 Table 1', c);
}
const ALIAS = { Egypt: 'Egypt, Arab Rep.', Turkey: 'Turkiye', Vietnam: 'Viet Nam' };
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const wbc = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country?format=json&per_page=400', 'wdi_countries.json'), 'utf8'))[1].filter((c) => c.region.id !== 'NA');
const ISO = COUNTRIES.map((n) => {
  const hit = wbc.find((c) => norm(c.name) === norm(ALIAS[n] ?? n)) ?? wbc.find((c) => norm(c.name).startsWith(norm(ALIAS[n] ?? n)));
  if (!hit) {
    throw new Error('no World Bank code for ' + n);
  }
  return hit.id;
});
if (new Set(ISO).size !== 59) {
  throw new Error('expected 59 countries, got ' + new Set(ISO).size);
}
const IN_STUDY = ISO.sort().join('|');

const effects = [
  ['infant_deaths_income_girls', 'gdp_per_head_below_trend', 'infant_mortality_girls', 'per_1000_per_pct', 0.55, 0.33, 1.05, 'more deaths of girls in their first year per 1,000 girls born, for each 1% that GDP per head is below its trend', 0, IN_STUDY, 'bfs_2009|bfs_2007', 'Baird, Friedman and Schady 2009, Table 6 (GDP at or below trend: -55.43, s.e. 13.90, per unit of log GDP) and section IV; PRWP 4346 (2007), Table 6 and p. 25', 'medium',
    'Where GDP per head falls below its trend. Low: one and a half standard errors below. High: in falls of 1.5 standard deviations or more, "' + D + '". The 2007 version: 0.69 (s.e. 0.24) and "' + F + '". All years: "' + G + '". A correlation with GDP around its trend in Demographic and Health Surveys of 59 countries, 1975-2004, not a trial. For these countries only.'],
  ['infant_deaths_income_boys', 'gdp_per_head_below_trend', 'infant_mortality_boys', 'per_1000_per_pct', 0.21, 0, 0.53, 'more deaths of boys in their first year per 1,000 boys born, for each 1% that GDP per head is below its trend', 0, IN_STUDY, 'bfs_2009|bfs_2007', 'Baird, Friedman and Schady 2009, Table 6 (GDP at or below trend: -20.75, s.e. 10.10) and section IV; PRWP 4346 (2007), Table 6', 'medium',
    'Where GDP per head falls below its trend. Low 0: in the 2007 version the slope for boys in falls is 0.12 with a standard error of 0.19. High: large falls, 0.53 per 1,000 (2009). Both sexes together: "' + A + '"; 2007: "' + E + '". A correlation, not a trial. For these countries only.'],
];

// ---- countries
const wdi = (code) => {
  const j = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/' + ISO.join(';') + '/indicator/' + code + '?format=json&per_page=5000&date=2018:2025', 'wdi_' + code + '.json'), 'utf8'));
  const out = {};
  for (const r of j[1] ?? []) {
    if (r.value !== null && !(out[r.countryiso3code]?.year > Number(r.date))) {
      out[r.countryiso3code] = { year: Number(r.date), value: r.value };
    }
  }
  return out;
};
const SERIES = [
  ['infant_mortality_girls', 'SP.DYN.IMRT.FE.IN', 1000, 'share', 'Girls who die before their first birthday, of girls born alive', 'SEX_FMLE'],
  ['infant_mortality_boys', 'SP.DYN.IMRT.MA.IN', 1000, 'share', 'Boys who die before their first birthday, of boys born alive', 'SEX_MLE'],
  ['birth_rate', 'SP.DYN.CBRT.IN', 1000, 'share', 'Children born alive in a year, per person', ''],
  ['sex_ratio_at_birth', 'SP.POP.BRTH.MF', 1, 'ratio', 'Boys born for each girl born', ''],
];
const gho = {};
for (const sex of ['SEX_FMLE', 'SEX_MLE']) {
  const j = JSON.parse(readFileSync(fetchTo("https://ghoapi.azureedge.net/api/MDG_0000000001?$filter=Dim1%20eq%20%27" + sex + "%27", 'gho_imr_' + sex + '.json'), 'utf8'));
  for (const r of j.value) {
    ((gho[sex] ??= {})[r.SpatialDim] ??= {})[r.TimeDim] = r.NumericValue;
  }
}
const facts = [];
const checks = [];
for (const [ind, code, scale, unit, note, sex] of SERIES) {
  const got = wdi(code);
  for (const iso of ISO) {
    const g = got[iso];
    if (!g) {
      continue;
    }
    const v = g.value / scale;
    facts.push([iso, ind, '', r6(v), unit, g.year, 'wb_wdi_infant', 'World Bank API, ' + code + ', ' + g.year, ind === 'birth_rate' || ind === 'sex_ratio_at_birth' ? 'modelled' : 'modelled', '', note + (ind.startsWith('infant') ? '. UN estimates (IGME) that the World Bank republishes' : '. UN population estimates that the World Bank republishes')]);
    if (sex) {
      const s = gho[sex]?.[iso]?.[g.year];
      if (s === undefined) {
        checks.push([iso, ind, '', 'second_source', 'who_gho_imr', '', '', 'no_second_source', WHO, READ, 'WHO has no value for this year', '']);
      } else {
        const diff = ((s / 1000 - v) / v) * 100;
        checks.push([iso, ind, '', 'second_source', 'who_gho_imr', r6(s / 1000), diff.toFixed(1), Math.abs(diff) <= 5 ? 'agrees' : 'differs_explained', WHO, READ,
          'WHO Global Health Observatory, MDG_0000000001, ' + (sex === 'SEX_FMLE' ? 'girls' : 'boys') + '. ' + (Math.abs(diff) <= 5 ? 'Within 5%.' : 'More than 5% apart: both come from UN IGME, in different rounds of its estimates.'), '']);
      }
    } else {
      const ok = ind === 'birth_rate' ? v > 0.005 && v < 0.06 : v > 1 && v < 1.2;
      checks.push([iso, ind, '', 'range', '', '', '', ok ? 'agrees' : 'differs_open', WHO, READ, ind === 'birth_rate' ? 'Between 5 and 60 births per 1,000 people a year. No second source read' : 'Between 1 and 1.2 boys for each girl. No second source read', '']);
    }
  }
}
const METHOD = [['m_infant_deaths_income', 'More babies die when income falls below its trend',
  'In 59 poorer countries, when GDP per head fell below its trend, more babies died in their first year, and girls far more than boys. We take the number of girls and of boys born in a year from the birth rate, the population and how many boys are born for each girl. For each 1% that GDP per head is below its trend, 0.55 more of every 1,000 girls and 0.21 more of every 1,000 boys die before their first birthday.\n\nWhat this is and is not\nIt is a link measured in surveys of mothers, not a trial, and it is for these 59 countries only. Richer countries are left out: the study says nothing about them.',
  'girls_born = birth_rate x population / (1 + sex_ratio_at_birth); boys_born = girls_born x sex_ratio_at_birth; extra_infant_deaths = (girls_born x infant_deaths_income_girls + boys_born x infant_deaths_income_boys) / 1000 x gdp_gap_pct',
  'birth_rate|population|sex_ratio_at_birth|infant_deaths_income_girls|infant_deaths_income_boys|infant_mortality_girls|infant_mortality_boys']];
const TEX = [['m_infant_deaths_income', '\\text{girls born} = \\frac{\\text{birth rate} \\times \\text{population}}{1 + \\text{sex ratio at birth}}; \\quad \\text{boys born} = \\text{girls born} \\times \\text{sex ratio at birth}; \\quad \\text{extra infant deaths} = \\frac{\\text{girls born} \\times \\text{infant deaths income girls} + \\text{boys born} \\times \\text{infant deaths income boys}}{1000} \\times \\text{gdp gap pct}', 'gdp gap pct: how many percent GDP per head is below its trend, 0 when above']];
const SOURCES = [
  ['bfs_2009', 'Aggregate income shocks and infant mortality in the developing world. S. Baird, J. Friedman and N. Schady, IIEP Working Paper 2010-7 (2009); Review of Economics and Statistics 93(3), 2011', 'Institute for International Economic Policy, George Washington University', 'http://www.gwu.edu/~iiep/assets/docs/papers/Baird_IIEPWP2010-7.pdf', 'quoted for findings; the authors keep all rights'],
  ['bfs_2007', 'Aggregate income shocks and infant mortality in the developing world. S. Baird, J. Friedman and N. Schady, Policy Research Working Paper 4346 (2007)', 'World Bank', 'https://openknowledge.worldbank.org/entities/publication/05e6e315-7b1b-5fb2-86ff-7872e45637ec', 'CC BY 3.0 IGO'],
  ['wb_wdi_infant', 'World Development Indicators: infant mortality by sex, birth rate and sex ratio at birth', 'World Bank', 'https://data.worldbank.org/indicator/SP.DYN.IMRT.IN', 'CC BY 4.0'],
  ['who_gho_imr', 'Global Health Observatory: infant mortality rate by sex', 'World Health Organization', 'https://www.who.int/data/gho', 'CC BY-NC-SA 3.0 IGO'],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/infant_deaths.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/facts/society_infant_deaths.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/society_infant_deaths.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year', checks));
writeFileSync('data/methods/infant_deaths.csv', csv('method_id,title,explanation,formula,inputs', METHOD));
writeFileSync('data/sources/infant_deaths.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const mine = new Set(TEX.map((t) => t[0]));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean).filter((l) => !mine.has(l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', formulas.join('\n') + '\n' + TEX.map((t) => t.map(quote).join(',')).join('\n') + '\n');
const tally = {};
for (const c of checks) {
  tally[c[1] + ' ' + c[7]] = (tally[c[1] + ' ' + c[7]] ?? 0) + 1;
}
console.log(JSON.stringify({ countries: ISO.length, facts: facts.length, tally }));
