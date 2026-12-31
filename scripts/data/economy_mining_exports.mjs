// How much of what mines and wells sell goes abroad, for places that the OECD trade tables leave out.
// They had the median of countries with a similar income, which is a quarter of the sales among rich ones: mostly quarries that
// sell at home. Here it is what trade records show: coal, crude oil, gas, ores, stone, gold and rough gems sold abroad (BACI, by
// product), over what mining sells (value added / (1 - what it buys)). Refined fuel and smelted metal are left out, as other
// businesses make them. Where the records show less than half of the exports that the national accounts have, as for Iran, it is
// the median of the eight countries where the ground earns the nearest to as much.
// Only where oil, gas, coal and ores earn 1% of GDP or more. Run after economy_sector_exports.mjs and economy_sectors_un.mjs.
// RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { execFileSync, spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { readAma } from './lib/ama.mjs';
import { toCsv } from './lib/csv.mjs';
import { median } from './lib/fill.mjs';
import { readRents } from './lib/rents.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const CHK = { checked_by: 'researcher-3', checked_on: '2026-12-30' };
const OLD = 'data/facts/economy_sector_exports.csv';
const EARNS = 0.01;
const pct = (x) => (100 * x).toFixed(1) + '%';
const sig = (x) => Number(x.toPrecision(4));

const WANTED = new Set(['sector_value_added', 'sector_inputs', 'exports', 'sector_export_share']);
const at = new Map();
for (const f of readdirSync('data/facts').filter((x) => x !== 'economy_mining_exports.csv')) {
  for (const r of readTable('data/facts/' + f)) {
    if (WANTED.has(r.indicator)) {
      at.set([r.iso3, r.indicator, r.category].join('|'), r);
    }
  }
}
const row = (...key) => at.get(key.join('|'));
const num = (...key) => (row(...key) ? Number(row(...key).value) : undefined);
const rentOf = readRents();

const buys = new Map();
for (const [key, r] of at) {
  const [iso3, indicator, buyer] = key.split('|');
  if (indicator === 'sector_inputs' && buyer === 'mining') {
    buys.set(iso3, (buys.get(iso3) ?? 0) + Number(r.value));
  }
}
const inputs = median([...buys].filter(([c]) => c !== 'WLD' && num(c, 'sector_value_added', 'mining') > 0.03).map(([, v]) => v));
// What was mined and sold abroad, in thousands of dollars by exporter and year
const RAW = 'data/raw/baci';
const ZIP = RAW + '/BACI_HS22_V202601.zip';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
mkdirSync(RAW, { recursive: true });
if (process.env.RESUME !== '1' || !existsSync(ZIP)) {
  curl(['-s', '-f', '-L', '-m', '3000', '--retry', '3', '-A', UA, '-o', ZIP, 'https://www.cepii.fr/DATA_DOWNLOAD/baci/data/BACI_HS22_V202601.zip']);
}
const files = execFileSync('unzip', ['-Z1', ZIP], { encoding: 'utf8' }).trim().split('\n');
/** Harmonized System codes of what comes out of the ground: all but cement, lime and plaster in 25, all but slag and ash in 26. */
const isMined = (code) => {
  const h = Number(code.slice(0, 4));
  return [2701, 2702, 2703, 2709, 2711, 7108].includes(h) || (h >= 2601 && h <= 2617) || (h >= 2501 && h <= 2519) || (h >= 2524 && h <= 2530) || ['710210', '710221', '710231', '710310'].includes(code);
};
const isoOf = new Map(execFileSync('unzip', ['-p', ZIP, files.find((n) => n.startsWith('country_codes'))], { encoding: 'utf8' }).split('\n').slice(1).map((l) => l.trim().split(',')).map((c) => [c[0], c.at(-1)]));
const YEARS = [2024, 2023, 2022];
const sold = new Map();
for (const year of YEARS) {
  const { stdout } = spawn('unzip', ['-p', ZIP, files.find((n) => n.includes('_Y' + year))]);
  for await (const line of createInterface({ input: stdout })) {
    const [, from, , code, amount] = line.split(',');
    const iso3 = isoOf.get(from);
    if (iso3) {
      const key = iso3 + year;
      const o = sold.get(key) ?? sold.set(key, { mined: 0, all: 0 }).get(key);
      o.all += Number(amount);
      o.mined += isMined(code.trim().padStart(6, '0')) ? Number(amount) : 0;
    }
  }
}
const ama = readAma();
/** Mined goods sold abroad over what mining sells, in the newest year with both; hidden: the records show less than half of all exports. */
const customs = (iso3) => {
  const added = num(iso3, 'sector_value_added', 'mining');
  const all = num(iso3, 'exports', '');
  const year = YEARS.find((y) => sold.has(iso3 + y) && ama.get(iso3)?.years.get(y)?.gdp > 0);
  if (!(added > 0) || !(all > 0) || !year) {
    return undefined;
  }
  const o = sold.get(iso3 + year);
  const gdp = ama.get(iso3).years.get(year).gdp;
  const part = (o.mined * 1000) / gdp;
  const makes = added / (1 - (buys.get(iso3) ?? inputs));
  return { year, part, makes, raw: part / makes, hidden: (o.all * 1000) / gdp < 0.5 * all, seen: (o.all * 1000) / gdp / all };
};
const MOST = 0.95; // some is always used at home, if only by the wells themselves
const table = readTable(OLD);
// Where the country's own accounts took the place of the OECD's sizes, the part sold abroad goes with them, as for Angola.
const resized = new Set(['AGO', 'ARE', 'LAO', 'NGA', 'PAK']);
for (const c of resized) {
  if (row(c, 'sector_value_added', 'mining')?.source_id !== 'undata_accounts') {
    throw new Error(c + ': the size of mining is not from its own accounts, so the OECD share fits it. See isApart in economy_sectors_un.mjs.');
  }
}
const known = table.filter((r) => r.source_id === 'oecd_tiva' && r.category === 'mining' && r.iso3 !== 'WLD' && !resized.has(r.iso3) && (rentOf(r.iso3)?.v ?? 0) >= EARNS).map((r) => ({ c: r.iso3, v: Number(r.value), rent: rentOf(r.iso3).v }));
const everyone = table.filter((r) => r.source_id === 'oecd_tiva' && r.category === 'mining' && !resized.has(r.iso3));
/** The eight countries in which the ground earns the nearest to as much, by ratio. */
const near = (iso3) => {
  const earns = rentOf(iso3).v;
  const far = (x) => Math.abs(Math.log(x.rent / earns));
  return known.filter((x) => x.c !== iso3).sort((a, b) => far(a) - far(b)).slice(0, 8);
};
const guess = (iso3) => {
  const likes = near(iso3);
  const typical = median(likes.map((x) => x.v));
  const seen = customs(iso3);
  const isSeen = seen && !seen.hidden;
  return { likes, typical, seen, isSeen, v: isSeen ? Math.min(MOST, seen.raw) : typical };
};

const facts = [];
const checks = [];
const before = [];
const follows = new Set(everyone.map((r) => r.iso3).filter((c) => !resized.has(c)));
for (const iso3 of [...new Set(table.map((r) => r.iso3))].filter((c) => c !== 'WLD' && !follows.has(c)).sort()) {
  const earns = rentOf(iso3);
  if (!((earns?.v ?? 0) >= EARNS)) {
    continue;
  }
  const g = guess(iso3);
  const base = { iso3, indicator: 'sector_export_share', category: 'mining' };
  if (g.isSeen) {
    facts.push({ ...base, value: sig(g.v), unit: 'share', year: String(g.seen.year), source_id: 'cepii_baci', locator: 'BACI HS22, version 202601, ' + g.seen.year + ': HS 2501-2519, 2524-2530, 2601-2617, 2701-2703, 2709, 2711, 7108 and rough gems sold abroad, ' + pct(g.seen.part) + ' of GDP; sales of mining: ' + pct(g.seen.makes) + ' of GDP', quality: 'estimated', method_id: 'm_mining_export_share',
      note: g.seen.raw > MOST ? 'Trade records show ' + g.seen.raw.toFixed(2) + ' times what mining sells here, so it stands at the most, 95%.' : '' });
  } else {
    facts.push({ ...base, value: sig(g.v), unit: 'share', year: '2024', source_id: 'ours_fill', locator: 'Median of ' + g.likes.map((x) => x.c).join(' ') + ', where the ground earns about as much as here, ' + pct(earns.v) + ' of GDP', quality: 'estimated', method_id: 'm_mining_export_share_fill',
      note: g.seen ? 'Trade records show only ' + pct(g.seen.seen) + ' of the exports that the national accounts have, so they weren\u2019t used.' : 'No trade records or no GDP in the same year.' });
  }
  checks.push({ ...base, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: g.isSeen && g.seen.raw > 1.5 ? 'differs_open' : 'agrees', ...CHK, note: g.isSeen && g.seen.raw > 1.5 ? 'More is sold abroad than mining can make by its value added. Either that is too low, or gold and ore of neighbours pass through.' : 'Between 0 and 100%.' });
  checks.push({ ...base, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: resized.has(iso3) ? 'The OECD trade tables have another size of mining for this country, so their share doesn\u2019t fit here.' : 'The OECD trade tables leave this country out.' });
  before.push(iso3 + ' ' + pct(num(iso3, 'sector_export_share', 'mining') ?? NaN) + ' -> ' + pct(g.v) + (g.isSeen ? (g.seen.raw > 1.5 ? ' (' + g.seen.raw.toFixed(1) + ')' : '') : ' (likes)'));
}
// How far off this is where the OECD has the answer, and how far off the old way was, the median of all of them
const much = known.filter((x) => num(x.c, 'sector_value_added', 'mining') > 0.05);
const off = median(much.map((x) => Math.abs(guess(x.c).v - x.v)));
const offLikes = median(much.map((x) => Math.abs(guess(x.c).typical - x.v)));
const every = readTable('data/taxonomy/countries.csv');
const level = new Map(every.map((r) => [r.iso3, r.income_level]));
const old = median(much.map((x) => Math.abs(median(everyone.filter((r) => r.iso3 !== x.c && level.get(r.iso3) === level.get(x.c)).map((r) => Number(r.value))) - x.v)));

const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/economy_mining_exports.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_mining_exports.csv', toCsv(CH, checks));
writeFileSync('data/sources/economy_mining_exports.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'cepii_baci', title: 'BACI: trade in goods between countries by product, version of January 2026', publisher: 'CEPII', url: 'https://www.cepii.fr/CEPII/en/bdd_modele/bdd_modele_item.asp?id=37', accessed: CHK.checked_on, licence: 'Etalab Open Licence 2.0' },
]));
writeFileSync('data/methods/economy_mining_exports.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_mining_export_share', title: 'What part of oil, gas and ores goes abroad', explanation: 'Trade records list every product that a country sells abroad. We add up what comes straight out of the ground: coal, crude oil, gas, ores, stone, salt, gold and rough gems. Then we divide by all that mining sells, at home and abroad. It is never more than 95%, as some is always used at home.\n\nWhat is not in it\nRefined fuel and smelted metal. Refineries and smelters make them, which are other kinds of business.\n\nHow far off it can be\nWe tried it on the ' + much.length + ' countries with much mining that the OECD follows: the middle one is ' + Math.round(100 * off) + ' points off.', formula: 'share = min(0.95, mined goods sold abroad / GDP / (value added of mining / (1 - what mining buys from others)))', inputs: 'sector_value_added|sector_inputs' },
  { method_id: 'm_mining_export_share_fill', title: 'What part of oil, gas and ores goes abroad, where trade records hide it', explanation: 'Some countries sell oil that shows in no trade record, for example under sanctions. Where the records show less than half of the exports that the national accounts have, we don\u2019t use them. This is then a guess from the eight countries in which oil, gas, coal and ores earn the nearest to the same share of GDP: the middle value of what mining sells abroad there. In countries that we know, the middle one is ' + Math.round(100 * offLikes) + ' points off.', formula: 'share = median of the eight likes', inputs: 'sector_export_share|exports' },
]));
const mine = new Set(facts.map((f) => f.iso3));
const keep = (iso3, indicator, category) => !(indicator === 'sector_export_share' && category === 'mining' && mine.has(iso3));
writeFileSync(OLD, toCsv(FH, table.filter((r) => keep(r.iso3, r.indicator, r.category))));
for (const name of readdirSync('data/checks').filter((f) => f !== 'economy_mining_exports.csv')) {
  const text = readFileSync('data/checks/' + name, 'utf8');
  if (text.includes(',sector_export_share,mining,')) {
    writeFileSync('data/checks/' + name, text.split('\n').filter((l) => keep(...l.split(',', 3))).join('\n'));
  }
}
console.log(facts.length + ' places; tried on ' + much.length + ': ' + pct(off) + ' off (middle), by likes ' + pct(offLikes) + ', by income ' + pct(old));
console.log(before.join(', '));
console.log('test:', much.map((x) => x.c + ' ' + pct(guess(x.c).v) + '/' + pct(x.v)).join(', '));
await save();
