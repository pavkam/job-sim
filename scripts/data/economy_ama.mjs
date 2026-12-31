// The five parts of GDP (household and government consumption, investment, exports, imports) for every country,
// all from one source and one year, so that they add up. The World Bank's parts are kept where all five are there, from one year
// no more than 10 years old. Elsewhere all five come from the UN Statistics Division's National Accounts Main Aggregates,
// for the newest year in which they are all there and possible, and the World Bank is the second source.
// Run after economy.mjs, economy_checks.mjs, economy_un.mjs and economy_gdp_old.mjs, before economy_fill.mjs:
//   node scripts/data/economy_ama.mjs
// Downloads go to data/raw/economy_ama (not in Git). They are parsed, never executed. Replaces the five parts of the places
// it takes from the UN in data/facts/economy.csv, drops the checks of the old rows in data/checks/economy*.csv and writes the
// checks of the new ones to data/checks/economy_ama.csv. Run twice, it gives the same result.
import { AMA_ITEMS as ITEMS, download, readAma } from './lib/ama.mjs';
import { parseLine } from './lib/csv.mjs';
import { readFileSync, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const today = new Date().toISOString().slice(0, 10);
const thisYear = Number(today.slice(0, 4));

// 1. The UN tables, by ISO code (lib/ama.mjs).
const unByIso = readAma();
const PARTS = ['household_consumption', 'investment', 'government_consumption', 'exports', 'imports'];
// What a share of GDP can be at all; a year outside it is skipped for an older one. Small island states can spend more than
// half of GDP on government (Tuvalu 87% in 2024, paid by fishing licences and aid), so that limit is 100%.
const RANGE = { household_consumption: [0.1, 1.3], investment: [0, 0.8], government_consumption: [0, 1], exports: [0, 4.5], imports: [0, 4.5] };

// 2. The World Bank's newest values, the second source, and the parts of a country the UN does not cover.
const WDI = { household_consumption: 'NE.CON.PRVT.ZS', investment: 'NE.GDI.FTOT.ZS', government_consumption: 'NE.CON.GOVT.ZS', exports: 'NE.EXP.GNFS.ZS', imports: 'NE.IMP.GNFS.ZS' };
const wdi = new Map();
for (const [ind, code] of Object.entries(WDI)) {
  const path = download('https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&mrnev=1', 'wdi_' + code + '.json');
  for (const d of JSON.parse(readFileSync(path, 'utf8'))[1] ?? []) {
    const k = d.countryiso3code;
    if (d.value === null || !k) {
      continue;
    }
    if (!wdi.has(k)) {
      wdi.set(k, {});
    }
    wdi.get(k)[ind] = { value: d.value / 100, year: Number(d.date) };
  }
}

// The places we keep: those with a GDP in the World Bank's table (economy.csv).
const ours = new Set(readFileSync('data/facts/economy.csv', 'utf8').split('\n').filter(l => /^[A-Z]{3},gdp,/.test(l)).map(l => l.slice(0, 3)));

// 4. For each place the newest year in which GDP and all five parts are there and possible.
const q = s => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const facts = [];
const checks = [];
const fromUn = new Set();
function choose(entry) {
  for (const y of [...entry.years.keys()].sort((a, b) => b - a)) {
    const v = entry.years.get(y);
    if (thisYear - y > 15 || !(v.gdp > 0) || !PARTS.every(p => p in v)) {
      continue;
    }
    if (PARTS.every(p => v[p] / v.gdp >= RANGE[p][0] && v[p] / v.gdp <= RANGE[p][1])) {
      return { year: y, v };
    }
  }
  return null;
}
const add = (code, entry) => {
  const pick = choose(entry);
  if (!pick || fromUn.has(code)) {
    return;
  }
  fromUn.add(code);
  const { year, v } = pick;
  const age = thisYear - year;
  const sum = PARTS.reduce((s, p) => s + (p === 'imports' ? -1 : 1) * v[p] / v.gdp, 0);
  for (const p of PARTS) {
    const share = v[p] / v.gdp;
    const note = (age > 10 ? 'Newest year with all five parts is ' + year + ', ' + age + ' years old. ' : '')
      + 'All five parts from the same table and year. Investment is gross fixed capital formation; the parts leave out changes in inventories, so they add up to '
      + (100 * sum).toFixed(1) + '% of GDP. The UN fills years a country has not reported with its own estimates; the table does not say which.';
    facts.push([code, p, '', String(+share.toPrecision(6)), 'share_of_gdp', String(year), 'un_sna_main_aggregates', 'UNdata, National Accounts Estimates of Main Aggregates, GDP by type of expenditure, US dollars: ' + Object.keys(ITEMS).find(k => ITEMS[k] === p) + ' / Gross Domestic Product (GDP), ' + year, code === 'WLD' ? 'estimated' : 'measured', code === 'WLD' ? 'm_world_of_accounts' : '', (code === 'WLD' ? 'The world is the sum of the countries that the UN lists. ' : '') + note].map(q).join(','));
    const w = wdi.get(code)?.[p];
    if (w) {
      const diff = 100 * (w.value - share) / share;
      const close = Math.abs(w.value - share) <= 0.03 || Math.abs(diff) <= 10;
      checks.push([code, p, '', 'second_source', 'wb_wdi_2', String(+w.value.toPrecision(6)), diff.toFixed(2),
        close ? 'agrees' : w.year !== year ? 'differs_explained' : 'differs_open', 'researcher-3', today,
        'World Bank ' + WDI[p] + ', ' + w.year + (w.year !== year ? ': a different year' : '') + (close ? '' : '. More than 3 points and 10% apart')].map(q).join(','));
    } else {
      checks.push([code, p, '', 'second_source', '', '', '', 'no_second_source', 'researcher-3', today, 'The World Bank has no value for this part'].map(q).join(','));
    }
  }
  checks.push([code, 'household_consumption', '', 'total', '', String(+sum.toFixed(4)), (100 * (sum - 1)).toFixed(2), Math.abs(sum - 1) < 0.1 ? 'agrees' : 'differs_explained', 'researcher-3', today,
    'Household and government consumption, investment and exports less imports, ' + year + '; changes in inventories are left out'].map(q).join(','));
};
// The World Bank's parts are good enough when all five are there, from one year, no more than 10 years old.
const wdiGood = code => {
  const w = wdi.get(code);
  const years = PARTS.map(p => w?.[p]?.year);
  return years.every(Boolean) && new Set(years).size === 1 && thisYear - years[0] <= 10;
};
const kept = [];
const oldest = code => Math.min(...PARTS.map(p => wdi.get(code)?.[p]?.year ?? Infinity));
for (const code of [...ours].sort()) {
  const un = unByIso.get(code) && choose(unByIso.get(code));
  if (!wdiGood(code) && un && (un.year >= oldest(code) || !Number.isFinite(oldest(code)) || PARTS.some(p => !wdi.get(code)?.[p]))) {
    add(code, unByIso.get(code));
    continue;
  }
  if (wdi.has(code) && !wdiGood(code)) {
    kept.push(code);
  }
}

// 5. Into economy.csv: the five parts of these places are replaced, everything else stays as it is.
const FACTS = 'data/facts/economy.csv';
const [header, ...lines] = readFileSync(FACTS, 'utf8').trim().split('\n');
const isOld = line => {
  const [code, indicator, category] = parseLine(line);
  return fromUn.has(code) && PARTS.includes(indicator) && category === '';
};
writeFileSync(FACTS, [header, ...[...lines.filter(line => !isOld(line)), ...facts].sort()].join('\n') + '\n');
// The checks of the old rows checked another number: they go. The new rows are checked in economy_ama.csv.
for (const name of readdirSync('data/checks').filter(file => /^economy.*\.csv$/.test(file) && file !== 'economy_ama.csv' && file !== 'economy_filled.csv')) {
  const text = readFileSync('data/checks/' + name, 'utf8');
  const keptLines = text.split('\n').filter(line => !isOld(line));
  if (keptLines.length !== text.split('\n').length) {
    writeFileSync('data/checks/' + name, keptLines.join('\n'));
  }
}
writeFileSync('data/checks/economy_ama.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.sort().join('\n') + '\n');
const years = [...fromUn].map(c => Number(facts.find(f => f.startsWith(c + ',exports,')).split(',')[5]));
console.log('UN for ' + fromUn.size + ' places (' + [...fromUn].sort().map(c => c + ' ' + years[[...fromUn].indexOf(c)]).join(', ') + '); World Bank kept although not good enough: ' + (kept.join(' ') || 'none'));
console.log('checks: ' + checks.filter(c => c.includes(',agrees,')).length + ' agree, ' + checks.filter(c => c.includes('differs_open')).length + ' differ open, ' + checks.filter(c => c.includes('differs_explained')).length + ' explained');
await save();
