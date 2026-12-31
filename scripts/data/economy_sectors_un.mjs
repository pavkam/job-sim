// Value added of the 28 kinds of business for places without full accounts at the OECD or Eurostat.
// First choice: the accounts that the country itself reports to the UN, by section (Table 2.4, lib/undata.mjs). Mining, power,
// building, banks, homes, the state, schools and others each stand on their own there. Only what shares a section is split, by
// workers times what a worker in that kind adds elsewhere.
// Second choice, where a country reports none: the UN's main aggregates. The UN gives seven branches for every country: farming; mining, manufacturing and utilities, with
// manufacturing apart; building; trade with hotels and restaurants; transport with communication; and the rest.
// Before, a total for all industry was spread by the number of workers, and an oil well has hardly any.
// (1) Each branch keeps the size that the UN gives it.
// (2) Inside a branch the kinds of business share it by their workers times what a worker in that kind adds elsewhere: the
//     median of the countries with accounts of their own.
// (3) Mining is told from electricity and water by what the ground earns there: the World Bank's rents of oil, gas, coal and ores.
// Run: node scripts/data/economy_sectors_un.mjs, after economy_sectors.mjs and economy_sectors_tiva.mjs, which go first
// where they have figures of the country. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { readAma } from './lib/ama.mjs';
import { toCsv } from './lib/csv.mjs';
import { fewPeople } from './lib/few-people.mjs';
import { median } from './lib/fill.mjs';
import { tells } from './lib/per-worker.mjs';
import { readRents, wdi } from './lib/rents.mjs';
import { partIn, surveysOf } from './lib/surveys.mjs';
import { readAccounts } from './lib/undata.mjs';
import { readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const CHK = { checked_by: 'researcher-3', checked_on: READ };
const FACTS = 'data/facts/economy_sectors.csv';
const BRANCH = {
  A: { sectors: ['agri'], un: 'farming, forestry and fishing', isic: 'A-B' },
  BE: { sectors: ['mining', 'utilities'], un: 'mining and utilities', isic: 'C-E less D' },
  D: { sectors: ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'], un: 'manufacturing', isic: 'D' },
  F: { sectors: ['construction'], un: 'construction', isic: 'F' },
  GH: { sectors: ['wholesale', 'retail', 'hotels', 'food_service'], un: 'trade, hotels and restaurants', isic: 'G-H' },
  I: { sectors: ['transport', 'logistics', 'info_comms'], un: 'transport and communication', isic: 'I' },
  JP: { sectors: ['banking', 'insurance', 'real_estate', 'legal_account', 'prof_other', 'admin_support', 'public_admin', 'education', 'health', 'social_care', 'arts_sport', 'personal_household'], un: 'all other services', isic: 'J-P' },
};
const SECTORS = Object.values(BRANCH).flatMap((b) => b.sectors);
const r5 = (x) => +x.toPrecision(5);
const pct = (x) => (100 * x).toFixed(1) + '%';

const table = readTable(FACTS);
const va = table.filter((r) => r.indicator === 'sector_value_added');
const TIVA_FACTS = 'data/facts/economy_sectors_tiva.csv';
const tiva = readTable(TIVA_FACTS);
const FULL = new Set(['eurostat_nama', 'oecd_nasu']);
// The OECD has twelve more, but in ten large groups or with mining and power as one: there only those two are split anew by the
// UN's main aggregates, unless the country reports its sections.
const JOINED = new Set(['CHE', 'IDN', 'IRL', 'ISR', 'JPN', 'KOR', 'LUX', 'MEX', 'MLT', 'RUS', 'SAU', 'ZMB']);
if (!tiva.some((r) => r.iso3 === 'AGO' && r.indicator === 'sector_value_added')) {
  throw new Error('This script takes the rows it replaces out of the OECD file, and reads them too. Run economy_sectors_tiva.mjs first.');
}
const TIVA = new Set(tiva.filter((r) => r.indicator === 'sector_value_added').map((r) => r.iso3));
const full = new Set(va.filter((r) => FULL.has(r.source_id)).map((r) => r.iso3));

// What a worker adds in each kind of business against the average of the country, from accounts that tell the kinds apart.
const jobs = new Map();
for (const f of ['labour_more', 'labour_japan', 'economy_sectors_tiva']) {
  for (const r of readTable('data/facts/' + f + '.csv').filter((x) => x.indicator === 'employment_by_sector')) {
    (jobs.get(r.iso3) ?? jobs.set(r.iso3, {}).get(r.iso3))[r.category] = Number(r.value);
  }
}
const own = va.filter(tells);
const perWorker = {};
const usual = {};
for (const s of SECTORS) {
  const mine = va.filter((r) => r.category === s && (r.source_id === 'eurostat_nama' || r.source_id === 'oecd_nasu'));
  const list = own.some((r) => r.category === s) ? mine.filter(tells) : mine;
  perWorker[s] = median(list.map((r) => Number(r.value) / (jobs.get(r.iso3)?.[s] ?? NaN)).filter((x) => Number.isFinite(x) && x > 0));
  usual[s] = median(list.map((r) => Number(r.value)).filter((x) => x > 0));
}

// The World Bank: rents of what comes out of the ground, and manufacturing as a second source.
const factories = wdi('NV.IND.MANF.ZS');
const rentOf = readRents();

/**
 * What of mining and utilities together is mining: what the ground earns, or what so many miners would add, if that is more.
 * Utilities take what so many workers would add. What is left over goes to mining where the ground earns 1% of GDP or more,
 * and else to utilities, as where rivers make power for the neighbours.
 */
const miningAndPower = (share, rent, byMiners, byPower) => {
  const mining = rent ? Math.max(rent.v, Math.min(byMiners, 0.01)) : byMiners;
  const over = Math.max(0, share - mining - byPower);
  return (rent?.v ?? 0) >= 0.01 ? [mining + over, byPower] : [mining, byPower + over];
};

/** The sections of ISIC rev. 4 and the kinds of business in each. */
const SECTION = {
  A: { sectors: ['agri'], what: 'farming, forestry and fishing' },
  B: { sectors: ['mining'], what: 'mining' },
  C: { sectors: BRANCH.D.sectors, what: 'manufacturing' },
  'D+E': { sectors: ['utilities'], what: 'electricity, gas, water and waste' },
  F: { sectors: ['construction'], what: 'building' },
  G: { sectors: ['wholesale', 'retail'], what: 'trade' },
  H: { sectors: ['transport', 'logistics'], what: 'transport and storage' },
  I: { sectors: ['hotels', 'food_service'], what: 'hotels and restaurants' },
  J: { sectors: ['info_comms'], what: 'information and communication' },
  K: { sectors: ['banking', 'insurance'], what: 'finance and insurance' },
  L: { sectors: ['real_estate'], what: 'real estate' },
  M: { sectors: ['legal_account', 'prof_other'], what: 'professional services' },
  N: { sectors: ['admin_support'], what: 'support services' },
  O: { sectors: ['public_admin'], what: 'the state and defence' },
  P: { sectors: ['education'], what: 'education' },
  Q: { sectors: ['health', 'social_care'], what: 'health and social work' },
  'R+S+T': { sectors: ['arts_sport', 'personal_household'], what: 'other services' },
};
/** Sums that countries report where they do not tell the sections in them apart. */
const SUMS = { 'B+C+D+E': ['B', 'C', 'D+E'], 'G+H+I': ['G', 'H', 'I'], 'M+N': ['M', 'N'], 'O+P+Q': ['O', 'P', 'Q'] };
/**
 * One year of a country's accounts as parts of GDP: [{ codes, share }], a part being one section, or several where the country
 * gives only their sum. Undefined where a part is missing or they do not add up to the value added that it reports.
 */
const partsOf = ({ is: told }, iso) => {
  const is = { ...told };
  const gdp = is['B.1*g'];
  // A section that is empty, or nearly, though people work there is counted under another: the schools of Angola with its state.
  const workers = (code) => SECTION[code].sectors.reduce((a, s) => a + (jobs.get(iso)?.[s] ?? 0), 0);
  for (const code of Object.values(SUMS).flat()) {
    if (is[code] !== undefined && workers(code) > 0.005 && is[code] / gdp < 0.03 * workers(code)) {
      delete is[code];
    }
  }
  const v = { ...is, 'D+E': is.D === undefined && is.E === undefined ? undefined : (is.D ?? 0) + (is.E ?? 0) };
  // Some give electricity alone and leave water in the sum
  if (is.E === undefined && is.D !== undefined && is.B !== undefined && is['B+C+D+E'] !== undefined && is.C !== undefined) {
    v['D+E'] = is['B+C+D+E'] - is.B - is.C;
  }
  const parts = [];
  const summed = new Set(Object.values(SUMS).flat());
  for (const code of Object.keys(SECTION).filter((c) => !summed.has(c))) {
    parts.push({ codes: [code], share: v[code] / gdp });
  }
  for (const [sum, codes] of Object.entries(SUMS)) {
    const missing = codes.filter((c) => v[c] === undefined);
    codes.filter((c) => v[c] !== undefined).forEach((c) => parts.push({ codes: [c], share: v[c] / gdp }));
    if (missing.length) {
      const known = codes.reduce((a, c) => a + (v[c] ?? 0), 0);
      const rest = (v[sum] ?? NaN) - known;
      if (rest < 0.002 * gdp || !Number.isFinite(rest)) {
        // Nothing is left for the missing ones, so they sit in the others: the whole sum is one part.
        codes.filter((c) => v[c] !== undefined).forEach(() => parts.pop());
        parts.push({ codes, share: (v[sum] ?? known) / gdp });
      } else {
        parts.push({ codes: missing, share: rest / gdp });
      }
    }
  }
  // Professional and support services that are empty as a whole are among the other services.
  const none = parts.find((p) => p.codes.join() === 'M,N' && p.share < 0.03 * (workers('M') + workers('N')));
  if (none) {
    const other = parts.find((p) => p.codes.join() === 'R+S+T');
    other.codes = ['M', 'N', 'R+S+T'];
    other.share += none.share;
    parts.splice(parts.indexOf(none), 1);
  }
  const all = parts.reduce((a, p) => a + p.share, 0);
  const added = is['B.1g'] / gdp;
  return gdp > 0 && parts.every((p) => p.share >= -0.0005) && all > 0.6 && all < 1.15 && (!Number.isFinite(added) || Math.abs(all - added) < 0.06) ? { parts, all, added } : undefined;
};
const ama = readAma();
/** The parts of GDP by branch in one year of the UN's main aggregates. */
const branchesOf = (v) => ({ A: v.va_agri / v.gdp, BE: (v.va_mining_mfg_utilities - v.va_manufacturing) / v.gdp, D: v.va_manufacturing / v.gdp, F: v.va_construction / v.gdp, GH: v.va_trade_hotels / v.gdp, I: v.va_transport_comms / v.gdp, JP: v.va_other / v.gdp });
/**
 * Whether the country's own accounts replace the OECD trade tables: where those put over a tenth of GDP in other branches than the
 * UN does in the same year, as for Angola and Nigeria, or where mining and power have moved by over 5 points of GDP since, as in
 * the Emirates, whose last year at the OECD is 2022, with the highest oil price.
 */
const isApart = (iso, entry) => {
  const theirs = tiva.filter((r) => r.iso3 === iso && r.indicator === 'sector_value_added');
  const v = ama.get(iso)?.years.get(Number(theirs[0].year));
  const un = v && branchesOf(v);
  const off = un ? Object.entries(BRANCH).reduce((a, [b, { sectors }]) => a + Math.abs(un[b] - theirs.filter((r) => sectors.includes(r.category)).reduce((x, r) => x + Number(r.value), 0)), 0) / 2 : 0;
  const own = entry.parts.filter((p) => p.codes.every((c) => ['B', 'D+E'].includes(c))).reduce((a, p) => a + p.share, 0);
  const oecd = theirs.filter((r) => BRANCH.BE.sectors.includes(r.category)).reduce((a, r) => a + Number(r.value), 0);
  apart.push(iso + ' ' + pct(off) + ' (mining and power ' + pct(oecd) + ' in ' + theirs[0].year + ', now ' + pct(own) + ' in ' + entry.year + ')');
  return off > 0.1 || Math.abs(own - oecd) > 0.05;
};
const apart = [];
const strange = new Set(); // accounts that put over 12% of GDP elsewhere than the UN's main aggregates do
const far = []; // half the sum of the differences by branch between a country's accounts and the UN's main aggregates
const countries = readTable('data/taxonomy/countries.csv');
const { accounts, unknown } = readAccounts(countries.map((r) => [r.name, r.iso3]));
const reported = new Map();
const unused = new Map(); // accounts of places that keep the OECD's figures, to check those
for (const [iso, list] of accounts) {
  const entry = list.map((e) => ({ ...e, ...partsOf(e, iso) })).find((e) => e.parts && e.year >= 2017);
  const theirYears = ama.get(iso)?.years ?? new Map();
  const near = entry && [...theirYears.keys()].filter((y) => theirYears.get(y).va_other !== undefined).sort((a, b) => Math.abs(a - entry.year) - Math.abs(b - entry.year))[0];
  const v = near && Math.abs(near - entry.year) <= 2 && theirYears.get(near);
  const un = v && v.gdp > 0 && branchesOf(v);
  const inBranch = { A: ['A'], BE: ['B', 'D+E'], D: ['C'], F: ['F'], GH: ['G', 'I'], I: ['H', 'J'] };
  if (entry && un && !full.has(iso)) {
    const own = (codes) => entry.parts.filter((p) => p.codes.every((c) => codes.includes(c))).reduce((a, p) => a + p.share, 0);
    const pooled = entry.parts.some((p) => p.codes.length > 1 && Object.values(inBranch).filter((codes) => p.codes.some((c) => codes.includes(c))).length > 1);
    if (!pooled) {
      const off = Object.entries(inBranch).reduce((a, [b, codes]) => a + Math.abs(own(codes) - un[b]), 0) / 2;
      far.push([iso, off]);
      // Venezuela's put farms at 0.3% and the state at 0.1% of GDP, where a sixth of all people work.
      if (off > 0.12) {
        strange.add(iso);
      }
    }
  }
  if (entry && TIVA.has(iso) && !full.has(iso)) {
    unused.set(iso, entry);
  }
  if (entry && !full.has(iso) && !strange.has(iso) && (!TIVA.has(iso) || isApart(iso, entry))) {
    // The same accounts in the last year that the UN's main aggregates have, to compare like with like.
    const last = [...theirYears.keys()].filter((y) => theirYears.get(y).va_other !== undefined).sort((a, b) => b - a)[0];
    const same = list.filter((e) => e.year === last && e.series === entry.series).map((e) => ({ ...e, ...partsOf(e, iso) })).find((e) => e.parts);
    reported.set(iso, { ...entry, same });
  }
}

const meta = new Map(readTable('data/taxonomy/countries.csv').map((r) => [r.iso3, r]));
const surveyed = new Set(readTable('data/facts/labour_more.csv').filter((r) => r.indicator === 'employment_by_sector' && r.method_id === 'm_sector_split_own').map((r) => r.iso3));
/** People in a kind of business in which the newest survey of the country finds nobody. */
const few = (iso, s) => {
  const { sectors } = Object.values(SECTION).find((one) => one.sectors.includes(s));
  const all = (where) => sectors.reduce((a, k) => a + (jobs.get(where)[k] ?? 0), 0);
  const similar = [...surveyed].filter((other) => other !== iso && meta.get(other)?.income_level === meta.get(iso)?.income_level && all(other) > 0);
  return fewPeople({
    surveys: surveysOf(iso).map((survey) => ({ year: survey.year, part: partIn(survey, s, sectors) })).filter(({ part }) => part !== undefined),
    similar: similar.map((other) => (jobs.get(other)[s] ?? 0) / all(other)),
    section: all(iso),
    smallest: Math.min(...Object.values(jobs.get(iso)).filter((x) => x > 0)),
  }).people;
};
/** The usual size counts only for places without any survey. A survey that finds nobody means few people, not the car plants of a rich country. */
const weightIn = (iso) => (s) => (jobs.has(iso) ? (jobs.get(iso)[s] || few(iso, s)) * perWorker[s] : usual[s]);

/** The first choice: the sections that the country reports. Returns the shares and how each came about. */
const byAccounts = (iso, { parts, year, series }) => {
  const factoriesOf = new Map(tiva.filter((r) => r.iso3 === iso && r.indicator === 'sector_value_added' && SECTION.C.sectors.includes(r.category)).map((r) => [r.category, Number(r.value)]));
  const usualWeight = weightIn(iso);
  const weight = (s) => factoriesOf.get(s) ?? usualWeight(s);
  const rent = rentOf(iso);
  const rows = new Map();
  for (const { codes, share } of parts) {
    const kinds = codes.flatMap((c) => SECTION[c].sectors);
    const isPair = codes.join() === 'B,D+E';
    const w = isPair ? miningAndPower(share, rent, weight('mining'), weight('utilities')) : kinds.map(weight);
    const all = w.reduce((a, c) => a + c, 0);
    kinds.forEach((s, i) => {
      const alone = kinds.length === 1;
      const what = codes.map((c) => SECTION[c].what).join(', ');
      rows.set(s, { value: (Math.max(0, share) * w[i]) / all, year, source_id: 'undata_accounts', method_id: alone ? '' : 'm_sector_accounts', quality: alone ? 'measured' : 'estimated',
        locator: 'UNdata, National Accounts Official Country Data, Table 2.4, series ' + series + ', ISIC rev. 4 ' + codes.join('+') + ' over B.1*g, ' + year,
        note: alone ? '' : 'The country reports ' + what + ' as ' + pct(share) + ' of GDP; inside it split by ' + (isPair ? 'what the ground earns, ' + pct(rent?.v ?? 0) + ' of GDP.' : 'workers and what a worker adds in this kind of business elsewhere.') });
    });
  }
  return { rows, rent };
};

/** The second choice: the seven branches of the UN's main aggregates. A string says why there is no answer. */
const byBranches = (iso) => {
  const entry = ama.get(iso);
  const need = ['gdp', 'va_total', 'va_mining_mfg_utilities', 'va_manufacturing', 'va_construction', 'va_trade_hotels', 'va_transport_comms', 'va_other'];
  const year = entry && [...entry.years.keys()].sort((a, b) => b - a).find((y) => {
    const v = entry.years.get(y);
    // Macao and Monaco have no farms, and the UN leaves the field empty: 0 where the others make up the whole.
    const others = need.slice(2).filter((k) => k !== 'va_manufacturing').reduce((a, k) => a + (v[k] ?? NaN), 0);
    if (v.va_agri === undefined && Math.abs(others / v.va_total - 1) < 0.01) {
      v.va_agri = 0;
    }
    return Number.isFinite(v.va_agri) && need.every((k) => Number.isFinite(v[k])) && v.gdp > 0 && v.va_total > 0 && v.va_mining_mfg_utilities >= v.va_manufacturing;
  });
  if (!year) {
    return '';
  }
  const v = entry.years.get(year);
  const parts = {
    A: v.va_agri, BE: v.va_mining_mfg_utilities - v.va_manufacturing, D: v.va_manufacturing, F: v.va_construction,
    GH: v.va_trade_hotels, I: v.va_transport_comms, JP: v.va_other,
  };
  // Where banks' services are counted twice, the branches add up to more than the UN's own total: all are cut alike.
  const sum = Object.values(parts).reduce((a, x) => a + x, 0);
  const size = Object.fromEntries(Object.entries(parts).map(([b, x]) => [b, (x * Math.min(1, v.va_total / sum, v.gdp / sum)) / v.gdp]));
  if (Object.values(size).some((x) => x < 0)) {
    return 'a branch below 0';
  }
  const weight = weightIn(iso);
  const rent = rentOf(iso);
  const rows = new Map();
  let short; // the part left of what mining and utilities should take, where the branch is too small for both
  for (const [b, { sectors, isic, un }] of Object.entries(BRANCH).filter(([x]) => !JOINED.has(iso) || x === 'BE')) {
    const share = size[b];
    const w = b === 'BE' ? miningAndPower(share, rent, weight('mining'), weight('utilities')) : sectors.map(weight);
    const all = w.reduce((a, c) => a + c, 0);
    if (b === 'BE' && all > share * 1.001) {
      short = { part: share / all, all, share };
    }
    sectors.forEach((s, i) => {
      const alone = sectors.length === 1;
      const how = b === 'BE'
        ? 'Mining and utilities together are ' + pct(share) + ' of GDP. ' + (rent ? 'What the ground earns is ' + pct(rent.v) + ' of GDP (World Bank, mean of ' + rent.from + ' to ' + rent.to + '); utilities of this size would usually add ' + pct(weight('utilities')) + '.' + (short ? ' The branch is too small for both, so each was cut to ' + Math.round(100 * short.part) + '%.' : '') : 'No figure for what the ground earns, so split by workers.')
        : 'The branch, ' + un + ', is ' + pct(share) + ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
      rows.set(s, { value: (share * w[i]) / all, year, source_id: 'un_ama_branches', method_id: alone ? (iso === 'WLD' ? 'm_world_of_accounts' : '') : 'm_sector_un', quality: alone && iso !== 'WLD' ? 'modelled' : 'estimated',
        locator: 'UNdata, National Accounts Estimates of Main Aggregates, value added by economic activity, US dollars: ISIC rev. 3 ' + isic + ', over GDP, ' + year,
        note: (iso === 'WLD' ? 'The world is the sum of the countries that the UN lists. ' + (alone ? '' : how) : alone ? 'The UN takes over what the country reports and estimates what is missing.' : how).trim() });
    });
  }
  return { rows, rent, short, size };
};

const facts = [];
const checks = [];
const left = [];
const moved = [];
const tried = []; // the second choice where the first is known
for (const iso of [...new Set([...meta.keys(), 'WLD'])].sort()) {
  const told = reported.get(iso);
  if (full.has(iso) || (TIVA.has(iso) && !told)) {
    continue;
  }
  const guess = byBranches(iso);
  if (!told && typeof guess === 'string') {
    left.push(iso + (guess && ' (' + guess + ')'));
    continue;
  }
  const { rows, rent, short } = told ? byAccounts(iso, told) : guess;
  const size = typeof guess === 'string' ? undefined : guess.size;
  if (told && size && !JOINED.has(iso) && rows.get('mining').quality === 'measured') {
    tried.push({ iso, mining: Math.abs(rows.get('mining').value - guess.rows.get('mining').value), banks: Math.abs(['banking', 'insurance'].reduce((a, s) => a + rows.get(s).value - guess.rows.get(s).value, 0)), homes: Math.abs(rows.get('real_estate').value - guess.rows.get('real_estate').value) });
  }
  const shares = Object.fromEntries([...rows].map(([s, r]) => [s, r.value]));
  const shown = SECTORS.filter((s) => shares[s] !== undefined);
  for (const s of shown) {
    const { value, ...rest } = rows.get(s);
    facts.push({ iso3: iso, indicator: 'sector_value_added', category: s, value: r5(value), unit: 'share_of_gdp', ...rest });
  }
  const base = { iso3: iso, indicator: 'sector_value_added' };
  const none = { second_source_id: '', second_value: '', difference_pct: '', second_year: '', compared_value: '' };
  const total = shown.reduce((a, s) => a + shares[s], 0);
  if (shown.length === SECTORS.length) {
    checks.push({ ...base, ...none, category: '', check: 'total', second_value: r5(total), difference_pct: +((total - 1) * 100).toFixed(2), result: total > 0.75 && total < 1.08 ? 'differs_explained' : 'differs_open', ...CHK,
      note: 'The 28 kinds of business add up to ' + total.toFixed(2) + ' of GDP: the rest is taxes less subsidies on products, which belong to no kind of business.' });
  }
  const mfgYears = factories.get(iso);
  const year = rows.get(shown[0]).year;
  const mfgYear = mfgYears && [...mfgYears.keys()].sort((a, b) => Math.abs(a - year) - Math.abs(b - year))[0];
  for (const s of shown) {
    const [branch, { sectors, un }] = Object.entries(BRANCH).find(([, b]) => b.sectors.includes(s));
    if (told && size) {
      const theirYear = guess.rows.get('mining').year;
      const then = told.same && byAccounts(iso, told.same).rows;
      const ours = sectors.reduce((a, k) => a + (then ? then.get(k).value : shares[k]), 0);
      const near = Math.abs(ours - size[branch]) <= 0.03;
      checks.push({ ...base, category: s, check: 'second_source', second_source_id: 'un_ama_branches', second_value: r5(size[branch]), difference_pct: size[branch] > 0 ? +((ours / size[branch] - 1) * 100).toFixed(1) : '', result: near ? 'agrees' : 'differs_open', ...CHK, second_year: String(guess.rows.get('mining').year), compared_value: r5(ours),
        note: 'The whole branch, ' + un + ': ' + pct(ours) + ' of GDP in the accounts of ' + (then ? theirYear : told.year) + ', ' + pct(size[branch]) + ' in the UN\u2019s main aggregates for ' + theirYear + (near ? ', within 3 points.' : '.') + ' The UN builds those on the accounts too.' });
    } else if (branch === 'D' && mfgYear) {
      const theirs = mfgYears.get(mfgYear);
      const ours = sectors.reduce((a, k) => a + shares[k], 0);
      const near = Math.abs(ours - theirs) <= 0.03;
      checks.push({ ...base, category: s, check: 'second_source', second_source_id: 'wb_manf', second_value: r5(theirs), difference_pct: theirs > 0 ? +((ours / theirs - 1) * 100).toFixed(1) : '', result: near ? 'agrees' : 'differs_open', ...CHK, second_year: String(mfgYear), compared_value: r5(ours),
        note: 'All manufacturing: ' + pct(ours) + ' of GDP at the UN, ' + pct(theirs) + ' at the World Bank' + (near ? ', within 3 points.' : '.') });
    } else if (s === 'utilities' && short) {
      const near = short.all - short.share <= 0.02;
      checks.push({ ...base, category: s, check: 'range', second_source_id: 'wb_wdi_rents', second_value: r5(short.all), difference_pct: '', result: near ? 'agrees' : 'differs_open', ...CHK, second_year: rent ? String(rent.to) : '', compared_value: r5(short.share),
        note: 'What the ground earns and what utilities usually add come to ' + pct(short.all) + ' of GDP, and the UN has ' + pct(short.share) + ' for both together' + (near ? ', less than 2 points apart.' : '. Which of the figures is off was not found.') });
    } else if (s === 'mining' && rent) {
      const near = shares[s] >= rent.v * 0.6;
      checks.push({ ...base, category: s, check: 'range', second_source_id: 'wb_wdi_rents', second_value: r5(rent.v), difference_pct: '', result: near ? 'agrees' : 'differs_open', ...CHK, second_year: String(rent.to), compared_value: r5(shares[s]),
        note: 'What the ground earns above its cost is a part of what mining adds, so mining can hardly be smaller. Prices moved between the years, so four tenths less still passes.' });
    } else {
      checks.push({ ...base, ...none, category: s, check: 'range', result: shares[s] >= 0 && shares[s] < 0.7 ? 'agrees' : 'differs_open', ...CHK, note: 'Between 0 and 70% of GDP. No second source tells this kind of business apart.' });
    }
  }
  const before = Object.fromEntries([...va, ...tiva].filter((r) => r.indicator === 'sector_value_added' && r.iso3 === iso).map((r) => [r.category, Number(r.value)]));
  moved.push({ iso, off: shown.reduce((a, s) => a + Math.abs(shares[s] - (before[s] ?? 0)), 0) / 2, before, shares, rent: rent?.v });
}
// The OECD's figures that stay, against the country's own accounts
for (const [iso, entry] of unused) {
  if (reported.has(iso)) {
    continue;
  }
  const rowsOf = tiva.filter((r) => r.iso3 === iso && r.indicator === 'sector_value_added');
  for (const { codes, share } of entry.parts.filter((p) => p.codes.length === 1 && ['A', 'B', 'C', 'F', 'K'].includes(p.codes[0]))) {
    const { sectors, what } = SECTION[codes[0]];
    const mineOf = rowsOf.filter((r) => sectors.includes(r.category));
    const ours = mineOf.reduce((a, r) => a + Number(r.value), 0);
    const near = Math.abs(ours - share) <= 0.03;
    mineOf.forEach((r) => checks.push({ iso3: iso, indicator: 'sector_value_added', category: r.category, check: 'second_source', second_source_id: 'undata_accounts', second_value: r5(share), difference_pct: share > 0 ? +((ours / share - 1) * 100).toFixed(1) : '', result: near ? 'agrees' : 'differs_open', ...CHK, second_year: String(entry.year), compared_value: r5(ours),
      note: 'All of ' + what + ': ' + pct(ours) + ' of GDP at the OECD for ' + r.year + ', ' + pct(share) + ' in the country\u2019s own accounts for ' + entry.year + (near ? ', within 3 points.' : '.') }));
  }
}
const middle = (key) => (100 * median(tried.map((x) => x[key]))).toFixed(1);
const mine = new Set(facts.map((f) => f.iso3 + '|' + f.category));
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'];
writeFileSync('data/facts/economy_sectors_un.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_sectors_un.csv', toCsv(CH, checks));
writeFileSync('data/sources/economy_sectors_un.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'undata_accounts', title: 'National Accounts Official Country Data, Table 2.4: value added by industries at current prices', publisher: 'United Nations Statistics Division, as reported by each country', url: 'https://data.un.org/Data.aspx?d=SNA&f=group_code%3a204', accessed: READ, licence: 'UNdata terms of use: may be copied and distributed with UNdata named as the source' },
  { source_id: 'un_ama_branches', title: 'National Accounts Estimates of Main Aggregates: value added by economic activity at current prices in US dollars, all countries', publisher: 'United Nations Statistics Division, read at UNdata', url: 'https://data.un.org/Data.aspx?d=SNAAMA&f=grID%3a201', accessed: READ, licence: 'UNdata terms of use: may be copied and distributed with UNdata named as the source' },
]));
writeFileSync('data/methods/economy_sectors_un.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_sector_accounts', title: 'Kinds of business inside a section of the country\u2019s own accounts',
    explanation: 'The country reports its value added by section, such as trade, finance or manufacturing. A section can hold more than one of our kinds of business: trade holds wholesale and shops, finance holds banks and insurers. The section keeps the size that the country reports.\n\nInside a section\nThe kinds of business share it by how many people work in each, times what a worker in that kind adds in the countries that tell them apart (the middle country). Where we have no count of the workers, the usual size of each kind counts instead. Where the newest labour survey finds nobody in a kind of business, its older surveys count too. If none of them finds anybody, we take no more than half of the smallest kind that the survey does count. If there is only one survey and nearly every country with a similar income has people there, we take their part of the section.\n\nWhere a country gives only one sum for mining, electricity and water, mining is told by what oil, gas, coal and ores earn there, as the World Bank estimates it.',
    formula: 'value added of a kind = section / GDP * (workers of the kind * what one of them adds elsewhere) / the same summed over the section',
    inputs: 'employment_by_sector|sector_value_added' },
  { method_id: 'm_sector_un', title: 'Kinds of business from the seven branches of the UN',
    explanation: 'This country does not report its sections. The UN publishes for every country how much farming, mining with electricity and water, manufacturing, building, trade with hotels and restaurants, transport with communication, and all other services add to GDP. Each branch keeps that size.\n\nInside a branch\nThe kinds of business share the branch by how many people work in each, times what a worker in that kind adds in the countries that tell them apart (the middle country). Where we have no count of the workers, the usual size of each kind counts instead. Where the newest labour survey finds nobody in a kind of business, its older surveys count too. If none of them finds anybody, we take no more than half of the smallest kind that the survey does count. If there is only one survey and nearly every country with a similar income has people there, we take their part of the section.\n\nMining, electricity and water\nAn oil well adds a lot with few workers, so workers say little here. The World Bank estimates what oil, gas, coal and ores earn above their cost. Utilities take what this many workers usually add there. What is left of the branch is mining where the ground earns 1% of GDP or more, and power from rivers and the like where it earns less.\n\nWhat it can\u2019t say\nSplits inside a branch are a reasoned guess. We tried it on the ' + tried.length + ' countries that report each section themselves. The middle one is ' + middle('mining') + ' points of GDP off in mining, ' + middle('banks') + ' in banks and insurers and ' + middle('homes') + ' in real estate. A place that lives from banks is further off.',
    formula: 'value added of a kind = branch / GDP * (workers of the kind * what one of them adds elsewhere) / the same summed over the branch; in mining, what the ground earns takes the place of the workers',
    inputs: 'employment_by_sector|sector_value_added|resource_rents_share_gdp' },
]));
// Those files give way to this one, row by row.
const keep = (r) => !(r.indicator === 'sector_value_added' && (mine.has(r.iso3 + '|' + r.category) || (!r.category && mine.has(r.iso3 + '|agri'))));
writeFileSync(FACTS, toCsv(FH, table.filter(keep)));
writeFileSync(TIVA_FACTS, toCsv(FH, tiva.filter(keep)));
// Every check of a number that is replaced goes with it, whoever made it: it says nothing about the new one.
let gone = 0;
for (const name of readdirSync('data/checks').filter((f) => f !== 'economy_sectors_un.csv')) {
  const path = 'data/checks/' + name;
  const text = readFileSync(path, 'utf8');
  if (text.includes(',sector_value_added,')) {
    const lines = text.split('\n').filter((l) => {
      const [iso3, indicator, category] = l.split(',', 3);
      return keep({ iso3, indicator, category });
    });
    gone += text.split('\n').length - lines.length;
    writeFileSync(path, lines.join('\n'));
  }
}
console.log(gone + ' old checks taken out; ' + reported.size + ' places by their own accounts, unknown names: ' + unknown.join(', '));
console.log(new Set(facts.map((f) => f.iso3)).size + ' places, ' + facts.length + ' rows, ' + facts.filter((f) => f.quality === 'measured').length + ' measured; without any figures: ' + left.join(' '));
const old = moved.filter((m) => Object.keys(m.before).length === SECTORS.length);
console.log('moved to another kind of business, share of GDP: middle place ' + pct(median(old.map((m) => m.off)) ?? 0) + ', over 10%: ' + old.filter((m) => m.off > 0.1).map((m) => m.iso + ' ' + pct(m.off)).join(', '));
console.log('accounts against UN, year at most 2 apart, over 4%: ' + far.filter((x) => x[1] > 0.04).sort((a, b) => b[1] - a[1]).map((x) => x[0] + ' ' + pct(x[1])).join(', ') + ' of ' + far.length + ', middle ' + pct(median(far.map((x) => x[1]))));
console.log('OECD against UN, same year: ' + apart.join(', '));
console.log('second choice tried on ' + tried.length + ': mining ' + middle('mining') + ', banks ' + middle('banks') + ', homes ' + middle('homes') + ' points off');
console.log('open: ' + checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + (c.category || 'total') + ' ' + c.compared_value + '/' + c.second_value).join(', '));
await save();
