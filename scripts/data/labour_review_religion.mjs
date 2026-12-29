// Second source for religion shares (task 222c): CIA World Factbook, "People and society: religions" (a copy of the Factbook data, public domain), against Pew.
// Raw: https://raw.githubusercontent.com/iancoleman/cia_world_factbook_api/master/data/factbook.json > data/raw/cia/factbook.json
// Writes data/checks/review_c_religion_cia.csv.
import { writeFileSync, readdirSync, readFileSync } from 'node:fs';
import { readTable, quote } from './lib/csv.mjs';

const fb = JSON.parse(readFileSync('data/raw/cia/factbook.json', 'utf8')).countries;
const norm = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/^the /, '').replace(/[^a-z]/g, '');
const ours = readTable('data/taxonomy/countries.csv').filter((c) => c.iso3 !== 'WLD');
const byName = new Map(); for (const [k, v] of Object.entries(fb)) { const g = v.data?.government?.country_name; for (const n of [k, g?.conventional_short_form, g?.conventional_long_form]) { if (n && n !== 'none') { byName.set(norm(n), v); } } }
const alias = { COD: 'democraticrepublicofthecongo', COG: 'republicofthecongo', CIV: 'cotedivoire', KOR: 'southkorea', PRK: 'northkorea', MKD: 'northmacedonia', CZE: 'czechia', GBR: 'unitedkingdom', USA: 'unitedstates', RUS: 'russia', IRN: 'iran', LAO: 'laos', VNM: 'vietnam', SYR: 'syria', BOL: 'bolivia', VEN: 'venezuela', TZA: 'tanzania', MDA: 'moldova', PSE: 'westbank', MMR: 'burma', CPV: 'caboverde', BHS: 'bahamasthe', GMB: 'gambiathe', TLS: 'timorleste', SWZ: 'eswatini', FSM: 'micronesiafederatedstatesof', BRN: 'brunei', HKG: 'hongkong', MAC: 'macau', TUR: 'turkey', XKX: 'kosovo' };
const cat = (n) => { const s = (n ?? '').toLowerCase(); if (/muslim|sunni|shia|shi'a|ibadi|alawi|islam|ahmadi/.test(s)) { return 'muslim'; } if (/hindu/.test(s)) { return 'hindu'; } if (/buddh/.test(s)) { return 'buddhist'; } if (/jew/.test(s)) { return 'jewish'; } if (/^none|unaffiliated|atheist|no religion|nonreligious|non-religious|agnostic/.test(s)) { return 'unaffiliated'; } if (/christian|catholic|protestant|orthodox|anglican|pentecost|evangel|lutheran|coptic|mormon|baptist|methodist|presbyter|adventist|reformed|apostolic/.test(s)) { return 'christian'; } return 'other'; };
const pew = new Map(readdirSync('data/facts').flatMap((f) => readTable('data/facts/' + f)).filter((r) => r.indicator === 'religion').map((r) => [r.iso3 + '|' + r.category, r]));
const CH = ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'];
const rows = []; const res = { agrees: 0, differs_explained: 0, differs_open: 0, none: 0 }; let matched = 0;
for (const c of ours) {
  const v = byName.get(alias[c.iso3] ?? norm(c.name)); const rel = v?.data?.people?.religions; if (!rel?.religion) { if (pew.has(c.iso3 + '|christian')) { res.none++; rows.push([c.iso3, 'religion', '', 'second_source', '', '', '', 'no_second_source', 'job-shock-research', '2026-12-29', 'The CIA World Factbook has no religion shares for this country.']); } continue; }
  matched++; const sums = { christian: 0, muslim: 0, hindu: 0, buddhist: 0, jewish: 0, unaffiliated: 0, other: 0 }; let any = false;
  for (const r of rel.religion) { if (typeof r.percent === 'number') { sums[cat(r.name)] += r.percent / 100; any = true; } }
  if (!any) { res.none++; continue; }
  const year = (rel.date ?? '').toString().slice(0, 4); const residual = Math.max(0, 1 - (sums.christian + sums.muslim + sums.hindu + sums.buddhist + sums.jewish + sums.unaffiliated)) + sums.other;
  for (const k of ['christian', 'muslim', 'hindu', 'buddhist', 'unaffiliated']) {
    const p = pew.get(c.iso3 + '|' + k); if (!p) { continue; } const mine = +p.value; const theirs = sums[k]; const d = (mine - theirs) * 100;
    let result; let why;
    if (Math.abs(d) <= 5) { result = 'agrees'; why = 'Within 5 percentage points.'; }
    else if (+year && 2020 - +year >= 5) { result = 'differs_explained'; why = `The Factbook figure is from ${year}, ${2020 - +year} years older than Pew's 2020.`; }
    else if (residual >= Math.abs(d) / 100 * 0.8) { result = 'differs_explained'; why = `The Factbook leaves ${(residual * 100).toFixed(1)}% as other, unspecified or not listed (Pew assigns all of it), which can hold the gap of ${Math.abs(d).toFixed(1)} points.`; }
    else { result = 'differs_open'; why = `${Math.abs(d).toFixed(1)} points apart; the Factbook year is ${year || 'not given'}, only ${residual > 0 ? (residual * 100).toFixed(1) + '% is unassigned' : 'nothing is unassigned'}, and no other reason was found.`; }
    res[result]++;
    rows.push([c.iso3, 'religion', k, 'second_source', 'cia_factbook', +theirs.toFixed(4), d.toFixed(1), result, 'job-shock-research', '2026-12-29', `Pew ${mine.toFixed(3)} (2020), CIA World Factbook ${theirs.toFixed(3)} (${year || 'year not given'}). Difference in percentage points. ${why}`]);
  }
}
writeFileSync('data/checks/review_c_religion_cia.csv', CH.join(',') + '\n' + rows.map((r) => r.map(quote).join(',')).join('\n') + '\n');
console.warn('matched', matched, 'of', ours.length, JSON.stringify(res));
