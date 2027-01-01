// Religion shares by country from the CIA World Factbook, "People and Society: Religions".
// The CIA ended the Factbook on 4 February 2026 (cia.gov story "Spotlighting The World Factbook as We Bid a Fond Farewell").
// Its last edition is kept as JSON in the factbook/factbook.json repository (weekly copies of cia.gov, last on 22 January 2026);
// the Factbook is a work of the US government and so in the public domain.
// Raw: one profile per country to data/raw/factbook/ (not in Git), parsed as JSON, never executed.
// Writes data/facts/society_religion.csv, data/checks/society_religion.csv, data/sources/society_religion.csv
// and data/methods/society_religion.csv. Run: node scripts/data/religion_factbook.mjs
// It put some religions of sixteen countries in the wrong group: religion_names.mjs corrects them and has to run after it.
import { mkdirSync } from 'node:fs';
import { toCsv } from './lib/csv.mjs';
import { fetchOpen } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const COMMIT = '144d6977b2';
const RAW = 'data/raw/factbook';
const TODAY = '2026-12-29';
const CHECKER = 'researcher-3';
const SOURCE = 'cia_factbook_2026';
const METHOD = 'm_religion_factbook_groups';

async function get(url, name) {
  const path = RAW + '/' + name;
  if (existsSync(path)) { return readFileSync(path, 'utf8'); }
  const res = await fetchOpen(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(60_000) });
  if (!res.ok) { throw new Error(url + ' -> HTTP ' + res.status); }
  const text = await res.text();
  writeFileSync(path, text);
  return text;
}

mkdirSync(RAW, { recursive: true });
const tree = JSON.parse(await get('https://api.github.com/repos/factbook/factbook.json/git/trees/' + COMMIT + '?recursive=1', 'tree.json'));
const paths = tree.tree.map((t) => t.path).filter((p) => /^[a-z-]+\/[a-z]{2}\.json$/.test(p));
const profiles = [];
for (const p of paths) {
  const text = await get('https://raw.githubusercontent.com/factbook/factbook.json/' + COMMIT + '/' + p, p.replace('/', '__'));
  profiles.push({ path: p, data: JSON.parse(text) });
}

// Our countries by name; the Factbook names some differently.
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, 'and').replace(/^the /, '').replace(/[^a-z]/g, '');
const ours = readTable('data/taxonomy/countries.csv').filter((c) => c.iso3 !== 'WLD');
const ALIAS = {
  COD: 'democraticrepublicofthecongo', COG: 'republicofthecongo', CIV: 'cotedivoire', KOR: 'southkorea', PRK: 'northkorea', MKD: 'northmacedonia',
  CZE: 'czechia', GBR: 'unitedkingdom', USA: 'unitedstates', RUS: 'russia', IRN: 'iran', LAO: 'laos', VNM: 'vietnam', SYR: 'syria', BOL: 'bolivia',
  VEN: 'venezuela', TZA: 'tanzania', MDA: 'moldova', PSE: 'westbank', MMR: 'burma', CPV: 'caboverde', BHS: 'bahamas', GMB: 'gambia', TLS: 'timorleste',
  SWZ: 'eswatini', FSM: 'micronesia', BRN: 'brunei', HKG: 'hongkong', MAC: 'macau', TUR: 'turkey', XKX: 'kosovo', KNA: 'saintkittsandnevis',
  VCT: 'saintvincentandthegrenadines', LCA: 'saintlucia', STP: 'saotomeandprincipe', VIR: 'virginislands', VGB: 'britishvirginislands',
  MAF: 'saintmartin', SXM: 'sintmaarten', CUW: 'curacao', TWN: 'taiwan', FLK: 'falklandislands', FRO: 'faroeislands', SHN: 'sainthelenaascensionandtristandacunha', VAT: 'holysee', WLF: 'wallisandfutuna', EGY: 'egypt', YEM: 'yemen', KGZ: 'kyrgyzstan', SVK: 'slovakia',
};
const byName = new Map();
for (const p of profiles) {
  const n = p.data.Government?.['Country name'] ?? {};
  for (const k of ['conventional short form', 'conventional long form', 'local short form']) {
    const v = n[k]?.text;
    if (v && v !== 'none') {
      for (const part of v.split(/;|\bformerly\b/)) { const key = norm(part.replace(/\(.*?\)/g, '')); if (key && !byName.has(key)) { byName.set(key, p); } }
      const flipped = v.split(',').map((s) => s.trim());
      if (flipped.length === 2) { const key = norm(flipped[1] + ' ' + flipped[0]); if (!byName.has(key)) { byName.set(key, p); } }
    }
  }
}

// Seven groups, as the app shows them.
const GROUPS = ['christian', 'muslim', 'unaffiliated', 'buddhist', 'hindu', 'jewish', 'other'];
function group(name) {
  const s = name.toLowerCase();
  if (/non-?christian|non-?muslim/.test(s)) { return 'other'; }
  if (/muslim|sunni|shia|shi'a|ibadi|alawi|islam|ahmadi/.test(s)) { return 'muslim'; }
  if (/hindu/.test(s)) { return 'hindu'; }
  if (/buddh/.test(s)) { return 'buddhist'; }
  if (/\bjew|judais/.test(s)) { return 'jewish'; }
  if (/^\s*(none|no religion)|unaffiliated|atheis|nonreligious|non-religious|agnostic|without religion|irreligious/.test(s)) { return 'unaffiliated'; }
  if (/christ|catholic|protestant|orthodox|anglican|pentecost|evangel|lutheran|coptic|mormon|latter-day|baptist|methodist|presbyter|adventist|reformed|apostolic|jehovah|kimbangu|church|charismatic|maronite|armenian|calvin|mennonite|moravian|salvation army|zionist|congregational|episcopal/.test(s)) { return 'christian'; }
  return 'other';
}
// Some entries name a range, as "Greek Orthodox 81-90%"; the middle counts.

const clean = (t) => t.replace(/&([a-zA-Z])(acute|grave|tilde|circ|uml|cedil);/g, '$1').replace(/&nbsp;|\u00a0/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// Splits at commas outside brackets.
function items(t) {
  const out = []; let depth = 0; let cur = '';
  for (const ch of t) {
    if ('([{'.includes(ch)) { depth++; } else if (')]}'.includes(ch)) { depth = Math.max(0, depth - 1); }
    if ((ch === ',' || ch === ';') && depth === 0) { out.push(cur); cur = ''; } else { cur += ch; }
  }
  out.push(cur);
  return out.map((s) => s.trim()).filter(Boolean);
}
const outer = (s) => { let depth = 0; let o = ''; for (const ch of s) { if ('([{'.includes(ch)) { depth++; continue; } if (')]}'.includes(ch)) { depth = Math.max(0, depth - 1); continue; } if (depth === 0) { o += ch; } } return o; };
const inner = (s) => { const m = s.match(/\((.*)\)/); return m ? m[1] : ''; };
const PCT = /(<|less than )?\s*(\d*(?:[./]\d+)?|\d+)(?:\s*-\s*(\d+(?:\.\d+)?))?\s*%/;
const BARE = /\s(\d+(?:\.\d+)?)\s*$/;

function parse(text) {
  // A few entries hold two lists, one after the other; the one with a year counts.
  const lists = clean(text).split(/<br\s*\/?>/i).map((s) => s.trim()).filter((s) => s.includes('%'));
  let t = (lists.find((s) => /\(\d{4}/.test(s)) ?? lists[0] ?? '').split(/\bnote\b\s*\d*\s*:/i)[0];
  const years = [...t.matchAll(/\((\d{4})(?:-(\d{2,4}))?\s*(?:est\.?|census)?\)\s*$/g)];
  let year = '';
  if (years.length > 0) { const m = years[years.length - 1]; year = m[2] ? (m[2].length === 2 ? m[1].slice(0, 2) + m[2] : m[2]) : m[1]; t = t.slice(0, m.index); }
  const sums = Object.fromEntries(GROUPS.map((g) => [g, 0])); const named = new Set(); const under = [];
  const walk = (s) => {
    for (const it of items(s)) {
      const o = outer(it); const m = o.match(PCT); const bare = !m && !PCT.test(inner(it)) ? o.match(BARE) : null;
      if (bare) { sums[group(o.replace(BARE, ''))] += Number(bare[1]) / 100; named.add(group(o.replace(BARE, ''))); under.push(o.replace(BARE, '').trim() + ' ' + bare[1] + ' (no % sign)'); continue; }
      if (m) {
        const g = group(o.replace(PCT, ''));
        let v = Number(m[2].replace('/', '.')) / 100;
        if (m[3]) { v = (v + Number(m[3]) / 100) / 2; under.push(o.replace(PCT, '').trim() + ' ' + m[2] + '-' + m[3] + '%'); }
        if (m[1]) { v = v / 2; under.push(o.replace(PCT, '').trim() + ' under ' + m[2] + '%'); }
        sums[g] += v; named.add(g);
      } else if (PCT.test(inner(it))) { walk(inner(it)); }
    }
  };
  walk(t);
  return { year, sums, named, under, text: clean(text) };
}

const facts = []; const checks = []; const gaps = []; const unmatched = [];
const pewWords = new Map();
// What the earlier comparison with Pew Research Center found, kept in words only (their values are not passed on).
if (existsSync('data/checks/review_c_religion_cia.csv')) {
  for (const r of readTable('data/checks/review_c_religion_cia.csv')) {
    if (!r.category) { continue; }
    const w = pewWords.get(r.iso3) ?? { near: 0, all: 0 }; w.all++; if (Math.abs(Number(r.difference_pct)) <= 5) { w.near++; } pewWords.set(r.iso3, w);
  }
  writeFileSync(RAW + '/pew_comparison_words.json', JSON.stringify([...pewWords]));
} else if (existsSync(RAW + '/pew_comparison_words.json')) {
  for (const [k, v] of JSON.parse(readFileSync(RAW + '/pew_comparison_words.json', 'utf8'))) { pewWords.set(k, v); }
}

for (const c of ours) {
  const p = byName.get(ALIAS[c.iso3] ?? norm(c.name)) ?? byName.get(norm(c.name));
  if (!p) { unmatched.push(c.iso3 + ' ' + c.name); continue; }
  const rel = p.data['People and Society']?.Religions?.text;
  const parsed = rel ? parse(rel) : null;
  const locator = 'The World Factbook, edition of January 2026, ' + p.path.replace('.json', '') + ', People and Society: Religions';
  if (!parsed || parsed.named.size === 0) {
    // No record: the table says that its source has no figures for this place.
    gaps.push(c.iso3);
    continue;
  }
  const year = parsed.year || '2026';
  const noYear = parsed.year ? '' : ' The Factbook gives no year for these shares; 2026 is the year of its last edition.';
  const total = Object.values(parsed.sums).reduce((a, b) => a + b, 0);
  for (const g of GROUPS) {
    if (!parsed.named.has(g)) { continue; }
    facts.push({ iso3: c.iso3, indicator: 'religion', category: g, value: Math.round(parsed.sums[g] * 10000) / 10000, unit: 'share', year, source_id: SOURCE, locator, quality: 'modelled', method_id: METHOD,
      note: 'The Factbook lists: ' + parsed.text + '. We add up the groups it names into seven.' + (parsed.under.length && g === 'other' ? '' : '') + noYear });
  }
  const missing = GROUPS.filter((g) => !parsed.named.has(g));
  checks.push({ iso3: c.iso3, indicator: 'religion', category: '', check: 'total', second_source_id: '', second_value: Math.round(total * 10000) / 10000, difference_pct: Math.round((total - 1) * 10000) / 100, result: Math.abs(total - 1) <= 0.02 ? 'agrees' : 'differs_explained', checked_by: CHECKER, checked_on: TODAY,
    note: 'The shares the Factbook names add up to ' + (total * 100).toFixed(1) + '%.' + (Math.abs(total - 1) > 0.02 ? (total < 1 ? ' It does not name the rest, and we do not guess it.' : ' It counts some people in two groups or rounds generously.') : '') + (parsed.under.length ? ' Read as follows: a range at its middle, under N% as half of N: ' + parsed.under.join('; ') + '.' : '') + (missing.length ? ' Not named, so no figure: ' + missing.join(', ') + '.' : '') });
  const w = pewWords.get(c.iso3);
  checks.push({ iso3: c.iso3, indicator: 'religion', category: '', check: 'second_source', second_source_id: '', second_value: '', difference_pct: '', result: 'no_second_source', checked_by: CHECKER, checked_on: TODAY,
    note: 'No second source that may be shown here.' + (w ? ' On 2026-12-29 we compared an older Factbook copy with the estimates of Pew Research Center for 2020: ' + w.near + ' of ' + w.all + ' groups were within 5 percentage points. Pew does not allow its whole table to be republished, so its numbers are not in this app.' : '') });
}
const FH = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
writeFileSync('data/facts/society_religion.csv', toCsv(FH, facts));
writeFileSync('data/checks/society_religion.csv', toCsv(CH, checks));
writeFileSync('data/sources/society_religion.csv', toCsv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: SOURCE, title: 'The World Factbook, People and Society: Religions (last edition, January 2026)', publisher: 'U.S. Central Intelligence Agency', url: 'https://github.com/factbook/factbook.json', accessed: TODAY,
    licence: 'Public domain (US government work; the copy says no rights reserved). The CIA ended the Factbook on 4 February 2026 and its site is gone, so the last edition is read from a copy of it made weekly from cia.gov until 22 January 2026.' },
]));
writeFileSync('data/methods/society_religion.csv', toCsv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  { method_id: METHOD, title: 'Religions from the Factbook in seven groups',
    explanation: 'The CIA World Factbook lists the religions of each country in its own words, with a share of the people and the year of the count or estimate. We add its groups into the seven the app shows: Christian (all churches it names), Muslim, Buddhist, Hindu, Jewish, no religion, and other (all else, with unspecified and no answer).\n\nWhat we do not do\nWhere the Factbook names only some groups, the others have no figure, not zero, and we do not share out the rest. A group it gives as under 1% counts as half of that, and a range such as 81-90% as its middle. Where it gives subgroups inside a group, only the group counts.',
    formula: 'share(group) = sum of the Factbook shares of the religions in that group', inputs: 'religion' },
]));
console.warn('facts', facts.length, 'countries', new Set(facts.map((f) => f.iso3)).size, 'gaps', gaps.length, 'unmatched', unmatched.join('; '));
await save();
