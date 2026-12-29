// What businesses pay that they can't cut quickly, as shares of their output, by ISIC rev. 4 section:
// bought-in goods and services (intermediate consumption), wages, rent and energy.
// OECD supply-use tables: DF_USEVA_T1600 (output P1, intermediate consumption P2, wages D11 by activity)
// and DF_INDICATOR_P2_PRODUCT_SHARE_B (products in intermediate consumption, domestic supply only).
// Writes data/build/business_costs_by_section.csv. RESUME=1 reuses data/raw/prices.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const RAW = 'data/raw/prices';
const OUT = 'data/build/business_costs_by_section.csv';
const UA = 'Mozilla/5.0 (data research)';
const ACCEPT = 'application/vnd.sdmx.data+csv; charset=utf-8; labels=both';
const AREAS = 'USA+GRC+ESP+IRL';
mkdirSync(RAW, { recursive: true });
mkdirSync('data/build', { recursive: true });

const fetchTo = (name, url) => {
  const path = RAW + '/' + name;
  if (!(process.env.RESUME && existsSync(path))) {
    execFileSync('curl', ['-sS', '-L', '--max-time', '400', '-A', UA, '-H', 'Accept: ' + ACCEPT, '-o', path, url]);
  }
  return readFileSync(path, 'utf8');
};
const split = line => {
  const out = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQ && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQ = !inQ;
      }
    } else if (c === ',' && !inQ) {
      out.push(cur);
      cur = '';
    } else {
      cur += c;
    }
  }
  out.push(cur);
  return out;
};
const table = text => {
  const lines = text.trim().split('\n');
  const head = split(lines[0]).map(h => h.split(':')[0]);
  return lines.slice(1).map(l => Object.fromEntries(split(l).map((v, i) => [head[i], v])));
};
const code = v => v.split(':')[0];
const label = v => v.split(': ').slice(1).join(': ');

const use = table(fetchTo('oecd_useva_t1600.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEVA_T1600,/A.' + AREAS + '.........?startPeriod=2007&endPeriod=2016'));
const mix = table(fetchTo('oecd_p2_product_share.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_INDICATOR_P2_PRODUCT_SHARE_B,/A.' + AREAS + '.........?startPeriod=2007&endPeriod=2016'));

// Sections only: one capital letter, and the total.
const SECTION = /^([A-U]|_T)$/;
const key = (iso, act, year) => iso + '|' + act + '|' + year;
const flows = new Map();
const names = new Map();
for (const r of use) {
  const act = code(r.ACTIVITY);
  if (!SECTION.test(act) || !code(r.UNIT_MEASURE).startsWith('XDC')) {
    continue;
  }
  const k = key(code(r.REF_AREA), act, r.TIME_PERIOD);
  const f = flows.get(k) ?? {};
  f[code(r.TRANSACTION)] = Number(r.OBS_VALUE);
  flows.set(k, f);
  names.set(act, label(r.ACTIVITY));
}
const RENT = ['CPA08_L68B'];
const ENERGY = ['CPA08_D', 'CPA08_C19', 'CPA08_B05', 'CPA08_B06'];
const shares = new Map();
for (const r of mix) {
  const act = code(r.ACTIVITY);
  if (!SECTION.test(act)) {
    continue;
  }
  const k = key(code(r.REF_AREA), act, r.TIME_PERIOD);
  const s = shares.get(k) ?? { rent: 0, energy: 0, seen: 0 };
  const p = code(r.PRODUCT);
  if (RENT.includes(p)) {
    s.rent += Number(r.OBS_VALUE) / 100;
    s.seen++;
  }
  if (ENERGY.includes(p)) {
    s.energy += Number(r.OBS_VALUE) / 100;
    s.seen++;
  }
  shares.set(k, s);
}

const rows = [];
const q = v => (/[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v));
const round = v => Math.round(v * 10000) / 10000;
const where = (table, iso, act, year) => 'OECD ' + table + ', ' + iso + ', activity ' + act + ' (' + names.get(act) + '), ' + year;
for (const [k, f] of flows) {
  const [iso, act, year] = k.split('|');
  if (!(f.P1 > 0) || !(f.P2 >= 0)) {
    continue;
  }
  const ic = f.P2 / f.P1;
  const cat = act === '_T' ? '' : act;
  rows.push([iso, 'intermediate_share_of_output', cat, round(ic), 'share', year, 'oecd_useva_t1600', where('DF_USEVA_T1600, P2 over P1, national currency', iso, act, year), 'measured', 'm_share_of_output', 'Bought-in goods and services over output, at basic prices']);
  if (f.D11 >= 0) {
    rows.push([iso, 'wage_share_of_output', cat, round(f.D11 / f.P1), 'share', year, 'oecd_useva_t1600', where('DF_USEVA_T1600, D11 over P1, national currency', iso, act, year), 'measured', 'm_share_of_output', 'Wages and salaries over output; employer contributions and the pay of the self-employed not included']);
  }
  const s = shares.get(k);
  if (s && s.seen > 0) {
    rows.push([iso, 'rent_share_of_output', cat, round(s.rent * ic), 'share', year, 'oecd_p2_product_share', where('DF_INDICATOR_P2_PRODUCT_SHARE_B, product L68B, times P2 over P1', iso, act, year), 'measured', 'm_share_of_output', 'Real estate services other than imputed rent, from home suppliers only']);
    rows.push([iso, 'energy_share_of_output', cat, round(s.energy * ic), 'share', year, 'oecd_p2_product_share', where('DF_INDICATOR_P2_PRODUCT_SHARE_B, products D, C19, B05, B06, times P2 over P1', iso, act, year), 'measured', 'm_share_of_output', 'Electricity, gas, refined fuels, coal, crude oil and gas from home suppliers only: imported fuel is missing, so this is a floor']);
  }
}
rows.sort((a, b) => (a[0] + a[1] + a[2] + a[5] < b[0] + b[1] + b[2] + b[5] ? -1 : 1));
const header = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
writeFileSync(OUT, [header, ...rows.map(r => r.map(q).join(','))].join('\n') + '\n');
console.log(rows.length + ' rows to ' + OUT);
