// Facts of India, China and Brazil: losing work, homes, support, state income.
// Reads the downloads in data/raw/countries_ind, countries_chn and countries_bra (fetch them with the URLs in
// data/sources/countries_ind_chn_bra.csv; the file name used for each is the first argument of read() or has() below),
// finds each number in the publisher's own text, checks it and writes the facts.
// Run: node scripts/data/countries_ind_chn_bra.mjs          writes data/build/countries_ind_chn_bra.csv, for the check
//      node scripts/data/countries_ind_chn_bra.mjs --land   writes data/facts/countries_ind_chn_bra.csv
// Needs pdftotext for the PDFs. Downloads are data: they are parsed, never executed.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { readFileSync, save, writeFileSync } from './lib/tables.mjs';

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

// ---------------- India ----------------
const IND = 'countries_ind';

// Retrenchment: Industrial Relations Code 2020, s. 70, in force since 21 November 2025.
has(`${IND}/ir_code_2020.pdf`, /No worker employed in any industry who has been in continuous service for not less than one year under an employer shall be retrenched/);
has(`${IND}/ir_code_2020.pdf`, /compensation which shall be equivalent to fifteen days['’] average pay, or average pay of such days as may (?:\d+ )?be notified by the appropriate Government, for every completed year of continuous service or any part thereof in excess of six months/);
has(`${IND}/pib_labour2.html`, /are being made effective from 21st November 2025/);
has(`${IND}/codes_pib.pdf`, /contribute equivalent to 15 days’ last drawn wages of the retrenched worker, within 45 days of retrenchment/);
fact('IND', 'severance_months_per_year', '', 15 / 30, 'months', 2025, 'ind_ir_code_2020',
  "Industrial Relations Code 2020, s. 70 (b): fifteen days' average pay for every completed year of continuous service or any part of it over six months",
  'measured', 'm_days_to_months', 'Fifteen days counted as half a month. Since 21 November 2025 a retrenched worker also gets 15 days of last pay once, through the worker re-skilling fund (s. 83).');
fact('IND', 'severance_min_service_years', '', 1, 'years', 2025, 'ind_ir_code_2020',
  'Industrial Relations Code 2020, s. 70: continuous service of not less than one year under an employer', 'measured', '', '');

// ---------------- China ----------------
const CHN = 'countries_chn';

// Severance: Labour Contract Law 2007, art. 47 (NPC Standing Committee translation).
has(`${CHN}/lcl_2007.pdf`, /Article 47 Financial compensation shall be paid on the basis of the number of years a person works in a unit, the rate being one month’s salary for the work of one full year/);
has(`${CHN}/lcl_2007.pdf`, /three times the average monthly salary of the workers, and the number of years involved shall not exceed 12 years/);
has(`${CHN}/lcl_2007.pdf`, /shall go into effect as of January 1, 2008/);
fact('CHN', 'severance_months_per_year', '', 1, 'months', 2008, 'chn_lcl_2007',
  'Labour Contract Law 2007, art. 47: one month of pay for each full year worked', 'measured', '',
  'Six months to a year count as a year; under six months, half a month. Above three times the local average pay, the pay counted is capped at three times that average and at 12 years. In force since 1 January 2008.');

// Unemployment insurance: Regulations on Unemployment Insurance 1999, arts. 14, 17 and 18.
has(`${CHN}/ui_regs_1999.html`, /累计缴费时间满1年不足5年的，领取失业保险金的期限最长为12个月；累计缴费时间满5年不足10年的，领取失业保险金的期限最长为18个月；累计缴费时间10年以上的，领取失业保险金的期限最长为24个月/);
has(`${CHN}/ui_regs_1999.html`, /失业保险金的标准，按照低于当地最低工资标准、高于城市居民最低生活保障标准的水平/);
fact('CHN', 'jobless_support_months', '', 24, 'months', 1999, 'chn_ui_regs_1999',
  'Regulations on Unemployment Insurance 1999, art. 17: at most 12, 18 or 24 months after 1 to 5, 5 to 10, or 10 and more years of contributions', 'measured', '',
  'The longest term, after ten years of contributions. The benefit lies between the local minimum living allowance and the minimum wage (art. 18), set by each province.');
const insured = read(`${CHN}/nbs_2025.html`, /A total of (\d+\.\d+) million people participated in unemployment insurance program/);
expect('CHN people in unemployment insurance (millions)', insured, 150, 400);

// ---------------- Brazil ----------------
const BRA = 'countries_bra';

// Unemployment insurance: Law 7,998 of 1990 as changed by Law 13,134 of 2015 (planalto.gov.br, consolidated text in Latin-1).
const law = name => readFileSync(`${RAW}/${BRA}/${name}`, 'latin1').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const has1 = (name, pattern) => {
  if (!pattern.test(law(name))) {
    throw new Error(`${name}: ${pattern} not found`);
  }
};
has1('lei_7998.html', /por período máximo variável de 3 \(três\) a 5 \(cinco\) meses, de forma contínua ou alternada, a cada período aquisitivo/);
has1('lei_7998.html', /pelo menos 12 \(doze\) meses nos últimos 18 \(dezoito\) meses imediatamente anteriores à data de dispensa, quando da primeira solicitação/);
fact('BRA', 'jobless_support_months', '', 5, 'months', 2015, 'bra_lei_7998',
  'Law 7,998 of 1990, art. 4, as worded by Law 13,134 of 2015: 3 to 5 monthly payments, set by the workers\' fund council (Codefat)', 'measured', '',
  'The longest term. A first claim needs 12 months of pay in the last 18 (art. 3).');

// Severance: the FGTS fund (Law 8,036 of 1990). The employer pays 8% of pay into the worker's account every month (art. 15),
// and on dismissal without just cause 40% of all that was paid in (art. 18 § 1). The worker may take the account out.
has1('lei_8036.html', /importância correspondente a oito por cento da remuneração paga ou devida, no mês anterior, a cada trabalhador/);
has1('lei_8036.html', /Na hipótese de despedida pelo empregador sem justa causa, depositará este, na conta vinculada do trabalhador no FGTS, importância igual a quarenta por cento do montante de todos os depósitos/);
has1('lei_8036.html', /Gratificação de Natal/);
fact('BRA', 'severance_months_per_year', '', 0.4 * 0.08 * 13, 'months', 1997, 'bra_lei_8036',
  'Law 8,036 of 1990, art. 15 (8% of pay a month, the 13th-month pay included) and art. 18 § 1 (40% of all deposits on dismissal without just cause)', 'measured', 'm_fgts_fine',
  'The fine alone, without interest on the account: 40% of 8% of 13 months of pay a year. The worker also takes out the account itself, about 1.04 months of pay for each year, and gets 30 days of notice plus 3 a year, up to 90 (Law 12,506 of 2011).');
has1('lei_12506.html', /acrescidos 3 \(três\) dias por ano de serviço prestado na mesma empresa, até o máximo de 60 \(sessenta\) dias, perfazendo um total de até 90 \(noventa\) dias/);

// Homes: owned and paid for, and owned and still being paid, 2024 (IBGE PNAD Contínua, as reported by SBT News).
const homes = /A maior parte de domicílios, (\d+),(\d)% \([\d,]+ milhões\), eram próprios e já pagos em 2024, enquanto (\d+)% \([\d,]+ milhões\), próprios e ainda em pagamento/.exec(text(`${BRA}/sbt_rent.html`));
if (!homes) {
  throw new Error('BRA home ownership not found');
}
const paid = Number(homes[1] + '.' + homes[2]) / 100;
const paying = Number(homes[3]) / 100;
has(`${BRA}/sbt_rent.html`, /Domicílios alugados no Brasil chegaram a 23% do total em 2024/);
expect('BRA owned homes 2024', paid + paying, 0.5, 0.8);
fact('BRA', 'home_ownership_rate', '', paid + paying, 'share', 2024, 'bra_sbt_ibge_homes_2024',
  'IBGE, PNAD Contínua 2024, homes by tenure, as reported by SBT News: owned and paid for, plus owned and still being paid', 'measured', 'm_home_owned_sum',
  `Owned and paid ${paid}, owned and still being paid ${paying}; 23% rented. In 2016, 66.8% were owned and paid for.`);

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
writeFileSync(`${target}/countries_ind_chn_bra.csv`, out);
console.log(`${rows.length} facts to ${target}, read ${READ}`);
await save();
