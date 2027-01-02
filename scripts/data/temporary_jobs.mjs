// Jobs with an end date: the share of employees who have one, and by kind of work the share of all workers.
// Europe by occupation (Eurostat); elsewhere the country's own branches (ILO) and the gap between occupations within a branch.
// Run: node scripts/data/temporary_jobs.mjs (RESUME=1 reuses the downloads in data/raw/temporary_jobs)
// For a new set of employment weights in this same edition, run temporary_refresh.mjs.
import { records } from '../world/records.mjs';
import { mkdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/temporary_jobs/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, extra = []) => {
  if (!import.meta.main) {
    if (!existsSync(RAW + file)) {throw new Error('Need the original ' + RAW + file);}
    return RAW + file;
  }
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return RAW + file;
};
const r4 = (x) => Number(x.toFixed(4));
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length ? (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2 : NaN;
};
const logit = (p) => {
  const q = Math.min(0.9995, Math.max(0.0005, p));
  return Math.log(q / (1 - q));
};
const back = (x) => 1 / (1 + Math.exp(-x));
const COUNTRIES = new Set(readTable('data/taxonomy/countries.csv').map((c) => c.iso3).filter((c) => c !== 'WLD'));
const GROUPS = readTable('data/taxonomy/groups.csv').map((g) => g.id);
const MAJORS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
const toGroup = {};
for (const o of readTable('data/taxonomy/occupations.csv')) {
  for (const code of o.isco08.split(';').filter((c) => /^\d\d$/.test(c))) {
    toGroup[code] = o.group;
  }
}

const ilo = (id, extra = '&sex=SEX_T') => {
  const lines = gunzipSync(readFileSync(fetchTo('https://rplumber.ilo.org/data/indicator/?id=' + id + '&format=.csv.gz&timefrom=2012' + extra, id + '.csv.gz'))).toString('utf8').split('\n').filter(Boolean);
  const head = parseLine(lines[0]);
  return lines.slice(1).map((l) => Object.fromEntries(parseLine(l).map((v, i) => [head[i], v]))).filter((r) => COUNTRIES.has(r.ref_area) && r.obs_value !== '' && Number(r.obs_value) >= 0);
};
/** The newest year of a country, as { year, cells }. */
const newest = (rows, name) => {
  const out = {};
  for (const r of rows) {
    const cell = name(r);
    const year = Number(r.time);
    if (cell === undefined || (out[r.ref_area] && out[r.ref_area].year > year)) {
      continue;
    }
    if (!out[r.ref_area] || out[r.ref_area].year < year) {
      out[r.ref_area] = { year, source: r.source, cells: {} };
    }
    out[r.ref_area].cells[cell] = Number(r.obs_value);
  }
  return out;
};
/** The nine large occupation groups, or the three levels of skill of a country that has only those. */
const major = (r) => /^OCU_(?:ISCO08|SKILL)_(\d|L1|L2|L34)$/.exec(r.classif1)?.[1];
const SKILL = { 1: 'L34', 2: 'L34', 3: 'L34', 4: 'L2', 5: 'L2', 6: 'L2', 7: 'L2', 8: 'L2', 9: 'L1' };

// ---- how the large occupation groups make up our groups
const twoDigit = newest(ilo('EMP_TEMP_SEX_OC2_NB_A'), (r) => /^OC2_ISCO08_(\d\d)$/.exec(r.classif1)?.[1]);
const weightsOf = (cells) => {
  const w = {};
  for (const [code, v] of Object.entries(cells)) {
    if (toGroup[code] && MAJORS.includes(code[0])) {
      (w[toGroup[code]] ??= {})[code[0]] = (w[toGroup[code]][code[0]] ?? 0) + v;
    }
  }
  return w;
};
const poolCells = {};
for (const { cells } of Object.values(twoDigit)) {
  const all = sum(Object.values(cells));
  for (const [c, v] of Object.entries(cells)) {
    poolCells[c] = (poolCells[c] ?? 0) + v / all;
  }
}
const pooled = weightsOf(poolCells);
const weights = (iso) => (twoDigit[iso] ? weightsOf(twoDigit[iso].cells) : pooled);

/** Of the workers of each group: how many there are, and how many of them are employees. */
const workers = newest(ilo('EMP_TEMP_SEX_OCU_NB_A'), major);
const employees = newest(ilo('EES_TEES_SEX_OCU_NB_A'), major);
const employeeShare = (iso, of, all) => {
  const w = weights(iso);
  const ratio = (cell) => (all[cell] > 0 && of[cell] !== undefined ? Math.min(1, of[cell] / all[cell]) : undefined);
  const known = Object.keys(all).filter((k) => ratio(k) !== undefined && (MAJORS.includes(k) || !MAJORS.some((m) => all[m] > 0)));
  const whole = sum(known.map((k) => of[k])) / sum(known.map((k) => all[k]));
  return Object.fromEntries(GROUPS.map((g) => {
    const parts = Object.entries(w[g] ?? {});
    const jobs = sum(parts.map(([, v]) => v));
    const have = sum(parts.map(([m, v]) => v * (ratio(m) ?? ratio(SKILL[m]) ?? whole)));
    return [g, { jobs, share: jobs > 0 ? have / jobs : whole }];
  }));
};

const facts = [];
const checks = [];
const wholes = {};
const groups = {};
const put = (iso, whole, year, source, locator, quality, note = '') => {
  wholes[iso] = { whole, year, source };
  facts.push([iso, 'temporary_share', '', r4(whole), 'share', year, source, locator, quality, '', 'Share of all employees whose job has an end date' + note]);
};

// ---- (1) Europe, by occupation
const GEO = { EL: 'GRC', AT: 'AUT', BA: 'BIH', BE: 'BEL', BG: 'BGR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', ME: 'MNE', MK: 'MKD', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', RS: 'SRB', SE: 'SWE', SI: 'SVN', SK: 'SVK', TR: 'TUR', UK: 'GBR' };
const eurostat = (table, more = '') => {
  const j = JSON.parse(readFileSync(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + table + '?format=JSON&lang=EN&sex=T&age=Y15-74&sinceTimePeriod=2021' + more, table + '.json'), 'utf8'));
  const codes = j.id.map((d) => Object.entries(j.dimension[d].category.index).sort((a, b) => a[1] - b[1]).map(([k]) => k));
  const out = {};
  for (const [key, value] of Object.entries(j.value)) {
    let rest = Number(key);
    const at = {};
    for (let i = j.id.length - 1; i >= 0; i--) {
      at[j.id[i]] = codes[i][rest % j.size[i]];
      rest = Math.floor(rest / j.size[i]);
    }
    if (GEO[at.geo]) {
      ((out[GEO[at.geo]] ??= {})[at.time] ??= {})[at.isco08.replace('OC', '')] = value;
    }
  }
  return out;
};
const temp = eurostat('lfsa_etgais');
const paid = eurostat('lfsa_eegais');
const all = eurostat('lfsa_egais', '&wstatus=EMP');
const europe = {};
for (const [iso, years] of Object.entries(temp).sort()) {
  const year = Object.keys(years).filter((y) => years[y].TOTAL > 0 && paid[iso]?.[y]?.TOTAL > 0 && all[iso]?.[y]?.TOTAL > 0).sort().at(-1);
  if (!year) {
    continue;
  }
  const [t, p, a] = [years[year], paid[iso][year], all[iso][year]];
  // Eurostat hides small cells. What they hold together is the total less the rest, spread by the number of employees.
  const hidden = MAJORS.filter((m) => t[m] === undefined);
  const left = Math.max(0, t.TOTAL - sum(Object.entries(t).filter(([k]) => k !== 'TOTAL').map(([, v]) => v)));
  const among = sum(hidden.map((m) => p[m] ?? 0));
  const cell = Object.fromEntries(MAJORS.map((m) => [m, t[m] ?? (among > 0 ? (left * (p[m] ?? 0)) / among : 0)]));
  const whole = t.TOTAL / p.TOTAL;
  put(iso, whole, Number(year), 'eurostat_temporary', 'lfsa_etgais / lfsa_eegais, ' + year + ', 15 to 74 years: ' + t.TOTAL + ' of ' + p.TOTAL + ' thousand', 'measured');
  const has = employeeShare(iso, p, a);
  const w = weights(iso);
  groups[iso] = {};
  europe[iso] = {};
  for (const g of GROUPS) {
    const parts = Object.entries(w[g] ?? {}).filter(([m]) => a[m] > 0);
    const jobs = sum(parts.map(([, v]) => v));
    const share = jobs > 0 ? sum(parts.map(([m, v]) => (v * cell[m]) / a[m])) / jobs : 0;
    groups[iso][g] = share;
    europe[iso][g] = has[g].share > 0 ? share / has[g].share : 0;
    facts.push([iso, 'temporary_share_by_group', g, r4(share), 'share', Number(year), 'eurostat_temporary', 'lfsa_etgais / lfsa_egais, ' + year + ', nine large occupation groups' + (hidden.length ? ' (' + hidden.map((m) => 'OC' + m).join(', ') + ' hidden as too small, taken from what is left of the total)' : '') + ', weighted by ' + (twoDigit[iso] ? 'EMP_TEMP_SEX_OC2_NB_A ' + twoDigit[iso].year : 'the employment of all countries pooled'), 'estimated', 'm_temporary_by_group', 'Share of all workers of this group, the self-employed among them, whose job has an end date']);
  }
}

// ---- (2) elsewhere, by branch
const BRANCH = { agri: ['AGRICULTURE'], mining: ['MINING'], mfg_food: ['FOOD'], mfg_light: ['TEXTILE', 'WOOD'], mfg_process: ['CHEMICAL'], mfg_metal: ['METAL'], mfg_elec_veh: ['ENGINEERING', 'EQUIPMENT'], utilities: ['UTILITIES'], construction: ['CONSTRUCTION'], wholesale: ['COMMERCE'], retail: ['COMMERCE'], transport: ['TRANSPORT'], logistics: ['TRANSPORT'], hotels: ['TOURISM'], food_service: ['TOURISM'], info_comms: ['MEDIA', 'TELECOM'], banking: ['FINANCE'], insurance: ['FINANCE'], real_estate: ['FINANCE'], legal_account: ['FINANCE'], prof_other: ['FINANCE'], admin_support: ['FINANCE'], public_admin: ['PUBLIC'], education: ['EDUCATION'], health: ['HEALTH'], social_care: ['HEALTH'], arts_sport: ['X'], personal_household: ['X'] };
for (const { id } of readTable('data/taxonomy/sectors.csv')) {
  if (!BRANCH[id]) {
    throw new Error('no ILO branch for ' + id);
  }
}
const bySector = {};
const inSector = {};
for (const {iso3,indicator,category,value} of await records('facts')) {
  if (indicator === 'employment_by_sector') {
    (bySector[iso3] ??= {})[category] = Number(value);
  } else if (indicator === 'group_by_sector') {
    const [sector, group] = category.split('|');
    ((inSector[iso3] ??= {})[sector] ??= {})[group] = Number(value);
  }
}
const contracts = newest(ilo('EES_TEES_SEX_IND_JBC_NB_A').filter((r) => /_(PERM|TEMP)$/.test(r.classif2)), (r) => r.classif1.replace('IND_SECTOR_', '') + ' ' + r.classif2.replace('JBC_CONTRACT_', ''));
const branches = {};
for (const [iso, { year, cells, source }] of Object.entries(contracts)) {
  const [t, p] = [cells['TOTAL TEMP'], cells['TOTAL PERM']];
  if (!(t >= 0 && p > 0) || !bySector[iso] || !inSector[iso]) {
    continue;
  }
  const whole = t / (t + p);
  const share = (s) => {
    const [a, b] = ['TEMP', 'PERM'].map((k) => sum(BRANCH[s].map((x) => cells[x + ' ' + k] ?? 0)));
    return a + b > 0 ? a / (a + b) : whole;
  };
  const offsets = {};
  for (const g of GROUPS) {
    const jobs = Object.keys(BRANCH).map((s) => [(bySector[iso][s] ?? 0) * (inSector[iso][s]?.[g] ?? 0), s]);
    const n = sum(jobs.map(([v]) => v));
    offsets[g] = n > 0 ? logit(sum(jobs.map(([v, s]) => v * share(s))) / n) - logit(whole) : 0;
  }
  branches[iso] = { year, source, whole, offsets, temp: t, perm: p };
}
/** What occupations add within a branch: a manager in a hotel seldom has an end date. Seen where both tables exist. */
const both = Object.keys(europe).filter((iso) => branches[iso]);
const within = (without) =>
  Object.fromEntries(GROUPS.map((g) => [g, median(both.filter((o) => o !== without && europe[o][g] > 0).map((o) => logit(europe[o][g]) - logit(wholes[o].whole) - branches[o].offsets[g]))]));
/** One factor on the odds of all groups, so that together they give back the share of all employees. */
const scaled = (iso, offsets, whole, has) => {
  const n = GROUPS.map((g) => has[g].jobs * has[g].share);
  const at = (k) => GROUPS.map((g) => back(offsets[g] + k));
  let [lo, hi] = [-20, 20];
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (sum(at(mid).map((p, k) => p * n[k])) / sum(n) < whole) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  const p = at((lo + hi) / 2);
  return Object.fromEntries(GROUPS.map((g, i) => [g, p[i]]));
};
const add = (a, b) => Object.fromEntries(GROUPS.map((g) => [g, a[g] + b[g]]));
const hasOf = (iso) => (workers[iso] && employees[iso] ? employeeShare(iso, employees[iso].cells, workers[iso].cells) : undefined);

/** The test: the countries that have both tables, each worked out from the others. */
const errors = { filled: [], alike: [] };
for (const iso of both) {
  const has = hasOf(iso);
  if (!has) {
    continue;
  }
  const guess = scaled(iso, add(branches[iso].offsets, within(iso)), wholes[iso].whole, has);
  for (const g of GROUPS) {
    errors.filled.push((guess[g] - europe[iso][g]) ** 2);
    errors.alike.push((wholes[iso].whole - europe[iso][g]) ** 2);
  }
}
const miss = Object.fromEntries(Object.entries(errors).map(([k, v]) => [k, 100 * Math.sqrt(sum(v) / v.length)]));

const gap = within();
const rest = Object.keys(branches).filter((iso) => !europe[iso]);
const usual = Object.fromEntries(GROUPS.map((g) => [g, median(rest.map((iso) => branches[iso].offsets[g]))]));
const shareOnly = newest(ilo('EES_XTMP_SEX_RT_A'), () => 'all');
const oecd = {};
for (const l of readFileSync(fetchTo('https://sdmx.oecd.org/public/rest/data/OECD.ELS.SAE,DSD_TEMP@DF_TEMP_I,1.0/all?startPeriod=2015&dimensionAtObservation=AllDimensions', 'oecd_temporary.csv', ['-H', 'Accept: application/vnd.sdmx.data+csv']), 'utf8').split('\n')) {
  const c = parseLine(l.trim());
  if (COUNTRIES.has(c[1]) && c[2] === 'EMP_TEMP' && c[4] === '_T' && c[5] === '_T' && (!oecd[c[1]] || oecd[c[1]].year < Number(c[8]))) {
    oecd[c[1]] = { year: Number(c[8]), value: Number(c[9]) / 100 };
  }
}
const noEmployees = [];
for (const iso of [...COUNTRIES].sort()) {
  if (europe[iso]) {
    continue;
  }
  const own = branches[iso];
  // The OECD asks every country for the same thing, a contract with an end date. The ILO takes what a survey calls temporary: in
  // Australia and Japan that is several times as many.
  if (oecd[iso]) {
    put(iso, oecd[iso].value, oecd[iso].year, 'oecd_temporary', 'DSD_TEMP@DF_TEMP_I, ' + iso + ', EMP_TEMP, all ages, ' + oecd[iso].year, 'measured');
  } else if (own) {
    put(iso, own.whole, own.year, 'ilostat_contracts', 'EES_TEES_SEX_IND_JBC_NB_A, survey ' + own.source + ', ' + own.year + ': ' + own.temp + ' with an end date, ' + own.perm + ' without, thousand', 'measured');
  } else if (shareOnly[iso]) {
    put(iso, shareOnly[iso].cells.all / 100, shareOnly[iso].year, 'ilostat_temporary', 'EES_XTMP_SEX_RT_A, survey ' + shareOnly[iso].source + ', ' + shareOnly[iso].year, 'measured');
  } else {
    continue;
  }
  const has = hasOf(iso);
  if (!has) {
    noEmployees.push(iso);
    continue;
  }
  const p = scaled(iso, add(own?.offsets ?? usual, gap), wholes[iso].whole, has);
  groups[iso] = {};
  for (const g of GROUPS) {
    groups[iso][g] = p[g] * has[g].share;
    facts.push([iso, 'temporary_share_by_group', g, r4(groups[iso][g]), 'share', wholes[iso].year, own ? 'ilostat_contracts' : wholes[iso].source,
      (own ? 'Branches in EES_TEES_SEX_IND_JBC_NB_A, ' + own.year : 'The share of all employees, spread like the median of ' + rest.length + ' countries with branches') + '; employees among the workers of each occupation: EES_TEES_SEX_OCU_NB_A ' + employees[iso].year, 'estimated', own ? 'm_temporary_by_branch' : 'm_temporary_fill', 'Share of all workers of this group, the self-employed among them, whose job has an end date']);
  }
}

// ---- checks
for (const [iso, { whole, year, source }] of Object.entries(wholes).sort()) {
  const fromIlo = shareOnly[iso] && { id: 'ilostat_temporary', value: shareOnly[iso].cells.all / 100, year: shareOnly[iso].year };
  // ILO's two tables come from the same survey, so they can't check each other.
  const second = europe[iso] ? (oecd[iso] ? { id: 'oecd_temporary', ...oecd[iso] } : fromIlo) : source === 'oecd_temporary' ? fromIlo : undefined;
  if (second) {
    const points = 100 * (second.value - whole);
    checks.push([iso, 'temporary_share', '', 'second_source', second.id, r4(second.value), (100 * (second.value - whole) / Math.max(whole, 0.001)).toFixed(1), Math.abs(points) <= 1.5 ? 'agrees' : 'differs_open', WHO, READ, Math.abs(points).toFixed(1) + ' points apart' + (second.year === year ? '' : ', other years') + (Math.abs(points) > 1.5 ? '. The two do not count the same jobs; which ones was not traced' : ''), second.year, r4(whole)]);
  } else {
    checks.push([iso, 'temporary_share', '', 'range', '', '', '', whole <= 0.8 ? 'no_second_source' : 'differs_open', WHO, READ, whole <= 0.8 ? 'From 0 to 80%. No second source' : 'More than 80%, which is hard to believe', '', '']);
  }
}
for (const [iso, by] of Object.entries(groups).sort()) {
  const ok = Object.values(by).every((v) => v >= 0 && v <= 1);
  checks.push([iso, 'temporary_share_by_group', '', 'range', '', '', '', ok ? 'no_second_source' : 'differs_open', WHO, READ, 'All from 0 to 1. No second source by kind of work', '', '']);
}

const p1 = (x) => x.toFixed(1);
const METHODS = [
  ['m_temporary_by_group', 'Jobs with an end date, by kind of work, Europe', 'Eurostat counts employees with an end date in nine large occupation groups. We divide them by all workers there, the self-employed among them, and put the occupations together to our groups, weighted by how many people of each work in the country.\n\nSmall numbers\nWhere Eurostat hides a number because too few people were asked, we take what is left of the total and spread it over the hidden occupations.', 's_g = sum over occupations of jobs x temporary / workers, over all jobs of the group', 'temporary_share_by_group'],
  ['m_temporary_by_branch', 'Jobs with an end date, by kind of work, outside Europe', 'The ILO has them by branch, not by occupation. A group gets the shares of the branches in which its people work. Then we add what occupations change within a branch, as seen in ' + both.length + ' European countries that have both tables: a manager in a hotel has an end date less often than a waiter. One common factor makes all groups together give back the share of all employees. At last we multiply by the share of employees among the workers of the group.\n\nWhich total\nWhere the OECD has the country, its share of all employees is used: it asks for contracts with an end date. The ILO takes what each survey calls temporary, which in Australia and Japan is far more.\n\nHow good it is\nWe worked out each of those European countries from the others. The groups were ' + p1(miss.filled) + ' points off, against ' + p1(miss.alike) + ' when everybody is treated alike.', 'odds of g = odds of its branches x gap within branches x one common factor', 'temporary_share|group_by_sector|employment_by_sector'],
  ['m_temporary_fill', 'Jobs with an end date, by kind of work, where only one number is known', 'For these countries only the share of all employees is published. We spread it over the groups as in the middle one of ' + rest.length + ' countries outside Europe with branches, and one common factor makes the groups give back the share of all employees.', 'odds of g = median odds of g elsewhere x one common factor', 'temporary_share'],
];
const SOURCES = [
  ['eurostat_temporary', 'Temporary employees, employees and all workers by occupation (lfsa_etgais, lfsa_eegais, lfsa_egais)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/lfsa_etgais/default/table', 'Eurostat copyright notice and free re-use of data'],
  ['ilostat_contracts', 'Employees by branch and type of job contract', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['ilostat_temporary', 'Share of temporary employees', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['oecd_temporary', 'Employment by permanency of the job: incidence', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TEMP%40DF_TEMP_I&df[ag]=OECD.ELS.SAE', 'OECD terms and conditions'],
];
const TEX = [
  ['m_temporary_by_group', 's_g = \\dfrac{\\sum_m E_{g,m}\\, t_m}{\\sum_m E_{g,m}}, \\quad t_m = \\dfrac{T_m}{W_m}', 's_g: share of the workers of group g whose job has an end date [temporary_share_by_group] | E_{g,m}: workers of group g in occupation m [workers] | T_m: employees with an end date [temporary_employees] | W_m: all workers [workers]', '', ''],
  ['m_temporary_by_branch', 's_g = a_g\\, p_g, \\quad o(p_g) = k\\, o(b_g)\\, \\operatorname{median}\\left(\\dfrac{o(p_{g,d})\\, o(p)}{o(b_{g,d})\\, o(p_d)}\\right)', 's_g: share of the workers of group g whose job has an end date [temporary_share_by_group] | a_g: share of employees among them [employee_share] | p_g: share of its employees with an end date [share_of_employees] | b_g: the same from the branches they work in [share_in_branches] | p: share of all employees [temporary_share] | o: odds, the share over one less the share [odds] | k: one common factor, so that the groups give back p [common_factor] | p_d, p_{g,d}, b_{g,d}: the same in European countries that have both tables', '', ''],
  ['m_temporary_fill', 's_g = a_g\\, p_g, \\quad o(p_g) = k\\, \\operatorname{median}(o(p_{g,d}))', 's_g: share of the workers of group g whose job has an end date [temporary_share_by_group] | a_g: share of employees among them [employee_share] | p_g: share of its employees with an end date [share_of_employees] | p_{g,d}: the same in countries outside Europe with branches | o: odds, the share over one less the share [odds] | k: one common factor, so that the groups give back the share of all employees [common_factor]', '', ''],
];
const csv = (h, list) => h + '\n' + list.map((r) => r.map(quote).join(',')).join('\n') + '\n';
export {facts};
if (import.meta.main) {
writeFileSync('data/facts/labour_temporary.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/labour_temporary.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/methods/temporary_jobs.csv', csv('method_id,title,explanation,formula,inputs', METHODS));
writeFileSync('data/sources/temporary_jobs.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
const show = (iso) => iso + ' ' + (100 * wholes[iso].whole).toFixed(1) + '%: ' + GROUPS.map((g) => g + ' ' + (100 * (groups[iso]?.[g] ?? NaN)).toFixed(1)).join(', ');
console.log(JSON.stringify({ facts: facts.length, europe: Object.keys(europe).length, branches: rest.length, only: Object.keys(wholes).length - Object.keys(europe).length - rest.length, both: both.length, miss, gap, noEmployees, open: checks.filter((c) => c[7] === 'differs_open').map((c) => c[0] + ' ' + c[5] + '/' + c[12]), agrees: checks.filter((c) => c[7] === 'agrees').length, show: ['ROU', 'DEU', 'ESP', 'USA', 'IND', 'KOR', 'NGA', 'JPN', 'ZAF'].filter((i) => wholes[i]).map(show) }, null, 1));
await save();
}
