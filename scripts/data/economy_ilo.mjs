// Labour income share and unemployment-benefit coverage from ILOSTAT.
// Run: node scripts/data/economy_ilo.mjs. Reads the live ILOSTAT bulk files, writes data/facts/economy_ilo.csv and data/checks/economy_ilo.csv.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const today = new Date().toISOString().slice(0, 10);
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
mkdirSync('data/raw/ilo', { recursive: true });
function parseCsv(t) {
  const out = [];
  let row = [];
  let f = '';
  let inq = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (inq) {
      if (c === '"') {
        if (t[i + 1] === '"') {
          f += '"';
          i++;
        } else {
          inq = false;
        }
      } else {
        f += c;
      }
    } else if (c === '"') {
      inq = true;
    } else if (c === ',') {
      row.push(f);
      f = '';
    } else if (c === '\n') {
      row.push(f);
      out.push(row);
      row = [];
      f = '';
    } else if (c !== '\r') {
      f += c;
    }
  }
  if (f || row.length) {
    row.push(f);
    out.push(row);
  }
  return out;
}
function load(id) {
  const file = 'data/raw/ilo/' + id + '.csv';
  let text = '';
  for (let a = 0; a < 4 && !text; a++) {
    try {
      text = execFileSync('curl', ['-s', '-f', '-m', '120', '-A', UA, 'https://rplumber.ilo.org/data/indicator/?id=' + id + '&lang=en&type=both&format=.csv&channel=ilostat'], { maxBuffer: 1 << 28 }).toString();
    } catch {
      /* retry */
    }
  }
  if (!text) {
    throw new Error('ILOSTAT download failed for ' + id);
  }
  writeFileSync(file, text);
  const rows = parseCsv(text);
  const h = rows[0] ?? [];
  return rows.slice(1).filter((r) => r.length === h.length).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])));
}
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const facts = [];
const checks = [];
const CH = 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';
const chk = (iso, ind, check, result, note) => [iso, ind, '', check, '', '', '', result, 'job-shock-research-2', today, note].map(q).join(',');

// 1. labour income share, % of GDP, ILO modelled estimates; newest year up to 2025
const best = new Map();
for (const r of load('LAP_2GDP_NOC_RT_A')) {
  const y = Number(r.time);
  if (!keep.has(r.ref_area) || r.obs_value === '' || y > 2025) {
    continue;
  }
  const o = best.get(r.ref_area);
  if (!o || y > o.y) {
    best.set(r.ref_area, { y, v: Number(r.obs_value), status: r.obs_status });
  }
}
for (const [iso, o] of [...best].sort()) {
  const imputed = o.status === 'I';
  facts.push([iso, 'labour_share', '', +(o.v / 100).toFixed(6), 'share_of_gdp', o.y, 'ilo_lis_modelled', 'ILOSTAT LAP_2GDP_NOC_RT_A, labour income share as a percent of GDP, ILO modelled estimates', 'modelled', '',
    imputed ? 'Imputed by ILO from other countries and years, not national data: high uncertainty' : 'Based on national data, harmonised by ILO' + (iso === 'VEN' ? '. Far below every other country, the next lowest has 19%. We have no second source for it, so results for Venezuela are weak' : '')].map(q).join(','));
  checks.push(chk(iso, 'labour_share', 'range', o.v > 5 && o.v < 100 ? 'agrees' : 'differs_open', 'Labour share of GDP between 5% and 100%'));
  checks.push(chk(iso, 'labour_share', 'second_source', 'no_second_source', 'No second publisher series was compared; ILO says imputed values should not be used for country comparison'));
}

// 2. share of the unemployed who receive unemployment benefits (SDG 1.3.1, function unemployment); newest year
const best2 = new Map();
for (const r of load('SDG_0131_SEX_SOC_RT_A')) {
  if (r.classif1 !== 'SOC_CONTIG_UNE' || r.sex !== 'SEX_T' || !keep.has(r.ref_area) || r.obs_value === '') {
    continue;
  }
  const y = Number(r.time);
  const o = best2.get(r.ref_area);
  if (!o || y > o.y) {
    best2.set(r.ref_area, { y, v: Number(r.obs_value) });
  }
}
for (const [iso, o] of [...best2].sort()) {
  facts.push([iso, 'benefit_coverage', '', +(o.v / 100).toFixed(6), 'share', o.y, 'ilo_siq', 'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_UNE, sex=SEX_T', 'measured', '',
    o.v === 0 ? 'Zero means no unemployment benefit scheme or none paying out, as reported to ILO' : ''].map(q).join(','));
  checks.push(chk(iso, 'benefit_coverage', 'range', o.v >= 0 && o.v <= 100 ? 'agrees' : 'differs_open', 'Share between 0 and 100%'));
  checks.push(chk(iso, 'benefit_coverage', 'second_source', 'no_second_source', 'Only the ILO Social Security Inquiry series was read'));
}
writeFileSync('data/facts/economy_ilo.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_ilo.csv', CH + '\n' + checks.join('\n') + '\n');
console.log('labour_share', best.size, 'benefit_coverage', best2.size);
