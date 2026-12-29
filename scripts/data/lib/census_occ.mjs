// Census 2018 occupation codes (CPS since January 2020) to our occupations of data/taxonomy/occupations.csv:
// Census code > SOC 2018 (Census list, sheet 2) > SOC 2010 > ISCO-08 (BLS crosswalks) > occupation by ISCO prefix.
// A Census code that reaches several occupations is split in equal parts, as lib/oews.mjs does for SOC codes.
import { readXlsx, readXls } from './office.mjs';
import { readTable } from './csv.mjs';

export function censusOccupations(dir = 'data/raw/cohorts') {
  const census = readXlsx(`${dir}/census2018_occ.xlsx`, 'xl/worksheets/sheet2.xml')
    .filter((r) => /^\d{4}$/.test((r[2] ?? '').trim()) && /^\d\d-\d{3}[\dX]$/.test((r[3] ?? '').trim()))
    .map((r) => ({ code: +r[2].trim(), soc: r[3].trim(), title: r[1].trim() }));
  const isco = readXls(`${dir}/ISCO_SOC_Crosswalk.xls`).filter((r) => /^\d{4}$/.test(r[0].trim()) && /^\d\d-\d{4}$/.test(r[3].trim()));
  const s1018 = readXlsx(`${dir}/soc_2010_to_2018_crosswalk.xlsx`).filter((r) => /^\d\d-\d{4}$/.test(r[0].trim()) && /^\d\d-\d{4}$/.test(r[2].trim()));
  const iscoOf10 = new Map(); for (const r of isco) { const k = r[3].trim(); (iscoOf10.get(k) ?? iscoOf10.set(k, new Set()).get(k)).add(r[0].trim()); }
  const old = new Map(); for (const r of s1018) { const k = r[2].trim(); (old.get(k) ?? old.set(k, new Set()).get(k)).add(r[0].trim()); }
  const direct = (soc) => { const out = new Set(); for (const o of old.get(soc) ?? []) { for (const i of iscoOf10.get(o) ?? []) { out.add(i); } } return out; };
  // Grouped SOC codes (41-2010, 15-124X) take the ISCO codes of the SOC codes that start like them.
  const iscoOf18 = (soc) => {
    const d = direct(soc); if (d.size > 0) { return [...d]; }
    const stem = soc.replace(/X+$/, '').replace(/0+$/, '');
    for (const n of [stem.length, 6, 5]) { const out = new Set(); for (const k of old.keys()) { if (k.startsWith(soc.slice(0, n).replace(/X/g, ''))) { for (const i of direct(k)) { out.add(i); } } } if (out.size > 0) { return [...out]; } }
    return [];
  };
  const occ = readTable('data/taxonomy/occupations.csv');
  const level = (lv) => occ.filter((o) => o.level === String(lv));
  const pick = (codes, list) => { const w = new Map(); for (const i of codes) { const o = list.find((x) => x.isco08.split(';').some((c) => i.startsWith(c))); if (o) { w.set(o.id, (w.get(o.id) ?? 0) + 1 / codes.length); } } return w; };
  const map = new Map();
  for (const c of census) {
    const codes = c.soc.startsWith('55-') ? ['0110'] : iscoOf18(c.soc);
    map.set(c.code, { soc: c.soc, title: c.title, isco: codes, l2: pick(codes, level(2)), l3: pick(codes, level(3)) });
  }
  return { map, occ };
}
