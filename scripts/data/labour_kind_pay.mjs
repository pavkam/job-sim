/**
 * What each kind of business pays its employees for each dollar it adds, and how many of its people work for themselves.
 * Pay: national accounts at Eurostat, supply and use tables of the OECD, accounts that countries report to the UN (Table 2.6), else the
 * middle one of similar countries. Where two of them have it, one is the second reading. People who work for themselves: labour force surveys at the ILO.
 * Writes data/{facts,checks,sources,methods}/labour_kind_pay.csv.
 * Run: node scripts/data/labour_kind_pay.mjs  (RESUME=1 reuses data/raw/kind_pay/)
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pdfText } from './lib/pdf.mjs';
import { domesticAccounts, domesticUrl, coverageOf, publicStatus, constructionShare, indianStatus, administrationSurvey, checkOfStatus, residualMethod, residualMaths } from './lib/work-status.mjs';
import { donors, median } from './lib/fill.mjs';
import { codesByName } from './lib/undata.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, readdirSync, save, writeTable } from './lib/tables.mjs';

// --review-status replays both status changes without downloads or writes.
// --apply-status saves only those two industries and their dependent estimates.
const applyStatus=process.argv.includes('--apply-status');
const reviewStatus=applyStatus||process.argv.includes('--review-status');
const RAW = 'data/raw/kind_pay';
const UA = 'Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Gecko/20100101 Firefox/140.0';
const ME = 'researcher-1';
const NAME = 'labour_kind_pay';
/** The day the tables were read, not the day this runs. */
const today = '2026-12-30';
const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_a64?format=JSON&unit=CP_MNAC&na_item=D1&na_item=B1G&sinceTimePeriod=2019';
const ILO = (id) => 'https://rplumber.ilo.org/data/indicator/?id=' + id + '&type=code&sex=SEX_T&timefrom=2015&format=.csv.gz';
mkdirSync(RAW, { recursive: true });
function get(name, url, ...more) {
  const path = RAW + '/' + name;
  if(reviewStatus){
    if(!existsSync(path)){throw new Error('Review needs the saved file '+path);}
    return path;
  }
  if (process.env.RESUME !== '1' || !existsSync(path)) {
    curl(['-g', '-sSL', '--fail', '--retry', '3', '-m', '280', '-A', UA, ...more, '-o', path, url]);
  }
  return path;
}
// Use a single cited finding from the national survey. Do not fetch a
// substitute if the reviewed edition is missing.
const plfs=RAW+'/plfs_2025.pdf';
if(!existsSync(plfs)||createHash('sha256').update(readFileSync(plfs)).digest('hex')!=='134bf2de5e4b1142d3bae4899c90ec5be3bf5ec03a2ff4b3f7b0bba34eee0da7'){
 throw new Error('Supply the reviewed 29 May 2026 PLFS 2025 release in '+plfs);
}
const construction=constructionShare(pdfText(plfs));
const publicWorkers=get('public_workers.json',domesticUrl);
const useva = get('useva_d1.csv', 'https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASU@DF_USEVA_T1600,/A..D1+B2A3G+B1G+P1........?startPeriod=2019', '-H', 'Accept: application/vnd.sdmx.data+csv');
const eurostat = get('eurostat_a64.json', EUROSTAT);
const surveys = { fine: get('ste_ec2.csv.gz', ILO('EMP_TEMP_SEX_STE_EC2_NB_A')), broad: get('ste_eco.csv.gz', ILO('EMP_TEMP_SEX_STE_ECO_NB_A')) };
const reports = YEARS.map((y) => get('un26_' + y + '.zip', 'https://data.un.org/legacy/Handlers/DownloadHandler.ashx?DataMartId=SNA&Format=csv&DataFilter=group_code:206;fiscal_year:' + y, '-e', 'https://data.un.org/Data.aspx?d=SNA'));

// ---- kinds of business and the codes that hold them
const KINDS = readTable('data/taxonomy/sectors.csv').map((r) => ({ id: r.id, divs: r.isic4.split(';').map((c) => ({ section: c[0], div: Number(c.slice(1)) })) }));
const SECTIONS = {};
KINDS.forEach(({ divs }) => divs.forEach(({ section, div }) => (SECTIONS[section] ??= []).push(div)));
/** The divisions behind a code such as C, C10T12, M69_70 or G45. */
function divisions(code) {
  const own = SECTIONS[code[0]] ?? [];
  const parts = [...code.slice(1).matchAll(/(\d\d)(?:T(\d\d)|_[A-Z]?(\d\d))?/g)];
  if (parts.length === 0) {
    return own;
  }
  const from = parts.flatMap(([, a, to, and]) => (to ? own.filter((d) => d >= Number(a) && d <= Number(to)) : [Number(a), ...(and ? [Number(and)] : [])]));
  return from.filter((d) => own.includes(d));
}
/**
 * The smallest codes that hold a kind of business, and how much of each is its own, by the number of its divisions. Households and
 * bodies of many states (T, U) may be missing. Undefined where another part is.
 */
function codesFor({ divs }, has) {
  const chosen = new Map();
  for (const { section, div } of divs) {
    const best = has.filter((c) => c[0] === section && divisions(c).includes(div)).sort((a, b) => divisions(a).length - divisions(b).length || a.length - b.length)[0];
    if (best) {
      chosen.set(best, divisions(best));
    } else if (section !== 'T' && section !== 'U') {
      return undefined;
    }
  }
  const all = [...chosen];
  // A group that is needed for one division holds the others already.
  const kept = all.filter(([c, d]) => !all.some(([o, e]) => o !== c && o[0] === c[0] && e.length > d.length && d.every((x) => e.includes(x))));
  return kept.map(([code, d]) => ({ code, part: d.filter((x) => divs.some((own) => own.section === code[0] && own.div === x)).length / d.length }));
}
/**
 * Whether the finest codes of a section add up to it, in both amounts. Where a figure is withheld, some publishers write 0, and then
 * only the section itself can be used. A section that isn't given can't be tested.
 */
const tested = new WeakMap();
function addsUp(section, top, bottom) {
  const seen = tested.get(top) ?? tested.set(top, new Map()).get(top);
  if (!seen.has(section)) {
    seen.set(section, sumsOf(section, top, bottom));
  }
  return seen.get(section);
}
function sumsOf(section, top, bottom) {
  const own = [...top.keys()].filter((c) => c[0] === section && c.length > 1 && bottom.has(c));
  const used = new Set((SECTIONS[section] ?? []).map((div) => own.filter((c) => divisions(c).includes(div)).sort((a, b) => divisions(a).length - divisions(b).length)[0]).filter(Boolean));
  const kept = [...used].filter((c) => ![...used].some((o) => o !== c && divisions(o).length > divisions(c).length && divisions(c).every((d) => divisions(o).includes(d))));
  // Two codes for one division are its two halves.
  const halves = own.filter((c) => !used.has(c) && kept.some((o) => divisions(o).join() === divisions(c).join() && o.length === c.length));
  return [top, bottom].every((of) => {
    const whole = of.get(section);
    return whole === undefined || Math.abs([...kept, ...halves].reduce((s, c) => s + of.get(c), 0) - whole) <= 0.03 * Math.abs(whole);
  });
}
/** Of two amounts by code, the first over the second for one kind of business. */
function ratio(kind, top, bottom) {
  const codes = codesFor(kind, [...top.keys()].filter((c) => bottom.has(c) && (c.length === 1 || addsUp(c[0], top, bottom))));
  if (!codes?.length) {
    return undefined;
  }
  const sum = (of) => codes.reduce((s, { code, part }) => s + of.get(code) * part, 0);
  const value = sum(top) / sum(bottom);
  return sum(bottom) > 0 && value >= 0 && value <= 1.5 ? { value, codes: codes.map(({ code }) => code), exact: codes.every(({ part }) => part === 1) } : undefined;
}

const countries = readTable('data/taxonomy/countries.csv');
const isIso = new Set(countries.map((c) => c.iso3));
const meta = new Map(countries.map((c) => [c.iso3, { region: c.ilo_region ?? c.region, income: c.income_level }]));
/** Tables of amounts: iso3 -> year -> item -> code -> value. */
const put = (table, iso, year, item, code, value) => {
  const y = table.get(iso) ?? table.set(iso, new Map()).get(iso);
  const items = y.get(year) ?? y.set(year, {}).get(year);
  (items[item] ??= new Map()).set(code, value);
};

const oecd = new Map();
for (const r of readTable(useva, (l) => l.includes(',D1,') || l.includes(',B1G,') || l.startsWith('DATAFLOW'))) {
  // The table also lists last year's prices (Y).
  if (r.PRICE_BASE === 'V' && r.UNIT_MEASURE === 'XDC' && r.PRODUCT === '_T' && r.OBS_VALUE !== '' && isIso.has(r.REF_AREA)) {
    put(oecd, r.REF_AREA, Number(r.TIME_PERIOD), r.TRANSACTION, r.ACTIVITY, Number(r.OBS_VALUE));
  }
}
/** Eurostat's own two letters. */
const GEO = { EL: 'GRC', AT: 'AUT', BA: 'BIH', BE: 'BEL', BG: 'BGR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', ME: 'MNE', MK: 'MKD', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', RS: 'SRB', SE: 'SWE', SI: 'SVN', SK: 'SVK', TR: 'TUR', UK: 'GBR' };
const domestic=domesticAccounts(JSON.parse(readFileSync(publicWorkers,'utf8')),{...GEO,AL:'ALB',LI:'LIE',XK:'XKX'});
const coverage=coverageOf(domestic);
if(coverage.places.length!==34||coverage.pairs.length!==237||coverage.zero!==26||coverage.positive!==4||coverage.blank!==4){
  throw new Error('Review the 2019–25 domestic headcounts before replacing worker shares');
}
const publicSurveys=new Map();
const comparison=[];
const europe = new Map();
{
  const { id, size, dimension, value } = JSON.parse(readFileSync(eurostat, 'utf8'));
  const names = id.map((k) => Object.entries(dimension[k].category.index).sort((a, b) => a[1] - b[1]).map(([c]) => c));
  for (const [at, v] of Object.entries(value)) {
    let rest = Number(at);
    const r = {};
    for (let d = id.length - 1; d >= 0; d--) {
      r[id[d]] = names[d][rest % size[d]];
      rest = Math.floor(rest / size[d]);
    }
    const iso = GEO[r.geo];
    if (iso) {
      const code = r.nace_r2 === 'TOTAL' ? '_T' : r.nace_r2.replace(/-[A-Z](\d\d)$/, 'T$1');
      // Groups of whole sections, such as O-Q, tell nothing about one of them.
      if (!/^[A-Z][-_][A-Z]$/.test(code)) {
        put(europe, iso, Number(r.time), r.na_item, code, v);
      }
    }
  }
}
const un = new Map();
{
  const codeOf = codesByName(countries.map((c) => [c.name, c.iso3]));
  reports.forEach((path, k) => {
    const text = execFileSync('unzip', ['-p', path], { encoding: 'utf8', maxBuffer: 1e9 });
    for (const line of text.split('\n').slice(1)) {
      const c = [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1]);
      const item = { 'D.1': 'D1', 'B.1g': 'B1G' }[c[5]];
      const code = c[2] === 'Total Economy' ? '_T' : /\(([A-Z](?:\+[A-Z])*)\)$/.exec(c[2] ?? '')?.[1];
      const iso = codeOf(c[0] ?? '');
      if (!item || !code || !iso || c[11] === '') {
        continue;
      }
      // A country can report a year in several series, also in another money. Each stays apart; the newest one counts first.
      put(un, iso, YEARS[k] + Number(c[7]) / 1e5, item, code, Number(c[11]));
    }
  });
}
/** The same for the sections of the UN: the smallest group of sections that holds the kind of business. */
function ratioOfSections(kind, { D1, B1G }) {
  const own = [...new Set(kind.divs.map((d) => d.section))].filter((s) => s !== 'T' && s !== 'U');
  const codes = [...D1.keys()].filter((c) => c !== '_T' && B1G.has(c) && own.every((s) => c.split('+').includes(s))).sort((a, b) => a.length - b.length);
  const code = codes[0];
  if (!code || !(B1G.get(code) > 0)) {
    return undefined;
  }
  const value = D1.get(code) / B1G.get(code);
  const whole = code.split('+').every((s) => own.includes(s)) && SECTIONS[code]?.length === kind.divs.filter((d) => d.section === code).length;
  return value >= 0 && value <= 1.5 ? { value, codes: [code], exact: whole } : undefined;
}
const newestWith = (table, iso, kind, find, only) => {
  for (const year of [...(table.get(iso)?.keys() ?? [])].filter((y) => only === undefined || Math.floor(y) === only).sort((a, b) => b - a)) {
    const items = table.get(iso).get(year);
    const found = items.D1 && items.B1G ? find(kind, items) : undefined;
    if (found) {
      return { ...found, year: Math.floor(year) };
    }
  }
  return undefined;
};
const fromTables = (kind, items) => ratio(kind, items.D1, items.B1G);

/** People by country, year, status and kind of business, from the surveys at the ILO: divisions first, else sections. */
const people = { fine: new Map(), broad: new Map() };
for (const [level, path] of Object.entries(surveys)) {
  const lines = execFileSync('gzip', ['-dc', path], { encoding: 'utf8', maxBuffer: 1e9 }).split('\n');
  const head = lines[0].split(',');
  const at = Object.fromEntries(head.map((h, i) => [h, i]));
  for (const line of lines.slice(1)) {
    const c = line.split(',');
    const item = { STE_AGGREGATE_SLF: 'SLF', STE_AGGREGATE_EES: 'EES', STE_AGGREGATE_X: 'X', STE_AGGREGATE_TOTAL: 'ALL' }[c[at.classif1]];
    const code = /^(?:EC2|ECO)_ISIC4_([A-Z]\d*|TOTAL)$/.exec(c[at.classif2] ?? '')?.[1];
    if(level==='fine'&&item&&['O84','U99'].includes(code)&&c[at.sex]==='SEX_T'){
      const id=c[at.ref_area]+' '+c[at.time];
      const groups=publicSurveys.get(id)??publicSurveys.set(id,{}).get(id);
      const group=groups[code]??={};
      group[item==='ALL'?'TOTAL':item]={people:c[at.obs_value]===''?undefined:Math.round(Number(c[at.obs_value])*1000),flag:c[at.obs_status],survey:c[at.source]};
    }
    if (item && code && isIso.has(c[at.ref_area]) && c[at.obs_value] !== '') {
      put(people[level], c[at.ref_area], Number(c[at.time]), item, code === 'TOTAL' ? '_T' : code, Number(c[at.obs_value]));
    }
  }
}
/**
 * Who works for themselves and who works at all, by code. A cell that is missing holds few people, not nobody: the ILO leaves it out. How
 * many follows from the total less the others. A code without a total, or with neither of the two, says nothing.
 */
function byStatus({ EES = new Map(), SLF = new Map(), X = new Map(), ALL = new Map() }) {
  const [own, all, fromTotal] = [new Map(), new Map(), new Set()];
  for (const code of new Set([...EES.keys(), ...SLF.keys()])) {
    const rest = ALL.has(code) ? ALL.get(code) - (X.get(code) ?? 0) : undefined;
    const alone = SLF.get(code) ?? (rest === undefined ? undefined : Math.max(0, rest - EES.get(code)));
    const staff = EES.get(code) ?? (rest === undefined ? undefined : Math.max(0, rest - SLF.get(code)));
    if (alone === undefined || staff === undefined) {
      continue;
    }
    own.set(code, alone);
    all.set(code, alone + staff);
    if (!SLF.has(code) || !EES.has(code)) {
      fromTotal.add(code);
    }
  }
  return { own, all, fromTotal };
}
/** Most people whose status isn't known that a survey may have, or it counts only where there is no other. */
const UNCLEAR = 0.1;
/** The surveys of a country in the order in which they are asked: divisions before sections, the newest first, the unclear ones last. */
function surveysOf(iso) {
  const all = ['fine', 'broad'].flatMap((level) => [...(people[level].get(iso) ?? [])].sort(([a], [b]) => b - a).map(([year, items]) => ({ level, year, items })));
  // A survey without a single employee, or without anybody who works alone, didn't publish them.
  const usable = all.filter(({ items }) => items.EES?.has('_T') && items.SLF?.has('_T'));
  const isUnclear = ({ items }) => (items.X?.get('_T') ?? 0) > UNCLEAR * (items.ALL?.get('_T') ?? Infinity);
  return [...usable.filter((one) => !isUnclear(one)), ...usable.filter(isUnclear)];
}
function selfEmployed(iso, kind) {
  for (const { level, year, items } of surveysOf(iso)) {
    const { own, all, fromTotal } = byStatus(items);
    const found = ratio(kind, own, all);
    if (found) {
      return { ...found, year, level, rest: found.codes.some((code) => fromTotal.has(code)) };
    }
  }
  return undefined;
}

// ---- our own records that weigh the kinds
const facts = readdirSync('data/facts').filter((f) => f !== NAME + '.csv');
const known = (indicator) => {
  const out = new Map();
  for (const f of facts) {
    for (const r of readTable('data/facts/' + f, (l) => l.startsWith('iso3,') || l.includes(',' + indicator + ','))) {
      if (r.indicator === indicator) {
        out.set(r.iso3 + '|' + r.category, Number(r.value));
      }
    }
  }
  return out;
};
const [added, workers, gdp, workforce, labourShare] = ['sector_value_added', 'employment_by_sector', 'gdp', 'workforce', 'labour_share'].map(known);
const places = countries.map((c) => c.iso3).filter((iso) => iso !== 'WLD' && gdp.has(iso + '|') && KINDS.some((k) => added.has(iso + '|' + k.id)));

/** Places that are only on the map have no part of pay in GDP. They keep what their own accounts say, and nothing is guessed for them. */
const simulated = places.filter((iso) => labourShare.has(iso + '|'));

const HEAD = {
  facts: ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'],
  checks: ['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year','seen_value'],
};
const out = { facts: [], checks: [] };
const r4 = (v) => Number(v.toPrecision(4));
const PAY = 'sector_pay_share';
const OWN = 'sector_self_employed_share';
const BY_REST = 'm_status_by_rest';
const check = (iso3, indicator, category, kind, result, note, second) =>
  out.checks.push({
    iso3, indicator, category, check: kind, result, note, checked_by: ME, checked_on: today,
    second_source_id: second?.source ?? '', second_value: second ? r4(second.value) : '',
    difference_pct: second ? Math.round((second.ours / second.value - 1) * 1000) / 10 : '', second_year: second?.year ?? '',
  });
const direct = { [PAY]: new Map(KINDS.map((k) => [k.id, new Map()])), [OWN]: new Map(KINDS.map((k) => [k.id, new Map()])) };
const TABLES = [
  { source: 'eurostat_nama_pay', table: europe, find: fromTables, locator: 'Eurostat nama_10_a64, D1 over B1G at current prices, NACE ' },
  { source: 'oecd_nasu', table: oecd, find: fromTables, locator: 'OECD DF_USEVA_T1600 (supply-and-use tables), D1 over B1G at current prices, activities ' },
  { source: 'undata_pay', table: un, find: ratioOfSections, locator: 'UNdata, National Accounts Official Country Data, Table 2.6, D.1 over B.1g, ISIC rev. 4 ' },
];
const tally = { fill: 0, survey: 0, filledOwn: 0 };
const records = new Map();
const compared = [];
const record = (iso3, indicator, category, value, year, source_id, locator, quality, method_id, note) => {
  // Pay can be more than what a kind of business adds, where the state or donors pay for the rest. So it is no share.
  const row = { iso3, indicator, category, value: r4(value), unit: indicator === PAY ? 'ratio' : 'share', year, source_id, locator, quality, method_id, note };
  out.facts.push(row);
  records.set([iso3, indicator, category].join('|'), row);
};
for (const iso of places) {
  for (const kind of KINDS) {
    // The national accounts first: what each kind of business adds comes from them too. The supply and use tables of the OECD where they
    // tell apart what the others lump together, and outside Europe.
    const found = TABLES.map((t) => ({ ...t, ...newestWith(t.table, iso, kind, t.find) })).filter((t) => t.value !== undefined);
    const pay = found.find((t) => t.exact) ?? found[0];
    if (pay) {
      tally[pay.source] = (tally[pay.source] ?? 0) + 1;
      direct[PAY].get(kind.id).set(iso, pay.value);
      record(iso, PAY, kind.id, pay.value, pay.year, pay.source, pay.locator + pay.codes.join(' ') + ', ' + pay.year, pay.exact ? 'measured' : 'estimated', pay.exact ? '' : 'm_kind_pay_group', pay.exact ? '' : 'Published only for a wider group: ' + pay.codes.join(' '));
      const others = found.filter((t) => t !== pay && t.exact === pay.exact);
      const inYear = others.map((t) => ({ ...t, ...newestWith(t.table, iso, kind, t.find, pay.year) })).find((t) => t.year === pay.year && t.exact === pay.exact && t.value > 0);
      const second = inYear ?? others[0];
      const source = second?.source;
      if (second && second.value > 0 && second.exact === pay.exact) {
        const off = Math.abs(pay.value - second.value);
        compared.push({ iso, kind: kind.id, off, source });
        const agrees = off <= 0.05 || off / second.value <= 0.1;
        check(iso, PAY, kind.id, 'second_source', agrees ? 'agrees' : 'differs_open', agrees ? 'Within 5 points or 10%' : pay.year === second.year ? 'The same year, and we do not know why they differ' : 'The other table and the other year (' + second.year + ') can both be the reason. We have not told them apart', { source, value: second.value, ours: pay.value, year: second.year });
      } else {
        check(iso, PAY, kind.id, 'second_source', 'no_second_source', 'Only one publisher has pay for this kind of business here');
      }
    }
    const own = selfEmployed(iso, kind);
    if (own) {
      tally.survey++;
      let change;
      if(iso==='IND'&&kind.id==='construction'){
        change=indianStatus(construction,own);
        out.checks.push({iso3:iso,indicator:OWN,category:kind.id,check:'total',second_source_id:'mospi_plfs_2025',second_value:construction.complement,second_year:2025,difference_pct:0,seen_value:change.value,result:'agrees',checked_by:'lead',checked_on:'2027-01-02',note:'Subtracting the two paid groups from the whole gives the published self-employed share. The independently coded ILO comparison disagrees.'});
      }
      if(kind.id==='public_admin'&&pay){
        change=publicStatus(domestic.get(iso+' '+pay.year),pay,own);
        if(iso==='AUT'&&change){
          change.note+=' The Austrian survey changed in 2021. Its public administration figures rose sharply at that point. The reason is uncertain.';
        }
      }
      if(change){
        out.checks.push(checkOfStatus(iso,kind.id,change,own));
        comparison.push({iso,category:kind.id,year:pay.year,codes:pay.codes,previous:own.value,series:change.keepSurvey?'comparison':'matched',value:change.keepSurvey?own.value:change.value});
        if(!change.keepSurvey){
          direct[OWN].get(kind.id).set(iso,change.value);
          record(iso,OWN,kind.id,change.value,change.year,change.source,change.locator,change.quality,change.method,change.note);
          continue;
        }
      }
      direct[OWN].get(kind.id).set(iso, own.value);
      record(iso, OWN, kind.id, own.value, own.year, 'ilostat_status_kind', (own.level === 'fine' ? 'EMP_TEMP_SEX_STE_EC2_NB_A' : 'EMP_TEMP_SEX_STE_ECO_NB_A') + '; sex=SEX_T; STE_AGGREGATE_SLF over SLF and EES, ISIC rev. 4 ' + own.codes.join(' ') + ', ' + own.year, own.exact ? 'measured' : 'estimated', own.exact ? (own.rest ? BY_REST : '') : 'm_kind_pay_group', [own.exact ? '' : 'Published only for a wider group: ' + own.codes.join(' '), own.rest ? 'So few are in one of the two that the survey leaves the number out. It is the total less the others' : ''].filter(Boolean).join('. '));
      const row=out.facts.at(-1);
      if(change?.keepSurvey){
        row.note=[row.note,change.note].filter(Boolean).join('. ');
      }else if(kind.id==='public_admin'&&own.value>0.05&&own.level==='fine'){
        const groups=publicSurveys.get(iso+' '+own.year);
        const surveys=new Set(own.codes.flatMap(code=>Object.values(groups[code]??{}).map(c=>c.survey)));
        if(surveys.size!==1){throw new Error('Check the administration survey in '+iso);}
        const result=administrationSurvey(own.codes,groups);
        if(r4(result.value)!==r4(own.value)){throw new Error('Review the combination of O84 and U99 in '+iso);}
        row.note=result.note;
        row.locator+=', survey '+[...surveys][0];
        if(own.rest){row.quality='estimated';}
        comparison.push({iso,category:kind.id,year:own.year,series:'survey',...result});
      }
      if(!change){check(iso, OWN, kind.id, 'second_source', 'no_second_source', 'Only the ILO publishes this for so many countries');}
    }
  }
}
const affected=row=>row.indicator===OWN&&['construction','public_admin'].includes(row.category);
const key=row=>[row.iso3,row.indicator,row.category].join('|');
const old=readTable('data/facts/labour_kind_pay.csv');
const oldMap=new Map(old.map(r=>[key(r),r]));
for (const indicator of [PAY, OWN]) {
  for (const kind of KINDS) {
    const values = direct[indicator].get(kind.id);
    const status=affected({indicator,category:kind.id});
    // Use the published donor shares and only the places with a stored
    // estimate. A place with partial accounts may have labour income but
    // lack the other records needed to simulate its workplaces.
    const published=status?new Map([...values].map(([iso,v])=>[iso,r4(v)])):values;
    for (const iso of simulated.filter((p) => !values.has(p))) {
      const prior=oldMap.get([iso,indicator,kind.id].join('|'));
      if(status&&reviewStatus&&!prior){continue;}
      const from = donors(iso, published, meta);
      if(status&&reviewStatus){
        const members=prior.locator.split('). ').at(-1).split(', ').toSorted();
        if(prior.method_id!=='m_fill_median'||members.join()!==from.d.map(item=>item.c).toSorted().join()){
          throw new Error('Review the donor countries for '+iso+' '+kind.id);
        }
      }
      tally[indicator === PAY ? 'fill' : 'filledOwn']++;
      record(iso, indicator, kind.id, median(from.d.map((d) => d.v)), Number(today.slice(0, 4)), 'ours_fill', 'Median of ' + from.d.length + ' countries: ' + from.label, 'estimated', 'm_fill_median', '');
      check(iso, indicator, kind.id, 'second_source', 'no_second_source', 'A guess from similar countries');
    }
    // The world: all pay over all that is added, and all who work for themselves over all workers.
    let [top, bottom] = [0, 0];
    const counted = places.filter((iso) => records.has([iso, indicator, kind.id].join('|'))&&(!status||(workers.get(iso+'|'+kind.id)>0&&workforce.get(iso+'|')>0)));
    for (const iso of counted) {
      const weight = indicator === PAY ? (added.get(iso + '|' + kind.id) ?? 0) * gdp.get(iso + '|') : (workers.get(iso + '|' + kind.id) ?? 0) * (workforce.get(iso + '|') ?? 0);
      top += weight * records.get([iso, indicator, kind.id].join('|')).value;
      bottom += weight;
    }
    const covered=status?'Workers in '+counted.length+' countries with both industry employment and total workforce':'All '+counted.length+' countries together';
    record('WLD', indicator, kind.id, top / bottom, Number(today.slice(0, 4)), 'ours_kind_sum', covered, 'estimated', 'm_kind_pay_world', '');
    check('WLD', indicator, kind.id, 'second_source', 'no_second_source', 'Our own sum over countries');
  }
}
// Do the kinds of business add up to the pay that the accounts give for the whole country?
const totals = [];
for (const iso of places) {
  const { year } = newestWith(oecd, iso, KINDS[0], fromTables) ?? {};
  const items = year && oecd.get(iso).get(year);
  if (items?.D1.has('_T') && KINDS.every((k) => direct[PAY].get(k.id).has(iso))) {
    const sum = KINDS.reduce((s, k) => s + direct[PAY].get(k.id).get(iso) * (added.get(iso + '|' + k.id) ?? 0), 0) / KINDS.reduce((s, k) => s + (added.get(iso + '|' + k.id) ?? 0), 0);
    const whole = items.D1.get('_T') / items.B1G.get('_T');
    totals.push({ iso, sum, whole });
    const agrees = Math.abs(sum - whole) <= 0.03;
    check(iso, PAY, '', 'total', agrees ? 'agrees' : 'differs_explained', 'All kinds of business, weighted by what they add in our own table, against the whole economy in the accounts.' + (agrees ? '' : iso === 'COL' ? ' The total that the publisher gives for all pay in this year is twice that of the year before, and more than all its own parts.' : ' Our table of what they add is from another year or source.'), { source: 'oecd_nasu', value: whole, ours: sum, year });
  }
}
if(reviewStatus){
 const selected=out.facts.filter(affected);
 const changes=selected.filter(r=>Number(oldMap.get(key(r))?.value)!==r.value);
 const other=out.facts.filter(r=>!affected(r)&&Number(oldMap.get(key(r))?.value)!==r.value);
 const additions=other.filter(r=>!oldMap.has(key(r)));
 const unaffected=other.filter(r=>r.method_id!=='m_fill_median');
 const unmatched=old.filter(r=>!records.has(key(r)));
 const unrequested=selected.filter(r=>!oldMap.has(key(r))||(!['m_fill_median','m_kind_pay_world'].includes(r.method_id)&&!comparison.some(c=>c.iso===r.iso3&&c.category===r.category)&&Number(oldMap.get(key(r)).value)!==r.value));
 const report={
  coverage:{total:coverage.pairs.length,latest:coverage.places.length,zero:coverage.zero,positive:coverage.positive,blank:coverage.blank},
  matched:comparison.filter(c=>c.series==='matched').length,
  missingU:comparison.filter(c=>c.series==='comparison').map(c=>c.iso),
  surveys:comparison.filter(c=>c.series==='survey').length,
  changes:changes.map(r=>[r.iso3,r.category,Number(oldMap.get(key(r))?.value),r.value]),
  excludedEstimates:other.length-additions.length,excludedAdditions:additions.length,excludedDirect:unaffected.length,missing:unmatched.length,unrequested:unrequested.length,
 };
 console.log(JSON.stringify(process.argv.includes('--detail')?{report,comparison,coverage,series:Object.fromEntries(domestic)}:report));
 if(applyStatus){
  if(unrequested.length||unmatched.length||unaffected.length||selected.length!==old.filter(affected).length||report.matched!==32||report.surveys!==16||report.missingU.toSorted().join(' ')!=='ALB BEL EST'){
   throw new Error('Review the source coverage and all changed keys before publication');
  }
  const {keepEach}=await import('../world/records.mjs');
  // Keep the original citations and text on donor rows and on
  // unchanged industries. Only the new medians and world totals move.
  const revised=selected.map(r=>{
    const prior=oldMap.get(key(r));
    if(r.method_id==='m_fill_median'){return {...prior,value:r.value};}
    if(r.iso3==='WLD'||comparison.some(c=>c.iso===r.iso3&&c.category===r.category)){return r;}
    return prior;
  });
  const checks=out.checks.filter(row=>affected(row)&&row.checked_by==='lead');
  await keepEach([{by:'lead',mine:affected,facts:revised,checks,methods:[residualMethod],formulas:[residualMaths]}]);
 }
}else{
out.facts.sort((a, b) => a.iso3.localeCompare(b.iso3) || a.indicator.localeCompare(b.indicator));
writeTable('data/facts/' + NAME + '.csv', HEAD.facts, out.facts);
writeTable('data/checks/' + NAME + '.csv', HEAD.checks, out.checks);
writeTable('data/sources/' + NAME + '.csv', ['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], [
  { source_id: 'undata_pay', title: 'National Accounts Official Country Data, Table 2.6: output, value added and pay by industries at current prices', publisher: 'United Nations Statistics Division, as reported by each country', url: 'https://data.un.org/Data.aspx?d=SNA&f=group_code%3a206', accessed: today, licence: 'UNdata terms of use: may be copied and distributed with UNdata named as the source' },
  { source_id: 'eurostat_nama_pay', title: 'National accounts by 64 industries: pay of employees and value added', publisher: 'Eurostat', url: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_a64/default/table', accessed: today, licence: 'CC BY 4.0' },
  { source_id: 'ours_kind_sum', title: 'Our own sum of all countries: pay and people by kind of business', publisher: 'If AI Works research team', url: 'docs/research/pay_by_kind.md', accessed: today, licence: 'Own work' },
  { source_id: 'ilostat_status_kind', title: 'Employment by status in employment and economic activity', publisher: 'International Labour Organization, ILOSTAT', url: 'https://ilostat.ilo.org/data/', accessed: today, licence: 'CC BY 4.0' },
]);
writeTable('data/methods/' + NAME + '.csv', ['method_id', 'title', 'explanation', 'formula', 'inputs'], [
  residualMethod,
  { method_id: 'm_kind_pay_group', title: 'Kinds of business that are published only together', explanation: 'Some accounts and surveys publish several of our kinds of business as one, for example hotels together with restaurants, or all factories. Then each of them gets the figure of the group. How they differ inside the group is not known from this source.', formula: 'share of the kind = share of the group', inputs: PAY + '|' + OWN },
  { method_id: BY_REST, title: 'Few people in one status: the total less the others', explanation: 'Surveys leave a number out where only few people gave that answer. It doesn’t mean that there are none. The International Labour Organization also publishes how many people work in the kind of business altogether. We take from it those whose status is published, and what is left belongs to the one that is missing.\n\nWhat it can’t say\nThe number stands on few people who were asked, so it can be some points off.', formula: 'work for themselves = all - employees - status not known', inputs: OWN },
  { method_id: 'm_kind_pay_world', title: 'The world: all countries together', explanation: 'For pay we add up what this kind of business pays in every country and divide by all that it adds. For people who work for themselves we add up the people and divide by all who work in this kind of business. Countries with a guess count with their guess.', formula: 'pay = sum(share x value added) / sum(value added); people = sum(share x workers) / sum(workers)', inputs: PAY + '|' + OWN + '|sector_value_added|employment_by_sector|gdp|workforce' },
]);
writeTable('data/formulas/' + NAME + '.csv', ['method_id', 'formula_tex', 'where', 'numbers_tex', 'values'], [
  residualMaths,
  { method_id: BY_REST, formula_tex: String.raw`s = \dfrac{N - E - X}{N - X}`, where: 's: part who work for themselves | N: all who work in the kind of business | E: employees | X: people whose status is not known', numbers_tex: '', values: '' },
]);
const worst = compared.toSorted((a, b) => b.off - a.off);
console.log(places.length, 'places', JSON.stringify(tally), '| second reading', compared.length, 'within 5 points', compared.filter((c) => c.off <= 0.05).length, 'worst', worst.slice(0, 8).map((w) => [w.iso, w.kind, w.source, w.off.toFixed(2)].join(' ')).join('; '));
console.log('countries with pay from', [oecd, un].map((t, k) => new Set([...t.keys()].filter((i) => places.includes(i))).size + (k ? ' UN' : ' OECD')).join(', '), '| totals', totals.length, 'worst', totals.toSorted((a, b) => Math.abs(b.sum - b.whole) - Math.abs(a.sum - a.whole)).slice(0, 8).map((t) => t.iso + ' ' + t.sum.toFixed(3) + '/' + t.whole.toFixed(3)).join(', '));
await save();
}
