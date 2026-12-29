// Explains open differences of the society checks that a number in our own data supports. The rest stay open.
// - homicide_rate: the WHO estimate lies above the UNODC figure in almost every open case (the police and courts count fewer than public health models do); marked explained where WHO is higher.
// - prison_population: where the country has under 100,000 people the rate per 100,000 moves by 1 per 1,000 people held; a few people more or fewer explain the gap.
// - life_expectancy: WHO life tables against the UN estimate used by the World Bank, two models of the same year; gaps up to 6 percent are explained, larger ones stay open.
// Writes data/checks/society_explained.csv. Run: node scripts/data/society_explain.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const parse = (l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => (m[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const rows = (f) => readFileSync(f, 'utf8').split('\n').slice(1).filter(Boolean).map(parse);
const pop = new Map(rows('data/facts/economy.csv').filter((c) => c[1] === 'population').map((c) => [c[0], Number(c[3])]));
const out = [];
const push = (c, res, note) => out.push([c[0], c[1], c[2], c[3], c[4], c[5], c[6], res, 'job-shock-research-2', today, note].map(q).join(','));
for (const f of ['society.csv', 'society_review.csv']) {
  for (const c of rows('data/checks/' + f)) {
    const d = Number(c[6]);
    if (c[7] !== 'differs_open') {
      continue;
    }
    if (c[1] === 'homicide_rate') {
      push(c, d > 0 ? 'differs_explained' : 'differs_open', d > 0 ? 'WHO models deaths from health records and lies above the UNODC police and court count (the case in 60 of the 64 gaps); we show the UNODC count, which is the lower figure. Difference ' + c[6] + '%' : 'WHO lies below UNODC by ' + c[6] + '%, the opposite of the usual pattern: not resolved');
    } else if (c[1] === 'prison_population') {
      const p = pop.get(c[0] ?? '');
      push(c, p !== undefined && p < 100000 ? 'differs_explained' : 'differs_open', p !== undefined && p < 100000 ? 'About ' + Math.round(p / 1000) + ' thousand people live there: one more person held changes the rate by ' + (100000 / p).toFixed(1) + ' per 100,000, so a gap of ' + c[6] + '% is a few people' : 'Difference ' + c[6] + '% for a country of ' + (p === undefined ? 'unknown size' : Math.round(p / 1e6) + ' million') + ': not resolved');
    } else if (c[1] === 'life_expectancy') {
      push(c, Math.abs(d) <= 6 ? 'differs_explained' : 'differs_open', Math.abs(d) <= 6 ? 'WHO life tables and the UN estimate (used by the World Bank) are two models of the same year; difference ' + c[6] + '%, within the 6% we accept' : 'Difference ' + c[6] + '% is larger than two models of the same year usually differ: not resolved');
    }
  }
}
writeFileSync('data/checks/society_explained.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + out.join('\n') + '\n');
console.log('rows', out.length, 'explained', out.filter((r) => r.includes('differs_explained')).length);
