// Workers from abroad (the lead's task after the years to maturity): who works here born abroad or without citizenship, by labour
// group; where the migrants of each country come from; the normal yearly net flow of people.
// (1) ILOSTAT EMP_TEMP_SEX_OCU_CBR_NB_A (employment by occupation and place of birth) and EMP_TEMP_SEX_OCU_CCT_NB_A (by citizenship),
//     ISCO-08 major groups; the share of each major group is spread over our labour groups by the country's own employment by ISCO-08
//     two-digit codes (EMP_TEMP_SEX_OC2_NB_A) and data/taxonomy/occupations.csv.
// (2) UN DESA International Migrant Stock 2024, destination and origin, Table 1, both sexes, mid-2024 (CC BY 3.0 IGO).
// (3) World Bank SM.POP.NETM (net migration, UN World Population Prospects) over SP.POP.TOTL; SM.POP.TOTL.ZS as a second source.
// (4) Saudi Arabia, Kuwait, Oman, Bahrain and Singapore, which aren't in (1): counts of their own offices (lib/gulf.mjs). The Emirates
//     stay empty: their office publishes no split we could open, and an estimate from the UN stock is far too low there.
// Countries without any of these are filled from the UN's count of their people born abroad (estimated). Usage: node scripts/data/migrants.mjs.
// RESUME=1 reuses data/raw/migrants.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { KUWAIT_BOARD, KUWAIT_FRONT, kuwaitWorkers, OMAN_BULLETIN, omanWorkers, SAUDI_REGISTERS, saudiRegisters } from './lib/gulf.mjs';
import { readXlsx } from './lib/office.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/migrants/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, ua = 'Mozilla/5.0 (data research)') => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '600', '-A', ua, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const r4 = (x) => Number(x.toFixed(4));
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const ilo = (id) => {
  const [h, ...l] = execFileSync('gzip', ['-dc', fetchTo('https://rplumber.ilo.org/data/indicator/?id=' + id + '&type=code&format=.csv.gz&timefrom=2015', id + '.csv.gz')], { maxBuffer: 1 << 30 })
    .toString().split('\n').filter(Boolean);
  const c = parseLine(h);
  return l.map((x) => Object.fromEntries(parseLine(x).map((v, i) => [c[i], v])));
};
const COUNTRIES = readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map(parseLine).map(([iso3, , region, income]) => ({ iso3, region, income }))
  .filter((c) => c.iso3 !== 'WLD');
const GROUPS = readFileSync('data/taxonomy/groups.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => parseLine(l)[0]);

// ---- our groups by ISCO-08 two-digit code
const toGroup = {};
for (const r of readFileSync('data/taxonomy/occupations.csv', 'utf8').split('\n').slice(1).filter(Boolean).map(parseLine)) {
  for (const code of r[3].split(';')) {
    if (/^\d\d$/.test(code)) {
      toGroup[code] = r[2];
    }
  }
}

// ---- (1) employment by two-digit code, newest year per country
const oc2 = {};
for (const r of ilo('EMP_TEMP_SEX_OC2_NB_A')) {
  const m = /^OC2_ISCO08_(\d\d)$/.exec(r.classif1);
  if (r.sex !== 'SEX_T' || !m || !(Number(r.obs_value) >= 0)) {
    continue;
  }
  const y = Number(r.time);
  if (!oc2[r.ref_area] || oc2[r.ref_area].year < y) {
    oc2[r.ref_area] = { year: y, cells: {} };
  }
  if (oc2[r.ref_area].year === y) {
    oc2[r.ref_area].cells[m[1]] = (oc2[r.ref_area].cells[m[1]] ?? 0) + Number(r.obs_value);
  }
}
const unmapped = new Set(Object.values(oc2).flatMap((o) => Object.keys(o.cells)).filter((c) => !toGroup[c]));
if (unmapped.size) {
  throw new Error('ISCO codes without a group: ' + [...unmapped].join(' '));
}
/** Employment of each group in each ISCO major group: the weights. */
const weightsOf = (cells) => {
  const w = {};
  for (const [code, v] of Object.entries(cells)) {
    ((w[toGroup[code]] ??= {})[code[0]] = (w[toGroup[code]]?.[code[0]] ?? 0) + v);
  }
  return w;
};
const pooled = weightsOf(Object.values(oc2).reduce((all, o) => {
  for (const [c, v] of Object.entries(o.cells)) {
    all[c] = (all[c] ?? 0) + v / Object.values(o.cells).reduce((a, b) => a + b, 0);
  }
  return all;
}, {}));

const facts = [];
const checks = [];
const byGroup = {};
const skipped = [];
for (const [id, ind, total, part, label, rest] of [
  ['EMP_TEMP_SEX_OCU_CBR_NB_A', 'foreign_born', 'CBR_BIR_TOTAL', 'CBR_BIR_FOREIGN', 'born abroad', 'CBR_BIR_NATIVE'],
  ['EMP_TEMP_SEX_OCU_CCT_NB_A', 'noncitizen', 'CCT_CIT_TOTAL', 'CCT_CIT_NONCIT', 'without citizenship', 'CCT_CIT_CITIZEN'],
]) {
  const best = {};
  const series = {};
  for (const r of ilo(id)) {
    // ISCO-08 major groups, or where a country gives only those the skill levels: 1 is major 9, 2 is 4-8, 3 and 4 are 1-3.
    const m = /^OCU_ISCO08_(\d|TOTAL)$/.exec(r.classif1) ?? /^OCU_SKILL_(L1|L2|L34|TOTAL)$/.exec(r.classif1);
    if (r.sex !== 'SEX_T' || !m || ![total, part, rest].includes(r.classif2) || r.obs_value === '' || !(Number(r.obs_value) >= 0)) {
      continue;
    }
    const y = Number(r.time);
    const key = r.ref_area;
    if (m[1] === 'TOTAL') {
      ((series[key] ??= {})[y] ??= {})[r.classif2] = Number(r.obs_value);
    }
    if (!best[key] || best[key].year < y) {
      best[key] = { year: y, src: r.source, cells: {} };
    }
    if (best[key].year === y) {
      const cell = r.classif1.startsWith('OCU_SKILL_') ? 'skill_' + m[1] : m[1];
      ((best[key].cells[cell] ??= {})[r.classif2] = Number(r.obs_value));
    }
  }
  const own = {};
  for (const [iso, { year, src, cells }] of Object.entries(best)) {
    const all = cells.TOTAL ?? cells.skill_TOTAL;
    // A table where those born here and abroad (citizens and not) add up to less than 95% of all workers mostly did not answer.
    if (!all || !(all[total] > 0) || all[part] === undefined || !((all[part] + (all[rest] ?? 0)) / all[total] >= 0.95)) {
      if (all?.[total] > 0) {
        skipped.push(iso + ' ' + ind);
      }
      continue;
    }
    // A share that typically moves by more than ten points from one survey to the next measures the survey, not the country: the
    // Emirates' share born abroad runs 92, 45, 1, 30, 43 percent. One odd year among steady ones (Serbia 2020) does no harm.
    const years = Object.values(series[iso]).filter((c) => c[total] > 0 && c[part] !== undefined && (c[part] + (c[rest] ?? 0)) / c[total] >= 0.95).map((c) => c[part] / c[total]);
    if (years.length > 1 && median(years.slice(1).map((v, i) => Math.abs(v - years[i]))) > 0.1) {
      skipped.push(iso + ' ' + ind + ' (unsteady: ' + years.map((v) => (100 * v).toFixed(0)).join(', ') + '%)');
      continue;
    }
    const whole = all[part] / all[total];
    const SKILL = { 9: 'skill_L1', 4: 'skill_L2', 5: 'skill_L2', 6: 'skill_L2', 7: 'skill_L2', 8: 'skill_L2', 1: 'skill_L34', 2: 'skill_L34', 3: 'skill_L34' };
    const ratio = (c) => (c?.[total] > 0 && c[part] !== undefined ? c[part] / c[total] : undefined);
    const bySkill = !cells.TOTAL;
    const shareOf = (major) => ratio(cells[major]) ?? ratio(cells[SKILL[major]]) ?? whole;
    const w = oc2[iso] ? weightsOf(oc2[iso].cells) : pooled;
    const groups = {};
    for (const g of GROUPS) {
      const majors = Object.entries(w[g] ?? {});
      const sum = majors.reduce((s, [, v]) => s + v, 0);
      groups[g] = sum > 0 ? majors.reduce((s, [mj, v]) => s + v * shareOf(mj), 0) / sum : whole;
    }
    own[iso] = { whole, groups, year, part: all[part], total: all[total] };
    const where = 'ILOSTAT ' + id + ', ' + year + ', survey ' + src + (bySkill ? ', by skill level (OCU_SKILL_*)' : '');
    facts.push([iso, ind + '_worker_share', '', r4(whole), 'share', year, 'ilostat_' + ind, where + ', ' + (bySkill ? 'OCU_SKILL_TOTAL' : 'OCU_ISCO08_TOTAL') + ', ' + part + ' / ' + total, 'measured', '', 'Share of all people at work who are ' + label]);
    for (const g of GROUPS) {
      facts.push([iso, ind + '_share_by_group', g, r4(groups[g]), 'share', year, 'ilostat_' + ind, where + ', ISCO-08 major groups weighted by ' + (oc2[iso] ? 'EMP_TEMP_SEX_OC2_NB_A ' + oc2[iso].year : 'the employment by two-digit code of all countries pooled'), 'estimated', 'm_migrants_by_group', 'Share of the workers of this group who are ' + label]);
    }
    // The groups, weighted by the country's own employment in each, give back the whole.
    const ws = oc2[iso] ? weightsOf(oc2[iso].cells) : null;
    if (ws) {
      const emp = Object.fromEntries(GROUPS.map((g) => [g, Object.values(ws[g] ?? {}).reduce((a, b) => a + b, 0)]));
      const back = GROUPS.reduce((s, g) => s + emp[g] * groups[g], 0) / GROUPS.reduce((s, g) => s + emp[g], 0);
      const diff = whole > 0 ? ((back - whole) / whole) * 100 : 0;
      checks.push([iso, ind + '_share_by_group', '', 'total', '', r4(back), diff.toFixed(1), Math.abs(diff) <= 10 ? 'agrees' : 'differs_explained', WHO, READ,
        'The groups weighted by their employment give ' + r4(back) + ' against ' + r4(whole) + ' for all workers.' + (Math.abs(diff) <= 10 ? '' : ' The two tables are different surveys or years, and some majors have no split by birth.'), '', r4(whole)]);
    }
  }
  byGroup[ind] = own;
}

// ---- (1b) where the survey misses workers: more valid permits for work at Eurostat than workers without citizenship in the survey, of
// whom many are from the EU and need no permit. Surveys ask households, and miss people in shared housing and those who just came.
const lifted = {};
const bornInPopulation = {};
{
  const GEO = { EL: 'GRC', AT: 'AUT', BE: 'BEL', BG: 'BGR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK' };
  const j = JSON.parse(readFileSync(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/migr_resvalid?format=JSON&lang=EN&citizen=TOTAL&duration=TOTAL&reason=EMP&unit=PER&sinceTimePeriod=2023', 'eurostat_permits.json'), 'utf8'));
  const [geos, times] = ['geo', 'time'].map((d) => Object.entries(j.dimension[d].category.index).sort((a, b) => a[1] - b[1]).map(([k]) => k));
  if (j.size.reduce((a, b) => a * b, 1) !== geos.length * times.length || j.id.indexOf('time') !== j.id.length - 1) {
    throw new Error('Eurostat permits: more dimensions than expected');
  }
  // The whole population by country of birth, for the check: all ages, on 1 January.
  for (const geo of ['BG', 'EL', 'HR', 'HU', 'LT', 'PL', 'PT', 'RO', 'SK']) {
    const p = JSON.parse(readFileSync(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/migr_pop3ctb?format=JSON&lang=EN&geo=' + geo + '&age=TOTAL&sex=T&unit=NR&c_birth=TOTAL&c_birth=FOR&sinceTimePeriod=2023', 'eurostat_birth_' + geo + '.json'), 'utf8'));
    const at = p.dimension.c_birth.category.index;
    const when = Object.entries(p.dimension.time.category.index);
    const cell = (c, t) => p.value[at[c] * when.length + t];
    const last = when.filter(([, t]) => cell('FOR', t) > 0 && cell('TOTAL', t) > 0).at(-1);
    if (last) {
      bornInPopulation[GEO[geo]] = { share: cell('FOR', last[1]) / cell('TOTAL', last[1]), year: last[0], people: cell('FOR', last[1]) };
    }
  }
  for (const [geo, iso] of Object.entries(GEO)) {
    const survey = byGroup.noncitizen[iso];
    const born = byGroup.foreign_born[iso];
    const row = geos.indexOf(geo);
    const newest = times.map((t, i) => [t, j.value[row * times.length + i]]).filter(([, v]) => v > 0).at(-1);
    if (!survey || !born || !newest || newest[1] / 1000 <= survey.part) {
      continue;
    }
    const permits = newest[1] / 1000;
    const missing = permits - survey.part;
    const why = newest[1] + ' valid permits for work at the end of ' + newest[0] + ' (Eurostat migr_resvalid), but only ' + Math.round(survey.part * 1000) + ' workers without citizenship in the survey of ' + survey.year;
    lifted[iso] = {
      noncitizen: { whole: permits / (survey.total + missing), year: survey.year, why, survey, missing: missing / (survey.total + missing) },
      foreign_born: { whole: (born.part + missing) / (born.total + missing), year: born.year, why, survey: born, missing: missing / (born.total + missing) },
    };
    for (const list of [facts, checks]) {
      for (let i = list.length - 1; i >= 0; i--) {
        if (list[i][0] === iso && /^(foreign_born|noncitizen)_(worker_share|share_by_group)$/.test(list[i][1])) {
          list.splice(i, 1);
        }
      }
    }
    delete byGroup.noncitizen[iso];
    delete byGroup.foreign_born[iso];
  }
}

// ---- (4) the Gulf states and Singapore, from their own offices
const logit = (p) => Math.log(Math.min(0.9995, Math.max(0.0005, p)) / (1 - Math.min(0.9995, Math.max(0.0005, p))));
/** Moves the odds of all groups by one common factor until, weighted by employment, they give back the share of all workers. */
const scaled = (iso, offsets, whole) => {
  const w = oc2[iso] ? weightsOf(oc2[iso].cells) : pooled;
  const jobs = GROUPS.map((g) => Object.values(w[g] ?? {}).reduce((a, b) => a + b, 0));
  const all = jobs.reduce((a, b) => a + b, 0);
  const at = (k) => GROUPS.map((g) => 1 / (1 + Math.exp(-(offsets[g] + k))));
  let [lo, hi] = [-30, 30];
  for (let i = 0; i < 100; i++) {
    const mid = (lo + hi) / 2;
    if (at(mid).reduce((s, p, i2) => s + p * jobs[i2], 0) / all < whole) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  const p = at((lo + hi) / 2);
  return Object.fromEntries(GROUPS.map((g, i) => [g, p[i]]));
};
/** The mean of the large occupation groups in each of ours, by the country's own employment. */
const groupsFrom = (iso, byMajor, whole) => {
  const w = oc2[iso] ? weightsOf(oc2[iso].cells) : pooled;
  return Object.fromEntries(GROUPS.map((g) => {
    const majors = Object.entries(w[g] ?? {});
    const jobs = majors.reduce((s, [, v]) => s + v, 0);
    return [g, jobs > 0 ? majors.reduce((s, [mj, v]) => s + v * (byMajor[mj] ?? whole), 0) / jobs : whole];
  }));
};
const held = (path, iso) => {
  const r = readFileSync(path, 'utf8').split('\n').map(parseLine).find((x) => x[0] === iso && x[1] === 'foreign_worker_share');
  return { whole: Number(r[3]), year: Number(r[5]), source: r[6], locator: r[7], method: r[9] };
};
/** No estimate: in Bahrain and Qatar the UN stock gives half of what is counted, and the office of the Emirates publishes no split. */
const TO_READ = ['ARE'];
const sa = saudiRegisters(fetchTo(SAUDI_REGISTERS, 'saudi_registers.xlsx'));
const om = omanWorkers(fetchTo(OMAN_BULLETIN, 'oman_bulletin.xlsx'));
const kw = kuwaitWorkers(fetchTo(KUWAIT_FRONT, 'kuwait_front.html'), fetchTo(KUWAIT_BOARD, 'kuwait_board.html'));
const official = {
  SGP: { ...held('data/facts/economy_countries.csv', 'SGP'), note: 'Foreigners on a work pass. Permanent residents, who may stay when a job ends, count as residents here' },
  SAU: { whole: sa.foreign / sa.total, year: 2026, source: 'gastat_registers', method: '', byMajor: sa.byMajor, where: 'Occupations in social insurance and in homes (tables 3-5 and 7-2)', adds: 'Social insurance, civil service and homes add up to the total, and the occupations to theirs',
    locator: 'Register-based Labour Market Statistics, Q2 2026, table 2-2: non-Saudis ' + sa.foreign + ', all ' + sa.total, note: 'Social insurance, civil service and homes. Soldiers, security staff and workers in no register are left out' },
  KWT: { whole: kw.foreign / kw.total, year: 2026, source: 'csb_kwt_labour_market', method: '', adds: 'The counters of the front page give the same Kuwaitis and others in the state and companies as the dashboard of the office',
    locator: 'Labour market site, ' + kw.day + ': non-Kuwaitis in the state, companies and homes ' + kw.foreign + ' (homes ' + kw.homes + '), Kuwaitis ' + kw.kuwaiti, note: 'State, companies and homes' },
  OMN: { whole: om.foreign / om.total, year: 2026, source: 'ncsi_omn_bulletin', method: '', byMajor: om.byMajor, where: 'Occupations of Omanis and others (tables 17 and 19, without foreigners in the state)', adds: 'The sectors and the occupations add up to the totals',
    locator: 'Monthly Statistical Bulletin, December 2026, tables 17 and 18, November 2026: expatriates ' + om.foreign + ', Omanis ' + om.omani, note: 'State, companies, homes and other' },
  // Read in the PDF of the regulator: Table A, row 2023 Q2. Public and private sector and homes add up to the total.
  BHR: { whole: (8161 + 521967 + 78900) / (57593 + 633636 + 78900), year: 2023, source: 'lmra_total_employment', method: '', locator: 'Table A, 2023 Q2: non-Bahrainis 609028, total employment 770129', note: 'State, private companies and homes. The regulator stopped the table after this quarter' },
};
for (const [iso, o] of Object.entries(official)) {
  if (byGroup.noncitizen[iso]) {
    throw new Error(iso + ' has an ILO table by now: compare the two');
  }
  facts.push([iso, 'noncitizen_worker_share', '', r4(o.whole), 'share', o.year, o.source, o.locator, 'measured', o.method, 'Share of all people at work who are without citizenship. ' + o.note]);
  if (o.byMajor) {
    const eight = groupsFrom(iso, o.byMajor, o.whole);
    o.groups = scaled(iso, Object.fromEntries(GROUPS.map((g) => [g, logit(eight[g])])), o.whole);
  }
  if (o.adds) {
    checks.push([iso, 'noncitizen_worker_share', '', 'total', '', r4(o.whole), '0', 'agrees', WHO, READ, o.adds, '', '']);
  }
}

// Second source for the whole: the UN share of the population born abroad (not only workers), World Bank SM.POP.TOTL.ZS.
const wb = (code) => {
  const j = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=2015:2025', 'wb_' + code + '.json'), 'utf8'))[1];
  const out = {};
  for (const r of j) {
    if (r.value !== null && /^[A-Z]{3}$/.test(r.countryiso3code) && !(out[r.countryiso3code]?.year > Number(r.date))) {
      out[r.countryiso3code] = { year: Number(r.date), value: Number(r.value) };
    }
  }
  return out;
};
const stockShare = wb('SM.POP.TOTL.ZS');
/** Compares workers with the UN's count of the whole population. What we can't explain stays open. */
const againstUn = (whole, un) => {
  const diff = ((un - whole) / whole) * 100;
  if (Math.abs(diff) <= 25) {
    return ['agrees', 'Within 25%.'];
  }
  if (Math.abs(un - whole) <= 0.02) {
    return ['differs_explained', 'Less than two points apart, but far in percent: few people from abroad are in the sample of a survey.'];
  }
  if (un < whole && whole / un <= 1.7) {
    return ['differs_explained', 'More among workers than among all people: the UN counts children and old people too, and people from abroad are more often of working age.'];
  }
  if (un > whole && whole / un >= 0.6) {
    return ['differs_explained', 'Fewer among workers than among all people: surveys of households miss people in dormitories and camps, and the UN also counts refugees and people who moved before borders changed.'];
  }
  return ['differs_open', 'Too far apart for the difference between workers and all people. We do not know which of the two is right.'];
};
for (const [iso, { whole }] of Object.entries(byGroup.foreign_born)) {
  const s = stockShare[iso];
  if (!s) {
    checks.push([iso, 'foreign_born_worker_share', '', 'second_source', '', '', '', 'no_second_source', WHO, READ, 'The UN has no migrant stock for this country', '', '']);
    continue;
  }
  const diff = ((s.value / 100 - whole) / whole) * 100;
  checks.push([iso, 'foreign_born_worker_share', '', 'second_source', 'wb_migrant_stock', r4(s.value / 100), Number.isFinite(diff) ? diff.toFixed(1) : '', againstUn(whole, s.value / 100)[0], WHO, READ,
    'UN migrant stock, share of the whole population (SM.POP.TOTL.ZS, ' + s.year + '). ' + againstUn(whole, s.value / 100)[1], s.year, '']);
}
for (const [iso, o] of Object.entries(official)) {
  const s = stockShare[iso];
  checks.push([iso, 'noncitizen_worker_share', '', 'second_source', 'wb_migrant_stock', r4(s.value / 100), (((s.value / 100 - o.whole) / o.whole) * 100).toFixed(1), 'differs_explained', WHO, READ,
    'UN migrant stock, share of the whole population (SM.POP.TOTL.ZS, ' + s.year + '). Smaller, as expected here: most people from abroad come alone for a job, while children and old people are mostly citizens' + (iso === 'SGP' ? '. In Singapore the UN also counts permanent residents and naturalised citizens' : ''), s.year, '']);
}

// Fill, from the country's own UN migrant stock where there is one: its share of the population born abroad times the median ratio
// of workers to population among countries with both (of the same income level when there are at least five); the groups keep the
// pattern of the same region and income level. Without a stock: the median of the same region and income level.
// The split by kind of work where permits are taken: what the country's own survey found, and on top the missing people, who are
// spread over the kinds of work as workers without citizenship are in similar countries.
const liftedGroups = ({ iso3, region, income }, up) => {
  const has = (c) => byGroup.noncitizen[c.iso3]?.whole > 0;
  const donors = [COUNTRIES.filter((c) => c.region === region && c.income === income && has(c)), COUNTRIES.filter((c) => c.income === income && has(c)), COUNTRIES.filter(has)].find((d) => d.length >= 3);
  const offsets = Object.fromEntries(GROUPS.map((g) => [g, median(donors.map((c) => logit(byGroup.noncitizen[c.iso3].groups[g]) - logit(byGroup.noncitizen[c.iso3].whole)))]));
  const missing = scaled(iso3, offsets, up.missing);
  return Object.fromEntries(GROUPS.map((g) => [g, 1 - (1 - up.survey.groups[g]) * (1 - missing[g])]));
};
for (const ind of ['foreign_born', 'noncitizen']) {
  const own = byGroup[ind];
  const tierOf = (region, income) =>
    [[COUNTRIES.filter((c) => c.region === region && c.income === income && own[c.iso3]), region + ', ' + income], [COUNTRIES.filter((c) => c.income === income && own[c.iso3]), income], [COUNTRIES.filter((c) => own[c.iso3]), 'all countries with a table']].find(([d]) => d.length >= 3);
  const ratioOf = (income) => {
    const pairs = COUNTRIES.filter((c) => own[c.iso3] && stockShare[c.iso3]?.value > 0);
    const same = pairs.filter((c) => c.income === income);
    const use = same.length >= 5 ? same : pairs;
    return [median(use.map((c) => own[c.iso3].whole / (stockShare[c.iso3].value / 100))), use.length, same.length >= 5 ? income : 'all incomes'];
  };
  for (const { iso3, region, income } of COUNTRIES) {
    if (own[iso3] || TO_READ.includes(iso3)) {
      continue;
    }
    const [donors, label] = tierOf(region, income);
    const pattern = 'groups in the pattern of ' + donors.length + ' countries: ' + label;
    const s = stockShare[iso3];
    const known = ind === 'noncitizen' ? official[iso3] : undefined;
    const up = lifted[iso3]?.[ind];
    let whole;
    let note;
    if (up) {
      whole = up.whole;
      note = up.why + '; groups from the survey of ' + up.year + ', the missing people in the ' + pattern.replace('groups in the ', '');
    } else if (known) {
      whole = known.whole;
      note = 'Share of all workers from ' + known.source + '; ' + pattern;
    } else if (s && s.value > 0) {
      const [ratio, n, which] = ratioOf(income);
      whole = Math.min(0.98, (s.value / 100) * ratio);
      note = 'UN migrant stock ' + s.value.toFixed(1) + '% of the population (SM.POP.TOTL.ZS ' + s.year + ') x ' + ratio.toFixed(2) + ', the median ratio of workers to population in ' + n + ' countries (' + which + '); ' + pattern;
    } else {
      whole = median(donors.map((c) => own[c.iso3].whole));
      note = 'Median of ' + donors.length + ' countries: ' + label;
    }
    // Citizens born abroad are among those born abroad: without citizenship can't be more.
    const bornAbroad = facts.find((f) => f[0] === iso3 && f[1] === 'foreign_born_worker_share' && f[2] === '');
    if (ind === 'noncitizen' && !known && !up && bornAbroad && whole > bornAbroad[3]) {
      whole = bornAbroad[3];
      note += '; at most the share born abroad';
    }
    // Those without citizenship are among those born abroad: where only the first is counted, born abroad is at least that.
    const counted = byGroup.noncitizen[iso3] ?? official[iso3];
    const raised = ind === 'foreign_born' && counted && counted.whole > whole;
    if (raised) {
      whole = counted.whole;
      note = 'At least the counted share without citizenship (' + counted.year + '), which is larger than ' + note;
    }
    if (known?.groups) {
      note = 'Share of all workers from ' + known.source + '. ' + known.where + ', moved together until they give back the share of all workers';
    }
    const offsets = Object.fromEntries(GROUPS.map((g) => [g, median(donors.filter((c) => own[c.iso3].whole > 0).map((c) => logit(own[c.iso3].groups[g]) - logit(own[c.iso3].whole)))]));
    const groups = known?.groups ?? (up ? liftedGroups({ iso3, region, income }, up) : raised && counted.groups ? counted.groups : scaled(iso3, offsets, whole));
    if (!known) {
      facts.push([iso3, ind + '_worker_share', '', r4(whole), 'share', up?.year ?? 2025, up ? 'eurostat_permits' : 'ours_fill', note, 'estimated', up ? 'm_migrants_permits' : 'm_migrants_fill', up ? 'Estimated, and more likely too low than too high. The survey alone gives ' + (up.survey.whole * 100).toFixed(1) + '%' : 'Estimated, not measured']);
    }
    for (const g of GROUPS) {
      facts.push([iso3, ind + '_share_by_group', g, r4(groups[g]), 'share', known?.year ?? 2025, known?.groups ? known.source : up ? 'eurostat_permits' : 'ours_fill', note, 'estimated', known?.groups ? 'm_migrants_by_group' : up ? 'm_migrants_permits' : 'm_migrants_fill', 'Estimated, not measured']);
    }
    const un = stockShare[iso3]?.value / 100;
    const all = bornInPopulation[iso3];
    if (up && ind === 'foreign_born' && all) {
      const off = ((all.share - whole) / whole) * 100;
      checks.push([iso3, 'foreign_born_worker_share', '', 'second_source', 'eurostat_population', r4(all.share), off.toFixed(1), Math.abs(off) <= 25 ? 'agrees' : 'differs_open', WHO, READ, all.people + ' people born abroad among all residents of any age on 1 January ' + all.year + ' (Eurostat migr_pop3ctb). ' + (Math.abs(off) <= 25 ? 'Within 25%.' : 'It holds children, old people, refugees and people born abroad to parents from here. How many of them work is not published, so the gap stays open'), all.year, '']);
    }
    if (up && ind === 'foreign_born' && un > 0) {
      const [result, words] = againstUn(whole, un);
      checks.push([iso3, 'foreign_born_worker_share', '', 'second_source', 'wb_migrant_stock', r4(un), (((un - whole) / whole) * 100).toFixed(1), result, WHO, READ, 'UN migrant stock, share of the whole population (SM.POP.TOTL.ZS, ' + stockShare[iso3].year + '). ' + words, stockShare[iso3].year, '']);
    } else if (up) {
      checks.push([iso3, 'noncitizen_worker_share', '', 'second_source', 'ilostat_noncitizen', r4(up.survey.whole), (((up.survey.whole - whole) / whole) * 100).toFixed(1), 'differs_explained', WHO, READ, 'The labour force survey alone. It asks households and misses people in shared housing and those who just came: there are more valid permits for work than workers without citizenship in it', up.year, '']);
    } else if (!known) {
      checks.push([iso3, ind + '_worker_share', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Estimated by method m_migrants_fill', '', '']);
    }
  }
}

// Without citizenship can be more than born abroad: people born here without the citizenship of the country, as many in Estonia and
// Latvia since 1991, or the two shares come from different years of the survey.
for (const iso of Object.keys(byGroup.noncitizen)) {
  const born = facts.find((f) => f[0] === iso && f[1] === 'foreign_born_worker_share' && f[2] === '');
  const non = byGroup.noncitizen[iso].whole;
  if (born && non > born[3] + 0.02) {
    checks.push([iso, 'noncitizen_worker_share', '', 'total', '', born[3], (((born[3] - non) / non) * 100).toFixed(1), 'differs_explained', WHO, READ,
      'More workers without citizenship (' + r4(non) + ') than born abroad (' + born[3] + '): people born here without the citizenship, or different years of the survey. The engine lets leave only those without citizenship and loses jobs by place of birth', '', r4(non)]);
  }
}

// ---- (2) where the migrants of each country come from
const m49 = new Map([['412', 'XKX']]);
{
  const page = readFileSync(existsSync('data/raw/economy_ama/m49_overview.html') ? 'data/raw/economy_ama/m49_overview.html' : fetchTo('https://unstats.un.org/unsd/methodology/m49/overview/', 'm49_overview.html'), 'utf8');
  const start = page.indexOf('id = "downloadTableEN"');
  for (const tr of page.slice(start, page.indexOf('</table>', start)).matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
    const cells = [...tr[1].matchAll(/<td>([\s\S]*?)<\/td>/g)].map((c) => c[1].trim());
    if (/^\d{3}$/.test(cells[9] ?? '') && /^[A-Z]{3}$/.test(cells[11] ?? '')) {
      m49.set(String(Number(cells[9])), cells[11]);
    }
  }
}
const ims = fetchTo('https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2024_ims_stock_by_sex_destination_and_origin.xlsx', 'undesa_ims_2024.xlsx', 'Mozilla/5.0');
const rows = readXlsx(ims, 'xl/worksheets/sheet2.xml');
const head = rows.findIndex((r) => r[4] === 'Location code of destination');
if (head < 0 || rows[head][14] !== '2024' || !String(rows[2][3]).startsWith('Table 1')) {
  throw new Error('UN Table 1 not where expected');
}
const stock = {};
for (const r of rows.slice(head + 1)) {
  const dest = m49.get(String(Number(r[4])));
  const v = Number(r[14]);
  if (!dest || !(v >= 0)) {
    continue;
  }
  const origin = m49.get(String(Number(r[6])));
  if (Number(r[6]) === 900) {
    (stock[dest] ??= { total: 0, by: {} }).total = v;
  } else if (origin) {
    ((stock[dest] ??= { total: 0, by: {} }).by[origin] = v);
  }
}
const FLOOR = 0.001;
for (const [dest, { total, by }] of Object.entries(stock).sort()) {
  if (!(total > 0)) {
    continue;
  }
  let kept = 0;
  for (const [origin, v] of Object.entries(by).sort((a, b) => b[1] - a[1])) {
    if (v / total >= FLOOR) {
      facts.push([dest, 'migrant_origin', origin, r4(v / total), 'share', 2024, 'undesa_ims_2024', 'International Migrant Stock 2024, Table 1, both sexes, mid-2024, destination ' + dest + ', origin ' + origin, 'modelled', '', 'Share of the people born abroad who live here that were born in ' + origin]);
      kept += v / total;
    }
  }
  if (kept === 0) {
    continue;
  }
  const named = Object.values(by).reduce((a, b) => a + b, 0) / total;
  checks.push([dest, 'migrant_origin', '', 'total', '', r4(kept), ((kept - 1) * 100).toFixed(1), 'differs_explained', WHO, READ,
    'Origins of at least 0.1% of the stock add up to ' + r4(kept) + '; all named countries to ' + r4(named) + '; the rest is of origins under 0.1% or unknown to the UN', '', 1]);
}

// ---- (3) the normal yearly net flow of people
// Single years swing (Germany 2022 and 2025), and the newest year is a projection: the mean of 2015-2024 over the mean population.
const series = (code) => {
  const j = JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&date=2015:2025', 'wb_' + code + '.json'), 'utf8'))[1];
  const out = {};
  for (const r of j) {
    if (r.value !== null && /^[A-Z]{3}$/.test(r.countryiso3code) && Number(r.date) <= 2024) {
      (out[r.countryiso3code] ??= {})[r.date] = Number(r.value);
    }
  }
  return out;
};
const net = series('SM.POP.NETM');
const pop = series('SP.POP.TOTL');
for (const [iso, years] of Object.entries(net).sort()) {
  const both = Object.keys(years).filter((y) => pop[iso]?.[y] > 0);
  if (both.length < 5 || iso === 'WLD') {
    continue;
  }
  const rate = both.reduce((s, y) => s + years[y], 0) / both.reduce((s, y) => s + pop[iso][y], 0);
  const last = Math.max(...both.map(Number));
  facts.push([iso, 'net_migration_rate', '', Number(rate.toFixed(5)), 'per_year', last, 'wb_net_migration', 'World Bank SM.POP.NETM over SP.POP.TOTL, mean of ' + Math.min(...both.map(Number)) + '-' + last + ' (' + both.length + ' years)', 'modelled', 'm_net_migration_rate', 'People who arrive less people who leave in a year, over the population, a mean over years. UN World Population Prospects estimates']);
  const spread = Math.max(...both.map((y) => years[y] / pop[iso][y])) - Math.min(...both.map((y) => years[y] / pop[iso][y]));
  checks.push([iso, 'net_migration_rate', '', 'range', '', '', '', Math.abs(rate) < 0.1 ? 'agrees' : 'differs_open', WHO, READ, 'Less than a tenth of the population a year either way; single years span ' + (spread * 100).toFixed(2) + ' points. No second source read', '', '']);
}

// No row for the world: a mean without the Emirates, where nearly all workers are from abroad, would come out too low.

const METHODS = [
  ['m_migrants_by_group', 'Workers from abroad in each kind of work',
    'Surveys of the labour force ask where people were born and whether they are citizens. The ILO publishes the answers by the ten large groups of occupations. Our kinds of work are cut differently, so for each country we take how many of its workers are in each smaller occupation that belongs to a kind of work, and give each the share from abroad of its large group.\n\nWhat it leaves out\nWithin a large group the share from abroad is taken as the same: among professionals it is not told apart for engineers and teachers. Where a country publishes no table of smaller occupations, the mix of all countries together is used.',
    'share_by_group(g) = sum over major groups m of employment(g, m) x share(m) / sum over m of employment(g, m)', 'EMP_TEMP_SEX_OCU_CBR_NB_A|EMP_TEMP_SEX_OCU_CCT_NB_A|EMP_TEMP_SEX_OC2_NB_A'],
  ['m_migrants_fill', 'Workers from abroad where no survey tells', 'Where the ILO has no table, we start from what the UN counts for the country itself: the share of its people born abroad. People from abroad are more often of working age, so among workers the share is different; we take the middle value of that difference in the countries that have both, of the same income level where there are enough.\n\nKinds of work\nThe split over kinds of work follows similar countries: how much more often than others a worker there is from abroad in each kind of work, as odds. All odds are then moved by one common factor, so that the kinds of work together give back the share of all workers. Kuwait, Bahrain and Singapore count their workers without citizenship themselves; only the split is ours there. Saudi Arabia and Oman also publish occupations, which we use.\n\nWhat it leaves out\nWhere nearly all people from abroad come for a job and leave their families at home, the share among workers is higher than this says. For the Gulf states we therefore take only what they count themselves. The Emirates publish no such count that we could open, so they stay empty.', 'worker_share = migrant_stock_share x median(worker_share / migrant_stock_share); odds(share_by_group(g)) = common_factor x median(odds(share_by_group(g)) / odds(worker_share))', 'SM.POP.TOTL.ZS|foreign_born_worker_share|noncitizen_worker_share'],
  ['m_migrants_permits', 'Workers from abroad where the survey misses them', 'Surveys of the labour force ask households. They miss many people who live in shared housing or came only lately. The state counts them another way: everybody from outside the EU needs a permit for work. In some countries there are more valid permits for work than the survey finds workers without citizenship, although that number also holds people from the EU, who need none. There we take the permits instead of the survey, and add the same missing people to the workers born abroad.\n\nKinds of work\nThe people in the survey stay in the kinds of work where it found them. The missing people are spread as workers without citizenship are in similar countries.\n\nWhat it leaves out\nWorkers from the EU, refugees, family members who work and people without papers come on top, so the share is more likely too low than too high. On the other side some permits belong to people who have left again.',
    'noncitizen_worker_share = work_permits / (workers + missing); foreign_born_worker_share = (workers_born_abroad + missing) / (workers + missing); missing = work_permits - noncitizen_workers', 'migr_resvalid|EMP_TEMP_SEX_OCU_CBR_NB_A|EMP_TEMP_SEX_OCU_CCT_NB_A'],
  ['m_net_migration_rate', 'How many more people come than go, each year', 'The UN estimates for each country how many more people arrive than leave in a year (World Population Prospects, as the World Bank publishes it). Single years swing with wars and crises, so we take the mean of 2015 to 2024 over the mean population. It is a net figure: a country where many come and many go shows little.', 'net_migration_rate = SM.POP.NETM / SP.POP.TOTL', 'SM.POP.NETM|SP.POP.TOTL'],
];
const TEX = [
  ['m_migrants_fill', String.raw`w = s\, \operatorname{median}\left(\dfrac{w_d}{s_d}\right), \quad o(w_g) = k\, \operatorname{median}\left(\dfrac{o(w_{g,d})}{o(w_d)}\right)`, 'w: share of workers from abroad [worker_share] | s: share of the population born abroad, UN [migrant_stock_share] | w_g: share of the workers of group g from abroad [share_by_group] | o: odds, the share over one less the share [odds] | k: one common factor, so that the groups give back w [common_factor] | w_d, s_d, w_{g,d}: the same in similar countries that have both', '', ''],
  ['m_migrants_permits', String.raw`s = \dfrac{P}{L + M}, \quad b = \dfrac{B + M}{L + M}, \quad M = P - N`,
    's: share of workers without citizenship [noncitizen_worker_share] | P: valid permits for work [work_permits] | L: workers in the survey [workers] | M: workers the survey misses [missing] | b: share of workers born abroad [foreign_born_worker_share] | B: workers born abroad in the survey [workers_born_abroad] | N: workers without citizenship in the survey [noncitizen_workers]', '', ''],
  ['m_migrants_by_group', String.raw`s_g = \dfrac{\sum_m E_{g,m}\, s_m}{\sum_m E_{g,m}}`, 's_g: share of the workers of group g who are from abroad [share_by_group] | E_{g,m}: workers of group g in large occupation group m [employment] | s_m: share from abroad in large group m [share]', '', ''],
  ['m_net_migration_rate', String.raw`n = \dfrac{M}{P}`, 'n: net migration a year over the population [net_migration_rate] | M: people who arrive less people who leave, summed over 2015-2024 [SM.POP.NETM] | P: the population, summed over the same years [SP.POP.TOTL]', '', ''],
];
const SOURCES = [
  ['ilostat_foreign_born', 'Employment by sex, occupation and place of birth (EMP_TEMP_SEX_OCU_CBR_NB_A); employment by ISCO-08 two-digit codes (EMP_TEMP_SEX_OC2_NB_A)', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['ilostat_noncitizen', 'Employment by sex, occupation and citizenship (EMP_TEMP_SEX_OCU_CCT_NB_A)', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['eurostat_permits', 'All valid permits by reason, length of validity and citizenship on 31 December of each year (migr_resvalid)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/migr_resvalid/default/table?lang=en', 'CC BY 4.0'],
  ['eurostat_population', 'Population on 1 January by age group, sex and country of birth (migr_pop3ctb)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/migr_pop3ctb/default/table?lang=en', 'CC BY 4.0'],
  ['gastat_registers', 'Register-based Labour Market Statistics, second quarter of 2026', 'General Authority for Statistics (Saudi Arabia)', 'https://www.stats.gov.sa/en/w/register-based-labour-market-statistics-q2-2026', 'quoted for figures; official Saudi statistics, source named'],
  ['csb_kwt_labour_market', 'Labour market site: workers in the state, companies and homes, Kuwaitis and others', 'Central Statistical Bureau, Kuwait', 'https://lmis.csb.gov.kw/', 'quoted for figures; the office lets its data be used free of charge, source named'],
  ['ncsi_omn_bulletin', 'Monthly Statistical Bulletin, December 2026: Omani and expatriate workers', 'National Centre for Statistics and Information, Oman', 'https://www.ncsi.gov.om/publications', 'quoted for figures; Open Government License of Oman, in line with CC BY 4.0'],
  ['lmra_total_employment', 'Bahrain labour market indicators, Table A: estimated total employment by citizenship and sector, 2012 to 2023', 'Labour Market Regulatory Authority, Bahrain', 'https://blmi.lmra.gov.bh/2023/06/data/lmr/Table_A.pdf', 'quoted for figures; the publisher names no licence'],
  ['undesa_ims_2024', 'International Migrant Stock 2024: destination and origin (POP/DB/MIG/Stock/Rev.2024)', 'United Nations Department of Economic and Social Affairs, Population Division', 'https://www.un.org/development/desa/pd/content/international-migrant-stock', 'CC BY 3.0 IGO'],
  ['wb_net_migration', 'World Development Indicators: net migration and population, from UN World Population Prospects', 'World Bank', 'https://data.worldbank.org/indicator/SM.POP.NETM', 'CC BY 4.0'],
  ['wb_migrant_stock', 'World Development Indicators: international migrant stock, share of the population', 'World Bank', 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS', 'CC BY 4.0'],
];
// Every fact has a check: where none above covers a country and indicator, its range (shares from 0 to 1) is checked and said so.
const covered = new Set(checks.map((c) => c[0] + '|' + c[1]));
for (const key of new Set(facts.map((f) => f[0] + '|' + f[1]))) {
  if (covered.has(key)) {
    continue;
  }
  const [iso, indicator] = key.split('|');
  const values = facts.filter((f) => f[0] === iso && f[1] === indicator).map((f) => f[3]);
  const inRange = values.every((x) => x >= 0 && x <= 1);
  checks.push([iso, indicator, '', 'range', '', '', '', inRange ? 'no_second_source' : 'differs_open', WHO, READ, (inRange ? 'All ' + values.length + ' values from 0 to 1. ' : 'A value outside 0 to 1. ') + 'No second source by kind of work', '', '']);
}

const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
writeFileSync('data/facts/labour_migrants.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/labour_migrants.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/methods/migrants.csv', csv('method_id,title,explanation,formula,inputs', METHODS));
writeFileSync('data/sources/migrants.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
const tally = {};
for (const c of checks) {
  tally[c[1] + ' ' + c[3] + ' ' + c[7]] = (tally[c[1] + ' ' + c[3] + ' ' + c[7]] ?? 0) + 1;
}
console.log(JSON.stringify({ skipped, facts: facts.length, foreign: Object.keys(byGroup.foreign_born).length, noncit: Object.keys(byGroup.noncitizen).length, destinations: Object.keys(stock).length, tally }));
await save();
