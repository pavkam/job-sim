// Workers from abroad who lose their job: who may stay only because of the job, how long they may look for another one, how old they
// are, and what a move home costs. The laws are quoted, never copied from a collection; a law we could not open has no row, which
// means "not read", never "no limit".
// (1) Valid permits for work: Eurostat migr_resvalid, 31 December; workers without citizenship by age: ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A.
// (2) The laws: Directive (EU) 2024/1233, 8 CFR 214.1, Oman's Labour Law, the government portals of Bahrain and Singapore, and for
//     Qatar, Saudi Arabia and Kuwait what newspapers and advisers quote from the ministry or the law.
// (3) The cost of a move: Bayer and Juessen (2012); Kennan and Walker (NBER WP 9585).
// Usage: node scripts/data/moving_home.mjs. RESUME=1 reuses data/raw/moving_home. Run migrants.mjs first.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { parseLine, quote } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, save, writeFileSync } from './lib/tables.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/moving_home/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file, extra = []) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    curl(['-sS', '-L', '--fail', '--max-time', '300', '-A', 'Mozilla/5.0 (data research)', ...extra, '-o', RAW + file, url]);
  }
  return RAW + file;
};
/** The words of a web page, without its code. */
const page = (url, file, extra) =>
  readFileSync(fetchTo(url, file, extra), 'utf8')
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&#0?39;|&rsquo;|&#8217;|’/g, "'")
    .replace(/\s+/g, ' ');
const r4 = (x) => Number(x.toFixed(4));
const r2 = (x) => Number(x.toFixed(2));
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
/** Days as months, 365.25 / 12 days each. */
const months = (days) => r2(days / 30.4375);
const COUNTRIES = readFileSync('data/taxonomy/countries.csv', 'utf8').split('\n').slice(1).filter(Boolean).map((l) => parseLine(l)[0]).filter((c) => c !== 'WLD');

const facts = [];
const checks = [];

// ---- ages of the people at work, all and without citizenship
const ilo = (id) => {
  const [h, ...l] = execFileSync('gzip', ['-dc', fetchTo('https://rplumber.ilo.org/data/indicator/?id=' + id + '&type=code&format=.csv.gz&timefrom=2015', id + '.csv.gz')], { maxBuffer: 1 << 30 }).toString().split('\n').filter(Boolean);
  const c = parseLine(h);
  return l.map((x) => Object.fromEntries(parseLine(x).map((v, i) => [c[i], v])));
};
const all = {};
for (const r of ilo('EMP_TEMP_SEX_AGE_NB_A')) {
  const m = /^AGE_5YRBANDS_Y(\d\d-\d\d|GE65)$/.exec(r.classif1);
  if (r.sex === 'SEX_T' && m && r.obs_value !== '') {
    ((all[r.ref_area] ??= {})[r.time] ??= {})[m[1]] = Number(r.obs_value);
  }
}
const cit = {};
for (const r of ilo('EMP_TEMP_SEX_AGE_CCT_NB_A')) {
  const m = /^AGE_AGGREGATE_Y(15-24|25-54|55-64|GE65|GE15)$/.exec(r.classif1);
  if (r.sex === 'SEX_T' && m && r.obs_value !== '') {
    (((cit[r.ref_area] ??= {})[r.time] ??= {})[r.classif2] ??= {})[m[1]] = Number(r.obs_value);
  }
}
const FIVE = ['15-19', '20-24', '25-29', '30-34', '35-39', '40-44', '45-49', '50-54', '55-59', '60-64', 'GE65'];
/** The middle of a band of five years; people at work over 64 are taken as 68. */
const middle = (b) => (b === 'GE65' ? 68 : Number(b.slice(0, 2)) + 2.5);
const WIDE = { '15-24': ['15-19', '20-24'], '25-54': ['25-29', '30-34', '35-39', '40-44', '45-49', '50-54'], '55-64': ['55-59', '60-64'], GE65: ['GE65'] };
const meanOver = (bands, cells) => {
  const n = bands.reduce((s, b) => s + (cells[b] ?? 0), 0);
  return n > 0 ? bands.reduce((s, b) => s + (cells[b] ?? 0) * middle(b), 0) / n : undefined;
};
const newest = (o, ok) => Object.keys(o ?? {}).sort().reverse().find((y) => ok(o[y]));
const complete = (c) => FIVE.filter((b) => c[b] === undefined).length <= 1;
const nonCitizens = {};
for (const iso of COUNTRIES) {
  const ya = newest(all[iso], complete);
  if (!ya) {
    continue;
  }
  const whole = meanOver(FIVE, all[iso][ya]);
  const yc = newest(cit[iso], (c) => {
    const n = c.CCT_CIT_NONCIT;
    return n?.GE15 > 0 && n['25-54'] !== undefined && Object.keys(WIDE).reduce((s, w) => s + (n[w] ?? 0), 0) / n.GE15 > 0.95;
  });
  if (yc) {
    nonCitizens[iso] = { year: yc, workers: cit[iso][yc].CCT_CIT_NONCIT.GE15 };
    const n = cit[iso][yc].CCT_CIT_NONCIT;
    const sum = Object.keys(WIDE).reduce((s, w) => s + (n[w] ?? 0), 0);
    const age = Object.entries(WIDE).reduce((s, [w, bands]) => s + (n[w] ?? 0) * (meanOver(bands, all[iso][ya]) ?? (w === '25-54' ? 40 : 60)), 0) / sum;
    facts.push([iso, 'noncitizen_mean_age', '', r2(age), 'years', yc, 'ilostat_age_citizenship', 'ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, ' + yc + ', CCT_CIT_NONCIT by AGE_AGGREGATE; within each band the mean of all workers from EMP_TEMP_SEX_AGE_NB_A, ' + ya, 'estimated', 'm_noncitizen_age', 'Mean age of the workers without citizenship. All workers: ' + whole.toFixed(1)]);
    checks.push([iso, 'noncitizen_mean_age', '', 'range', '', r2(whole), (((whole - age) / age) * 100).toFixed(1), Math.abs(whole - age) <= 8 ? 'agrees' : 'differs_explained', WHO, READ, 'The mean age of all workers. ' + (Math.abs(whole - age) <= 8 ? 'Within eight years.' : 'Workers from abroad are of a very different age here, or few were asked.'), ya, '']);
  } else {
    facts.push([iso, 'noncitizen_mean_age', '', r2(whole), 'years', ya, 'ilostat_age', 'ILOSTAT EMP_TEMP_SEX_AGE_NB_A, ' + ya + ', AGE_5YRBANDS, all workers', 'estimated', 'm_noncitizen_age', 'No ages by citizenship are published here: the mean age of all workers stands in']);
    checks.push([iso, 'noncitizen_mean_age', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Nothing by citizenship to compare with', '', '']);
  }
}

// ---- who may stay only because of the job
const tied = (iso, share, year, source, locator, note, method = 'm_job_tied_stay') => facts.push([iso, 'job_tied_stay_share', '', r4(share), 'share', year, source, locator, 'estimated', method, note]);
const GEO = { EL: 'GRC', AT: 'AUT', BE: 'BEL', BG: 'BGR', CH: 'CHE', CY: 'CYP', CZ: 'CZE', DE: 'DEU', DK: 'DNK', EE: 'EST', ES: 'ESP', FI: 'FIN', FR: 'FRA', HR: 'HRV', HU: 'HUN', IE: 'IRL', IS: 'ISL', IT: 'ITA', LT: 'LTU', LU: 'LUX', LV: 'LVA', MT: 'MLT', NL: 'NLD', NO: 'NOR', PL: 'POL', PT: 'PRT', RO: 'ROU', SE: 'SWE', SI: 'SVN', SK: 'SVK' };
const NOT_EU = ['CHE', 'ISL', 'NOR'];
const NOT_BOUND = ['DNK', 'IRL'];
const j = JSON.parse(readFileSync(fetchTo('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/migr_resvalid?format=JSON&lang=EN&citizen=TOTAL&duration=TOTAL&reason=EMP&unit=PER&sinceTimePeriod=2023', 'eurostat_permits.json'), 'utf8'));
const [geos, times] = ['geo', 'time'].map((d) => Object.entries(j.dimension[d].category.index).sort((a, b) => a[1] - b[1]).map(([k]) => k));
if (j.size.reduce((a, b) => a * b, 1) !== geos.length * times.length || j.id.indexOf('time') !== j.id.length - 1) {
  throw new Error('Eurostat permits: more dimensions than expected');
}
for (const [geo, iso] of Object.entries(GEO)) {
  const last = times.map((t, i) => [t, j.value[geos.indexOf(geo) * times.length + i]]).filter(([, v]) => v > 0).at(-1);
  const survey = nonCitizens[iso];
  if (!last || !survey) {
    continue;
  }
  const share = last[1] / 1000 / survey.workers;
  tied(iso, Math.min(1, share), last[0], 'eurostat_permits', last[1] + ' valid permits for work on 31 December ' + last[0] + ' (Eurostat migr_resvalid, EMP) / ' + Math.round(survey.workers * 1000) + ' workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, ' + survey.year + ')',
    share > 1 ? 'More permits than the survey finds workers: the share is at most all, and the survey misses people' : 'The others are mostly from the EU or have settled and may stay without a job');
  checks.push([iso, 'job_tied_stay_share', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Between 0 and 1. Nobody publishes this share. Some permits belong to people who have left or do not work' + (share > 1 ? '; before the limit it was ' + share.toFixed(1) : ''), '', '']);
}

// ---- how long they may stay without a job
const limit = (iso, value, year, source, locator, quality, method, note) => facts.push([iso, 'must_leave_months', '', value, 'months', year, source, locator, quality, method, note]);
const single = (iso, note) => checks.push([iso, 'must_leave_months', '', 'source_reread', '', '', '', 'no_second_source', WHO, READ, note, '', '']);
const eu = page('http://publications.europa.eu/resource/celex/32024L1233', 'eu_2024_1233.html', ['-H', 'Accept: application/xhtml+xml', '-H', 'Accept-Language: eng']);
quoteFrom(eu, 'Directive (EU) 2024/1233, Article 11(4)', 'the total period of unemployment does not exceed three months during the period of validity of a single permit, or six months if the third-country national has been a holder of the single permit for more than two years');
for (const iso of Object.values(GEO).filter((c) => !NOT_EU.includes(c) && !NOT_BOUND.includes(c))) {
  limit(iso, 3, 2026, 'eu_single_permit', 'Directive (EU) 2024/1233, Article 11(4)(a), in national law by 21 May 2026 (Article 18)', 'estimated', 'm_must_leave_eu', 'The least that EU law allows: three months without a job, six after two years with the permit. A country may allow longer; its own law was not read');
  single(iso, 'The words of the directive are looked up on every run. The national law was not read');
}
const omn = page('https://decree.om/2023/rd20230053/', 'omn_labour_law.html');
quoteFrom(omn, 'Labour Law of Oman, Article 14', 'after the end of the employment contract within a maximum period of 60 (sixty) days');
limit('OMN', months(60), 2023, 'omn_labour_law', 'Royal Decree 53/2023, Labour Law, Article 14: 60 days', 'measured', 'm_must_leave', 'The employer has to send the worker home within 60 days after the contract ends');
single('OMN', 'Read in the English text of the law only');
const bhr = page('https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=2770', 'bhr_transfer.html');
quoteFrom(bhr, 'Bahrain', 'the expatriate employee has 30 days from the cancellation or expiry date in order to obtain a new work permit');
limit('BHR', months(30), 2026, 'bhr_portal', 'Service "expatriate employee transfer": 30 days from the cancellation or expiry of the permit', 'measured', 'm_must_leave', 'Then a new permit with another employer, or the worker has to travel out');
single('BHR', 'Law 19 of 2006 leaves the length of this time to the board of the authority; the portal of the state gives it');
const qa = page('https://www.gulf-times.com/article/727575/qatar/if-residence-permit-cancelled-people-have-to-leave-the-country-within-14-days/amp', 'qat_gulf_times.html');
quoteFrom(qa, 'Gulf Times', 'One should leave the country within 14 days from the date of the residency permit cancellation');
const qk = page('https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-167.html', 'qat_kpmg.html');
quoteFrom(qk, 'KPMG', 'has been shortened from 30 days to 14 days');
limit('QAT', months(14), 2026, 'gulf_times_qatar', 'An official of the Ministry of Interior, 16 June 2026: 14 days after the permit is cancelled, before that 30', 'measured', 'm_must_leave', 'The time starts when the permit is cancelled, not when the job ends. The text of the rule was not published where we could open it');
checks.push(['QAT', 'must_leave_months', '', 'second_source', 'kpmg_qatar', months(14), '0.0', 'agrees', WHO, READ, 'KPMG reports the same 14 days, from the same ministry', 2026, '']);
const sa = page('https://english.ajel.sa/news/xonmts3q9', 'sau_ajel.html');
quoteFrom(sa, 'Ajel', 'expatriate workers are granted a 60-day grace period after their contract ends');
const sg = page('https://gulfnews.com/world/gulf/saudi/saudi-arabia-grants-expat-workers-60-days-to-avoid-being-classified-as-absconders-1.500217793', 'sau_gulf_news.html');
quoteFrom(sg, 'Gulf News', 'Qiwa gives them 60 days to either transfer to another employer, leave the country, or sign a new contract with their current company');
limit('SAU', months(60), 2025, 'ajel_qiwa', "What the ministry's platform Qiwa says, as quoted by Ajel: 60 days after the contract ends", 'measured', 'm_must_leave', "To find another employer, leave or sign again. The ministry's own text could not be opened");
checks.push(['SAU', 'must_leave_months', '', 'second_source', 'gulf_news_saudi', months(60), '0.0', 'agrees', WHO, READ, 'Gulf News reports the same 60 days, from the same platform', 2025, '']);
const kw = page('https://www.arabtimesonline.com/news/kuwait-approves-new-law-on-foreign-residency-with-strict-penalties', 'kwt_arab_times.html');
quoteFrom(kw, 'Arab Times', 'they must leave Kuwait within a period set by the Ministry of Interior, not exceeding six months');
limit('KWT', 6, 2024, 'arab_times_kuwait', 'Decree-Law 114/2024, Article 15, as printed by Arab Times: a time set by the ministry, at most six months', 'estimated', 'm_must_leave', 'The longest time the law allows. What the ministry sets was not found, so the real time may be shorter');
single('KWT', 'Only the longest time is known');
const cfr = page('https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-8?part=214&section=214.1', 'usa_cfr_214_1.html');
quoteFrom(cfr, '8 CFR 214.1(l)(2)', 'for up to 60 consecutive days or until the end of the authorized validity period, whichever is shorter');
limit('USA', months(60), 2026, 'ecfr_214_1', '8 CFR 214.1(l)(2): up to 60 days in a row, or until the permit ends if that is sooner', 'measured', 'm_must_leave', 'For the classes of visa that the paragraph names. Seasonal workers are not among them');
single('USA', 'The words of the rule are looked up on every run');

// Outside the directive of the EU, each country's own rule.
const irl = page('https://www.enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/redundancy/', 'irl_redundancy.html');
quoteFrom(irl, 'Ireland', 'you have up to 6 months from the date on which you were made redundant to find another job');
limit('IRL', 6, 2026, 'irl_redundancy', 'Employment permits, redundancy: up to 6 months', 'measured', 'm_must_leave', 'After that the immigration office decides');
single('IRL', 'Read at the ministry only');
const nor = page('https://udi.no/en/want-to-renew/work-immigration/skilled-worker', 'nor_udi.html');
quoteFrom(nor, 'Norway', 'You can then stay in Norway for up to six months to look for a new job');
limit('NOR', 6, 2026, 'nor_udi', 'Skilled worker, lost job: up to six months, as long as the permit is valid', 'measured', 'm_must_leave', 'For skilled workers from outside the EU');
single('NOR', 'Read at the immigration office only');
const aus = pdfText(fetchTo('https://legislation.gov.au/F2024L00776/asmade/2024-06-25/es/original/pdf', 'aus_f2024l00776.pdf'));
quoteFrom(aus, 'Australia', 'a maximum period of 180 consecutive days in which they may cease to work');
limit('AUS', months(180), 2024, 'aus_f2024l00776', 'F2024L00776, explanatory statement: 180 days in a row, 365 in all, for visas 457, 482 and 494', 'measured', 'm_must_leave', 'In this time they may also work for others. Before July 2024 it was 60 or 90 days');
single('AUS', 'Read in the explanation of the regulation');
const kor = page('https://elaw.klri.re.kr/eng_service/lawViewContent.do?hseq=71656', 'kor_law.html');
quoteFrom(kor, 'Korea, Article 25(3)', 'within three months from the date of the application for transfer to another business or place of business');
quoteFrom(kor, 'Korea, Article 25(3)', 'within one month after the expiration of the labor contract with the employer shall leave the Republic of Korea');
limit('KOR', 3, 2026, 'kor_foreign_workers_act', 'Act on the Employment of Foreign Workers, Article 25(3): three months from the application for another workplace, which is due within one month', 'measured', 'm_must_leave', 'For workers who come through the state (E-9). Those who apply late in the first month have up to four months');
single('KOR', 'Read in the English text of the law, a translation');
const gbr = page('https://www.gov.uk/employee-lose-sponsor-licence', 'gbr_sponsor.html');
quoteFrom(gbr, 'United Kingdom', "visa is limited to 60 days (or however long you have left on the visa if it's less than 60 days)");
limit('GBR', months(60), 2026, 'gov_uk_sponsor', 'When a sponsor loses its licence the visa is limited to 60 days', 'estimated', 'm_must_leave', 'The page is about an employer who may no longer employ people from abroad. We take the same time for a job loss; the page for that case was not found');
single('GBR', 'The rule for a layoff itself was not read');

// Singapore: three kinds of pass, weighted by how many people hold them.
const wp = page('https://www.mom.gov.sg/faq/unauthorised-bcss-certificates/once-i-receive-the-revocation-letter-when-must-the-affected-workers-leave-singapore', 'sgp_permit.html');
quoteFrom(wp, 'Ministry of Manpower', "The worker has to depart Singapore no later than 14 days after the cancellation of the worker's work permit");
const ep = page('https://www.mom.gov.sg/passes-and-permits/employment-pass/cancel-a-pass', 'sgp_ep.html');
quoteFrom(ep, 'Ministry of Manpower, Employment Pass', 'for up to 90 days');
const sp = page('https://www.mom.gov.sg/passes-and-permits/s-pass/cancel-a-pass', 'sgp_sp.html');
quoteFrom(sp, 'Ministry of Manpower, S Pass', 'for up to 30 days');
const fw = page('https://www.mom.gov.sg/foreign-workforce-numbers', 'sgp_numbers.html');
const lastOf = (label) => {
  const m = new RegExp(label.replace(/[()]/g, '\\$&') + '((?: [\\d,]+){6}) ').exec(fw);
  if (!m) {
    throw new Error('Singapore: no row ' + label);
  }
  return Number(m[1].trim().split(' ').at(-1).replace(/,/g, ''));
};
const passes = [[lastOf('Work Permit (Total)'), 14], [lastOf('S Pass'), 30], [lastOf('Employment Pass (EP)'), 90]];
const held = passes.reduce((s, [n]) => s + n, 0);
limit('SGP', months(passes.reduce((s, [n, d]) => s + n * d, 0) / held), 2026, 'mom_sgp_passes', passes[0][0] + ' work permits with 14 days, ' + passes[1][0] + ' S Passes with up to 30 and ' + passes[2][0] + ' Employment Passes with up to 90, June 2026', 'estimated', 'm_must_leave', 'The mean over all who hold a pass. Most have 14 days');
single('SGP', 'All three times and the numbers are from the same ministry');

// Where nobody from abroad works without a permit that an employer asks for: all are tied. Settled people are left out of the share
// without citizenship in Singapore; in the Gulf a few investors and holders of long permits are in it.
for (const [iso, source, locator] of [
  ['SGP', 'mom_sgp_passes', 'The share without citizenship counts only people who hold a pass for work; permanent residents are not in it'],
  ['BHR', 'bhr_portal', 'A worker from abroad needs a permit with an employer, or has to leave'],
  ['KWT', 'arab_times_kuwait', 'Decree-Law 114/2024, Article 15: permits for employees are given at the request of the employer'],
  ['OMN', 'omn_labour_law', 'Labour Law, Article 14: the employer sends the worker home when the contract ends'],
  ['QAT', 'gulf_times_qatar', 'Who has no permit any more has to leave'],
  ['SAU', 'ajel_qiwa', 'After the contract: another employer, a new contract, or leaving'],
]) {
  tied(iso, 1, 2026, source, locator, 'All, by the rule of the law. Investors and holders of long permits, who may stay, are few and not counted here', 'm_job_tied_stay');
  checks.push([iso, 'job_tied_stay_share', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Taken from the rule, not counted. The real share is a little lower', '', '']);
}
const oh = page('https://ohss.dhs.gov/topics/immigration/nonimmigrant/population-estimates/fy24-nonimmigrant-pop-est', 'usa_ohss.html');
quoteFrom(oh, 'OHSS, Table 1', 'Temporary workers 1,460,000 1,420,000 1,480,000 1,480,000 1,540,000 1,640,000 1,700,000');
quoteFrom(oh, 'OHSS, Table 4a', '0-17 390,000 11% 14% 13% 5% 14% 19%');
const adults = 1700000 * (1 - 0.14);
tied('USA', adults / 1000 / nonCitizens.USA.workers, 2024, 'ohss_nonimmigrants', '1,700,000 temporary workers and their families in 2024, less the 14% under 18 (Tables 1 and 4a) / ' + Math.round(nonCitizens.USA.workers * 1000) + ' workers without citizenship (ILOSTAT EMP_TEMP_SEX_AGE_CCT_NB_A, ' + nonCitizens.USA.year + ')', 'Rather too high: husbands and wives without a job are still in it. People without papers are not in it: they have no right to stay, with or without a job');
checks.push(['USA', 'job_tied_stay_share', '', 'range', '', '', '', 'no_second_source', WHO, READ, 'Between 0 and 1. The office counts families together with the workers', '', '']);

// ---- what a move home costs
const bj = page('https://econpapers.repec.org/RePEc:red:issued:10-90', 'bayer_juessen.html');
const B1 = quoteFrom(bj, 'Bayer and Juessen, abstract', 'we obtain a cost estimate of roughly two-thirds of an average annual household income');
const kwp = pdfText(fetchTo('https://www.nber.org/papers/w9585.pdf', 'kennan_walker.pdf'));
quoteFrom(kwp, 'Kennan and Walker, Table 5', 'Home --- $18,065 [40]');
quoteFrom(kwp, 'Kennan and Walker, Table 5', '$25,477 [43]');
quoteFrom(kwp, 'Kennan and Walker, Table 3', 'Average wage at age 20 in 1979 $25,016 $26,657 $28,299');
quoteFrom(kwp, 'Kennan and Walker, Table 3', 'Average wage at age 30 in 1989 $39,092 $41,504 $43,915');
const by = pdfText(fetchTo('https://igier.unibocconi.eu/sites/default/files/media/attach/Bayer_181007.pdf', 'bayer_2007.pdf')).replace(/\s+/g, '');
if (!by.includes('Intermsofannualincomesthiscorrespondsto0.4and2averageannualincomes')) {
  throw new Error('Bayer and Juessen 2007: the two shares of a year are not where they were');
}
const back = [(18065 / 41504) * 12, (18065 / 26657) * 12];
const effects = [
  ['moving_cost', 'moving_home', 'personal_income', 'months', 8, 5, 24, 'months of the pay before tax that the person had here, paid once', 0, 'WLD', 'bayer_juessen_2012|kennan_walker_2003',
    'Bayer and Juessen (2012), abstract: two thirds of a year of household income; working paper of 2007, section 6: 0.4 of a year, and 2 years with the older method; Kennan and Walker, Table 5: $18,065 for a move back home, Table 3: pay at 20 and at 30', 'low',
    'What a move costs a person once, in money and in what they give up: friends, a home, the search for a new one. It is a mean, some pay far less. Bayer and Juessen: "' + B1 + '", for moves between US states. An earlier version of their paper has 0.4 of a year, our low end. The older method, which they show to overstate it, gives two years, our high end. A move back home is measured on its own by Kennan and Walker, for young men in the USA: $18,065 on average, ' + back[0].toFixed(0) + ' to ' + back[1].toFixed(0) + ' months of the pay at 30 or at 20. No study we could open measures it for people who go back to another country. Then the way is longer, but they know the place, and some laws make the employer pay the ticket. No crisis was used to choose it.'],
];

const SOURCES = [
  ['ilostat_age_citizenship', 'Employment by sex, age and citizenship (EMP_TEMP_SEX_AGE_CCT_NB_A)', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['ilostat_age', 'Employment by sex and age (EMP_TEMP_SEX_AGE_NB_A)', 'International Labour Organization, ILOSTAT', 'https://ilostat.ilo.org/data/', 'CC BY 4.0'],
  ['eu_single_permit', 'Directive (EU) 2024/1233 on a single permit for people from outside the EU to live and work in a member state', 'European Union', 'https://eur-lex.europa.eu/eli/dir/2024/1233/oj', 'quoted for one rule; law of the European Union, CC BY 4.0'],
  ['omn_labour_law', 'Labour Law of Oman, Royal Decree 53/2023, English translation', 'Decree (Oman)', 'https://decree.om/2023/rd20230053/', 'quoted for one article; the translators keep all rights'],
  ['bhr_portal', 'Service of the state: transfer of an employee from abroad to another employer', 'Government of Bahrain', 'https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=2770', 'quoted for one rule; the state keeps all rights'],
  ['gulf_times_qatar', 'If residence permit cancelled, people have to leave the country within 14 days (16 June 2026)', 'Gulf Times', 'https://www.gulf-times.com/article/727575/', 'quoted for one rule; the newspaper keeps all rights'],
  ['kpmg_qatar', 'Qatar: Government Reduces Post-Cancellation Residence Permit Grace Period to 14 Days (7 July 2026)', 'KPMG', 'https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-167.html', 'quoted for one rule; KPMG keeps all rights'],
  ['ajel_qiwa', 'What Qiwa says about workers from abroad whose contract ends', 'Ajel', 'https://english.ajel.sa/news/xonmts3q9', 'quoted for one rule; the newspaper keeps all rights'],
  ['gulf_news_saudi', 'Saudi Arabia grants expat workers 60 days to avoid being classified as absconders (2025)', 'Gulf News', 'https://gulfnews.com/world/gulf/saudi/saudi-arabia-grants-expat-workers-60-days-to-avoid-being-classified-as-absconders-1.500217793', 'quoted for one rule; the newspaper keeps all rights'],
  ['arab_times_kuwait', 'Kuwait approves new law on foreign residency with strict penalties (2024)', 'Arab Times', 'https://www.arabtimesonline.com/news/kuwait-approves-new-law-on-foreign-residency-with-strict-penalties', 'quoted for one rule; the newspaper keeps all rights'],
  ['ecfr_214_1', 'Code of Federal Regulations, title 8, section 214.1: requirements for admission, extension and maintenance of status', 'United States Government', 'https://www.ecfr.gov/current/title-8/section-214.1', 'quoted for one rule; US federal law is in the public domain'],
  ['irl_redundancy', 'Employment permit holders who are made redundant', 'Department of Enterprise, Tourism and Employment, Ireland', 'https://www.enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/redundancy/', 'quoted for one rule; the state keeps all rights'],
  ['nor_udi', 'Renewing a residence permit as a skilled worker', 'Norwegian Directorate of Immigration (UDI)', 'https://udi.no/en/want-to-renew/work-immigration/skilled-worker', 'quoted for one rule; the state keeps all rights'],
  ['aus_f2024l00776', 'Migration Amendment (Work Related Visa Conditions) Regulations 2024, explanatory statement', 'Australian Government', 'https://www.legislation.gov.au/F2024L00776/asmade/text/explanatory-statement', 'quoted for one rule; Commonwealth of Australia'],
  ['kor_foreign_workers_act', 'Act on the Employment of Foreign Workers, English translation', 'Korea Legislation Research Institute', 'https://elaw.klri.re.kr/eng_service/lawViewContent.do?hseq=71656', 'quoted for one article; the institute keeps all rights'],
  ['gov_uk_sponsor', 'Employees: if your visa sponsor loses their licence', 'UK Government', 'https://www.gov.uk/employee-lose-sponsor-licence', 'quoted for one rule; Open Government Licence v3.0'],
  ['mom_sgp_passes', 'Foreign workforce numbers; how to cancel a work permit, an S Pass and an Employment Pass', 'Ministry of Manpower, Singapore', 'https://www.mom.gov.sg/foreign-workforce-numbers', 'quoted for figures and rules; the ministry keeps all rights'],
  ['ohss_nonimmigrants', 'Estimates of the nonimmigrant population living in the United States, fiscal years 2019 to 2024', 'Office of Homeland Security Statistics, United States', 'https://ohss.dhs.gov/topics/immigration/nonimmigrant/population-estimates/fy24-nonimmigrant-pop-est', 'quoted for figures; US federal statistics are in the public domain'],
  ['bayer_juessen_2012', 'On the Dynamics of Interstate Migration: Migration Costs and Self-Selection. C. Bayer and F. Juessen, Review of Economic Dynamics 15(3), 377-401 (2012); read: the abstract, and the working paper of 2007', 'Elsevier', 'https://doi.org/10.1016/j.red.2012.02.002', 'quoted for findings; the publisher keeps all rights'],
  ['kennan_walker_2003', 'The Effect of Expected Income on Individual Migration Decisions. J. Kennan and J. Walker, Working Paper 9585 (2003, revised)', 'National Bureau of Economic Research', 'https://www.nber.org/papers/w9585', 'quoted for findings; the authors keep all rights'],
];
const METHODS = [
  ['m_job_tied_stay', 'Who may stay only because of the job', 'Many people from abroad may live in a country only as long as they work there. Others have settled, are from the EU or came with their family, and may stay without a job.\n\nEurope\nWe divide the valid permits for work by all workers without citizenship. People from the EU need no permit, so they are not among them. Where there are more permits than the survey finds workers, we take all.\n\nThe Gulf and Singapore\nThe law ties every worker from abroad to an employer, so we take all.\n\nThe United States\nWe take the adults among the temporary workers and their families. Husbands and wives without a job are still in it, so the share is rather too high.\n\nWhere we have not read the law, there is no number. That does not mean that everybody may stay.',
    'job_tied_stay_share = min(1, work_permits / noncitizen_workers)', 'migr_resvalid|EMP_TEMP_SEX_AGE_CCT_NB_A'],
  ['m_must_leave', 'How long people from abroad may stay without a job', 'The law gives a number of days after the job or the permit ends. We turn it into months of 30.4 days. In Singapore three kinds of permit have three limits, and we take the mean over all who hold one. In Kuwait we only know the longest time that the ministry may set.\n\nThis holds only for those who may stay because of their job. A country without a number is one whose law we have not read.',
    'must_leave_months = days / 30.4375', ''],
  ['m_must_leave_eu', 'How long people with a permit for work may stay without a job in the EU', 'A law of the EU says that a country may not take the permit away for three months without a job, or six when the person has had it for more than two years. We take the three months. Countries may allow longer, and we have not read their own laws. Denmark and Ireland are not bound by it.',
    'must_leave_months = 3', ''],
  ['m_noncitizen_age', 'How old workers from abroad are', "Surveys give the ages of workers without citizenship in four wide bands. Within each band we take the mean age of all workers of the country, from bands of five years. Workers over 64 count as 68. Where no survey asks for citizenship, the mean age of all workers stands in.",
    'noncitizen_mean_age = sum over bands of (noncitizen_workers_in_band x mean_age_in_band) / noncitizen_workers', 'EMP_TEMP_SEX_AGE_CCT_NB_A|EMP_TEMP_SEX_AGE_NB_A'],
];
const TEX = [
  ['m_job_tied_stay', String.raw`t = \min\left(1, \dfrac{P}{N}\right)`, 't: share who may stay only because of the job [job_tied_stay_share] | P: valid permits for work [work_permits] | N: workers without citizenship [noncitizen_workers]', '', ''],
  ['m_must_leave', String.raw`m = \dfrac{d}{30.4375}`, 'm: months without a job until they have to leave [must_leave_months] | d: days that the law gives [days]', '', ''],
  ['m_must_leave_eu', String.raw`m = 3`, 'm: months without a job until they have to leave [must_leave_months]', '', ''],
  ['m_noncitizen_age', String.raw`a = \dfrac{\sum_b N_b\, a_b}{\sum_b N_b}`, 'a: mean age of the workers without citizenship [noncitizen_mean_age] | N_b: workers without citizenship in age band b [noncitizen_workers_in_band] | a_b: mean age of all workers in that band [mean_age_in_band]', '', ''],
];
const csv = (head, rows) => head + '\n' + rows.map((r) => r.map(quote).join(',')).join('\n') + '\n';
const order = ['job_tied_stay_share', 'must_leave_months', 'noncitizen_mean_age'];
facts.sort((a, b) => order.indexOf(a[1]) - order.indexOf(b[1]) || (a[0] < b[0] ? -1 : 1));
writeFileSync('data/facts/labour_moving_home.csv', csv('iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note', facts));
writeFileSync('data/checks/labour_moving_home.csv', csv('iso3,indicator,category,check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note,second_year,compared_value', checks));
writeFileSync('data/methods/moving_home.csv', csv('method_id,title,explanation,formula,inputs', METHODS));
writeFileSync('data/sources/moving_home.csv', csv('source_id,title,publisher,url,accessed,licence', SOURCES.map(([id, t, p, u, l]) => [id, t, p, u, READ, l])));
writeFileSync('data/effects/moving_home.csv', csv('effect_id,cause,outcome,form,default,low,high,unit,lag_months,applies_to,source_ids,locator,confidence,note', effects));
const formulas = readFileSync('data/formulas/methods.csv', 'utf8').split('\n').filter(Boolean);
const have = new Set(formulas.map((l) => l.split(',')[0]));
writeFileSync('data/formulas/methods.csv', [...formulas, ...TEX.filter((t) => !have.has(t[0])).map((t) => t.map(quote).join(','))].join('\n') + '\n');
const ages = facts.filter((f) => f[1] === 'noncitizen_mean_age' && f[6] === 'ilostat_age_citizenship').map((f) => f[3]);
console.log(JSON.stringify({ facts: facts.length, tied: facts.filter((f) => f[1] === order[0]).map((f) => f[0] + ' ' + f[3]), limits: facts.filter((f) => f[1] === order[1]).map((f) => f[0] + ' ' + f[3]), ages: ages.length, medianAge: median(ages), back }));
await save();
