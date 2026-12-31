// Inflation targets of central banks, the centre a year as a share (0.03 for 3%), for the money block (docs/MONEY.md):
// the rule for high inflation compares inflation with the target. Each figure is read on the central bank's own page or
// report; the script fetches it and stops unless the quoted sentence is there. Where a bank gives only a range, the
// centre is its midpoint (method m_target_midpoint). Euro members take the ECB's target. A page that refuses programs
// on the day is reported and left out, never filled. Run: node scripts/data/economy_inflation_target.mjs (RESUME=1 reuses
// data/raw/money/targets). Writes data/facts, data/checks, data/sources and data/methods economy_inflation_target.csv.
// Downloads are parsed, never executed. Needs pdftotext.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const READ = new Date().toISOString().slice(0, 10);
const RAW = 'data/raw/money/targets';
mkdirSync(RAW, { recursive: true });
const q = (s) => (/[",\n]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
const plain = (s) => s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&plusmn;|&#177;/g, '±').replace(/&rsquo;|&#8217;/g, '’').replace(/&amp;/g, '&').replace(/&#8209;|&#8211;/g, '-').replace(/[\u2010-\u2012\u00ad]/g, '-').replace(/\s+/g, ' ');
const norm = (s) => s.replace(/[\u2010-\u2012\u2011]/g, '-').replace(/\s+/g, ' ');

// iso3, centre %, low %, high %, kind, page, the sentence that must be on it, what it targets.
const TARGETS = [
  ["ALB", 3, null, null, "point", "https://www.bankofalbania.org/Monetary_Policy/Objective_and_strategy/", "the Bank of Albania defines price stability as the keeping of the consumer price inflation rate at 3.0%, in the medium term", "Annual change in the CPI (INSTAT); medium term."],
  ["ARM", 3, 2, 4, "band", "https://www.cba.am/en/our-price-stability-objective/", "a year-over-year CPI inflation target of 3%, with a variation band of ±1.0 percentage points", "CPI. Target cut from 4% to 3% in 2025."],
  ["BRA", 3, 1.5, 4.5, "band", "https://www.bcb.gov.br/content/ri/inflationreport/202606/rpm202606i.pdf", "starting in January 2025 is 3.00%, as measured by the change in the Extended National Consumer Price Index (IPCA), with a tolerance interval of minus 1.50 p.p. and plus 1.50 p.p.", "12-month change in the IPCA, continuous target since January 2025, set by the National Monetary Council. PDF, June 2026 report."],
  ["CAN", 2, 1, 3, "band", "https://www.bankofcanada.ca/2026/11/joint-statement-of-the-government-of-canada-and-the-bank-of-canada-on-the-renewal-of-the-monetary-policy-framework-2026/", "The inflation target will continue to be 2%, the midpoint of the 1% to 3% inflation‑control range, with inflation measured as the 12‑month rate of change in the consumer price index", "CPI. Renewed November 2026 for January 2027 to December 2031, unchanged. The bank calls 1-3% the control range."],
  ["CHE", null, 0, 2, "range", "https://www.snb.ch/en/the-snb/mandates-goals/monetary-policy/strategy", "The SNB equates price stability with a rise in the Swiss consumer price index (CPI) of less than 2% per annum", "CPI. A definition of price stability, not a point target. The low of 0 is our reading: the page says deflation also breaches the objective; it does not print 0."],
  ["COL", 3, 2, 4, "band", "https://banrep.gov.co/en/blog/target-inflation-framework", "Banco de la República adopted 3% as its long-term annual inflation target", "Long-term target since 2009. The same page says the range around it \"is now +/-1%\". CAUTION: plain curl got this page once on 2026-12-29 (quote taken from that copy); the site then answered every repeat with a Radware bot block page, so a fetch may fail."],
  ["CRI", 3, 2, 4, "band", "https://www.bccr.fi.cr/content/dam/bccr/bccr-espanol/publicaciones/politica-monetaria-e-inflacion/informes-de-politica-monetaria/documento-ipm-octubre-2026.pdf", "definió la meta explícita de inflación en 3%, con un margen de tolerancia de ± 1 punto porcentual, en un horizonte de 24 meses", "Spanish PDF, October 2026 report. The board is reviewing the framework, including the number itself."],
  ["CZE", 2, 1, 3, "band", "https://www.cnb.cz/en/monetary-policy/inflation-target/", "inflation target has been 2% year-on-year growth in the consumer price index", "CPI, since 2010. The same page gives a tolerance band of one percentage point in either direction."],
  ["DOM", 4, 3, 5, "band", "https://cdn.bancentral.gov.do/documents/publicaciones-economicas/informe-de-politica-monetaria/documents/IPoM-septiembre-2026.pdf", "se ha establecido una meta de 4.0 %, con un rango de tolerancia de ± 1.0 %", "Year-on-year CPI, since 2015. Spanish PDF, September 2026 report."],
  ["GBR", 2, null, null, "point", "https://www.bankofengland.co.uk/monetary-policy/inflation", "the Government sets us an inflation target of 2%", "Set by the Government. The quote does not name the index."],
  ["GEO", 3, null, null, "point", "https://nbg.gov.ge/en/page/inflation-target", "The inflation target is 3%", "Long-term target. The bank's What We Do page says the target for 2027-2029 is set at 3%."],
  ["GHA", 8, 6, 10, "band", "https://www.bog.gov.gh/monetary-policy/revised-monetary-policy-framework/", "The current target is 8 percent with a symmetric band of ±2 percentage points", "Medium-term target, set jointly with the Government."],
  ["GTM", 4, 3, 5, "band", "https://www.banguat.gob.gt/en/preguntas-frecuentes", "La meta de inflación vigente es de 4.0% anual, con un rango de +/- 1 punto porcentual", "Spanish text (FAQ page). The September 2026 policy report repeats 4.00% +/- 1 point."],
  ["HUN", 3, 2, 4, "band", "https://www.mnb.hu/en/monetary-policy/monetary-policy-framework/inflation-targeting", "Regular reviews maintained the medium-term inflation target at 3 per cent, however, a ±1 percentage point tolerance band has been designated around the inflation target in 2015", "CPI. In force until the end of 2027: the same page says the target becomes 2.5% (same band) from 1 January 2028."],
  ["IND", 4, 2, 6, "band", "https://www.rbi.org.in/Scripts/BS_SpeechesView.aspx?Id=1557", "renewing the existing inflation target of 4 per cent with ±2 per cent tolerance band for five more years", "CPI. Government notification of 25 March 2026, valid to 31 March 2031. Speech page; https://www.rbi.org.in/Scripts/FS_Overview.aspx?fn=2752 gives the same target and the renewal."],
  ["ISL", 2.5, null, null, "point", "https://www.cb.is/library?itemid=391735d2-e7f9-4974-942a-debafc264a6e&type=pdf", "an average rate of inflation, measured as the 12-month increase in the CPI, of as close to 2½% as possible", "12-month CPI, since 27 March 2001. PDF of Monetary Bulletin 2026/2 (written 2½%, elsewhere in it 2.5%). The HTML pages are empty without JavaScript."],
  ["ISR", null, 1, 3, "range", "https://boi.org.il/en/economic-roles/monetary-policy/conducting-monetary-policy/", "The current target is between 1 percent and 3 percent a year", "CPI. In effect since 2003, set by the Government. No centre stated."],
  ["JAM", null, 4, 6, "range", "https://boj.org.jm/wp-content/uploads/2026/11/November-2026-QMPR.pdf", "to achieve an inflation target of 4 to 6 per cent per annum over the current three-year period", "Annual point-to-point CPI. PDF, November 2026 report. No centre stated."],
  ["JPN", 2, null, null, "point", "https://www.boj.or.jp/en/mopo/outline/target.htm", "at 2 percent in terms of the year-on-year rate of change in the consumer price index (CPI) in January 2013", "CPI, since January 2013."],
  ["KAZ", 5, null, null, "point", "https://nationalbank.kz/en/links/dkp", "to maintain annual inflation near 5% in the medium term", "Medium term, since 2023 (Monetary Policy Strategy 2030)."],
  ["KOR", 2, null, null, "point", "https://www.bok.or.kr/eng/main/contents.do?menuNo=400015", "The inflation target for 2019 onwards has been set at 2 percent", "Year-on-year CPI, since 2019."],
  ["LKA", 5, 3, 7, "band", "https://www.cbsl.gov.lk/en/news/SLs-inflation-target-is-set-at-5-for-the-next-three-years-20261002", "maintain quarterly headline inflation rate at 5% Accountability margin: A margin of ±2 percentage points", "Colombo CPI, quarterly average of year-on-year rates. Agreement of 1 October 2026, for three years. The margin is for accountability."],
  ["MDA", 5, 3.5, 6.5, "band", "https://www.bnm.md/en/content/direct-inflation-targeting", "at the level of 5.0 percent annually with a possible deviation of ± 1.5 percentage points", "CPI, medium term."],
  ["MEX", 3, 2, 4, "band", "https://www.banxico.org.mx/publications-and-press/presentations/%7BB74E0DEC-F496-378F-CD7A-CC3F436EC1F5%7D.pdf", "Since 2003, a permanent target for inflation has been set at 3%, with a variability range of +/- 1%", "Headline CPI, since 2003. PDF slides with data to September 2026."],
  ["MNG", 6, 4, 8, "band", "https://www.mongolbank.mn/en/r/9804", "to stabilize inflation at 6 percent within a ±2 percentage point range in 2026, and to reduce it to 5 percent within a ±2 percentage point range from 2027 onward", "CPI. Falling path: 6% is the 2026 value, 5% (+/-2) applies from 1 January 2027, so this row changes in days."],
  ["NOR", 2, null, null, "point", "https://www.norges-bank.no/en/news-events/news/Press-releases/2026/2026-09-18-regulation/", "The operational target of monetary policy shall be annual consumer price inflation of close to 2 percent over time", "CPI. Text of the regulation adopted 18 September 2026."],
  ["ROU", 2.5, 1.5, 3.5, "band", "https://www.bnr.ro/uploads/2026-05-19inflationreportmay2026_documentpdf_545_1780488423.pdf", "the 2.5 percent ±1 percentage point flat target", "CPI, multi-annual flat target. PDF, May 2026 Inflation Report. The HTML page on targets has no number without JavaScript."],
  ["RUS", 4, null, null, "point", "https://www.cbr.ru/eng/dkp/", "The Bank of Russia maintains inflation close to the target of 4%", "CPI against the same month a year earlier."],
  ["SRB", 3, 1.5, 4.5, "band", "https://www.nbs.rs/en/ciljevi-i-funkcije/monetarna-politika/inflacija/", "set the headline inflation target for the period from January 2026 to December 2028 at 3%, with a tolerance band of ±1.5 pp", "CPI. Decision of 11 December 2025, for January 2026 to December 2028."],
  ["SWE", 2, null, null, "point", "https://www.riksbank.se/en-gb/monetary-policy/the-inflation-target/", "The target is specified as an annual rate of increase of 2 per cent for the CPIF", "CPIF (consumer price index with a fixed interest rate)."],
  ["THA", null, 1, 3, "range", "https://www.bot.or.th/en/our-roles/monetary-policy/monetary-policy-target.html", "the monetary policy target range for headline inflation over the medium-term horizon at 1.0 – 3.0 percent", "Headline inflation, medium term. Target for 2026, approved by the Cabinet 30 December 2025. No centre stated."],
  ["TUR", 5, 3, 7, "band", "https://tcmb.gov.tr/wps/wcm/connect/c2ac62b6-3112-4f33-a6ad-3817defff0be/December28.pdf?MOD=AJPERES", "the inflation target, set jointly with the Government, has been maintained at 5%", "Medium-term target; band of 2 points each way. Year-end interim targets fall towards it: 24% for 2026 (then 21% for 2027, 13.5% for 2028), per the Inflation Report of November 2026 (Turkish PDF). PDF, Monetary Policy for 2026."],
  ["TZA", null, 3, 5, "range", "https://www.bot.go.tz/Publications/Regular/Monetary%20policy%20report/en/2026101312511941.pdf", "In the medium term (up to 5 years), the inflation target is 3-5 percent", "Annual change in the CPI, medium term. PDF, October 2026 report. No centre stated."],
  ["UGA", 5, null, null, "point", "https://bou.or.ug/uploads/Monetary_Policy_Report_August_2026_03a6ef2e65.pdf", "quantified through an inflation target, which is set in consultation with government at 5.0% core inflation over the medium term", "CORE inflation, not headline; medium term (2-3 years). PDF, August 2026 report."],
  ["UKR", 5, null, null, "point", "https://bank.gov.ua/en/monetary/about", "The NBU has set for itself an inflation target of 5%", "CPI, to be reached within three years at most. Was 5% +/-1 point before the full-scale war, now a point."],
  ["URY", 4.5, 3, 6, "band", "https://subsitio.bcu.gub.uy/2025t1-ipom/", "inflación objetivo de 4,5%, con una variación de ± 1,5% en torno al objetivo como rango de tolerancia", "Spanish page of the bank for Q1 2025. Its page for Q2 2026 (https://subsitio.bcu.gub.uy/2026T2-Ipom-TPM/) still says 4,5% but not the band. The main site fails curl's certificate check."],
  ["USA", 2, null, null, "point", "https://www.federalreserve.gov/monetarypolicy/files/fomc_longerrungoals.pdf", "inflation at the rate of 2 percent, as measured by the annual change in the price index for personal consumption expenditures", "PCE price index, longer run. Since January 2012, reaffirmed 27 January 2026. PDF."],
  ["UZB", 5, null, null, "point", "https://cbu.uz/en/monetary-policy/concept/", "the inflation target has been set at 5 percent", "Medium-term target. The bank expects to reach it in 2027."],
  ["ZAF", 3, 2, 4, "band", "https://www.resbank.co.za/en/home/what-we-do/monetary-policy", "The inflation target is 3% with a tolerance band of plus or minus 1 percentage point", "Headline CPI. Since 2025; before that a 3-6% range."],
  ["ZMB", null, 6, 8, "range", "https://www.boz.zm/sites/default/files/2026-03/February%202026%20Monetary%20Policy%20Report.pdf", "inflation will fall into the 6-8 percent target band", "PDF, February 2026 report. No centre stated. The newer web pages need JavaScript."],
  ["EMU", 2, null, null, "point", "https://www.ecb.europa.eu/mopo/strategy/pricestab/html/index.en.html", "price stability is best maintained by aiming for 2% inflation over the medium term", "HICP, symmetric, since July 2021."],
];

const BANK = {"ALB":"Bank of Albania","ARM":"Central Bank of Armenia","BRA":"Banco Central do Brasil","CAN":"Bank of Canada","CHE":"Swiss National Bank","COL":"Banco de la República (Colombia)","CRI":"Banco Central de Costa Rica","CZE":"Czech National Bank","DOM":"Banco Central de la República Dominicana","GBR":"Bank of England","GEO":"National Bank of Georgia","GHA":"Bank of Ghana","GTM":"Banco de Guatemala","HUN":"Magyar Nemzeti Bank","IND":"Reserve Bank of India","ISL":"Central Bank of Iceland","ISR":"Bank of Israel","JAM":"Bank of Jamaica","JPN":"Bank of Japan","KAZ":"National Bank of Kazakhstan","KOR":"Bank of Korea","LKA":"Central Bank of Sri Lanka","MDA":"National Bank of Moldova","MEX":"Banco de México","MNG":"Bank of Mongolia","NOR":"Norges Bank","ROU":"National Bank of Romania","RUS":"Bank of Russia","SRB":"National Bank of Serbia","SWE":"Sveriges Riksbank","THA":"Bank of Thailand","TUR":"Central Bank of the Republic of Türkiye","TZA":"Bank of Tanzania","UGA":"Bank of Uganda","UKR":"National Bank of Ukraine","URY":"Banco Central del Uruguay","USA":"Federal Reserve","UZB":"Central Bank of Uzbekistan","ZAF":"South African Reserve Bank","ZMB":"Bank of Zambia","EMU":"European Central Bank"};
const pageText = (iso, url) => {
  const pdf = /\.pdf|type=pdf/i.test(url);
  const path = RAW + '/' + iso + (pdf ? '.pdf' : '.html');
  if (!(process.env.RESUME === '1' && existsSync(path))) {
    try {
      curl(['-s', '-f', '-L', '-m', '120', '-A', UA, '-o', path, url]);
    } catch {
      return null;
    }
  }
  if (!existsSync(path)) {
    return null;
  }
  return norm(pdf ? execFileSync('pdftotext', ['-q', path, '-']).toString() : plain(readFileSync(path, 'utf8')));
};

const facts = [];
const checks = [];
const sources = [];
const missing = [];
const add = (iso3, share, source, locator, method, note) => {
  facts.push([iso3, 'inflation_target', '', String(+share.toPrecision(4)), 'share', READ.slice(0, 4), source, locator, 'measured', method, note].map(q).join(','));
  const ok = share >= 0 && share <= 0.2;
  checks.push([iso3, 'inflation_target', '', 'range', '', '', '', ok ? 'no_second_source' : 'differs_open', 'researcher-2', READ, ok ? 'Between 0% and 20% a year; read on one page of the central bank, no second source read' : 'Outside 0% to 20% a year'].map(q).join(','));
};
for (const [iso, c, lo, hi, , url, quote, note] of TARGETS) {
  const text = pageText(iso, url);
  if (!text || !text.includes(norm(quote))) {
    missing.push(iso + (text ? ' (the sentence is no longer there)' : ' (the page refused)'));
    continue;
  }
  const centre = c ?? (lo + hi) / 2;
  const band = lo !== null && hi !== null ? (c === null ? 'Range ' : 'Band ') + lo + '% to ' + hi + '%. ' : '';
  const id = 'cb_target_' + iso.toLowerCase();
  sources.push([id, 'Inflation target of the ' + BANK[iso], BANK[iso], url, READ, 'quoted for a single figure; the central bank keeps all rights']);
  add(iso === 'EMU' ? 'EMU' : iso, centre / 100, id, 'Central bank page: "' + quote + '"', c === null ? 'm_target_midpoint' : '', band + note);
}
// Members of the euro area, as in union_gdp_weight (the World Bank's EMU), take the ECB's target.
const ecb = facts.find((f) => f.startsWith('EMU,'));
if (ecb) {
  const members = readFileSync('data/facts/economy_monetary_regime.csv', 'utf8').split('\n').filter((l) => l.includes(',union_gdp_weight,') && l.includes('members of EMU')).map((l) => l.slice(0, 3));
  for (const iso of members) {
    add(iso, 0.02, 'cb_target_emu', 'European Central Bank strategy: 2% over the medium term, for a member of the euro area', '', 'The target of the euro area (HICP), which this country shares');
  }
}
facts.sort();
checks.sort();
writeFileSync('data/facts/economy_inflation_target.csv', 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note\n' + facts.join('\n') + '\n');
writeFileSync('data/checks/economy_inflation_target.csv', 'iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note\n' + checks.join('\n') + '\n');
writeFileSync('data/sources/economy_inflation_target.csv', 'source_id,title,publisher,url,accessed,licence\n' + sources.map((s) => s.map(q).join(',')).join('\n') + '\n');
writeFileSync(
  'data/methods/economy_inflation_target.csv',
  'method_id,title,explanation,formula,inputs\n' +
    [['m_target_midpoint', 'The middle of a target range', 'Some central banks name only a range for inflation, such as 1% to 3%, without a figure in its middle. We take the middle of the range as the target that inflation is compared with.', 'target = (low + high) / 2', 'inflation_target']].map((r) => r.map(q).join(',')).join('\n') +
    '\n',
);
console.log('inflation_target', facts.length, 'places; left out:', missing.join(', ') || 'none');
await save();
