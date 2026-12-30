// Value added of the 28 kinds of business for places without accounts of their own at the OECD or Eurostat, from the UN's
// main aggregates. The UN gives seven branches for every country: farming; mining, manufacturing and utilities, with
// manufacturing apart; building; trade with hotels and restaurants; transport with communication; and the rest.
// Before, a total for all industry was spread by the number of workers, and an oil well has hardly any.
// (1) Each branch keeps the size that the UN gives it.
// (2) Inside a branch the kinds of business share it by their workers times what a worker in that kind adds elsewhere: the
//     median of the countries with accounts of their own.
// (3) Mining is told from electricity and water by what the ground earns there: the World Bank's rents of oil, gas, coal and ores.
// Run: node scripts/data/economy_sectors_un.mjs, after economy_sectors.mjs and economy_sectors_tiva.mjs, which go first
// where they have figures of the country. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { readAma } from './lib/ama.mjs';
import { readTable, toCsv } from './lib/csv.mjs';
import { median } from './lib/fill.mjs';
import { readRents, wdi } from './lib/rents.mjs';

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
const tiva = readTable('data/facts/economy_sectors_tiva.csv');
const accounts = new Set(['eurostat_nama', 'oecd_nasu', 'oecd_namain10']);
// Twelve of them have accounts that show mining and utilities as one: there only those two are split anew.
const JOINED = new Set(['CHE', 'IDN', 'IRL', 'ISR', 'JPN', 'KOR', 'LUX', 'MEX', 'MLT', 'RUS', 'SAU', 'ZMB']);
const covered = new Set([...va.filter((r) => accounts.has(r.source_id)), ...tiva.filter((r) => r.indicator === 'sector_value_added')].map((r) => r.iso3));

// What a worker adds in each kind of business against the average of the country, from accounts that tell the kinds apart.
const jobs = new Map();
for (const f of ['labour_more', 'economy_sectors_tiva']) {
  for (const r of readTable('data/facts/' + f + '.csv').filter((x) => x.indicator === 'employment_by_sector')) {
    (jobs.get(r.iso3) ?? jobs.set(r.iso3, {}).get(r.iso3))[r.category] = Number(r.value);
  }
}
const own = va.filter((r) => r.quality === 'measured');
const perWorker = {};
const usual = {};
for (const s of SECTORS) {
  const mine = va.filter((r) => r.category === s && (r.source_id === 'eurostat_nama' || r.source_id === 'oecd_nasu'));
  const list = own.some((r) => r.category === s) ? mine.filter((r) => r.quality === 'measured') : mine;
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

const ama = readAma();
const meta = new Map(readTable('data/taxonomy/countries.csv').map((r) => [r.iso3, r]));
const facts = [];
const checks = [];
const left = [];
const moved = [];
for (const iso of [...new Set([...meta.keys(), 'WLD'])].sort()) {
  if (covered.has(iso) && !JOINED.has(iso)) {
    continue;
  }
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
    left.push(iso);
    continue;
  }
  const v = entry.years.get(year);
  const parts = {
    A: v.va_agri, BE: v.va_mining_mfg_utilities - v.va_manufacturing, D: v.va_manufacturing, F: v.va_construction,
    GH: v.va_trade_hotels, I: v.va_transport_comms, JP: v.va_other,
  };
  // Where banks' services are counted twice, the branches add up to more than the UN's own total: all are cut alike.
  const sum = Object.values(parts).reduce((a, x) => a + x, 0);
  const size = Object.fromEntries(Object.entries(parts).map(([b, x]) => [b, x * Math.min(1, v.va_total / sum, v.gdp / sum)]));
  if (Object.values(size).some((x) => x < 0)) {
    left.push(iso + ' (a branch below 0)');
    continue;
  }
  const at = jobs.get(iso);
  const rent = rentOf(iso);
  const weight = (s) => (at?.[s] > 0 ? at[s] * perWorker[s] : usual[s]);
  const shares = {};
  let short; // the part left of what mining and utilities should take, where the branch is too small for both
  const branches = Object.entries(BRANCH).filter(([b]) => !JOINED.has(iso) || b === 'BE');
  for (const [b, { sectors, isic, un }] of branches) {
    const share = size[b] / v.gdp;
    const w = b === 'BE' ? miningAndPower(share, rent, weight('mining'), weight('utilities')) : sectors.map(weight);
    const all = w.reduce((a, c) => a + c, 0);
    if (b === 'BE' && all > share * 1.001) {
      short = { part: share / all, all, share };
    }
    sectors.forEach((s, i) => {
      shares[s] = (share * w[i]) / all;
      const alone = sectors.length === 1;
      const how = b === 'BE'
        ? 'Mining and utilities together are ' + pct(share) + ' of GDP. ' + (rent ? 'What the ground earns is ' + pct(rent.v) + ' of GDP (World Bank, mean of ' + rent.from + ' to ' + rent.to + '); utilities of this size would usually add ' + pct(weight('utilities')) + '.' + (short ? ' The branch is too small for both, so each was cut to ' + Math.round(100 * short.part) + '%.' : '') : 'No figure for what the ground earns, so split by workers.')
        : 'The branch, ' + un + ', is ' + pct(share) + ' of GDP; inside it split by workers and what a worker adds in this kind of business elsewhere.';
      facts.push({ iso3: iso, indicator: 'sector_value_added', category: s, value: r5(shares[s]), unit: 'share_of_gdp', year, source_id: 'un_ama_branches',
        locator: 'Value added by economic activity at current prices, US dollars: ISIC rev. 3 ' + isic + ', over GDP, ' + year, quality: alone ? 'modelled' : 'estimated', method_id: alone ? '' : 'm_sector_un',
        note: alone ? 'The UN takes over what the country reports and estimates what is missing.' : how });
    });
  }
  const shown = SECTORS.filter((s) => shares[s] !== undefined);
  const total = shown.reduce((a, s) => a + shares[s], 0);
  if (!JOINED.has(iso)) {
    checks.push({ iso3: iso, indicator: 'sector_value_added', category: '', check: 'total', second_source_id: '', second_value: r5(total), difference_pct: +((total - 1) * 100).toFixed(2), result: total > 0.75 && total < 1.08 ? 'differs_explained' : 'differs_open', ...CHK,
    note: 'The 28 kinds of business add up to ' + total.toFixed(2) + ' of GDP: the rest is taxes less subsidies on products, which belong to no kind of business.' });
  }
  const mfgYears = factories.get(iso);
  const mfgYear = mfgYears && [...mfgYears.keys()].sort((a, b) => Math.abs(a - year) - Math.abs(b - year))[0];
  for (const s of shown) {
    if (BRANCH.D.sectors.includes(s) && mfgYear) {
      const theirs = mfgYears.get(mfgYear);
      const ours = size.D / v.gdp;
      const near = Math.abs(ours - theirs) <= 0.03;
      checks.push({ iso3: iso, indicator: 'sector_value_added', category: s, check: 'second_source', second_source_id: 'wb_manf', second_value: r5(theirs), difference_pct: theirs > 0 ? +((ours / theirs - 1) * 100).toFixed(1) : '', result: near ? 'agrees' : 'differs_open', ...CHK, second_year: String(mfgYear), compared_value: r5(ours),
        note: 'All manufacturing: ' + pct(ours) + ' of GDP at the UN, ' + pct(theirs) + ' at the World Bank' + (near ? ', within 3 points.' : '.') });
    } else if (s === 'utilities' && short) {
      const near = short.all - short.share <= 0.02;
      checks.push({ iso3: iso, indicator: 'sector_value_added', category: s, check: 'range', second_source_id: 'wb_wdi_rents', second_value: r5(short.all), difference_pct: '', result: near ? 'agrees' : 'differs_open', ...CHK, second_year: rent ? String(rent.to) : '', compared_value: r5(short.share),
        note: 'What the ground earns and what utilities usually add come to ' + pct(short.all) + ' of GDP, and the UN has ' + pct(short.share) + ' for both together' + (near ? ', less than 2 points apart.' : '. Which of the figures is off was not found.') });
    } else if (s === 'mining' && rent) {
      const near = shares[s] >= rent.v * 0.6;
      checks.push({ iso3: iso, indicator: 'sector_value_added', category: s, check: 'range', second_source_id: 'wb_wdi_rents', second_value: r5(rent.v), difference_pct: '', result: near ? 'agrees' : 'differs_open', ...CHK, second_year: String(rent.to), compared_value: r5(shares[s]),
        note: 'What the ground earns above its cost is a part of what mining adds, so mining can hardly be smaller. Prices moved between the years, so four tenths less still passes.' });
    } else {
      checks.push({ iso3: iso, indicator: 'sector_value_added', category: s, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: shares[s] >= 0 && shares[s] < 0.65 ? 'agrees' : 'differs_open', ...CHK, second_year: '', compared_value: '', note: 'Between 0 and 65% of GDP. No second source tells this kind of business apart.' });
    }
  }
  const before = Object.fromEntries(va.filter((r) => r.iso3 === iso).map((r) => [r.category, Number(r.value)]));
  moved.push({ iso, off: shown.reduce((a, s) => a + Math.abs(shares[s] - (before[s] ?? 0)), 0) / 2, before, shares, rent: rent?.v });
}
const mine = new Set(facts.map((f) => f.iso3 + '|' + f.category));
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'];
writeFileSync('data/facts/economy_sectors_un.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_sectors_un.csv', toCsv(CH, checks));
writeFileSync('data/sources/economy_sectors_un.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'un_ama_branches', title: 'National Accounts Main Aggregates: value added by economic activity at current prices in US dollars, all countries', publisher: 'United Nations Statistics Division', url: 'https://unstats.un.org/unsd/snaama/Downloads', accessed: READ, licence: 'Free to download (UN Statistics Division)' },
]));
writeFileSync('data/methods/economy_sectors_un.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_sector_un', title: 'Kinds of business from the seven branches of the UN',
    explanation: 'The UN publishes for every country how much farming, mining with electricity and water, manufacturing, building, trade with hotels and restaurants, transport with communication, and all other services add to GDP. Each branch keeps that size.\n\nInside a branch\nThe kinds of business share the branch by how many people work in each, times what a worker in that kind adds in the countries that tell them apart (the middle country). Where we have no count of the workers, the usual size of each kind counts instead.\n\nMining, electricity and water\nAn oil well adds a lot with few workers, so workers say little here. The World Bank estimates what oil, gas, coal and ores earn above their cost. Utilities take what this many workers usually add there. What is left of the branch is mining where the ground earns 1% of GDP or more, and power from rivers and the like where it earns less.\n\nWhat it can\u2019t say\nSplits inside a branch are a reasoned guess. Compared with countries that have accounts of their own, the branches of the UN put 2% of the economy in another place (the middle country).',
    formula: 'value added of a kind = branch / GDP * (workers of the kind * what one of them adds elsewhere) / the same summed over the branch; in mining, what the ground earns takes the place of the workers',
    inputs: 'employment_by_sector|sector_value_added|resource_rents_share_gdp' },
]));
// Those files give way to this one, row by row.
const keep = (r) => !(r.indicator === 'sector_value_added' && (mine.has(r.iso3 + '|' + r.category) || (!r.category && mine.has(r.iso3 + '|agri'))));
writeFileSync(FACTS, toCsv(FH, table.filter(keep)));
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
console.log(gone + ' old checks taken out');
console.log(new Set(facts.map((f) => f.iso3)).size + ' places, ' + facts.length + ' rows; without UN figures: ' + left.join(' '));
const old = moved.filter((m) => Object.keys(m.before).length);
console.log('moved to another kind of business, share of GDP: middle place ' + pct(median(old.map((m) => m.off)) ?? 0) + ', over 10%: ' + old.filter((m) => m.off > 0.1).length + ', over 20%: ' + old.filter((m) => m.off > 0.2).length);
console.log('open: ' + checks.filter((c) => c.result === 'differs_open').map((c) => c.iso3 + ' ' + (c.category || 'total') + ' ' + (c.compared_value ?? c.second_value) + '/' + c.second_value).join(', '));
for (const m of old.filter((x) => ['KWT', 'IRQ', 'DZA', 'QAT', 'LBY', 'AZE', 'VEN', 'GUY', 'BRN', 'COG', 'GAB', 'MNG', 'COD', 'BTN', 'PRY', 'PER', 'ETH', 'CYM', 'BMU', 'SAU', 'RUS', 'ZMB', 'MEX', 'IDN', 'WLD'].includes(x.iso))) {
  console.log(m.iso, 'rents ' + pct(m.rent ?? 0), ['mining', 'utilities', 'construction', 'agri', 'real_estate', 'banking', 'public_admin'].map((s) => s + ' ' + pct(m.before[s] ?? 0) + ' -> ' + pct(m.shares[s] ?? 0)).join(', '));
}
const heavy = moved.map((m) => ({ iso: m.iso, w: jobs.get(m.iso)?.mining, s: m.shares.mining })).filter((x) => x.w > 0).map((x) => ({ ...x, r: x.s / x.w })).sort((a, b) => b.r - a.r);
console.log('value of a mining worker against the average of the country: ' + heavy.slice(0, 40).map((x) => x.iso + ' ' + x.r.toFixed(0) + ' (' + pct(x.w) + ' of jobs)').join(', '));
