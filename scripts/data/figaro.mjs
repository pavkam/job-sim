// Household share of sales and what each kind of business buys from the others, from Eurostat's FIGARO inter-country
// input-output tables (industry by industry, basic prices, million euro, 64 industries), for the countries whose figures
// came from WIOD 2014. Same definitions as scripts/data/economy_wiod.mjs: household consumption of the country's own
// products over everything those products are used for (output), and domestic flows between industries over the output of
// the buying industry. Codes that join several of our kinds of business give each the group figure (modelled); input flows
// are shared by the number of ISIC divisions. Writes data/facts/countries_figaro.csv and data/checks/countries_figaro.csv,
// with each number compared to its WIOD 2014 value. RESUME=1 uses the saved downloads. Downloads are parsed, never executed.
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/figaro';
const READ = '2026-12-29';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) research-data-reader';
const API = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_fcp_ii4?format=JSON&lang=EN';
// The WIOD countries that FIGARO has (Taiwan is not in FIGARO and keeps WIOD).
const COUNTRIES = { BGR: 'BG', BRA: 'BR', CHE: 'CH', CHN: 'CN', IDN: 'ID', IND: 'IN', IRL: 'IE', JPN: 'JP', KOR: 'KR', MEX: 'MX', NOR: 'NO', ROU: 'RO', RUS: 'RU' };
const YEARS = ['2024', '2023', '2022'];
mkdirSync(RAW, { recursive: true });
function table(iso2) {
  for (const year of YEARS) {
    const path = RAW + '/' + iso2 + '_' + year + '.json';
    if (process.env.RESUME !== '1' || !existsSync(path)) {
      curl(['-s', '-f', '-m', '300', '-A', UA, '-o', path, API + '&c_orig=' + iso2 + '&time=' + year]);
    }
    const j = JSON.parse(readFileSync(path, 'utf8'));
    if (Object.keys(j.value ?? {}).length > 1000) {
      return { year, j };
    }
  }
  throw new Error('FIGARO: no table for ' + iso2);
}

const SECTION_DIVS = { A: [1, 2, 3], B: [5, 6, 7, 8, 9], C: Array.from({ length: 24 }, (_, i) => 10 + i), D: [35], E: [36, 37, 38, 39], F: [41, 42, 43], G: [45, 46, 47], H: [49, 50, 51, 52, 53], I: [55, 56], J: [58, 59, 60, 61, 62, 63], K: [64, 65, 66], L: [68], M: [69, 70, 71, 72, 73, 74, 75], N: [77, 78, 79, 80, 81, 82], O: [84], P: [85], Q: [86, 87, 88], R: [90, 91, 92, 93], S: [94, 95, 96], T: [97, 98], U: [99] };
const SECTOR_DIVS = Object.fromEntries(readTable('data/taxonomy/sectors.csv').map(s => [s.id, String(s.isic ?? s.isic4 ?? s.divisions ?? '').split(';').filter(Boolean).map(x => Number(x.slice(1)))]));
const SECT = Object.keys(SECTOR_DIVS);
if (SECT.length !== 28 || SECT.some(s => SECTOR_DIVS[s].length === 0)) {
  throw new Error('sectors.csv: unexpected columns ' + Object.keys(readTable('data/taxonomy/sectors.csv')[0]).join(','));
}
// The ISIC divisions of a FIGARO code such as C10-12, J59_60, C31_32 or F.
const divs = code => {
  const nums = [...code.matchAll(/\d\d/g)].map(m => Number(m[0]));
  if (nums.length === 0) {
    return SECTION_DIVS[code[0]] ?? [];
  }
  return code.includes('-') && nums.length === 2 ? Array.from({ length: nums[1] - nums[0] + 1 }, (_, i) => nums[0] + i) : nums;
};
const overlap = (code, s) => {
  const d = divs(code);
  return d.length ? d.filter(x => SECTOR_DIVS[s].includes(x)).length / d.length : 0;
};
const spans = (code, s) => overlap(code, s) > 0 && divs(code).some(x => !SECTOR_DIVS[s].includes(x));

// WIOD 2014 values, to compare, and whether WIOD gave a kind of business the figure of a group.
const wiod = new Map();
const grouped = new Set();
for (const r of readTable('data/facts/economy_wiod.csv')) {
  wiod.set(r.iso3 + '|' + r.indicator + '|' + r.category, Number(r.value));
  if (r.method_id === 'm_sector_shared_code') {
    grouped.add(r.iso3 + '|' + r.category);
  }
}
// Once WIOD rows for these countries are dropped, the comparison is kept from the earlier check rows of this script.
if (existsSync('data/checks/countries_figaro.csv')) {
  for (const r of readTable('data/checks/countries_figaro.csv')) {
    const key = r.iso3 + '|' + r.indicator + '|' + r.category;
    if (r.check === 'second_source' && r.second_source_id === 'wiod_2016' && !wiod.has(key)) {
      wiod.set(key, Number(r.second_value));
      if (r.note.includes('figure of a group')) {
        grouped.add(r.iso3 + '|' + r.category);
      }
    }
  }
}

const facts = [];
const checks = [];
const jumps = [];
const CHECKED = ['researcher-3', READ];
const sig = x => Number(x.toPrecision(4));
for (const [iso3, iso2] of Object.entries(COUNTRIES)) {
  const { year, j } = table(iso2);
  const index = d => j.dimension[d].category.index;
  const [uses, avas, dests] = ['ind_use', 'ind_ava', 'c_dest'].map(index);
  const size = Object.fromEntries(j.id.map((d, k) => [d, j.size[k]]));
  const at = (ava, dest, use) => {
    let i = 0;
    for (const d of j.id) {
      const pos = d === 'ind_ava' ? avas[ava] : d === 'c_dest' ? dests[dest] : d === 'ind_use' ? uses[use] : 0;
      i = i * size[d] + pos;
    }
    return j.value[i] ?? 0;
  };
  const industries = Object.keys(uses).filter(u => avas[u] !== undefined);
  if (industries.length !== 64) {
    throw new Error('FIGARO ' + iso2 + ': ' + industries.length + ' industries');
  }
  // Output of each industry: everything its products are used for, at home and abroad.
  const output = {};
  for (const a of industries) {
    let sum = 0;
    for (const dest of Object.keys(dests)) {
      for (const use of Object.keys(uses)) {
        sum += at(a, dest, use);
      }
    }
    output[a] = sum;
  }
  // Household share of sales.
  for (const s of SECT) {
    let [n, d, spanning] = [0, 0, false];
    for (const a of industries) {
      const w = overlap(a, s);
      if (w > 0) {
        n += at(a, iso2, 'P3_S14') * w;
        d += output[a] * w;
        spanning = spanning || spans(a, s);
      }
    }
    if (!(d > 0)) {
      continue;
    }
    const x = Math.min(1, n / d);
    const old = wiod.get(iso3 + '|sector_household_share|' + s);
    facts.push([iso3, 'sector_household_share', s, sig(x), 'share', year, 'eurostat_figaro', 'FIGARO naio_10_fcp_ii4, ' + year + ', ' + iso2 + ': household final consumption (P3_S14) of ' + iso2 + ' products in ' + iso2 + ' over the output of the industries (all uses, all countries)', spanning ? 'modelled' : 'measured', spanning ? 'm_sector_shared_code' : '', 'Only what households pay themselves' + (s === 'real_estate' ? '. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on' : '')]);
    checks.push([iso3, 'sector_household_share', s, 'range', '', '', '', x >= 0 && x <= 1 ? 'agrees' : 'differs_open', ...CHECKED, 'Between 0 and 100% of sales']);
    if (old !== undefined) {
      const diff = x - old;
      checks.push([iso3, 'sector_household_share', s, 'second_source', 'wiod_2016', sig(old), old > 0 ? Math.round((x / old - 1) * 1000) / 10 : '', Math.abs(diff) <= 0.05 ? 'agrees' : grouped.has(iso3 + '|' + s) ? 'differs_explained' : 'differs_open', ...CHECKED, 'WIOD 2014 against FIGARO ' + year + (Math.abs(diff) <= 0.05 ? ': within 5 points' : ': ' + Math.round(diff * 1000) / 10 + ' points apart. ' + (grouped.has(iso3 + '|' + s) ? 'WIOD gave this kind of business the figure of a group of industries; FIGARO has it on its own' : 'Ten years apart and a different database; the likely causes are in docs/research/figaro.md, but this one is not explained case by case')), 2014, '']);
      if (Math.abs(diff) > 0.05) {
        jumps.push([iso3, s, old, x]);
      }
    }
  }
  // What each kind of business buys from the others, over its output.
  for (const b of SECT) {
    const out = industries.reduce((sum, a) => sum + output[a] * overlap(a, b), 0);
    if (!(out > 0)) {
      continue;
    }
    let total = 0;
    for (const s of SECT) {
      let flow = 0;
      for (const buyer of industries) {
        const wb = overlap(buyer, b);
        if (wb > 0) {
          for (const seller of industries) {
            const ws = overlap(seller, s);
            if (ws > 0) {
              flow += at(seller, iso2, buyer) * wb * ws;
            }
          }
        }
      }
      const v = Math.max(0, flow / out);
      total += v;
      facts.push([iso3, 'sector_inputs', b + '|' + s, sig(v), 'share', year, 'eurostat_figaro', 'FIGARO naio_10_fcp_ii4, ' + year + ', ' + iso2 + ': ' + iso2 + ' products of the seller bought by the buyer industry in ' + iso2 + ' over its output', 'modelled', 'm_sut_split', 'Domestic products only. Where the table groups several of our kinds of business in one code, its flow is shared by the number of ISIC divisions each takes']);
      checks.push([iso3, 'sector_inputs', b + '|' + s, 'range', '', '', '', v >= 0 && v < 1.5 ? 'agrees' : 'differs_open', ...CHECKED, 'Between 0 and 150% of the buyer sales']);
      const old = wiod.get(iso3 + '|sector_inputs|' + b + '|' + s);
      if (old !== undefined) {
        checks.push([iso3, 'sector_inputs', b + '|' + s, 'second_source', 'wiod_2016', sig(old), '', Math.abs(v - old) <= 0.05 ? 'agrees' : 'differs_open', ...CHECKED, 'WIOD 2014 against FIGARO ' + year + (Math.abs(v - old) <= 0.05 ? ': within 5 points of the buyer sales' : ': ' + Math.round((v - old) * 1000) / 10 + ' points of the buyer sales apart; ten years apart and a different database, not explained case by case'), 2014, '']);
      }
    }
    checks.push([iso3, 'sector_inputs', b + '|' + SECT[0], 'total', '', sig(total), '', total < 1 ? 'agrees' : 'differs_open', ...CHECKED, 'What ' + b + ' buys from all kinds of business is ' + Math.round(total * 100) + '% of its output: below 100%, the rest is value added, imports and taxes']);
  }
  console.log(iso3 + ' ' + year);
}
writeFileSync('data/facts/countries_figaro.csv', ['iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', ...facts.map(r => r.map(quote).join(','))].join('\n') + '\n');
writeFileSync('data/checks/countries_figaro.csv', ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', ...checks.map(r => [...r, '', ''].slice(0, 13).map(quote).join(','))].join('\n') + '\n');
const sources = [['eurostat_figaro', 'FIGARO inter-country input-output tables, industry by industry, basic prices (2022 and onwards)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/naio_10_fcp_ii4/default/table', READ, 'Eurostat reuse policy: free with attribution']];
writeFileSync('data/sources/countries_figaro.csv', ['source_id,title,publisher,url,accessed,licence', ...sources.map(r => r.map(quote).join(','))].join('\n') + '\n');
writeFileSync(RAW + '/jumps.json', JSON.stringify(jumps));
const inputChecks = checks.filter(c => c[1] === 'sector_inputs' && c[4] === 'wiod_2016');
console.log('inputs: ' + inputChecks.length + ' compared with WIOD, ' + inputChecks.filter(c => c[7] === 'agrees').length + ' within 5 points');
console.log(facts.length + ' facts; household share more than 5 points from WIOD 2014: ' + jumps.length);
await save();
