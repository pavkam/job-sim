// US occupations from BLS OEWS (May 2025) mapped to ISCO-08 through the BLS crosswalks, summed into our occupations. Shared by labour_oews.mjs and labour_occupation_fill.mjs.
import { readXlsx, readXls } from './office.mjs';
import { localFile } from './releases.mjs';
import { readTable } from './csv.mjs';

export function usOccupations() {
  const [book,isco,soc] = ['oews','isco','soc'].map(key=>localFile(key));
  const oews = readXlsx(book);
  for(const name of ['O_GROUP','OCC_CODE','TOT_EMP','A_MEAN']) {if(!oews[0]?.includes(name)) {throw new Error('Missing national OEWS column '+name);}}
  const H = oews[0]; const ix = (n) => H.indexOf(n);
  const jobs = oews.slice(1).filter((r) => r[ix('O_GROUP')] === 'detailed').map((r) => ({ soc: r[ix('OCC_CODE')].trim(), emp: +r[ix('TOT_EMP')], mean: +r[ix('A_MEAN')], hasMean: /^[0-9.]+$/.test(r[ix('A_MEAN')]) }));
  const all = oews.slice(1).find((r) => r[ix('O_GROUP')] === 'total'); const allEmp = +all[ix('TOT_EMP')]; const allMean = +all[ix('A_MEAN')];
  const iscoRows = readXls(isco).filter((r) => /^\d{4}$/.test(r[0].trim()) && /^\d\d-\d{4}$/.test(r[3].trim()));
  const soc10to18 = readXlsx(soc).filter((r) => /^\d\d-\d{4}$/.test(r[0].trim()) && /^\d\d-\d{4}$/.test(r[2].trim()));
  if(!iscoRows.length || !soc10to18.length){throw new Error('Both ISCO-08 and 2010 to 2018 SOC crosswalks are required');}
  const iscoOf10 = new Map(); for (const r of iscoRows) { const k = r[3].trim(); (iscoOf10.get(k) ?? iscoOf10.set(k, new Set()).get(k)).add(r[0].trim()); }
  const old = new Map(); for (const r of soc10to18) { const k = r[2].trim(); (old.get(k) ?? old.set(k, new Set()).get(k)).add(r[0].trim()); }
  // SOC 2018 > ISCO-08 4-digit
  const direct = (soc) => { const out = new Set(); for (const o of old.get(soc) ?? []) { for (const i of iscoOf10.get(o) ?? []) { out.add(i); } } return out; };
  // OEWS also publishes some grouped codes (13-1020, 31-1120) and a few SOC 2018 codes the crosswalk cannot reach; they take the ISCO codes of the occupations next to them (same first six characters, then five).
  const viaNeighbours = (soc) => { for (const n of [6, 5]) { const out = new Set(); for (const k of old.keys()) { if (k !== soc && k.startsWith(soc.slice(0, n))) { for (const i of direct(k)) { out.add(i); } } } if (out.size > 0) { return out; } } return new Set(); };
  const iscoOf18 = (soc) => { const d = direct(soc); return [...(d.size > 0 ? d : viaNeighbours(soc))]; };
  const alloc = new Map(); // isco4 > {emp, wage}
  let unmapped = 0; let unmappedList = [];
  for (const j of jobs) {
    const t = iscoOf18(j.soc); if (t.length === 0) { unmapped += j.emp; unmappedList.push(j.soc); continue; }
    for (const i of t) { const a = alloc.get(i) ?? { emp: 0, wEmp: 0, wage: 0 }; const share = j.emp / t.length; a.emp += share; if (j.hasMean) { a.wEmp += share; a.wage += share * j.mean; } alloc.set(i, a); }
  }
  const jobsTotal = jobs.reduce((a, j) => a + j.emp, 0);
  const occ = readTable('data/taxonomy/occupations.csv'); const groupOf = new Map(occ.map((o) => [o.id, o.group]));
  const res = new Map();
  for (const o of occ) {
    const codes = o.isco08.split(';'); let emp = 0; let wEmp = 0; let wage = 0;
    for (const [i, a] of alloc) { if (codes.some((c) => i.startsWith(c))) { emp += a.emp; wEmp += a.wEmp; wage += a.wage; } }
    if (emp > 0 && wEmp > 0) { res.set(o.id, { emp, mean: wage / wEmp }); }
  }
  
  return { res, occ, groupOf, jobsTotal, allEmp, allMean, unmapped, unmappedList, jobs, direct, iscoOf18 };
}
