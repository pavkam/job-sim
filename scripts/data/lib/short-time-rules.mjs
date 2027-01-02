// What we read in the laws on shorter hours, country by country, in our own words. Each line names the passage it rests on.
// A program looks every passage up again, so that a line fails when the text no longer says so.
import { WEEKS, WORKING_DAYS } from './rules-review.mjs';

export const FILES = {
  missoc: ['missoc2026.json'],
  ec: ['ec_short_time.pdf'],
  bra: ['law_bra.html', 'windows-1252'],
  can: ['law_can.pdf'],
  che: ['law_che.html'],
  cze: ['law_cze.html'],
  deuLength: ['law_deu_length.html', 'windows-1252'],
  deuRate: ['law_deu_rate.html', 'windows-1252'],
  deuBase: ['q_DEU163', 'windows-1252'],
  espDues: ['q_ESPss'],
  fin: ['law_fin.html'],
  gbr: ['law_gbr.html'],
  ind: ['law_ind.pdf'],
  jpn: ['law_jpn.pdf'],
  jpnRules: ['law_jpn_rules.pdf'],
  kor: ['law_kor.html'],
  nor: ['law_nor.html'],
  svk: ['law_svk.html'],
  svn: ['law_svn.html'],
  swe: ['law_swe.html'],
  tur: ['law_tur.html', 'windows-1254'],
  usa: ['law_usa.html'],
  usaWeeks: ['law_usa_weeks.pdf'],
  fed: ['fed_short_time.html'],
};

const at = (text, words) => ({ text, words });
const same = where => ['pay', r => r.benefit, where, 'We read in the law that idle hours are paid like unemployment, and took our benefit for that country. So this tests the rule, not the size of the benefit'];
const nobody = (text, words) => [
  'dues',
  () => 0,
  at(text, words),
  'The company owes no pay for these hours, and contributions are taken from pay. The text names none, which is not the same as saying that there are none',
];
const NORWAY = { paid: 15 / WORKING_DAYS, all: 15 / WORKING_DAYS + 26 / WEEKS };
const SWEDEN = 1 - 0.16 / 0.4;
/** What Japan gives back: the middle of small and large companies, in the first 30 days and after them without training. */
export const japanPays = (days, trained) => {
  const first = (2 / 3 + 1 / 2) / 2;
  const later = trained ? first : (1 / 2 + 1 / 4) / 2;
  return 0.6 * (1 - (Math.min(days, 30) * first + Math.max(0, days - 30) * later) / days);
};

/** Country to lines of: what, how it is worked out, where it stands, what we say about it. */
export const RULES = {
  AUT: [
    ['months', () => 6, at('missoc', 'may not exceed 6 months'), 'One project lasts six months. Several together may last 24'],
    same(at('missoc', 'This is based on the unemployment benefit corresponding to the calculation basis')),
    ['cost', () => 0, at('missoc', 'The short-time working allowance to the employer is made up of three instalments'), 'The state pays the allowance back to the company'],
    ['dues', r => 0.5 * (1 - r.benefit) * (r.company + r.worker), at('missoc', 'from the 4th calendar month of short-time working'), 'The state takes over the contributions on the special base from the fourth month. So the company pays them for three months of six, on the part of the pay that nobody gets'],
  ],
  BEL: [
    ['months', () => 12, at('ec', 'between 3 and 12 months'), 'Twelve months hold where part of the week is still worked. Where all work stops it is four weeks. The text is from 2010'],
    same(at('missoc', '60% of the reference salary')),
    ['cost', () => 0, at('missoc', 'The worker receives a benefit for each day of work that should have been done but was not'), 'The unemployment insurance pays the worker'],
    ['dues', () => 0, at('ec', 'No SSC are due, but insurance is maintained'), 'The text of 2010 says it outright'],
  ],
  BRA: [
    ['months', () => 5, at('bra', 'por um período de dois a cinco meses'), 'Two to five months, once in sixteen. It can be made longer only if the company then pays the allowance itself'],
    same(at('bra', 'valor da bolsa de qualificação profissional')),
    ['cost', () => 0, at('bra', 'poderá conceder ao empregado ajuda compensatória mensal, sem natureza salarial'), 'The company may add a sum. It doesn’t have to'],
    ['dues', () => 0, at('bra', 'sem natureza salarial'), 'The law says that the sum a company may add isn’t pay'],
  ],
  CAN: [
    ['months', () => 38 / WEEKS, at('can', 'creating a maximum of 38 weeks'), '26 weeks and 12 more. Until the end of March 2027 up to 76 weeks are allowed'],
    same(at('can', 'x 55% EI rate, up to daily EI maximum')),
    ['cost', () => 0, at('can', 'Employer pays $800 ($25 x 32 hours)'), 'In the example of the government the company pays only for the hours worked'],
    nobody('can', 'Employer pays $800 ($25 x 32 hours)'),
  ],
  CHE: [
    ['months', () => 12, at('che', 'is in principle 12 months within a two-year qualifying period'), 'The ordinary rule. By a decree it is 24 months until 31 January 2027'],
    ['pay', () => 0.8, at('missoc', '80% of the relevant loss of salary taken into consideration'), 'The same passage says twelve periods of a month in two years'],
    ['cost', () => 0, at('che', 'There is a waiting period'), 'The insurance pays, but for one working day a month that stays with the company. The record leaves that day out'],
  ],
  CZE: [['months', () => 0, at('cze', 'je aktivace jeho poskytování nařízením vlády'), 'The law needs a decree of the government first, after a disaster or the like']],
  DEU: [
    ['months', () => 12, at('deuLength', 'von längstens zwölf Monaten'), 'Section 104 of the third social code. By a decree it is 24 months until the end of 2026'],
    ['pay', () => 0.6, at('deuRate', '60 Prozent der Nettoentgeltdifferenz'), 'Section 105 of the third social code, 67% with a child. It is a share of the pay after tax'],
    ['cost', () => 0, at('missoc', 'Financing from first hour of work shortage by the unemployment insurance'), 'Nothing of the allowance stays with the company'],
    ['dues', () => 0.8 * (0.146 + 0.029 + 0.036 + 0.186), at('deuBase', '80 vom Hundert des Unterschiedsbetrags zwischen dem Soll-Entgelt und dem Ist-Entgelt'), 'Section 163 of the sixth social code names the base for pensions. The rates of health, care and pensions are those of 2026. Unemployment insurance asks nothing for idle hours'],
  ],
  DNK: [
    ['months', () => 30 / WEEKS, at('missoc', 'The person can receive the payment for 30 weeks within 104 weeks'), '30 weeks, in months'],
    same(at('missoc', 'Normal rate, which is reduced by the number of hours worked')),
    ['cost', () => 0, at('ec', 'Supplementary unemployment benefits paid by unemployment funds'), 'The funds pay, not the company'],
    nobody('ec', 'Partial continuation of SSC by the employee'),
  ],
  ESP: [
    ['months', () => 720 / (365 / 12), at('missoc', 'to a maximum of 720 calendar days'), 'The longest unemployment benefit, for people who paid in for six years. Most get less'],
    same(at('missoc', 'the benefit paid is calculated in the same way as for full unemployment insurance benefits')),
    ['cost', () => 0, at('missoc', 'the benefit paid is calculated in the same way as for full unemployment insurance benefits'), 'The unemployment insurance pays'],
    ['dues', r => r.company, at('espDues', 'la empresa está obligada al ingreso de las cuotas correspondientes a la aportación empresarial'), 'The social security law in force, article 153 bis, makes the company pay its part of the contributions for hours not worked. The record rests on a text of 2010'],
  ],
  FIN: [
    ['months', () => 400 / WORKING_DAYS, at('missoc', 'are paid for a maximum of 400 working days'), '400 working days, in months. 300 for people with less than three years at work'],
    ['cost', () => 0, at('fin', 'the employer may suspend work and payment of wages'), 'A company that lays off for a time pays no wages'],
    nobody('fin', 'the employer may suspend work and payment of wages'),
  ],
  FRA: [
    ['months', () => 6, at('missoc', 'maximum 3 months renewable within 6 months over a reference period of 12 consecutive months'), 'Three months and three more, in any twelve'],
    ['pay', () => 0.6, at('missoc', 'Monthly allowance paid by employer: 60% of previous gross earnings'), 'A share of the pay before tax'],
    ['cost', () => 0.6 - 0.36, at('missoc', '36% of the gross hourly wage'), 'The company pays 60% and the state gives back 36%'],
    ['dues', () => 0, at('ec', 'in France employers pay pension and unemployment insurance contributions only for hours worked'), 'The text is from 2010'],
  ],
  GBR: [['months', () => 0, at('gbr', 'for 5 days in any 3-month period'), 'The page names only a small sum from the company, and nothing from the state to the company']],
  GRC: [
    ['months', () => 3, at('missoc', 'for a total period of three months per year'), 'Three months a year'],
    ['pay', () => 0.5 + 0.1, at('missoc', 'DYPA grants the employees an extra 10% of the average salary'), 'Half the pay from the company, a tenth from the state'],
    ['cost', () => 0.5, at('missoc', 'receives from the employer half the amount of the average salary'), 'Nobody gives the company its half back'],
  ],
  IND: [
    ['months', () => 45 / (365 / 12), at('ind', 'for more than forty-five days, no such compensation shall be payable'), 'After 45 days nothing is due only if the worker has agreed to that, so it may last longer. We read the bill of 2020, not the act'],
    ['pay', () => 0.5, at('ind', 'equal to fifty per cent. of the total of the basic wages and dearness allowance'), 'Half the basic wage and the allowance for prices. We read the bill of 2020, not the act'],
    ['cost', () => 0.5, at('ind', 'he shall be paid by the employer for all days during which he is so laid-off'), 'The company pays and nobody gives it back'],
  ],
  IRL: [
    ['months', () => 234 / 6 / (52 / 12), at('missoc', '234 calendar days if the claimant has paid 260 PRSI contributions'), '234 days at six a week, in months. 156 days for people who paid in less'],
    same(at('missoc', 'One fifth of the weekly Jobseeker’s Benefit rate for each day of unemployment')),
    ['cost', () => 0, at('missoc', 'One fifth of the weekly Jobseeker’s Benefit rate for each day of unemployment'), 'The state pays the worker for the idle days'],
    nobody('missoc', 'One fifth of the weekly Jobseeker’s Benefit rate for each day of unemployment'),
  ],
  ISL: [
    ['months', () => 30, at('missoc', 'Maximum 30 months for each benefit period'), 'As long as the unemployment benefit'],
    same(at('missoc', 'Proportional benefits. Frequency and duration the same as in full unemployment')),
    ['cost', () => 0, at('missoc', 'Proportional benefits. Frequency and duration the same as in full unemployment'), 'The unemployment insurance pays'],
    nobody('missoc', 'Proportional benefits. Frequency and duration the same as in full unemployment'),
  ],
  ITA: [
    ['months', () => 12, at('missoc', 'for a maximum period of 12 months'), 'The ordinary scheme. The extraordinary one lasts up to 36 months'],
    ['pay', () => Math.min(0.8, (1322.05 * 12) / 36594), at('missoc', 'up to a maximum amount of €1,322.05'), 'The ceiling binds at average pay, since 80% of it would be more. We didn’t test the average pay that the record names'],
    ['cost', () => 0, at('missoc', 'Ordinary earnings supplement (Cassa integrazione guadagni ordinaria): 80% of the total remuneration for non-worked hours'), 'The insurance pays'],
    ['dues', () => (0.08 * 1322.05 * 12) / 36594, at('ec', '8% of wage compensation paid to employees'), 'The same passage asks 4% of companies with up to 50 employees. The text is from 2010, and we didn’t test whether the rate still holds'],
  ],
  JPN: [
    ['months', () => 100 / WORKING_DAYS, at('jpn', '支給日数の上限は1年100日、3年150日'), '100 working days in a year and 150 in three years'],
    ['pay', () => 0.6, at('jpnRules', '平均賃金の６割以上であること'), 'The least that the law allows'],
    [
      'cost',
      () => japanPays(100, false),
      at('jpn', '支給日数30日経過後'),
      'The record holds for the first 30 days. After them the state gives back half to small companies and a quarter to large ones, where less than a tenth of the idle time goes into training. Over the 100 days that the record of months allows, the company would then pay more. Where a tenth or more goes into training it stays as the record says',
      'differs_open',
    ],
    ['dues', r => 0.6 * r.company, at('jpnRules', '平均賃金の６割以上であること'), 'The company pays the allowance itself and is then given a part of it back, so contributions are taken from the whole. That they are due is an inference'],
  ],
  KOR: [
    ['months', () => 180 / (365 / 12), at('kor', '(연 180일)'), '180 days a year, in months'],
    ['cost', () => 0.6 * (1 - (2 / 3 + 1 / 2) / 2), at('kor', '대규모기업 1/2 또는 단축률 50%이상인 경우 2/3'), 'The parts that the state gives back are right, and a large company that cuts hours by half gets two thirds. What people get, 60% as in Japan, is a guess that we couldn’t test'],
    ['dues', r => 0.6 * r.company, at('kor', '사업주 근로자에게 지급한 금품의 2/3 지원'), 'Our rate for the country times the 60% of Japan, a guess that we couldn’t test'],
  ],
  LIE: [
    ['months', () => 18, at('missoc', 'for a maximum of 18 payroll periods (calendar months) within a 2-year period'), 'Eighteen months in two years'],
    ['pay', () => 0.8, at('missoc', 'It generally consists of 80% of the accreditable loss of earnings'), 'A share of the lost pay'],
    ['cost', () => 0.2, at('missoc', 'The insurance covers 60% and the employer 20%'), 'The company pays 20 of the 80 parts'],
    ['dues', r => r.company, at('missoc', 'The employer is obliged to pay the full statutory and occupational social security contributions'), 'The duty is that of Liechtenstein. The rate is that of Switzerland, which is a guess'],
  ],
  LUX: [
    ['months', () => 1022 / (40 * WEEKS), at('missoc', 'Conjunctural unemployment: maximum 1,022 hours per calendar year'), '1,022 hours at 40 a week, if nobody works at all. With shorter hours it lasts longer'],
    ['pay', () => 0.8, at('missoc', 'Salary compensatory allowance set at 80% of the gross hourly earnings'), '90% for hours of training'],
    ['cost', () => 0, at('missoc', 'The compensation is paid by the Employment Fund'), 'The company pays first and gets all of it back. Only in bad weather and after accidents do the first 16 hours stay with it'],
    nobody('missoc', 'The compensation is paid by the Employment Fund'),
  ],
  NOR: [
    ['months', () => NORWAY.all, at('nor', 'inntil 26 uker uten lønn i løpet av en 18-månedsperiode'), '15 working days with pay and then 26 weeks without'],
    ['pay', r => (NORWAY.paid + (NORWAY.all - NORWAY.paid) * r.benefit) / NORWAY.all, at('nor', 'betale lønn til den permitterte i 15 arbeidsdager'), 'Full pay for 15 working days, then our unemployment benefit for the country'],
    ['cost', () => NORWAY.paid / NORWAY.all, at('nor', 'betale lønn til den permitterte i 15 arbeidsdager'), 'The 15 days spread over the longest time. Over a shorter one the share is higher'],
    ['dues', r => (r.company * NORWAY.paid) / NORWAY.all, at('nor', 'betale lønn til den permitterte i 15 arbeidsdager'), 'Our rate for the country on the pay of 15 days, spread over the longest time'],
  ],
  PRT: [
    ['months', () => 6, at('missoc', 'may not, as a rule, exceed six months'), 'A year after a disaster'],
    ['pay', () => 2 / 3, at('missoc', 'equivalent to 2/3 of their normal gross remuneration'), 'With three minimum wages as the most'],
    ['cost', () => (0.3 * 2) / 3, at('missoc', '30% is borne by the employer and 70% of social security'), '30% of two thirds'],
    ['dues', r => r.company, at('ec', "employer's and employees' social security contributions are the same as if employees were on full time"), 'Our rate for the country on the whole pay. The text is from 2010'],
  ],
  ROU: [['months', () => 0, at('missoc', 'following the declaration of a state of siege or emergency'), 'Nothing outside an emergency that the state has declared']],
  SVK: [['months', () => 0, at('svk', 'v čase trvania vonkajšieho faktora'), 'Only while something from outside keeps a company from working. The tables of the European Union name no benefit for the country']],
  SVN: [['months', () => 0, at('svn', 'Employers can use it from December 5, 2025 until March 5, 2026'), 'The window of this decree has closed']],
  SWE: [
    ['months', () => 9, at('swe', 'förlängas en gång med tre kalendermånader'), 'Six months in a row and three more, for a company alone in trouble. A decree for a deep slump allows a year and another'],
    ['pay', () => SWEDEN, at('swe', '16 procent av ordinarie lön, om arbetstidsminskningen är 40 procent'), 'With a fifth less work it is 40% of the pay for an idle hour, and with three fifths less it is 67%'],
    ['cost', () => SWEDEN - 0.43, at('swe', 'motsvarar 43 procent av underlaget'), 'What people get less what the state gives. Section 17 takes the 43% from the pay for the hours cut'],
    ['dues', r => SWEDEN * r.company, at('swe', '16 procent av ordinarie lön, om arbetstidsminskningen är 40 procent'), 'Our rate for the country on what the company pays for idle hours'],
  ],
  TUR: [
    ['months', () => 3, at('tur', 'üç ayı aşmamak üzere kısa çalışma yapılabilir'), 'Three months at the most'],
    ['pay', () => 0.6, at('tur', 'günlük ortalama brüt kazancının % 60’ıdır'), 'Before tax, and no more than one and a half minimum wages'],
    ['cost', () => 0, at('tur', 'Kısa çalışma halinde İşsizlik Sigortası Fonundan kısa çalışma ödeneği ödenir'), 'The unemployment fund pays'],
    nobody('tur', 'Kısa çalışma halinde İşsizlik Sigortası Fonundan kısa çalışma ödeneği ödenir'),
  ],
  USA: [
    ['months', () => 26 / WEEKS, at('usaWeeks', 'Most states provide up to a maximum of 26 weeks of UC benefits'), '26 weeks, in months. Some states pay for no more than 12'],
    same(at('usa', 'is a pro rata portion of the unemployment compensation')),
    ['cost', () => 0, at('usa', 'is a pro rata portion of the unemployment compensation'), 'The state pays the worker. That a company’s rate rises later is left out'],
    nobody('usa', 'is a pro rata portion of the unemployment compensation'),
    ['reach', () => 27 / 51, at('fed', 'The number of states with STC programs has remained unchanged at 27'), '27 of 50 states and the capital, each counted as one. It isn’t the share of workers, and the count is of 2020'],
  ],
  NLD: [['months', () => 0, at('missoc', 'No special provision'), 'The tables of the European Union name none']],
  ...Object.fromEntries(
    ['BGR', 'HRV', 'CYP', 'EST', 'HUN', 'LVA', 'LTU', 'MLT', 'POL'].map(iso3 => [
      iso3,
      [['months', () => 0, at('missoc', 'Benefits do not exist'), 'The tables of the European Union say that there are none']],
    ]),
  ),
};
/** Records that stay open, with the reason. */
export const UNTESTED = {
  'CHE/short_time_company_contributions': 'taken over from Liechtenstein; no text of Switzerland in the archive says it',
  'FIN/short_time_pay': 'the text quoted says that the adjusted benefit is lower than the full one, and names no number',
  'GRC/short_time_company_contributions': 'the company pays half the wage itself, and the text says nothing on contributions. Elsewhere they are counted on such pay',
  'IND/short_time_company_contributions': 'the company pays half the wage itself, and the text says nothing on contributions. Elsewhere they are counted on such pay',
  'KOR/short_time_pay': 'taken over from Japan; no text in the archive names the least that a company must pay',
};
