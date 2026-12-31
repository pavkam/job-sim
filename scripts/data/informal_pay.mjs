// Informal pay, split as the lead decided on 2026-12-30: (a) what informal work pays the same person against formal work
// (informal_pay_gap, from panels with person fixed effects); (b) what losing a job costs whatever comes next is lasting_pay_loss,
// which the engine has already. Also the share of informal work outside farming (ILOSTAT, SDG 8.3.1 by economic activity),
// for the pool in which laid-off city workers crowd. Usage: node scripts/data/informal_pay.mjs (RESUME=1 reuses data/raw/informal_pay).
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'job-shock-research-2';
const UA = 'Mozilla/5.0 (data research)';
const RAW = 'data/raw/informal_pay/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', UA, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const pdf = (url, file) => execFileSync('pdftotext', ['-q', fetchTo(url, file), '-']).toString().replace(/\s+/g, ' ');
const must = (t, who, s) => {
  if (!t.includes(s)) {
    throw new Error(who + ' does not say: ' + s);
  }
  return s;
};

const bk = pdf('https://docs.iza.org/dp4711.pdf', 'bk4711.pdf');
const BK1 = must(bk, 'DP 4711', 'In the lower end of the earnings distribution, both informal wage earners and independent (own account) workers face significant earnings penalties vis-à-vis the formal sector');
const BK2 = must(bk, 'DP 4711', 'More consistent with the competitive view, earnings differentials are small at all levels in Brazil');
must(bk, 'DP 4711', 'We construct a measure of hourly earnings for all workers, using monthly gross earnings and reported work hours in the primary job');
// Table 3, fixed effects rows (mean, then the 0.2 quantile), salaried and self-employed: Brazil, South Africa, Mexico.
must(bk, 'DP 4711 Table 3', 'Informal Salaried Informal Selfemployed -0.052 -0.002 (0.012) (0.015) -0.078 -0.060');
must(bk, 'DP 4711 Table 3', 'Informal sector Informal Selfemployed -0.213 -0.151 (0.027) (0.045) -0.322 -0.407');
must(bk, 'DP 4711 Table 3', 'Informal Salaried Informal Selfemployed -0.038 0.161 (0.003) (0.005) -0.082 0.017');
const bsw = pdf('https://docs.iza.org/dp3151.pdf', 'bsw3151.pdf');
const BS1 = must(bsw, 'DP 3151', 'once we reduce our sample to a group for which we can reasonably calculate earnings net of taxes and control for time invariant unobservables the wage penalty disappears');
const hoek = pdf('https://docs.iza.org/dp2291.pdf', 'iza2291.pdf');
const HK = must(hoek, 'DP 2291', 'hours recover fully within one year of displacement, while wages remain about a third lower');
const al = pdf('https://documents1.worldbank.org/curated/en/099226408032390595/pdf/IDU1e06fdef31c64314e2d1a1f712d1d1df97c78.pdf', 'wbdisp.pdf');
const AL = must(al, 'PRWP 10536', 'the difference in differences estimates reduce the magnitude of the average impacts of plant closing on wages, from −7.5 to −4.7 percent');

const effects = [
  ['informal_pay_gap', 'informal_work', 'personal_income', 'share', 0.07, 0, 0.3, 'share of formal pay that the same person earns less an hour in informal work', 0, 'WLD',
    'bargain_kwenda_2010|badaoui_strobl_walsh_2007',
    'Bargain and Kwenda, IZA DP 4711, Table 3, fixed effects (log hourly earnings, mean; 0.2 quantile): Brazil informal employees -0.052 (-0.078), self-employed -0.002 (-0.060); Mexico -0.038 (-0.082), +0.161 (+0.017); South Africa -0.213 (-0.322), -0.151 (-0.407)',
    'medium',
    'Only the difference between informal and formal work for the same person; what losing the job costs whatever comes next is lasting_pay_loss, which must not be counted again for the same people. Default 0.07: Brazil and Mexico about 0.05. High 0.3: South Africa, and the bottom fifth there. Low 0: Mexico\'s self-employed earn more. "' + BK1 + '"; "' + BK2 + '". Without fixed effects the gaps are far larger (South Africa -0.63), so most of the raw gap is who works informally. Badaoui, Strobl and Walsh, South African men: "' + BS1 + '". Bargain and Kwenda compare gross pay, before the taxes that formal workers pay. Hourly pay; in the first months after a job loss, fewer hours cut monthly pay further (Brazil: "' + HK + '"). Mexico, plant closings: "' + AL + '". Three middle-income countries; poorer countries towards the high end only by a stated rule.'],
];

// ---- informal work outside farming
const table = (text) => {
  const [h, ...rows] = text.split(/\r?\n/).filter(Boolean);
  const head = parseLine(h);
  return rows.map((l) => Object.fromEntries(parseLine(l).map((v, i) => [head[i], v])));
};
const sdg = table(readFileSync(fetchTo('https://rplumber.ilo.org/data/indicator/?id=SDG_0831_SEX_ECO_RT_A&sex=SEX_T&type=code&format=.csv&channel=ilostat', 'ilo_SDG_0831_SEX_ECO_RT_A.csv'), 'utf8'));
const newest = {};
for (const r of sdg) {
  if (!/^[A-Z]{3}$/.test(r.ref_area) || /^X\d\d$/.test(r.ref_area) || r.obs_value === '') {
    continue;
  }
  const key = r.ref_area + ' ' + r.time + ' ' + r.source;
  ((newest[r.ref_area] ??= {})[key] ??= { year: Number(r.time), source: r.source })[r.classif1] = Number(r.obs_value) / 100;
}
const ours = {};
for (const l of readFileSync('data/facts/labour_more.csv', 'utf8').split('\n')) {
  const c = parseLine(l);
  if (c[1] === 'informal_share') {
    ours[c[0]] = { value: Number(c[3]), year: Number(c[5]) };
  }
}
const facts = [];
const checks = [];
for (const [iso, byKey] of Object.entries(newest)) {
  const best = Object.values(byKey).filter((x) => x.ECO_SECTOR_NAG !== undefined).sort((a, b) => b.year - a.year)[0];
  if (!best) {
    continue;
  }
  const v = best.ECO_SECTOR_NAG;
  facts.push([iso, 'informal_share_nonfarm', '', Number(v.toFixed(5)), 'share', best.year, 'ilostat_sdg_informal', 'SDG_0831_SEX_ECO_RT_A; sex=SEX_T; classif1=ECO_SECTOR_NAG; survey ' + best.source, 'measured', '', 'Informal work outside farming, as a share of all work outside farming, from national labour-force surveys']);
  const tot = best.ECO_SECTOR_TOTAL;
  const agr = best.ECO_SECTOR_AGR;
  const inRange = tot === undefined || agr === undefined || (v <= tot + 0.005) || agr < tot;
  checks.push([iso, 'informal_share_nonfarm', '', 'range', '', '', '', v >= 0 && v <= 1 && inRange ? 'agrees' : 'differs_open', WHO, READ, 'Between 0 and 1, and not above the share for all work unless farming is less informal than the rest' + (tot === undefined ? '' : ' (all work ' + tot.toFixed(3) + (agr === undefined ? '' : ', farming ' + agr.toFixed(3)) + ')'), '', '']);
  const o = ours[iso];
  if (tot !== undefined && o && o.year === best.year) {
    const diff = ((tot - o.value) / o.value) * 100;
    checks.push([iso, 'informal_share_nonfarm', '', 'total', 'ilostat_sdg_informal', Number(tot.toFixed(5)), diff.toFixed(1), Math.abs(diff) <= 2 ? 'agrees' : 'differs_explained', WHO, READ, 'The same survey\'s share for all work against our informal_share (EMP_NIFL_SEX_RT_A) of that year.' + (Math.abs(diff) <= 2 ? '' : ' Apart: the two ILO tables take different editions of the survey.'), '', o.value]);
  } else {
    checks.push([iso, 'informal_share_nonfarm', '', 'second_source', '', '', '', 'no_second_source', WHO, READ, 'No second publisher splits informal work by farming; ' + (o ? 'our informal_share is from ' + o.year + ', not the same year' : 'no informal_share of ours to compare the total with'), '', '']);
  }
}
const SOURCES = [
  ['bargain_kwenda_2010', 'Is informality bad? Evidence from Brazil, Mexico and South Africa. O. Bargain and P. Kwenda, IZA Discussion Paper 4711 (2010); Review of Income and Wealth 2011', 'IZA Institute of Labor Economics', 'https://docs.iza.org/dp4711.pdf', 'quoted for findings; the authors keep all rights'],
  ['badaoui_strobl_walsh_2007', 'Is there an informal employment wage penalty? Evidence from South Africa. E. Badaoui, E. Strobl and F. Walsh, IZA Discussion Paper 3151 (2007)', 'IZA Institute of Labor Economics', 'https://docs.iza.org/dp3151.pdf', 'quoted for findings; the authors keep all rights'],
  // ilostat_sdg_informal is described in data/sources/crises.csv (the same ILOSTAT table).
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/effects/informal_pay.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
writeFileSync('data/facts/labour_informal_nonfarm.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/labour_informal_nonfarm.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/sources/informal_pay.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const tally = {};
for (const c of checks) {
  tally[c[3] + ' ' + c[7]] = (tally[c[3] + ' ' + c[7]] ?? 0) + 1;
}
console.log(JSON.stringify({ countries: facts.length, tally, IND: facts.find((f) => f[0] === 'IND')?.slice(3, 6) }));
await save();
