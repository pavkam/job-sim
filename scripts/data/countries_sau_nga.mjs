// Facts of Saudi Arabia and Nigeria: foreign workers, homes, losing work, state income.
// Reads the downloads in data/raw/countries_sau and data/raw/countries_nga (fetch them with the URLs in
// data/sources/countries_sau_nga.csv; the file name used for each is the first argument of read() or has() below),
// finds each number in the publisher's own text, checks it and writes the facts.
// Run: node scripts/data/countries_sau_nga.mjs          writes data/build/countries_sau_nga.csv, for the check
//      node scripts/data/countries_sau_nga.mjs --land   writes data/facts/countries_sau_nga.csv
// Needs pdftotext for the PDFs. Downloads are data: they are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const RAW = 'data/raw';
const READ = '2026-12-29';

/** The text of a download, with all runs of white space made one space. */
const cache = new Map();
function text(name) {
  if (!cache.has(name)) {
    const path = `${RAW}/${name}`;
    const raw = name.endsWith('.pdf')
      ? execFileSync('pdftotext', ['-layout', '-q', path, '-'], { maxBuffer: 1 << 28 }).toString('utf8')
      : readFileSync(path, 'utf8')
          .replace(/<(script|style|noscript)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
          .replace(/<[^>]+>/g, ' ')
          .replace(/&nbsp;|&#160;/g, ' ')
          .replace(/&amp;/g, '&');
    cache.set(name, raw.replace(/\s+/g, ' '));
  }
  return cache.get(name);
}

/** Fails unless a pattern is in a download: for rules written in words. */
function has(name, pattern) {
  if (!pattern.test(text(name))) {
    throw new Error(`${name}: ${pattern} not found`);
  }
}

/** All numbers captured by a pattern in a download; fails if it isn't there. */
function readAll(name, pattern) {
  const found = pattern.exec(text(name));
  if (!found) {
    throw new Error(`${name}: ${pattern} not found`);
  }
  return found.slice(1).map(s => Number(s.replace(/,/g, '')));
}
const read = (name, pattern) => readAll(name, pattern)[0];

function expect(what, value, low, high) {
  if (!(value >= low && value <= high)) {
    throw new Error(`${what} = ${value}, outside ${low} to ${high}`);
  }
  return value;
}

const round = (x, digits = 4) => Number(x.toPrecision(digits));
const rows = [];
function fact(iso3, indicator, category, value, unit, year, source, locator, quality, method, note) {
  rows.push({ iso3, indicator, category, value: round(value), unit, year, source, locator, quality, method, note });
}

// Exchange rates, LCU per US$, period average (World Bank PA.NUS.FCRF).
const fx = JSON.parse(readFileSync(`${RAW}/countries_sau/wdi_fx_sau_nga.json`, 'utf8'))[1];
const rate = (iso3, year) => {
  const row = fx.find(r => r.countryiso3code === iso3 && r.date === String(year));
  if (!row?.value) {
    throw new Error(`no exchange rate for ${iso3} ${year}`);
  }
  return row.value;
};

// ---------------- Saudi Arabia ----------------
const SAU = 'countries_sau';

// Workers by nationality, register data of GASTAT (social insurance, civil service, domestic workers), Q3 2025.
const [, , sauS, , , nonSaudi, , , total] = readAll(`${SAU}/grc_employed_nat.pdf`,
  /Q2 2025 ([\d,]+) ([\d,]+) ([\d,]+) ([\d,]+) ([\d,]+) ([\d,]+) ([\d,]+) ([\d,]+) ([\d,]+) Q3 Source/);
has(`${SAU}/grc_employed_nat.pdf`, /in civil service and as domestic workers/);
expect('SAU Saudis + non-Saudis = all employed', sauS + nonSaudi - total, 0, 0);
expect('SAU employed (millions)', total / 1e6, 15, 22);
fact('SAU', 'foreign_worker_share', '', nonSaudi / total, 'share', 2025,
  'glmm_sau_employed_nat', `Employed population by nationality, Q3 2025: non-Saudis ${nonSaudi}, all ${total}`, 'measured', 'm_foreign_worker_share_sau',
  `Register counts: social insurance, civil service and domestic workers. Military and security staff and workers in no register are left out. Of the non-Saudis, ${read(`${SAU}/grc_nonsaudi_employed.pdf`, /Q3 (?:[\d,]+ ){22}([\d,]+) 2025 Source/)} are in social insurance; the rest are domestic workers and non-Saudis in the civil service.`);

// Home ownership of Saudi households, Housing Program annual report 2024 (as reported by the Saudi Press Agency).
const sauOwn = read(`${SAU}/sgz_654597.html`, /Saudi household ownership rate reached (\d+\.\d) percent by the end of 2024/);
expect('SAU home ownership (%)', sauOwn, 40, 90);
fact('SAU', 'home_ownership_rate', '', sauOwn / 100, 'share', 2024,
  'sgz_housing_2024', 'Saudi household ownership rate 65.4 percent by the end of 2024, from the Housing Program annual report 2024', 'measured', '',
  'Saudi households only, about half of all households. Foreign households are not counted and no ownership figure for them was found. The central bank gives over 66% for the end of 2025.');

// End-of-service award: half a month of pay for each of the first five years, a month for each later year.
has(`${SAU}/hrsd_317.html`, /a half-month wage for each of the first five years and a one-month wage for each year of the following years/);
fact('SAU', 'severance_months_per_year', '', 0.5, 'months', 2020,
  'hrsd_eos', 'End-of-service award regulations: a half-month wage for each of the first five years, a one-month wage for each later year', 'measured', '',
  'One month a year after five years. Paid on the last wage, for parts of a year too. A worker who resigns gets none before two years, a third from two to five, two thirds from five to ten.');

// Unemployment insurance under the Social Insurance Law of 2024 (Part 4, Articles 43 to 48).
const SIL = `${SAU}/misa_social_insurance_law.pdf`;
has(SIL, /The maximum period for the payment of compensation shall be 12 consecutive or non-consecutive months/);
has(SIL, /Compensation under the unemployment insurance branch shall be 60 percent of the average monthly wages to be paid for each of the first three months and 50 percent/);
has(SIL, /He must be a Saudi national/);
fact('SAU', 'jobless_support_months', '', 12, 'months', 2024,
  'sau_sil_2024', 'Social Insurance Law, Article 47: at most 12 months for each claim', 'measured', '',
  'Saudis only, after at least 12 months of work in the last 36, not when they resigned or were dismissed for their own fault. Pays 60% of the average wage of the last 24 months for three months, then 50% (Article 48).');
const [cap1, cap2] = readAll(SIL, /nine thousand riyals \(SAR (\d,\d{3})\) for each of the first three months and seven thousand and five hundred riyals \(SAR (\d,\d{3})\) for each additional month/);
const capSar = 3 * cap1 + 9 * cap2;
expect('SAU most one claim pays (SAR)', capSar, 50000, 150000);
fact('SAU', 'jobless_support_cap_usd', '', capSar / rate('SAU', 2025), 'usd', 2025,
  'sau_sil_2024', `Social Insurance Law, Article 48 (3): at most SAR ${cap1} a month for three months and SAR ${cap2} for nine more, SAR ${capSar} in all`, 'measured', 'm_saned_cap_total',
  `SAR ${capSar} at the 2025 average rate of the World Bank (PA.NUS.FCRF), ${rate('SAU', 2025)} riyals a dollar.`);

// Oil in the state's income, 2025, from the central bank.
const nonOil = read(`${SAU}/sama_fsr_2026.pdf`, /non-oil revenues increased by 0\.6 percent, constituting (\d+\.\d) percent of total revenue/);
expect('SAU non-oil share of revenue (%)', nonOil, 20, 80);
{
  fact('SAU', 'resource_share_revenue', '', 1 - nonOil / 100, 'share', 2025,
    'sama_fsr_2026', 'Financial Stability Report 2026, section on public finance: non-oil revenues 45.4 percent of total revenue in 2025', 'measured', 'm_oil_share_revenue',
    'Oil revenues fell 19.8% in 2025 and the deficit was SAR 276.6 billion, 5.8% of GDP. In the third quarter of 2026 oil was 45% of revenue (Ministry of Finance).');
}

// ---------------- Nigeria ----------------
const NGA = 'countries_nga';

// The Pension Commission's copy of the Act is set in a font whose letters are shifted: capitals by 11, small letters by 16,
// digits by 6, brackets by 4. Shifting them back gives the words; nothing else in the file is changed.
const unshift = s => s.replace(/[$%*-3]|[6-O]|[Q-j]/g, ch => {
  const c = ch.charCodeAt(0);
  return String.fromCharCode(c >= 81 ? c + 16 : c >= 54 ? c + 11 : c >= 42 ? c + 6 : c + 4);
});
cache.set(`${NGA}/pencom_pra_2014.pdf`, unshift(text(`${NGA}/pencom_pra_2014.pdf`)));
const PRA = `${NGA}/pencom_pra_2014.pdf`;
has(PRA, /a\s*minimum\s*of\s*ten\s*per\s*cent\s*by\s*the\s*employer\S?\s*and\s*\(b\)\s*a\s*minimum\s*of\s*eight\s*per\s*cent\s*by\s*the\s*employee/);
fact('NGA', 'pension_contribution_rate', '', 0.18, 'share', 2014,
  'nga_pra_2014', 'Pension Reform Act 2014, section 4 (1): at least 10% of monthly pay by the employer and 8% by the employee', 'measured', '',
  'A minimum; employer and worker may agree on more. The savings sit in the worker\'s own retirement savings account.');
has(PRA, /withdraw\s*an\s*amount\s*of\s*money\s*not\s*exceeding\s*25\s*per\s*cent\s*of\s*the\s*total\s*amount\s*credited\s*to\s*his\s*retirement\s*savings\s*account/);
has(PRA, /only\s*be\s*made\s*after\s*four\s*months\s*of\s*such\s*retirement\s*or\s*cessation\s*of\s*employment/);

// Homes owned, General Household Survey panel, wave 5 (2023/24).
const ngaOwn = read(`${NGA}/nbs_ghs_w5_report.pdf`, /survey shows that (\d+\.\d) percent of households own their/);
expect('NGA home ownership (%)', ngaOwn, 40, 95);
fact('NGA', 'home_ownership_rate', '', ngaOwn / 100, 'share', 2024,
  'nbs_ghs_w5', 'General Household Survey panel wave 5, summary of housing: 70.4 percent of households own their homes', 'measured', '',
  'Rural 80.1%, urban 49.1%.');

// Rent in advance, Lagos State Tenancy Law 2011, section 4 (1), quoted in a law firm's article.
has(`${NGA}/jdsupra_lagos_tenancy.pdf`, /rent in excess of six \(6\) months for a monthly tenant and one \(1\) year for a yearly tenant/);
fact('NGA', 'rent_advance_months_max', '', 12, 'months', 2011,
  'lagos_tenancy_2011', 'Lagos State Tenancy Law 2011, section 4 (1), as quoted: at most one year of rent from a sitting yearly tenant, six months from a monthly one', 'measured', '',
  'Lagos State only, and not in the districts the law leaves out, such as Ikoyi. The limit is for sitting tenants. Other states were not opened.');

// Crude oil in goods sold abroad, 2025 (foreign trade statistics of the statistics bureau, as reported).
const [crude, nonCrude, nonOilGoods] = readAll(`${NGA}/nairametrics_trade_2025.html`,
  /Crude oil exports were valued at N(\d+\.\d+) trillion, accounting for 55\.72% share of export earnings\. Non-crude oil exports totalled N(\d+\.\d+) trillion, including N(\d+\.\d+) trillion from non-oil products/);
expect('NGA crude share of exports (%)', 100 * crude / (crude + nonCrude), 55.6, 55.8);
fact('NGA', 'goods_export_share', 'oil', crude / (crude + nonCrude), 'share', 2025,
  'nairametrics_trade_2025', `Foreign trade in 2025: crude oil exports N${crude} trillion of N${round(crude + nonCrude)} trillion`, 'measured', 'm_goods_export_share_nga',
  `Crude oil only. Gas, fuels and other oil products are in the rest: goods other than oil and gas were N${nonOilGoods} trillion, ${Math.round(100 * nonOilGoods / (crude + nonCrude))}%.`);

// Oil in the federation's income, 2025, from the four quarterly economic reports of the central bank.
// The third-quarter report could not be found; its totals come back from the changes the fourth-quarter report gives.
const cbn = q => `${NGA}/cbn_${q}_2025_er.pdf`;
const [g1, o1] = readAll(cbn('q1'), /At ₦(\d+\.\d+) trillion, provisional gross federation account receipts[^]*?Oil revenue rose by 25\.05 per cent to ₦(\d+\.\d+) trillion/);
const [g2, n2] = readAll(cbn('q2'), /At ₦(\d+\.\d+) trillion, provisional gross Federation Revenue Federation Account receipts[^]*?Non-oil revenue, at ₦(\d+\.\d+) trillion/);
const [g4, g4drop, o4, o4drop] = readAll(cbn('q4'), /Federation Account fell to ₦(\d+\.\d+) trillion, a (\d+\.\d+) per cent decline from the level in Q32025[^]*?At ₦(\d+\.\d+) trillion, oil revenue fell by (\d+\.\d+) per cent, relative to the level in Q32025/);
const g3 = g4 / (1 - g4drop / 100);
const o3 = o4 / (1 - o4drop / 100);
const oilYear = o1 + (g2 - n2) + o3 + o4;
const grossYear = g1 + g2 + g3 + g4;
expect('NGA oil share of federation revenue 2025', oilYear / grossYear, 0.25, 0.45);
fact('NGA', 'resource_share_revenue', '', oilYear / grossYear, 'share', 2025,
  'cbn_er_2025', `Economic reports Q1, Q2 and Q4 2025, federation account: oil N${round(oilYear)} trillion of N${round(grossYear)} trillion gross federation revenue`, 'measured', 'm_oil_share_revenue_nga',
  `Quarters: ${round(o1 / g1, 3)}, ${round((g2 - n2) / g2, 3)}, ${round(o3 / g3, 3)}, ${round(o4 / g4, 3)}. Gross federation revenue, provisional. The third quarter is worked out from the fourth-quarter report.`);

// ---------------- write ----------------
const columns = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'];
const cell = v => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const keys = ['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source', 'locator', 'quality', 'method', 'note'];
const out = [columns.join(','), ...rows.map(r => keys.map(k => cell(r[k])).join(','))].join('\n') + '\n';
const target = process.argv.includes('--land') ? 'data/facts' : 'data/build';
mkdirSync(target, { recursive: true });
writeFileSync(`${target}/countries_sau_nga.csv`, out);
console.log(`${rows.length} facts to ${target}, read ${READ}`);
