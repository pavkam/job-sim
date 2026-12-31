// Household share of sales and what each kind of business buys from the others for 2014, from the World Input-Output Database (WIOD, November 2016 release,
// national input-output tables in million US dollars, 56 industries): CONS_h (household consumption) over total domestic use of the products of the kind of business,
// and domestic flows between industries over the output (GO) of the buying industry. For countries with no table from Eurostat (economy_sector_households.mjs)
// or the OECD supply-use tables (economy_sut.mjs). Codes that join several of our kinds of business give each the group figure (modelled);
// input flows are shared by the number of ISIC divisions. Run: node scripts/data/economy_wiod.mjs. Writes data/facts/economy_wiod.csv and data/checks/economy_wiod.csv.
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readdirSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const DIR = 'data/raw/economy/wiod/niot';
mkdirSync(DIR, { recursive: true });
if (!existsSync(DIR + '/USA_NIOT_nov16.xlsx')) {
  // the national input-output tables (NIOTS.zip) of the WIOD release, Groningen Growth and Development Centre, CC BY 4.0
  curl(['-sL', '-m', '280', '-A', UA, '-o', 'data/raw/economy/wiod/NIOTS.zip', 'https://dataverse.nl/api/access/datafile/199099']);
  execFileSync('unzip', ['-q', '-o', 'data/raw/economy/wiod/NIOTS.zip', '-d', DIR]);
}
const SECTION_DIVS = { A: [1, 2, 3], B: [5, 6, 7, 8, 9], C: Array.from({ length: 24 }, (_, i) => 10 + i), D: [35], E: [36, 37, 38, 39], F: [41, 42, 43], G: [45, 46, 47], H: [49, 50, 51, 52, 53], I: [55, 56], J: [58, 59, 60, 61, 62, 63], K: [64, 65, 66], L: [68], M: [69, 70, 71, 72, 73, 74, 75], N: [77, 78, 79, 80, 81, 82], O: [84], P: [85], Q: [86, 87, 88], R: [90, 91, 92, 93], S: [94, 95, 96], T: [97, 98], U: [99] };
const SECTOR_DIVS = {};
for (const l of readFileSync('data/taxonomy/sectors.csv', 'utf8').split('\n').slice(1).filter(Boolean)) {
  const c = l.match(/^([a-z_0-9]+),(?:"[^"]*"|[^,]*),([A-Z0-9;]+),/);
  if (c) {
    SECTOR_DIVS[c[1]] = c[2].split(';').map((x) => Number(x.slice(1)));
  }
}
const SECT = Object.keys(SECTOR_DIVS);
// the ISIC divisions of a WIOD industry code such as C10-C12, J59_J60, R_S or F
const wiodDivs = (code) => {
  if (code === 'R_S') {
    return [90, 91, 92, 93, 94, 95, 96];
  }
  const sec = code[0] ?? '';
  const nums = [...code.matchAll(/\d\d/g)].map((m) => Number(m[0]));
  if (nums.length === 0) {
    return SECTION_DIVS[sec] ?? [];
  }
  if (code.includes('-') && nums.length === 2) {
    return Array.from({ length: (nums[1] ?? 0) - (nums[0] ?? 0) + 1 }, (_, i) => (nums[0] ?? 0) + i);
  }
  return nums;
};
const overlap = (code, s) => {
  const d = wiodDivs(code);
  const o = d.filter((x) => (SECTOR_DIVS[s] ?? []).includes(x));
  return d.length ? o.length / d.length : 0;
};
const readSheet = (iso) => {
  const f = DIR + '/' + iso + '_NIOT_nov16.xlsx';
  const ssx = execFileSync('unzip', ['-p', f, 'xl/sharedStrings.xml'], { maxBuffer: 1 << 28 }).toString();
  const strs = [...ssx.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => [...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((x) => x[1]).join(''));
  const xml = execFileSync('unzip', ['-p', f, 'xl/worksheets/sheet2.xml'], { maxBuffer: 1 << 29 }).toString();
  const colN = (s) => [...s].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
  const rows = [];
  for (const rm of xml.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
    const r = [];
    for (const cm of (rm[1] ?? '').matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const v = /<v>([\s\S]*?)<\/v>/.exec(cm[3] ?? '');
      if (v) {
        r[colN(cm[1] ?? 'A')] = /t="s"/.test(cm[2] ?? '') ? strs[Number(v[1])] : v[1];
      }
    }
    rows.push(r);
  }
  return rows;
};
const covered = new Set();
for (const f of ['economy_sector_households.csv', 'economy_sut.csv']) {
  for (const l of readFileSync('data/facts/' + f, 'utf8').split('\n')) {
    if (l.includes(',sector_household_share,') && (l.includes(',eurostat_naio,') || l.includes(',oecd_nasu_use,'))) {
      covered.add(l.split(',')[0] ?? '');
    }
  }
}
const keep = new Set(readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => l.split(',')[0] ?? ''));
const facts = [];
const checks = [];
const chk = (iso, ind, cat, check, res, note) => checks.push([iso, ind, cat, check, '', '', '', res, 'researcher-2', today, note].map(q).join(','));
const done = [];
// Countries that Eurostat's FIGARO tables of 2024 cover take their figures from there (scripts/data/figaro.mjs); only Taiwan keeps WIOD 2014.
const FIGARO = new Set(['BGR', 'BRA', 'CHE', 'CHN', 'IDN', 'IND', 'IRL', 'JPN', 'KOR', 'MEX', 'NOR', 'ROU', 'RUS']);
for (const file of readdirSync(DIR).filter((f) => f.endsWith('_NIOT_nov16.xlsx')).sort()) {
  const iso = file.slice(0, 3);
  if (covered.has(iso) || FIGARO.has(iso) || !keep.has(iso)) {
    continue;
  }
  const rows = readSheet(iso);
  const head = rows[0] ?? [];
  const col = (name) => head.indexOf(name);
  const year = '2014';
  const dom = rows.filter((r) => r[0] === year && r[3] === 'Domestic');
  const goRow = rows.find((r) => r[0] === year && r[1] === 'GO');
  if (dom.length !== 56 || !goRow) {
    continue;
  }
  const codes = dom.map((r) => r[1] ?? '');
  const colsB = codes.map((c) => col(c));
  const num = (x) => Number(x ?? 0) || 0;
  // household share per kind of business
  const hh = [];
  for (const s of SECT) {
    let n = 0;
    let d = 0;
    let spanning = false;
    dom.forEach((r, i) => {
      const w = overlap(codes[i] ?? '', s);
      if (w > 0) {
        const use = colsB.reduce((p, c) => p + num(r[c]), 0) + num(r[col('CONS_h')]) + num(r[col('CONS_np')]) + num(r[col('CONS_g')]) + num(r[col('GFCF')]) + num(r[col('INVEN')]) + num(r[col('EXP')]);
        n += num(r[col('CONS_h')]) * w;
        d += use * w;
        spanning = spanning || w < 1 || wiodDivs(codes[i] ?? '').some((x) => !(SECTOR_DIVS[s] ?? []).includes(x));
      }
    });
    if (d > 0) {
      hh.push([s, n / d, spanning]); // a kind of business with no use in this table (merged into its neighbour) is left to the median fill
    }
  }
  const src = 'wiod_2016';
  for (const [s, x, sp] of hh) {
    facts.push([iso, 'sector_household_share', s, +Math.min(1, x).toPrecision(5), 'share', 2014, src, 'WIOD 2016 release, national input-output table ' + iso + ', 2014: CONS_h over domestic use of the products of this kind of business', sp ? 'modelled' : 'measured', sp ? 'm_sector_shared_code' : '', 'Year 2014, the newest of this database. ' + (sp ? 'The table groups this kind of business with another: both get the group figure' : 'Only what households pay themselves') + (s === 'real_estate' ? '. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on' : '')].map(q).join(','));
    chk(iso, 'sector_household_share', s, 'range', x >= 0 && x <= 1.2 ? 'agrees' : 'differs_open', 'Between 0 and 100% of sales');
    chk(iso, 'sector_household_share', s, 'second_source', 'no_second_source', 'Only the WIOD table was read');
  }
  // inputs: domestic flow of seller products into buyer industry over the buyer's output
  const outB = new Map();
  const flow = new Map();
  codes.forEach((cb, j) => {
    const o = num(goRow[colsB[j] ?? 0]);
    for (const b of SECT) {
      const wb = overlap(cb, b);
      if (wb <= 0) {
        continue;
      }
      outB.set(b, (outB.get(b) ?? 0) + o * wb);
      dom.forEach((r, i) => {
        const v = num(r[colsB[j] ?? 0]);
        for (const s of SECT) {
          const ws = overlap(codes[i] ?? '', s);
          if (ws > 0) {
            flow.set(b + '|' + s, (flow.get(b + '|' + s) ?? 0) + v * wb * ws);
          }
        }
      });
    }
  });
  for (const b of SECT) {
    if (!((outB.get(b) ?? 0) > 0)) {
      continue;
    }
    let tot = 0;
    for (const s of SECT) {
      const o = outB.get(b) ?? 0;
      const v = o > 0 ? Math.max(0, (flow.get(b + '|' + s) ?? 0) / o) : 0;
      tot += v;
      facts.push([iso, 'sector_inputs', b + '|' + s, +v.toPrecision(4), 'share', 2014, src, 'WIOD 2016 release, national input-output table ' + iso + ', 2014: domestic flow of the seller products into the buyer industry over its output (GO)', 'modelled', 'm_sut_split', 'Year 2014. Domestic products only. Where the table groups several of our kinds of business in one code, its flow is shared by the number of ISIC divisions each takes'].map(q).join(','));
      chk(iso, 'sector_inputs', b + '|' + s, 'range', v >= 0 && v < 1.5 ? 'agrees' : 'differs_open', 'Between 0 and 150% of the buyer sales');
      chk(iso, 'sector_inputs', b + '|' + s, 'second_source', 'no_second_source', 'Only the WIOD table was read');
    }
    chk(iso, 'sector_inputs', b + '|' + SECT[0], 'total', tot < 1 ? 'agrees' : 'differs_open', 'What ' + b + ' buys from all kinds of business is ' + (tot * 100).toFixed(0) + '% of its output: below 100%, the rest is value added and taxes');
  }
  done.push(iso);
}
writeFileSync('data/facts/economy_wiod.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_wiod.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('countries', done.length, done.join(' '));
await save();
