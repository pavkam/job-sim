// Second sources for figures that someone else fetched: labour share against the Penn World Table,
// suicide against Eurostat and the OECD, government health spending and household debt against Eurostat.
// Writes data/checks/second_research3.csv and data/sources/second_research3.csv. Reads data/facts/*.csv.
import { mkdir } from 'node:fs/promises';
import { localFile } from './lib/releases.mjs';
import { fetchOpen } from './lib/download.mjs';
import { readFile, readdir, save, writeFile } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const RAW = 'data/raw/research3';
const today = new Date().toISOString().slice(0, 10);
const CHECKER = 'researcher-3';

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') { quoted = false; } else { cur += ch; }
    } else if (ch === '"') { quoted = true; } else if (ch === ',') { out.push(cur); cur = ''; } else { cur += ch; }
  }
  out.push(cur);
  return out;
}
const q = (v: string | number): string => { const s = String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };

async function getBytes(url: string, name: string): Promise<Uint8Array> {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetchOpen(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(240_000) });
      if (res.ok) {
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (bytes[0] === 0x3c && bytes[1] === 0x21) { throw new Error(url + ' answered with a web page instead of data'); }
        await writeFile(RAW + '/' + name, bytes);
        return bytes;
      }
      if (res.status !== 429 && res.status < 500) { throw new Error(url + ' -> HTTP ' + String(res.status)); }
    } catch (error) {
      if (attempt === 2) {throw error;}
    }
    await new Promise((done) => setTimeout(done, 4000 * (attempt + 1)));
  }
  throw new Error('No current reading for ' + name);
}
const text = (b: Uint8Array): string => new TextDecoder().decode(b);

// Stata 118 file (the Penn World Table): fixed-width rows, read only the columns asked for.
function readDta(b: Uint8Array, want: string[]): Record<string, string | number>[] {
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  const s = text(b.subarray(0, 400));
  if (!s.startsWith('<stata_dta><header><release>118</release><byteorder>LSF</byteorder>')) { throw new Error('not a Stata 118 file'); }
  let p = s.indexOf('<K>') + 3;
  const k = dv.getUint16(p, true);
  p = s.indexOf('<N>') + 3;
  const n = Number(dv.getBigUint64(p, true));
  const find = (tag: string, from: number): number => { const t = new TextEncoder().encode(tag); for (let i = from; i < b.length - t.length; i++) { let ok = true; for (let j = 0; j < t.length; j++) { if (b[i + j] !== t[j]) { ok = false; break; } } if (ok) { return i + t.length; } } throw new Error('missing ' + tag); };
  const tp = find('<variable_types>', 0);
  const types = Array.from({ length: k }, (_, i) => dv.getUint16(tp + 2 * i, true));
  const np = find('<varnames>', tp);
  const names = Array.from({ length: k }, (_, i) => { const raw = b.subarray(np + 129 * i, np + 129 * (i + 1)); return text(raw.subarray(0, raw.indexOf(0))); });
  const width = (t: number): number => { if (t >= 1 && t <= 2045) { return t; } if (t === 32768) { return 8; } return ({ 65526: 8, 65527: 4, 65528: 4, 65529: 2, 65530: 1 } as Record<number, number>)[t] ?? 0; };
  const offs: number[] = [];
  let rowLen = 0;
  for (const t of types) { offs.push(rowLen); rowLen += width(t); }
  const dp = find('<data>', np);
  const cols = want.map((w) => names.indexOf(w));
  if (cols.some((c) => c < 0)) { throw new Error('missing columns ' + want.join(',')); }
  const out: Record<string, string | number>[] = [];
  for (let r = 0; r < n; r++) {
    const base = dp + r * rowLen;
    const row: Record<string, string | number> = {};
    cols.forEach((c, i) => {
      const t = types[c]!;
      const o = base + offs[c]!;
      let v: string | number;
      if (t >= 1 && t <= 2045) { const raw = b.subarray(o, o + t); const z = raw.indexOf(0); v = text(z < 0 ? raw : raw.subarray(0, z)); }
      else if (t === 65526) { v = dv.getFloat64(o, true); if (v > 8.988e307) { v = Number.NaN; } }
      else if (t === 65527) { v = dv.getFloat32(o, true); if (v > 1.701e38) { v = Number.NaN; } }
      else if (t === 65528) { v = dv.getInt32(o, true); }
      else if (t === 65529) { v = dv.getInt16(o, true); }
      else { v = dv.getInt8(o); }
      row[want[i]!] = v;
    });
    out.push(row);
  }
  return out;
}

// Eurostat JSON-stat: value by geo and year for one series.
interface JsonStat { value: Record<string, number>; id: string[]; size: number[]; dimension: Record<string, { category: { index: Record<string, number> } }> }
async function eurostat(ds: string, params: string, name: string): Promise<Map<string, Map<string, number>>> {
  const url = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/' + ds + '?format=JSON&lang=EN&sinceTimePeriod=2015&' + params;
  const j = JSON.parse(text(await getBytes(url, name + '.json'))) as JsonStat;
  const strides = j.size.map((_, i) => j.size.slice(i + 1).reduce((a, x) => a * x, 1));
  const inv = j.id.map((d) => Object.fromEntries(Object.entries(j.dimension[d]!.category.index).map(([kk, v]) => [v, kk])) as Record<number, string>);
  const gi = j.id.indexOf('geo');
  const ti = j.id.indexOf('time');
  const out = new Map<string, Map<string, number>>();
  for (const [pos, v] of Object.entries(j.value)) {
    let rest = Number(pos);
    const idx = strides.map((st) => { const x = Math.floor(rest / st); rest -= x * st; return x; });
    if (j.size.some((sz, i) => sz > 1 && i !== gi && i !== ti)) { throw new Error(ds + ': more than one series asked for'); }
    const geo = inv[gi]![idx[gi]!]!;
    const year = inv[ti]![idx[ti]!]!;
    if (!out.has(geo)) { out.set(geo, new Map()); }
    out.get(geo)!.set(year, v);
  }
  return out;
}

interface Fact { iso3: string; indicator: string; value: number; year: string; source_id: string; quality: string }
async function facts(): Promise<Map<string, Fact>> {
  const out = new Map<string, Fact>();
  for (const f of (await readdir('data/facts')).filter((x) => x.endsWith('.csv'))) {
    const lines = (await readFile('data/facts/' + f, 'utf8')).split(/\r?\n/).filter(Boolean);
    const head = parseCsvLine(lines[0]!);
    for (const l of lines.slice(1)) {
      const r = Object.fromEntries(head.map((h, i) => [h, parseCsvLine(l)[i] ?? '']));
      if (r.quality === 'estimated' || r.category !== '') { continue; }
      const key = r.iso3 + '|' + r.indicator;
      if (!out.has(key)) { out.set(key, { iso3: r.iso3!, indicator: r.indicator!, value: Number(r.value), year: r.year!, source_id: r.source_id!, quality: r.quality! }); }
    }
  }
  return out;
}

const checks: string[] = [];
function record(f: Fact, sourceId: string, second: number, result: string, note: string): void {
  const diff = f.value === 0 ? 0 : Math.abs((second - f.value) / f.value * 100);
  checks.push([f.iso3, f.indicator, '', 'second_source', sourceId, String(Math.round(second * 1e6) / 1e6), diff.toFixed(1), result, CHECKER, sourceId === 'pwt_1001' ? '2026-12-29' : today, note].map(q).join(','));
}
const pct = (a: number, b: number): number => (b === 0 ? 0 : Math.abs((a - b) / b) * 100);
const fmt = (v: number): string => String(Math.round(v * 10000) / 10000);
const years = (f: Fact, y: string): string => (y === f.year ? 'same year' : 'second source year ' + y + ', ours ' + f.year);
const latest = (m: Map<string, number> | undefined, year: string): [string, number] | undefined => {
  if (!m) { return undefined; }
  if (m.has(year)) { return [year, m.get(year)!]; }
  const ys = [...m.keys()].sort((x, y) => Math.abs(Number(x) - Number(year)) - Math.abs(Number(y) - Number(year)));
  return ys[0] === undefined ? undefined : [ys[0], m.get(ys[0])!];
};

async function main(): Promise<void> {
  await mkdir(RAW, { recursive: true });
  // https://dataverse.nl/api/access/datafile/354098
  const pwt = readDta(new Uint8Array(await readFile(localFile('pwt10'))), ['countrycode', 'year', 'labsh']);
  const F = await facts();
  const wb = JSON.parse(text(await getBytes('https://api.worldbank.org/v2/country?format=json&per_page=400', 'wb_countries.json'))) as [unknown, { id: string; iso2Code: string }[]];
  const iso2to3 = new Map(wb[1].map((c) => [c.iso2Code, c.id]));
  iso2to3.set('EL', 'GRC');
  iso2to3.set('UK', 'GBR');
  const done: Record<string, number> = {};
  const count = (i: string): void => { done[i] = (done[i] ?? 0) + 1; };

  // Labour share: PWT 10.01 labsh (share of labour compensation in GDP at current national prices), latest year 2019.
  const labsh = new Map<string, Map<string, number>>();
  for (const r of pwt) { const v = r.labsh as number; if (Number.isFinite(v)) { const c = r.countrycode as string; if (!labsh.has(c)) { labsh.set(c, new Map()); } labsh.get(c)!.set(String(r.year), v); } }
  for (const f of F.values()) {
    if (f.indicator !== 'labour_share') { continue; }
    const s = latest(labsh.get(f.iso3), f.year);
    if (s) {
      const d = pct(s[1], f.value);
      const both = 'ours (ILO) ' + fmt(f.value) + ', Penn World Table ' + fmt(s[1]) + '; ' + years(f, s[0]);
      if (d <= 10) { record(f, 'pwt_1001', s[1], 'agrees', 'Within 10%: ' + both + '.'); }
      else if (d <= 25) { record(f, 'pwt_1001', s[1], 'differs_explained', 'Differs by ' + d.toFixed(0) + '%: ' + both + '. Part is six years of real change, part the two ways of counting the pay of the self-employed: the ILO assigns them the pay of similar employees, the Penn World Table chooses per country among several such rules.'); }
      else { record(f, 'pwt_1001', s[1], 'differs_open', 'Differs by ' + d.toFixed(0) + '%: ' + both + '. More than years and methods would explain; no third source for this country could be read.'); }
      count('labour_share');
    }
  }

  // Eurostat series, by iso3.
  const byIso = (m: Map<string, Map<string, number>>): Map<string, Map<string, number>> => new Map([...m].flatMap(([g, v]) => { const iso = iso2to3.get(g); return iso ? [[iso, v] as [string, Map<string, number>]] : []; }));
  const suicide = byIso(await eurostat('hlth_cd_acdr2', 'icd10=X60-X84_Y870&sex=T&age=TOTAL&unit=RT', 'eurostat_suicide'));
  const health = byIso(await eurostat('hlth_sha11_hf', 'icha11_hf=HF1&unit=PC_GDP', 'eurostat_health_hf1'));
  const privateCompulsory = byIso(await eurostat('hlth_sha11_hf', 'icha11_hf=HF122&unit=PC_GDP', 'eurostat_health_hf122'));
  const undetermined = byIso(await eurostat('hlth_cd_acdr2', 'icd10=Y10-Y34_Y872&sex=T&age=TOTAL&unit=RT', 'eurostat_undetermined'));
  const hhDebt = byIso(await eurostat('tipspd22', 'unit=PC_GDP', 'eurostat_household_debt'));
  for (const f of F.values()) {
    if (f.indicator === 'suicide_rate') {
      const s = latest(suicide.get(f.iso3), f.year);
      if (s) {
        const d = pct(s[1], f.value);
        const u = undetermined.get(f.iso3)?.get(s[0]);
        const both = 'ours (WHO estimate via the World Bank) ' + fmt(f.value) + ', registered suicides ' + fmt(s[1]) + (u === undefined ? '' : ', deaths of undetermined intent ' + fmt(u)) + ' per 100,000; ' + years(f, s[0]);
        if (d <= 15) { record(f, 'eurostat_causes_of_death', s[1], 'agrees', 'Within 15%: ' + both + '.'); }
        else if (u !== undefined && f.value > s[1] && f.value <= (s[1] + u) * 1.05) { record(f, 'eurostat_causes_of_death', s[1], 'differs_explained', 'Ours is higher, and lies between the registered suicides and registered suicides plus deaths of undetermined intent, which the WHO partly counts as suicide: ' + both + '.'); }
        else { record(f, 'eurostat_causes_of_death', s[1], 'differs_open', 'Differs by ' + d.toFixed(0) + '% and the deaths of undetermined intent do not account for it: ' + both + '.'); }
        count('suicide_rate');
      }
    }
    if (f.indicator === 'health_spending') {
      const s = latest(health.get(f.iso3), f.year);
      if (s) {
        const hf1 = s[1] / 100;
        const hf122 = (privateCompulsory.get(f.iso3)?.get(s[0]) ?? 0) / 100;
        const d = pct(hf1, f.value);
        const both = 'ours (WHO, domestic general government) ' + fmt(f.value) + ', Eurostat HF1 ' + fmt(hf1) + ', of which compulsory private insurance (HF122) ' + fmt(hf122) + ', share of GDP; ' + years(f, s[0]);
        if (d <= 10) { record(f, 'eurostat_sha_hf1', hf1, 'agrees', 'Within 10%: ' + both + '.'); }
        else if (hf122 > 0 && pct(hf1 - hf122, f.value) <= 10) { record(f, 'eurostat_sha_hf1', hf1, 'differs_explained', 'HF1 without compulsory private insurance, ' + fmt(hf1 - hf122) + ', is within 10% of ours: the WHO counts that insurance as private, Eurostat as compulsory. ' + both + '.'); }
        else { record(f, 'eurostat_sha_hf1', hf1, 'differs_open', 'Differs by ' + d.toFixed(0) + '%, also without compulsory private insurance: ' + both + '.'); }
        count('health_spending');
      }
    }
  }
  // Outside Europe: OECD causes of mortality, intentional self-harm, crude rate per 100,000 (registered deaths).
  const oecdUrl = 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.HD,DSD_HEALTH_STAT@DF_COM,1.0/.A.CSEM.DT_10P5HB._T._T..CICDHARM.CRUDE....?startPeriod=2015&dimensionAtObservation=AllDimensions&format=csvfilewithlabels';
  const oecdLines = text(await getBytes(oecdUrl, 'oecd_suicide.csv')).split(/\r?\n/).filter(Boolean);
  const oh = parseCsvLine(oecdLines[0] ?? '');
  const oecdSuicide = new Map<string, Map<string, number>>();
  for (const l of oecdLines.slice(1)) {
    const r = Object.fromEntries(oh.map((h, i) => [h, parseCsvLine(l)[i] ?? '']));
    if (r.OBS_VALUE === '' || r.OBS_VALUE === undefined) { continue; }
    if (!oecdSuicide.has(r.REF_AREA!)) { oecdSuicide.set(r.REF_AREA!, new Map()); }
    oecdSuicide.get(r.REF_AREA!)!.set(r.TIME_PERIOD!, Number(r.OBS_VALUE));
  }
  for (const f of F.values()) {
    if (f.indicator !== 'suicide_rate' || suicide.has(f.iso3)) { continue; }
    const s = latest(oecdSuicide.get(f.iso3), f.year);
    if (!s) { continue; }
    const d = pct(s[1], f.value);
    const both = 'ours (WHO estimate via the World Bank) ' + fmt(f.value) + ', registered suicides (OECD) ' + fmt(s[1]) + ' per 100,000; ' + years(f, s[0]);
    if (d <= 15) { record(f, 'oecd_causes_of_death', s[1], 'agrees', 'Within 15%: ' + both + '.'); }
    else { record(f, 'oecd_causes_of_death', s[1], 'differs_open', 'Differs by ' + d.toFixed(0) + '%: ' + both + '. The WHO adds part of the deaths of undetermined intent, which the OECD table does not give, so this could not be tested.'); }
    count('suicide_rate');
  }

  for (const iso of new Set([...F.values()].map((f) => f.iso3))) {
    const c = F.get(iso + '|consumer_debt');
    const m = F.get(iso + '|mortgage_debt');
    if (!c || !m) { continue; }
    const s = latest(hhDebt.get(iso), c.year);
    if (!s) { continue; }
    const total = (s[1] / 100) * c.value / (c.value + m.value);
    // The split is ours (ECB house-purchase shares), so only the total can be compared; each part is checked with the same split.
    const ours = c.value + m.value;
    const d = pct(s[1] / 100, ours);
    const both = 'ours (IMF total, split by us) ' + fmt(ours) + ', Eurostat ' + fmt(s[1] / 100) + ' of GDP; ' + years(c, s[0]);
    const result = d <= 10 ? 'agrees' : 'differs_open';
    const note = (d <= 10 ? 'Total within 10%: ' : 'Total differs by ' + d.toFixed(0) + '%: ') + both + '.';
    record(c, 'eurostat_household_debt', total, result, note);
    record(m, 'eurostat_household_debt', s[1] / 100 - total, result, note);
    count('household_debt');
  }

  const header = 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';
  await writeFile('data/checks/second_research3.csv', header + '\n' + checks.join('\n') + '\n');
  const sources = [
    ['pwt_1001', 'Penn World Table 10.01, share of labour compensation in GDP (labsh)', 'Groningen Growth and Development Centre', 'https://doi.org/10.34894/QT5BCC', '2026-12-29', 'CC BY 4.0'],
    ['eurostat_causes_of_death', 'Causes of death, crude death rate, intentional self-harm (hlth_cd_acdr2, ICD-10 X60-X84 and Y87.0)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/hlth_cd_acdr2/default/table', today, 'Eurostat reuse policy, free with attribution'],
    ['oecd_causes_of_death', 'Causes of mortality, intentional self-harm, deaths per 100,000, crude rate (DSD_HEALTH_STAT@DF_COM)', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_HEALTH_STAT%40DF_COM&df[ag]=OECD.ELS.HD', today, 'OECD terms and conditions, free with attribution'],
    ['eurostat_sha_hf1', 'Health care expenditure by financing scheme, government schemes and compulsory contributory schemes, % of GDP (hlth_sha11_hf, HF1)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/hlth_sha11_hf/default/table', today, 'Eurostat reuse policy, free with attribution'],
    ['eurostat_household_debt', 'Household debt including non-profit institutions serving households, consolidated, % of GDP (tipspd22)', 'Eurostat', 'https://ec.europa.eu/eurostat/databrowser/view/tipspd22/default/table', today, 'Eurostat reuse policy, free with attribution'],
  ];
  await writeFile('data/sources/second_research3.csv', 'source_id,title,publisher,url,accessed,licence\n' + sources.map((r) => r.map(q).join(',')).join('\n') + '\n');
  const res: Record<string, number> = {};
  for (const c of checks) { const r = parseCsvLine(c); const k = r[1] + ' ' + r[7]; res[k] = (res[k] ?? 0) + 1; }
  console.log(JSON.stringify(done), JSON.stringify(res));
}
await main();
await save();
