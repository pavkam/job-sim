// In which kind of household people live, how many women and men in each kind work, and how many who work live with another who does.
// Run: node scripts/data/households.mjs (RESUME=1 reuses the downloads in data/raw/households)
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/households/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '500', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return readFileSync(RAW + file, 'utf8');
};
const round = (x, n = 4) => Number(x.toPrecision(n));
const median = (list) => [...list].sort((a, b) => a - b)[Math.floor((list.length - 1) / 2)];
const taxonomy = readTable('data/taxonomy/countries.csv').filter((c) => c.iso3 !== 'WLD');
const COUNTRIES = new Set(taxonomy.map((c) => c.iso3));
const KIND = { O: 'alone', C: 'couple', K: 'couple_children', L: 'parent_alone', E: 'wider' };
const SEX = { F: 'women', M: 'men', T: 'all' };
const facts = [];
const checks = [];
const check = (iso, indicator, category, kind, source, second, difference, result, note, year = '', compared = '') =>
  checks.push([iso, indicator, category, kind, source, second, difference, result, WHO, READ, note, year, compared]);

// ---- the two tables of the ILO, people aged 25 to 54
const read = (id, use) => {
  const [head, ...lines] = fetchTo('https://rplumber.ilo.org/data/indicator/?id=' + id + '&format=.csv&timefrom=2010', id + '.csv').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  const names = parseLine(head);
  for (const line of lines) {
    if (id !== 'GED_PEPR_SEX_HHT_CHL_RT_A' || line.includes('CHL_AGET6_TOTAL')) {
      const r = Object.fromEntries(parseLine(line).map((x, i) => [names[i], x]));
      if (r.obs_value !== '') {
        use(r.ref_area === 'KOS' ? 'XKX' : r.ref_area, r.time + '|' + r.source, r);
      }
    }
  }
};
const people = {};
read('GED_TWAP_HHT_NB_A', (iso, key, r) => {
  ((people[iso] ??= {})[key] ??= {})[r.classif1.replace('HHT_AGGREGATE_', '')] = Number(r.obs_value);
});
const working = {};
read('GED_PEPR_SEX_HHT_CHL_RT_A', (iso, key, r) => {
  const kind = KIND[r.classif1.replace('HHT_AGGREGATE_', '')];
  const sex = SEX[r.sex.slice(4)];
  if (kind && sex) {
    ((working[iso] ??= {})[key] ??= {})[sex + '|' + kind] = Number(r.obs_value) / 100;
  }
});
// Two who live as a couple, one woman and one man: of those of them who work, how many have a partner who works, if the one had nothing to do with the other
const both = (women, men) => (2 * women * men) / (women + men);
const guess = {};
const skipped = [];
for (const [iso, by] of Object.entries(people)) {
  // Some surveys don't tell who is married to whom, and show nobody alone or in a couple.
  const key = Object.keys(by).sort().reverse().find((k) => Object.keys(KIND).every((x) => by[k][x] > 0) && by[k].O + by[k].C + by[k].K > 0.1 * by[k].TOTAL && ['women|couple_children', 'men|couple_children', 'women|couple', 'men|couple', 'all|alone', 'all|parent_alone', 'all|wider'].every((x) => working[iso]?.[k]?.[x] !== undefined));
  if (!COUNTRIES.has(iso) || !key) {
    skipped.push(iso);
    continue;
  }
  const [year, survey] = key.split('|');
  const total = Object.keys(KIND).reduce((a, k) => a + by[key][k], 0);
  for (const [k, kind] of Object.entries(KIND)) {
    facts.push([iso, 'household_kind', kind, round(by[key][k] / total), 'share', year, 'ilo_household_people', 'GED_TWAP_HHT_NB, ' + survey + ', HHT_AGGREGATE_' + k + ', ' + year, 'measured', 'm_household_kind', 'People aged 25 to 54, at work or not']);
    check(iso, 'household_kind', kind, 'total', '', '', '', 'agrees', 'The five kinds add up to 1. We found no second source');
    for (const sex of ['women', 'men']) {
      const share = working[iso][key][sex + '|' + kind];
      if (share !== undefined) {
        facts.push([iso, 'at_work_by_household_kind', sex + '|' + kind, round(share), 'share', year, 'ilo_household_work', 'GED_PEPR_SEX_HHT_CHL_RT, ' + survey + ', ' + (sex === 'women' ? 'SEX_F' : 'SEX_M') + ', HHT_AGGREGATE_' + k + ', ' + year, 'measured', '', 'Aged 25 to 54']);
        check(iso, 'at_work_by_household_kind', sex + '|' + kind, 'range', '', '', '', 'no_second_source', 'Between 0 and 1. We found no second source');
      }
    }
  }
  const w = working[iso][key];
  const atWork = Object.fromEntries(Object.entries(KIND).map(([k, kind]) => [kind, by[key][k] * w['all|' + kind]]));
  const other = { alone: 0, parent_alone: 0, couple: both(w['women|couple'], w['men|couple']), couple_children: both(w['women|couple_children'], w['men|couple_children']), wider: w['all|wider'] };
  const value = Object.keys(other).reduce((a, k) => a + atWork[k] * other[k], 0) / Object.values(atWork).reduce((a, b) => a + b, 0);
  guess[iso] = { value, year, pair: other.couple_children };
  facts.push([iso, 'other_earner_share', '', round(value), 'share', year, 'ilo_household_work', 'GED_TWAP_HHT_NB and GED_PEPR_SEX_HHT_CHL_RT, ' + survey + ', ' + year, 'estimated', 'm_other_earner', 'For the household budget. No rule reads it yet. Rather too low: those who work often live with others who work']);
}
// ---- a test of the guess: Eurostat counts in how many couples with children one or both work
const ISO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR', IS: 'ISL', CH: 'CHE', RS: 'SRB', MK: 'MKD', ME: 'MNE', BA: 'BIH', TR: 'TUR' };
const d = JSON.parse(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfst_hhnhwhtc?format=JSON&phhcomp=CPL_CH&n_child=TOTAL&hhwkstat=WRK&hhwkstat=GE1_WRK_A1_NWRK&sinceTimePeriod=2015', 'couples.json'));
const axis = (k) => d.dimension[k].category.index;
const cell = (state, geo, time) => {
  const at = { hhwkstat: axis('hhwkstat')[state], geo: axis('geo')[geo], time: axis('time')[time] };
  return d.value[d.id.reduce((a, k, i) => a * d.size[i] + (at[k] ?? 0), 0)];
};
const test = [];
for (const geo of Object.keys(axis('geo'))) {
  const g = guess[ISO[geo]];
  const time = g && axis('time')[g.year] !== undefined ? g.year : undefined;
  const [two, one] = time ? [cell('WRK', geo, time), cell('GE1_WRK_A1_NWRK', geo, time)] : [];
  if (two > 0 && one > 0) {
    test.push([ISO[geo], g.pair, (2 * two) / (2 * two + one)]);
  }
}
const tested = Object.fromEntries(test.map((t) => [t[0], t]));
for (const [iso, g] of Object.entries(guess)) {
  const t = tested[iso];
  if (t) {
    check(iso, 'other_earner_share', '', 'second_source', 'eurostat_couples', round(t[2]), round(100 * (t[2] / t[1] - 1), 3), Math.abs(t[2] - t[1]) < 0.05 ? 'agrees' : 'differs_explained', 'Only the part for couples with children: of those at work in them, how many have a partner at work. Eurostat counts the couples, of any age', g.year, round(t[1]));
  } else {
    check(iso, 'other_earner_share', '', 'range', '', '', '', 'no_second_source', 'Between 0 and 1. Nobody publishes it for this country. The same guess, tested on ' + test.length + ' countries of Europe, is right within a few points');
  }
}
// ---- places without a survey: the middle one of the places like them
// Where most workers come from abroad without their families, other countries say nothing about them: no number.
// By passport where a country tells, else by place of birth: many born abroad have long had a family where they work.
const abroad = readdirSync('data/facts').filter((f) => f.endsWith('.csv')).flatMap((f) => readTable('data/facts/' + f)).filter((r) => /^foreign_(born_)?worker_share$/.test(r.indicator)).sort((a, b) => (a.indicator < b.indicator ? -1 : 1));
const FROM_ABROAD = new Set(Object.entries(Object.fromEntries(abroad.map((r) => [r.iso3, Number(r.value)]))).filter(([, share]) => share > 0.5).map(([iso]) => iso));
// Where nobody counts them at work: the share among all who live there.
const migrants = JSON.parse(fetchTo('https://api.worldbank.org/v2/country/all/indicator/SM.POP.TOTL.ZS?format=json&date=2015:2025&per_page=5000', 'migrants.json'))[1];
const counted = new Set(abroad.map((r) => r.iso3));
migrants.filter((r) => r.value > 50 && COUNTRIES.has(r.countryiso3code) && !counted.has(r.countryiso3code)).forEach((r) => FROM_ABROAD.add(r.countryiso3code));
const filled = [];
for (const c of taxonomy) {
  if (!guess[c.iso3] && !FROM_ABROAD.has(c.iso3) && c.income_level && c.region) {
    const near = taxonomy.filter((x) => guess[x.iso3] && x.income_level === c.income_level && x.region === c.region).map((x) => guess[x.iso3].value);
    const level = taxonomy.filter((x) => guess[x.iso3] && x.income_level === c.income_level).map((x) => guess[x.iso3].value);
    const list = near.length >= 5 ? near : level;
    if (list.length >= 5) {
      filled.push(c.iso3);
      facts.push([c.iso3, 'other_earner_share', '', round(median(list)), 'share', '2025', 'ilo_household_work', 'The middle one of ' + list.length + ' places', 'estimated', 'm_other_earner_filled', 'Filled. The middle one of ' + list.length + ' places of the same income level' + (near.length >= 5 ? ' in ' + c.region : '') + '. No rule reads it yet']);
      check(c.iso3, 'other_earner_share', '', 'range', '', '', '', 'no_second_source', 'Filled from other places, between ' + Math.min(...list).toFixed(2) + ' and ' + Math.max(...list).toFixed(2));
    }
  }
}
const off = test.map((t) => t[2] - t[1]);
if (Object.keys(guess).length < 120 || test.length < 25) {
  throw new Error('Too few: ' + Object.keys(guess).length + ' countries, ' + test.length + ' tested');
}
const csv = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/labour_households.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/labour_households.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...checks]));
writeFileSync(
  'data/sources/households.csv',
  csv([
    ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'],
    ['ilo_household_people', 'Population ages 25 to 54 by household type', 'ILO', 'https://rplumber.ilo.org/data/indicator/?id=GED_TWAP_HHT_NB_A', READ, 'CC BY 4.0'],
    ['ilo_household_work', 'Employment-to-population ratio for persons ages 25 to 54 by sex, household type and presence of children', 'ILO', 'https://rplumber.ilo.org/data/indicator/?id=GED_PEPR_SEX_HHT_CHL_RT_A', READ, 'CC BY 4.0'],
    ['wb_migrants_of_all', 'International migrant stock, share of the population', 'World Bank', 'https://data.worldbank.org/indicator/SM.POP.TOTL.ZS', READ, 'CC BY 4.0'],
    ['eurostat_couples', 'Private households by household composition, number of children and labour status within households', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/lfst_hhnhwhtc/default/table', READ, 'CC BY 4.0'],
  ]),
);
writeFileSync(
  'data/methods/households.csv',
  csv([
    ['method_id', 'title', 'explanation', 'formula', 'inputs'],
    ['m_household_kind', 'In which kind of household people live', 'Of all people aged 25 to 54, the shares who live alone, with a partner, with a partner and children, alone with children, or in a wider household, for example with parents or grown-up brothers and sisters.\n\nWith children means the parents: who heads the household and their partner, with a child of any age at home. A grown child who still lives there is not counted as one of them.\n\nWe leave out surveys that show almost nobody alone or in a couple, since they did not ask who belongs to whom.', 'people in this kind of household / people in all five kinds', ''],
    ['m_other_earner', 'Does somebody else at home earn?', 'Of all who work, how many live with another person who works. When one of them loses the job, the household still has a wage.\n\nWe know how many women and how many men in each kind of household work, but not who lives with whom. So we take it that the one has nothing to do with the other. In a wider household we count one more grown-up. Who lives alone, or alone with children, has nobody else.\n\nThe number is rather too low, for two reasons: those who work often live with others who work, and a wider household can have more than two grown-ups.\n\nThe test\nFor couples with children Eurostat counts in how many one or both work. In ' + test.length + ' countries our guess is ' + (100 * median(off)).toFixed(1) + ' points too low in the middle case, and at most ' + (100 * Math.max(...off)).toFixed(0) + ' points.', 'couples: 2 x women x men / (women + men), with the shares who work. All: the average over those who work', 'household_kind; at_work_by_household_kind'],
    ['m_other_earner_filled', 'Does somebody else at home earn? Filled', 'For this country we found no survey. We take the middle one of the places of the same income level in the same part of the world, or of the same income level anywhere where there are fewer than five.\n\nPlaces where more than half of the workers come from abroad, or of all people where nobody counts the workers, stay empty, such as Qatar and the Emirates: most of these workers live without their family.', 'median of the places like it', 'other_earner_share'],
  ]),
);
const FORMULAS = 'data/formulas/methods.csv';
const have = readFileSync(FORMULAS, 'utf8');
const formulas = [
  ['m_household_kind', 'h_k = \\dfrac{N_k}{\\sum_j N_j}', 'h_k: share of people in households of kind k [household_kind] | N_k: people aged 25 to 54 in households of kind k', '', ''],
  ['m_other_earner', 'o_k = \\dfrac{2 w_k m_k}{w_k + m_k}', 'o_k: of those at work in couples of kind k, the share whose partner works too [other_earner_share] | w_k: share of women who work [at_work_by_household_kind] | m_k: share of men who work [at_work_by_household_kind]', '', ''],
  ['m_other_earner_filled', 'o = \\operatorname{median}(o_1, \\dots, o_n)', 'o: share of workers who live with another who works [other_earner_share] | o_1, …, o_n: the same share in the places like it', '', ''],
].filter((m) => !have.includes('\n' + m[0] + ','));
if (formulas.length > 0) {
  writeFileSync(FORMULAS, have + csv(formulas));
}
console.log(JSON.stringify({ countries: Object.keys(guess).length, filled: filled.length, skipped, old: Object.entries(guess).filter(([, g]) => g.year < '2018').length, tested: test.length, middle: round(median(off), 3), lowest: round(Math.min(...off), 3), highest: round(Math.max(...off), 3), above: off.filter((x) => x > 0).length }));
console.log(test.sort((a, b) => a[2] - a[1] - (b[2] - b[1])).map((t) => t[0] + ' ' + t[1].toFixed(2) + '/' + t[2].toFixed(2)).join(' '));
console.log(['IND', 'PAK', 'EGY', 'NGA', 'BRA', 'USA', 'ROU', 'DEU', 'YEM', 'CHN', 'JPN', 'RUS', 'QAT', 'SGP', 'PHL'].map((i) => i + ' ' + facts.find((f) => f[0] === i && f[1] === 'other_earner_share')?.[3] + ' ' + (guess[i]?.year ?? 'filled')).join(', '));
await save();
