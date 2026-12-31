// Closes the last gaps: Taiwan from similar economies, the world (WLD) as a weighted mean of the countries.
// Reads only the committed fact tables in data/facts; run it after the other scripts in scripts/data.
import { readFileSync, readdirSync, save, writeFileSync } from './lib/tables.mjs';

/** The day these were made. It changes when they are looked at again. */
const today = '2026-12-31';
const CHECKER = 'researcher-1';
const OUT = 'world';

interface Fact { iso3: string; indicator: string; category: string; value: number; unit: string; year: string; source_id: string; locator: string; quality: string; method_id: string; note: string }

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') { quoted = false; } else { cur += ch; }
    } else if (ch === '"') { quoted = true; } else if (ch === ',') { out.push(cur); cur = ''; } else { cur += ch; }
  }
  out.push(cur);
  return out;
}
const q = (v: string | number): string => { const s = String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
const round = (v: number): number => Number(v.toPrecision(6));

const facts: Fact[] = [];
/** What this script wrote the last time. */
const before: Fact[] = [];
for (const name of readdirSync('data/facts').filter((n) => n.endsWith('.csv'))) {
  const into = name === OUT + '.csv' ? before : facts;
  const lines = readFileSync('data/facts/' + name, 'utf8').split(/\r?\n/).filter((l) => l.length > 0);
  const head = parseCsvLine(lines[0] ?? '');
  for (const line of lines.slice(1)) {
    const r = parseCsvLine(line);
    const get = (k: string): string => r[head.indexOf(k)] ?? '';
    into.push({ iso3: get('iso3'), indicator: get('indicator'), category: get('category'), value: Number(get('value')), unit: get('unit'), year: get('year'), source_id: get('source_id'), locator: get('locator'), quality: get('quality'), method_id: get('method_id'), note: get('note') });
  }
}
const one = (iso: string, ind: string): number | undefined => facts.find((f) => f.iso3 === iso && f.indicator === ind && f.category === '')?.value;

// What each mean is weighted by. Empty offices are made by empty_offices.mjs, for Taiwan and the world too.
const WEIGHT: Record<string, 'employment' | 'population' | 'gdp'> = {
  average_pay: 'employment', pay_by_group: 'employment', benefit_months: 'employment', job_finding_rate: 'employment', long_term_unemployed_share: 'employment', informal_share: 'employment', public_sector_share: 'employment', employment_by_sector: 'employment',
  savings_months: 'population', mortgage_default_rate: 'population', office_loans: 'gdp', business_crime_cost: 'gdp', insured_theft_losses: 'gdp', theft_rate: 'population', working_age_death_rate: 'population', trust_in_government: 'population',
};
const TAIWAN = ['average_pay', 'savings_months', 'mortgage_default_rate', 'office_loans', 'business_crime_cost', 'insured_theft_losses', 'theft_rate', 'working_age_death_rate', 'trust_in_government'];
const PEERS = ['KOR', 'JPN', 'SGP', 'HKG'];

const out: Fact[] = [];
const checks: string[][] = [];
const has = (iso: string, ind: string): boolean => facts.some((f) => f.iso3 === iso && f.indicator === ind);
const mostCommon = (xs: string[]): string => { const c = new Map<string, number>(); for (const x of xs) { c.set(x, (c.get(x) ?? 0) + 1); } return [...c].sort((a, b) => b[1] - a[1])[0]?.[0] ?? ''; };

// Taiwan: the median of Korea, Japan, Singapore and Hong Kong.
for (const ind of TAIWAN) {
  if (has('TWN', ind)) { continue; }
  const rows = facts.filter((f) => f.indicator === ind && PEERS.includes(f.iso3) && f.category === '');
  const vals = rows.map((f) => f.value).sort((a, b) => a - b);
  if (vals.length === 0) { console.log('no peers for Taiwan', ind); continue; }
  const m = vals.length % 2 === 1 ? vals[(vals.length - 1) / 2]! : (vals[vals.length / 2 - 1]! + vals[vals.length / 2]!) / 2;
  out.push({ iso3: 'TWN', indicator: ind, category: '', value: round(m), unit: rows[0]!.unit, year: String(Math.max(...rows.map((f) => Number(f.year)))), source_id: mostCommon(rows.map((f) => f.source_id)), locator: 'median of ' + rows.map((f) => f.iso3 + ' ' + String(round(f.value))).join(', '), quality: 'estimated', method_id: 'taiwan_from_peers', note: 'No free figure for Taiwan read here: the middle value of similar rich East Asian economies' });
  checks.push(['TWN', ind, '', 'range', '', '', '', vals.length >= 2 ? 'no_second_source' : 'differs_open', CHECKER, today, 'from ' + String(vals.length) + ' peers, between ' + String(round(vals[0]!)) + ' and ' + String(round(vals[vals.length - 1]!))]);
}

// The world: weighted mean of every country that has the number, estimated ones included. Places that are only on the map count
// where they have a figure of their own. Nothing is filled in for them.
const all = [...facts, ...out];
const SIZE = { employment: 'people at work', population: 'people', gdp: 'GDP' };
/** Half a per cent: less is lost when a number is shown. */
const SEEN = 0.005;
/** What the mean was before, where it moved so far that somebody could see it. */
const moved = (ind: string, cat: string, value: number): string => {
  const old = before.find((f) => f.iso3 === 'WLD' && f.indicator === ind && f.category === cat);
  if (!old) { return ''; }
  const told = /\. Before (\S+) it was ([\d.]+), the .*$/.exec(old.note);
  if (told && old.value === value) { return told[0]; }
  // Run twice on one day, what counts as before is what stood there on the day before.
  const [was, text] = told?.[1] === today ? [Number(told[2]), told[0]] : [old.value, '. Before ' + today + ' it was ' + String(old.value) + ', the ' + old.locator.replace(/ \(.*/, '')];
  return Math.abs(value / was - 1) > SEEN ? text : '';
};
const weightOf = (iso: string, kind: 'employment' | 'population' | 'gdp'): number | undefined => (kind === 'employment' ? (one(iso, 'employment') ?? one(iso, 'workforce')) : one(iso, kind));
for (const ind of Object.keys(WEIGHT)) {
  const kind = WEIGHT[ind]!;
  const whole = weightOf('WLD', kind) ?? NaN;
  const rows = all.filter((f) => f.indicator === ind && f.iso3 !== 'WLD' && /^[A-Z]{3}$/.test(f.iso3));
  for (const cat of [...new Set(rows.map((f) => f.category))]) {
    if (all.some((f) => f.iso3 === 'WLD' && f.indicator === ind && f.category === cat)) { continue; }
    let sw = 0;
    let sv = 0;
    const used: Fact[] = [];
    for (const f of rows.filter((r) => r.category === cat)) {
      const w = weightOf(f.iso3, kind);
      if (w === undefined || !Number.isFinite(f.value) || w <= 0) { continue; }
      sw += w;
      sv += w * f.value;
      used.push(f);
    }
    if (used.length < 10) { console.log('too few countries for the world', ind, cat); continue; }
    const v = sv / sw;
    const measured = used.filter((f) => f.quality !== 'estimated').length;
    out.push({ iso3: 'WLD', indicator: ind, category: cat, value: round(v), unit: used[0]!.unit, year: String(Math.max(...used.map((f) => Number(f.year)))), source_id: mostCommon(used.map((f) => f.source_id)), locator: 'mean of ' + String(used.length) + ' countries weighted by ' + kind + ' (' + String(measured) + ' of them published, the rest our estimates)', quality: 'estimated', method_id: 'world_weighted_mean', note: 'The average of ' + String(used.length) + ' countries, with ' + ((100 * sw) / whole).toFixed(1) + '% of the world\u2019s ' + SIZE[kind] + moved(ind, cat, round(v)) });
    const lo = Math.min(...used.map((f) => f.value));
    const hi = Math.max(...used.map((f) => f.value));
    checks.push(['WLD', ind, cat, 'range', '', '', '', v >= lo && v <= hi ? 'no_second_source' : 'differs_open', CHECKER, today, 'between the lowest (' + String(round(lo)) + ') and highest (' + String(round(hi)) + ') country; no published world figure read']);
  }
}
// Shares over sectors must add up to one.
const sectorSum = out.filter((f) => f.iso3 === 'WLD' && f.indicator === 'employment_by_sector').reduce((a, f) => a + f.value, 0);
if (sectorSum > 0) { checks.push(['WLD', 'employment_by_sector', '', 'total', '', '', String(round((sectorSum - 1) * 100)), Math.abs(sectorSum - 1) < 0.02 ? 'agrees' : 'differs_open', CHECKER, today, 'sector shares add up to ' + String(round(sectorSum))]); }

const header = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
writeFileSync('data/facts/' + OUT + '.csv', [header, ...out.map((f) => [f.iso3, f.indicator, f.category, f.value, f.unit, f.year, f.source_id, f.locator, f.quality, f.method_id, f.note].map(q).join(','))].join('\n') + '\n');
writeFileSync('data/checks/' + OUT + '.csv', ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', ...checks.map((r) => r.map(q).join(','))].join('\n') + '\n');
writeFileSync('data/methods/' + OUT + '.csv', ['method_id,title,explanation,formula,inputs',
  ['taiwan_from_peers', 'Taiwan from similar economies', 'Where we found no free figure for Taiwan, we take the middle value of Korea, Japan, Singapore and Hong Kong, rich East Asian economies like it.', 'median(KOR, JPN, SGP, HKG)', TAIWAN.toSpliced(3, 0, 'office_vacancy').join('|')].map(q).join(','),
  ['world_weighted_mean', 'The world from its countries', 'For the world as a whole we average the countries that have the number. Big countries count more: by people at work for job and pay figures, by population for crime, savings and trust, by output for money figures.\n\nWhich countries\nCountries that we simulate always count, also with an estimate. Small places that are only on the map count where they have a figure of their own. We guess nothing for them, as a guess would only repeat what the others say. Each figure says how many countries are in it and what part of the world they are.', 'sum(weight x value) / sum(weight)', 'employment|workforce|population|gdp'].map(q).join(',')].join('\n') + '\n');
console.log('facts', out.length, 'TWN', out.filter((f) => f.iso3 === 'TWN').length, 'WLD', out.filter((f) => f.iso3 === 'WLD').length, 'sector sum', round(sectorSum));
await save();
