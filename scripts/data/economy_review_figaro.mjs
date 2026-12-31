// A second reading of data/facts/countries_figaro.csv (FIGARO 2024), by someone who did not enter it, from the same downloads
// read again in a different way: each buyer's purchases from each seller and the households' purchases are summed from the raw cells of
// Eurostat's FIGARO industry-by-industry table (naio_10_fcp_ii4) with our own mapping, and compared with the records. Kinds of business that
// share a FIGARO code (hotels and restaurants in I, law and consulting in M69_70) are left out, since their split is a method, not a reading.
// Usage: node scripts/data/economy_review_figaro.mjs <folder with the FIGARO downloads XX_2024.json>. Writes data/checks/economy_review_figaro.csv.
import { parseLine, quote } from './lib/csv.mjs';
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';

const WHO = 'researcher-2';
const READ = '2026-12-29';
const dir = process.argv[2];
if (!dir) {
  throw new Error('give the folder of the FIGARO downloads');
}
const MAP = {
  agri: ['A01', 'A02', 'A03'], mining: ['B'], mfg_food: ['C10-12'], mfg_light: ['C13-15', 'C16', 'C17', 'C18', 'C31_32'],
  mfg_process: ['C19', 'C20', 'C21', 'C22', 'C23'], mfg_metal: ['C24', 'C25', 'C28', 'C33'], mfg_elec_veh: ['C26', 'C27', 'C29', 'C30'],
  utilities: ['D35', 'E36', 'E37-39'], construction: ['F'], wholesale: ['G46'], retail: ['G45', 'G47'], transport: ['H49', 'H50', 'H51'],
  logistics: ['H52', 'H53'], info_comms: ['J58', 'J59_60', 'J61', 'J62_63'], banking: ['K64', 'K66'], insurance: ['K65'], real_estate: ['L'],
  admin_support: ['N77', 'N78', 'N79', 'N80-82'], public_admin: ['O84', 'U'], education: ['P85'], health: ['Q86'], social_care: ['Q87_88'],
  arts_sport: ['R90-92', 'R93'], personal_household: ['S94', 'S95', 'S96', 'T'],
};
const ISO2 = { BGR: 'BG', BRA: 'BR', CHE: 'CH', CHN: 'CN', IDN: 'ID', IND: 'IN', IRL: 'IE', JPN: 'JP', KOR: 'KR', MEX: 'MX', NOR: 'NO', ROU: 'RO', RUS: 'RU' };
const records = {};
const [head, ...lines] = readFileSync('data/facts/countries_figaro.csv', 'utf8').split('\n').filter(Boolean);
const cols = parseLine(head);
for (const line of lines) {
  const r = Object.fromEntries(parseLine(line).map((v, i) => [cols[i], v]));
  records[r.iso3 + '|' + r.indicator + '|' + r.category] = r;
}
const out = [];
const tally = { agrees: 0, differs_open: 0 };
for (const [iso, geo] of Object.entries(ISO2)) {
  const year = Number(Object.values(records).find((r) => r.iso3 === iso)?.year);
  const t = JSON.parse(readFileSync(dir + '/' + geo + '_' + year + '.json', 'utf8'));
  const use = t.dimension.ind_use.category.index;
  const ava = t.dimension.ind_ava.category.index;
  const dest = t.dimension.c_dest.category.index;
  const [nA, nD] = [Object.keys(ava).length, Object.keys(dest).length];
  const v = (u, a, d) => t.value[(use[u] * nA + ava[a]) * nD + dest[d]] ?? 0;
  const output = {};
  for (const a of Object.keys(ava)) {
    output[a] = Object.keys(use).reduce((s, u) => s + Object.keys(dest).reduce((s2, d) => s2 + v(u, a, d), 0), 0);
  }
  const out_ = (codes) => codes.reduce((s, c) => s + output[c], 0);
  const compare = (indicator, category, mine) => {
    const rec = records[iso + '|' + indicator + '|' + category];
    if (!rec) {
      throw new Error('no record ' + iso + ' ' + indicator + ' ' + category);
    }
    const theirs = Number(rec.value);
    const gap = mine - theirs;
    const pct = theirs === 0 ? 0 : (gap / theirs) * 100;
    const ok = Math.abs(gap) <= 0.0005 || Math.abs(pct) <= 1;
    tally[ok ? 'agrees' : 'differs_open']++;
    out.push([iso, indicator, category, 'source_reread', 'eurostat_figaro', Number(mine.toPrecision(4)), pct.toFixed(2), ok ? 'agrees' : 'differs_open', WHO, READ,
      'Summed again from the raw cells of naio_10_fcp_ii4 ' + year + ', ' + geo + ', with our own mapping of FIGARO codes' + (ok ? '' : '; the record is ' + theirs)]);
  };
  for (const [buyer, bc] of Object.entries(MAP)) {
    compare('sector_household_share', buyer, bc.reduce((s, a) => s + v('P3_S14', a, geo), 0) / out_(bc));
    for (const [seller, sc] of Object.entries(MAP)) {
      compare('sector_inputs', buyer + '|' + seller, bc.reduce((s, u) => s + sc.reduce((s2, a) => s2 + v(u, a, geo), 0), 0) / out_(bc));
    }
  }
}
writeFileSync('data/checks/economy_review_figaro.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + out.map((r) => r.map(quote).join(',')).join('\n') + '\n');
console.log(JSON.stringify(tally));
await save();
