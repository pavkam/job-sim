// Builds data/facts/society.csv, data/sources/society.csv, data/methods/society.csv and data/checks/society.csv
// from live public sources. Run: node scripts/data/society.ts
// Raw downloads go to data/raw/society/ (not in Git). Downloads are parsed as JSON, never executed.
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const UA = 'Mozilla/5.0 (compatible; research-client/1.0)';
const RAW = 'data/raw/society';
const today = new Date().toISOString().slice(0, 10);
const CHECKER = 'job-shock-research-3';

type Row = Record<string, string | number>;
interface Fact {
  iso3: string;
  indicator: string;
  category: string;
  value: number;
  unit: string;
  year: string;
  source_id: string;
  locator: string;
  quality: 'measured' | 'modelled' | 'estimated';
  method_id: string;
  note: string;
}

async function getJson(url: string, name: string): Promise<unknown> {
  let last: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(240_000) });
      if (!res.ok) {throw new Error(url + ' -> HTTP ' + String(res.status));}
      const text = await res.text();
      await writeFile(RAW + '/' + name + '.json', text);
      return JSON.parse(text) as unknown;
    } catch (error) {
      last = error;
    }
  }
  throw last instanceof Error ? last : new Error(String(last));
}

const q = (v: string | number): string => {
  const s = String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};
const csv = (header: string[], rows: Row[]): string =>
  [header.join(','), ...rows.map((r) => header.map((h) => q(r[h] ?? '')).join(','))].join('\n') + '\n';
const round = (v: number, d = 4): number => Number(v.toFixed(d));

// ---------- World Bank ----------
interface WbCountry { id: string; iso2Code: string; name: string; region: { value: string }; incomeLevel: { id: string } }
interface WbObs { countryiso3code: string; date: string; value: number | null }

interface CountryInfo { name: string; region: string; income: string }
const countryInfo = new Map<string, CountryInfo>();

async function wbCountries(): Promise<{ iso3: Set<string>; iso2to3: Map<string, string> }> {
  const j = (await getJson('https://api.worldbank.org/v2/country?format=json&per_page=400', 'wb_countries')) as [unknown, WbCountry[]];
  const iso3 = new Set<string>();
  const iso2to3 = new Map<string, string>();
  for (const c of j[1]) {
    iso2to3.set(c.iso2Code, c.id);
    if (c.region.value !== 'Aggregates') {
      countryInfo.set(c.id, { name: c.name, region: c.region.value, income: c.incomeLevel.id });
    }
    if (c.region.value !== 'Aggregates' || c.id === 'WLD') {iso3.add(c.id);}
  }
  return { iso3, iso2to3 };
}

async function wbLatest(code: string, keep: Set<string>): Promise<Map<string, { value: number; year: string }>> {
  const url = 'https://api.worldbank.org/v2/country/all/indicator/' + code + '?format=json&mrnev=1&per_page=20000';
  const j = (await getJson(url, 'wb_' + code)) as [unknown, WbObs[] | null];
  const out = new Map<string, { value: number; year: string }>();
  for (const o of j[1] ?? []) {
    if (o.value === null || !keep.has(o.countryiso3code)) {continue;}
    out.set(o.countryiso3code, { value: o.value, year: o.date });
  }
  return out;
}

// ---------- WHO GHO ----------
interface GhoObs { SpatialDim: string; SpatialDimType: string; TimeDim: number; Dim1: string | null; Dim2: string | null; NumericValue: number | null }
async function ghoBySexBoth(code: string): Promise<Map<string, Map<number, number>>> {
  const url = 'https://ghoapi.azureedge.net/api/' + code + "?$filter=Dim1%20eq%20'SEX_BTSX'";
  const j = (await getJson(url, 'who_' + code)) as { value: GhoObs[] };
  const out = new Map<string, Map<number, number>>();
  for (const o of j.value) {
    // Rows with another Dim2 are age groups; keep the all-ages row only.
    if (o.NumericValue === null || (o.Dim2 !== null && o.Dim2 !== 'AGEGROUP_YEARSALL')) {continue;}
    const key = o.SpatialDimType === 'GLOBAL' ? 'WLD' : o.SpatialDim;
    if (o.SpatialDimType !== 'COUNTRY' && o.SpatialDimType !== 'GLOBAL') {continue;}
    const m = out.get(key) ?? new Map<number, number>();
    m.set(o.TimeDim, o.NumericValue);
    out.set(key, m);
  }
  return out;
}

const facts: Fact[] = [];
const checks: Row[] = [];

function addWb(indicator: string, unit: string, data: Map<string, { value: number; year: string }>, source_id: string, code: string, quality: Fact['quality'], note: string): void {
  for (const [iso3, o] of data) {
    facts.push({ iso3, indicator, category: '', value: round(o.value, 3), unit, year: o.year, source_id, locator: 'World Bank WDI indicator ' + code, quality, method_id: '', note });
  }
}

function compare(indicator: string, data: Map<string, { value: number; year: string }>, second: Map<string, Map<number, number>>, second_source_id: string, check: 'second_source' | 'source_reread', tolerancePct: number, explain: string): void {
  for (const [iso3, o] of data) {
    const years = second.get(iso3);
    const y = Number(o.year);
    // Same year if the second source has it, else its nearest year within three years.
    let y2: number | undefined;
    for (const cand of years?.keys() ?? []) {if (Math.abs(cand - y) <= 3 && (y2 === undefined || Math.abs(cand - y) < Math.abs(y2 - y) || (Math.abs(cand - y) === Math.abs(y2 - y) && cand > y2))) {y2 = cand;}}
    const v2 = y2 === undefined ? undefined : years?.get(y2);
    if (v2 === undefined || y2 === undefined) {
      const latest = years ? Math.max(...years.keys()) : undefined;
      checks.push({ iso3, indicator, category: '', check, second_source_id, second_value: '', difference_pct: '', result: 'no_second_source', checked_by: CHECKER, checked_on: today, note: latest === undefined ? 'second source has no value for this country' : 'second source has no value within three years of ' + o.year + ', its latest year is ' + String(latest) });
      continue;
    }
    const diff = o.value === 0 ? (v2 === 0 ? 0 : 100) : ((v2 - o.value) / o.value) * 100;
    const agrees = Math.abs(diff) <= tolerancePct || Math.abs(v2 - o.value) < 0.15;
    const yearNote = y2 === y ? '' : ' Second source year ' + String(y2) + ', first ' + o.year + '.';
    const large = Math.abs(diff) > 50;
    const result = agrees ? 'agrees' : large ? 'differs_open' : 'differs_explained';
    const note = agrees ? 'within ' + String(tolerancePct) + '% (or 0.15 absolute).' + yearNote : large ? 'Gap over 50%, not resolved. ' + explain + yearNote : explain + yearNote;
    checks.push({ iso3, indicator, category: '', check, second_source_id, second_value: round(v2, 3), difference_pct: round(diff, 1), result, checked_by: CHECKER, checked_on: today, note });
  }
}

// ---------- job finding rate ----------
interface BlsSeries { seriesID: string; data: { year: string; period: string; value: string }[] }
async function usJobFinding(): Promise<{ value: number; year: string; months: number } | undefined> {
  const flows = (await getJson('https://api.bls.gov/publicAPI/v1/timeseries/data/LNS17100000', 'bls_LNS17100000')) as { Results?: { series: BlsSeries[] } };
  const stock = (await getJson('https://api.bls.gov/publicAPI/v1/timeseries/data/LNS13000000', 'bls_LNS13000000')) as { Results?: { series: BlsSeries[] } };
  if (!flows.Results?.series || !stock.Results?.series) {
    throw new Error('BLS answered without data');
  }
  const f = flows.Results.series[0]?.data ?? [];
  const s = new Map((stock.Results?.series[0]?.data ?? []).map((d) => [d.year + d.period, Number(d.value)]));
  const ratios: number[] = [];
  let year = '';
  for (const d of f.slice(0, 12)) {
    const m = Number(d.period.slice(1));
    const prev = m === 1 ? String(Number(d.year) - 1) + 'M12' : d.year + 'M' + String(m - 1).padStart(2, '0');
    const u = s.get(prev);
    if (!u) {continue;}
    ratios.push(Number(d.value) / u);
    if (!year) {year = d.year;}
  }
  if (ratios.length === 0) {return undefined;}
  return { value: ratios.reduce((a, b) => a + b, 0) / ratios.length, year, months: ratios.length };
}

interface JsonStat { id: string[]; size: number[]; value: Record<string, number>; dimension: Record<string, { category: { index: Record<string, number> } }> }
async function euJobFinding(iso2to3: Map<string, string>): Promise<Map<string, { value: number; quarterly: number; year: string; quarters: number }>> {
  const j = (await getJson('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsi_long_q?format=JSON&lang=EN&unit=PC_UNE&s_adj=SA&wstatus=UNE_EMP&sex=T&sinceTimePeriod=2025-Q1', 'eurostat_lfsi_long_q')) as JsonStat;
  const geoIdx = j.dimension.geo?.category.index ?? {};
  const timeIdx = j.dimension.time?.category.index ?? {};
  const times = Object.entries(timeIdx).sort((a, b) => a[1] - b[1]).map(([t]) => t);
  const strides = j.size.map((_, i) => j.size.slice(i + 1).reduce((a, b) => a * b, 1));
  const gi = j.id.indexOf('geo');
  const ti = j.id.indexOf('time');
  const out = new Map<string, { value: number; quarterly: number; year: string; quarters: number }>();
  for (const [geo, g] of Object.entries(geoIdx)) {
    const iso3 = geo === 'EL' ? 'GRC' : geo === 'UK' ? 'GBR' : iso2to3.get(geo);
    if (!iso3) {continue;}
    const vals: { t: string; v: number }[] = [];
    for (const t of times) {
      const idx = g * (strides[gi] ?? 1) + (timeIdx[t] ?? 0) * (strides[ti] ?? 1);
      const v = j.value[String(idx)];
      if (v !== undefined) {vals.push({ t, v });}
    }
    const last4 = vals.slice(-4);
    if (last4.length === 0) {continue;}
    const qAvg = last4.reduce((a, b) => a + b.v, 0) / last4.length / 100;
    out.set(iso3, { quarterly: qAvg, value: 1 - Math.pow(1 - qAvg, 1 / 3), year: (last4[last4.length - 1]?.t ?? '').slice(0, 4), quarters: last4.length });
  }
  return out;
}


// ---------- UNODC prisons ----------
// The UNODC data portal CSV names countries in words; match them to World Bank names, with aliases where they differ.
const NAME_ALIASES: Record<string, string> = {
  'united states of america': 'USA', 'united kingdom (england and wales)': 'GBR', 'russian federation': 'RUS', 'iran (islamic republic of)': 'IRN',
  'republic of korea': 'KOR', "democratic people's republic of korea": 'PRK', 'viet nam': 'VNM', 'türkiye': 'TUR', 'turkiye': 'TUR', 'bolivia (plurinational state of)': 'BOL',
  'venezuela (bolivarian republic of)': 'VEN', 'united republic of tanzania': 'TZA', 'republic of moldova': 'MDA', 'czechia': 'CZE', 'slovakia': 'SVK',
  'egypt': 'EGY', "lao people's democratic republic": 'LAO', 'syrian arab republic': 'SYR', 'china, hong kong special administrative region': 'HKG',
  'china, macao special administrative region': 'MAC', 'state of palestine': 'PSE', 'kyrgyzstan': 'KGZ', 'yemen': 'YEM', 'gambia': 'GMB', 'bahamas': 'BHS',
  "côte d'ivoire": 'CIV', 'cote d\'ivoire': 'CIV', 'congo': 'COG', 'democratic republic of the congo': 'COD', 'micronesia (federated states of)': 'FSM',
  'saint kitts and nevis': 'KNA', 'saint lucia': 'LCA', 'saint vincent and the grenadines': 'VCT', 'curaçao': 'CUW', 'curacao': 'CUW', 'kosovo under unscr 1244': 'XKX',
  'netherlands (kingdom of the)': 'NLD', 'north macedonia': 'MKD', 'brunei darussalam': 'BRN', 'cabo verde': 'CPV', 'eswatini': 'SWZ', 'somalia': 'SOM',
  'sint maarten (dutch part)': 'SXM',
  'côte d’ivoire': 'CIV',
  'puerto rico': 'PRI',
  nauru: 'NRU', 'saint martin (french part)': 'MAF', 'united states virgin islands': 'VIR', 'british virgin islands': 'VGB',
};
function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let f = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) {
      if (ch === '"' && line[i + 1] === '"') { f += '"'; i++; } else if (ch === '"') { inQ = false; } else { f += ch; }
    } else if (ch === '"') { inQ = true; } else if (ch === ',') { out.push(f); f = ''; } else { f += ch; }
  }
  out.push(f);
  return out;
}
async function getText(url: string, name: string): Promise<string> {
  let res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(240_000) });
  for (let attempt = 1; attempt < 3 && res.status >= 500; attempt++) {
    await new Promise((done) => setTimeout(done, 5000 * attempt));
    res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(240_000) });
  }
  if ((res.status === 429 || res.status >= 500) && url.includes('sdmx.oecd.org')) {
    // The OECD limits requests per hour and is sometimes down; its data change a few times a year, so the last download is read again.
    console.log('OECD answered ' + String(res.status) + ', reading the last download of', name);
    return readFile(RAW + '/' + name, 'utf8');
  }
  if (!res.ok) {
    throw new Error(url + ' -> HTTP ' + String(res.status));
  }
  const text = await res.text();
  // A site under maintenance answers 200 with a web page; stop rather than drop its rows.
  if (!name.endsWith('.html') && /^\uFEFF?\s*</.test(text)) {
    throw new Error(url + ' answered with a web page instead of data, try again later');
  }
  await writeFile(RAW + '/' + name, text);
  return text;
}
// The UN counts the three prison systems of the United Kingdom apart. The largest stands for the country, and its note says so.
const PRISON_NOTE: Record<string, string> = { GBR: '. England and Wales only: the UN counts Scotland and Northern Ireland apart' };
// Published rates that can't be right are gaps, with the reason in the note of the estimate.
const PRISON_NOT_USED: Record<string, (rate: number, year: string) => string> = {
  MAF: (rate, year) => 'The UN file gives ' + Math.round(rate).toLocaleString('en-US') + ' per 100,000 for ' + year + ', one person in ' + String(Math.round(100_000 / rate)) + ' and more than twice the next highest country. That is not believable, so it is not used.',
};
/** Older figures say too little about today. */
const PRISON_FROM = 2015;
async function unodcPrison(): Promise<{ data: Map<string, { value: number; year: string }>; unmatched: string[] }> {
  const url = 'https://data.unodc.org/datareport/prison-held?submitted=1&unitofmeasurement%5B0%5D=Rate%20per%20100%2C000%20population&year_start=2000&year_end=2025&limit=100000&download=csv';
  const text = (await getText(url, 'unodc_prison_rate_since_2000.csv')).replace(/^\uFEFF/, '');
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const header = parseCsvLine(lines[0] ?? '');
  const byName = new Map<string, string>();
  for (const [iso, c] of countryInfo) { byName.set(c.name.toLowerCase(), iso); }
  const data = new Map<string, { value: number; year: string }>();
  const unmatched: string[] = [];
  for (const line of lines.slice(1)) {
    const r = parseCsvLine(line);
    if (r[1] !== 'Persons held' || r[2] !== 'Total' || r[3] !== 'Total' || r[4] !== 'Total' || r[5] !== 'Total') { continue; }
    const name = (r[0] ?? '').toLowerCase();
    const iso = NAME_ALIASES[name] ?? byName.get(name);
    if (!iso) { unmatched.push(r[0] ?? ''); continue; }
    for (let k = header.length - 1; k >= 7; k--) {
      const v = r[k];
      if (v === undefined || v === '') { continue; }
      const year = header[k] ?? '';
      if (Number(year) >= PRISON_FROM) { data.set(iso, { value: Number(v), year }); }
      else { whyGap.set('prison_population ' + iso, 'The UN has no figure for this country since ' + String(PRISON_FROM) + '; its newest is of ' + year + ' and too old to use.'); }
      break;
    }
  }
  return { data, unmatched };
}

// ---------- Eurostat recorded theft, burglary and robbery ----------
async function euTheft(iso2to3: Map<string, string>): Promise<Map<string, { value: number; year: string }>> {
  const j = (await getJson('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/crim_off_cat?format=JSON&lang=EN&unit=P_HTHAB&iccs=ICCS0502&iccs=ICCS0501&iccs=ICCS0401&sinceTimePeriod=2018', 'eurostat_crim_off_cat')) as JsonStat;
  const geoIdx = j.dimension.geo?.category.index ?? {};
  const timeIdx = j.dimension.time?.category.index ?? {};
  const iccsIdx = j.dimension.iccs?.category.index ?? {};
  const times = Object.entries(timeIdx).sort((a, b) => b[1] - a[1]).map(([t]) => t);
  const strides = j.size.map((_, i) => j.size.slice(i + 1).reduce((a, b) => a * b, 1));
  const at = (dim: string): number => strides[j.id.indexOf(dim)] ?? 1;
  const out = new Map<string, { value: number; year: string }>();
  for (const [geo, g] of Object.entries(geoIdx)) {
    const iso3 = geo === 'EL' ? 'GRC' : geo === 'UK' ? 'GBR' : iso2to3.get(geo);
    if (!iso3) { continue; }
    for (const t of times) {
      let sum = 0;
      let all = true;
      for (const code of ['ICCS0502', 'ICCS0501', 'ICCS0401']) {
        const v = j.value[String(g * at('geo') + (timeIdx[t] ?? 0) * at('time') + (iccsIdx[code] ?? 0) * at('iccs'))];
        if (v === undefined) { all = false; break; }
        sum += v;
      }
      if (all) { out.set(iso3, { value: sum, year: t }); break; }
    }
  }
  return out;
}

// ---------- OECD Trust Survey ----------
async function oecdTrust(): Promise<Map<string, { value: number; year: string }>> {
  const text = await getText('https://sdmx.oecd.org/public/rest/data/OECD.GOV.GIP,DSD_GOV_INT@DF_GOV_TDG_2025,/all?dimensionAtObservation=AllDimensions&format=csvfilewithlabels', 'oecd_gov_tdg_2025.csv');
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const h = parseCsvLine(lines[0] ?? '');
  const col = (name: string): number => h.indexOf(name);
  const out = new Map<string, { value: number; year: string }>();
  for (const line of lines.slice(1)) {
    const r = parseCsvLine(line);
    if (r[col('MEASURE')] !== 'TRUST_NG' || r[col('SCALE')] !== 'HMH') { continue; }
    const iso = r[col('REF_AREA')] ?? '';
    const year = r[col('TIME_PERIOD')] ?? '';
    const v = Number(r[col('OBS_VALUE')]);
    const prev = out.get(iso);
    if (iso.length === 3 && Number.isFinite(v) && (!prev || year > prev.year)) { out.set(iso, { value: v / 100, year }); }
  }
  return out;
}

// ---------- World Prison Brief (second source for prisons) ----------
async function worldPrisonBrief(): Promise<Map<string, number>> {
  const html = await getText('https://www.prisonstudies.org/highest-to-lowest/prison_population_rate?field_region_taxonomy_tid=All', 'wpb_prison_rate.html');
  const byName = new Map<string, string>();
  for (const [iso, c] of countryInfo) { byName.set(c.name.toLowerCase(), iso); }
  const extra: Record<string, string> = { 'united kingdom: england & wales': 'GBR', 'russian federation': 'RUS', 'korea (republic of)': 'KOR', 'iran': 'IRN', 'turkey': 'TUR', 'türkiye': 'TUR', 'egypt': 'EGY', 'vietnam': 'VNM', 'czech republic': 'CZE', 'slovakia': 'SVK', 'kyrgyzstan': 'KGZ', 'venezuela': 'VEN', 'bolivia': 'BOL', 'tanzania': 'TZA', 'moldova (republic of)': 'MDA', 'laos': 'LAO', 'syria': 'SYR', 'congo (republic of)': 'COG', 'democratic republic of congo': 'COD', "cote d'ivoire": 'CIV', 'gambia': 'GMB', 'bahamas': 'BHS', 'macedonia (north)': 'MKD', 'north macedonia': 'MKD', 'yemen': 'YEM', 'hong kong (china)': 'HKG', 'macau (china)': 'MAC', 'taiwan': 'TWN', 'brunei darussalam': 'BRN', 'cape verde (cabo verde)': 'CPV', 'eswatini': 'SWZ', 'puerto rico (usa)': 'PRI', 'micronesia, federated states of': 'FSM' };
  const out = new Map<string, number>();
  const parts = html.split('<span class="country-name">').slice(1);
  for (const part of parts) {
    const name = (/>([^<]+)<\/a>/.exec(part)?.[1] ?? '').replace(/&amp;/g, '&').replace(/&#039;/g, "'").trim().toLowerCase();
    const rate = /Prison population rate[^<]*<\/dt>\s*<dd[^>]*>([^<]*)</.exec(part)?.[1]?.replace(/[^0-9.]/g, '');
    const iso = extra[name] ?? byName.get(name) ?? NAME_ALIASES[name];
    if (iso && rate) { out.set(iso, Number(rate)); }
  }
  return out;
}

// ---------- Pew religious composition ----------
const PEW_COLS: [string, string][] = [['Christians', 'christian'], ['Muslims', 'muslim'], ['Unaffiliated', 'unaffiliated'], ['Buddhists', 'buddhist'], ['Hindus', 'hindu'], ['Jews', 'jewish'], ['Other religions', 'other']];
async function pewReligion(): Promise<{ data: Map<string, Map<string, number>>; unmatched: string[] }> {
  const html = await getText('https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/', 'pew_religious_composition.html');
  const byName = new Map<string, string>();
  for (const [iso, c] of countryInfo) { byName.set(c.name.toLowerCase(), iso); }
  const extra: Record<string, string> = { 'united states': 'USA', 'united kingdom': 'GBR', russia: 'RUS', 'south korea': 'KOR', 'north korea': 'PRK', iran: 'IRN', egypt: 'EGY', vietnam: 'VNM', laos: 'LAO', syria: 'SYR', venezuela: 'VEN', yemen: 'YEM', 'republic of the congo': 'COG', 'democratic republic of the congo': 'COD', 'congo, republic': 'COG', 'congo, democratic republic': 'COD', somalia: 'SOM', 'east timor': 'TLS', macao: 'MAC', 'micronesia, federated states': 'FSM', 'ivory coast': 'CIV', gambia: 'GMB', bahamas: 'BHS', kyrgyzstan: 'KGZ', slovakia: 'SVK', czechia: 'CZE', 'czech republic': 'CZE', moldova: 'MDA', 'north macedonia': 'MKD', macedonia: 'MKD', turkey: 'TUR', 'hong kong': 'HKG', macau: 'MAC', taiwan: 'TWN', brunei: 'BRN', 'cape verde': 'CPV', eswatini: 'SWZ', swaziland: 'SWZ', micronesia: 'FSM', 'st. kitts and nevis': 'KNA', 'st. lucia': 'LCA', 'st. vincent and the grenadines': 'VCT', 'u.s. virgin islands': 'VIR', 'british virgin islands': 'VGB', 'palestinian territories': 'PSE', kosovo: 'XKX', 'puerto rico': 'PRI', curacao: 'CUW', 'sint maarten': 'SXM', 'st. martin': 'MAF' };
  const data = new Map<string, Map<string, number>>();
  const unmatched: string[] = [];
  for (const m of html.matchAll(/\{"Region":"[^"]*","Country":"([^"]+)","Year":"2020","isRegion":"false","Total":"100"[^}]*\}/g)) {
    const obj = JSON.parse(m[0]) as Record<string, string>;
    const name = (m[1] ?? '').toLowerCase();
    const iso = extra[name] ?? byName.get(name);
    if (!iso) { unmatched.push(m[1] ?? ''); continue; }
    const shares = new Map<string, number>();
    for (const [col, id] of PEW_COLS) { shares.set(id, Number(obj[col] ?? 'NaN') / 100); }
    data.set(iso, shares);
  }
  return { data, unmatched };
}

// ---------- police officers, Eurostat ----------
async function euPolice(iso2to3: Map<string, string>): Promise<Map<string, { value: number; year: string }>> {
  const j = (await getJson('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/crim_just_job?format=JSON&lang=EN&isco08=OC5412&sex=T&unit=P_HTHAB', 'eurostat_crim_just_job')) as JsonStat;
  const geoIdx = j.dimension.geo?.category.index ?? {};
  const timeIdx = j.dimension.time?.category.index ?? {};
  const strides = j.size.map((_, i) => j.size.slice(i + 1).reduce((a, b) => a * b, 1));
  const at = (dim: string): number => strides[j.id.indexOf(dim)] ?? 1;
  const out = new Map<string, { value: number; year: string }>();
  for (const [geo, g] of Object.entries(geoIdx)) {
    const iso = geo === 'EL' ? 'GRC' : geo === 'UK' ? 'GBR' : iso2to3.get(geo);
    if (!iso) { continue; }
    for (const [t, ti] of Object.entries(timeIdx)) {
      const v = j.value[String(g * at('geo') + ti * at('time'))];
      const prev = out.get(iso);
      if (v !== undefined && (!prev || t > prev.year)) { out.set(iso, { value: v, year: t }); }
    }
  }
  return out;
}

// ---------- months a household can live on savings ----------
/** Median of a distribution over bins [lo, hi): interpolated inside the bin that holds the middle. */
function binMedian(bins: [number, number, number][]): number {
  const total = bins.reduce((a, [, , s]) => a + s, 0);
  let cum = 0;
  for (const [lo, hi, s] of bins) {
    if (cum + s >= total / 2) { return lo + (hi - lo) * ((total / 2 - cum) / s); }
    cum += s;
  }
  return bins[bins.length - 1]![1];
}
async function findexMonths(): Promise<Map<string, { value: number; year: string; parts: number[] }>> {
  const ids = ['fin24ba', 'fin24bb', 'fin24bc', 'fin24bd'];
  const by = new Map<string, { year: string; parts: number[] }>();
  for (const [k, id] of ids.entries()) {
    const j = (await getJson('https://api.worldbank.org/v2/country/all/indicator/' + id + '?source=28&format=json&per_page=20000&mrnev=1', 'wb_findex_' + id)) as [unknown, WbObs[] | null];
    for (const o of j[1] ?? []) {
      if (o.value === null || !/^[A-Z]{3}$/.test(o.countryiso3code)) { continue; }
      const e = by.get(o.countryiso3code) ?? { year: o.date, parts: [NaN, NaN, NaN, NaN] };
      e.parts[k] = o.value;
      by.set(o.countryiso3code, e);
    }
  }
  const out = new Map<string, { value: number; year: string; parts: number[] }>();
  for (const [iso, e] of by) {
    if (e.parts.some((p) => !Number.isFinite(p))) { continue; }
    const [a, b, c, d] = e.parts as [number, number, number, number];
    // Less than two weeks, about one month, about two months, more than two months (read as up to four).
    out.set(iso, { value: binMedian([[0, 0.5, a], [0.5, 1.5, b], [1.5, 2.5, c], [2.5, 4, d]]), year: e.year, parts: e.parts });
  }
  return out;
}
async function oecdLiquid(): Promise<Map<string, { value: number; year: string; below3: number; below6: number }>> {
  // The OECD answers HTTP 500 to quick repeated requests; then the last download is read again.
  const text = await (getText('https://sdmx.oecd.org/public/rest/data/OECD.WISE.INE,DSD_WEALTH@DF_WEALTH,/..SH_LFA_B...?dimensionAtObservation=AllDimensions&format=csvfilewithlabels', 'oecd_wealth.csv')).catch(async (error: unknown) => {
    console.log('OECD wealth not reachable, reading the last download:', String(error));
    return readFile(RAW + '/oecd_wealth.csv', 'utf8');
  });
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const h = parseCsvLine(lines[0] ?? '');
  const col = (n: string): number => h.indexOf(n);
  const rows = new Map<string, Map<string, { p25?: number; p50?: number }>>();
  for (const line of lines.slice(1)) {
    const r = parseCsvLine(line);
    if (r[col('MEASURE')] !== 'SH_LFA_B' || r[col('OBS_VALUE')] === '') { continue; }
    const iso = r[col('REF_AREA')] ?? '';
    const y = r[col('TIME_PERIOD')] ?? '';
    const per = rows.get(iso) ?? new Map<string, { p25?: number; p50?: number }>();
    const e = per.get(y) ?? {};
    if (r[col('THRESHOLD')] === 'PL_25') { e.p25 = Number(r[col('OBS_VALUE')]); }
    if (r[col('THRESHOLD')] === 'PL_50') { e.p50 = Number(r[col('OBS_VALUE')]); }
    per.set(y, e);
    rows.set(iso, per);
  }
  const out = new Map<string, { value: number; year: string; below3: number; below6: number }>();
  for (const [iso, per] of rows) {
    const years = [...per].filter(([, e]) => e.p25 !== undefined && e.p50 !== undefined).sort((x, y) => y[0].localeCompare(x[0]));
    const [year, e] = years[0] ?? [];
    if (year === undefined || e?.p25 === undefined || e.p50 === undefined) { continue; }
    // Shares below 3 and 6 months of poverty-line income; the poverty line is half the median income,
    // so a month at the poverty line is half a month of typical spending.
    const atLine = binMedian([[0, 3, e.p25], [3, 6, e.p50 - e.p25], [6, 12, 100 - e.p50]]);
    out.set(iso, { value: atLine / 2, year, below3: e.p25, below6: e.p50 });
  }
  return out;
}

// ---------- banks, offices, crime against firms, insured theft ----------
// Transcribed from the EBA Risk Dashboard Q3 2026, Statistical Annex (pdftotext of the PDF, Sep-26 column):
// T23_1 NPL ratio of all loans and T23_3 of mortgages (%), T21_2 households, T21_4 firms and T21_6 commercial real estate (bn EUR).
const EBA_Q3_2026: Record<string, { eurostat: string; nplTotal: number; nplMortgage: number; households: number; firms: number; cre: number }> = {
  AUT: { eurostat: 'AT', nplTotal: 2.2, nplMortgage: 1.1, households: 255.2, firms: 266.6, cre: 86.4 },
  BEL: { eurostat: 'BE', nplTotal: 1.4, nplMortgage: 0.6, households: 354, firms: 276.4, cre: 98.3 },
  BGR: { eurostat: 'BG', nplTotal: 1.7, nplMortgage: 0.5, households: 24.2, firms: 18.6, cre: 9.9 },
  CYP: { eurostat: 'CY', nplTotal: 0.7, nplMortgage: 1.5, households: 9.3, firms: 10.7, cre: 6.5 },
  CZE: { eurostat: 'CZ', nplTotal: 0.9, nplMortgage: 0.6, households: 80.6, firms: 49, cre: 22.2 },
  DEU: { eurostat: 'DE', nplTotal: 1.6, nplMortgage: 1.1, households: 600.2, firms: 934.4, cre: 258.4 },
  DNK: { eurostat: 'DK', nplTotal: 1.1, nplMortgage: 1.3, households: 62.6, firms: 107.3, cre: 23 },
  EST: { eurostat: 'EE', nplTotal: 0.8, nplMortgage: 0.7, households: 20.3, firms: 16.3, cre: 10.7 },
  ESP: { eurostat: 'ES', nplTotal: 2.4, nplMortgage: 1.8, households: 1303.7, firms: 951.4, cre: 126.3 },
  FIN: { eurostat: 'FI', nplTotal: 1, nplMortgage: 0.9, households: 224.6, firms: 190.8, cre: 39.9 },
  FRA: { eurostat: 'FR', nplTotal: 2.2, nplMortgage: 1.8, households: 2140.1, firms: 2055.9, cre: 344.3 },
  GRC: { eurostat: 'EL', nplTotal: 2.6, nplMortgage: 7.4, households: 49.3, firms: 116.5, cre: 27 },
  HRV: { eurostat: 'HR', nplTotal: 1.9, nplMortgage: 1.2, households: 22.4, firms: 17.1, cre: 7.1 },
  HUN: { eurostat: 'HU', nplTotal: 2.5, nplMortgage: 1.4, households: 49.7, firms: 42.3, cre: 15.6 },
  IRL: { eurostat: 'IE', nplTotal: 1.1, nplMortgage: 1.4, households: 127.8, firms: 75.6, cre: 15.3 },
  ISL: { eurostat: 'IS', nplTotal: 1.9, nplMortgage: 0.9, households: 16.7, firms: 17.2, cre: 7.9 },
  ITA: { eurostat: 'IT', nplTotal: 2, nplMortgage: 1.1, households: 617.6, firms: 665.1, cre: 120.8 },
  LIE: { eurostat: 'LI', nplTotal: 0.4, nplMortgage: 0.6, households: 26.2, firms: 10.9, cre: 3 },
  LTU: { eurostat: 'LT', nplTotal: 0.5, nplMortgage: 0.6, households: 13.1, firms: 7.1, cre: 4.6 },
  LUX: { eurostat: 'LU', nplTotal: 1.8, nplMortgage: 1.6, households: 46.6, firms: 58.5, cre: 9.6 },
  LVA: { eurostat: 'LV', nplTotal: 0.7, nplMortgage: 0.4, households: 19.1, firms: 14.8, cre: 8.8 },
  MLT: { eurostat: 'MT', nplTotal: 1.1, nplMortgage: 0.8, households: 10, firms: 4.3, cre: 2.3 },
  NLD: { eurostat: 'NL', nplTotal: 1.4, nplMortgage: 0.9, households: 916.3, firms: 656.5, cre: 190.1 },
  NOR: { eurostat: 'NO', nplTotal: 0.8, nplMortgage: 0.3, households: 170.3, firms: 121.9, cre: 40 },
  POL: { eurostat: 'PL', nplTotal: 3.5, nplMortgage: 1.2, households: 89.7, firms: 66.8, cre: 20 },
  PRT: { eurostat: 'PT', nplTotal: 1.8, nplMortgage: 0.8, households: 123.7, firms: 56.8, cre: 11.1 },
  ROU: { eurostat: 'RO', nplTotal: 3.4, nplMortgage: 1.7, households: 30.6, firms: 33.4, cre: 12.7 },
  SWE: { eurostat: 'SE', nplTotal: 0.3, nplMortgage: 0.2, households: 361, firms: 287.8, cre: 81.4 },
  SVN: { eurostat: 'SI', nplTotal: 2.1, nplMortgage: 0.9, households: 18.7, firms: 15.1, cre: 5.8 },
  SVK: { eurostat: 'SK', nplTotal: 1.9, nplMortgage: 1.2, households: 38.1, firms: 19.9, cre: 8.4 },
};
// Transcribed from the Sensormatic Global Shrink Index (IHL/Sensormatic, 2017-2018), Figure 2.3, shrink as % of sales and value in USD bn.
const SHRINK_2017: Record<string, { pctOfSales: number; usdBn: number }> = {
  ITA: { pctOfSales: 2.32, usdBn: 2.73 },
  IND: { pctOfSales: 2.13, usdBn: 0.52 },
  FRA: { pctOfSales: 2.06, usdBn: 7.3 },
  KOR: { pctOfSales: 2.04, usdBn: 1.56 },
  BRA: { pctOfSales: 1.99, usdBn: 2.34 },
  ESP: { pctOfSales: 1.99, usdBn: 2.77 },
  CHN: { pctOfSales: 1.96, usdBn: 13.52 },
  GBR: { pctOfSales: 1.88, usdBn: 7.45 },
  USA: { pctOfSales: 1.85, usdBn: 42.49 },
  RUS: { pctOfSales: 1.81, usdBn: 2.52 },
  MEX: { pctOfSales: 1.59, usdBn: 1.62 },
  AUS: { pctOfSales: 1.47, usdBn: 2.24 },
  JPN: { pctOfSales: 1.44, usdBn: 6.2 },
  DEU: { pctOfSales: 1.43, usdBn: 6.28 },
};
async function eurostatGdp(year: string): Promise<Map<string, number>> {
  const geos = Object.values(EBA_Q3_2026).map((e) => 'geo=' + e.eurostat).join('&');
  const j = (await getJson('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_gdp?unit=CP_MEUR&na_item=B1GQ&time=' + year + '&' + geos, 'eurostat_gdp_' + year)) as { value: Record<string, number>; dimension: { geo: { category: { index: Record<string, number> } } } };
  const out = new Map<string, number>();
  for (const [geo, i] of Object.entries(j.dimension.geo.category.index)) {
    const v = j.value[String(i)];
    if (v !== undefined) { out.set(geo, v); }
  }
  return out;
}
async function banksOfficesCrime(): Promise<void> {
  const keep = new Set(countryInfo.keys());
  const npl = await wbLatest('FB.AST.NPER.ZS', keep);
  const credit = await wbLatest('FD.AST.PRVT.GD.ZS', keep);
  const gdp25 = await eurostatGdp('2025');
  const gdp24 = await eurostatGdp('2024');
  const gdp17 = (await getJson('https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.CD?format=json&date=2017&per_page=400', 'wb_gdp_2017')) as [unknown, WbObs[] | null];
  const usd17 = new Map((gdp17[1] ?? []).filter((o) => o.value !== null).map((o) => [o.countryiso3code, o.value ?? 0]));
  const chk = (iso: string, indicator: string, check: string, result: string, note: string, second = '', secondValue = '', diff = ''): void => {
    checks.push({ iso3: iso, indicator, category: '', check, second_source_id: second, second_value: secondValue, difference_pct: diff, result, checked_by: CHECKER, checked_on: today, note });
  };

  // Mortgages in arrears: measured by the EBA for 30 European countries; elsewhere the bank-wide bad-loan ratio times the European median ratio of the two.
  const ratios = Object.values(EBA_Q3_2026).map((e) => e.nplMortgage / e.nplTotal);
  const mortgageToAll = median(ratios) ?? 1;
  for (const [iso, e] of Object.entries(EBA_Q3_2026)) {
    if (!keep.has(iso)) { continue; }
    facts.push({ iso3: iso, indicator: 'mortgage_default_rate', category: '', value: round(e.nplMortgage / 100, 4), unit: 'share', year: '2026', source_id: 'eba_risk_dashboard', locator: 'EBA Risk Dashboard Q3 2026, Statistical Annex T23_3 (NPL ratio, households, of which mortgages), Sep-26', quality: 'measured', method_id: '', note: 'Non-performing mortgages (90 days or more overdue, or unlikely to be paid) as a share of all mortgages, at the largest banks reporting to the EBA' });
    chk(iso, 'mortgage_default_rate', 'range', e.nplMortgage >= 0 && e.nplMortgage <= 20 ? 'agrees' : 'differs_open', 'between 0 and 20%; no second source read for single countries');
  }
  for (const [iso, o] of npl) {
    if (iso in EBA_Q3_2026) { continue; }
    facts.push({ iso3: iso, indicator: 'mortgage_default_rate', category: '', value: round((o.value / 100) * mortgageToAll, 4), unit: 'share', year: o.year, source_id: 'wb_wdi_2', locator: 'World Bank WDI FB.AST.NPER.ZS (' + o.value.toFixed(1) + '%) times ' + mortgageToAll.toFixed(2), quality: 'estimated', method_id: 'mortgage_npl_from_bank_npl', note: 'No published mortgage figure here: the share of all bank loans gone bad, scaled by how mortgages compare with all loans in Europe' });
    chk(iso, 'mortgage_default_rate', 'range', o.value >= 0 && o.value <= 60 ? 'agrees' : 'differs_open', 'bank-wide bad-loan ratio between 0 and 60%; no second source');
  }

  // Loans on commercial property: EBA volumes over GDP in Europe; elsewhere bank credit to the private sector times the European median share of commercial property in it.
  const creShares = Object.values(EBA_Q3_2026).map((e) => e.cre / (e.households + e.firms));
  const creShare = median(creShares) ?? 0;
  for (const [iso, e] of Object.entries(EBA_Q3_2026)) {
    const g = gdp25.get(e.eurostat) ?? gdp24.get(e.eurostat);
    if (!keep.has(iso) || g === undefined) { continue; }
    const v = (e.cre * 1000) / g;
    facts.push({ iso3: iso, indicator: 'office_loans', category: '', value: round(v, 4), unit: 'share_of_gdp', year: '2026', source_id: 'eba_risk_dashboard', locator: 'EBA Risk Dashboard Q3 2026, T21_6 (commercial real estate loans, ' + String(e.cre) + ' bn EUR, Sep-26) / Eurostat nama_10_gdp B1GQ CP_MEUR (' + String(Math.round(g)) + ' m EUR)', quality: 'estimated', method_id: 'office_loans_eba', note: 'Loans on offices, shops and other commercial property by the banks of this country, including what they lend abroad' });
    chk(iso, 'office_loans', 'range', v > 0 && v < 1 ? 'agrees' : 'differs_explained', v > 0 && v < 1 ? 'between 0 and 100% of GDP' : 'above 100% of GDP: a financial centre whose banks lend mostly abroad');
  }
  for (const [iso, o] of credit) {
    if (facts.some((f) => f.iso3 === iso && f.indicator === 'office_loans')) { continue; }
    if (o.value >= 300) {
      // FD.AST.PRVT.GD.ZS sometimes holds artefacts of a collapse (Syria 2011: 2074%); such a country is filled from similar countries instead.
      chk(iso, 'office_loans', 'range', 'differs_explained', 'bank credit of ' + o.value.toFixed(0) + '% of GDP (' + o.year + ') is not plausible, a World Bank artefact; filled from similar countries instead');
      continue;
    }
    facts.push({ iso3: iso, indicator: 'office_loans', category: '', value: round((o.value / 100) * creShare, 4), unit: 'share_of_gdp', year: o.year, source_id: 'wb_wdi_2', locator: 'World Bank WDI FD.AST.PRVT.GD.ZS (' + o.value.toFixed(1) + '% of GDP) times ' + creShare.toFixed(3), quality: 'estimated', method_id: 'office_loans_from_bank_credit', note: 'No published figure here: bank lending to companies and households, times the share of commercial property in it at European banks' });
    chk(iso, 'office_loans', 'range', o.value > 0 && o.value < 300 ? 'agrees' : 'differs_open', 'bank credit between 0 and 300% of GDP; no second source');
  }

  // Empty offices: the United States from JLL; Europe from the Savills European average.
  facts.push({ iso3: 'USA', indicator: 'office_vacancy', category: '', value: 0.225, unit: 'share', year: '2025', source_id: 'allwork_jll_2025', locator: 'Allwork.Space, 20 October 2025, quoting JLL: national office vacancy 22.5% in Q3 2025', quality: 'measured', method_id: '', note: 'A property adviser\'s market survey, not official statistics; advisers count differently' });
  chk('USA', 'office_vacancy', 'second_source', 'differs_explained', 'Moody\'s national figure for Q2 2025, a quarter earlier and with its own count of buildings', 'credaily_moodys_2025', '0.206', String(Math.round(((0.225 - 0.206) / 0.206) * 1000) / 10));
  const europe = ['AUT', 'BEL', 'BGR', 'HRV', 'CYP', 'CZE', 'DNK', 'EST', 'FIN', 'FRA', 'DEU', 'GRC', 'HUN', 'IRL', 'ITA', 'LVA', 'LTU', 'LUX', 'MLT', 'NLD', 'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'ESP', 'SWE', 'GBR', 'NOR', 'CHE'];
  for (const iso of europe) {
    if (!keep.has(iso)) { continue; }
    facts.push({ iso3: iso, indicator: 'office_vacancy', category: '', value: 0.093, unit: 'share', year: '2025', source_id: 'savills_europe_office_q3_2025', locator: 'Savills, European Office Occupational Spotlight Q3 2025, p. 2: average European office vacancy 9.3%', quality: 'estimated', method_id: 'office_vacancy_regional', note: 'The European average of the large office cities Savills follows, given to each European country; single cities range from under 3% to 17.5% (Dublin)' });
    chk(iso, 'office_vacancy', 'source_reread', 'no_second_source', 'European average re-read on the Savills report; no country figure published freely');
  }

  // Everybody else gets the same average. It is one number for large European cities, so no middle value of countries is made from it.
  const vacancyKnown = new Set(facts.filter((f) => f.indicator === 'office_vacancy').map((f) => f.iso3));
  for (const iso of countryInfo.keys()) {
    if (vacancyKnown.has(iso) || iso === 'WLD') { continue; }
    facts.push({ iso3: iso, indicator: 'office_vacancy', category: '', value: 0.093, unit: 'share', year: '2025', source_id: 'savills_europe_office_q3_2025', locator: 'Savills, European Office Occupational Spotlight Q3 2025, p. 2: average European office vacancy 9.3%', quality: 'estimated', method_id: 'office_vacancy_regional', note: 'We found no free figure for this country. This is the average of the large European office cities that Savills follows, and it says nothing about this country itself' });
  }

  // Theft and fraud against shops: the value of retail shrink over GDP for 14 countries.
  for (const [iso, s] of Object.entries(SHRINK_2017)) {
    const g = usd17.get(iso);
    if (!keep.has(iso) || g === undefined) { continue; }
    const v = (s.usdBn * 1e9) / g;
    facts.push({ iso3: iso, indicator: 'business_crime_cost', category: '', value: round(v, 5), unit: 'share_of_gdp', year: '2017', source_id: 'sensormatic_shrink_2017', locator: 'Sensormatic Global Shrink Index 2017-2018, Figure 2.3 (' + String(s.pctOfSales) + '% of sales, USD ' + String(s.usdBn) + ' bn) / World Bank NY.GDP.MKTP.CD 2017', quality: 'estimated', method_id: 'business_crime_from_shrink', note: 'Only shops: theft by customers and staff, supplier fraud and errors. Crime against other firms is not counted, so this is a low figure' });
    chk(iso, 'business_crime_cost', 'range', s.pctOfSales > 0.5 && s.pctOfSales < 5 ? 'agrees' : 'differs_open', 'shrink between 0.5% and 5% of sales; no second source with the same countries');
  }

  // Insurers' theft payments: Germany, from the insurers' association GDV.
  const deGdp = gdp24.get('DE');
  if (deGdp !== undefined) {
    const v = (350 + 293) / deGdp;
    facts.push({ iso3: 'DEU', indicator: 'insured_theft_losses', category: '', value: round(v, 6), unit: 'share_of_gdp', year: '2024', source_id: 'gdv_theft_2024', locator: 'GDV via cash-online (4 April 2025): 350 m EUR for burglaries in homes; GDV via autohaus.de: 293 m EUR for stolen cars; over Eurostat GDP 2024 (' + String(Math.round(deGdp)) + ' m EUR)', quality: 'estimated', method_id: 'insured_theft_sum', note: 'Home burglary and stolen cars only; theft from firms and bicycles is not in it, so this is a low figure' });
    chk('DEU', 'insured_theft_losses', 'second_source', 'agrees', 'the car part (293 m EUR in 2024) is the same in the ADAC report', 'adac_car_theft', '293', '0');
  }
  const theft = new Map(facts.filter((f) => f.indicator === 'theft_rate').map((f) => [f.iso3, f.value]));
  const deTheft = theft.get('DEU');
  const deShare = facts.find((f) => f.iso3 === 'DEU' && f.indicator === 'insured_theft_losses')?.value;
  if (deTheft !== undefined && deShare !== undefined) {
    for (const [iso, t] of theft) {
      if (iso === 'DEU' || iso === 'WLD' || !keep.has(iso)) { continue; }
      const scale = Math.min(3, Math.max(0.2, t / deTheft));
      facts.push({ iso3: iso, indicator: 'insured_theft_losses', category: '', value: round(deShare * scale, 6), unit: 'share_of_gdp', year: '2024', source_id: 'gdv_theft_2024', locator: 'Germany ' + deShare.toFixed(5) + ' of GDP times theft rate ' + t.toFixed(0) + ' / ' + deTheft.toFixed(0) + ' per 100,000 (kept between 0.2 and 3 times)', quality: 'estimated', method_id: 'insured_theft_scaled', note: 'No insurers\' figure here: Germany\'s share, made larger or smaller by how common recorded theft is compared with Germany' });
    }
  }
}

// ---------- gaps ----------
function median(xs: number[]): number | undefined {
  if (xs.length === 0) { return undefined; }
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : ((s[m - 1] ?? 0) + (s[m] ?? 0)) / 2;
}
/** Published figures that were not used, by indicator and country, and why. */
const notUsed = new Map<string, { value: number; source: string; why: string }>();
/** Why a country has no figure, by indicator and country, where it is more than "none is published". */
const whyGap = new Map<string, string>();
/** The source most of these figures come from; the others are named in the place of the record. */
function sourcesOf(from: readonly Fact[]): { main: string; words: string } {
  const count = new Map<string, number>();
  for (const f of from) { count.set(f.source_id, (count.get(f.source_id) ?? 0) + 1); }
  const sorted = [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return { main: sorted[0]?.[0] ?? '', words: sorted.length > 1 ? '; their figures come from ' + sorted.map(([id, n]) => id + ' (' + String(n) + ')').join(', ') : '' };
}
const INCOME_WORDS: Record<string, string> = { LIC: 'low income', LMC: 'lower middle income', UMC: 'upper middle income', HIC: 'high income' };
function fillGaps(indicator: string, unit: string, minPeers = 3): number {
  const own = facts.filter((f) => f.indicator === indicator && f.iso3 !== 'WLD' && f.method_id !== 'gap_median_peers');
  const have = new Map(own.map((f) => [f.iso3, f.value]));
  const yearOf = new Map(own.map((f) => [f.iso3, Number(f.year)]));
  let n = 0;
  for (const [iso, c] of countryInfo) {
    if (have.has(iso)) { continue; }
    const tiers: [string, (x: CountryInfo) => boolean][] = [
      ['region and income level', (x) => x.region === c.region && x.income === c.income],
      ['income level', (x) => x.income === c.income],
      ['region', (x) => x.region === c.region],
      ['data (any country)', () => true],
    ];
    for (const [label, same] of tiers) {
      const peers = [...have].filter(([p]) => { const pc = countryInfo.get(p); return pc !== undefined && same(pc); });
      const m = median(peers.map(([, v]) => v));
      if (m !== undefined && peers.length >= minPeers) {
        const from = sourcesOf(own.filter((f) => peers.some(([p]) => p === f.iso3)));
        facts.push({ iso3: iso, indicator, category: '', value: round(m, Math.abs(m) < 0.01 ? 6 : 3), unit, year: String(Math.max(...peers.map(([p]) => yearOf.get(p) ?? 0))), source_id: from.main, locator: 'median of ' + String(peers.length) + ' countries with the same ' + label + ': ' + peers.map(([p]) => p).join(' ') + from.words, quality: 'estimated', method_id: 'gap_median_peers', note: (notUsed.get(indicator + ' ' + iso)?.why ?? whyGap.get(indicator + ' ' + iso) ?? 'No published figure for this country.') + ' Estimated from similar countries (' + c.region.trim() + ', ' + (INCOME_WORDS[c.income] ?? 'income level unknown') + ').' });
        n++;
        break;
      }
    }
  }
  return n;
}

// ---------- yearly series for real episodes ----------
const EPISODES: Record<string, [number, number]> = { USA: [2007, 2013], ESP: [2007, 2015], GRC: [2007, 2015] };
async function episodes(iso2to3: Map<string, string>): Promise<Fact[]> {
  const out: Fact[] = [];
  const inRange = (iso: string, y: number): boolean => { const r = EPISODES[iso]; return r !== undefined && y >= r[0] && y <= r[1]; };
  // homicide, World Bank, every year
  const hj = (await getJson('https://api.worldbank.org/v2/country/USA;ESP;GRC/indicator/VC.IHR.PSRC.P5?format=json&date=2007:2015&per_page=200', 'wb_VC.IHR.PSRC.P5_episodes')) as [unknown, WbObs[] | null];
  for (const o of hj[1] ?? []) {
    if (o.value !== null && inRange(o.countryiso3code, Number(o.date))) {
      out.push({ iso3: o.countryiso3code, indicator: 'homicide_rate', category: '', value: round(o.value, 3), unit: 'per_100k', year: o.date, source_id: 'wb_wdi_homicide', locator: 'World Bank WDI indicator VC.IHR.PSRC.P5', quality: 'measured', method_id: '', note: 'UNODC data as published by the World Bank' });
    }
  }
  // suicide, World Bank copy of the WHO estimate, every year
  const sj = (await getJson('https://api.worldbank.org/v2/country/USA;ESP;GRC/indicator/SH.STA.SUIC.P5?format=json&date=2007:2015&per_page=200', 'wb_SH.STA.SUIC.P5_episodes')) as [unknown, WbObs[] | null];
  for (const o of sj[1] ?? []) {
    if (o.value !== null && inRange(o.countryiso3code, Number(o.date))) {
      out.push({ iso3: o.countryiso3code, indicator: 'suicide_rate', category: '', value: round(o.value, 3), unit: 'per_100k', year: o.date, source_id: 'wb_wdi_suicide', locator: 'World Bank WDI indicator SH.STA.SUIC.P5', quality: 'modelled', method_id: '', note: 'WHO Global Health Estimate as published by the World Bank, crude rate' });
    }
  }
  // prison, UNODC from 2007
  const ptext = (await getText('https://data.unodc.org/datareport/prison-held?submitted=1&unitofmeasurement%5B0%5D=Rate%20per%20100%2C000%20population&year_start=2007&year_end=2015&limit=100000&download=csv', 'unodc_prison_rate_episodes.csv')).replace(/^\uFEFF/, '');
  const plines = ptext.split(/\r?\n/).filter((l) => l.length > 0);
  const ph = parseCsvLine(plines[0] ?? '');
  const pname: Record<string, string> = { 'united states of america': 'USA', spain: 'ESP', greece: 'GRC' };
  for (const line of plines.slice(1)) {
    const r = parseCsvLine(line);
    const iso = pname[(r[0] ?? '').toLowerCase()];
    if (!iso || r[1] !== 'Persons held' || r[2] !== 'Total' || r[3] !== 'Total' || r[4] !== 'Total' || r[5] !== 'Total') { continue; }
    for (let k = 7; k < ph.length; k++) {
      const v = r[k];
      const y = Number(ph[k]);
      if (v !== undefined && v !== '' && inRange(iso, y)) { out.push({ iso3: iso, indicator: 'prison_population', category: '', value: round(Number(v), 2), unit: 'per_100k', year: String(y), source_id: 'unodc_prisons', locator: 'UNODC data portal, prison-held: Persons held, Total, Rate per 100,000 population', quality: 'measured', method_id: '', note: 'People held in prisons, penal or correctional institutions' }); }
    }
  }
  // theft, Eurostat (Spain and Greece only)
  const j = (await getJson('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/crim_off_cat?format=JSON&lang=EN&unit=P_HTHAB&iccs=ICCS0502&iccs=ICCS0501&iccs=ICCS0401&geo=ES&geo=EL', 'eurostat_crim_off_cat_episodes')) as JsonStat;
  const geoIdx = j.dimension.geo?.category.index ?? {};
  const timeIdx = j.dimension.time?.category.index ?? {};
  const iccsIdx = j.dimension.iccs?.category.index ?? {};
  const strides = j.size.map((_, i) => j.size.slice(i + 1).reduce((a, b) => a * b, 1));
  const at = (dim: string): number => strides[j.id.indexOf(dim)] ?? 1;
  for (const [geo, g] of Object.entries(geoIdx)) {
    const iso = geo === 'EL' ? 'GRC' : iso2to3.get(geo) ?? '';
    for (const [t, ti] of Object.entries(timeIdx)) {
      if (!inRange(iso, Number(t))) { continue; }
      let sum = 0;
      let all = true;
      for (const code of ['ICCS0502', 'ICCS0501', 'ICCS0401']) {
        const v = j.value[String(g * at('geo') + ti * at('time') + (iccsIdx[code] ?? 0) * at('iccs'))];
        if (v === undefined) { all = false; break; }
        sum += v;
      }
      if (all) { out.push({ iso3: iso, indicator: 'theft_rate', category: '', value: round(sum, 1), unit: 'per_100k', year: t, source_id: 'eurostat_crim_off_cat', locator: 'Eurostat crim_off_cat, unit=P_HTHAB, sum of ICCS0502, ICCS0501 and ICCS0401', quality: 'measured', method_id: 'theft_sum', note: 'Offences recorded by the police' }); }
    }
  }
  return out.sort((a, b) => a.iso3.localeCompare(b.iso3) || a.indicator.localeCompare(b.indicator) || a.year.localeCompare(b.year));
}

async function main(): Promise<void> {
  await mkdir(RAW, { recursive: true });
  const { iso3, iso2to3 } = await wbCountries();

  const hom = await wbLatest('VC.IHR.PSRC.P5', iso3);
  const sui = await wbLatest('SH.STA.SUIC.P5', iso3);
  const le = await wbLatest('SP.DYN.LE00.IN', iso3);
  addWb('homicide_rate', 'per_100k', hom, 'wb_wdi_homicide', 'VC.IHR.PSRC.P5', 'measured', 'UNODC data as published by the World Bank; recorded intentional homicides');
  addWb('life_expectancy', 'years', le, 'wb_wdi_life_expectancy', 'SP.DYN.LE00.IN', 'modelled', 'UN World Population Prospects estimate, as published by the World Bank');

  const whoHom = await ghoBySexBoth('VIOLENCE_HOMICIDERATE');
  const whoSui = await ghoBySexBoth('SDGSUICIDE');
  const whoLe = await ghoBySexBoth('WHOSIS_000001');
  compare('homicide_rate', hom, whoHom, 'who_gho_homicide', 'second_source', 10, 'WHO Global Health Estimates model homicides from death registration and other data; UNODC counts police and justice records, which undercount where recording is weak. Both are kept; the app shows the UNODC figure.');
  // Suicide: the World Bank copy of the WHO estimate (CC BY 4.0). WHO's own data terms allow use only for public health purposes,
  // so its newer release is only compared with, never shown.
  addWb('suicide_rate', 'per_100k', sui, 'wb_wdi_suicide', 'SH.STA.SUIC.P5', 'modelled', 'WHO Global Health Estimate as published by the World Bank, crude rate (not age-standardised)');
  compare('suicide_rate', sui, whoSui, 'who_gho_suicide', 'source_reread', 5, 'The World Bank copies an earlier WHO release; WHO revises past years with each release.');
  compare('life_expectancy', le, whoLe, 'who_gho_life_expectancy', 'second_source', 2, 'UN WPP and WHO Global Health Estimates use different mortality models; differences of a few percent are normal.');

  let us: Awaited<ReturnType<typeof usJobFinding>>;
  try {
    us = await usJobFinding();
  } catch (error) {
    // The BLS API allows few requests a day without a key; keep the last value this script wrote.
    console.log('BLS not available, keeping the previous US job finding rate:', String(error));
    const prev = (await readFile('data/facts/society.csv', 'utf8')).split('\n').map(parseCsvLine).find((r) => r[0] === 'USA' && r[1] === 'job_finding_rate');
    us = prev ? { value: Number(prev[3]), year: prev[5] ?? '', months: 12 } : undefined;
  }
  if (us) {
    facts.push({ iso3: 'USA', indicator: 'job_finding_rate', category: '', value: round(us.value), unit: 'share', year: us.year, source_id: 'bls_cps_flows', locator: 'BLS series LNS17100000 (unemployed to employed flow) / LNS13000000 (unemployed, previous month), mean of last ' + String(us.months) + ' months', quality: 'measured', method_id: 'job_finding_us_cps', note: 'Chance per month: share of unemployed people who are employed a month later' });
  }
  const eu = await euJobFinding(iso2to3);
  for (const [c, o] of eu) {
    facts.push({ iso3: c, indicator: 'job_finding_rate', category: '', value: round(o.value), unit: 'share', year: o.year, source_id: 'eurostat_lfsi_long_q', locator: 'Eurostat lfsi_long_q, wstatus=UNE_EMP, unit=PC_UNE, s_adj=SA, sex=T, mean of last ' + String(o.quarters) + ' quarters (quarterly ' + String(round(o.quarterly * 100, 1)) + '%)', quality: 'measured', method_id: 'job_finding_quarter_to_month', note: 'Chance per month, derived from the quarterly share of unemployed who are employed three months later' });
    checks.push({ iso3: c, indicator: 'job_finding_rate', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: o.value > 0.01 && o.value < 0.6 ? 'agrees' : 'differs_open', checked_by: CHECKER, checked_on: today, note: 'monthly rate between 1% and 60%; no independent second source with the same definition' });
  }
  if (us) {checks.push({ iso3: 'USA', indicator: 'job_finding_rate', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: us.value > 0.1 && us.value < 0.6 ? 'agrees' : 'differs_open', checked_by: CHECKER, checked_on: today, note: 'US monthly job finding usually 0.2-0.3 in CPS flows; no second source read yet' });}

  for (const [ind, data] of [['homicide_rate', hom], ['suicide_rate', sui], ['life_expectancy', le]] as const) {
    const [lo, hi] = ind === 'life_expectancy' ? [40, 90] : [0, 150];
    for (const [c, o] of data) {if (o.value < lo || o.value > hi) {checks.push({ iso3: c, indicator: ind, category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: 'differs_open', checked_by: CHECKER, checked_on: today, note: 'outside plausible range ' + String(lo) + '-' + String(hi) });}}
  }

  const prison = await unodcPrison();
  for (const [c, o] of prison.data) {
    const doubt = PRISON_NOT_USED[c];
    if (doubt) { notUsed.set('prison_population ' + c, { value: o.value, source: 'unodc_prisons', why: doubt(o.value, o.year) }); prison.data.delete(c); continue; }
    facts.push({ iso3: c, indicator: 'prison_population', category: '', value: round(o.value, 2), unit: 'per_100k', year: o.year, source_id: 'unodc_prisons', locator: 'UNODC data portal, prison-held: Persons held, Total, Rate per 100,000 population, latest year', quality: 'measured', method_id: '', note: 'People held in prisons, penal or correctional institutions' + (PRISON_NOTE[c] ?? '') });
  }
  const wpbRates = await worldPrisonBrief();
  compare('prison_population', prison.data, new Map([...wpbRates].map(([c, v]) => [c, new Map([[Number(prison.data.get(c)?.year ?? 0), v]])])), 'world_prison_brief', 'second_source', 10, 'World Prison Brief gives its most recent figure, often of another year than UNODC, and some countries count pre-trial detainees or police cells differently.');
  if (prison.unmatched.length > 0) { console.log('UNODC names without a match:', prison.unmatched.join('; ')); }

  const theft = await euTheft(iso2to3);
  for (const [c, o] of theft) {
    facts.push({ iso3: c, indicator: 'theft_rate', category: '', value: round(o.value, 1), unit: 'per_100k', year: o.year, source_id: 'eurostat_crim_off_cat', locator: 'Eurostat crim_off_cat, unit=P_HTHAB, sum of ICCS0502 theft, ICCS0501 burglary and ICCS0401 robbery, latest year with all three', quality: 'measured', method_id: 'theft_sum', note: 'Offences recorded by the police. Recording differs a lot between countries.' });
    checks.push({ iso3: c, indicator: 'theft_rate', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: o.value > 10 && o.value < 10000 ? 'agrees' : 'differs_open', checked_by: CHECKER, checked_on: today, note: 'between 10 and 10,000 per 100,000; no second source read yet' });
  }

  const amM = await wbLatest('SP.DYN.AMRT.MA', iso3);
  const amF = await wbLatest('SP.DYN.AMRT.FE', iso3);
  for (const [c, m] of amM) {
    const f = amF.get(c);
    if (!f) { continue; }
    const q = (m.value + f.value) / 2 / 1000;
    const rate = (-Math.log(1 - q) / 45) * 100000;
    facts.push({ iso3: c, indicator: 'working_age_death_rate', category: '', value: round(rate, 1), unit: 'per_100k', year: m.year, source_id: 'wb_wdi_adult_mortality', locator: 'World Bank WDI SP.DYN.AMRT.MA and SP.DYN.AMRT.FE (probability of dying between 15 and 60, per 1,000)', quality: 'estimated', method_id: 'working_age_deaths_from_adult_mortality', note: 'Ages 15 to 60, not 15 to 64; men and women weighted equally' });
    checks.push({ iso3: c, indicator: 'working_age_death_rate', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: rate > 30 && rate < 2000 ? 'agrees' : 'differs_open', checked_by: CHECKER, checked_on: today, note: 'between 30 and 2000 per 100,000 a year; no second source read yet' });
  }

  const trust = await oecdTrust();
  for (const [c, o] of trust) {
    if (!iso3.has(c)) { continue; }
    facts.push({ iso3: c, indicator: 'trust_in_government', category: '', value: round(o.value, 3), unit: 'share', year: o.year, source_id: 'oecd_trust_survey', locator: 'OECD Government at a Glance 2025, DF_GOV_TDG_2025, MEASURE=TRUST_NG, SCALE=HMH (high and moderately high)', quality: 'measured', method_id: '', note: 'Share who say they trust the national government highly or moderately highly (OECD Trust Survey)' });
    checks.push({ iso3: c, indicator: 'trust_in_government', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: o.value > 0.05 && o.value < 0.95 ? 'agrees' : 'differs_open', checked_by: CHECKER, checked_on: today, note: 'between 5% and 95%; no open second source (Gallup World Poll and World Values Survey need an account)' });
  }

  const pew = await pewReligion();
  for (const [c, shares] of pew.data) {
    let total = 0;
    for (const [cat, v] of shares) {
      if (!Number.isFinite(v)) { continue; }
      total += v;
      facts.push({ iso3: c, indicator: 'religion', category: cat, value: round(v, 5), unit: 'share', year: '2020', source_id: 'pew_religion_2020', locator: 'Pew Research Center, religious composition by country 2010-2020, Year=2020, column ' + (PEW_COLS.find(([, id]) => id === cat)?.[0] ?? cat), quality: 'modelled', method_id: '', note: 'Pew estimate from censuses and surveys' });
    }
    checks.push({ iso3: c, indicator: 'religion', category: '', check: 'total', second_source_id: '', second_value: round(total, 4), difference_pct: round((total - 1) * 100, 2), result: Math.abs(total - 1) < 0.01 ? 'agrees' : 'differs_open', checked_by: CHECKER, checked_on: today, note: 'the seven shares add up to 1 within 1%; no second source read yet' });
  }
  if (pew.unmatched.length > 0) { console.log('Pew names without a match:', pew.unmatched.join('; ')); }

  const police = await euPolice(iso2to3);
  for (const [c, o] of police) {
    facts.push({ iso3: c, indicator: 'police_officers', category: '', value: round(o.value, 1), unit: 'per_100k', year: o.year, source_id: 'eurostat_crim_just_job', locator: 'Eurostat crim_just_job, isco08=OC5412 (police officers), sex=T, unit=P_HTHAB', quality: 'measured', method_id: '', note: 'Police officers per 100,000 people, as reported to Eurostat' });
    checks.push({ iso3: c, indicator: 'police_officers', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: o.value > 50 && o.value < 1500 ? 'agrees' : 'differs_open', checked_by: CHECKER, checked_on: today, note: 'between 50 and 1,500 per 100,000; UNODC, the second source, was down for maintenance on 2026-12-29' });
  }

  const fxm = await findexMonths();
  const liq = await oecdLiquid();
  for (const [c, o] of fxm) {
    if (!iso3.has(c) || liq.has(c)) { continue; }
    facts.push({ iso3: c, indicator: 'savings_months', category: '', value: round(o.value, 2), unit: 'months', year: o.year, source_id: 'wb_findex', locator: 'World Bank Global Findex, fin24ba|fin24bb|fin24bc|fin24bd (shares ' + o.parts.map((p) => p.toFixed(1)).join(', ') + ' %)', quality: 'estimated', method_id: 'savings_months_findex', note: 'How long people say their household could cover expenses if it lost its main income, by savings, borrowing, selling things or help from family' });
    checks.push({ iso3: c, indicator: 'savings_months', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: o.value > 0 && o.value <= 4 ? 'agrees' : 'differs_open', checked_by: CHECKER, checked_on: today, note: 'between 0 and 4 months; the four Findex answers sum to ' + o.parts.reduce((a, b) => a + b, 0).toFixed(1) + '% (the rest did not know or refused); no second source' });
  }
  for (const [c, o] of liq) {
    if (!iso3.has(c)) { continue; }
    facts.push({ iso3: c, indicator: 'savings_months', category: '', value: round(o.value, 2), unit: 'months', year: o.year, source_id: 'oecd_wealth', locator: 'OECD Wealth Distribution Database, DF_WEALTH, MEASURE=SH_LFA_B, THRESHOLD=PL_25 (' + o.below3.toFixed(1) + '%) and PL_50 (' + o.below6.toFixed(1) + '%)', quality: 'estimated', method_id: 'savings_months_oecd', note: 'Months of typical spending that the middle person could pay from liquid savings (cash, deposits, shares, bonds)' });
    checks.push({ iso3: c, indicator: 'savings_months', category: '', check: 'range', second_source_id: '', second_value: '', difference_pct: '', result: o.value > 0 && o.value <= 6 && o.below3 <= o.below6 ? 'agrees' : 'differs_open', checked_by: CHECKER, checked_on: today, note: 'between 0 and 6 months, and fewer below 3 months than below 6; no second source (Findex does not ask this in rich countries)' });
  }

  await banksOfficesCrime();
  const filled: Record<string, number> = {};
  for (const ind of ['homicide_rate', 'suicide_rate', 'prison_population', 'theft_rate', 'working_age_death_rate']) { filled[ind] = fillGaps(ind, 'per_100k'); }
  // A published figure that we don't use stays visible as a difference beside the estimate that stands in for it.
  for (const [key, { value, source, why }] of notUsed) {
    const [indicator = '', iso = ''] = key.split(' ');
    const ours = Number(facts.find((f) => f.iso3 === iso && f.indicator === indicator)?.value);
    checks.push({ iso3: iso, indicator, category: '', check: 'second_source', second_source_id: source, second_value: value, difference_pct: round((value / ours - 1) * 100, 1), result: 'differs_explained', checked_by: CHECKER, checked_on: today, note: why });
  }
  filled.trust_in_government = fillGaps('trust_in_government', 'share');
  filled.savings_months = fillGaps('savings_months', 'months');
  for (const [ind, unit] of [['mortgage_default_rate', 'share'], ['office_loans', 'share_of_gdp'], ['business_crime_cost', 'share_of_gdp'], ['insured_theft_losses', 'share_of_gdp']] as const) {
    filled[ind] = fillGaps(ind, unit);
  }
  console.log('filled by peers', filled);

  facts.sort((a, b) => a.indicator.localeCompare(b.indicator) || a.iso3.localeCompare(b.iso3));
  checks.sort((a, b) => String(a.indicator).localeCompare(String(b.indicator)) || String(a.iso3).localeCompare(String(b.iso3)));
  const factHdr = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
  await mkdir('data/episodes', { recursive: true });
  const eps = await episodes(iso2to3);
  await writeFile('data/episodes/society.csv', csv(factHdr, eps as unknown as Row[]));
  console.log('episode records', eps.length);
  await writeFile('data/facts/society.csv', csv(factHdr, facts as unknown as Row[]));
  const S = (source_id: string, title: string, publisher: string, url: string, licence: string): Row => ({ source_id, title, publisher, url, accessed: today, licence });
  await writeFile('data/sources/society.csv', csv(['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
    S('wb_wdi_homicide', 'Intentional homicides (per 100,000 people), VC.IHR.PSRC.P5', 'World Bank, World Development Indicators (from UNODC)', 'https://data.worldbank.org/indicator/VC.IHR.PSRC.P5', 'CC BY 4.0'),
    S('wb_wdi_suicide', 'Suicide mortality rate (per 100,000 population), SH.STA.SUIC.P5', 'World Bank, World Development Indicators (from WHO)', 'https://data.worldbank.org/indicator/SH.STA.SUIC.P5', 'CC BY 4.0'),
    S('wb_wdi_life_expectancy', 'Life expectancy at birth, total (years), SP.DYN.LE00.IN', 'World Bank, World Development Indicators (from UN WPP)', 'https://data.worldbank.org/indicator/SP.DYN.LE00.IN', 'CC BY 4.0'),
    S('who_gho_homicide', 'Estimates of rates of homicides per 100 000 population, VIOLENCE_HOMICIDERATE', 'World Health Organization, Global Health Observatory', 'https://ghoapi.azureedge.net/api/VIOLENCE_HOMICIDERATE', 'CC BY-NC-SA 3.0 IGO'),
    S('who_gho_suicide', 'Crude suicide rates (per 100 000 population), SDGSUICIDE', 'World Health Organization, Global Health Observatory', 'https://ghoapi.azureedge.net/api/SDGSUICIDE', 'CC BY-NC-SA 3.0 IGO'),
    S('who_gho_life_expectancy', 'Life expectancy at birth (years), WHOSIS_000001', 'World Health Organization, Global Health Observatory', 'https://ghoapi.azureedge.net/api/WHOSIS_000001', 'CC BY-NC-SA 3.0 IGO'),
    S('bls_cps_flows', 'Labor force flows unemployed to employed (LNS17100000) and unemployment level (LNS13000000)', 'U.S. Bureau of Labor Statistics, Current Population Survey', 'https://www.bls.gov/cps/cps_flows.htm', 'Public domain (US government)'),
    S('unodc_prisons', 'Prisons and prisoners: persons held (data portal report prison-held)', 'United Nations Office on Drugs and Crime, data portal', 'https://data.unodc.org/datareport/prison-held', 'UNODC terms of use, free with attribution'),
    S('eurostat_crim_off_cat', 'Recorded offences by offence category - police data (crim_off_cat)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/crim_off_cat/default/table', 'CC BY 4.0'),
    S('wb_wdi_adult_mortality', 'Mortality rate, adult, male and female (per 1,000 adults), SP.DYN.AMRT.MA and SP.DYN.AMRT.FE', 'World Bank, World Development Indicators (from UN WPP)', 'https://data.worldbank.org/indicator/SP.DYN.AMRT.MA', 'CC BY 4.0'),
    S('oecd_trust_survey', 'Trust, security and dignity - Government at a Glance indicators, 2025 edition (OECD Trust Survey)', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_GOV_INT%40DF_GOV_TDG_2025&df[ag]=OECD.GOV.GIP', 'OECD terms and conditions, free with attribution'),
    S('world_prison_brief', 'World Prison Brief: highest to lowest, prison population rate (most recent figure per country)', 'Institute for Crime & Justice Policy Research, Birkbeck, University of London', 'https://www.prisonstudies.org/highest-to-lowest/prison_population_rate', 'Citation required: "World Prison Brief, Institute for Crime & Justice Policy Research" (about page); used only as a second source in the checks'),
    S('pew_religion_2020', 'Religious composition by country, 2010-2020', 'Pew Research Center', 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/', 'Pew Research Center terms of use: copying and derived use allowed with attribution to Pew Research Center, not republishing the work in principal part'),
    S('eurostat_crim_just_job', 'Personnel in the criminal justice system by sex (crim_just_job)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/crim_just_job/default/table', 'CC BY 4.0'),
    S('wb_findex', 'Global Findex Database 2025 (survey 2024)', 'World Bank', 'https://www.worldbank.org/en/publication/globalfindex', 'CC BY 4.0'),
    S('oecd_wealth', 'Wealth Distribution Database (DF_WEALTH)', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_WEALTH%40DF_WEALTH&df[ag]=OECD.WISE.INE', 'OECD terms and conditions, free with attribution'),
    S('eba_risk_dashboard', 'EBA Risk Dashboard Q3 2026, Statistical Annex', 'European Banking Authority', 'https://www.eba.europa.eu/sites/default/files/2026-12/1d43ef4a-fbea-4daa-a11a-0e0e85ccfa69/EBA%20Risk%20Dashboard%20Q3%202026.pdf', 'EBA, reuse with attribution'),
    S('allwork_jll_2025', 'Office vacancy in U.S. falls for first time since 2019 (quoting JLL)', 'Allwork.Space', 'https://allwork.space/2025/10/office-vacancy-in-u-s-falls-for-first-time-since-2019/', 'quoted for a figure'),
    S('credaily_moodys_2025', 'Office Vacancy Hits 20.6% in US as Leasing Demand Slumps (quoting Moody\'s)', 'CRE Daily', 'https://www.credaily.com/briefs/office-vacancy-hits-20-6-in-us-as-leasing-demand-slumps/', 'quoted for a figure'),
    S('savills_europe_office_q3_2025', 'European Office Occupational Spotlight Q3 2025', 'Savills', 'https://pdf.euro.savills.co.uk/european/european-commercial-markets/european-office-occupational-spotlight-q3-2025.pdf', 'quoted for a figure'),
    S('sensormatic_shrink_2017', 'Global Shrink Index 2017-2018', 'Sensormatic Solutions and IHL Group', 'https://ram.memberclicks.net/assets/docs/Sensormatic-Global-Shrink-Index.pdf', 'quoted for figures'),
    S('gdv_theft_2024', 'GDV theft statistics 2024: home burglary (cash-online) and car theft (autohaus.de)', 'GDV, as reported by cash-online and autohaus.de', 'https://www.cash-online.de/a/gdv-einbruchserie-kostet-versicherer-350-millionen-euro-695409/ and https://www.autohaus.de/nachrichten/schadenbusiness/kfz-diebstahlreport-2024-versicherer-zahlen-ueber-290-millionen-euro-fuer-gestohlene-autos-3712146', 'quoted for figures'),
    S('adac_car_theft', 'Kfz-Diebstahl-Statistik', 'ADAC', 'https://www.adac.de/news/kfz-diebstahl-statistik/', 'quoted for a figure'),
    S('eurostat_lfsi_long_q', 'Labour market transitions - quarterly data (lfsi_long_q)', 'Eurostat, EU Labour Force Survey', 'https://ec.europa.eu/eurostat/databrowser/view/lfsi_long_q/default/table', 'CC BY 4.0'),
  ]));
  await writeFile('data/methods/society.csv', csv(['method_id', 'title', 'explanation', 'formula', 'inputs'], [
    { method_id: 'job_finding_us_cps', title: 'Monthly job finding rate, United States', explanation: 'Each month the survey counts how many people who were unemployed the month before now have a job. We divide that by the number unemployed the month before, and average the last twelve months.', formula: 'mean over 12 months of flow_UE(t) / unemployed(t-1)', inputs: 'BLS LNS17100000|BLS LNS13000000' },
    { method_id: 'theft_sum', title: 'Thefts, burglaries and robberies', explanation: 'We add up the three kinds of property crime the police recorded in a year, each per 100,000 people.', formula: 'theft + burglary + robbery', inputs: 'Eurostat crim_off_cat ICCS0502|ICCS0501|ICCS0401' },
    { method_id: 'working_age_deaths_from_adult_mortality', title: 'Yearly deaths among working-age people', explanation: 'The UN gives the chance that a 15-year-old dies before 60. We take the average of men and women and spread that chance evenly over the 45 years, which gives the share who die in one year.', formula: 'rate = -ln(1 - q) / 45 x 100,000, q = (male + female) / 2 / 1000', inputs: 'SP.DYN.AMRT.MA|SP.DYN.AMRT.FE' },
    { method_id: 'savings_months_findex', title: 'Months a household can get by, from the Findex survey', explanation: 'Findex asks people how long their household could cover its expenses if it lost its main income: less than two weeks, about one month, about two months, or more than two months. We take the answer of the person in the middle, reading the four answers as 0 to half a month, half to one and a half, one and a half to two and a half, and two and a half to four months. This counts borrowing and help from family too, not only savings.', formula: 'median of the four answer bins, linear inside the bin', inputs: 'fin24ba|fin24bb|fin24bc|fin24bd' },
    { method_id: 'savings_months_oecd', title: 'Months a household can live on its savings, from OECD wealth surveys', explanation: 'The OECD publishes the share of people whose cash, deposits and securities would last less than 3 months, and less than 6 months, at the poverty line. We find where the person in the middle stands between those marks. The poverty line is half the middle income, so we halve the result to get months of typical spending.', formula: 'median months at the poverty line (bins 0-3, 3-6, 6-12) / 2', inputs: 'OECD DF_WEALTH SH_LFA_B PL_25|PL_50' },
    { method_id: 'mortgage_npl_from_bank_npl', title: 'Mortgages in arrears, from all bad bank loans', explanation: 'Where no mortgage figure is published, we take the share of all bank loans that have gone bad and scale it by how mortgages compare with all loans at European banks, where both are published. In Europe mortgages go bad less often than loans in general.', formula: 'bad_loans x median over 30 EBA countries of (mortgage NPL ratio / all-loan NPL ratio)', inputs: 'FB.AST.NPER.ZS|EBA T23_1|EBA T23_3' },
    { method_id: 'office_loans_eba', title: 'Bank loans on commercial property, European banks', explanation: 'The EBA publishes how much the large banks of each country lend on commercial property, such as offices and shops. We divide it by the country\'s yearly output. It counts what these banks lend abroad too, so financial centres look high.', formula: 'EBA T21_6 (bn EUR) / Eurostat GDP (bn EUR)', inputs: 'EBA T21_6|nama_10_gdp B1GQ' },
    { method_id: 'office_loans_from_bank_credit', title: 'Bank loans on commercial property, elsewhere', explanation: 'Where nothing is published, we take what banks lend to companies and households as a share of yearly output and assume the same part of it is on commercial property as at the middle European bank system.', formula: 'FD.AST.PRVT.GD.ZS x median over 30 EBA countries of CRE / (household + firm loans)', inputs: 'FD.AST.PRVT.GD.ZS|EBA T21_2|EBA T21_4|EBA T21_6' },
    { method_id: 'office_vacancy_regional', title: 'Empty offices, from a regional average', explanation: 'Free country figures on empty offices are rare. For European countries we use the European average that the property adviser Savills publishes for the large office cities. For all others but the United States we found nothing better and use the same average. There it only holds the place of a number that nobody publishes freely.', formula: 'European average applied to every country but the United States', inputs: 'Savills European office vacancy' },
    { method_id: 'business_crime_from_shrink', title: 'What crime costs shops', explanation: 'A survey of retailers in 14 countries gives the goods they lose to theft, fraud and errors, in dollars. We divide it by the country\'s yearly output. It counts only shops, so the full cost of crime to firms is higher.', formula: 'shrink value (USD) / GDP (USD), 2017', inputs: 'Sensormatic shrink|NY.GDP.MKTP.CD' },
    { method_id: 'insured_theft_sum', title: 'What insurers pay for theft, Germany', explanation: 'The German insurers\' association publishes what its members paid for burglaries in homes and for stolen cars. We add the two and divide by yearly output. Theft from firms and of bicycles is missing, so the true figure is higher.', formula: '(home burglary + car theft payments) / GDP', inputs: 'GDV burglary|GDV car theft|nama_10_gdp B1GQ' },
    { method_id: 'insured_theft_scaled', title: 'What insurers pay for theft, elsewhere', explanation: 'Where insurers publish nothing, we start from Germany\'s share and make it larger or smaller by how common recorded theft is compared with Germany, at most three times and at least a fifth.', formula: 'Germany share x clamp(theft_rate / theft_rate Germany, 0.2, 3)', inputs: 'insured_theft_losses DEU|theft_rate' },
    { method_id: 'gap_median_peers', title: 'Filling a gap from similar countries', explanation: 'Where a country publishes no figure, we take the middle value of countries in the same World Bank region and income level. If fewer than three of those have one, we use all countries of the same income level, then all of the same region. The countries used are listed with the number.', formula: 'median of peers (region and income, else income, else region), at least 3 peers', inputs: 'the same indicator in other countries|World Bank region and income level' },
    { method_id: 'job_finding_quarter_to_month', title: 'Monthly job finding rate from quarterly transitions', explanation: 'Eurostat publishes the share of unemployed people who have a job three months later. We average the last four quarters and turn it into a chance per month, assuming the chance is the same in each of the three months.', formula: 'monthly = 1 - (1 - quarterly)^(1/3)', inputs: 'Eurostat lfsi_long_q UNE_EMP PC_UNE' },
  ]));
  await writeFile('data/checks/society.csv', csv(['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note'], checks));
  const count = (ind: string): number => facts.filter((f) => f.indicator === ind).length;
  console.log('facts', facts.length, { homicide: count('homicide_rate'), suicide: count('suicide_rate'), life: count('life_expectancy'), jobFinding: count('job_finding_rate') }, 'checks', checks.length);
}

await main();
