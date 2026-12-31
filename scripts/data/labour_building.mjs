/**
 * Who builds for whom: how much of construction households pay for new homes, for repairs and improvements of their
 * homes, how much businesses and the state pay for, and how each part moved in the slump of 2007-2012.
 * US: Census value of construction put in place (C30). UK: ONS construction output by sector. Europe: Eurostat
 * investment by asset (nama_10_an6) and by industry and asset (nama_10_a64_p5). Elsewhere: the median of the
 * measured countries of the same income level, marked estimated.
 * Writes data/{facts,checks,sources,methods,effects}/labour_building.csv.
 * Run: node scripts/data/labour_building.mjs  (RESUME=1 reuses data/raw/buys/build/)
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const RAW = 'data/raw/buys/build';
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
const EU = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const C30 = 'https://www.census.gov/construction/c30/xlsx/';
const ONS_URL = 'https://www.ons.gov.uk/file?uri=/businessindustryandtrade/constructionindustry/datasets/outputintheconstructionindustry/current/bulletindataset2.xlsx';
const years = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => '&time=' + (a + i)).join('');
const YQ = years(2005, 2014) + '&time=2022&time=2023';
const FILES = {
  'privtime.xlsx': C30 + 'privtime.xlsx',
  'pubtime.xlsx': C30 + 'pubtime.xlsx',
  'ons_output.xlsx': ONS_URL,
  'an6.json': EU + 'nama_10_an6?format=JSON&lang=EN&unit=CP_MEUR&unit=CLV10_MNAC&unit=CP_MNAC&asset10=N111G&asset10=N112G' + YQ,
  'p5.json': EU + 'nama_10_a64_p5?format=JSON&lang=EN&unit=CP_MNAC&unit=CP_MEUR&asset10=N111G&asset10=N112G&nace_r2=TOTAL&nace_r2=O&nace_r2=P&nace_r2=Q&na_item=P51G' + YQ,
  'gdp.json': EU + 'nama_10_gdp?format=JSON&lang=EN&unit=CLV10_MNAC&unit=CP_MNAC&na_item=B1GQ' + YQ,
  'gov.json': EU + 'gov_10a_main?format=JSON&lang=EN&unit=MIO_NAC&sector=S13&na_item=P51G' + YQ,
  'ki_inc.json': EU + 'nasa_10_ki?format=JSON&lang=EN&na_item=B7G_R_HAB_2010&sector=S14_S15' + years(2006, 2014),
  // Thirty years, for the long run of homes against income and how fast the waiting part fades
  'long_an6.json': EU + 'nama_10_an6?format=JSON&lang=EN&unit=CLV10_MNAC&asset10=N111G' + years(1995, 2024),
  'long_ki.json': EU + 'nasa_10_ki?format=JSON&lang=EN&na_item=B7G_R_HAB_2010&sector=S14_S15' + years(1995, 2024),
  'long_pop.json': EU + 'nama_10_pe?format=JSON&lang=EN&unit=THS_PER&na_item=POP_NC' + years(1995, 2024),
};
mkdirSync(RAW, { recursive: true });
for (const [name, url] of Object.entries(FILES)) {
  if (process.env.RESUME !== '1' || !existsSync(RAW + '/' + name)) {
    curl(['-s', '-f', '-L', '-m', '600', '-A', UA, '-o', RAW + '/' + name, url]);
  }
}
/** One CSV line into cells, with quoted cells. */
function cells(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}
const q = (s) => '"' + String(s).replaceAll('"', '""') + '"';
const r3 = (v) => Math.round(v * 1000) / 1000;
const r2 = (v) => Math.round(v * 100) / 100;
const pct = (v) => Math.round(v * 100) + '%';
function xlsxSheet(file, title) {
  const dir = RAW + '/' + file.replace('.xlsx', '_x');
  rmSync(dir, { recursive: true, force: true });
  execFileSync('unzip', ['-q', '-o', RAW + '/' + file, '-d', dir]);
  const read = (p) => readFileSync(dir + '/' + p, 'utf8');
  const strings = [...read('xl/sharedStrings.xml').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
    [...m[1].matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((t) => t[1]).join(''),
  );
  const rels = {};
  for (const m of read('xl/_rels/workbook.xml.rels').matchAll(/<Relationship [^>]*>/g)) {
    rels[m[0].match(/Id="([^"]+)"/)[1]] = m[0].match(/Target="([^"]+)"/)[1];
  }
  let path = null;
  for (const m of read('xl/workbook.xml').matchAll(/<sheet [^>]*>/g)) {
    if (path === null && (title === null || m[0].match(/name="([^"]+)"/)[1] === title)) {
      path = 'xl/' + rels[m[0].match(/r:id="([^"]+)"/)[1]].replace(/^\/?xl\//, '');
    }
  }
  if (!path) {
    throw new Error(file + ': no sheet ' + title);
  }
  const rows = [];
  for (const r of read(path).matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = {};
    for (const c of r[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const v = (c[3] || '').match(/<v>([^<]*)<\/v>/);
      if (v) {
        cells[c[1]] = c[2].includes('t="s"') ? strings[Number(v[1])] : v[1];
      }
    }
    rows.push(cells);
  }
  return rows;
}
function jsonStat(name) {
  const j = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  const index = Object.fromEntries(j.id.map((d) => [d, j.dimension[d].category.index]));
  const at = (codes) => {
    let k = 0;
    for (let i = 0; i < j.id.length; i++) {
      const v = index[j.id[i]][codes[j.id[i]]];
      if (v === undefined) {
        return undefined;
      }
      k = k * j.size[i] + v;
    }
    return j.value[String(k)];
  };
  return { at, geos: Object.keys(index.geo ?? {}) };
}
const BUYERS = ['homes_new', 'homes_renovation', 'business', 'state'];

// United States: monthly values, not seasonally adjusted, added up over the twelve months of a year
const unescape = (s) => String(s ?? '').replaceAll('&amp;', '&').replaceAll('_x000D_', ' ').replace(/\s+/g, ' ').trim();
function c30(file, want) {
  const rows = xlsxSheet(file, null);
  const head = rows.find((r) => unescape(r.A) === 'Date');
  const cols = {};
  for (const [name, test] of Object.entries(want)) {
    const col = Object.keys(head).find((c) => test.test(unescape(head[c])));
    if (!col) {
      throw new Error(file + ': no column for ' + name);
    }
    cols[name] = col;
  }
  const out = {};
  for (const r of rows) {
    const m = String(r.A ?? '').match(/^([A-Z][a-z]{2})-(\d{2})[pr]?$/);
    if (!m) {
      continue;
    }
    const y = Number(m[2]) + (Number(m[2]) > 50 ? 1900 : 2000);
    for (const [name, col] of Object.entries(cols)) {
      const v = Number(r[col]);
      if (Number.isFinite(v)) {
        ((out[y] ??= {})[name] ??= []).push(v);
      }
    }
  }
  const annual = {};
  for (const [y, byName] of Object.entries(out)) {
    if (Object.values(byName).every((v) => v.length === 12) && Object.keys(byName).length === Object.keys(cols).length) {
      annual[y] = Object.fromEntries(Object.entries(byName).map(([k, v]) => [k, v.reduce((a, b) => a + b, 0)]));
    }
  }
  return annual;
}
const usPriv = c30('privtime.xlsx', { total: /^Total Private Construction/, residential: /^Residential \(inc/, single: /^New single family/, multi: /^New multifamily/, nonres: /^Nonresidential$/ });
const usPub = c30('pubtime.xlsx', { total: /^Total Public Construction/ });
const usBuyers = (y) => {
  const p = usPriv[y];
  const s = usPub[y];
  if (!p || !s) {
    throw new Error('C30: no full year ' + y);
  }
  if (Math.abs(p.residential + p.nonres - p.total) / p.total > 0.005) {
    throw new Error('C30 ' + y + ': residential and nonresidential do not add up to the private total');
  }
  return { homes_new: p.single + p.multi, homes_renovation: p.residential - p.single - p.multi, business: p.nonres, state: s.total };
};
const US_YEAR = Math.max(...Object.keys(usPriv).map(Number).filter((y) => usPub[y]));

// United Kingdom: Table 4 (current prices) for the shares, Table 2b (volume) for the slump
function onsTable(title) {
  const rows = xlsxSheet('ons_output.xlsx', title);
  const head = rows.find((r) => unescape(r.A) === 'Time period');
  const col = (name) => {
    const c = Object.keys(head).find((k) => unescape(head[k]) === name);
    if (!c) {
      throw new Error('ONS ' + title + ': no column ' + name);
    }
    return c;
  };
  const year = (y) => rows.find((r) => String(r.A).trim() === String(y));
  return { col, year, rows };
}
const ons4 = onsTable('Table 4');
const ons2b = onsTable('Table 2b');
const UK_PARTS = {
  homes_new: [['Private new housing', 1]],
  homes_renovation: [['Private housing R&M', 1]],
  business: [['Private industrial new work', 1], ['Private commercial new work', 1], ['Private other work R&M', 1], ['Infrastructure new work', 0.5], ['Infrastructure R&M', 0.5]],
  state: [['Public new housing', 1], ['Public other new work', 1], ['Public housing R&M', 1], ['Public other work R&M', 1], ['Infrastructure new work', 0.5], ['Infrastructure R&M', 0.5]],
};
const ukValue = (t, row, name) => Number(row?.[t.col(name)]);
const UK_YEAR = Math.max(...ons4.rows.map((r) => Number(r.A)).filter((y) => Number.isInteger(y) && y > 2000 && BUYERS.every((b) => UK_PARTS[b].every(([n]) => Number.isFinite(ukValue(ons4, ons4.year(y), n))))));
const ukBuyers = (y) => Object.fromEntries(BUYERS.map((b) => [b, UK_PARTS[b].reduce((s, [n, w]) => s + w * ukValue(ons4, ons4.year(y), n), 0)]));
{
  const all = ukValue(ons4, ons4.year(UK_YEAR), 'All work');
  const sum = Object.values(ukBuyers(UK_YEAR)).reduce((a, b) => a + b, 0);
  if (Math.abs(sum / all - 1) > 0.005) {
    throw new Error('ONS ' + UK_YEAR + ': the parts add up to ' + sum + ', all work is ' + all);
  }
}

// Europe: investment in dwellings (N111G) and in other buildings and structures (N112G); the state is public
// administration, education and health (industries O, P and Q), so the rest of N112G is business
const an6 = jsonStat('an6.json');
const p5 = jsonStat('p5.json');
const gdp = jsonStat('gdp.json');
const gov = jsonStat('gov.json');
const ki = jsonStat('ki_inc.json');
const ISO2 = { BE: 'BEL', BG: 'BGR', CZ: 'CZE', DK: 'DNK', DE: 'DEU', EE: 'EST', IE: 'IRL', EL: 'GRC', ES: 'ESP', FR: 'FRA', HR: 'HRV', IT: 'ITA', CY: 'CYP', LV: 'LVA', LT: 'LTU', LU: 'LUX', HU: 'HUN', MT: 'MLT', NL: 'NLD', AT: 'AUT', PL: 'POL', PT: 'PRT', RO: 'ROU', SI: 'SVN', SK: 'SVK', FI: 'FIN', SE: 'SWE', IS: 'ISL', NO: 'NOR', CH: 'CHE', ME: 'MNE', MK: 'MKD', AL: 'ALB', RS: 'SRB', BA: 'BIH', TR: 'TUR', XK: 'XKX' };
const inv = (nace, asset, geo, time, unit = 'CP_MNAC') => p5.at({ freq: 'A', unit, nace_r2: nace, asset10: asset, na_item: 'P51G', geo, time });
const euParts = (geo, time) => {
  const homes = inv('TOTAL', 'N111G', geo, time);
  const other = inv('TOTAL', 'N112G', geo, time);
  const st = ['O', 'P', 'Q'].map((n) => inv(n, 'N112G', geo, time));
  if (![homes, other, ...st].every((v) => Number.isFinite(v) && v >= 0) || !(homes + other > 0)) {
    return null;
  }
  const state = st.reduce((a, b) => a + b, 0);
  return { homes, business: other - state, state, total: homes + other };
};

// Renovation within homes, from the two countries that show it: the share now, and how it moved against new homes in 2007-2012
const usNow = usBuyers(US_YEAR);
const ukNow = ukBuyers(UK_YEAR);
const renShare = { US: usNow.homes_renovation / (usNow.homes_new + usNow.homes_renovation), UK: ukNow.homes_renovation / (ukNow.homes_new + ukNow.homes_renovation) };
const REN = (renShare.US + renShare.UK) / 2;
const us07 = usBuyers(2007);
const us12 = usBuyers(2012);
const ukVol = (y, name) => ukValue(ons2b, ons2b.year(y), name);
const ukMove = (y) => ({
  homes_new: ukVol(y, 'Private new housing'),
  homes_renovation: ukVol(y, 'Private housing R&M'),
  business: ukVol(y, 'Private industrial new work') + ukVol(y, 'Private commercial new work'),
  state: ukVol(y, 'Public new housing') + ukVol(y, 'Public other new work') + ukVol(y, 'Public housing R&M'),
});
const uk07 = ukMove(2007);
const uk12 = ukMove(2012);
const ratio = { US: Math.log(us12.homes_renovation / us07.homes_renovation) / Math.log(us12.homes_new / us07.homes_new), UK: Math.log(uk12.homes_renovation / uk07.homes_renovation) / Math.log(uk12.homes_new / uk07.homes_new) };
const RATIO = (ratio.US + ratio.UK) / 2;

// Facts
const SHARE = 'construction_share_by_buyer';
const facts = [];
const checks = [];
const measured = {};
const NOTE_US = 'Census C30 leaves out maintenance and small repairs, and counts improvements with homes';
measured.USA = { shares: Object.fromEntries(BUYERS.map((b) => [b, usNow[b] / Object.values(usNow).reduce((a, v) => a + v, 0)])) };
for (const b of BUYERS) {
  const loc = 'Census C30, value of construction put in place, not seasonally adjusted, sum of the twelve months of ' + US_YEAR + ': ' + { homes_new: 'private new single family + new multifamily', homes_renovation: 'private residential less new single family and new multifamily (improvements)', business: 'private nonresidential', state: 'total public construction' }[b] + ', over all private and public construction';
  facts.push(['USA', SHARE, b, r3(measured.USA.shares[b]), 'share', US_YEAR, 'census_c30', q(loc), 'measured', 'm_construction_share', q(NOTE_US)].join(','));
}
const ukTotal = Object.values(ukNow).reduce((a, v) => a + v, 0);
measured.GBR = { shares: Object.fromEntries(BUYERS.map((b) => [b, ukNow[b] / ukTotal])) };
for (const b of BUYERS) {
  const half = b === 'business' || b === 'state';
  const loc = 'ONS construction output, Table 4 (current prices, Great Britain), ' + UK_YEAR + ': ' + UK_PARTS[b].map(([n, w]) => (w === 1 ? n : 'half of ' + n)).join(' + ') + ', over all work';
  facts.push(['GBR', SHARE, b, r3(measured.GBR.shares[b]), 'share', UK_YEAR, 'ons_construction_output', q(loc), half ? 'estimated' : 'measured', half ? 'm_construction_share_split' : 'm_construction_share', q(half ? 'Estimated in part: infrastructure is paid for by the state and by regulated companies alike, and ONS does not split it, so half goes to each' : 'Includes repair and maintenance')].join(','));
}
for (const [geo, iso3] of Object.entries(ISO2)) {
  const time = ['2023', '2022'].find((t) => euParts(geo, t));
  if (!time) {
    continue;
  }
  const p = euParts(geo, time);
  const sh = { homes_new: (p.homes / p.total) * (1 - REN), homes_renovation: (p.homes / p.total) * REN, business: p.business / p.total, state: p.state / p.total };
  measured[iso3] = { shares: sh, time, geo };
  for (const b of BUYERS) {
    const home = b.startsWith('homes');
    const loc = 'Eurostat nama_10_a64_p5, gross fixed capital formation, current prices, ' + time + ': ' + (home ? 'dwellings (N111G), all industries, times ' + (b === 'homes_new' ? '1 - ' : '') + r3(REN) + ', the share of repairs and improvements in homes in the US and the UK' : b === 'state' ? 'other buildings and structures (N112G) of public administration, education and health (O, P, Q)' : 'other buildings and structures (N112G) of all industries less O, P and Q') + ', over N111G + N112G';
    facts.push([iso3, SHARE, b, r3(sh[b]), 'share', time, 'eurostat_nama_a64_p5', q(loc), home ? 'estimated' : 'measured', home ? 'm_construction_share_split' : 'm_construction_share', q(home ? 'Estimated: Eurostat does not split investment in homes into new homes and improvements, so the split of the US and the UK is used' : 'Investment only: repairs and upkeep paid as running costs are not in it')].join(','));
    if (b === 'state') {
      const g = gov.at({ freq: 'A', unit: 'MIO_NAC', sector: 'S13', na_item: 'P51G', geo, time });
      const tot = inv('TOTAL', 'N111G', geo, time) + inv('TOTAL', 'N112G', geo, time);
      if (Number.isFinite(g) && tot > 0) {
        const second = g / tot;
        checks.push([iso3, SHARE, b, 'second_source', 'eurostat_gov_10a_main', r3(second), Math.round((sh[b] / second - 1) * 1000) / 10, 'differs_explained', ME, today, q('All investment of the government (gov_10a_main, P51G, S13) over investment in buildings and structures, ' + time + '. It is an upper bound, as it holds equipment and software too; ours is ' + (sh[b] <= second ? 'below it, as it should be' : 'above it, since private schools and hospitals are in O, P and Q too') + '. Roads built by state companies outside O are missing from ours'), time, ''].join(','));
      }
    }
  }
}
if (Object.keys(measured).length < 30) {
  throw new Error('only ' + Object.keys(measured).length + ' countries measured');
}
const taxonomy = readFileSync('data/taxonomy/countries.csv', 'utf8').trim().split('\n').slice(1).map(cells);
const levelOf = new Map(taxonomy.map((c) => [c[0], c[3]]));
const byLevel = {};
for (const [iso3, m] of Object.entries(measured)) {
  (byLevel[levelOf.get(iso3)] ??= []).push(m);
}
const median = (a) => {
  const s = a.filter(Number.isFinite).sort((x, y) => x - y);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
};
for (const [iso3, lvl] of levelOf) {
  if (measured[iso3]) {
    continue;
  }
  const [donorLevel, donors] = iso3 === 'WLD' ? ['all income levels', Object.values(measured)] : byLevel[lvl]?.length >= 3 ? [lvl, byLevel[lvl]] : ['Upper-middle income', byLevel['Upper-middle income']];
  const raw = Object.fromEntries(BUYERS.map((b) => [b, median(donors.map((m) => m.shares[b]))]));
  const total = Object.values(raw).reduce((a, v) => a + v, 0);
  for (const b of BUYERS) {
    facts.push([iso3, SHARE, b, r3(raw[b] / total), 'share', 2023, 'eurostat_nama_a64_p5', q('Median of the ' + donors.length + ' measured countries of ' + donorLevel.toLowerCase() + ', scaled so that the four add up to 1 (they added up to ' + r3(total) + ')'), 'estimated', 'm_construction_share_fill', q('Estimated, not measured' + (donorLevel === lvl ? '' : ': no country of this income level was measured'))].join(','));
  }
}
const sums = new Map();
for (const f of facts) {
  const [iso3, , , v] = f.split(',');
  sums.set(iso3, (sums.get(iso3) ?? 0) + Number(v));
}
for (const f of facts) {
  const [iso3, , cat, v] = f.split(',');
  const ok = Math.abs(sums.get(iso3) - 1) <= 0.003 && Number(v) >= 0 && Number(v) <= 1;
  checks.push([iso3, SHARE, cat, 'total', '', '', '', ok ? 'agrees' : 'differs_open', ME, today, q('Between 0 and 1; the four buyers add up to ' + r3(sums.get(iso3))), '', ''].join(','));
}
if (checks.some((c) => c.includes('differs_open'))) {
  throw new Error('a country whose buyers do not add up to 1');
}
for (const b of BUYERS) {
  const us = measured.USA.shares[b];
  const uk = measured.GBR.shares[b];
  checks.push(['USA', SHARE, b, 'second_source', 'ons_construction_output', r3(uk), Math.round((us / uk - 1) * 1000) / 10, 'differs_explained', ME, today, q('The UK, ' + UK_YEAR + ', as the nearest second reading: no second source for the US alone. The UK counts all repair and maintenance, C30 leaves it out, so UK repairs and business are larger'), UK_YEAR, ''].join(','));
}

// Effects: how each part moved with household income or with GDP from 2007, across the European countries
const vol = (geo, t) => {
  const defl = an6.at({ freq: 'A', unit: 'CP_MNAC', asset10: 'N112G', geo, time: t }) / an6.at({ freq: 'A', unit: 'CLV10_MNAC', asset10: 'N112G', geo, time: t });
  const st = ['O', 'P', 'Q'].map((n) => inv(n, 'N112G', geo, t));
  const state = st.every(Number.isFinite) ? st.reduce((a, b) => a + b, 0) / defl : NaN;
  return {
    homes: an6.at({ freq: 'A', unit: 'CLV10_MNAC', asset10: 'N111G', geo, time: t }),
    state,
    business: an6.at({ freq: 'A', unit: 'CLV10_MNAC', asset10: 'N112G', geo, time: t }) - state,
    gdp: gdp.at({ freq: 'A', unit: 'CLV10_MNAC', na_item: 'B1GQ', geo, time: t }),
    income: ki.at({ freq: 'A', unit: 'PC', na_item: 'B7G_R_HAB_2010', sector: 'S14_S15', geo, time: t }),
  };
};
const dlog = (a, b) => (a > 0 && b > 0 ? Math.log(b / a) : NaN);
function slope(y, x, t0, t1) {
  const pts = Object.keys(ISO2)
    .map((g) => {
      const a = vol(g, t0);
      const b = vol(g, t1);
      return [dlog(a[x], b[x]), dlog(a[y], b[y]), g];
    })
    .filter(([u, v]) => Number.isFinite(u) && Number.isFinite(v));
  const n = pts.length;
  const mx = pts.reduce((s, p) => s + p[0], 0) / n;
  const my = pts.reduce((s, p) => s + p[1], 0) / n;
  let sxy = 0;
  let sxx = 0;
  for (const [u, v] of pts) {
    sxy += (u - mx) * (v - my);
    sxx += (u - mx) ** 2;
  }
  const b = sxy / sxx;
  const a = my - b * mx;
  const sse = pts.reduce((s, [u, v]) => s + (v - a - b * u) ** 2, 0);
  const se = Math.sqrt(sse / (n - 2) / sxx);
  return { b, a, se, n, mid: median(pts.map((p) => p[1])) };
}
const homes = slope('homes', 'income', '2007', '2012');
const business = slope('business', 'gdp', '2007', '2012');
const stateEarly = slope('state', 'gdp', '2007', '2009');
const stateLate = slope('state', 'gdp', '2007', '2012');
if (![homes, business, stateEarly, stateLate].every((s) => s.n >= 25)) {
  throw new Error('too few countries for a slope');
}
// Dwellings hold new homes and improvements; improvements moved RATIO times as much as new homes in the US and the UK
const factor = 1 - REN + REN * RATIO;
const newE = { d: homes.b / factor, lo: (homes.b - 2 * homes.se) / (1 - REN + REN * Math.max(ratio.US, ratio.UK)), hi: (homes.b + 2 * homes.se) / (1 - REN + REN * Math.min(ratio.US, ratio.UK)) };
const renE = { d: newE.d * RATIO, lo: newE.lo * Math.min(ratio.US, ratio.UK), hi: newE.hi * Math.max(ratio.US, ratio.UK) };
const change = (a, b) => pct(b / a - 1);
const readings = (b) => 'US 2007-2012 (C30, current dollars) ' + change(us07[b], us12[b]) + '; UK 2007-2012 (ONS Table 2b, volume) ' + change(uk07[b], uk12[b]);
const slopeWords = (s, x, t0, t1) => 'across ' + s.n + ' European countries, ' + t0 + ' to ' + t1 + ', the change in its volume (nama_10_an6, nama_10_a64_p5) against the change in ' + (x === 'gdp' ? 'GDP (nama_10_gdp, chain-linked volumes)' : 'real household income per head (nasa_10_ki, B7G_R_HAB_2010)') + ': slope ' + r2(s.b) + ', standard error ' + r2(s.se) + ', and a fall of ' + pct(-s.a) + ' common to all countries; the middle country changed ' + pct(Math.exp(s.mid) - 1) + '. Low and high: two standard errors';
// The long run and the waiting part. Investment in dwellings per head (log) on real income per head (log) and on how far income
// stands from its own slow average, within each country: whoever puts off a home builds it later, so the second part fades as the
// average catches up. The speed is the one that fits best.
const longOf = (name) => {
  const j = JSON.parse(readFileSync(RAW + '/' + name, 'utf8'));
  return (codes) => {
    let k = 0;
    for (let i = 0; i < j.id.length; i++) {
      const v = codes[j.id[i]] === undefined && j.size[i] === 1 ? 0 : j.dimension[j.id[i]].category.index[codes[j.id[i]]];
      if (v === undefined) {
        return undefined;
      }
      k = k * j.size[i] + v;
    }
    return j.value[String(k)];
  };
};
const [lAn6, lKi, lPop] = ['long_an6.json', 'long_ki.json', 'long_pop.json'].map(longOf);
const longRows = {};
for (const g of Object.keys(ISO2)) {
  const list = [];
  for (let y = 1995; y <= 2024; y++) {
    const [h, inc, pop] = [lAn6, lKi, lPop].map((at) => at({ geo: g, time: String(y) }));
    if ([h, inc, pop].every((v) => Number.isFinite(v) && v > 0)) {
      list.push({ y, lh: Math.log(h / pop), ly: Math.log(inc) });
    }
  }
  if (list.length >= 12) {
    longRows[g] = list;
  }
}
function invertSmall(a) {
  const n = a.length;
  const m = a.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(m[k][i]) > Math.abs(m[p][i])) {
        p = k;
      }
    }
    [m[i], m[p]] = [m[p], m[i]];
    const d = m[i][i];
    for (let j = 0; j < 2 * n; j++) {
      m[i][j] /= d;
    }
    for (let k = 0; k < n; k++) {
      if (k !== i) {
        const f = m[k][i];
        for (let j = 0; j < 2 * n; j++) {
          m[k][j] -= f * m[i][j];
        }
      }
    }
  }
  return m.map((r) => r.slice(n));
}
/** Country means out, errors clustered by country. The first three years only start the average. */
function longFit(years, only) {
  const obs = [];
  for (const [g, list] of Object.entries(longRows).filter(([g]) => !only || only.has(g))) {
    let average = list[0].ly;
    const own = [];
    list.forEach((r, k) => {
      average += (r.ly - average) / years;
      if (k >= 3) {
        own.push({ g, yv: r.lh, x: [r.ly, r.ly - average] });
      }
    });
    const mean = own.reduce((m, r) => ({ yv: m.yv + r.yv / own.length, x: m.x.map((v, i) => v + r.x[i] / own.length) }), { yv: 0, x: [0, 0] });
    obs.push(...own.map((r) => ({ g, yv: r.yv - mean.yv, x: r.x.map((v, i) => v - mean.x[i]) })));
  }
  const xx = [[0, 0], [0, 0]];
  const xy = [0, 0];
  for (const r of obs) {
    for (let i = 0; i < 2; i++) {
      xy[i] += r.x[i] * r.yv;
      for (let j = 0; j < 2; j++) {
        xx[i][j] += r.x[i] * r.x[j];
      }
    }
  }
  const inv = invertSmall(xx);
  const b = inv.map((r) => r[0] * xy[0] + r[1] * xy[1]);
  let sse = 0;
  const score = {};
  for (const r of obs) {
    const e = r.yv - r.x[0] * b[0] - r.x[1] * b[1];
    sse += e * e;
    const s = (score[r.g] ??= [0, 0]);
    s[0] += r.x[0] * e;
    s[1] += r.x[1] * e;
  }
  const meat = [[0, 0], [0, 0]];
  for (const s of Object.values(score)) {
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 2; j++) {
        meat[i][j] += s[i] * s[j];
      }
    }
  }
  const groups = Object.keys(score).length;
  const c = (groups / (groups - 1)) * ((obs.length - 1) / (obs.length - 2));
  const se = [0, 1].map((i) => Math.sqrt(c * [0, 1].reduce((s, k) => s + inv[i][k] * [0, 1].reduce((t, l) => t + meat[k][l] * inv[l][i], 0), 0)));
  return { b, se, sse, n: obs.length, groups };
}
const speeds = [3, 4, 5, 6, 7, 8, 9, 10, 12, 15].map((years) => ({ years, ...longFit(years) }));
const best = speeds.reduce((a, s) => (s.sse < a.sse ? s : a));
// Speeds that fit within 1% of the best one
const close = speeds.filter((s) => s.sse <= best.sse * 1.01).map((s) => s.years);
const WEST = new Set(['BE', 'DK', 'DE', 'IE', 'EL', 'ES', 'FR', 'IT', 'CY', 'LU', 'MT', 'NL', 'AT', 'PT', 'FI', 'SE']);
const west = longFit(best.years, WEST);
console.log('homes in the long run', JSON.stringify({ best, close, west: { b: west.b, se: west.se, groups: west.groups } }));
// The long run of all dwellings goes to new homes and repairs alike, near one to one. The waiting part is that of new homes:
// repairs keep their own cut, which doesn't fade.
const waitNew = { d: best.b[1] / (1 - REN), lo: (best.b[1] - 2 * best.se[1]) / (1 - REN), hi: (best.b[1] + 2 * best.se[1]) / (1 - REN) };
const effects = [
  ['construction_cut_homes_new', 'household_income_change', 'homes_new_construction', 'elasticity', r2(best.b[0]), r2(Math.min(0.6, best.b[0] - 2 * best.se[0])), r2(Math.max(1.4, best.b[0] + 2 * best.se[0])), q('% change in building of new homes per 1% change in real household income, for good'), 6, 'WLD', 'eurostat_nama_an6|eurostat_nasa_10_ki|eurostat_nama_pe|carliner_1972', q('Our calculation (scripts/data/labour_building.mjs): investment in dwellings per head on real household income per head (nasa_10_ki, B7G_R_HAB_2010) and on its distance from its own slow average, within each of ' + best.groups + ' European countries, ' + best.n + ' country years 1998-2024: ' + r2(best.b[0]) + ' (standard error ' + r2(best.se[0]) + '). Low: Carliner (IRP DP 144-72), PDF p. 1: the income elasticity of housing demand "is around .6 or .7 for owners"; high: the 1.25 to 1.46 for owners of the earlier studies he cites (PDF p. 2). Low and high: whichever is wider, these or two standard errors'), 'medium', q('The long run: in step with income, as homes are what people buy more of when they earn more. Over and above it comes construction_cut_homes_new_wait, which fades. In a crash of five years both together are about ' + r2(newE.d) + ' (2007-2012 across Europe).')],
  ['construction_cut_homes_new_wait', 'household_income_change', 'homes_new_construction', 'elasticity', r2(waitNew.d), r2(waitNew.lo), r2(waitNew.hi), q('% change in building of new homes per 1% that real household income stands from its own slow average'), 6, 'WLD', 'eurostat_nama_an6|eurostat_nasa_10_ki|eurostat_nama_pe', q('Our calculation, as construction_cut_homes_new: ' + r2(best.b[1]) + ' (standard error ' + r2(best.se[1]) + ') for all dwellings, over the ' + r3(1 - REN) + ' of them that are new homes, since repairs keep their own cut. Low and high: two standard errors, as for a 95% confidence interval'), 'low', q('The part that waits: whoever puts off a home builds it later, and a smaller stock wears out less. It fades as the slow average of income (construction_homes_wait_months) catches up. In the 16 western countries alone it is larger, ' + r2(west.b[1]) + ' for all dwellings with the long run ' + r2(west.b[0]) + ' (standard errors ' + r2(west.se[1]) + ', ' + r2(west.se[0]) + '): thirty years pin the long run down poorly.')],
  ['construction_homes_wait_months', 'household_income_change', 'homes_new_construction', 'months', best.years * 12, Math.min(...close) * 12, Math.max(...close) * 12, q('months in which the slow average of household income closes most of its gap to income'), 0, 'WLD', 'eurostat_nama_an6|eurostat_nasa_10_ki|eurostat_nama_pe', q('Our calculation, as construction_cut_homes_new: the speed of the slow average that fits best among 3 to 15 years; low and high are the speeds that fit within 1% as well'), 'low', q('How long people wait with building: after a fall of income the extra cut is gone after about ' + best.years + ' years. Data since 1995 only, so Sweden and Finland after 1990 are not in it.')],
  ['construction_cut_homes_renovation', 'household_income_change', 'homes_renovation_construction', 'elasticity', r2(renE.d), r2(renE.lo), r2(renE.hi), q('% change in repairs and improvements of homes per 1% change in real household income'), 6, 'WLD', 'eurostat_nama_an6|eurostat_nasa_10_ki|census_c30|ons_construction_output', q('Our calculation: ' + r2(RATIO) + ' times the cut of new homes (mean of the US and the UK, 2007-2012). Readings: ' + readings('homes_renovation')), 'low', q('Moves against household income. Repairs and improvements fall much less than new homes: a roof that leaks is mended, and those who cannot sell their home improve it. This is the part of building that holds up in a slump.')],
  ['construction_cut_business', 'gdp_change', 'business_construction', 'elasticity', r2(business.b), r2(business.b - 2 * business.se), r2(business.b + 2 * business.se), q('% change in building for businesses per 1% change in GDP'), 12, 'WLD', 'eurostat_nama_an6|eurostat_nama_a64_p5|eurostat_nama|census_c30|ons_construction_output', q('Our calculation: other buildings and structures less those of public administration, education and health, ' + slopeWords(business, 'gdp', '2007', '2012') + '. Readings: ' + readings('business')), 'medium', q('Moves against GDP, not against household income: firms build when they expect to sell more. It comes with a delay, as projects under way are finished.')],
  ['construction_cut_state', 'gdp_change', 'state_construction', 'elasticity', r2(stateEarly.b), r2(stateEarly.b - 2 * stateEarly.se), r2(stateEarly.b + 2 * stateEarly.se), q('% change in public building per 1% change in GDP, in the first two years of a slump'), 0, 'WLD', 'eurostat_nama_a64_p5|eurostat_nama_an6|eurostat_nama|census_c30|ons_construction_output', q('Our calculation: other buildings and structures of public administration, education and health, ' + slopeWords(stateEarly, 'gdp', '2007', '2009') + '. Readings: ' + readings('state') + '; US 2007-2009 ' + change(us07.state, usBuyers(2009).state)), 'low', q('Does not move with household income. In the first two years of the slump the state kept building or built more, to support jobs: in the middle country public building rose ' + pct(Math.exp(stateEarly.mid) - 1) + ' from 2007 to 2009. The slope is small and uncertain.')],
  ['construction_cut_state_late', 'gdp_change', 'state_construction', 'elasticity', r2(stateLate.b), r2(stateLate.b - 2 * stateLate.se), r2(stateLate.b + 2 * stateLate.se), q('% change in public building per 1% change in GDP, over five years of a slump'), 36, 'WLD', 'eurostat_nama_a64_p5|eurostat_nama_an6|eurostat_nama|eurostat_gov_10a_main', q('Our calculation: the same, ' + slopeWords(stateLate, 'gdp', '2007', '2012')), 'low', q('Later in a long slump the state builds less where it has to cut its budget: from 2010 on Greece, Ireland, Spain, Portugal and Croatia cut public building by a third or more. Where the state can still borrow, it need not. Applies where debts force cuts; the first two years follow construction_cut_state.')],
];

// Sources, methods
const sources = [
  ['census_c30', 'Construction spending (value of construction put in place), monthly, not seasonally adjusted: private (privtime) and public (pubtime) by type', 'U.S. Census Bureau', 'https://www.census.gov/construction/c30/historical_data.html', today, 'Public domain (U.S. federal government work)'],
  ['ons_construction_output', 'Output in the construction industry: Tables 2b (volume) and 4 (current prices) by sector, Great Britain', 'Office for National Statistics', 'https://www.ons.gov.uk/businessindustryandtrade/constructionindustry/datasets/outputintheconstructionindustry', today, 'quoted for figures, under the Open Government Licence v3.0'],
  ['carliner_1972', 'Carliner, Income elasticity of housing demand (Institute for Research on Poverty, Discussion Paper 144-72)', 'University of Wisconsin-Madison', 'https://www.irp.wisc.edu/publications/dps/pdfs/dp14472.pdf', today, 'quoted: short quotations for reference'],
  ['eurostat_nama_an6', 'Gross fixed capital formation by asset (nama_10_an6): dwellings and other buildings and structures, current prices and chain-linked volumes', 'Eurostat', EU + 'nama_10_an6', today, 'CC BY 4.0'],
  ['eurostat_nama_a64_p5', 'Capital formation by industry and asset (nama_10_a64_p5): dwellings and other buildings and structures, all industries and O, P, Q', 'Eurostat', EU + 'nama_10_a64_p5', today, 'CC BY 4.0'],
];
const methods = [
  ['m_construction_share', 'Who pays for building', `Builders work for four kinds of buyer: households that buy new homes, households that repair and improve the homes they have, businesses, and the state. Each buyer's share is its part of all building in a year.

United States
The Census Bureau's value of construction put in place, added up over the twelve months. New homes are new single-family and multifamily homes, and improvements are the rest of private residential building. It leaves out maintenance and small repairs.

United Kingdom
ONS construction output by sector, in current prices. It includes repair and maintenance.

Europe
Eurostat investment in dwellings and in other buildings and structures. The state is the part built for public administration, education and health. Only investment is counted, so repairs paid as running costs are missing.`, 'share = building for the buyer / all building', 'construction_share_by_buyer'],
  ['m_construction_share_split', 'Who pays for building, where the source does not split it', `Europe
Eurostat does not split investment in dwellings into new homes and improvements. The split of the United States and the United Kingdom is used, the mean of their shares: ${r3(REN)} of building on homes is repairs and improvements.

United Kingdom
ONS does not say who pays for infrastructure: roads, railways, water and power networks. Half goes to the state and half to business, since both build it.`, 'share of new homes = share of homes × (1 - s), s = mean share of improvements in the US and the UK', 'construction_share_by_buyer'],
  ['m_construction_share_fill', 'Who pays for building, for countries without a source', 'Where no source was read, each share is the median of the measured countries of the same income level, and the four are scaled to add up to 1. Measured are the United States, the United Kingdom and 33 European countries. Poorer countries take the upper-middle median, so they surely get too small a share for the state and too large a share for homes.', 'share = median over measured countries of the same income level / sum of the four medians', 'construction_share_by_buyer'],
];

// Write
const FH = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
const CH = 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value';
writeFileSync('data/facts/labour_building.csv', FH + '\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/labour_building.csv', CH + '\n' + checks.join('\n') + '\n');
writeFileSync('data/sources/labour_building.csv', 'source_id,title,publisher,url,accessed,licence\n' + sources.map((s) => s.map(q).join(',')).join('\n') + '\n');
writeFileSync('data/methods/labour_building.csv', 'method_id,title,explanation,formula,inputs\n' + methods.map((m) => m.map(q).join(',')).join('\n') + '\n');
writeFileSync('data/effects/labour_building.csv', 'effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note\n' + effects.map((e) => e.join(',')).join('\n') + '\n');
console.log('US', US_YEAR, measured.USA.shares, 'UK', UK_YEAR, measured.GBR.shares);
console.log('renovation share', renShare, 'ratio', ratio);
console.log('measured', Object.keys(measured).length, 'facts', facts.length);
for (const e of effects) {
  console.log(e.slice(0, 7).join(' '));
}
await save();
