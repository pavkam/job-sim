// A second reading of job and industry shares that changed on 2 January 2027.
// node scripts/data/review_jobs_and_industries.mjs [--write] [--verify] [--detail]
// The files lie in data/raw/g11 and data/raw/g10, see docs/research/review_jobs_and_industries.md. Without one its records stay open.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import bases from '../sources/industry-bases.json' with { type: 'json' };
import world from '../sources/world-inputs.json' with { type: 'json' };
import { parseLine } from './lib/csv.mjs';
import * as sums from './lib/jobs-and-industries.mjs';
import { tells } from './lib/per-worker.mjs';
import { key, review } from './lib/review-edition.mjs';
import { readTable } from './lib/tables.mjs';

const RAW = 'data/raw/g11/';
const PEOPLE = RAW + 'kind_pay/public_workers.json';
const SURVEYS = RAW + 'check_ilo/EMP_TEMP_SEX_STE_ECO_NB_A.csv.gz';
const FOOD = RAW + 'food_factories/NV.MNF.FBTO.ZS.UN.json';
const BRANCHES = ['101', '201'].map(n => 'data/raw/g10/economy_ama/undata_' + n + '_USD.zip');
const added = 'sector_value_added';
const working = 'employment_by_sector';
const edition = await review(['sector_self_employed_share', 'gdp_share_by_group', 'investment_share_by_group', added, working], 'dev-2', '2027-01-02');
const { known } = edition;
const given = await review(['employment', 'workforce', 'employment_by_group', 'group_by_sector', 'pay_by_group'], 'dev-2', '2027-01-02');
const num = (iso3, indicator, category) => Number((known(iso3, indicator, category) ?? given.known(iso3, indicator, category))?.value ?? Number.NaN);

const FACTORIES = bases.mfg;
const REBUILT = ['DZA', 'AZE', 'ISR', 'MLT', 'OMN', 'PRY', 'ZWE', 'BMU', 'MHL'];
const OTHER_SERVICES = bases.groups.find(g => g.iso3 === 'COD' && g.kinds.includes('banking')).kinds;
const named = (iso3, kinds) => kinds.map(kind => [iso3, added, kind].join('/'));
const SCOPE = {
  2511: ['FIN/sector_self_employed_share/public_admin', 'EST/sector_self_employed_share/public_admin'],
  2513: ['gdp_share_by_group', 'investment_share_by_group'].flatMap(i => ['farming', 'factory', 'services', 'knowledge'].map(g => ['GUM', i, g].join('/'))),
  // The factory shares whose older check was made with an older account, as the archived calculation lists them
  2515: [...REBUILT.flatMap(c => named(c, FACTORIES.slice(0, bases.factories[c].checks))), ...named('VUT', ['hotels'])],
  2517: [...named('COD', [...FACTORIES.slice(1), ...OTHER_SERVICES]), ...named('LUX', [...FACTORIES.slice(1), 'banking', 'insurance'])],
  2525: Object.keys(world.results).filter(id => id.includes('/' + working + '/')),
};
const WANTED = { 2511: 2, 2513: 8, 2515: 30, 2517: 22, 2525: 17 };
const byId = new Map(edition.facts.map(f => [key(f), f]));
const findings = [];
const summary = {};
const near = (a, b, part) => Math.abs(a - b) <= part * Math.max(Math.abs(a), Math.abs(b));
/** Signs a record where the second number fits it, by the record's own digits or to a stated part of it, and reports it where not. */
function compare(ticket, id, second, fits, note, options = {}) {
  const fact = byId.get(id);
  if (!SCOPE[ticket].includes(id)) {
    return;
  }
  if (!fact || second === undefined || !Number.isFinite(second)) {
    findings.push({ id, why: 'not in the file, or the file is missing' });
  } else if (!fits(second, Number(fact.value))) {
    findings.push({ id, why: 'differs', ours: Number(fact.value), second });
  } else {
    edition.add(fact, second, note, { ...options, rounded: Number(fact.value) });
  }
}
const percent = (share, count = 4) => sums.digits(100 * share, count) + '%';

// ---- 2511, who works for themselves in public administration
const accounts = existsSync(PEOPLE) ? JSON.parse(readFileSync(PEOPLE, 'utf8')) : undefined;
const inAccounts = (geo, item) => {
  const at = { geo, na_item: item, nace_r2: 'O', time: '2025', unit: 'THS_PER', freq: 'A' };
  const index = accounts?.id.reduce((sum, name, i) => sum * accounts.size[i] + accounts.dimension[name].category.index[at[name]], 0);
  return accounts?.value[index];
};
const survey = { FIN: {}, EST: {} };
if (existsSync(SURVEYS)) {
  const [head, ...lines] = gunzipSync(readFileSync(SURVEYS)).toString().split(/\r?\n/);
  const names = parseLine(head);
  for (const line of lines.filter(l => /^(FIN|EST),.*,SEX_T,STE_AGGREGATE_\w+,ECO_ISIC4_O,2025,/.test(l))) {
    const row = Object.fromEntries(parseLine(line).map((cell, i) => [names[i], cell]));
    survey[row.ref_area][row.classif1.slice('STE_AGGREGATE_'.length)] = row.obs_value === '' ? undefined : Number(row.obs_value);
  }
}
for (const [iso3, geo] of [['FIN', 'FI'], ['EST', 'EE']]) {
  const [all, hired, own] = ['EMP_DC', 'SAL_DC', 'SELF_DC'].map(item => inAccounts(geo, item));
  const { TOTAL, X = 0, EES, SLF } = survey[iso3];
  const asked = (TOTAL - X - EES) / (TOTAL - X);
  const counted = (all - hired) / all;
  summary[iso3] = { accounts: { all, hired, own, share: counted }, survey: { ...survey[iso3], share: asked } };
  if (own !== undefined || SLF !== undefined) {
    throw new Error(iso3 + ' has a count of its own now');
  }
  const inFinland = iso3 === 'FIN';
  compare(
    2511,
    SCOPE[2511].find(id => id.startsWith(iso3)),
    inFinland ? counted : asked,
    (second, ours) => sums.digits(second, 4) === ours,
    inFinland
      ? 'Eurostat’s domestic accounts count ' + 1000 * all + ' people at work in 2025 and as many employees. That leaves nobody, to the nearest hundred. The labour force survey asks people who live in Finland: there ' + percent(asked) + ' are left. Both counts of the self-employed are blank, so each share is what remains'
      : 'The labour force survey has ' + TOTAL + ' thousand at work and ' + EES + ' thousand employees in 2025, and no line for unknown status. What remains is ' + percent(asked) + '. Its own count is left out as too few. Eurostat’s domestic accounts leave ' + percent(counted) + ', about ' + Math.round(1000 * (all - hired)) + ' people',
  );
}

// ---- 2513, what the workers of Guam add
{
  const kinds = readTable('data/taxonomy/sectors.csv').map(s => s.id);
  const groups = readTable('data/taxonomy/groups.csv').map(g => g.id);
  const nought = value => (Number.isFinite(value) ? value : 0);
  const people = groups.map(g => nought(num('GUM', 'employment_by_group', g)));
  const inside = kinds.map(k => {
    const row = groups.map(g => nought(num('GUM', 'group_by_sector', k + '|' + g)));
    return row.some(one => one > 0) ? row : people;
  });
  const perKind = kinds.map(k => nought(num('GUM', working, k)));
  const adds = kinds.map(k => nought(num('GUM', added, k)));
  const jobs = sums.fitted(perKind, people, inside, 40);
  const pay = groups.map(g => nought(num('GUM', 'pay_by_group', g)));
  const result = sums.addedBy(jobs, pay, adds, groups.indexOf('farming'), kinds.indexOf('agri'));
  const left = jobs.map((row, k) => Math.abs(sums.sumOf(row) - perKind[k]));
  const short = groups.map((_, g) => Math.abs(sums.sumOf(jobs.map(row => row[g])) - people[g]));
  summary.GUM = { added: sums.sumOf(adds), jobs: sums.sumOf(perKind), groups: sums.sumOf(people), ...result, worstBusiness: Math.max(...left), worstGroup: Math.max(...short) };
  for (const [g, group] of groups.entries()) {
    for (const indicator of ['gdp_share_by_group', 'investment_share_by_group']) {
      compare(
        2513,
        ['GUM', indicator, group].join('/'),
        result.shares[g],
        (second, ours) => sums.places(second, 6) === ours,
        'We fitted Guam’s jobs by business and group again in 40 rounds and handed what each business adds to its groups by what they earn there. ' +
          (result.limited
            ? 'Farmers would get ' + percent(result.before) + ', more than all of farming adds, so they are held to that and the others share the rest'
            : 'Farmers get less than all of farming adds, so the limit on them changes nothing') +
          (indicator === 'investment_share_by_group' ? '. That investment follows the same shares is assumed, and no source can test it' : '. The jobs and pay behind it are partly estimates'),
      );
    }
  }
}

// ---- 2515 and 2517, what each kind of factory and service adds
const jobsOf = (iso3, kind) => num(iso3, working, kind);
const publish = edition.facts.filter(f => f.indicator === added && ['eurostat_nama', 'oecd_nasu'].includes(f.source_id) && tells(f) && Number(f.value) > 0);
const typical = new Map();
/** What a worker adds in this kind of business, and how large it is, in the middle of the countries that publish it. */
const middle = kind => {
  if (!typical.has(kind)) {
    const rows = publish.filter(f => f.category === kind);
    const each = rows.map(f => Number(f.value) / jobsOf(f.iso3, kind)).filter(one => Number.isFinite(one) && one > 0);
    typical.set(kind, { worker: sums.median(each), size: sums.median(rows.map(f => Number(f.value))), countries: each.length });
  }
  return typical.get(kind);
};
const weigh = (iso3, kinds) => kinds.map(kind => (Number.isFinite(jobsOf(iso3, 'agri')) ? jobsOf(iso3, kind) * middle(kind).worker : middle(kind).size));

const EDITIONS = { DZA: [2024, 1000, 'Algeria'], AZE: [2025, 1000, 'Azerbaijan'], ISR: [2024, 1100, 'Israel'], MLT: [2025, 1000, 'Malta'], OMN: [2024, 400, 'Oman'], PRY: [2025, 1000, 'Paraguay'], ZWE: [2025, 1100, 'Zimbabwe'], BMU: [2024, 1000, 'Bermuda'], MHL: [2025, 200, 'Marshall Islands'], VUT: [2024, 400, 'Vanuatu'], LUX: [2025, 1000, 'Luxembourg'] };
const tables = new Map();
/** One line of a country's account over its GDP, with the footnotes that hang on it. */
function line(iso3, code) {
  const [year, series, name] = EDITIONS[iso3];
  const path = RAW + 'undata/table24_' + year + '.zip';
  if (!existsSync(path)) {
    return undefined;
  }
  if (!tables.has(year)) {
    tables.set(year, execFileSync('unzip', ['-p', path], { encoding: 'utf8', maxBuffer: 1e9 }).split(/\r?\n/).map(l => parseLine(l)));
  }
  const rows = tables.get(year);
  const find = item => rows.filter(r => r[0] === name && r[5] === String(year) && r[6] === String(series) && r[4] === item);
  const [[found, ...more], [gdp]] = [find(code), find('B.1*g')];
  if (!found || !gdp || more.length > 0) {
    throw new Error(iso3 + ' ' + code + ' is not one line');
  }
  const notes = (found[11] ?? '').split(',').filter(Boolean).map(n => rows.find(r => r[0] === n)?.[1] ?? '');
  return { share: Number(found[10]) / Number(gdp[10]), notes };
}
const foodRows = existsSync(FOOD) ? JSON.parse(readFileSync(FOOD, 'utf8'))[1] : [];
function foodPart(iso3) {
  const last = foodRows.filter(r => r.countryiso3code === iso3 && r.value !== null && Number(r.date) >= 2010).toSorted((a, b) => Number(b.date) - Number(a.date)).slice(0, 3);
  return { part: sums.sumOf(last.map(r => Number(r.value))) / last.length / 100, years: last.map(r => r.date).toReversed() };
}
for (const iso3 of REBUILT) {
  const made = line(iso3, 'C');
  if (!made || foodRows.length === 0) {
    SCOPE[2515].filter(id => id.startsWith(iso3)).forEach(id => findings.push({ id, why: 'not in the file, or the file is missing' }));
    continue;
  }
  const withMines = made.notes.some(n => /Mining/i.test(n));
  const kinds = withMines ? ['mining', ...FACTORIES] : FACTORIES;
  const first = sums.handOut(made.share, weigh(iso3, kinds));
  const factories = withMines ? made.share - first[0] : made.share;
  const { part, years } = foodPart(iso3);
  const others = sums.handOut(factories * (1 - part), weigh(iso3, FACTORIES.slice(1)));
  const shares = [factories * part, ...others];
  const stored = sums.sumOf(kinds.map(kind => num(iso3, added, kind)));
  summary[iso3] = { account: made.share, stored, food: part, years: years.join(' '), notes: made.notes };
  if (!near(made.share, stored, 1e-9)) {
    findings.push({ id: iso3, why: 'differs', ours: stored, second: made.share });
  }
  const [year, series] = EDITIONS[iso3];
  for (const [i, kind] of FACTORIES.entries()) {
    compare(
      2515,
      [iso3, added, kind].join('/'),
      shares[i],
      (second, ours) => near(second, ours, 1e-9),
      'We read line C of the UN’s table 2.4 again, ' + year + ', series ' + series + ': ' + percent(made.share) + ' of GDP' + (withMines ? ', with mining in it, which we took out first' : '') + '. ' +
        (i === 0 ? 'UNIDO gives food, drink and tobacco ' + percent(part) + ' of factories, the mean of ' + years.join(', ') : 'After food, the other four share the rest by ' + (Number.isFinite(jobsOf(iso3, 'agri')) ? 'their workers and what one adds elsewhere' : 'their usual size elsewhere, as nobody counted workers')) +
        '. All five add up to the line. The split is an estimate',
      { source: i === 0 ? 'wb_wdi_unido_food' : 'undata_accounts' },
    );
  }
}
{
  const fed = line('VUT', 'I');
  const shares = fed && sums.handOut(fed.share, weigh('VUT', ['hotels', 'food_service']));
  compare(2515, 'VUT/' + added + '/hotels', shares?.[0], (second, ours) => near(second, ours, 1e-9), 'We read line I of the UN’s table 2.4 again, 2024, series 400: hotels and restaurants are ' + percent(fed?.share) + ' of GDP. Hotels get their part by workers and what one adds elsewhere, so the split is an estimate');
}

// DR Congo has only the broad branches of the UN's main table.
const branch = {};
if (BRANCHES.every(path => existsSync(path))) {
  for (const path of BRANCHES) {
    for (const text of execFileSync('unzip', ['-p', path], { encoding: 'utf8', maxBuffer: 1e9 }).split(/\r?\n/)) {
      if (/^"Democratic Republic of the Congo","2024",/.test(text)) {
        const [, , item, amount] = parseLine(text);
        branch[item] = Number(amount);
      }
    }
  }
}
const ofCongo = item => branch[item] / branch['Gross Domestic Product (GDP)'];
const archived = (iso3, kinds) => {
  const group = bases.groups.find(g => g.iso3 === iso3 && g.kinds[0] === kinds[0]);
  return group ? sums.sumOf(group.initial) : sums.sumOf(bases.factories[iso3].recorded.slice(1));
};
const GROUPS = [
  ['COD', FACTORIES.slice(1), 'factories other than food', () => ofCongo('Manufacturing (ISIC D)') * (1 - foodPart('COD').part)],
  ['COD', OTHER_SERVICES, 'finance, property, professions, the state and other services', () => ofCongo('Other Activities (ISIC J-P)')],
  ['LUX', FACTORIES.slice(1), 'factories other than food', () => line('LUX', 'C').share - num('LUX', added, 'mfg_food')],
  ['LUX', ['banking', 'insurance'], 'banks and insurers', () => line('LUX', 'K').share],
];
for (const [iso3, kinds, name, account] of GROUPS) {
  const now = account();
  const held = kinds.map(kind => num(iso3, added, kind));
  const [stored, before] = [sums.sumOf(held), archived(iso3, kinds)];
  const weights = weigh(iso3, kinds);
  const [fresh, kept] = [sums.handOut(now, weights), sums.handOut(stored, weights)];
  const gaps = kept.map((one, i) => one / held[i] - 1);
  summary[iso3 + ' ' + kinds[0]] = { account: now, stored, before, accountOff: now / stored - 1, splitOff: Math.max(...gaps.map(Math.abs)) };
  for (const [i, kind] of kinds.entries()) {
    compare(
      2517,
      [iso3, added, kind].join('/'),
      fresh[i],
      (second, ours) => near(kept[i], ours, 1e-9) && near(second, ours, 1e-4),
      'We shared out ' + name + ' again by the workers counted now and what one adds elsewhere. The account gives them ' + percent(now, 7) + ' of GDP, our records add up to ' + percent(stored, 7) + ' and the edition before to ' + percent(before, 7) + '. The gaps come from rounding. With our own sum the share is the same to the last digit. The split is an estimate',
    );
  }
}

// ---- 2525, the world's workers by kind of business
{
  const people = iso3 => {
    const [jobs, force] = [num(iso3, 'employment'), num(iso3, 'workforce')];
    return Number.isFinite(jobs) ? jobs : force;
  };
  let same = 0;
  const shares = {};
  for (const id of SCOPE[2525]) {
    const kind = id.split('/')[2];
    const rows = edition.facts.filter(f => f.indicator === working && f.category === kind && f.iso3 !== 'WLD').map(f => ({ id: key(f), value: Number(f.value), weight: people(f.iso3) }));
    const now = sums.meanBy(rows);
    const then = sums.meanBy(rows.map(r => ({ ...r, value: world.changes[r.id] ?? r.value })));
    const moved = rows.filter(r => r.id in world.changes).length;
    shares[kind] = { now: now.mean, then: then.mean, moved };
    if (sums.digits(then.mean, 6) !== world.results[id] || now.count !== 180) {
      findings.push({ id, why: 'the edition before differs', ours: world.results[id], second: then.mean, count: now.count });
      continue;
    }
    same += sums.digits(now.mean, 6) === world.results[id] ? 1 : 0;
    compare(
      2525,
      id,
      now.mean,
      (second, ours) => sums.digits(second, 6) === ours,
      'We worked out the mean of ' + now.count + ' economies again, each counted by its workers. The edition before gives ' + sums.digits(then.mean, 6) + ', as it was recorded. ' + (moved === 0 ? 'No country changed since' : moved + ' countries changed since') + '. Many of the shares behind it are estimates',
    );
  }
  summary.world = { unchanged: same, changed: SCOPE[2525].length - same, economies: new Set(Object.keys(world.changes).map(id => id.slice(0, 3))).size, deltas: Object.keys(world.changes).length, shares };
}

const reviewed = new Set(edition.checks.map(key));
for (const [ticket, ids] of Object.entries(SCOPE)) {
  console.log(ticket, 'records', ids.length, 'of', WANTED[ticket], 'checked', ids.filter(id => reviewed.has(id)).length);
}
if (process.argv.includes('--detail')) {
  console.log(JSON.stringify(summary, null, 1));
}
for (const f of findings) {
  console.log(' ', JSON.stringify(f));
}
if (process.argv.includes('--write')) {
  process.argv.push('--apply');
}
await edition.save();
