// Published head counts of some detailed jobs: doctors and nursing and midwifery personnel (World Bank WDI SH.MED.PHYS.ZS and SH.MED.NUMW.P3, per 1,000 people, multiplied by WDI population of the same year; both series state CC BY-4.0), primary and pre-primary teachers (World Bank SE.PRM.TCHR and SE.PRE.TCHR, UNESCO data, CC BY-4.0).
// Needs data/raw/wb/*.json (scripts/data/labour_wb_health_fetch.mjs) .
import { readFileSync } from 'node:fs';

const latest = (rows, min) => { const best = new Map(); for (const r of rows) { if (!(r.value > 0) || r.year < min) { continue; } const c = best.get(r.iso3); if (!c || r.year > c.year) { best.set(r.iso3, r); } } return best; };
const wb = (code) => JSON.parse(readFileSync('data/raw/wb/' + code + '.json', 'utf8')).filter((v) => v.value !== null && v.value !== undefined && /^[A-Z]{3}$/.test(v.countryiso3code));
const pop = new Map(wb('SP.POP.TOTL').map((v) => [v.countryiso3code + '|' + v.date, v.value]));
const perThousand = (code) => latest(wb(code).map((v) => ({ iso3: v.countryiso3code, year: +v.date, value: v.value / 1000 * pop.get(v.countryiso3code + '|' + v.date), density: v.value })).filter((r) => r.value > 0), 2010);
export function publishedCounts() {
  const cnt = (code) => latest(wb(code).map((v) => ({ iso3: v.countryiso3code, year: +v.date, value: v.value })).filter((r) => r.value > 0), 2015);
  const prim = cnt('SE.PRM.TCHR'); const pre = cnt('SE.PRE.TCHR');
  const teachers = new Map(); for (const [iso, p] of prim) { const q = pre.get(iso); if (q) { // The two are often of different years. The newer one names the record, its place and note name both.
    teachers.set(iso, { iso3: iso, year: Math.max(p.year, q.year), value: p.value + q.value, primary: p, early: q }); } }
  return { doctors: perThousand('SH.MED.PHYS.ZS'), nursing: perThousand('SH.MED.NUMW.P3'), teachers };
}
