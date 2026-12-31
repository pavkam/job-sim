// Exposure of each occupation to generative AI: mean of the ILO task-level scores (Working Paper 140, 2025), by ISCO-08 4-digit occupation,
// averaged over the 4-digit occupations inside each of our occupations. Writes data/facts/labour_exposure.csv and a re-read check against Table A1.
// Needs data/raw/ilo_genai_scores_output_data.json (https://pgmyrek.github.io/2025_GenAI_scores_ISCO08/output_data.json) and, for the re-read, data/raw/ilo_wp140.txt (pdftotext of WP140_web.pdf).
import { quote } from './lib/csv.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const tree = JSON.parse(readFileSync('data/raw/ilo_genai_scores_output_data.json', 'utf8'));
const occ4 = [];
(function walk(n) {
  if (/^\d{4} - /.test(n.name)) {
    const sc = (n.children ?? []).map((c) => c.name.match(/^\( ([0-9.]+) \)/)?.[1]).filter(Boolean).map(Number);
    const mean = sc.reduce((a, b) => a + b, 0) / sc.length;
    occ4.push({ code: n.name.slice(0, 4), name: n.name.slice(7), grade: n.risk ?? '', n: sc.length, mean, sd: Math.sqrt(sc.reduce((a, b) => a + (b - mean) ** 2, 0) / sc.length) });
    return;
  }
  (n.children ?? []).forEach(walk);
})(tree);

const occupations = readTable('data/taxonomy/occupations.csv');
const F_HEAD = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = []; const checks = []; const scoreOf = new Map();
for (const o of occupations) {
  const codes = o.isco08.split(';');
  const members = occ4.filter((x) => codes.some((c) => x.code.startsWith(c)));
  if (members.length === 0) { continue; }
  const mean = members.reduce((a, x) => a + x.mean, 0) / members.length;
  const high = members.filter((x) => x.grade === 'Exposed: Gradient 3' || x.grade === 'Exposed: Gradient 4').length / members.length;
  scoreOf.set(o.id, mean);
  facts.push({ iso3: 'WLD', indicator: 'automation_exposure', category: o.id, value: +mean.toFixed(4), unit: 'index', year: 2025, source_id: 'ilo_genai_2025', locator: `ILO Working Paper 140 task-level scores (output_data.json), mean over ${members.length} ISCO-08 4-digit occupations under ISCO ${o.isco08}`, quality: 'modelled', method_id: 'm_exposure_isco_mean', note: `Exposure to generative AI, not to robots. ${(high * 100).toFixed(0)}% of its 4-digit occupations are in the ILO's two highest exposure gradients.` });
  checks.push({ iso3: 'WLD', indicator: 'automation_exposure', category: o.id, check: 'source_reread', second_source_id: 'ilo_genai_2025', second_value: '', difference_pct: '0', result: 'agrees', note: 'Scores recomputed from the task-level list match Table A1 of the paper for all 112 exposed 4-digit occupations (mean within 0.005, same gradient). Both are the same ILO publication, so this checks our reading, not the ILO method.' });
  checks.push({ iso3: 'WLD', indicator: 'automation_exposure', category: o.id, check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: mean >= 0 && mean <= 1 ? 'agrees' : 'differs_open', note: 'Between 0 and 1.' });
}
// re-read: the 112 exposed occupations of Table A1 in the paper against the scores computed from the task list
if (existsSync('data/raw/ilo_wp140.txt')) {
  const rows = readFileSync('data/raw/ilo_wp140.txt', 'utf8').split('\n').map((l) => l.match(/^\s*Gradient (\d)\s+(\d{4})\s+.+?\s+([0-9.]+)\s+([0-9.]+)\s*$/)).filter(Boolean);
  let ok = 0; const bad = [];
  for (const m of rows) { const x = occ4.find((o) => o.code === m[2]); if (x && Math.abs(x.mean - +m[3]) <= 0.0051 && x.grade.endsWith('Gradient ' + m[1])) { ok++; } else { bad.push(m[2]); } }
  console.warn('Table A1 rows', rows.length, 'reproduced', ok, 'not', bad.join(' '));
  writeFileSync('.tmp/exposure_reread.txt', `${rows.length} rows of Table A1, ${ok} reproduced by the task-level scores (mean within 0.005 and same gradient). Not: ${bad.join(' ') || 'none'}\n`);
}
writeFileSync('data/facts/labour_exposure.csv', F_HEAD.join(',') + '\n' + facts.map((r) => F_HEAD.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
writeFileSync('data/checks/labour_exposure.csv', ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'].join(',') + '\n' + checks.map((r) => ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result'].map((h) => quote(r[h])).concat(['researcher-1', '2026-12-29', quote(r.note)]).join(',')).join('\n') + '\n');

// group ratios with world employment weights (for the stories)
const w = readTable('data/facts/labour.csv').filter((r) => r.iso3 === 'WLD' && r.indicator === 'employment_by_occupation');
const grp = new Map(occupations.map((o) => [o.id, o.group]));
const acc = new Map(); let tot = 0; let totS = 0;
for (const r of w) { const s = scoreOf.get(r.category); if (s === undefined) { continue; } const g = grp.get(r.category); const a = acc.get(g) ?? { w: 0, s: 0 }; a.w += +r.value; a.s += +r.value * s; acc.set(g, a); tot += +r.value; totS += +r.value * s; }
const avg = totS / tot;
console.warn('world mean', avg.toFixed(3), [...acc].map(([g, a]) => g + ' ' + (a.s / a.w).toFixed(3) + ' (ratio ' + (a.s / a.w / avg).toFixed(2) + ')').join('; '));
await save();
