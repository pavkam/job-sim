// How much of what mines and wells sell goes abroad, for places that the OECD trade tables leave out.
// They had the median of countries with a similar income, which is a quarter of the sales among rich ones: mostly quarries that
// sell at home. Kuwait's likes are not Belgium and Denmark but countries where the ground earns as much. So the median is taken
// over those, and where fuel is most of it, it is at most what customs records show: exports of fuel over the sales of mining.
// Only where oil, gas, coal and ores earn 1% of GDP or more. Run after economy_sector_exports.mjs, economy_sectors_un.mjs and
// economy_world_price_share.mjs. RESUME=1 uses the saved downloads.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { readTable, toCsv } from './lib/csv.mjs';
import { median } from './lib/fill.mjs';
import { readRents } from './lib/rents.mjs';

const CHK = { checked_by: 'researcher-3', checked_on: '2026-12-30' };
const OLD = 'data/facts/economy_sector_exports.csv';
const EARNS = 0.01;
const pct = (x) => (100 * x).toFixed(1) + '%';
const sig = (x) => Number(x.toPrecision(4));

const WANTED = new Set(['sector_value_added', 'sector_inputs', 'world_price_share_exports', 'exports', 'sector_export_share']);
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
/** Fuel sold abroad over what mining sells, where fuel is most of what the ground earns. */
const customs = (iso3) => {
  const added = num(iso3, 'sector_value_added', 'mining');
  const all = num(iso3, 'exports', '');
  const fuel = row(iso3, 'world_price_share_exports', 'fuel');
  const earns = rentOf(iso3);
  return added > 0 && all > 0 && fuel?.quality === 'measured' && earns.fuel > 0.8 * earns.v ? (all * Number(fuel.value)) / (added / (1 - inputs)) : undefined;
};
const table = readTable(OLD);
const known = table.filter((r) => r.source_id === 'oecd_tiva' && r.category === 'mining' && r.iso3 !== 'WLD' && (rentOf(r.iso3)?.v ?? 0) >= EARNS).map((r) => ({ c: r.iso3, v: Number(r.value), rent: rentOf(r.iso3).v }));
const everyone = table.filter((r) => r.source_id === 'oecd_tiva' && r.category === 'mining');
/** The eight countries in which the ground earns the nearest to as much, by ratio. */
const near = (iso3) => {
  const earns = rentOf(iso3).v;
  const far = (x) => Math.abs(Math.log(x.rent / earns));
  return known.filter((x) => x.c !== iso3).sort((a, b) => far(a) - far(b)).slice(0, 8);
};
const guess = (iso3) => {
  const likes = near(iso3);
  const typical = median(likes.map((x) => x.v));
  const most = customs(iso3);
  return { likes, typical, most, v: Math.min(typical, most ?? 1) };
};

const facts = [];
const checks = [];
const before = [];
const follows = new Set(everyone.map((r) => r.iso3));
for (const iso3 of [...new Set(table.map((r) => r.iso3))].filter((c) => c !== 'WLD' && !follows.has(c)).sort()) {
  const earns = rentOf(iso3);
  if (!((earns?.v ?? 0) >= EARNS)) {
    continue;
  }
  const g = guess(iso3);
  const base = { iso3, indicator: 'sector_export_share', category: 'mining' };
  const capped = g.v < g.typical;
  facts.push({ ...base, value: sig(g.v), unit: 'share', year: '2024', source_id: 'ours_fill', locator: (capped ? 'Exports of fuel over the sales of mining (world_price_share_exports x exports / (value added / (1 - ' + inputs.toFixed(2) + '))), below the median ' + pct(g.typical) + ' of ' : 'Median of ') + g.likes.map((x) => x.c).join(' ') + ', where the ground earns about as much as here, ' + pct(earns.v) + ' of GDP', quality: 'estimated', method_id: 'm_mining_export_share', note: 'The OECD trade tables leave this country out.' });
  checks.push({ ...base, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: 'agrees', ...CHK, note: g.most === undefined ? 'Between 0 and 100%. Customs records do not tell what is mined from what smelters make, or leave out gold, so they give no upper limit here.' : 'At most ' + pct(g.most) + ', which is all fuel sold abroad, refined too, over the sales of mining.' });
  checks.push({ ...base, check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', ...CHK, note: 'Estimated from other countries.' });
  before.push(iso3 + ' ' + pct(num(iso3, 'sector_export_share', 'mining') ?? NaN) + ' -> ' + pct(g.v) + (capped ? ' (customs)' : ''));
}
// How far off this is where the OECD has the answer, and how far off the old way was, the median of all of them
const off = median(known.map((x) => Math.abs(guess(x.c).v - x.v)));
const every = readTable('data/taxonomy/countries.csv');
const level = new Map(every.map((r) => [r.iso3, r.income_level]));
const old = median(known.map((x) => Math.abs(median(everyone.filter((r) => r.iso3 !== x.c && level.get(r.iso3) === level.get(x.c)).map((r) => Number(r.value))) - x.v)));

const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/economy_mining_exports.csv', toCsv(FH, facts));
writeFileSync('data/checks/economy_mining_exports.csv', toCsv(CH, checks));
writeFileSync('data/methods/economy_mining_exports.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: 'm_mining_export_share', title: 'What part of oil, gas and ores goes abroad', explanation: 'The OECD follows this trade for 80 places, and this country is not among them. So this is a guess from countries that are like it below the ground: the eight in which oil, gas, coal and ores earn the nearest to the same share of GDP. We take the middle value of what mining sells abroad there.\n\nWhere it is mostly fuel\nCustoms records show how much fuel the country sells abroad, refined fuel too. Mining can\u2019t sell more than that, so the figure is cut to it where it is lower.\n\nHow far off it can be\nWe tried it on the ' + known.length + ' countries that the OECD does follow: the middle one is ' + Math.round(100 * off) + ' points off.', formula: 'share = min(median of the eight likes, exports of fuel / (value added of mining / (1 - what mining buys from others)))', inputs: 'sector_export_share|world_price_share_exports|exports|sector_value_added|sector_inputs' },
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
console.log(facts.length + ' places; tried on ' + known.length + ': ' + pct(off) + ' off (middle), by income ' + pct(old));
console.log(before.join(', '));
console.log('test:', known.map((x) => x.c + ' ' + pct(guess(x.c).v) + '/' + pct(x.v)).join(', '));
