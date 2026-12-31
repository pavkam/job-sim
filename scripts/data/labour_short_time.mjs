/**
 * Shorter hours instead of layoffs (short-time work) by law: how long, what people get for an idle hour, what the company still pays.
 * EU, table of social protection systems (MISSOC), and the laws of other countries. Every quote is looked up in the text again.
 * Writes data/{facts,checks,sources,methods}/labour_short_time.csv and data/episodes/{,checks/}labour_short_time.csv.
 * Run: node scripts/data/labour_short_time.mjs  (RESUME=1 reuses the downloads)
 */
import { mkdirSync } from 'node:fs';
import { quote } from './lib/csv.mjs';
import { readXlsx } from './lib/office.mjs';
import { pdfText } from './lib/pdf.mjs';
import { curl } from './lib/download.mjs';
import { existsSync, readFileSync, readTable, save, writeFileSync } from './lib/tables.mjs';

const ME = 'researcher-1';
const today = new Date().toISOString().slice(0, 10);
const UA = 'Mozilla/5.0 (compatible; open-data-research/1.0)';
const RAW = 'data/raw/short_time';
const YEAR = 2026;
/** Working days in a month: 5 of 7 days, 365 days, 12 months. */
const DAYS = (365 * 5) / 7 / 12;
const WEEKS = 365 / 7 / 12;
const SOURCES = {
  missoc: ['MISSOC comparative tables: social protection in 31 countries of Europe, 1 January 2026', 'European Commission', 'https://webgate.ec.europa.eu/circabc-ewpp/d/d/workspace/SpacesStore/3b1659f7-9cc6-4280-877e-c907b9058e35/file.bin', 'xlsx'],
  ec_short_time: ['Short time working arrangements as response to cyclical fluctuations, Occasional Paper 64, 2010', 'European Commission', 'https://ec.europa.eu/economy_finance/publications/occasional_paper/2010/pdf/ocp64_en.pdf', 'pdf'],
  law_deu_length: ['Social Code, Book III, section 104: how long the short-time allowance is paid', 'Federal Ministry of Justice, Germany', 'https://www.gesetze-im-internet.de/sgb_3/__104.html', 'latin'],
  law_deu_rate: ['Social Code, Book III, section 105: how much the short-time allowance is', 'Federal Ministry of Justice, Germany', 'https://www.gesetze-im-internet.de/sgb_3/__105.html', 'latin'],
  law_deu_health: ['Social Code, Book V, section 249: who pays the contributions', 'Federal Ministry of Justice, Germany', 'https://www.gesetze-im-internet.de/sgb_5/__249.html', 'latin'],
  law_deu_base: ['Social Code, Book V, section 232a: pay that contributions are taken from', 'Federal Ministry of Justice, Germany', 'https://www.gesetze-im-internet.de/sgb_5/__232a.html', 'latin'],
  law_swe: ['Act 2013:948 on support for short-time work', 'Riksdag, Sweden', 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2013948-om-stod-vid-korttidsarbete_sfs-2013-948/', 'html'],
  law_nor: ['Laying off for a time, a guide for employers', 'Norwegian Labour and Welfare Administration', 'https://www.nav.no/arbeidsgiver/permittere', 'html'],
  law_fin: ['Lay-offs', 'Occupational Safety and Health Administration, Finland', 'https://www.tyosuojelu.fi/en/employment-relationship/lay-offs', 'html'],
  law_che: ['Short-time working compensation', 'State Secretariat for Economic Affairs, Switzerland', 'https://www.arbeit.swiss/secoalv/en/home/menue/unternehmen/versicherungsleistungen/kurzarbeitsentschaedigung.html', 'html'],
  law_cze: ['Allowance in times of partial work', 'Ministry of Labour and Social Affairs, Czechia', 'https://ppropo.mpsv.cz/ix24prispevekvdobecastecneprace', 'html'],
  law_svk: ['Changes from 1 March 2022: act 215/2021 on support in times of shortened work', 'Ministry of Labour, Social Affairs and Family, Slovakia', 'https://employment.gov.sk/sk/socialne-poistenie-dochodkovy-system/socialne-poistenie/legislativne-zmeny/zmeny-od-1-marca-2022.html', 'html'],
  law_svn: ['Slovenia activates the short-time work scheme', 'SIBIZ', 'https://sibiz.eu/slovenia-activates-the-short-time-work-scheme-under-the-act-on-partial-reimbursement-of-salary-compensation-a-practical-overview-for-employers/', 'html'],
  law_tur: ['Unemployment Insurance Act 4447, additional article 2', 'Presidency of the Republic, Türkiye', 'https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4447.htm', 'turkish'],
  law_bra: ['Consolidation of Labour Laws, article 476-A', 'Presidency of the Republic, Brazil', 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm', 'latin'],
  law_jpn: ['Employment adjustment subsidy, leaflet of August 2026', 'Toyama Labour Bureau, Japan', 'https://jsite.mhlw.go.jp/toyama-roudoukyoku/content/contents/002797042.pdf', 'pdf'],
  law_jpn_rules: ['Employment adjustment subsidy, rules of September 2026', 'Ministry of Health, Labour and Welfare, Japan', 'https://www.mhlw.go.jp/content/11600000/001748634.pdf', 'pdf'],
  law_kor: ['Employment retention subsidy, a guide of 2026', 'Shiftee', 'https://shiftee.io/ko/blog/article/employment-retention-subsidy-2026-guide', 'html'],
  law_usa: ['United States Code, title 26, section 3306: short-time compensation program', 'U.S. House of Representatives', 'https://uscode.house.gov/us/usc/t26/s3306/', 'html'],
  law_usa_weeks: ['The Fundamentals of Unemployment Compensation, 12 January 2026', 'Congressional Research Service, United States', 'https://www.everycrsreport.com/files/2026-01-12_IF10336_cb0307cc7c1abaf80919f10ff363a3e511ab0a29.pdf', 'pdf'],
  fed_short_time: ['Short-Time Compensation: An Alternative to Layoffs during COVID-19', 'Federal Reserve Bank of Cleveland', 'https://www.clevelandfed.org/ec202026', 'html'],
  law_can: ['Employment Insurance Work-Sharing Program, fact sheet of March 2026', 'Unifor', 'https://www.unifor.org/sites/default/files/documents/EIFactSheet-WorkSharing2026-FINAL_EN.pdf', 'pdf'],
  law_gbr: ['Lay-offs and short-time working: guarantee pay', 'Government of the United Kingdom', 'https://www.gov.uk/lay-offs-short-timeworking/guarantee-pay', 'html'],
  law_ind: ['Industrial Relations Code, 2020, section 67', 'Parliament of India, copy of PRS Legislative Research', 'https://prsindia.org/files/bills_acts/bills_parliament/2020/Industrial%20Relations%20Code,%202020.pdf', 'pdf'],
};
const flat = (text) => text.replace(/\s+/g, ' ');
const plain = (html) =>
  flat(
    html
      .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&'),
  );
const texts = {};
mkdirSync(RAW, { recursive: true });
for (const [id, [, , url, kind]] of Object.entries(SOURCES)) {
  const path = RAW + '/' + id + (kind === 'pdf' ? '.pdf' : kind === 'xlsx' ? '.xlsx' : '.html');
  if (!process.env.RESUME || !existsSync(path)) {
    curl(['-sSL', '--fail', '--retry', '3', '--max-time', '300', '-A', UA, '-o', path, url]);
  }
  if (kind === 'pdf') {
    texts[id] = flat(await pdfText(path));
  } else if (kind !== 'xlsx') {
    const coding = kind === 'latin' ? 'windows-1252' : kind === 'turkish' ? 'windows-1254' : 'utf-8';
    texts[id] = plain(new TextDecoder(coding).decode(readFileSync(path)));
  }
}

// ---- the table of the EU: one row a question, one column a country
const rows = readXlsx(RAW + '/missoc.xlsx');
const header = rows.find((r) => r.includes('Austria') && r.includes('Switzerland'));
if (!header) {
  throw new Error('the table of the EU has changed');
}
const NAMES = { AUT: 'Austria', BEL: 'Belgium', BGR: 'Bulgaria', HRV: 'Croatia', CYP: 'Cyprus', CZE: 'Czech Republic', DNK: 'Denmark', EST: 'Estonia', FIN: 'Finland', FRA: 'France', DEU: 'Germany', GRC: 'Greece', HUN: 'Hungary', ISL: 'Iceland', IRL: 'Ireland', ITA: 'Italy', LVA: 'Latvia', LIE: 'Liechtenstein', LTU: 'Lithuania', LUX: 'Luxembourg', MLT: 'Malta', NLD: 'The Netherlands', NOR: 'Norway', POL: 'Poland', PRT: 'Portugal', ROU: 'Romania', SVK: 'Slovakia', SVN: 'Slovenia', ESP: 'Spain', SWE: 'Sweden', CHE: 'Switzerland' };
const everything = Object.fromEntries(Object.entries(NAMES).map(([iso3, name]) => {
  const column = header.findIndex((cell) => cell?.trim() === name);
  if (column < 0) {
    throw new Error('no column for ' + name);
  }
  return [iso3, flat(rows.map((r) => r[column] ?? '').join(' | '))];
}));
const missing = [];
const said = (source, iso3, words) => {
  const text = source === 'missoc' ? everything[iso3] : texts[source];
  if (!text.includes(flat(words))) {
    missing.push(iso3 + ', ' + source + ': ' + words);
  }
  return words;
};

// ---- numbers of ours that a law refers to
const known = {};
for (const file of ['economy_oecd.csv', 'economy_benefit_laws.csv', 'economy_state_budget.csv']) {
  for (const r of readTable('data/facts/' + file)) {
    if (r.indicator === 'benefit_replacement' || (r.indicator.endsWith('contribution_rate') && r.category === 's1')) {
      known[r.iso3 + ' ' + r.indicator] = Number(r.value);
    }
  }
}
const ours = (iso3, id) => {
  const value = known[iso3 + ' ' + id];
  if (!(value >= 0)) {
    throw new Error('no ' + id + ' of ' + iso3);
  }
  return value;
};
const benefit = (iso3) => ours(iso3, 'benefit_replacement');
const company = (iso3) => ours(iso3, 'company_contribution_rate');

const ID = { months: 'short_time_months', pay: 'short_time_pay', cost: 'short_time_company_pay', dues: 'short_time_company_contributions', reach: 'short_time_reach' };
const UNIT = { months: 'months', pay: 'share', cost: 'share', dues: 'share', reach: 'share' };
const facts = [];
const checks = [];
const fact = (iso3, what, value, source, words, calculated, note = '', second) => {
  const digits = Number(value.toPrecision(4));
  facts.push([iso3, ID[what], '', digits, UNIT[what], YEAR, source, '"' + said(source, iso3, words) + '"', calculated ? 'estimated' : 'measured', calculated ? 'm_short_time' : '', [calculated, note].filter(Boolean).join('. ')]);
  const top = what === 'months' ? 36 : 1;
  if (!(digits >= 0 && digits <= top)) {
    throw new Error(iso3 + ' ' + what + ': ' + digits);
  }
  if (second) {
    const [value2, words2, why] = second;
    const off = value2 === 0 ? 0 : Math.round((digits / value2 - 1) * 1000) / 10;
    said('ec_short_time', iso3, words2);
    checks.push([iso3, ID[what], '', 'second_source', 'ec_short_time', value2, off, Math.abs(off) <= 3 ? 'agrees' : 'differs_explained', ME, today, 'Rules before the crisis of 2008: "' + words2 + '"' + (why ? '. ' + why : '')]);
  } else {
    checks.push([iso3, ID[what], '', 'range', '', '', '', 'agrees', ME, today, 'From 0 to ' + top + '. Read in one place, so no second source']);
  }
};

// ---- countries with a law that a company can count on in a slump
fact('DEU', 'months', 12, 'missoc', 'Duration of payment: maximum 12 months.', '', 'Until the end of 2026 a decree allows up to 24 months', [6, '6 months at most in non-recession periods', 'The law says twelve months today']);
said('law_deu_length', 'DEU', 'längstens zwölf Monaten');
fact('DEU', 'pay', 0.6, 'law_deu_rate', '60 Prozent der Nettoentgeltdifferenz', '', 'Of the pay after tax that is lost. 67% with a child', [0.6, '60% of foregone net wages for employees without children']);
said('law_deu_health', 'DEU', 'Der Arbeitgeber trägt den Beitrag allein für Beschäftigte, soweit Beiträge für Kurzarbeitergeld');
said('law_deu_base', 'DEU', '80 vom Hundert des Unterschiedsbetrages');
for (const words of ['Single contribution rate of 14.6%', 'supplementary contribution rate for 2026 is 2.9%', 'Contribution rate: 3.6%', 'The contribution rate is 18.6% in 2026']) {
  said('missoc', 'DEU', words);
}
const GERMAN = 0.8 * (0.146 + 0.029 + 0.036 + 0.186);
fact('DEU', 'cost', 0, 'missoc', 'Financing from first hour of work shortage by the unemployment insurance.', '');
fact('DEU', 'dues', GERMAN, 'law_deu_base', '80 vom Hundert des Unterschiedsbetrages', 'Contributions for health (14.6% and 2.9%), care (3.6%) and pensions (18.6%), all paid by the company, on 80% of the pay that is lost');
fact('AUT', 'months', 6, 'missoc', 'The duration of a short-time work project may not exceed 6 months.', '', 'It can be done again, up to 24 months in all', [3, 'Benefits are normally payable for maximum 3 months', 'Changed since']);
fact('AUT', 'pay', benefit('AUT'), 'missoc', 'This is based on the unemployment benefit', 'As the unemployment benefit');
fact('AUT', 'cost', 0, 'missoc', 'This is based on the unemployment benefit', '', 'The state gives back to the company what people get');
fact('AUT', 'dues', 0.5 * (1 - benefit('AUT')) * (company('AUT') + ours('AUT', 'worker_contribution_rate')), 'missoc', '(from the 4th calendar month of short-time working)', 'In the first three of six months the company pays all contributions on the pay that nobody gets, then the state does');
fact('BEL', 'months', 12, 'ec_short_time', 'between 3 and 12 months if partial suspension', '', 'Longer the more is still worked. We take the longest');
fact('BEL', 'pay', benefit('BEL'), 'missoc', '60% of the reference salary', 'As the unemployment benefit, which has a highest sum');
fact('BEL', 'cost', 0, 'missoc', '60% of the reference salary', '', 'A small sum a day that companies add is left out');
fact('BEL', 'dues', 0, 'ec_short_time', 'No SSC are due, but insurance is maintained.', '');
fact('CHE', 'months', 12, 'law_che', 'is in principle 12 months within a two-year qualifying period', '', 'Until January 2027 it is 24 months');
fact('CHE', 'pay', 0.8, 'missoc', '80% of the relevant loss of salary taken into consideration', '');
fact('LIE', 'months', 18, 'missoc', 'Partial unemployment benefit may be paid for a maximum of 18 payroll periods (calendar months) within a 2-year period.', '');
fact('LIE', 'pay', 0.8, 'missoc', 'It generally consists of 80% of the accreditable loss of earnings.', '');
const FULL = 'The employer is obliged to pay the full statutory and occupational social security contributions in accordance with the normal working hours.';
fact('LIE', 'cost', 0.2, 'missoc', 'The insurance covers 60% and the employer 20% of the accreditable loss of earnings.', '');
fact('LIE', 'dues', company('CHE'), 'missoc', FULL, 'At the rate of Switzerland');
fact('CHE', 'cost', 0, 'missoc', '80% of the relevant loss of salary taken into consideration', '', 'One day a month that the company pays itself is left out');
facts.push(['CHE', ID.dues, '', company('CHE'), 'share', YEAR, 'missoc', 'Liechtenstein: "' + FULL + '"', 'estimated', 'm_short_time', 'Contributions on all of the pay, as in Liechtenstein, whose rules are close']);
checks.push(['CHE', ID.dues, '', 'range', '', '', '', 'agrees', ME, today, 'From 0 to 1. Taken over from a neighbour, so no second source']);
fact('DNK', 'months', 30 / WEEKS, 'missoc', 'The person can receive the payment for 30 weeks within 104 weeks.', '30 weeks in months', '', [13 / WEEKS, 'Maximum 13 weeks, as 1 week at work and 1 week receiving UB', 'Changed since']);
fact('DNK', 'pay', benefit('DNK'), 'missoc', 'Normal rate, which is reduced by the number of hours worked.', 'As the unemployment benefit, which has a highest sum');
fact('DNK', 'cost', 0, 'ec_short_time', 'Supplementary unemployment benefits paid by unemployment funds', '');
fact('DNK', 'dues', 0, 'ec_short_time', 'Supplementary unemployment benefits paid by unemployment funds', '', 'The source names no contributions for these hours');
fact('FIN', 'months', 400 / DAYS, 'missoc', 'are paid for a maximum of 400 working days', '400 working days in months. The unemployment benefit is paid while the company sends people home', '', [36, 'and paid for maximum 36 months', 'Changed since']);
fact('FIN', 'pay', benefit('FIN'), 'ec_short_time', 'adjustment unemployment benefit set at a lower level than general unemployment benefits', 'As the unemployment benefit');
fact('FIN', 'cost', 0, 'law_fin', 'the employer may suspend work and payment of wages', '');
fact('FIN', 'dues', 0, 'law_fin', 'the employer may suspend work and payment of wages', '', 'Contributions are due on pay, and there is none');
fact('FRA', 'months', 6, 'missoc', 'maximum 3 months renewable within 6 months over a reference period of 12 consecutive months', '');
fact('FRA', 'pay', 0.6, 'missoc', '60% of previous gross earnings', '', '', [0.6, 'employer pays up to 60% of hourly gross wage']);
fact('FRA', 'cost', 0.6 - 0.36, 'missoc', '36% of the gross hourly wage', 'The company pays 60% and gets 36% back');
fact('FRA', 'dues', 0, 'ec_short_time', 'while in France employers pay pension and unemployment insurance contributions only for hours worked', '');
fact('GRC', 'months', 3, 'missoc', 'can temporarily lay-off employees for a total period of three months per year', '');
fact('GRC', 'pay', 0.6, 'missoc', 'DYPA grants the employees an extra 10% of the average salary', 'Half from the company and a tenth from the state');
fact('GRC', 'cost', 0.5, 'missoc', 'receives from the employer half the amount of the average salary of the two last months', '');
fact('GRC', 'dues', 0, 'missoc', 'receives from the employer half the amount of the average salary of the two last months', '', 'The source names no contributions for these hours');
fact('ISL', 'months', 30, 'missoc', 'Frequency and duration the same as in full unemployment.', '');
said('missoc', 'ISL', 'Maximum 30 months for each benefit period.');
fact('ISL', 'pay', benefit('ISL'), 'missoc', 'Proportional benefits.', 'As the unemployment benefit');
fact('ISL', 'cost', 0, 'missoc', 'Partial unemployment benefits are payable in case of partial job loss.', '');
fact('ISL', 'dues', 0, 'missoc', 'Partial unemployment benefits are payable in case of partial job loss.', '', 'The source names no contributions for these hours');
fact('IRL', 'months', 9, 'missoc', '234 calendar days if the claimant has paid 260 PRSI contributions', '234 days at six a week, in months', 'Only where the week falls to three days or less');
fact('IRL', 'pay', benefit('IRL'), 'missoc', 'One fifth of the weekly Jobseeker’s Benefit rate for each day of unemployment', 'As the unemployment benefit');
fact('IRL', 'cost', 0, 'missoc', 'the employee is entitled to claim Jobseeker\'s Benefit for the days not working', '');
fact('IRL', 'dues', 0, 'missoc', 'One fifth of the weekly Jobseeker’s Benefit rate for each day of unemployment', '', 'The source names no contributions for these hours');
const ITALIAN = (1322.05 * 12) / 36594;
fact('ITA', 'months', 12, 'missoc', 'for a maximum period of 12 months', '', 'In industry and building. Other rules hold elsewhere', [12, 'CIGO: 3 consecutive months, renewable up to 12 months']);
fact('ITA', 'pay', ITALIAN, 'missoc', 'up to a maximum amount of €1,322.05', '80% of the pay, but at most 1,322.05 euros a month, against average pay of 36,594 euros a year (OECD)');
fact('ITA', 'cost', 0, 'missoc', 'up to a maximum amount of €1,322.05', '', 'Paid by the insurance');
fact('ITA', 'dues', 0.08 * ITALIAN, 'ec_short_time', '8% of wage compensation paid to employees', '8% of what people get. The rate is that of 2010');
fact('LUX', 'months', 1022 / ((40 * 365) / 7 / 12), 'missoc', 'Conjunctural unemployment: maximum 1,022 hours per calendar year', '1,022 hours at 40 a week, in months', '', [6, 'allowance payable for up to 6 months within a 12 month reference period']);
fact('LUX', 'pay', 0.8, 'missoc', 'Salary compensatory allowance set at 80% of the gross hourly earnings', '', '', [0.8, 'at 80% of regular gross hourly wage']);
fact('LUX', 'cost', 0, 'missoc', 'The compensation is paid by the Employment Fund.', '');
fact('LUX', 'dues', 0, 'missoc', 'The compensation is paid by the Employment Fund.', '', 'The source names no contributions for these hours');
const PAID = 15 / DAYS;
const ALL = PAID + 26 / WEEKS;
said('law_nor', 'NOR', 'inntil 26 uker uten lønn i løpet av en 18-månedsperiode');
fact('NOR', 'months', ALL, 'law_nor', 'Du kan permittere i inntil 26 uker uten lønn', '15 working days and 26 weeks, in months');
fact('NOR', 'pay', (PAID + (ALL - PAID) * benefit('NOR')) / ALL, 'law_nor', 'betale lønn til den permitterte i 15 arbeidsdager', 'Full pay for 15 working days, then the unemployment benefit');
fact('NOR', 'cost', PAID / ALL, 'law_nor', 'betale lønn til den permitterte i 15 arbeidsdager', 'The company pays the first 15 working days, spread over the whole time');
fact('NOR', 'dues', (PAID * company('NOR')) / ALL, 'law_nor', 'betale lønn til den permitterte i 15 arbeidsdager', 'Contributions on the pay of the first 15 working days, spread over the whole time');
fact('PRT', 'months', 6, 'missoc', 'may not, as a rule, exceed six months', '', '', [6, 'STW: maximum 6 months in case of market']);
fact('PRT', 'pay', 2 / 3, 'missoc', 'equivalent to 2/3 of their normal gross remuneration', '', '', [2 / 3, 'Wage compensation of 2/3 of normal wage']);
fact('PRT', 'cost', 0.3 * (2 / 3), 'missoc', '30% is borne by the employer and 70% of social security', '30% of two thirds of the pay', '', [0.2, 'Wage compensation covered 30% by the employer and 70% by the Social Security Budget.']);
fact('PRT', 'dues', company('PRT'), 'ec_short_time', 'social security contributions are the same as if employees were on full time', 'Contributions on all of the pay, by the rules of 2010');
fact('ESP', 'months', 720 / (365 / 12), 'missoc', 'to a maximum of 720 calendar days', '720 days in months. The unemployment benefit is paid while hours are cut', '', [24, 'Maximum 2 years']);
fact('ESP', 'pay', benefit('ESP'), 'missoc', 'the benefit paid is calculated in the same way as for full unemployment insurance benefits', 'As the unemployment benefit, which has a highest sum');
fact('ESP', 'cost', 0, 'missoc', 'the benefit paid is calculated in the same way as for full unemployment insurance benefits', '');
fact('ESP', 'dues', company('ESP'), 'ec_short_time', 'in Spain the employer and the state pay pensions and sickness insurance contributions also for inactive periods of work', 'All contributions of the company. The state pays a part that the source doesn’t name, so this is at most');
fact('SWE', 'months', 9, 'law_swe', 'för högst sex kalendermånader i följd', 'Six months, and three more if the trouble lasts', 'Only by an agreement with the staff, and only for trouble that nobody could foresee');
said('law_swe', 'SWE', 'förlängas en gång med tre kalendermånader');
fact('SWE', 'pay', 1 - 0.16 / 0.4, 'law_swe', '16 procent av ordinarie lön, om arbetstidsminskningen är 40 procent', 'With 40% fewer hours people lose 16% of their pay');
fact('SWE', 'cost', 1 - 0.16 / 0.4 - 0.43, 'law_swe', 'motsvarar 43 procent av underlaget', 'What people get, less the 43% of the lost pay that the state gives');
fact('SWE', 'dues', (1 - 0.16 / 0.4) * company('SWE'), 'law_swe', '16 procent av ordinarie lön, om arbetstidsminskningen är 40 procent', 'Contributions on what people get for idle hours');
fact('TUR', 'months', 3, 'law_tur', 'işyerinde üç ayı aşmamak üzere kısa çalışma yapılabilir', '', 'The president may make it six');
fact('TUR', 'pay', 0.6, 'law_tur', 'günlük ortalama brüt kazancının % 60’ıdır', '', 'At most one and a half times the minimum wage');
fact('TUR', 'cost', 0, 'law_tur', 'Kısa çalışma halinde İşsizlik Sigortası Fonundan kısa çalışma ödeneği ödenir.', '');
fact('TUR', 'dues', 0, 'law_tur', 'Kısa çalışma halinde İşsizlik Sigortası Fonundan kısa çalışma ödeneği ödenir.', '', 'The source names no contributions for these hours');
fact('BRA', 'months', 5, 'law_bra', 'por um período de dois a cinco meses, para participação do empregado em curso', '', 'With a training course, by an agreement with the staff, and once in 16 months');
fact('BRA', 'pay', benefit('BRA'), 'law_bra', 'valor da bolsa de qualificação profissional', 'As the unemployment benefit');
fact('BRA', 'cost', 0, 'law_bra', 'O empregador poderá conceder ao empregado ajuda compensatória mensal, sem natureza salarial', '', 'The company may add something, it need not');
fact('BRA', 'dues', 0, 'law_bra', 'O empregador poderá conceder ao empregado ajuda compensatória mensal, sem natureza salarial', '', 'What the company may add isn’t pay, so no contributions are due');
const middleRate = (2 / 3 + 1 / 2) / 2;
said('law_jpn', 'JPN', '2/3 中小企業 1/2 大企業');
fact('JPN', 'months', 100 / DAYS, 'law_jpn', '支給日数の上限は1年100日、3年150日', '100 working days a year, in months');
fact('JPN', 'pay', 0.6, 'law_jpn_rules', '平均賃金の６割以上であること', '', 'The least that the law allows');
fact('JPN', 'cost', 0.6 * (1 - middleRate), 'law_jpn', '2/3 中小企業 1/2 大企業', 'The state gives back two thirds to small companies and half to large ones. We take the middle');
fact('JPN', 'dues', 0.6 * company('JPN'), 'law_jpn_rules', '平均賃金の６割以上であること', 'Contributions on what people get for idle hours');
fact('USA', 'months', 26 / WEEKS, 'law_usa_weeks', 'Most states provide up to a maximum of 26 weeks of UC benefits.', '26 weeks in months, the longest that most states pay unemployment benefits', 'Only in some states');
fact('USA', 'pay', benefit('USA'), 'law_usa', 'the amount of unemployment compensation payable to any such employee is a pro rata portion of the unemployment compensation', 'As the unemployment benefit');
fact('USA', 'cost', 0, 'law_usa', '(1) the participation of an employer is voluntary', '', 'A company’s contributions rise later with what its staff drew. They rise the same way after a layoff, so we count it in neither');
fact('USA', 'dues', 0, 'law_usa', '(1) the participation of an employer is voluntary', '', 'None for hours without work. See the note on what the company pays');
fact('USA', 'reach', 27 / 51, 'fed_short_time', 'The number of states with STC programs has remained unchanged at 27', '27 of 50 states and the capital, as if all had the same number of workers', 'Count of 2020');
fact('CAN', 'months', 38 / WEEKS, 'law_can', '(creating a maximum of 38 weeks)', '38 weeks in months', 'Until March 2027 it is 76 weeks. Half as long is usual at first');
fact('CAN', 'pay', benefit('CAN'), 'law_can', 'The Work-Sharing benefit is 55% of normal earnings, capped at the EI maximum', 'As the unemployment benefit, which has a highest sum');
fact('CAN', 'cost', 0, 'law_can', 'Eligible workers receive EI Work-Sharing Benefits during their time off.', '');
fact('CAN', 'dues', 0, 'law_can', 'Eligible workers receive EI Work-Sharing Benefits during their time off.', '', 'The source names no contributions for these hours');
fact('IND', 'months', 45 / (365 / 12), 'law_ind', 'if during any period of twelve months, a worker is so laid-off for more than forty-five days, no such compensation shall be payable', '45 days in months', 'In workplaces of 50 and more');
fact('IND', 'pay', 0.5, 'law_ind', 'compensation which shall be equal to fifty per cent. of the total of the basic wages and dearness allowance', '');
fact('IND', 'cost', 0.5, 'law_ind', 'he shall be paid by the employer for all days during which he is so laid-off', '', 'The state pays nothing');
fact('IND', 'dues', 0, 'law_ind', 'he shall be paid by the employer for all days during which he is so laid-off', '', 'The source names no contributions for these hours');

// ---- the law was read and has nothing that a company can count on
const NONE = 'Benefits do not exist';
for (const iso3 of ['BGR', 'HRV', 'CYP', 'EST', 'HUN', 'LVA', 'LTU', 'MLT', 'POL']) {
  fact(iso3, 'months', 0, 'missoc', NONE, '');
}
fact('NLD', 'months', 0, 'missoc', 'No special provision.', '');
const SWITCHED = 'The law has shorter hours, but only when the government switches them on, so nobody can count on them in a slump';
fact('CZE', 'months', 0, 'law_cze', 'je aktivace jeho poskytování nařízením vlády', '', SWITCHED);
fact('SVK', 'months', 0, 'law_svk', 'v čase trvania vonkajšieho faktora', '', 'The law pays only for trouble from outside, such as a disaster, and not for fewer customers');
fact('SVN', 'months', 0, 'law_svn', 'Employers can use it from December 5, 2025 until March 5, 2026', '', SWITCHED);
fact('ROU', 'months', 0, 'missoc', 'following the declaration of a state of siege or emergency', '', 'Only in an emergency');
fact('GBR', 'months', 0, 'law_gbr', '£41 a day for 5 days in any 3-month period', '', 'The state pays nothing. A company that sends people home without work owes them five days in three months');

// ---- Korea: a private guide names the shares, the law's 70% is not in it
said('law_kor', 'KOR', '근로자에게 지급한 금품의 2/3 지원 - 대규모기업 1/2');
fact('KOR', 'months', 180 / (365 / 12), 'law_kor', '(연 180일)', '180 days a year, in months');
fact('KOR', 'pay', 0.6, 'law_kor', '근로자에게 지급한 금품의 2/3 지원', 'We didn’t find the least that a company must pay in a text of the law that we could open. We take Japan’s 60%');
fact('KOR', 'cost', 0.6 * (1 - middleRate), 'law_kor', '- 대규모기업 1/2', 'The state gives back two thirds to small companies and half to large ones. We take the middle');
fact('KOR', 'dues', 0.6 * company('KOR'), 'law_kor', '근로자에게 지급한 금품의 2/3 지원', 'Contributions on what people get for idle hours');

// ---- countries whose law we haven't read
const read = new Set(facts.map((r) => r[0]));
for (const { iso3 } of [...readTable('data/taxonomy/countries.csv').filter((c) => c.iso3 !== 'WLD' && !read.has(c.iso3)), { iso3: 'WLD' }]) {
  const world = iso3 === 'WLD';
  facts.push([iso3, ID.months, '', 0, UNIT.months, YEAR, 'ours_fill', world ? 'All places together' : 'No text of the law read', 'estimated', 'm_law_not_read', world ? 'Most workers of the world live where we know of no such law' : 'We haven’t read the law there']);
  checks.push([iso3, ID.months, '', 'range', '', '', '', 'agrees', ME, today, 'From 0 to 36. Estimated, so no second source']);
}

// ---- before and in past crises, only to test the engine
const then = [];
const thenChecks = [];
const past = (iso3, what, value, year, words, calculated, note = '') => {
  then.push([iso3, ID[what], '', Number(value.toPrecision(4)), UNIT[what], year, 'ec_short_time', '"' + said('ec_short_time', iso3, words) + '"', calculated ? 'estimated' : 'measured', calculated ? 'm_short_time' : '', [calculated, note].filter(Boolean).join('. ')]);
  thenChecks.push([iso3, ID[what], '', year, 'range', '', '', '', 'agrees', ME, today, 'Within what laws allow; no second source for this year']);
};
past('DEU', 'months', 6, 2008, '6 months at most in non-recession periods', '');
past('DEU', 'pay', 0.6, 2008, '60% of foregone net wages for employees without children', '');
past('DEU', 'cost', 0, 2008, '60% of foregone net wages for employees without children', '', 'Paid by the state');
past('DEU', 'dues', GERMAN, 2008, 'Employers pay SSC for pensions and health insurance on 80%of forgone earnings', 'The same share of the pay as today, with the rates of 2026');
past('DEU', 'months', 18, 2009, '18 months (until December 210)', '', 'Made longer in the crisis');
past('DEU', 'pay', 0.6, 2009, '60-67% of reference net wage', '');
past('DEU', 'cost', 0, 2009, '60-67% of reference net wage', '', 'Paid by the state');
past('DEU', 'dues', GERMAN / 2, 2009, 'SSC reimbursed to employers by PES at 50% in the first 6 months of STW', 'Half of the contributions, with the rates of 2026. From the seventh month the state paid all of them, so this is at most');
past('ESP', 'months', 24, 2008, 'Maximum 2 years', '');
past('ESP', 'pay', benefit('ESP'), 2008, 'Eligibility to UB in proportion to reduction in working time.', 'As the unemployment benefit of today');
past('ESP', 'cost', 0, 2008, 'Eligibility to UB in proportion to reduction in working time.', '', 'Paid by the state');
past('ESP', 'dues', company('ESP'), 2008, 'in Spain the employer and the state pay pensions and sickness insurance contributions also for inactive periods of work', 'All contributions of the company, so this is at most');
past('GRC', 'months', 0, 2009, 'schemes exist, nor have been temporarily introduced in response to the crisis, in Cyprus, Estonia, Greece, Malta and Sweden', '', 'The law of 2026 lets a company pay half for three months. Whether it did so then, this source doesn’t say');

if (missing.length > 0) {
  throw new Error('Not in the text any more:\n' + missing.join('\n'));
}
const HEAD = 'iso3,indicator,category,value,unit,year,source_id,locator,quality,method_id,note';
const CHECKS = 'check,second_source_id,second_value,difference_pct,result,checked_by,checked_on,note';
const OWN = 'labour_short_time.csv';
const table = (path, head, body) => writeFileSync(path, head + '\n' + body.map((r) => r.map(quote).join(',')).join('\n') + '\n');
table('data/facts/' + OWN, HEAD, facts);
table('data/checks/' + OWN, 'iso3,indicator,category,' + CHECKS, checks);
table('data/episodes/' + OWN, HEAD, then);
table('data/episodes/checks/' + OWN, 'iso3,indicator,category,year,' + CHECKS, thenChecks);
table('data/sources/' + OWN, 'source_id,title,publisher,url,accessed,licence', Object.entries(SOURCES).map(([id, [title, publisher, url]]) => [id, title, publisher, url, today, id === 'missoc' ? 'CC BY 4.0, by the legal notice of the European Commission' : 'quoted for figures']));
table('data/methods/' + OWN, 'method_id,title,explanation,formula,inputs', [
  ['m_short_time', 'Shorter hours instead of layoffs, by law', 'In many countries a company with too little to do may cut hours and keep its staff. The state then pays a part of the hours that nobody works. We read in each law how long this may last, what people get for such an hour and what the company still pays, as shares of the pay for an hour of work.\n\nWhat the company pays\nTwo things, kept apart because different people receive them: its part of what people get, and the contributions that it owes to the social insurances for idle hours. What the state gives back is taken off.\n\nBefore or after tax\nSome laws count pay before tax and tax what people get. Others count what is left after tax and tax nothing. Either way people keep about that share of what they usually have in the hand, so the app takes it from pay after tax.\n\nWhat is left out\nCompanies often add something by agreement with their staff. That isn’t law, so it isn’t in here. Where the law pays as much as when somebody is out of work, we take the unemployment benefit of that country.', 'cost = company’s part of what people get - what the state gives back; contributions = rate x pay that they are taken from', 'benefit_replacement|company_contribution_rate|worker_contribution_rate'],
  ['m_law_not_read', 'Where we haven’t read the law on shorter hours', 'We read the law, or a description of it, for 32 countries of Europe and seven others. For the rest we take it that a company can’t count on the state when it cuts hours. That is a guess: some of these countries may have such a law. In the simulation their companies then keep people only as long as that pays for the company itself.', 'months = 0', 'short_time_months'],
]);
console.log(facts.length, 'facts,', then.length, 'of past years,', new Set(facts.map((r) => r[0])).size, 'countries');
const by = new Map();
for (const r of facts) {
  by.set(r[0], { ...by.get(r[0]), [r[1].replace('short_time_', '')]: r[3] });
}
for (const [iso3, v] of by) {
  if (v.months > 0) {
    console.log(iso3, JSON.stringify(v));
  }
}
await save();
