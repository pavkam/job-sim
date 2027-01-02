// Labour income share and unemployment-benefit coverage from ILOSTAT.
// Run: node scripts/data/economy_ilo.mjs. Reads the live ILOSTAT bulk files, writes data/facts/economy_ilo.csv and data/checks/economy_ilo.csv.
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { finnishUnemployed, finnishCountSource } from './lib/benefit-edition.mjs';
import { curl } from './lib/download.mjs';
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';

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
function load(id, type = 'both') {
  const file = 'data/raw/ilo/' + id + '.csv';
  let text = '';
  for (let a = 0; a < 4 && !text; a++) {
    try {
      curl(['-s', '-f', '-m', '600', '-A', UA, '-o', file, 'https://rplumber.ilo.org/data/indicator/?id=' + id + '&lang=en&type=' + type + '&format=.csv&channel=ilostat']);
      text = readFileSync(file, 'utf8');
    } catch {
      /* retry */
    }
  }
  if (!text) {
    throw new Error('ILOSTAT download failed for ' + id);
  }
  const rows = parseCsv(text);
  const h = rows[0] ?? [];
  return rows.slice(1).filter((r) => r.length === h.length).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]])));
}
const keep = new Set(JSON.parse(readFileSync('data/raw/economy/countries_kept.json', 'utf8')));
const facts = [];
const checks = [];
const CH = 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';
const chk = (iso, ind, check, result, note) => [iso, ind, '', check, '', '', '', result, 'researcher-2', today, note].map(q).join(',');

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

// 2. share of the unemployed who receive unemployment benefits (SDG 1.3.1, function unemployment).
// 2020 and 2021 were pandemic years, when many countries paid people they normally don't. Rule for all countries:
// the newest year from 2022 on; else the newest from 2017 to 2019; else a pandemic year, said in the note; else the newest.
const years2 = new Map();
for (const r of load('SDG_0131_SEX_SOC_RT_A')) {
  if (r.classif1 !== 'SOC_CONTIG_UNE' || r.sex !== 'SEX_T' || !keep.has(r.ref_area) || r.obs_value === '') {
    continue;
  }
  if (!years2.has(r.ref_area)) {
    years2.set(r.ref_area, new Map());
  }
  years2.get(r.ref_area).set(Number(r.time), Number(r.obs_value));
}
const pandemic = (y) => y === 2020 || y === 2021;
/** Unemployment benefits that began recently, from the law that made them. */
const SCHEME_BEGAN = {
  PHL: { year: 2019, why: 'Unemployment benefits began with the Social Security Act of 2018 (Republic Act 11199, Section 14-B, approved 7 February 2019); ILO\'s 0 for 2019 is from before it paid out, so the newer year is used' },
};

// 2b. Where ILO counts means-tested support as an unemployment benefit, the share of the unemployed on insurance alone.
// ILO divides everyone paid any unemployment cash benefit (contributory or not) by the unemployed of the labour force survey.
// The model has means-tested support as a step of its own, so benefit_coverage counts the time-limited insurance only, with
// the same denominator. Where OECD's benefit runs the whole 60 months, that benefit is itself the open-ended one and ILO's
// figure stays. The rest of ILO's figure is support: data/facts/support.csv reads it back from the note.
const readFacts = (path) => parseCsv(readFileSync(path, 'utf8')).slice(1);
const labour = new Map(readFacts('data/facts/labour.csv').map((r) => [r[0] + ' ' + r[1], Number(r[3])]));
const unemployedOf = (iso) => labour.get(iso + ' workforce') * labour.get(iso + ' unemployment_rate');
const pdfText = (name, layout) => execFileSync('pdftotext', ['-q', ...(layout ? ['-layout'] : []), 'data/raw/countries/' + name, '-'], { maxBuffer: 1 << 26 }).toString();
const num = (s) => Number(s.replace(/[.,\s]/g, ''));
const baDec = pdfText('deu_ba_amr202512.pdf').replace(/\s+/g, ' ');
const deAlg = /Dabei haben im Jahresdurchschnitt rund ([\d.]+) Menschen Arbeitslosengeld erhalten und ([\d.]+) waren b/.exec(baDec);
const fiBook = readFileSync('data/raw/countries/fin_yearbook2024.html', 'utf8').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const fiNums = /([\d,]+) Recipients of earnings-related unemployment allowance at year-end ([\d,]+) Recipients of basic unemployment allowance at year-end ([\d,]+) Recipients of labour market subsidy at year-end/.exec(fiBook);
if (!deAlg || !fiNums) {
  throw new Error('BA or Kela counts not found');
}
const INSURANCE = {
  DEU: { recipients: num(deAlg[1]), year: 2025, source: 'deu_ba_amr_2025',
    locator: 'BA Monatsbericht Dezember 2025, p. 8: ' + deAlg[1] + ' drew Arbeitslosengeld (annual average 2025); ' + deAlg[2] + ' were on Bürgergeld',
    what: 'Arbeitslosengeld, time-limited insurance' },
  FIN: { recipients: num(fiNums[1]) + num(fiNums[2]), year: 2024, source: 'fin_unemployment_yearbook_2024',
    locator: 'Statistical Yearbook on Unemployment Protection in Finland 2024, key figures: ' + fiNums[1] + ' on earnings-related and ' + fiNums[2] + ' on basic unemployment allowance at year-end; ' + fiNums[3] + ' on the means-tested labour market subsidy',
    what: 'earnings-related and basic unemployment allowance, both time-limited' },
};
const newest = (ys) => (ys.length ? Math.max(...ys) : undefined);
const best2 = new Map();
for (const [iso, byYear] of years2) {
  const ys = [...byYear.keys()];
  let y = newest(ys.filter((t) => t >= 2022)) ?? newest(ys.filter((t) => t >= 2017 && t <= 2019)) ?? newest(ys.filter(pandemic)) ?? newest(ys);
  // A zero from the year a scheme began, or before, says nothing about today: then the newest later year is used.
  const began = SCHEME_BEGAN[iso];
  if (began && byYear.get(y) === 0 && y <= began.year) {
    y = newest(ys.filter((t) => t > y)) ?? y;
  }
  const left = newest(ys.filter((t) => pandemic(t) && t > y));
  best2.set(iso, { y, v: byYear.get(y), left: left === undefined ? undefined : { y: left, v: byYear.get(left) } });
}
// The United States: ILO's newest is 2021, a pandemic year; the Department of Labor's figure for 2024 is quoted by NELP.
const nelp = readFileSync('data/raw/countries/us_nelp_ui_2025.txt', 'utf8').replace(/\s+/g, ' ');
const usNow = /in 2024, only (\d+) percent of unemployed workers nationwide received UI benefits/.exec(nelp);
if (!usNow) {
  throw new Error('NELP brief: the 2024 share was not found');
}
const insuranceRatio = new Map();
const stockOf = new Map();
for (const [iso, o] of [...best2].sort()) {
  stockOf.set(iso, iso === 'USA' ? Number(usNow[1]) / 100 : o.v / 100);
  const notes = [];
  if (o.v === 0) {
    notes.push('Zero means no unemployment benefit scheme or none paying out, as reported to ILO');
  }
  if (pandemic(o.y)) {
    notes.push((SCHEME_BEGAN[iso] ? o.y + ' is a pandemic year' : 'Only a pandemic year (' + o.y + ') is published') + ', when many countries paid people they normally do not: probably higher than in a normal year');
  }
  if (SCHEME_BEGAN[iso] && o.y > SCHEME_BEGAN[iso].year) {
    notes.push(SCHEME_BEGAN[iso].why);
  }
  if (o.left) {
    notes.push('ILO also has ' + o.left.y + ' (' + o.left.v.toFixed(1) + '%), a pandemic year, not used');
  }
  if (iso === 'USA') {
    const v = Number(usNow[1]);
    facts.push([iso, 'benefit_coverage', '', v / 100, 'share', 2024, 'nelp_ui_2025', 'Page 1: in 2024, only 27 percent of unemployed workers nationwide received UI benefits (from Department of Labor data)', 'measured', '',
      'ILO has ' + o.y + ' (' + o.v.toFixed(1) + '%), a pandemic year, not used. States range from 9% (Kentucky) to 59% (Minnesota)'].map(q).join(','));
    checks.push(chk(iso, 'benefit_coverage', 'range', v >= 0 && v <= 100 ? 'agrees' : 'differs_open', 'Share between 0 and 100%'));
    continue;
  }
  const ins = INSURANCE[iso];
  if (ins) {
    const unemployed = iso === 'FIN' ? finnishUnemployed : unemployedOf(iso);
    const share = +Math.min(1, ins.recipients / unemployed).toFixed(4);
    insuranceRatio.set(iso, share);
    facts.push([iso, 'benefit_coverage', '', share, 'share', ins.year, ins.source, iso === 'FIN' ? ins.locator + '. ' + finnishCountSource : ins.locator + '; over ' + Math.round(unemployed) + ' unemployed (ILO modelled labour force x unemployment rate, 2025)', iso === 'FIN' ? 'estimated' : 'measured', iso === 'FIN' ? 'm_december_insurance' : 'm_benefit_insurance_only',
      'Insurance only. ILO figure ' + (o.v / 100).toFixed(4) + ' (' + o.y + ') also counts means-tested support; insurance ratio ' + share + '. ' + ins.what + '. Benefit recipients are counted by the agency, the unemployed by survey: they are not quite the same people'].map(q).join(','));
    checks.push(chk(iso, 'benefit_coverage', 'range', share >= 0 && share <= 1 ? 'agrees' : 'differs_open', 'Share between 0 and 1'));
    checks.push([iso, 'benefit_coverage', '', 'second_source', 'ilo_siq', (o.v / 100).toFixed(4), (100 * (o.v / 100 - share) / share).toFixed(2), 'differs_explained', 'researcher-2', today, 'ILO counts means-tested support too (UN SDG metadata 1.3.1a: recipients of unemployment cash benefits, contributory or not, over the unemployed)'].map(q).join(','));
    continue;
  }
  facts.push([iso, 'benefit_coverage', '', +(o.v / 100).toFixed(6), 'share', o.y, 'ilo_siq', 'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_UNE, sex=SEX_T', 'measured', '',
    notes.join('. ')].map(q).join(','));
  checks.push(chk(iso, 'benefit_coverage', 'range', o.v >= 0 && o.v <= 100 ? 'agrees' : 'differs_open', 'Share between 0 and 100%'));
  checks.push(chk(iso, 'benefit_coverage', 'second_source', 'no_second_source', 'Only the ILO Social Security Inquiry series was read'));
}

// 2c. Rule (c): where ILO is 0.9 or more, OECD's benefit is time-limited and no national count was opened, ILO stays and is flagged.
const oecdMonths = new Map(readFacts('data/facts/economy_oecd.csv').filter((r) => r[1] === 'benefit_months' && r[2] === '').map((r) => [r[0], Number(r[3])]));
const paidMonths = new Map(readFacts('data/facts/economy_benefit_laws.csv').filter(r=>r[1]==='benefit_paid_months').map(r=>[r[0],Number(r[3])]));
const filledMonths = new Map(readFacts('data/facts/economy_filled.csv').filter((r) => r[1] === 'benefit_months' && r[2] === '').map((r) => [r[0], Number(r[3])]));
for (const [iso, v] of stockOf) {
  if (v >= 0.9 && !INSURANCE[iso] && (oecdMonths.get(iso) ?? 60) < 60) {
    checks.push(chk(iso, 'benefit_coverage', 'second_source', 'differs_open', 'ILO counts means-tested support too, and the insurance benefit here is time-limited (OECD ' + oecdMonths.get(iso) + ' months): insurance alone is probably lower. No national count of recipients was opened yet'));
  }
}

// 3. Share of people who have just lost a job who get the insurance benefit. The stock above holds the long-term unemployed,
// whose benefit ended, and first-time job seekers, so it is too low for them.
// Measured: Germany from the agency's monthly inflows; the United States from the Displaced Worker Supplements (cohorts research).
const flowsDe = Array.from({ length: 12 }, (_, i) => {
  const t = pdfText('deu_ba_amr2025' + String(i + 1).padStart(2, '0') + '.pdf', true);
  const seg = t.slice(t.indexOf('5.4 Zugang in und Abgang aus Arbeitslosigkeit nach L'));
  const all = /Insgesamt\s*\n\s*\nDeutschland\s+[\d.]+\s+([\d.]+)/.exec(seg);
  const ins = /SGB III\s*\n\s*\nDeutschland\s+[\d.]+\s+([\d.]+)/.exec(seg);
  if (!all || !ins) {
    throw new Error('BA monthly report ' + (i + 1) + ': table 5.4 not found');
  }
  return [num(all[1]), num(ins[1])];
});
const deFromWork = flowsDe.reduce((s, [a]) => s + a, 0);
const deIntoInsurance = flowsDe.reduce((s, [, b]) => s + b, 0);
const cohorts = readFileSync('docs/research/cohorts.md', 'utf8');
const usDws = /\| Got unemployment insurance \| \d+% \| \d+% \| (\d+)% \|/.exec(cohorts);
if (!usDws) {
  throw new Error('cohorts.md: the share of displaced workers on insurance was not found');
}
const RIGHT_MEASURED = {
  DEU: { v: deIntoInsurance / deFromWork, year: 2025, source: 'deu_ba_amr_2025',
    locator: 'BA Monatsberichte January to December 2025, table 5.4: inflows into unemployment from work ' + deFromWork + ', of them into the insurance branch (SGB III) ' + deIntoInsurance,
    note: 'Share of those who became unemployed from work in 2025 who entered the insurance branch. A few there have no claim, so slightly high', method: 'm_benefit_inflow_share' },
  USA: { v: Number(usDws[1]) / 100, year: 2025, source: 'cps_dws_2026',
    locator: 'CPS Displaced Worker Supplements January 2020 to 2026, layoffs 2017 to 2025: share who received unemployment insurance (docs/research/cohorts.md, section 1, all displaced)',
    note: 'Displaced workers: plant closings, slack work, position abolished', method: '' },
};
// Elsewhere: the stock ratio over the part of the unemployed who worked before and are still within the benefit's duration.
const CAP = Math.max(...Object.values(RIGHT_MEASURED).map((m) => m.v));
const prevWork = new Map();
for (const r of load('UNE_TUNE_SEX_CAT_NB_A', 'code')) {
  const y = Number(r.time);
  if (r.sex !== 'SEX_T' || r.obs_value === '' || y < 2015) {
    continue;
  }
  const o = prevWork.get(r.ref_area) ?? new Map();
  prevWork.set(r.ref_area, o);
  const e = o.get(y) ?? {};
  o.set(y, e);
  e[r.classif1] = Number(r.obs_value);
}
const BANDS = { MLT1: [0, 1], MGE1LT3: [1, 3], MGE3LT6: [3, 6], MGE6LT12: [6, 12], MGE12LT24: [12, 24], MGE24: [24, Infinity] };
const AGG = { MLT6: [0, 6], MGE6LT12: [6, 12], MGE12: [12, Infinity] };
const durations = new Map();
for (const r of load('UNE_TUNE_SEX_AGE_DUR_NB_A', 'code')) {
  const y = Number(r.time);
  if (r.sex !== 'SEX_T' || (r.classif1 !== 'AGE_YTHADULT_YGE15' && r.classif1 !== 'AGE_AGGREGATE_YGE15') || r.obs_value === '' || y < 2015) {
    continue;
  }
  const o = durations.get(r.ref_area) ?? new Map();
  durations.set(r.ref_area, o);
  const e = o.get(y) ?? {};
  o.set(y, e);
  e[r.classif2] = Number(r.obs_value);
}
/** Share of the unemployed out of work for less than so many months, from the newest year with all bands; within a band evenly. */
function within(iso, months) {
  const o = durations.get(iso);
  if (!o) {
    return undefined;
  }
  for (const y of [...o.keys()].sort((a, b) => b - a)) {
    const e = o.get(y);
    for (const [prefix, bands] of [['DUR_DETAILS_', BANDS], ['DUR_AGGREGATE_', AGG]]) {
      const parts = Object.entries(bands).map(([k, b]) => [b, e[prefix + k]]);
      if (parts.some(([, v]) => v === undefined)) {
        continue;
      }
      const total = parts.reduce((s, [, v]) => s + v, 0);
      if (total <= 0) {
        continue;
      }
      if (months >= 60) {
        return { y, v: 1 };
      }
      const v = parts.reduce((s, [[lo, hi], n]) => s + (n / total) * (months >= hi ? 1 : months <= lo || hi === Infinity ? 0 : (months - lo) / (hi - lo)), 0);
      return { y, v };
    }
  }
  return undefined;
}
function workedBefore(iso) {
  const o = prevWork.get(iso);
  for (const y of [...(o?.keys() ?? [])].sort((a, b) => b - a)) {
    const e = o.get(y);
    if (e.CAT_UNE_PRE !== undefined && e.CAT_UNE_FJS !== undefined && e.CAT_UNE_PRE + e.CAT_UNE_FJS > 0) {
      return { y, v: e.CAT_UNE_PRE / (e.CAT_UNE_PRE + e.CAT_UNE_FJS) };
    }
  }
  return undefined;
}
let rightCount = 0;
for (const [iso, v0] of [...stockOf].sort()) {
  const stock = insuranceRatio.get(iso) ?? v0;
  const m = RIGHT_MEASURED[iso];
  if (m) {
    facts.push([iso, 'benefit_right_after_job_loss', '', +m.v.toFixed(4), 'share', m.year, m.source, m.locator, 'measured', m.method, m.note].map(q).join(','));
    checks.push(chk(iso, 'benefit_right_after_job_loss', 'range', m.v >= stock && m.v <= 1 ? 'agrees' : 'differs_open', 'Between the share of all unemployed on the benefit (' + stock + ') and 1'));
    rightCount++;
    continue;
  }
  if (stock === 0) {
    facts.push([iso, 'benefit_right_after_job_loss', '', 0, 'share', best2.get(iso).y, 'ilo_siq', 'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_UNE: 0', 'estimated', 'm_benefit_right_after_job_loss', 'The survey records zero recipients. We use zero as a proxy for take-up after job loss. Some workers may have a legal right to claim.'].map(q).join(','));
    checks.push(chk(iso, 'benefit_right_after_job_loss', 'range', 'agrees', 'Zero, like the share of all unemployed on benefits'));
    rightCount++;
    continue;
  }
  const months = paidMonths.get(iso) ?? oecdMonths.get(iso) ?? filledMonths.get(iso);
  const w = months === undefined ? undefined : within(iso, months);
  const p = workedBefore(iso);
  if (!w || !p || w.v * p.v <= 0) {
    continue;
  }
  const raw = stock / (w.v * p.v);
  const capped = raw > 1;
  const v = Math.max(stock, capped ? CAP : raw);
  facts.push([iso, 'benefit_right_after_job_loss', '', +v.toFixed(4), 'share', Math.max(w.y, p.y), 'ilostat_une',
    (iso === 'FIN' ? 'December 2024 insurance ratio ' : 'Benefit share of all unemployed ') + stock + ' / (worked before ' + p.v.toFixed(3) + ' (' + p.y + ', UNE_TUNE_SEX_CAT_NB_A) x out of work under ' + months + ' months ' + w.v.toFixed(3) + ' (' + w.y + ', UNE_TUNE_SEX_AGE_DUR_NB_A))',
    'estimated', 'm_benefit_right_after_job_loss',
    (capped ? 'The formula gives ' + raw.toFixed(2) + ', more than everyone: the count of recipients and the survey count of the unemployed do not match here. Set to the highest measured value, ' + CAP.toFixed(2) + '. ' : '') +
    (oecdMonths.has(iso) ? '' : 'The duration of benefits is itself estimated. ') + 'Tested where it is measured, the formula runs 14% (USA) and 21% (Germany) high'].map(q).join(','));
  checks.push(chk(iso, 'benefit_right_after_job_loss', 'range', v >= stock && v <= 1 ? 'agrees' : 'differs_open', 'Between the share of all unemployed on the benefit and 1'));
  if (capped) {
    checks.push(chk(iso, 'benefit_coverage', 'range', 'differs_open', 'Recipients over survey unemployed is more than the unemployed who worked before and are within the benefit duration (' + raw.toFixed(2) + ' times): the two counts do not cover the same people'));
  }
  rightCount++;
}
writeFileSync('data/facts/economy_ilo.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_ilo.csv', CH + '\n' + checks.join('\n') + '\n');
console.log('labour_share', best.size, 'benefit_coverage', best2.size, 'benefit_right_after_job_loss', rightCount, 'cap', CAP.toFixed(3));
await save();
