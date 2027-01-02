// Adds to data/facts/labour_more.csv: informal_share, public_sector_share, self_employed_share, long_term_unemployed_share, employment_by_sector.
// Run after labour_facts.mjs and labour_countries.mjs. Deterministic.
import { streamTable, quote } from './lib/csv.mjs';
import { existsSync, readFileSync as readCovered, readTable, save, writeFileSync } from './lib/tables.mjs';

const YEAR = 2025;
const FROM = 2012;
const raw = (id) => `data/raw/ilo_${id}.csv`;
const AGE15 = 'AGE_YTHADULT_YGE15';
const median = (a) => { const s = [...a].sort((x, y) => x - y); const n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };

const countries = new Map(readTable('data/taxonomy/countries.csv').map((r) => [r.iso3, r]));
const cy = new Map(readTable('data/facts/labour.csv').filter((r) => r.indicator === 'employment').map((r) => [r.iso3, +r.year]));
const isoList = [...new Set(readTable('data/facts/labour.csv').filter((r) => r.indicator === 'employment' && r.iso3 !== 'WLD').map((r) => r.iso3))].sort();

// cluster median: same income and region, then income, then world; needs at least 3 values
function clusterMedian(iso, values, incomeOnlyHigh = false) {
  const c = countries.get(iso);
  const levels = [
    ...(incomeOnlyHigh && c.income_level === 'High income' ? [] : [['income+region', (j) => countries.get(j).income_level === c.income_level && countries.get(j).region === c.region]]),
    ['income', (j) => countries.get(j).income_level === c.income_level],
    ['world', () => true],
  ];
  for (const [name, ok] of levels) {
    const v = [];
    for (const [j, x] of values) { if (j !== iso && countries.has(j) && ok(j)) { v.push(x); } }
    if (v.length >= 3) { return { value: median(v), n: v.length, level: name }; }
  }
  return null;
}

/** latest value per country within [FROM, YEAR]; getter returns {key, value} for a row or null */
async function latest(file, pick) {
  const best = new Map();
  await streamTable(raw(file), (r) => {
    if (r.sex !== 'SEX_T') { return; }
    const y = +r.time;
    if (y < FROM || y > YEAR) { return; }
    const p = pick(r); if (!p) { return; }
    const k = r.ref_area; const cur = best.get(k) ?? { year: 0 };
    if (!cur.parts) { cur.parts = {}; }
    if (y > cur.year) { best.set(k, { year: y, src: r.source, parts: { [p.key]: p.value } }); } else if (y === cur.year && r.source === cur.src) { cur.parts[p.key] = p.value; }
  });
  return best;
}

const F_HEAD = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const facts = [];
const mk = (iso3, indicator, category, value, year, source_id, locator, quality, method_id = '', note = '') => ({ iso3, indicator, category, value: +value.toFixed(6), unit: 'share', year, source_id, locator, quality, method_id, note });

/** Which countries the median is of, in the words of the note. */
const donorWords = (level, richOnly) => (richOnly ? 'median of all rich countries, because the few rich countries of the same region say little about this one.'
  : level === 'income+region' ? 'median of countries with the same income level and region.' : level === 'income' ? 'median of countries with the same income level.' : 'median of all countries.');
async function shareIndicator({ indicator, file, ilo, pick, ratio, source_id, quality, note, filled = true, incomeOnlyHigh = false }) {
  const got = await latest(file, pick);
  const vals = new Map();
  for (const iso of isoList) { const g = got.get(iso); const v = g && ratio(g.parts); if (v !== undefined && Number.isFinite(v) && v >= 0 && v <= 1) { vals.set(iso, v); facts.push(mk(iso, indicator, '', v, g.year, source_id, ilo + '; sex=SEX_T; survey ' + g.src, quality, '', note)); } }
  let nFill = 0;
  if (filled) {
    for (const iso of isoList) {
      if (vals.has(iso)) { continue; }
      const m = clusterMedian(iso, vals, incomeOnlyHigh); if (!m) { continue; }
      nFill++; facts.push(mk(iso, indicator, '', m.value, cy.get(iso) ?? YEAR, source_id, 'median of ' + m.n + ' countries (' + m.level + ') of ' + ilo, 'estimated', 'm_fill_cluster_median', 'No published value for this country since ' + FROM + '; ' + donorWords(m.level, incomeOnlyHigh && countries.get(iso).income_level === 'High income')));
    }
  }
  console.log(indicator, 'published', vals.size, 'filled', nFill);
}

await shareIndicator({ indicator: 'informal_share', file: 'EMP_NIFL_SEX_RT_A', ilo: 'EMP_NIFL_SEX_RT_A', pick: (r) => ({ key: 'v', value: +r.obs_value / 100 }), ratio: (p) => p.v, source_id: 'ilostat_lfs_isco2', quality: 'measured', incomeOnlyHigh: true, note: 'Informal employment rate from national labour-force surveys; definitions differ somewhat between countries.' });
await shareIndicator({ indicator: 'public_sector_share', file: 'EMP_TEMP_SEX_AGE_INS_NB_A', ilo: 'EMP_TEMP_SEX_AGE_INS_NB_A', pick: (r) => (r.classif1 === AGE15 && ['INS_SECTOR_TOTAL', 'INS_SECTOR_PUB'].includes(r.classif2) ? { key: r.classif2, value: +r.obs_value } : null), ratio: (p) => p.INS_SECTOR_PUB / p.INS_SECTOR_TOTAL, source_id: 'ilostat_lfs_isco2', quality: 'measured', note: 'Public sector employment divided by total employment, national labour-force survey.' });
// Long-term unemployed: out of those whose duration is known. Read from the latest year since 2012 in which that is at least half of them.
{
  const A = 'DUR_AGGREGATE_'; const D = 'DUR_DETAILS_';
  const tables = new Map(); // iso -> year|survey -> rows; an empty cell is a number the ILO does not give, never a 0
  await streamTable(raw('UNE_TUNE_SEX_AGE_DUR_NB_A'), (r) => {
    if (r.sex !== 'SEX_T' || r.classif1 !== AGE15 || +r.time < FROM || +r.time > YEAR) { return; }
    if (!tables.has(r.ref_area)) { tables.set(r.ref_area, new Map()); }
    const k = r.time + '|' + r.source; const all = tables.get(r.ref_area);
    if (!all.has(k)) { all.set(k, { year: +r.time, src: r.source, rows: new Map() }); }
    all.get(k).rows.set(r.classif2, r.obs_value === '' ? null : +r.obs_value);
  });
  const pct = (x) => (x * 100 > 0 && x * 100 < 1 ? 'under 1%' : Math.round(x * 100) + '%');
  const read = ({ rows }) => {
    const total = rows.get(A + 'TOTAL'); const long = rows.get(A + 'MGE12');
    if (!(total > 0)) { return { fault: 'the total is missing' }; }
    const sum = (ids) => ids.reduce((a, id) => a + (rows.get(id) ?? 0), 0);
    // The same people stand there in broad and in narrow steps, and either may lack a step (Japan's broad steps leave out everyone under three months).
    const short = Math.max(sum([A + 'MLT12']), sum([A + 'MLT6', A + 'MGE6LT12']), sum([D + 'MLT1', D + 'MGE1LT3', D + 'MLT3', D + 'MGE3LT6', D + 'MGE6LT12']));
    const unknown = rows.get(A + 'X') ?? 0;
    // Too few people between 6 and 12 months to be published: they are counted, so whoever is not marked as unknown is known.
    const withheld = rows.get(A + 'MGE6LT12') === null && long > 0;
    const known = withheld ? total - unknown : short + (long ?? 0);
    if (known > total * 1.05) { return { fault: `the parts add up to ${pct(known / total)} of the total` }; }
    const gone = Math.max(0, 1 - known / total);
    if (gone > 0.5) { return { fault: `the duration is unknown for ${pct(gone)} of the unemployed` }; }
    if (long === undefined || long === null) { return { fault: 'the number for 12 months or more is missing' }; }
    return { value: long / known, gone, withheld };
  };
  const vals = new Map(); const passed = new Map(); let nPassed = 0;
  for (const iso of isoList) {
    const years = [...(tables.get(iso)?.values() ?? [])].sort((a, b) => b.year - a.year); const faults = [];
    for (const t of years) {
      const x = read(t);
      if (x.fault) { if (!faults.some((f) => f.year === t.year)) { faults.push({ year: t.year, fault: x.fault }); } continue; }
      const newer = faults.filter((f) => f.year > t.year);
      vals.set(iso, x.value); if (newer.length) { nPassed++; }
      facts.push(mk(iso, 'long_term_unemployed_share', '', x.value, t.year, 'ilostat_lfs_isco2', `UNE_TUNE_SEX_AGE_DUR_NB_A; sex=SEX_T; DUR_AGGREGATE_MGE12 / ${x.withheld ? '(DUR_AGGREGATE_TOTAL - DUR_AGGREGATE_X)' : 'the sum of all durations given'}; survey ${t.src}`, 'measured', 'm_long_term_share',
        ['Unemployed for 12 months or more, divided by all unemployed whose duration is known, national labour-force survey.', x.gone >= 0.005 ? `The duration is unknown for ${pct(x.gone)} of them.` : '', newer.length === 1 ? `A newer survey was passed over: in ${newer[0].year} ${newer[0].fault}.` : newer.length ? `The newer surveys of ${newer.at(-1).year} to ${newer[0].year} were passed over. In the newest, ${newer[0].fault}.` : ''].filter(Boolean).join(' ')));
      break;
    }
    if (!vals.has(iso) && faults.length) { passed.set(iso, faults); }
  }
  let nFill = 0;
  for (const iso of isoList) {
    if (vals.has(iso)) { continue; }
    const m = clusterMedian(iso, vals); if (!m) { continue; }
    const newest = passed.get(iso)?.[0]; nFill++;
    facts.push(mk(iso, 'long_term_unemployed_share', '', m.value, cy.get(iso) ?? YEAR, 'ilostat_lfs_isco2', 'median of ' + m.n + ' countries (' + m.level + ') of UNE_TUNE_SEX_AGE_DUR_NB_A', 'estimated', 'm_fill_cluster_median',
      newest ? `No usable value for this country since ${FROM}: in the survey of ${newest.year} ${newest.fault}. Median of similar countries.` : 'No published value for this country since ' + FROM + '; ' + donorWords(m.level, false)));
  }
  console.log('long_term_unemployed_share', 'published', vals.size, 'of them from an earlier year', nPassed, 'filled', nFill);
}

// self-employed: ILO modelled, year 2025
{
  const tot = new Map(); const slf = new Map();
  await streamTable(raw('EMP_2EMP_SEX_STE_NB_A'), (r) => {
    if (r.sex !== 'SEX_T' || +r.time !== (cy.get(r.ref_area) ?? YEAR)) { return; }
    if (r.classif1 === 'STE_AGGREGATE_TOTAL') { tot.set(r.ref_area, +r.obs_value); }
    if (r.classif1 === 'STE_AGGREGATE_SLF') { slf.set(r.ref_area, +r.obs_value); }
  });
  let n = 0;
  for (const iso of isoList) { if (tot.has(iso) && slf.has(iso)) { n++; facts.push(mk(iso, 'self_employed_share', '', slf.get(iso) / tot.get(iso), cy.get(iso) ?? YEAR, 'ilostat_modelled_2026nov', 'EMP_2EMP_SEX_STE_NB_A; sex=SEX_T; STE_AGGREGATE_SLF / STE_AGGREGATE_TOTAL', 'modelled', '', 'Employers and own-account workers as a share of all workers.')); } }
  console.log('self_employed_share', n);
}

// ---- employment by sector
const sectors = readTable('data/taxonomy/sectors.csv');
const divSector = new Map(); for (const s of sectors) { for (const d of s.isic4.split(';')) { divSector.set(d, s.id); } }
const sectionsOf = new Map(); // section -> sector ids
for (const [d, s] of divSector) { if (!sectionsOf.has(d[0])) { sectionsOf.set(d[0], new Set()); } sectionsOf.get(d[0]).add(s); }
const modSec = new Map();
await streamTable(raw('EMP_2EMP_SEX_ECO_NB_A'), (r) => {
  if (r.sex !== 'SEX_T' || +r.time !== (cy.get(r.ref_area) ?? YEAR) || !/^ECO_ISIC4_[A-U]$/.test(r.classif1)) { return; }
  if (!modSec.has(r.ref_area)) { modSec.set(r.ref_area, new Map()); }
  modSec.get(r.ref_area).set(r.classif1.slice(10), +r.obs_value * 1000);
});
const survey = new Map(); // iso -> key -> {year, src, div: Map, total}
await streamTable(raw('EMP_TEMP_SEX_EC2_NB_A'), (r) => {
  if (r.sex !== 'SEX_T' || +r.time < FROM) { return; }
  const m = r.classif1.match(/^EC2_ISIC4_(?:([A-U]\d\d)|(TOTAL))$/); if (!m) { return; }
  const key = r.time + '|' + r.source;
  if (!survey.has(r.ref_area)) { survey.set(r.ref_area, new Map()); }
  const byKey = survey.get(r.ref_area);
  if (!byKey.has(key)) { byKey.set(key, { year: r.time, src: r.source, div: new Map(), total: 0 }); }
  const e = byKey.get(key); if (m[2]) { e.total = +r.obs_value; } else { e.div.set(m[1], +r.obs_value); }
});
const own = new Map(); // iso -> {year, src, share: Map(section -> Map(sector -> share))}
for (const [iso, byKey] of survey) {
  let best = null;
  for (const e of byKey.values()) {
    const sum = [...e.div.values()].reduce((a, b) => a + b, 0);
    if (!e.total || sum / e.total < 0.95) { continue; }
    e.cov = sum / e.total;
    if (!best || +e.year > +best.year || (e.year === best.year && e.cov > best.cov)) { best = e; }
  }
  if (!best) { continue; }
  const sh = new Map();
  for (const [sec, ss] of sectionsOf) {
    const secTot = [...best.div].filter(([d]) => d[0] === sec).reduce((a, [, v]) => a + v, 0);
    if (!secTot) { continue; }
    const m = new Map();
    for (const s of ss) { m.set(s, [...best.div].filter(([d]) => divSector.get(d) === s && d[0] === sec).reduce((a, [, v]) => a + v, 0) / secTot); }
    sh.set(sec, m);
  }
  own.set(iso, { year: best.year, src: best.src, sh });
}
// DR Congo's survey of 2012 counts 3.0 million people in warehouses (H52) and nobody in road transport (H49), a coding fault: similar countries say how section H divides.
own.get('COD')?.sh.delete('H');
let nOwn = 0; let nCl = 0;
for (const iso of isoList) {
  const sec = modSec.get(iso); if (!sec) { continue; }
  const o = own.get(iso);
  const acc = new Map(sectors.map((s) => [s.id, 0])); const notes = [];
  for (const [section, ss] of sectionsOf) {
    const v = sec.get(section) ?? 0;
    let shares = o?.sh.get(section);
    if (!shares) {
      if (ss.size === 1) { shares = new Map([[[...ss][0], 1]]); } else {
        shares = new Map(); let t = 0;
        for (const s of ss) {
          const vals = new Map([...own].filter(([, x]) => x.sh.get(section)).map(([j, x]) => [j, x.sh.get(section).get(s) ?? 0]));
          const m = clusterMedian(iso, vals); shares.set(s, m.value); t += m.value; notes.push(`section ${section}: median of ${m.n} surveyed countries (${m.level})`);
        }
        for (const [s, x] of shares) { shares.set(s, x / t); }
      }
    }
    for (const [s, p] of shares) { acc.set(s, acc.get(s) + v * p); }
  }
  const tot = [...acc.values()].reduce((a, b) => a + b, 0);
  const how = o && notes.length === 0 ? 'own' : 'cluster'; if (how === 'own') { nOwn++; } else { nCl++; }
  for (const [s, v] of acc) {
    facts.push(mk(iso, 'employment_by_sector', s, v / tot, o ? +o.year : (cy.get(iso) ?? YEAR), o ? 'ilostat_lfs_isco2' : 'ilostat_modelled_2026nov',
      (o ? `EMP_TEMP_SEX_EC2_NB_A (survey ${o.src}, ${o.year}) for the split inside ISIC sections; ` : 'split by cluster medians of EMP_TEMP_SEX_EC2_NB_A; ') + 'EMP_2EMP_SEX_ECO_NB_A for the sections', 'estimated', how === 'own' ? 'm_sector_split_own' : 'm_sector_split_cluster', how === 'own' ? 'ILO modelled employment by ISIC section, split into kinds of business with the survey of this country.' : `Sections split with medians of similar countries: ${[...new Set(notes)].join('; ') || 'no survey for this country'}.${iso === 'COD' ? ' The survey of 2012 counts 3.0 million people in warehouses and nobody in road transport, a coding fault, so its split of transport is not used.' : ''}`));
  }
}
console.log('employment_by_sector own', nOwn, 'cluster', nCl);
for (const r of facts) { if (r.indicator === 'employment_by_sector' && r.value === 0) { r.note += ' Zero here means too few people in the survey to count, not that nobody works in this kind of business.'; } }
// Jobs by kind of business that economy_sectors_tiva.mjs (OECD trade tables) or labour_sectors_workplace.mjs (jobs where
// people work, in Singapore and Luxembourg) write are left to them; the survey-based rows are kept in
// data/raw/tiva/ilo_employment_by_sector.csv, because those scripts start from them.
const covered = new Set(['data/facts/economy_sectors_tiva.csv', 'data/facts/labour_sectors_workplace.csv', 'data/facts/labour_japan.csv','data/facts/labour_congo.csv'].flatMap((f) => (existsSync(f) ? readCovered(f, 'utf8').split('\n') : [])).filter((l) => l.split(',')[1] === 'employment_by_sector').map((l) => l.split(',')[0] + '|' + l.split(',')[2]));
const isCovered = (r) => r.indicator === 'employment_by_sector' && covered.has(r.iso3 + '|' + r.category);
// Keep the raw survey baseline distinct from the allocations made by
// labour_missing_jobs. A refresh with changed inputs needs a fresh review.
const retained = readTable('data/facts/labour_more.csv').filter(r=>r.method_id==='m_missing_industry_workers');
if(retained.length){
 const key=({iso3,category})=>iso3+'|'+category;
 const earlier=new Map(readTable('data/raw/tiva/ilo_employment_by_sector.csv').map(r=>[key(r),r]));
 const current=new Map(facts.filter(r=>r.indicator==='employment_by_sector').map(r=>[key(r),r]));
 for(const r of retained){
  const before=earlier.get(key(r));
  const now=current.get(key(r));
  if(!before||!now||before.locator!==now.locator||Number(before.value)!==Number(now.value)){
   throw new Error('Review the changed employment inputs for '+key(r)+' before allocating missing jobs');
  }
  covered.add(key(r));
 }
}
writeFileSync('data/raw/tiva/ilo_employment_by_sector.csv', F_HEAD.join(',') + '\n' + facts.filter((r) => r.indicator === 'employment_by_sector').map((r) => F_HEAD.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
writeFileSync('data/facts/labour_more.csv', F_HEAD.join(',') + '\n' + facts.filter((r) => !isCovered(r)).concat(retained).map((r) => F_HEAD.map((h) => quote(r[h])).join(',')).join('\n') + '\n');
console.log('rows', facts.length);
await save();
