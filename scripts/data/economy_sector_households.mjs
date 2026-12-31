// Share of each kind of business's sales that go to households = household final consumption of its products / total use of its products,
// from Eurostat's symmetric input-output tables (naio_10_cp1700, product by product, at basic prices): column P3_S14 over column TU (total use).
// Only products made in the country count (stk_flow DOM), as in the OECD tables (economy_sut.mjs) and in WIOD (economy_wiod.mjs): the share is of what the
// country's own businesses sell, at home and abroad. Newest year since 2015 with all products present.
// Countries without a table get the median of similar ones (estimated, m_fill_median): input-output tables are published by few countries.
// Run: node scripts/data/economy_sector_households.mjs. Writes data/facts/economy_sector_households.csv and data/checks/economy_sector_households.csv.
import { mkdirSync } from 'node:fs';
import { donors, median } from './lib/fill.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const GEO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR', CH: 'CHE', IS: 'ISL', UK: 'GBR', TR: 'TUR' };
const CPA = {
  agri: ['A01', 'A02', 'A03'],
  mining: ['B'],
  mfg_food: ['C10-12'],
  mfg_light: ['C13-15', 'C16', 'C17', 'C18', 'C31_32'],
  mfg_process: ['C19', 'C20', 'C21', 'C22', 'C23'],
  mfg_metal: ['C24', 'C25', 'C28', 'C33'],
  mfg_elec_veh: ['C26', 'C27', 'C29', 'C30'],
  utilities: ['D', 'E36', 'E37-39'],
  construction: ['F'],
  wholesale: ['G46'],
  retail: ['G45', 'G47'],
  transport: ['H49', 'H50', 'H51'],
  logistics: ['H52', 'H53'],
  hotels: [],
  food_service: [],
  info_comms: ['J58', 'J59_60', 'J61', 'J62_63'],
  banking: ['K64', 'K66'],
  insurance: ['K65'],
  real_estate: ['L68A', 'L68B'],
  legal_account: [],
  prof_other: ['M71', 'M72', 'M73', 'M74_75'],
  admin_support: ['N77', 'N78', 'N79', 'N80-82'],
  public_admin: ['O', 'U'],
  education: ['P'],
  health: ['Q86'],
  social_care: ['Q87_88'],
  arts_sport: ['R90-92', 'R93'],
  personal_household: ['S94', 'S95', 'S96', 'T'],
};
// Two codes hold two of our kinds of business each. Where a country publishes the parts, they are used; else each takes half of the code (m_sector_shared_code).
const SHARED = [
  { code: 'I', parts: [['hotels', 'I55'], ['food_service', 'I56']] },
  { code: 'M69_70', parts: [['legal_account', 'M69'], ['prof_other', 'M70']] },
];
const keep = new Set([...JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')), ...readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => l.split(',')[0] ?? '')]);
const meta = new Map(readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => {
  const c = l.split(',');
  return [c[0], { region: c[2], income: c[3] }];
}));
const facts = [];
const checks = [];
const have = new Map(); // sector -> iso -> value
const chk = (iso, s, check, res, note) => checks.push([iso, 'sector_household_share', s, check, '', '', '', res, 'researcher-2', today, note].map(q).join(','));
let nOwn = 0;
for (const [g, iso] of Object.entries(GEO)) {
  if (!keep.has(iso)) {
    continue;
  }
  const file = 'data/raw/economy/naiohh_dom_' + g + '.json';
  if (!existsSync(file)) {
    writeFileSync(file, curl(['-s', '-m', '100', '-A', UA, 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/naio_10_cp1700?format=JSON&lang=en&unit=MIO_EUR&stk_flow=DOM&prd_use=TU&prd_use=P3_S14&prd_use=P6&geo=' + g + '&sinceTimePeriod=2015'], { maxBuffer: 1 << 28 }));
  }
  const j = JSON.parse(readFileSync(file, 'utf8'));
  if (!j.dimension) {
    continue;
  }
  const use = Object.keys(j.dimension.prd_use.category.index);
  const ava = Object.keys(j.dimension.prd_ava.category.index);
  const years = Object.keys(j.dimension.time.category.index).sort().reverse();
  const val = (u, a, t) => j.value[(use.indexOf(u) * ava.length + ava.indexOf('CPA_' + a)) * years.length + t];
  const yi = (y) => Object.keys(j.dimension.time.category.index).indexOf(y);
  for (const y of years) {
    const t = yi(y);
    const shares = {};
    const own = Object.fromEntries(Object.entries(CPA).map(([s, codes]) => [s, codes.map((c) => ({ c, part: 1 }))]));
    const split = new Set();
    for (const { code, parts } of SHARED) {
      const apart = parts.every(([, c]) => val('TU', c, t) > 0 && val('P3_S14', c, t) !== undefined);
      for (const [s, c] of parts) {
        own[s].push(apart ? { c, part: 1 } : { c: code, part: 0.5 });
        if (!apart) {
          split.add(s);
        }
      }
    }
    for (const [s, codes] of Object.entries(own)) {
      let hh = 0;
      let tot = 0;
      let miss = false;
      for (const { c, part } of codes) {
        const b = val('TU', c, t);
        if (b === undefined) {
          miss = miss || c !== 'U'; // product U (extraterritorial bodies) is often empty
          continue;
        }
        hh += part * (val('P3_S14', c, t) ?? 0);
        tot += part * b;
      }
      if (!miss && tot > 0) {
        shares[s] = hh / tot;
      }
    }
    if (Object.keys(shares).length < 24) {
      continue;
    }
    for (const [s, x] of Object.entries(shares)) {
      facts.push([iso, 'sector_household_share', s, +x.toPrecision(5), 'share', y, 'eurostat_naio', 'Eurostat naio_10_cp1700: P3_S14 (household final consumption) over TU (total use), stk_flow DOM (made in the country), products ' + own[s].map(({ c }) => 'CPA_' + c).join(' + '), split.has(s) ? 'modelled' : 'measured', split.has(s) ? 'm_sector_shared_code' : '', 'Of all that the businesses of this country sell, at home and abroad. Only what households themselves pay: care and schooling paid by the state or by insurers counts as government spending' + (s === 'real_estate' ? '. Counts the rent that owners of a home are said to pay to themselves, which nobody can save on' : '')].map(q).join(','));
      chk(iso, s, 'range', x >= 0 && x <= 1 ? 'agrees' : 'differs_open', 'Between 0 and 100% of sales');
      chk(iso, s, 'second_source', 'no_second_source', 'Only the Eurostat table was read');
      (have.get(s) ?? have.set(s, new Map()).get(s)).set(iso, x);
    }
    nOwn++;
    break;
  }
}
const med = (a) => median(a) ?? 0;
const done = new Set(facts.map((f) => f.split(',').slice(0, 3).join('|')).map((k) => k.replace('|sector_household_share|', '|')));
// countries whose figures come from the OECD supply-and-use tables (economy_sut.mjs), WIOD (economy_wiod.mjs) or FIGARO (figaro.mjs) are not estimated here
for (const f of ['economy_sut.csv', 'economy_wiod.csv', 'countries_figaro.csv']) {
  for (const l of existsSync('data/facts/' + f) ? readFileSync('data/facts/' + f, 'utf8').split('\n') : []) {
    const c = [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((x) => (x[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));
    if (c[1] === 'sector_household_share') {
      done.add(c[0] + '|' + c[2]);
      // a measured share from these tables makes the country a donor too
      if (c[8] === 'measured' || c[8] === 'modelled') {
        (have.get(c[2]) ?? have.set(c[2], new Map()).get(c[2])).set(c[0], Number(c[3]));
      }
    }
  }
}
let nEst = 0;
for (const iso of [...meta.keys()].filter((i) => keep.has(i)).sort()) {
  let any = false;
  for (const s of Object.keys(CPA)) {
    if (done.has(iso + '|' + s)) {
      continue;
    }
    any = true;
    const r = donors(iso, have.get(s) ?? new Map(), meta);
    const d = r.d.map((x) => x.v);
    const label = r.level === 'all' ? 'all ' + d.length + ' countries with an input-output table' : r.label;
    facts.push([iso, 'sector_household_share', s, +med(d).toPrecision(5), 'share', 2020, 'ours_fill', 'Median of ' + d.length + ' countries: ' + label, 'estimated', 'm_fill_median', 'No input-output table for this country. The countries that publish one are mostly European and rich: shares of farms, small shops and services selling to households are probably higher in poorer countries'].map(q).join(','));
    chk(iso, s, 'second_source', 'no_second_source', 'Estimated from other countries');
  }
  nEst += any ? 1 : 0;
}
writeFileSync('data/facts/economy_sector_households.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_sector_households.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
console.log('countries with a table', nOwn, 'estimated countries', nEst);
await save();
