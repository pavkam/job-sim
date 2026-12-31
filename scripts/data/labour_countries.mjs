// Builds data/taxonomy/countries.csv: every country with labour facts, every country on the map, and WLD.
// Name: the map's plain name, else the ILOSTAT label. Region and income level: the ILOSTAT country table (World Bank income group, ILO region).
import { quote } from './lib/csv.mjs';
import { readFileSync, readTable, writeFileSync } from './lib/tables.mjs';

const ilo = new Map();
for (const r of readTable('data/raw/ilo_ref_area_toc.csv')) {
  if (r.freq === 'A') { ilo.set(r.ref_area, r); }
}
const map = new Map();
const topo = JSON.parse(readFileSync('public/map/world-50m.json', 'utf8'));
for (const g of topo.objects.countries.geometries) {
  const p = g.properties;
  if (p?.iso3 && p.iso3 !== '-99') { map.set(p.iso3, p.name); }
}
const factIsos = new Set(readTable('data/facts/labour.csv').map((r) => r.iso3));
const all = new Set([...factIsos, ...map.keys()]);
all.delete('WLD');
const rows = [];
for (const iso of [...all].sort()) {
  const a = ilo.get(iso === 'XKX' ? 'KOS' : iso);
  const name = map.get(iso) ?? a?.['ref_area.label'] ?? iso;
  rows.push({
    iso3: iso,
    name,
    region: a?.['ilo_region.label'] ?? '',
    income_level: a?.['wb_income_group.label'] ?? '',
    source_id: a ? 'ilostat_ref_area_groups' : '',
    locator: a ? `ref_area=${iso}; columns ilo_region.label, wb_income_group.label` : '',
  });
}
rows.push({ iso3: 'WLD', name: 'World', region: '', income_level: '', source_id: '', locator: '' });
const head = ['iso3', 'name', 'region', 'income_level', 'source_id', 'locator'];
writeFileSync('data/taxonomy/countries.csv', head.join(',') + '\n' + rows.map((r) => head.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
const noGroup = rows.filter((r) => !r.region && r.iso3 !== 'WLD').map((r) => r.iso3 + ' ' + r.name);
console.warn('countries', rows.length, 'without region/income:', noGroup.length, noGroup.join('; '));
