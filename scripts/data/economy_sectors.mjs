// Value added of the 28 kinds of business (data/taxonomy/sectors.csv) as a share of GDP.
// Step 1: OECD national accounts, value added by group of ISIC sections (T0101), newest year since 2019, for about 70 countries (measured at group level).
// Step 2: inside a group, split by the sector's share of employment (data/facts/labour_more.csv): equal pay per worker is assumed inside a group (estimated, m_sector_split).
// Step 3: countries without OECD data: employment share of each group times the median relative productivity of the group in the OECD countries, scaled to
// the World Bank value-added shares of agriculture, industry and services (estimated, m_sector_estimate).
// Run: node scripts/data/economy_sectors.mjs. Writes data/facts/economy_sectors.csv and data/checks/economy_sectors.csv.
import { mkdirSync } from 'node:fs';
import { readAma } from './lib/ama.mjs';
import { donors as fillDonors, median } from './lib/fill.mjs';
import { curl } from './lib/download.mjs';
import { lawNote, lawPart } from './lib/law-firms.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/economy', { recursive: true });
const GROUPS = {
  A: ['agri'],
  BDE: ['mining', 'utilities'],
  C: ['mfg_food', 'mfg_light', 'mfg_process', 'mfg_metal', 'mfg_elec_veh'],
  F: ['construction'],
  GTI: ['wholesale', 'retail', 'transport', 'logistics', 'hotels', 'food_service'],
  J: ['info_comms'],
  K: ['banking', 'insurance'],
  L: ['real_estate'],
  M_N: ['legal_account', 'prof_other', 'admin_support'],
  OTQ: ['public_admin', 'education', 'health', 'social_care'],
  RTU: ['arts_sport', 'personal_household'],
};
const GROUP_OF = {};
for (const [g, ss] of Object.entries(GROUPS)) {
  for (const s of ss) {
    GROUP_OF[s] = g;
  }
}
const INDUSTRY = ['BDE', 'C', 'F'];
const SERVICES = ['GTI', 'J', 'K', 'L', 'M_N', 'OTQ', 'RTU'];
const keep = new Set([...JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')), ...readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => l.split(',')[0] ?? '')]);
const meta = new Map(readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => [l.split(',')[0], l]));

// OECD value added by group, share of GDP
const lines = readFileSync('data/raw/economy/oecd_t1_output.csv', 'utf8').split('\n');
const h = (lines[0] ?? '').split(',');
const ix = (n) => h.indexOf(n);
const va = new Map(); // iso|year -> activity -> value
for (const l of lines.slice(1)) {
  const c = l.split(',');
  if (c.length < h.length || c[ix('UNIT_MEASURE')] !== 'XDC' || c[ix('PRICE_BASE')] !== 'V' || c[ix('OBS_VALUE')] === '') {
    continue;
  }
  const t = c[ix('TRANSACTION')];
  const act = t === 'B1GQ' ? 'GDP' : t === 'B1G' ? c[ix('ACTIVITY')] : null;
  if (!act) {
    continue;
  }
  const k = c[ix('REF_AREA')] + '|' + c[ix('TIME_PERIOD')];
  if (!va.has(k)) {
    va.set(k, new Map());
  }
  va.get(k).set(act, Number(c[ix('OBS_VALUE')]));
}
const oecd = new Map(); // iso -> {y, share: group -> share of GDP}
for (const [k, m] of va) {
  const [iso = '', ys = ''] = k.split('|');
  const need = ['GDP', 'A', 'BTE', 'C', 'F', 'GTI', 'J', 'K', 'L', 'M_N', 'OTQ', 'RTU'];
  if (!keep.has(iso) || !need.every((a) => m.has(a))) {
    continue;
  }
  const y = Number(ys);
  if (oecd.has(iso) && oecd.get(iso).y >= y) {
    continue;
  }
  const g = m.get('GDP') ?? 1;
  const share = { A: m.get('A') / g, BDE: (m.get('BTE') - m.get('C')) / g, C: m.get('C') / g, F: m.get('F') / g };
  for (const x of ['GTI', 'J', 'K', 'L', 'M_N', 'OTQ', 'RTU']) {
    share[x] = m.get(x) / g;
  }
  oecd.set(iso, { y, share });
}

// employment share by sector
const emp = new Map(); // iso -> sector -> share, year
for (const l of readFileSync('data/facts/labour_more.csv', 'utf8').split('\n').slice(1)) {
  const c = l.split(',');
  if (c[1] === 'employment_by_sector') {
    if (!emp.has(c[0])) {
      emp.set(c[0], { y: c[5], s: new Map() });
    }
    emp.get(c[0]).s.set(c[2], Number(c[3]));
  }
}
const groupEmp = (iso, g) => (GROUPS[g] ?? []).reduce((a, s) => a + (emp.get(iso)?.s.get(s) ?? 0), 0);

// relative productivity of each group: median over OECD countries of (VA share of GDP) / (employment share)
const rel = {};
for (const g of Object.keys(GROUPS)) {
  const rs = [];
  for (const [iso, o] of oecd) {
    const e = groupEmp(iso, g);
    if (e > 0.002 && o.share[g] !== undefined) {
      rs.push(o.share[g] / e);
    }
  }
  rel[g] = median(rs) ?? 1;
}

// World Bank shares of agriculture, industry, services
const wb = {};
for (const [code, key] of [['NV.AGR.TOTL.ZS', 'agri'], ['NV.IND.TOTL.ZS', 'industry'], ['NV.SRV.TOTL.ZS', 'services']]) {
  const file = 'data/raw/economy/' + code + '.json';
  let j;
  if (existsSync(file)) {
    j = JSON.parse(readFileSync(file, 'utf8')).data;
  } else {
    j = JSON.parse(curl(['-s', '-f', '-m', '120', '-A', UA, 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&per_page=20000&mrnev=1'], { maxBuffer: 1 << 28 }).toString())[1];
    writeFileSync(file, JSON.stringify({ data: j }));
  }
  for (const d of j) {
    if (d.value !== null) {
      (wb[d.countryiso3code] ??= {})[key] = { v: d.value / 100, y: d.date };
    }
  }
}

// Where the World Bank's three shares are missing, 0 or more than 10 years old (Venezuela: 0, 0 and 0 in 2011), the UN's main aggregates
// (lib/ama.mjs) give them for a newer year: agriculture ISIC A-B, industry C-F, services G-P, each over GDP, as the World Bank defines them.
const ama = readAma();
let nUn = 0;
for (const [iso, entry] of ama) {
  const w = wb[iso];
  const stale = !w?.agri?.v || !w.industry?.v || !w.services?.v || Number(today.slice(0, 4)) - Number(w.industry.y) > 10;
  if (!stale) {
    continue;
  }
  const y = [...entry.years.keys()].sort((a, b) => b - a).find(k => {
    const v = entry.years.get(k);
    return v.gdp > 0 && v.va_agri > 0 && v.va_mining_mfg_utilities > 0 && v.va_construction >= 0 && v.va_trade_hotels > 0 && v.va_transport_comms > 0 && v.va_other > 0;
  });
  if (y === undefined || y <= Number(w?.industry?.y ?? 0)) {
    continue;
  }
  const v = entry.years.get(y);
  wb[iso] = {
    agri: { v: v.va_agri / v.gdp, y: String(y) },
    industry: { v: (v.va_mining_mfg_utilities + v.va_construction) / v.gdp, y: String(y) },
    services: { v: (v.va_trade_hotels + v.va_transport_comms + v.va_other) / v.gdp, y: String(y) },
    un: true,
  };
  nUn++;
}
console.log('broad shares from the UN for', nUn, 'places');

const facts = [];
const checks = [];
const chk = (iso, s, check, res, note) => checks.push([iso, 'sector_value_added', s, check, '', '', '', res, 'researcher-2', today, note].map(q).join(','));
const SOURCE = 'oecd_namain10';
const IMPUTED = 'Includes imputed rent: the rent owners are taken to pay themselves for their own homes is counted as output of real estate (see CSO Ireland, National Accounts Explained: Imputed Rent, https://www.cso.ie/en/interactivezone/statisticsexplained/nationalaccountsexplained/imputedrent/)';
const emit = (iso, shares, y, source, loc, groupQuality, methodOf, note) => {
  let tot = 0;
  for (const [s, v] of Object.entries(shares)) {
    tot += v;
    const single = (GROUPS[GROUP_OF[s]] ?? []).length === 1;
    const quality = groupQuality === 'measured' && single ? 'measured' : 'estimated';
    const method = quality === 'measured' ? '' : methodOf;
    facts.push([iso, 'sector_value_added', s, +v.toPrecision(5), 'share_of_gdp', y, source, loc(s), quality, method, quality === 'measured' ? (s === 'real_estate' ? IMPUTED : '') : note + (s === 'real_estate' ? '. ' + IMPUTED : '')].map(q).join(','));
    chk(iso, s, 'range', v >= 0 && v < 0.6 ? 'agrees' : 'differs_open', 'Between 0 and 60% of GDP');
    chk(iso, s, 'second_source', 'no_second_source', 'Only one publisher series was used');
  }
  for (const s of Object.keys(shares)) {
    checks.push([iso, 'sector_value_added', s, 'total', '', +tot.toFixed(4), ((tot - 1) * 100).toFixed(2), tot > 0.8 && tot < 1.05 ? 'differs_explained' : 'differs_open', 'researcher-2', today, 'The 28 sectors add up to ' + tot.toFixed(2) + ' of GDP: the rest is taxes less subsidies on products, which belong to no sector'].map(q).join(','));
  }
};
const splitInGroup = (iso, g, groupShare) => {
  const ss = GROUPS[g] ?? [];
  const e = ss.map((s) => emp.get(iso)?.s.get(s) ?? 0);
  const et = e.reduce((a, b) => a + b, 0);
  return ss.map((s, i) => [s, et > 0 ? groupShare * (e[i] ?? 0) / et : groupShare / ss.length]);
};
// Eurostat national accounts by 64 industries (nama_10_a64, value added at current prices) over GDP (nama_10_gdp): measured for almost every kind of business.
const EUGEO = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', NO: 'NOR', CH: 'CHE', IS: 'ISL' };
const NACE = {
  agri: ['A'], mining: ['B'], mfg_food: ['C10-C12'], mfg_light: ['C13-C15', 'C16', 'C17', 'C18', 'C31_C32'], mfg_process: ['C19', 'C20', 'C21', 'C22_C23'],
  mfg_metal: ['C24_C25', 'C28', 'C33'], mfg_elec_veh: ['C26', 'C27', 'C29_C30'], utilities: ['D', 'E'], construction: ['F'], wholesale: ['G46'], retail: ['G45', 'G47'],
  transport: ['H49', 'H50', 'H51'], logistics: ['H52', 'H53'], info_comms: ['J'], banking: ['K64', 'K66'], insurance: ['K65'], real_estate: ['L'],
  prof_other: ['M71', 'M72', 'M73', 'M74_M75'], admin_support: ['N'], public_admin: ['O84', 'U99'], education: ['P85'], health: ['Q86'], social_care: ['Q87_Q88'],
  arts_sport: ['R90-R92', 'R93'], personal_household: ['S', 'T'],
};
const eurostat = (name, params) => {
  const f = 'data/raw/economy/' + name + '.json';
  if (!existsSync(f)) {
    writeFileSync(f, curl(['-s', '-m', '100', '-A', UA, 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + params], { maxBuffer: 1 << 28 }));
  }
  return JSON.parse(readFileSync(f, 'utf8'));
};
const eu = new Map(); // iso -> { y, shares, split: Set of estimated sectors }
for (const [g, iso] of Object.entries(EUGEO)) {
  if (!keep.has(iso) || !emp.has(iso)) {
    continue;
  }
  const a = eurostat('a64_' + g, 'nama_10_a64?format=JSON&lang=en&unit=CP_MEUR&na_item=B1G&geo=' + g + '&sinceTimePeriod=2020');
  const d = eurostat('gdp_' + g, 'nama_10_gdp?format=JSON&lang=en&unit=CP_MEUR&na_item=B1GQ&geo=' + g + '&sinceTimePeriod=2020');
  if (!a.dimension || !d.dimension) {
    continue;
  }
  const ni = a.dimension.nace_r2.category.index;
  const ti = a.dimension.time.category.index;
  const gt = d.dimension.time.category.index;
  for (const y of Object.keys(ti).sort().reverse()) {
    const gdp = d.value[gt[y]];
    const va = (c) => a.value[ni[c] * Object.keys(ti).length + ti[y]];
    const shares = {};
    const split = new Set();
    let ok = gdp !== undefined;
    for (const [s, codes] of Object.entries(NACE)) {
      const xs = codes.map((c) => (c === 'U99' ? (va(c) ?? 0) : va(c)));
      if (xs.some((x) => x === undefined)) {
        ok = false;
        break;
      }
      shares[s] = xs.reduce((p, c) => p + c, 0) / (gdp ?? 1);
    }
    const i = va('I');
    const m = va('M69_M70');
    if (!ok || i === undefined || m === undefined) {
      continue;
    }
    const part = (x, s1, s2) => {
      const e1 = emp.get(iso)?.s.get(s1) ?? 0;
      const e2 = emp.get(iso)?.s.get(s2) ?? 0;
      return e1 + e2 > 0 ? e1 / (e1 + e2) : 0.5;
    };
    shares.hotels = (i * part(i, 'hotels', 'food_service')) / (gdp ?? 1);
    shares.food_service = (i - i * part(i, 'hotels', 'food_service')) / (gdp ?? 1);
    // The sum holds divisions 69 and 70 only, and our second kind of business has five more: their people have no say in this.
    // Without an answer the two are no number, and the script stops where it would write them.
    const law = lawPart(iso) ?? { part: NaN };
    shares.legal_account = (m * law.part) / (gdp ?? 1);
    shares.prof_other = (shares.prof_other ?? 0) + (m * (1 - law.part)) / (gdp ?? 1);
    const lawSum = m / (gdp ?? 1);
    ['hotels', 'food_service', 'legal_account', 'prof_other'].forEach((s) => split.add(s));
    eu.set(iso, { y: Number(y), shares, split, law, lawSum });
    break;
  }
}

// OECD supply-and-use tables (DF_USEVA_T1600): value added by up to 110 activities (ISIC rev. 4 divisions) for about 55 countries, basic prices.
// Each activity code is expanded to the ISIC divisions it covers. Per section the finest complete set of codes is used. A code that lies inside one of
// our kinds of business is measured; a code that spans several (for example G: wholesale and retail) is split by employment (estimated, m_sector_split).
const SECTION_DIVS = { A: [1, 2, 3], B: [5, 6, 7, 8, 9], C: Array.from({ length: 24 }, (_, i) => 10 + i), D: [35], E: [36, 37, 38, 39], F: [41, 42, 43], G: [45, 46, 47], H: [49, 50, 51, 52, 53], I: [55, 56], J: [58, 59, 60, 61, 62, 63], K: [64, 65, 66], L: [68], M: [69, 70, 71, 72, 73, 74, 75], N: [77, 78, 79, 80, 81, 82], O: [84], P: [85], Q: [86, 87, 88], R: [90, 91, 92, 93], S: [94, 95, 96], T: [97, 98], U: [99] };
const codeDivs = (code) => {
  const sec = code[0] ?? '';
  const base = SECTION_DIVS[sec] ?? [];
  const m = [...code.slice(1).matchAll(/(\d\d)(?:T(\d\d)|_(\d\d))?/g)];
  if (m.length === 0) {
    return base;
  }
  const out = [];
  for (const x of m) {
    const a = Number(x[1]);
    const b = x[2] ? Number(x[2]) : x[3] ? Number(x[3]) : a;
    for (let d = a; d <= b; d++) {
      out.push(d);
    }
    if (x[3]) {
      out.push(Number(x[3]));
    }
  }
  return [...new Set(out)].filter((d) => base.includes(d));
};
const SECTOR_DIVS = {};
for (const l of readFileSync('data/taxonomy/sectors.csv', 'utf8').split('\n').slice(1).filter(Boolean)) {
  const c = l.match(/^([a-z_0-9]+),(?:"[^"]*"|[^,]*),([A-Z0-9;]+),/);
  if (c) {
    SECTOR_DIVS[c[1]] = c[2].split(';').map((x) => Number(x.slice(1)));
  }
}
const USEFILE = 'data/raw/economy/usev_b1g.csv';
if (!existsSync(USEFILE)) {
  writeFileSync(USEFILE, curl(['-s', '-m', '280', '-A', UA, '-H', 'Accept: application/vnd.sdmx.data+csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEVA_T1600/A..B1G......?startPeriod=2019&dimensionAtObservation=AllDimensions'], { maxBuffer: 1 << 29 }));
}
const ul = readFileSync(USEFILE, 'utf8').split('\n');
const uh = (ul[0] ?? '').split(',');
const ui = (n) => uh.indexOf(n);
const use = new Map(); // iso|year -> activity -> value
for (const l of ul.slice(1)) {
  const c = l.split(',');
  // current prices only: the table also has every value at the prices of the year before (PRICE_BASE Y)
  if (c.length < uh.length || c[ui('OBS_VALUE')] === '' || c[ui('PRICE_BASE')] !== 'V') {
    continue;
  }
  const k = c[ui('REF_AREA')] + '|' + c[ui('TIME_PERIOD')];
  (use.get(k) ?? use.set(k, new Map()).get(k)).set(c[ui('ACTIVITY')], Number(c[ui('OBS_VALUE')]));
}
const gdpOf = new Map(); // iso|year -> GDP in national currency, current prices (OECD Table 1)
for (const [k, m] of va) {
  if (m.has('GDP')) {
    gdpOf.set(k, m.get('GDP'));
  }
}
const isPlain = (x) => Object.values(SECTOR_DIVS).some((ds) => x.d.every((d) => ds.includes(d)));
const sut = new Map(); // iso -> { y, shares, est: Set }
for (const k of [...use.keys()].sort().reverse()) {
  const [iso = '', ys = ''] = k.split('|');
  if (sut.has(iso) || !keep.has(iso) || !emp.has(iso) || !gdpOf.has(k)) {
    continue;
  }
  const acts = use.get(k) ?? new Map();
  const chosen = [];
  let complete = true;
  for (const [sec, divs] of Object.entries(SECTION_DIVS)) {
    const cands = [...acts.keys()].filter((a) => a[0] === sec && a.length > 1 && !/^[A-Z]$/.test(a)).map((a) => ({ a, d: codeDivs(a) })).filter((x) => x.d.length > 0).sort((x, y) => x.d.length - y.d.length);
    const finest = (list) => {
      const used = new Map(); // division -> the set of divisions of the code that took it: two codes with the same set (L68A and L68B) are both kept
      const pick = [];
      for (const x of list) {
        const key = x.d.join('-');
        if (x.d.every((d) => !used.has(d) || used.get(d) === key)) {
          pick.push(x);
          x.d.forEach((d) => used.set(d, key));
        }
      }
      return { pick, whole: divs.every((d) => used.has(d)) };
    };
    // Canada gives M74 and M74_75 the same value and no M75: then the wider code counts, so that the section is whole.
    // Only where every code then lies inside one kind of business, so that nothing has to be split.
    const wider = cands.filter((x) => !cands.some((y) => y.d.length > x.d.length && x.d.every((d) => y.d.includes(d)) && acts.get(y.a) === acts.get(x.a)));
    const { pick, whole } = [finest(cands), finest(wider)].find((f, i) => f.whole && (i === 0 || f.pick.every(isPlain))) ?? finest(cands);
    if (whole) {
      chosen.push(...pick);
    } else if (acts.has(sec)) {
      chosen.push({ a: sec, d: divs });
    } else if (sec === 'U' || (sec === 'T' && divs.length > 0 && false)) {
      continue;
    } else if (sec !== 'T' && sec !== 'U') {
      complete = false;
    }
  }
  if (!complete) {
    continue;
  }
  const gdp = gdpOf.get(k) ?? 1;
  const shares = {};
  const part = {}; // sector -> true when some of it was split
  let law; // how law and accounting share a sum with head offices, and that sum
  let lawSum = 0;
  for (const s of Object.keys(SECTOR_DIVS)) {
    shares[s] = 0;
  }
  for (const x of chosen) {
    const v = (acts.get(x.a) ?? 0) / gdp;
    if (x.d.join() === '69,70') {
      law = lawPart(iso) ?? { part: NaN };
      lawSum = v;
      shares.legal_account += v * law.part;
      shares.prof_other += v * (1 - law.part);
      part.legal_account = true;
      part.prof_other = true;
      continue;
    }
    const over = Object.entries(SECTOR_DIVS).map(([s, ds]) => [s, ds.filter((d) => x.d.includes(d))]).filter(([, o]) => o.length > 0);
    if (over.length === 1 && over[0] && over[0][1].length === x.d.length) {
      shares[over[0][0]] = (shares[over[0][0]] ?? 0) + v;
    } else {
      const w = over.map(([s, o]) => (emp.get(iso)?.s.get(s) ?? 0) * (o.length / (SECTOR_DIVS[s]?.length ?? 1)));
      const wt = w.reduce((p, c) => p + c, 0);
      over.forEach(([s], i) => {
        shares[s] = (shares[s] ?? 0) + (wt > 0 ? (v * (w[i] ?? 0)) / wt : v / over.length);
        part[s] = true;
      });
    }
  }
  sut.set(iso, { y: Number(ys), shares, part, law, lawSum, codes: chosen.map((x) => x.a).join(' ') });
}

const CODES_FOR_ZERO = Object.fromEntries(Object.keys(NACE).concat(['hotels', 'food_service', 'legal_account', 'wholesale', 'retail']).map((s) => [s, 1]));
let nO = 0;
let nE = 0;
for (const iso of [...keep].sort()) {
  if (!emp.has(iso) || !meta.has(iso)) {
    continue;
  }
  const e = eu.get(iso);
  if (e) {
    for (const [s, v] of Object.entries(e.shares)) {
      const est = e.split.has(s);
      const law = ['legal_account', 'prof_other'].includes(s) ? e.law : undefined;
      if (law && Number.isNaN(law.part)) {
        throw new Error(iso + ': nobody tells law and accounting from head offices');
      }
      facts.push([iso, 'sector_value_added', s, +v.toPrecision(5), 'share_of_gdp', e.y, 'eurostat_nama', 'Eurostat nama_10_a64 (B1G, current prices) over nama_10_gdp (B1GQ): NACE ' + ({ hotels: ['I'], food_service: ['I'], legal_account: ['M69_M70'] }[s] ?? NACE[s] ?? []).join(' + ') + (s === 'prof_other' ? ' + part of M69_M70' : ''), est ? 'estimated' : 'measured', law ? 'm_law_firms' : est ? 'm_sector_split' : '', law ? lawNote(s, e.lawSum, law) : est ? 'Eurostat publishes this kind of business together with another (hotels with restaurants): the group is split by employment' : (s === 'real_estate' ? IMPUTED : '')].map(q).join(','));
      chk(iso, s, 'range', v >= 0 && v < 0.6 ? 'agrees' : 'differs_open', 'Between 0 and 60% of GDP');
      chk(iso, s, 'second_source', 'no_second_source', 'Only one publisher series was used');
    }
    const tot = Object.values(e.shares).reduce((p, c) => p + c, 0);
    for (const s of Object.keys(e.shares)) {
      checks.push([iso, 'sector_value_added', s, 'total', '', +tot.toFixed(4), ((tot - 1) * 100).toFixed(2), tot > 0.8 && tot < 1.05 ? 'differs_explained' : 'differs_open', 'researcher-2', today, 'The 28 sectors add up to ' + tot.toFixed(2) + ' of GDP: the rest is taxes less subsidies on products, which belong to no sector'].map(q).join(','));
    }
    nE++;
    continue;
  }
  const u = sut.get(iso);
  if (u) {
    for (const [s, v] of Object.entries(u.shares)) {
      const est = u.part[s] === true;
      const law = ['legal_account', 'prof_other'].includes(s) ? u.law : undefined;
      if (law && Number.isNaN(law.part)) {
        throw new Error(iso + ': nobody tells law and accounting from head offices');
      }
      facts.push([iso, 'sector_value_added', s, +v.toPrecision(5), 'share_of_gdp', u.y, 'oecd_nasu', 'OECD DF_USEVA_T1600 (supply-and-use tables), B1G at basic prices, activities ' + u.codes + ', over GDP from DF_TABLE1_OUTPUT', est ? 'estimated' : 'measured', law ? 'm_law_firms' : est ? 'm_sector_split' : '', law ? lawNote(s, u.lawSum, law) : est ? 'The OECD publishes a group that holds this and another kind of business: the group is split by employment' : (s === 'real_estate' ? IMPUTED : '')].map(q).join(','));
      chk(iso, s, 'range', v >= 0 && v < 0.6 ? 'agrees' : 'differs_open', 'Between 0 and 60% of GDP');
      chk(iso, s, 'second_source', 'no_second_source', 'Only one publisher series was used');
    }
    const tot = Object.values(u.shares).reduce((p, c) => p + c, 0);
    for (const s of Object.keys(u.shares)) {
      checks.push([iso, 'sector_value_added', s, 'total', '', +tot.toFixed(4), ((tot - 1) * 100).toFixed(2), tot > 0.8 && tot < 1.05 ? 'differs_explained' : 'differs_open', 'researcher-2', today, 'The 28 sectors add up to ' + tot.toFixed(2) + ' of GDP: the rest is taxes less subsidies on products, which belong to no sector'].map(q).join(','));
    }
    nE++;
    continue;
  }
  const o = oecd.get(iso);
  if (o) {
    const shares = {};
    for (const g of Object.keys(GROUPS)) {
      for (const [s, v] of splitInGroup(iso, g, o.share[g] ?? 0)) {
        shares[s] = v;
      }
    }
    emit(iso, shares, o.y, SOURCE, (s) => 'OECD DF_TABLE1_OUTPUT (T0101), value added of ISIC group ' + GROUP_OF[s] + ', current prices, divided by GDP', 'measured', 'm_sector_split', 'Group value added is measured; the split between the kinds of business inside the group follows employment');
    nO++;
    continue;
  }
  const w = wb[iso];
  if (!w?.agri || !w.industry || !w.services) {
    continue;
  }
  const raw = {};
  for (const g of Object.keys(GROUPS)) {
    raw[g] = groupEmp(iso, g) * (rel[g] ?? 1);
  }
  const scale = (gs, target) => {
    const t = gs.reduce((a, g) => a + (raw[g] ?? 0), 0);
    for (const g of gs) {
      raw[g] = t > 0 ? (raw[g] ?? 0) * target / t : target / gs.length;
    }
  };
  scale(['A'], w.agri.v);
  scale(INDUSTRY, w.industry.v);
  scale(SERVICES, w.services.v);
  const shares = {};
  for (const g of Object.keys(GROUPS)) {
    for (const [s, v] of splitInGroup(iso, g, raw[g] ?? 0)) {
      shares[s] = v;
    }
  }
  const broad = w.un
    ? 'UN Statistics Division main aggregates, value added of ISIC A-B, C-F and G-P over GDP, current US dollars,'
    : 'World Bank value added of agriculture, industry and services (NV.AGR.TOTL.ZS, NV.IND.TOTL.ZS, NV.SRV.TOTL.ZS)';
  emit(iso, shares, w.industry.y, 'ours_fill', () => 'Estimated: ' + broad + ' split by employment (ILO) times the median relative productivity of the OECD countries', 'estimated', 'm_sector_estimate', 'Estimated from three broad shares, employment by kind of business and OECD relative productivity');
  nE++;
}
const haveSec = new Set(facts.map((f) => f.split(',')[0]));
for (const iso of [...meta.keys()].sort()) {
  if (keep.has(iso) && !haveSec.has(iso)) {
    for (const s of Object.keys(CODES_FOR_ZERO)) {
      facts.push([iso, 'sector_value_added', s, 0, 'share_of_gdp', 2022, 'ours_fill', '', 'estimated', 'm_fill_median', ''].map(q).join(','));
    }
  }
}
// A zero value for a kind of business that exists in every economy means "no data" (the labour tables did not split it): replace it by the median of similar countries.
const parseLine = (l) => [...l.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].slice(0, 11).map((m) => (m[1] ?? '').replace(/^"|"$/g, '').replace(/""/g, '"'));
const ri = new Map(readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => {
  const c = parseLine(l);
  return [c[0], { region: c[2], income: c[3] }];
}));
const rowsParsed = facts.map(parseLine);
const bySector = new Map();
for (const r of rowsParsed) {
  // donors: only figures as they stand in the file and not estimated by us, so they don't move with the scaling below
  if (Number(r[3]) > 0 && r[8] !== 'estimated') {
    (bySector.get(r[2]) ?? bySector.set(r[2], new Map()).get(r[2])).set(r[0], Number(r[3]));
  }
}
const medOf = (a) => median(a) ?? 0;
let nZero = 0;
for (const r of rowsParsed) {
  if (Number(r[3]) > 0) {
    continue;
  }
  const pick = fillDonors(r[0] ?? '', bySector.get(r[2] ?? '') ?? new Map(), ri);
  const d = pick.d.map((x) => x.v);
  r[3] = String(+medOf(d).toPrecision(5));
  r[6] = 'ours_fill';
  r[7] = 'Median of ' + d.length + ' countries with their own figure, ' + pick.label + ': this kind of business was not told apart in the source tables';
  r[8] = 'estimated';
  r[9] = 'm_fill_median';
  r[10] = 'The source shows no value added for this kind of business, which cannot be true for a whole economy';
  nZero++;
}
// Countries whose 28 kinds of business are all medians: the median of each part is not the median of the whole, so the parts add up to too little.
// Scale them to the median total of the countries that have their own figures.
const sums = new Map();
const own = new Map();
for (const r of rowsParsed) {
  sums.set(r[0], (sums.get(r[0]) ?? 0) + Number(r[3]));
  own.set(r[0], (own.get(r[0]) ?? 0) + (r[6] === 'ours_fill' ? 0 : 1));
}
const ownTotals = [...sums].filter(([c]) => (own.get(c) ?? 0) > 0).map(([, v]) => v);
const target = medOf(ownTotals);
let nScaled = 0;
for (const r of rowsParsed) {
  if ((own.get(r[0] ?? '') ?? 0) === 0 && (sums.get(r[0] ?? '') ?? 0) > 0) {
    r[3] = String(+((Number(r[3]) * target) / (sums.get(r[0] ?? '') ?? 1)).toPrecision(5));
    r[10] += '. Scaled with the other kinds of business so that all of them add up to ' + target.toFixed(2) + ' of GDP, the median of the countries with their own figures';
    nScaled++;
  }
}
console.log('scaled to the median total', nScaled, 'rows, target', target.toFixed(3));
facts.length = 0;
rowsParsed.forEach((r) => facts.push(r.map(q).join(',')));
console.log('zero values replaced', nZero);
// What economy_sectors_tiva.mjs (OECD trade tables) and economy_sectors_un.mjs (branches of the UN) cover is left to them.
const covered = new Set(['economy_sectors_tiva', 'economy_sectors_un'].flatMap((f) => (existsSync('data/facts/' + f + '.csv') ? readFileSync('data/facts/' + f + '.csv', 'utf8').split('\n').filter((l) => l.split(',')[1] === 'sector_value_added').map((l) => l.split(',', 3).join(',')) : [])));
const notCovered = (line) => { const [iso3, indicator, category] = line.split(',', 3); return !covered.has([iso3, indicator, category || 'agri'].join(',')); };
writeFileSync('data/facts/economy_sectors.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.filter(notCovered).join('\n') + '\n');
writeFileSync('data/checks/economy_sectors.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.filter(notCovered).join('\n') + '\n');
console.log('OECD countries', nO, 'estimated countries', nE);
await save();
