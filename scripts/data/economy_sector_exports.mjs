// Share of each kind of business's sales that go abroad = gross exports / gross output, from the OECD Trade in Value Added database (TiVA 2025 edition),
// newest year since 2020, 111 economies. TiVA groups some of our sectors (wholesale with retail, hotels with restaurants, banks with insurance,
// law with consulting and business support), so they share one figure. Other countries get the median of similar ones (estimated).
// Run: node scripts/data/economy_sector_exports.mjs after fetching data/raw/economy/tiva_world.csv (see the curl in the header of docs/research/economy.md).
// Writes data/facts/economy_sector_exports.csv and data/checks/economy_sector_exports.csv.
import { mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { donors, median } from './lib/fill.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const FILE = 'data/raw/economy/tiva_world.csv';
if (!existsSync(FILE)) {
  // the whole table is about 900 MB because of the partner dimension: keep only the world partner (W)
  const url = 'https://sdmx.oecd.org/sti-public/rest/data/OECD.STI.PIE,DSD_TIVA_MAINLV@DF_MAINLV,1.2/PROD+EXGR.....?startPeriod=2020';
  const all = FILE + '.all';
  curl(['-s', '-f', '-m', '600', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', '-o', all, url]);
  writeFileSync(FILE, execFileSync('awk', ['-F,', 'NR==1||$5=="W"', all], { maxBuffer: 1 << 30 }));
  rmSync(all);
}
const CODES = {
  agri: ['A'],
  mining: ['B'],
  mfg_food: ['C10T12'],
  mfg_light: ['C13T15', 'C16', 'C17_18', 'C31T33'],
  mfg_process: ['C19', 'C20_21', 'C22', 'C23'],
  mfg_metal: ['C24_25', 'C28'],
  mfg_elec_veh: ['C26_27', 'C29_30'],
  utilities: ['D_E'],
  construction: ['F'],
  wholesale: ['G'],
  retail: ['G'],
  transport: ['H49', 'H50', 'H51'],
  logistics: ['H52', 'H53'],
  hotels: ['I'],
  food_service: ['I'],
  info_comms: ['J'],
  banking: ['K'],
  insurance: ['K'],
  real_estate: ['L'],
  legal_account: ['M_N'],
  prof_other: ['M_N'],
  admin_support: ['M_N'],
  public_admin: ['O'],
  education: ['P'],
  health: ['Q'],
  social_care: ['Q'],
  arts_sport: ['R'],
  personal_household: ['S'],
};
const keep = new Set([...JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')), ...readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => l.split(',')[0] ?? '')]);
const meta = new Map(readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => {
  const c = l.split(',');
  return [c[0], { region: c[2], income: c[3] }];
}));
const lines = readFileSync(FILE, 'utf8').split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
const v = new Map(); // iso|year|measure|activity
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < h.length || c[ix('OBS_VALUE')] === '') {
    continue;
  }
  v.set([c[ix('REF_AREA')], c[ix('TIME_PERIOD')], c[ix('MEASURE')], c[ix('ACTIVITY')]].join('|'), Number(c[ix('OBS_VALUE')]));
}
const facts = [];
const checks = [];
const have = new Map(); // sector -> iso -> value
const chk = (iso, s, check, res, note) => checks.push([iso, 'sector_export_share', s, check, '', '', '', res, 'researcher-2', today, note].map(q).join(','));
const isos = [...new Set([...v.keys()].map((k) => k.split('|')[0]))].filter((i) => keep.has(i)).sort();
for (const iso of isos) {
  for (const y of [2024, 2023, 2022, 2021, 2020]) {
    const get = (m, s) => {
      let t = 0;
      for (const a of CODES[s] ?? []) {
        const x = v.get(iso + '|' + y + '|' + m + '|' + a);
        if (x === undefined) {
          return undefined;
        }
        t += x;
      }
      return t;
    };
    const ok = Object.keys(CODES).every((s) => get('PROD', s) !== undefined && get('EXGR', s) !== undefined);
    if (!ok) {
      continue;
    }
    for (const s of Object.keys(CODES)) {
      if (!((get('PROD', s) ?? 0) > 0)) {
        continue; // no output in this kind of business: no share to show, filled below
      }
      const share = Math.min(1, (get('EXGR', s) ?? 0) / (get('PROD', s) ?? 1));
      const shared = (CODES[s] ?? []).length === 1 && Object.entries(CODES).filter(([, cs]) => cs.join() === (CODES[s] ?? []).join()).length > 1;
      facts.push([iso, 'sector_export_share', s, +share.toPrecision(5), 'share', y, 'oecd_tiva', 'OECD TiVA 2025, DF_MAINLV: EXGR (gross exports) over PROD (gross output), partner W, activity ' + (CODES[s] ?? []).join('+'), 'modelled', shared ? 'm_sector_shared_code' : '', shared ? 'TiVA does not split this group: the kinds of business in it share one figure' : ''].map(q).join(','));
      chk(iso, s, 'range', share >= 0 && share <= 1 ? 'agrees' : 'differs_open', 'Between 0 and 100% of sales');
      chk(iso, s, 'second_source', 'no_second_source', 'Only the OECD series was read');
      (have.get(s) ?? have.set(s, new Map()).get(s)).set(iso, share);
    }
    break;
  }
}
// everyone else: median of similar countries, per kind of business
const med = (a) => median(a) ?? 0;
const done = new Set(facts.map((f) => f.split(',').slice(0, 3).join(',')));
const rest = [...meta.keys()].filter((i) => keep.has(i)).sort();
for (const iso of rest) {
  for (const s of Object.keys(CODES)) {
    if (done.has(iso + ',sector_export_share,' + s)) {
      continue;
    }
    const r = donors(iso, have.get(s) ?? new Map(), meta);
    const d = r.d.map((x) => x.v);
    const label = r.label;
    facts.push([iso, 'sector_export_share', s, +med(d).toPrecision(5), 'share', 2022, 'ours_fill', 'Median of ' + d.length + ' countries: ' + label, 'estimated', 'm_fill_median', 'This country, or this kind of business in it, is not in the OECD TiVA tables'].map(q).join(','));
    chk(iso, s, 'second_source', 'no_second_source', 'Estimated from other countries');
  }
}
// What economy_mining_exports.mjs covers is left to it. Run that one again after this.
const mines = new Set(existsSync('data/facts/economy_mining_exports.csv') ? readFileSync('data/facts/economy_mining_exports.csv', 'utf8').split('\n').slice(1).map((l) => l.split(',', 3).join(',')) : []);
const isLeft = (line) => mines.has(line.split(',', 3).join(','));
writeFileSync('data/facts/economy_sector_exports.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.filter((l) => !isLeft(l)).join('\n') + '\n');
writeFileSync('data/checks/economy_sector_exports.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.filter((l) => !isLeft(l)).join('\n') + '\n');
console.log('TiVA countries', isos.length, 'estimated countries', rest.length);
await save();
