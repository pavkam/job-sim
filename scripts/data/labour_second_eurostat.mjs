// Second source for the ILO modelled labour figures: the European labour force survey (Eurostat) for the 37 countries it covers.
// unemployment_rate against une_rt_a (aged 15-74, percent of labour force), employment against lfsa_egan (aged 15 and over, thousands).
// Only checks; writes data/checks/labour_eurostat_second.csv. Run: node scripts/data/labour_second_eurostat.mjs
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const E = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const get = (name, qs) => {
  const f = 'data/raw/economy/eurostat_' + name + '.json';
  if (!existsSync(f)) {
    writeFileSync(f, curl(['-s', '--compressed', '-m', '120', '-A', UA, E + name + '?format=JSON&lang=EN&' + qs], { maxBuffer: 1 << 28 }));
  }
  return JSON.parse(readFileSync(f, 'utf8'));
};
const series = (j) => {
  const dims = j.id;
  const out = new Map(); // geo|time -> value
  const geoI = j.dimension.geo.category.index;
  const timeI = j.dimension.time.category.index;
  const size = j.size;
  const nTime = size[dims.indexOf('time')];
  for (const [g, gi] of Object.entries(geoI)) {
    for (const [t, ti] of Object.entries(timeI)) {
      // all other dimensions have size 1
      const idx = gi * nTime + ti;
      const v = j.value[idx];
      if (v !== undefined && v !== null) {
        out.set(g + '|' + t, v);
      }
    }
  }
  return out;
};
const ue = series(get('une_rt_a', 'sex=T&unit=PC_ACT&age=Y15-74&sinceTimePeriod=2022'));
const em = series(get('lfsa_egan', 'sex=T&unit=THS_PER&age=Y_GE15&citizen=TOTAL&sinceTimePeriod=2022'));
// ISO 3166 alpha-3 to the geo codes Eurostat uses (alpha-2, with EL for Greece)
const iso2 = new Map(Object.entries({ AUT: 'AT', BEL: 'BE', BGR: 'BG', CHE: 'CH', CYP: 'CY', CZE: 'CZ', DEU: 'DE', DNK: 'DK', EST: 'EE', ESP: 'ES', FIN: 'FI', FRA: 'FR', GRC: 'EL', HRV: 'HR', HUN: 'HU', IRL: 'IE', ISL: 'IS', ITA: 'IT', LTU: 'LT', LUX: 'LU', LVA: 'LV', MLT: 'MT', NLD: 'NL', NOR: 'NO', POL: 'PL', PRT: 'PT', ROU: 'RO', SWE: 'SE', SVN: 'SI', SVK: 'SK', TUR: 'TR', MKD: 'MK', SRB: 'RS', MNE: 'ME', ALB: 'AL', BIH: 'BA', XKX: 'XK' }));
const rows = [];
const parse = (l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => m[1] ?? '');
for (const l of readFileSync('data/facts/labour.csv', 'utf8').split('\n').slice(1).filter(Boolean)) {
  const c = parse(l);
  const ind = c[1];
  if (ind !== 'unemployment_rate' && ind !== 'employment') {
    continue;
  }
  const g = iso2.get(c[0] ?? '');
  const geo = g;
  const y = c[5];
  const v = Number(c[3]);
  const s = ind === 'employment' ? em : ue;
  const w = s.get(geo + '|' + y);
  if (w === undefined || !geo) {
    continue;
  }
  const second = ind === 'employment' ? w * 1000 : w / 100;
  const pct = ind === 'employment' ? ((v - second) / second) * 100 : (v - second) * 100;
  const lim = ind === 'employment' ? 5 : 1.5;
  const unit = ind === 'employment' ? 'percent' : 'percentage points';
  rows.push([c[0], ind, '', 'second_source', 'eurostat_lfs', +second.toPrecision(6), pct.toFixed(2), Math.abs(pct) <= lim ? 'agrees' : 'differs_open', 'researcher-2', today, 'Eurostat ' + (ind === 'employment' ? 'lfsa_egan, aged 15 and over' : 'une_rt_a, aged 15-74') + ', same year ' + y + '. Difference in ' + unit + '. The ILO figure is a model, Eurostat is the national labour force survey harmonised by Eurostat'].map(q).join(','));
}
writeFileSync('data/checks/labour_eurostat_second.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + rows.join('\n') + '\n');
console.log('checks', rows.length, 'open', rows.filter((r) => r.includes('differs_open')).length);
await save();
