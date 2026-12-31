// Basic income support after unemployment benefits end: how much a single jobless adult gets, and who gets it.
// Writes data/facts/support.csv, data/sources/support.csv, data/methods/support.csv, data/checks/support.csv.
import { mkdir } from 'node:fs/promises';
import { fetchOpen } from './lib/download.mjs';
import { readFile, save, writeFile } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const RAW = 'data/raw/support';
const today = new Date().toISOString().slice(0, 10);
const CHECKER = 'researcher-3';
// DREES, Les Dossiers 94 (2022), p. 24: 34% of eligible households do not claim the French RSA in a quarter.
const TAKE_UP = 0.66;

interface Fact { iso3: string; indicator: string; category: string; value: number; unit: string; year: string; source_id: string; locator: string; quality: 'measured' | 'modelled' | 'estimated'; method_id: string; note: string }
interface WbObs { countryiso3code: string; date: string; value: number | null }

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
const round = (v: number, d = 4): number => Math.round(v * 10 ** d) / 10 ** d;
const median = (xs: number[]): number | undefined => {
  const s = [...xs].sort((a, b) => a - b);
  if (s.length === 0) { return undefined; }
  return s.length % 2 === 1 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1]! + s[s.length / 2]!) / 2;
};

async function get(url: string, name: string): Promise<string> {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetchOpen(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(240_000) });
      if (res.ok) {
        const text = await res.text();
        if (/^\uFEFF?\s*</.test(text)) { throw new Error(url + ' answered with a web page instead of data'); }
        await writeFile(RAW + '/' + name, text);
        return text;
      }
      if (res.status !== 429 && res.status < 500) { throw new Error(url + ' -> HTTP ' + String(res.status)); }
    } catch (error) {
      if (attempt === 2) { console.log('not reachable, reading the last download of', name, String(error)); }
    }
    await new Promise((done) => setTimeout(done, 4000 * (attempt + 1)));
  }
  return readFile(RAW + '/' + name, 'utf8');
}
function rows(text: string): Record<string, string>[] {
  const lines = text.split(/\r?\n/).filter((l) => l.length > 0);
  const head = parseCsvLine(lines[0] ?? '');
  return lines.slice(1).map((l) => { const r = parseCsvLine(l); return Object.fromEntries(head.map((k, i) => [k, r[i] ?? ''])); });
}

async function main(): Promise<void> {
  await mkdir(RAW, { recursive: true });
  const facts: Fact[] = [];
  const checks: string[][] = [];
  const chk = (iso: string, ind: string, check: string, result: string, note: string, second = '', secondValue = '', diff = ''): void => { checks.push([iso, ind, '', check, second, secondValue, diff, result, CHECKER, today, note]); };

  const countries = JSON.parse(await get('https://api.worldbank.org/v2/country?format=json&per_page=400', 'wb_countries.json')) as [unknown, { id: string; region: { id: string }; incomeLevel: { id: string } }[]];
  const real = new Map(countries[1].filter((c) => c.region.id !== 'NA').map((c) => [c.id, c.incomeLevel.id]));
  real.set('TWN', 'HIC');
  const pc = JSON.parse(await get('https://api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.CD?format=json&mrnev=1&per_page=20000', 'wb_gdp_pc.json')) as [unknown, WbObs[] | null];
  const gdpPc = new Map((pc[1] ?? []).filter((o) => o.value !== null).map((o) => [o.countryiso3code, o.value ?? 0]));

  // 1. OECD TaxBEN net replacement rate in month 60 of unemployment: single adult, earlier pay at the average wage,
  // with social assistance and housing help, net income out of work over net pay in work.
  const nrr = rows(await get('https://sdmx.oecd.org/public/rest/data/OECD.ELS.JAI,DSD_TAXBEN_NRR@DF_NRR,1.0/.NHIDU.PT_INC_DISP_HH_BJL.S_C0.Y4_6.AW100._Z.M60.YES.YES.A?dimensionAtObservation=AllDimensions&format=csvfilewithlabels', 'oecd_nrr_single.csv'));
  const byYear = new Map<string, Map<string, number>>();
  for (const r of nrr) {
    if (r.OBS_VALUE === '' || !real.has(r.REF_AREA ?? '')) { continue; }
    const m = byYear.get(r.REF_AREA ?? '') ?? new Map<string, number>();
    m.set(r.TIME_PERIOD ?? '', Number(r.OBS_VALUE) / 100);
    byYear.set(r.REF_AREA ?? '', m);
  }
  const replacement = new Map<string, number>();
  for (const [iso, m] of byYear) {
    const year = [...m.keys()].sort().pop() ?? '';
    const v = m.get(year) ?? 0;
    replacement.set(iso, v);
    facts.push({ iso3: iso, indicator: 'assistance_replacement', category: '', value: round(v), unit: 'share', year, source_id: 'oecd_taxben_nrr', locator: 'OECD TaxBEN DF_NRR, NHIDU, single person, earlier pay 100% of the average wage, month 60, with social assistance and rent supplements, ' + year, quality: 'modelled', method_id: '', note: iso === 'BEL' ? 'Belgian unemployment insurance has no end, so month 60 still counts it' : v === 0 ? 'No minimum income for a single adult of working age in the OECD model of this country' : 'Net income out of work, from minimum income and housing help, over net pay in work' });
    chk(iso, 'assistance_replacement', 'range', v >= 0 && v < 0.8 ? 'agrees' : 'differs_open', 'between 0 and 80% of earlier net pay');
  }
  const crises: [string, string][] = [['GRC', '2008'], ['ESP', '2007'], ['USA', '2007']];
  // 2. ILO SDG 1.3.1: share of vulnerable people covered by social assistance (legal and effective reach).
  const ilo = rows(await get('https://rplumber.ilo.org/data/indicator/?id=SDG_0131_SEX_SOC_RT_A&format=.csv', 'ilo_sdg0131.csv'));
  const reach = new Map<string, { value: number; year: string }>();
  for (const r of ilo) {
    if (r.sex !== 'SEX_T' || r.classif1 !== 'SOC_CONTIG_VULN' || r.obs_value === '' || !real.has(r.ref_area ?? '')) { continue; }
    const prev = reach.get(r.ref_area ?? '');
    if (prev === undefined || prev.year < (r.time ?? '')) { reach.set(r.ref_area ?? '', { value: Number(r.obs_value) / 100, year: r.time ?? '' }); }
  }

  // 3. Elsewhere the amount comes from the five poorest countries with an OECD figure.
  const poorest = [...replacement].filter(([iso]) => gdpPc.has(iso)).sort((a, b) => (gdpPc.get(a[0]) ?? 0) - (gdpPc.get(b[0]) ?? 0)).slice(0, 5);
  const poorValue = median(poorest.map(([, v]) => v)) ?? 0;
  for (const iso of real.keys()) {
    if (replacement.has(iso)) { continue; }
    const r = reach.get(iso);
    const none = r !== undefined && r.value < 0.05;
    const v = none ? 0 : poorValue;
    replacement.set(iso, v);
    facts.push({ iso3: iso, indicator: 'assistance_replacement', category: '', value: round(v), unit: 'share', year: r?.year ?? '2025', source_id: none ? 'ilo_sdg_131' : 'oecd_taxben_nrr', locator: none ? 'ILO SDG_0131_SEX_SOC_RT, SOC_CONTIG_VULN ' + String(round(r.value * 100, 1)) + '% (' + r.year + ')' : 'median of ' + poorest.map(([p, x]) => p + ' ' + x.toFixed(3)).join(', '), quality: 'estimated', method_id: none ? 'assistance_none' : 'assistance_poorest_peers', note: none ? 'Social assistance reaches under 5% of vulnerable people here: taken as no scheme' : 'No OECD figure: the middle amount of the five poorest countries that OECD models' });
  }

  // 4. Coverage: legal and effective reach (ILO) times take-up (France).
  // Where ILO's unemployment figure also counts means-tested support, economy_ilo splits off the insurance part and its note
  // gives both numbers: the rest of the unemployed are on support, so its reach among the uninsured is (ILO - insurance) / (1 - insurance).
  const split = new Map<string, { ilo: number; ins: number; year: string; source: string }>();
  for (const line of (await readFile('data/facts/economy_ilo.csv', 'utf8')).split('\n').slice(1)) {
    const r = parseCsvLine(line);
    const m = /ILO figure (\d+(?:\.\d+)?) \((\d{4})\) also counts means-tested support; insurance ratio (\d+(?:\.\d+)?)/.exec(r[10] ?? '');
    if (r[1] === 'benefit_coverage' && m) {
      split.set(r[0]!, { ilo: Number(m[1]), ins: Number(m[3]), year: m[2]!, source: r[6]! });
    }
  }
  const reachVals: number[] = [];
  for (const [iso, v] of replacement) {
    const r = reach.get(iso);
    if (v === 0) {
      facts.push({ iso3: iso, indicator: 'assistance_coverage', category: '', value: 0, unit: 'share', year: r?.year ?? '2025', source_id: 'oecd_taxben_nrr', locator: 'no scheme (see assistance_replacement)', quality: 'estimated', method_id: 'assistance_coverage', note: 'No basic income support for a single adult of working age' });
      continue;
    }
    const s = split.get(iso);
    if (s !== undefined && s.ins < 1) {
      if (r !== undefined) { reachVals.push(r.value); }
      // ILO's 100% counts people whom the survey does not count as unemployed, so a reach of 1 is an upper bound, not proof that all
      // claim. No study of take-up among people out of work was found (DIW and IZA measure all eligible households), so the middle
      // of French take-up and 1 is used.
      const raw = (s.ilo - s.ins) / (1 - s.ins);
      const c = raw >= 1 ? (TAKE_UP + 1) / 2 : raw;
      facts.push({ iso3: iso, indicator: 'assistance_coverage', category: '', value: round(c), unit: 'share', year: s.year, source_id: 'ilo_siq', locator: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_UNE ' + String(round(s.ilo * 100, 1)) + '% (' + s.year + ') less the insurance ratio ' + String(s.ins) + ' (' + s.source + ', see benefit_coverage)', quality: 'estimated', method_id: 'assistance_coverage_split', note: raw >= 1 ? 'The split gives ' + String(round(raw, 2)) + ', everyone, but ILO\'s count of recipients is an upper bound. The middle of 0.66 (take-up in France) and 1 is used. Studies of all eligible households find lower take-up: 44% in Germany (DIW 2019), 50 to 60% in Finland (IZA 2007), but most of those households are not out of work' : 'ILO counts insurance and means-tested support together; the unemployed without insurance are on support' });
      chk(iso, 'assistance_coverage', 'range', c >= 0 && c <= 1 ? 'no_second_source' : 'differs_open', 'between 0 and 1; split of the ILO unemployment figure');
      continue;
    }
    if (r === undefined) { continue; }
    reachVals.push(r.value);
    const c = Math.min(1, r.value) * TAKE_UP;
    facts.push({ iso3: iso, indicator: 'assistance_coverage', category: '', value: round(c), unit: 'share', year: r.year, source_id: 'ilo_sdg_131', locator: 'ILO SDG_0131_SEX_SOC_RT SOC_CONTIG_VULN ' + String(round(r.value * 100, 1)) + '% (' + r.year + ') x take-up 0.66 (DREES 2022, p. 24)', quality: 'estimated', method_id: 'assistance_coverage', note: 'Reach of social assistance times how many of the eligible claim it. Who does not qualify (a partner earns, savings) is not taken out, so this is a high figure' });
    chk(iso, 'assistance_coverage', 'range', c >= 0 && c <= 1 ? 'no_second_source' : 'differs_open', 'between 0 and 1; take-up measured only for France');
  }
  const fallback = (median(reachVals) ?? 0) * TAKE_UP;
  for (const [iso] of replacement) {
    if (facts.some((f) => f.iso3 === iso && f.indicator === 'assistance_coverage')) { continue; }
    facts.push({ iso3: iso, indicator: 'assistance_coverage', category: '', value: round(fallback), unit: 'share', year: '2023', source_id: 'ilo_sdg_131', locator: 'median ILO reach of ' + String(reachVals.length) + ' countries with a scheme x take-up 0.66', quality: 'estimated', method_id: 'assistance_coverage', note: 'No ILO figure for this country: the middle reach of the countries that have a scheme' });
  }
  chk('FRA', 'assistance_coverage', 'source_reread', 'no_second_source', 'take-up 66% re-read in DREES Les Dossiers 94, p. 24 (34% non-take-up per quarter, 20% lasting)');

  // Crisis years for data/episodes: the rules as they were then.
  const episodes: string[][] = [];
  for (const [iso, year] of crises) {
    const v = byYear.get(iso)?.get(year);
    if (v === undefined) { console.log('no OECD rate for', iso, year); continue; }
    const cov = v === 0 ? 0 : (facts.find((f) => f.iso3 === iso && f.indicator === 'assistance_coverage')?.value ?? 0);
    episodes.push([iso, 'assistance_replacement', '', String(round(v)), 'share', year, 'oecd_taxben_nrr', 'OECD TaxBEN DF_NRR, NHIDU, single, AW100, month 60, with social assistance and rent supplements, ' + year, 'modelled', '', v === 0 ? 'No minimum income for a single adult of working age then' : '']);
    episodes.push([iso, 'assistance_coverage', '', String(round(cov)), 'share', year, 'ilo_sdg_131', v === 0 ? 'no scheme in ' + year : 'today\'s estimate used for ' + year + ' (ILO reach is not published that far back)', 'estimated', 'assistance_coverage', v === 0 ? 'No scheme, so nobody gets it' : 'Coverage of today, rules of ' + year]);
  }
  await writeFile('data/episodes/support.csv', ['iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', ...episodes.map((r) => r.map(q).join(','))].join('\n') + '\n');

  const header = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
  await writeFile('data/facts/support.csv', [header, ...facts.map((f) => [f.iso3, f.indicator, f.category, f.value, f.unit, f.year, f.source_id, f.locator, f.quality, f.method_id, f.note].map(q).join(','))].join('\n') + '\n');
  await writeFile('data/checks/support.csv', ['iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note', ...checks.map((r) => r.map(q).join(','))].join('\n') + '\n');
  await writeFile('data/sources/support.csv', ['source_id,title,publisher,url,accessed,licence',
    ['oecd_taxben_nrr', 'Net replacement rates in unemployment (TaxBEN, DF_NRR)', 'OECD', 'https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_TAXBEN_NRR%40DF_NRR&df[ag]=OECD.ELS.JAI', today, 'OECD terms and conditions, free with attribution'].map(q).join(','),
    ['ilo_sdg_131', 'SDG indicator 1.3.1: population covered by social protection, vulnerable persons covered by social assistance', 'ILO, ILOSTAT / World Social Protection Report', 'https://rplumber.ilo.org/data/indicator/?id=SDG_0131_SEX_SOC_RT_A&format=.csv', today, 'CC BY 4.0'].map(q).join(','),
    ['drees_rsa_2022', 'Mesurer régulièrement le non-recours au RSA et à la prime d\'activité (Les Dossiers de la DREES 94)', 'DREES', 'https://www.drees.solidarites-sante.gouv.fr/sites/default/files/2022-03/DD94.pdf', today, 'Licence Ouverte'].map(q).join(',')].join('\n') + '\n');
  await writeFile('data/methods/support.csv', ['method_id,title,explanation,formula,inputs',
    ['assistance_poorest_peers', 'Basic income support outside the OECD model', 'Outside the countries the OECD models, we take the middle amount of the five poorest countries it does model. Their schemes pay little or nothing to a single adult.', 'median of the 5 lowest GDP per head among DF_NRR countries', 'DF_NRR|NY.GDP.PCAP.CD'].map(q).join(','),
    ['assistance_none', 'No basic income support', 'Where social assistance reaches fewer than 5 in 100 vulnerable people, we treat the country as having no scheme for adults of working age.', 'ILO SOC_CONTIG_VULN < 5% -> 0', 'SDG_0131_SEX_SOC_RT'].map(q).join(','),
    ['assistance_coverage_split', 'Basic income support where the ILO counts it as an unemployment benefit', 'In some countries the ILO counts everyone out of work who gets money, from unemployment insurance or from means-tested support, as getting an unemployment benefit. We know how many get insurance from the national agency. The others counted by the ILO get support, so we take the ILO share minus the insurance share, as a share of those without insurance. Where that reaches everyone, it is an upper bound: offices count people the survey does not count as unemployed. Then we take the middle of 66% (take-up measured in France) and 100%: 83%.', '(ILO unemployment coverage - insurance ratio) / (1 - insurance ratio); 1 or more: (0.66 + 1) / 2', 'SDG_0131_SEX_SOC_RT|benefit_coverage'].map(q).join(','),
    ['assistance_coverage', 'Who really gets basic income support', 'The ILO reports how many vulnerable people social assistance reaches. We multiply by the share of eligible people who claim it, 66% in France, the best measured case we read. Those who do not qualify because a partner earns or they have savings are not taken out, so the figure is on the high side. For the countries where the ILO has no figure (26 of them) we take the middle reach of the countries that have a scheme.', 'min(1, ILO reach) x 0.66', 'SDG_0131_SEX_SOC_RT|DREES take-up'].map(q).join(',')].join('\n') + '\n');
  console.log('facts', facts.length, 'replacement', facts.filter((f) => f.indicator === 'assistance_replacement').length, 'coverage', facts.filter((f) => f.indicator === 'assistance_coverage').length, 'poorest', poorest.map(([p]) => p).join(' '), 'fallback', fallback.toFixed(3));
}
await main();
await save();
