// The second look at what hotels, restaurants, law firms and consultants buy and sell (sector_inputs, sector_household_share) in 13 countries, by
// somebody who did not enter them. FIGARO has each two of them as one industry (I and M69_70), and we split it. The split is worked out again
// from the words of the method, with other code. It says that we did what we say, not that the split is right: no source tells the two apart.
// Writes checks, no facts.
// Run: node scripts/data/check_figaro_split.mjs (RESUME=1 reuses the downloads in data/raw/check_figaro, DRY=1 writes nothing)
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { keep, records } from '../world/records.mjs';
import { curl } from './lib/download.mjs';

const READ = '2026-12-31';
const WHO = 'researcher-2';
const RAW = 'data/raw/check_figaro/';
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_fcp_ii4?format=JSON&lang=EN';
const CODE = { BGR: 'BG', BRA: 'BR', CHE: 'CH', CHN: 'CN', IDN: 'ID', IND: 'IN', IRL: 'IE', JPN: 'JP', KOR: 'KR', MEX: 'MX', NOR: 'NO', ROU: 'RO', RUS: 'RU' };
/** Each industry of FIGARO and the kind of business it belongs to. Two hold two kinds, by the number of their divisions. */
const PARTS = { I: { hotels: 1 / 2, food_service: 1 / 2 }, M69_70: { legal_account: 1 / 2, prof_other: 1 / 2 } };
const WHOLE = {
  agri: 'A01 A02 A03', mining: 'B', mfg_food: 'C10-12', mfg_light: 'C13-15 C16 C17 C18 C31_32', mfg_process: 'C19 C20 C21 C22 C23', mfg_metal: 'C24 C25 C28 C33',
  mfg_elec_veh: 'C26 C27 C29 C30', utilities: 'D35 E36 E37-39', construction: 'F', wholesale: 'G46', retail: 'G45 G47', transport: 'H49 H50 H51', logistics: 'H52 H53',
  info_comms: 'J58 J59_60 J61 J62_63', banking: 'K64 K66', insurance: 'K65', real_estate: 'L', prof_other: 'M71 M72 M73 M74_75', admin_support: 'N77 N78 N79 N80-82',
  public_admin: 'O84 U', education: 'P85', health: 'Q86', social_care: 'Q87_88', arts_sport: 'R90-92 R93', personal_household: 'S94 S95 S96 T',
};
for (const [kind, codes] of Object.entries(WHOLE)) {
  codes.split(' ').forEach((code) => (PARTS[code] = { [kind]: 1 }));
}
const SPLIT = new Set(['hotels', 'food_service', 'legal_account', 'prof_other']);
mkdirSync(RAW, { recursive: true });
const facts = (await records('facts')).filter((f) => f.source_id === 'eurostat_figaro' && CODE[f.iso3] && ['sector_inputs', 'sector_household_share'].includes(f.indicator));
const checks = [];
const worst = [];
for (const [iso3, geo] of Object.entries(CODE)) {
  const here = facts.filter((f) => f.iso3 === iso3 && f.category.split('|').some((kind) => SPLIT.has(kind)));
  const { year } = here[0];
  const file = RAW + geo + '_' + year + '.json';
  if (!(process.env.RESUME === '1' && existsSync(file))) {
    curl(['-sS', '--fail', '--max-time', '400', '-o', file, API + '&c_orig=' + geo + '&time=' + year]);
  }
  const { id, size, dimension, value } = JSON.parse(readFileSync(file, 'utf8'));
  const names = id.map((key) => Object.entries(dimension[key].category.index).sort((a, b) => a[1] - b[1]).map(([code]) => code));
  const [seller, buyer, where] = ['ind_ava', 'ind_use', 'c_dest'].map((key) => id.indexOf(key));
  const made = {};
  const sold = {};
  const homes = {};
  for (const [at, amount] of Object.entries(value)) {
    const cell = [];
    let rest = Number(at);
    for (let i = id.length - 1; i >= 0; i--) {
      cell[i] = names[i][rest % size[i]];
      rest = Math.floor(rest / size[i]);
    }
    for (const [from, a] of Object.entries(PARTS[cell[seller]] ?? {})) {
      made[from] = (made[from] ?? 0) + a * amount;
      if (cell[where] === geo) {
        homes[from] = (homes[from] ?? 0) + (cell[buyer] === 'P3_S14' ? a * amount : 0);
        for (const [to, b] of Object.entries(PARTS[cell[buyer]] ?? {})) {
          sold[to + '|' + from] = (sold[to + '|' + from] ?? 0) + a * b * amount;
        }
      }
    }
  }
  for (const f of here) {
    const [to] = f.category.split('|');
    const again = f.indicator === 'sector_inputs' ? (sold[f.category] ?? 0) / made[to] : Math.min(1, homes[to] / made[to]);
    const off = Math.abs(f.value - again);
    const agrees = off <= 0.0002 || off <= 0.005 * again;
    worst.push({ f, again, off, agrees });
    checks.push({ iso3, indicator: f.indicator, category: f.category, check: 'recalculated', result: agrees ? 'agrees' : 'differs_open', second_source_id: 'eurostat_figaro', second_value: String(Number(again.toPrecision(4))), second_year: '', compared_value: '', difference_pct: again > 0 ? (100 * (f.value / again - 1)).toFixed(1) : '', checked_by: WHO, checked_on: READ, note: agrees ? 'Worked out again from FIGARO by the words of the method, with other code. No source tells the two kinds of business apart' : 'Worked out again from FIGARO by the words of the method, and it comes out otherwise' });
  }
}
console.log(checks.length, 'worked out again,', worst.filter((w) => w.agrees).length, 'agree');
console.log(worst.filter((w) => !w.agrees).sort((a, b) => b.off - a.off).slice(0, 20).map(({ f, again }) => [f.iso3, f.category, f.value, again.toFixed(5)].join(' ')).join('; '));
if (process.env.DRY !== '1') {
  await keep({ by: WHO, mine: () => false, checks });
}
