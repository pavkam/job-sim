// What unemployment insurance pays and for how long, read in the laws of countries that the OECD's table doesn't have, and its steps by month.
// Run: node scripts/data/benefit_laws.mjs (RESUME=1 reuses the downloads in data/raw/benefit_laws). Then node scripts/data/economy_fill.mjs.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { quote, readTable, streamTable } from './lib/csv.mjs';
import { pdfText, quoteFrom } from './lib/pdf.mjs';

const READ = '2026-12-30';
const WHO = 'researcher-2';
const RAW = 'data/raw/benefit_laws/';
mkdirSync(RAW, { recursive: true });
const fetchTo = (url, file) => {
  if (!(process.env.RESUME === '1' && existsSync(RAW + file))) {
    execFileSync('curl', ['-sS', '-L', '--fail', '--max-time', '600', '-A', 'Mozilla/5.0 (data research)', '-o', RAW + file, url]);
  }
  return RAW + file;
};
const plain = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#?[a-z0-9]+;/g, ' ');
const textOf = (path, encoding = 'utf8') => {
  const raw = readFileSync(path);
  const start = raw.subarray(0, 4).toString('latin1');
  if (start === '%PDF') {
    return pdfText(path);
  }
  return plain(start.startsWith('PK') ? execFileSync('unzip', ['-p', path, 'word/document.xml'], { maxBuffer: 1e8 }).toString() : raw.toString(encoding));
};

const ILO = 'https://rplumber.ilo.org/data/indicator/?format=.csv&timefrom=2018&id=';
const PAY = 'EAR_EMTA_SEX_ECO_CUR_NB_A';
const MINIMUM = 'EAR_INEE_NOC_NB_A';
const series = (file, id, keep) => {
  const map = new Map();
  for (const r of readTable(fetchTo(ILO + id, file)).filter(keep)) {
    if (r.obs_value !== '') {
      map.set(r.ref_area + r.time, Number(r.obs_value));
    }
  }
  return (iso, year) => {
    const v = map.get(iso + year);
    if (v === undefined) {
      throw new Error('No figure for ' + iso + ' in ' + year + ' in ' + file);
    }
    return v;
  };
};
/** What employees earn in a month, and the lowest legal pay for a month, both in the country's own money. */
const pay = series('pay.csv', PAY + '&sex=SEX_T&classif1=ECO_SECTOR_TOTAL&classif2=CUR_TYPE_LCU', (r) => r.sex === 'SEX_T' && r.classif1 === 'ECO_SECTOR_TOTAL' && r.classif2 === 'CUR_TYPE_LCU');
const minimum = series('minimum.csv', MINIMUM, () => true);

/** The same rate for some months, then nothing. */
const flat = (rate, months) => [[1, rate], [months + 1, 0]];
/** Spans in weeks or days to the mean of each month. spans: [length in months, rate]. */
const byMonth = (spans) => {
  const end = spans.reduce((sum, [length]) => sum + length, 0);
  const steps = [];
  for (let m = 1; m <= Math.ceil(end); m++) {
    let from = 0;
    let mean = 0;
    for (const [length, rate] of spans) {
      mean += Math.max(0, Math.min(m, from + length) - Math.max(m - 1, from)) * rate;
      from += length;
    }
    steps.push([m, mean]);
  }
  return [...steps, [Math.ceil(end) + 1, 0]];
};
const WEEK = 12 * 7 / 365;
const DAY = 12 / 365;
const capped = (share, cap, own) => Math.min(share * own, cap) / own;

const braPay = pay('BRA', 2025);
const argFirst = capped(0.75, minimum('ARG', 2024), pay('ARG', 2024));
// Schedule 2 of the South African act: 60% without any pay, 38% at the ceiling, and 29.2 as the constant. That fixes the curve for any ceiling.
const ZAF_CEILING = 17712;
const zafRate = (own) => (29.2 + (30.8 * 0.4 * ZAF_CEILING) / (0.4 * ZAF_CEILING + own)) / 100;

// The case is that of the OECD's rows: single, no children, average pay, insured for 20 to 25 years (see the tests below), younger than 50, first claim,
// laid off by the employer.
// ourLength: the source doesn't name the length for these years, we worked it out. shared: one document for several countries.
// own: the law's own share, no cap or floor changes it at average pay. Else the rate is ours, worked out with average pay.
const COE = { shared: 'coe', title: 'MISSCEO 2022, comparative table on unemployment', publisher: 'Council of Europe', url: 'https://rm.coe.int/missceo-2022-unemployment-en/1680af75b7' };
const uzbCap = 3813000;
const dzaPay = (Number(readTable('data/facts/labour.csv').find((r) => r.iso3 === 'DZA' && r.indicator === 'average_pay').value) / 12) * JSON.parse(readFileSync(fetchTo('https://api.worldbank.org/v2/country/DZA/indicator/PA.NUS.FCRF?format=json&date=2023:2025', 'dza_rate.json'), 'utf8'))[1].find((r) => r.date === '2025').value;
const dzaBase = (dzaPay + minimum('DZA', 2024)) / 2 / dzaPay;
const colFull = (1.5 * minimum('COL', 2024)) / pay('COL', 2024);
const LAWS = {
  BRA: {
    year: 2026, own: false, steps: flat((1777.74 + 0.5 * (braPay - 2222.17)) / braPay, 5),
    title: 'New amounts of the unemployment benefit for 2026', publisher: 'Agência Gov, Brazil', url: 'https://agenciagov.ebc.com.br/noticias/202601/mte-reajusta-valores-do-beneficio-seguro-desemprego',
    words: 'O que exceder a R$ 2.222,17 multiplica-se por 0,5 e soma-se com R$ 1.777,74',
    more: [{ file: 'BRA_law', encoding: 'latin1', url: 'https://www.planalto.gov.br/ccivil_03/leis/l7998.htm', title: 'Law 7998 of 1990 on the unemployment benefit', publisher: 'Presidency of the Republic, Brazil', words: '5 (cinco) parcelas, se o trabalhador comprovar' }],
    note: 'Bands of 2026 set against average pay of 2025. Five months from 24 months of work on, so the same at five years',
  },
  VNM: {
    year: 2026, own: true, steps: flat(0.6, 12), cap: 5 * minimum('VNM', 2024), at: pay('VNM', 2024),
    title: 'Law on employment, article 39, consolidated text of 2026', publisher: 'Government of Viet Nam', url: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/217-vbhn-vpqh.signed.pdf',
    words: 'bằng 60% mức bình quân tiền lương tháng đóng bảo hiểm thất nghiệp', also: ['thời gian hưởng trợ cấp thất nghiệp tối đa 12 tháng'],
    note: 'After 12 years of insurance. After five years: 5 months. Never more than five times the minimum wage, which average pay does not reach',
  },
  PHL: {
    year: 2025, own: true, steps: flat(0.5, 2), cap: 0.5 * 35000, at: pay('PHL', 2025),
    title: 'Republic Act 11199, Social Security Act of 2018, section 14-B', publisher: 'The LawPhil Project', url: 'https://lawphil.net/statutes/repacts/ra2019/ra_11199_2019.html',
    words: 'equivalent to fifty percent (50%) of the average monthly salary credit for a maximum of two (2) months', also: ['2025 15% 10% 5% 5,000.00 35,000.00'],
    note: 'From 36 months of contributions on, once in three years. The same at five years',
  },
  IDN: {
    year: 2025, own: true, steps: flat(0.6, 6), cap: 0.6 * 5e6, at: pay('IDN', 2024),
    title: 'Job loss insurance, benefits and who may join', publisher: 'BPJS Ketenagakerjaan', url: 'https://www.bpjsketenagakerjaan.go.id/jaminan-kehilangan-pekerjaan.html',
    words: 'sebesar 60% (enam puluh persen) dari Upah, paling lama 6 (enam) bulan', also: ['dengan batas upah Rp. 5.000.000,00'],
    note: 'Citizens only. Counted on pay up to 5 million rupiah, more than average pay. The same at five years',
  },
  ARG: {
    year: 2024, own: false, steps: [[1, argFirst], [5, 0.85 * argFirst], [9, 0.7 * argFirst], [13, 0]],
    title: 'Resolution on the minimum wage and the unemployment benefit, 2026', publisher: 'Consejo Nacional del Empleo, la Productividad y el Salario Mínimo, Vital y Móvil', url: 'https://www.argentina.gob.ar/normativa/nacional/429565/texto',
    words: 'ni superior al CIEN POR CIENTO (100%) del Salario Mínimo Vital y Móvil vigente', also: ['SETENTA Y CINCO POR CIENTO (75%) del importe neto'],
    more: [{ file: 'ARG_law', url: 'https://www.argentina.gob.ar/normativa/nacional/ley-24013-412/actualizacion', title: 'Law 24013 on employment, articles 117 and 118', publisher: 'Government of Argentina', words: 'Del quinto al octavo mes la prestación será equivalente al 85 por ciento de la de los primeros cuatro meses. Del noveno al duodécimo mes la prestación será equivalente al 70 por ciento' }],
    note: '75% of pay after deductions, but never more than the minimum wage, which decides at average pay. Minimum wage and average pay both of 2024. Twelve months from three years of work on, so the same at five years',
  },
  IRN: {
    year: 1990, own: true, steps: flat(0.55, 36),
    title: 'Unemployment insurance law, article 7', publisher: 'Research Center of the Islamic Parliament of Iran', url: 'https://rc.majlis.ir/fa/law/show/91821',
    words: 'بیمه شده بیکار معادل (55%) متوسط مزد', also: ['برای مجردین حداکثر(36) ماه'],
    note: 'Single, insured for more than 20 years. After five years: 12 months. Never less than the minimum wage, so it can be more than this share. We found no average pay to set it against. Text of 1990; we found no later change of this article',
  },
  OMN: {
    year: 2023, own: true, steps: flat(0.6, 6),
    title: 'Social Protection Law, articles 115 and 119', publisher: 'Decree', url: 'https://decree.om/2023/rd20230052/',
    words: 'for a maximum period of 6 (six) consecutive or intermittent months at the rate of 60% (sixty percent) of the average of the wages for the last 2 (two) years', also: ['apply compulsorily to all Omanis working in the Sultanate of Oman'],
    note: 'Omanis only. At least 115 rials. How long one has to be insured is left to a regulation that we have not read',
  },
  BHR: {
    year: 2019, own: true, steps: flat(0.6, 9), cap: 1000, at: pay('BHR', 2020), floor: 200,
    title: 'Law 4 of 2019 amending the law on insurance against unemployment', publisher: 'Legislation and Legal Opinion Commission, Bahrain', url: 'https://www.lloc.gov.bh/FullEn/K0419.docx',
    words: 'The compensation is paid monthly at the rate of 60% of the insured’s wages', also: ['shall be nine consecutive or intermittent months'],
    more: [{ file: 'BHR_law', url: 'https://lloc.gov.bh/FullEn/L7806.docx', title: 'Decree-law 78 of 2006 on insurance against unemployment', publisher: 'Legislation and Legal Opinion Commission, Bahrain', words: 'An unemployed foreign worker shall be a legal resident of the Kingdom' }],
    note: 'Between 200 and 1,000 dinars, which average pay does not touch. Workers from abroad may claim while they live there legally',
  },
  EGY: {
    year: 2019, own: true, steps: byMonth([[4 * WEEK, 0.75], [4 * WEEK, 0.65], [4 * WEEK, 0.55], [16 * WEEK, 0.45]]),
    title: 'Law 148 of 2019 on social insurance and pensions, articles 88 and 89, in English', publisher: 'Andersen Egypt', url: 'https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-148-of-the-Year-2019-1.pdf',
    words: '(65%) for the second four weeks', also: ['(75%) for the first four weeks', '(55%) for the third four weeks', '(45%) for the remaining weeks', 'This period shall be extended to 28 weeks if the insured is unemployed for the first time'],
    note: 'A translation by a law firm. First claim after more than 36 months of insurance, so the same at five years; else 12 weeks. Weeks turned into the mean of each month. Counted on insured pay, whose upper limit we have not read',
  },
  CHL: {
    year: 2026, own: true, steps: [[1, 0.7], [2, 0.6], [3, 0.45], [4, 0.4], [5, 0.35], [6, 0]], cap: 1003056, at: pay('CHL', 2024),
    title: 'Upper and lower amounts of the solidarity fund for the unemployed, March 2026 to February 2027', publisher: 'Diario Oficial de la República de Chile', url: 'https://www.diariooficial.interior.gob.cl/publicaciones/2026/03/05/44392/01/2775172.pdf',
    words: 'Primero 70% 1.003.056 300.917 Segundo 60% 859.762 257.928 Tercero 45% 644.820 193.446 Cuarto 40% 573.176 171.953 Quinto 35%',
    note: 'The shared fund, for an open-ended contract. Each worker also has savings of their own for this, which are used first and can last longer for those who worked for long',
  },
  THA: {
    year: 2025, own: false, steps: byMonth([[180 * DAY, capped(0.6, 0.6 * 15000, pay('THA', 2025))]]),
    title: 'Social security raises the unemployment benefit from 50% to 60%', publisher: 'Thai PBS Policy Watch', url: 'https://policywatch.thaipbs.or.th/article/life-13',
    words: 'ฐานเงินสมทบสูงสุดไม่เกิน 15,000 บาท', also: ['ไม่เกิน 180 วัน'],
    note: 'A public broadcaster on the regulation of June 2025. 60% of pay up to 15,000 baht, which is less than average pay. Newspapers report a higher limit from 2026 on, which we have not read in the law. The same at five years',
  },
  RUS: {
    year: 2023, own: false, steps: [[1, capped(0.75, 12792, pay('RUS', 2021))], [4, capped(0.6, 5000, pay('RUS', 2021))], [7, 0]],
    title: 'Who gets unemployment benefits and how they are counted', publisher: 'Parlamentskaya Gazeta', url: 'https://www.pnp.ru/social/komu-polozheno-posobie-po-bezrabotice-i-kak-ego-rasschityvayut.html',
    words: 'в первые три месяца — 75 процентов от его размера; еще три месяца — 60 процентов', also: ['максимальная — 12 792 рубля', '5000 рублей в месяц'],
    note: 'The paper of the Russian parliament. The limits of June 2023 decide, not the shares. Set against average pay of 2021, the newest at the ILO, so rather too high. The same at five years',
  },
  ZAF: {
    year: 2021, own: false, steps: byMonth([[238 * DAY, zafRate(pay('ZAF', 2020))], [127 * DAY, 0.2]]),
    title: 'Unemployment Insurance Act 63 of 2001, schedules 2 and 3', publisher: 'Government of South Africa', url: 'https://www.gov.za/sites/default/files/gcis_document/201409/a63-010.pdf',
    words: 'The maximum IRR is fixed 40 at 60%. The minimum IRR is currently set at 38%', also: ['shall receive benefits payable at this threshold level', 'IRR = 29.2 + (99779.68 / (3239.6 + Yi))'],
    more: [
      { file: 'ZAF_change', url: 'https://www.parliament.gov.za/storage/app/media/Acts/2016/Act_10_of_2016_Unemployment_Insurance_Amendment_Act.pdf', title: 'Unemployment Insurance Amendment Act 10 of 2016', publisher: 'Parliament of South Africa', words: 'the first 238 days of benefits is paid at the income replacement rate' },
      { file: 'ZAF_ceiling', url: 'https://www.sars.gov.za/latest-news/unemployment-insurance-fund-uif-contributions/', title: 'Pay on which contributions to the unemployment fund are due', publisher: 'South African Revenue Service', words: 'on remuneration not exceeding R 17 712 per month' },
    ],
    note: 'The share falls from 60% to 38% as pay rises to 17,712 rand, then 20% after 238 days. The curve of the act with this limit. Average pay of 2020, the newest that we have. A full year after five years of work, so the same at five years',
  },
  CHN: {
    year: 2022, own: false, steps: flat((0.9 * minimum('CHN', 2022)) / pay('CHN', 2022), 24),
    title: 'Social Insurance Law of the People\'s Republic of China, articles 46 and 47', publisher: 'State Council of China', url: 'https://www.gov.cn/guoqing/2021-10/29/content_5647616.htm',
    words: '累计缴费十年以上的，领取失业保险金的期限最长为二十四个月', also: ['满五年不足十年的，领取失业保险金的期限最长为十八个月', '失业保险金的标准，由省、自治区、直辖市人民政府确定'],
    more: [{ file: 'CHN_level', url: 'https://www.ndrc.gov.cn/fggz/jyysr/jysrsbxf/202206/t20220627_1328819.html', title: 'Unemployment benefit to rise step by step to 90% of the minimum wage', publisher: 'National Development and Reform Commission, China', words: '逐步将失业保险金标准提高至最低工资标准的 90%' }],
    note: 'Each province sets the sum. We take the 90% of the minimum wage that the state aims at, so many provinces may pay less. The minimum wage is the middle one of the regional ones, from the ILO. After ten years of insurance; after five years: 18 months',
  },
  UKR: {
    year: 2022, own: false, steps: flat(capped(0.7, minimum('UKR', 2022), pay('UKR', 2022)), 3),
    title: 'The unemployed under martial law, what the law changes', publisher: 'Ukrainian Parliament Commissioner for Human Rights', url: 'https://www.ombudsman.gov.ua/news_details/status-bezrobitnogo-v-umovah-voyennogo-chasu-noveli-zakonodavstva',
    words: 'від 18 до 24 років - 70 відсотків', also: ['тривалість виплати допомоги по безробіттю не може перевищувати 90 календарних днів', 'максимальний розмір допомоги по безробіттю не може перевищувати розміру мінімальної заробітної плати'],
    note: 'The rule under martial law. The minimum wage is the most that is paid and decides at average pay. Before the war it was a year. The same at five years',
  },
  SRB: {
    ...COE, year: 2022, own: false, steps: flat(((1053 * 365) / 12 / 54650) * 0.5, 9),
    words: 'fixed amount of 1,053 RSD (in January 2022)', also: ['Maximum – 54,650 RSD', 'Maximum – 35,358 RSD (50% of the', '9 months, if insured from 15 to 25 years'],
    note: 'Someone with average pay gets 1,053 dinars a day before deductions. The table says that the most, 54,650 a month, is half of the average wage after deductions. Up to five years: 3 months',
  },
  MDA: {
    ...COE, year: 2022, own: true, steps: flat(0.5, 9),
    words: 'Due to employer decision– 50% of the average monthly insured income', also: ['15 or more years of affiliation: 9 months'],
    note: 'Never more than the average wage. Up to ten years: 5 months',
  },
  BIH: {
    ...COE, year: 2022, own: true, steps: flat(0.4, 12),
    words: 'currently amount to 40% of the average net salary paid in the Federation of BiH', also: ['12 months for 15-25 years'],
    note: 'The Federation, the larger of the two parts of the country. The same sum for everybody. Republika Srpska: 50% of own pay for 12 months. Up to five years: 3 months',
  },
  MKD: {
    ...COE, year: 2022, own: true, ourLength: true, steps: flat(0.5, 10),
    words: '50% of reference earnings for workers who have the right to benefit for up to 12 months', also: ['6 months duration for those with 10 to 12.5 years of employment insurance', '12 months payment for those with more than 25 years'],
    note: 'The length is ours: the table names 6 months for 10 to 12.5 years and 12 months from 25 years on, which is one more month for each 2.5 years. Never more than 80% of the average wage after deductions',
  },
  ALB: {
    ...COE, year: 2019, own: false, steps: flat(11000 / pay('ALB', 2019), 12),
    words: 'Flat-rate benefit equal to 11000 ALL (84 EUR) per month', also: ['For 12 months, where up to the time of entitlement'],
    note: 'One sum for everybody, set against average pay of the same year. The same at five years',
  },
  AZE: {
    ...COE, year: 2022, own: true, steps: [[1, 1], [3, 0.8], [5, 0.7], [7, 0]],
    words: 'For the first 2 calendar months: 100 percent of the average monthly salary of the insured person, For the 3rd-4th calendar months: 80 percent, For 5-6 calendar months: - 70 percent',
    note: 'First claim. The same at five years',
  },
  DZA: {
    year: 2026, own: false, steps: [[1, dzaBase], [10, 0.8 * dzaBase], [19, 0.6 * dzaBase], [28, 0.5 * dzaBase], [37, 0]],
    title: 'Social security of employees in Algeria', publisher: 'CLEISS', url: 'https://www.cleiss.fr/docs/regimes/regime_algerie_salaries.html',
    words: 'Salaire mensuel de référence = (Salaire mensuel moyen des 12 derniers mois + SNMG) / 2', also: ['1ère période 100 % 2 e période 80 % 3 e période 60 % 4 e période 50 %', 'être de nationalité algérienne et résider en Algérie', '12 mois minimum et 36 mois maximum'],
    note: 'Algerians only, and only after layoffs for economic reasons. Counted on the mean of own pay and the minimum wage, so we set it against average pay (2025, ours) and the minimum wage of 2024. After five years: 12 months',
  },
  TUN: {
    year: 2019, own: false, steps: flat(minimum('TUN', 2019) / pay('TUN', 2019), 12),
    title: 'Social security of employees in Tunisia', publisher: 'CLEISS', url: 'https://www.cleiss.fr/docs/regimes/regime_tunisie_salaries.html',
    words: 'représente le montant du dernier salaire perçu dans la limite du SMIG, et est versée pendant 12 mois maximum',
    note: 'The last pay, but never more than the minimum wage, which decides at average pay. Both of 2019, the newest pay at the ILO. Only when a company closes or cuts jobs for economic reasons. The same at five years',
  },
  CPV: {
    year: 2024, own: true, steps: flat(0.65, 4),
    title: 'Social security of employees in Cabo Verde', publisher: 'CLEISS', url: 'https://www.cleiss.fr/docs/regimes/regime_capvert.html',
    words: 'équivaut à 65 % de ce montant', also: ['Entre 35 ans et moins de 50 ans Jusqu\'à 24 mois 3 mois Plus de 24 mois 4 mois', 'ne peut excéder 2,5 fois le salaire mensuel minimum légal'],
    note: 'Aged 35 to 49. Never more than 2.5 times the minimum wage; we have no recent average pay to test that. The same at five years',
  },
  COL: {
    year: 2024, own: false, steps: [[1, 0.4 * colFull], [2, 0.3 * colFull], [3, 0.2 * colFull], [4, 0.1 * colFull], [5, 0]],
    title: 'Law 2225 of 2022 on the protection of the unemployed, article 4', publisher: 'Ministry of Foreign Affairs of Colombia', url: 'https://cancilleria.gov.co/sites/default/files/Normograma/docs/ley_2225_2022.htm',
    words: '40% de 1.5 salarios m', also: ['30% de 1.5 salarios m', '20% de 1.5 salarios m', '10% de 1.5 salarios m'],
    note: 'One and a half minimum wages in four falling parts, for members of the two lower classes of the family funds, as long as the fund has money. Minimum wage and average pay both of 2024. The same at five years',
  },
  LAO: {
    year: 2013, own: true, steps: flat(0.6, 12),
    title: 'Law on social security of 2013, articles 44 to 46, in English', publisher: 'FAOLEX', url: 'https://faolex.fao.org/docs/pdf/lao208893.pdf',
    words: '60 percents of the average of the last six months before being unemployed', also: ['12 months period, If the length of the insured period is 145 months and more'],
    note: 'After 12 years of insurance. After one to three years: 3 months. Text of 2013',
  },
  UZB: {
    year: 2025, own: true, steps: [[1, 0.75], [2, 0.5], [4, 0]], cap: uzbCap, at: pay('UZB', 2022),
    title: 'How unemployment benefits change in Uzbekistan', publisher: 'Spot.uz', url: 'https://www.spot.uz/ru/2025/08/09/unemployment-benefit/',
    words: 'выплачивается в размере 50% от среднемесячной зарплаты', also: ['в размере 75% от среднемесячной зарплаты', 'в течение 3 месяцев'],
    note: 'A business newspaper on the decree. Never more than three times the minimum wage, which average pay of 2022 does not reach. The same at five years',
  },
};
const METHOD = 'm_benefit_laws';
const facts = [];
const checks = [];
const sources = [];
const note4 = (x) => +x.toFixed(4);
/** The OECD's own rule for the two older facts: the rate of month 2, and the last month that still pays at least 90% of it. */
const byRule = (steps) => {
  const at = (m) => steps.filter(([from]) => from <= m).at(-1)[1];
  const second = at(2);
  let months = 0;
  for (let m = 1; m <= 60; m++) {
    if (at(m) >= 0.9 * second) {
      months = m;
    }
  }
  return { rate: second, months };
};
const SECOND = {
  VNM: { file: 'VNM_second', url: 'https://english.luatvietnam.vn/legal-updates/changes-to-unemployment-allowance-entitlements-from-january-1-2026-892-102953-article.html', id: 'benefit_law_second_vnm', title: 'Changes to unemployment allowance entitlements from January 1, 2026', publisher: 'LuatVietnam', words: ['equal to 60% of the average monthly wage', 'Maximum duration: 12 months'], rate: 0.6, months: 12 },
  UKR: { file: 'UKR_second', url: 'https://news.dtkt.ua/society/community/87611-iakii-maksimalnii-termin-nadannia-dopomogi-po-bezrobittiu-pid-cas-diyi-vs', id: 'benefit_law_second_ukr', title: 'The longest time of unemployment benefits under martial law', publisher: 'Debet-Kredit', words: ['не може перевищувати 90 календарних днів'], months: 3 },
  CHL: { file: 'CHL_second', url: 'https://www.chileatiende.gob.cl/fichas/62932-solicitud-del-pago-del-seguro-de-cesantia', id: 'benefit_law_second_chl', title: 'Asking for the unemployment insurance to be paid', publisher: 'ChileAtiende', words: ['Segundo mes: 60%', 'Tercer mes: 45%'], rate: 0.6, months: 2 },
};
for (const [iso, law] of Object.entries(LAWS)) {
  const text = textOf(fetchTo(law.url, law.shared?.toUpperCase() ?? iso));
  [law.words, ...(law.also ?? [])].forEach((w) => quoteFrom(text, iso, w));
  if (law.at !== undefined && (law.cap < law.steps[0][1] * law.at || (law.floor ?? 0) > law.steps[0][1] * law.at)) {
    throw new Error(iso + ': a limit of the law decides at average pay, so the rate is not its own share');
  }
  const id = 'benefit_law_' + (law.shared ?? iso.toLowerCase());
  if (!sources.some(([known]) => known === id)) {
    sources.push([id, law.title, law.publisher, law.url, READ, 'quoted for figures']);
  }
  const others = (law.more ?? []).map((m) => {
    const name = 'benefit_law_' + m.file.toLowerCase();
    quoteFrom(textOf(fetchTo(m.url, m.file), m.encoding), m.file, m.words);
    sources.push([name, m.title, m.publisher, m.url, READ, 'quoted for figures']);
    return name + ': "' + m.words + '"';
  });
  const locator = [...[law.words, ...(law.also ?? [])].map((w) => '"' + w + '"'), ...others].join('; ');
  const { rate, months } = byRule(law.steps);
  const add = (indicator, category, value, unit, quality) => facts.push([iso, indicator, category, note4(value), unit, law.year, id, locator, quality, METHOD, law.note]);
  add('benefit_replacement', '', rate, 'share', law.own ? 'measured' : 'estimated');
  add('benefit_months', '', months, 'months', law.own && !law.ourLength ? 'measured' : 'estimated');
  const changes = law.steps.filter(([, value], i) => i === 0 || note4(value) !== note4(law.steps[i - 1][1]));
  changes.forEach(([from, value]) => add('benefit_steps', 'm' + from, value, 'share', (value === 0 ? !law.ourLength : law.own) ? 'measured' : 'estimated'));
  const second = SECOND[iso];
  if (second) {
    const words = textOf(fetchTo(second.url, second.file));
    second.words.forEach((w) => quoteFrom(words, second.file, w));
    sources.push([second.id, second.title, second.publisher, second.url, READ, 'quoted for figures']);
  }
  for (const f of facts.filter((x) => x[0] === iso)) {
    const theirs = second && { benefit_replacement: second.rate, benefit_months: second.months }[f[1]];
    if (theirs === undefined) {
      checks.push([iso, f[1], f[2], 'source_reread', '', '', '', 'no_second_source', WHO, READ, 'Read in the source itself', '', '']);
      continue;
    }
    if (Math.abs(theirs - f[3]) > 1e-9) {
      throw new Error(iso + ' ' + f[1] + ': ours ' + f[3] + ', second source ' + theirs);
    }
    checks.push([iso, f[1], f[2], 'second_source', second.id, theirs, 0, 'agrees', WHO, READ, '"' + second.words.join('", "') + '"', '', '']);
  }
}

// The steps of the countries in the OECD's table, for the same case. Without social assistance, which is a fact of its own.
const NRR = 'https://sdmx.oecd.org/public/rest/data/OECD.ELS.JAI,DSD_TAXBEN_NRR@DF_NRR/all?startPeriod=2022&dimensionAtObservation=AllDimensions&format=csvfile';
const known = new Map(readTable('data/facts/economy_oecd.csv').filter((r) => r.indicator === 'benefit_replacement').map((r) => [r.iso3, r]));
const table = new Map();
await streamTable(fetchTo(NRR, 'oecd_nrr.csv'), (r) => {
  if (r.HOUSEHOLD_TYPE === 'S_C0' && r.INCOME_PREV === 'AW100' && r.INCOME_PART === '_Z' && r.SOC_ASS_BENEFIT === 'NO' && r.HOUSE_BENEFIT === 'NO' && r.OBS_VALUE !== '' && known.get(r.REF_AREA)?.year === r.TIME_PERIOD) {
    if (!table.has(r.REF_AREA)) {
      table.set(r.REF_AREA, new Map());
    }
    table.get(r.REF_AREA).set(Number(r.UNEMP_DURATION.slice(1)), Number(r.OBS_VALUE) / 100);
  }
});
let same = 0;
for (const [iso, months] of [...table].sort()) {
  let before;
  const steps = [];
  for (let m = 1; m <= 60; m++) {
    const rate = months.get(m);
    if (rate === undefined) {
      throw new Error(iso + ' has no month ' + m);
    }
    if (rate !== before) {
      steps.push([m, rate]);
      before = rate;
    }
  }
  for (const [from, rate] of steps) {
    facts.push([iso, 'benefit_steps', 'm' + from, note4(rate), 'share', known.get(iso).year, 'oecd_nrr', 'OECD DF_NRR, single person without children, previous earnings 100% of the average wage, no earnings while unemployed, without social assistance, month ' + from, 'modelled', 'm_benefit_steps_oecd', before > 0 && from === steps.at(-1)[0] ? 'Holds to month 60, the last in the table' : '']);
    checks.push([iso, 'benefit_steps', 'm' + from, 'second_source', '', '', '', 'no_second_source', WHO, READ, 'Only the OECD tax-benefit model was read', '', '']);
  }
  const { rate } = byRule(steps);
  same += Math.abs(rate - Number(known.get(iso).value)) < 0.005 ? 1 : 0;
}
if (table.size !== known.size) {
  throw new Error('The table has ' + table.size + ' of ' + known.size + ' countries');
}
// Does our way of reading a law give what the OECD's model gives? Three laws of countries that it has. The Croatian one fixes the years of
// insurance: 420 days are for more than 20 and up to 25 years, and the OECD's benefit ends after month 14.
quoteFrom(textOf(fetchTo('https://faolex.fao.org/docs/pdf/cro197921.pdf', 'HRV_test')), 'HRV', '420 dana ako je provela na radu više od 20 godina i 13. 450 dana ako je provela na radu više od 25 godina');
if (facts.find((f) => f[0] === 'HRV' && f[1] === 'benefit_steps' && Number(f[3]) === 0)?.[2] !== 'm15') {
  throw new Error('The benefit of Croatia in the table does not end after 420 days');
}
quoteFrom(textOf(fetchTo('https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724', 'ESP_test')), 'ESP', 'Desde 1.800 hasta 1.979 600 Desde 1.980 hasta 2.159 660 Desde 2.160 720');
quoteFrom(textOf(fetchTo('https://www.gesetze-im-internet.de/sgb_3/__147.html', 'DEU_test')), 'DEU', '20 10 24 12 30 50. 15');
const oecdMonths = new Map(readTable('data/facts/economy_oecd.csv').filter((r) => r.indicator === 'benefit_months').map((r) => [r.iso3, Number(r.value)]));
if (oecdMonths.get('ESP') !== 24 || oecdMonths.get('DEU') !== 12) {
  throw new Error('The longest that the law gives someone below 50 is not what the OECD has for Spain or Germany');
}

const methods = [
  [METHOD, 'What the law pays those who lose their job', 'We read the law, or the page of the office that pays. Many laws pay more or longer to some than to others, so we always take the same person, the one of the OECD table: single, without children, with average pay, insured for 20 to 25 years, younger than 50, laid off by the employer and claiming for the first time. The note says what somebody gets after five years, where that is less.\n\nWhere a limit decides\nMany laws name a share of the pay and a highest sum. Where the pay of the average employee is above the limit, we divide the highest sum by that pay. Such a rate is ours and marked as estimated, because pay and limit are often of different years.\n\nBefore or after deductions\nThe laws count the pay before taxes and contributions, the OECD what is left after them. Our shares are therefore rather low beside those of the OECD.\n\nMonths\nBenefits that change from week to week are turned into the mean of each month. As with the OECD, the days one waits for the first payment are left out. The rate is that of the second month. The number of months counts those that still pay at least 90% of it.', 'rate = min(share x pay, highest sum) / pay; months = max{ m : rate(m) >= 0.9 x rate(2) }', 'average pay of employees and minimum wage in local money, ILOSTAT ' + PAY + ' and ' + MINIMUM],
  ['m_benefit_steps_oecd', 'Unemployment benefits month by month', 'The OECD works out from the rules of each country what is left of the pay after tax in each month without work, up to month 60. We write down each month in which that share changes. It is for a single person without children who earned the average wage. Social assistance is left out, because it is a fact of its own.', 'steps = { (m, rate(m)) : rate(m) differs from rate(m - 1) }', 'OECD DF_NRR'],
];
const csv = (list) => list.map((r) => r.map((x) => quote(String(x))).join(',')).join('\n') + '\n';
writeFileSync('data/facts/economy_benefit_laws.csv', csv([['iso3', 'indicator', 'category', 'value', 'unit', 'year', 'source_id', 'locator', 'quality', 'method_id', 'note'], ...facts]));
writeFileSync('data/checks/economy_benefit_laws.csv', csv([['iso3', 'indicator', 'category', 'check', 'second_source_id', 'second_value', 'difference_pct', 'result', 'checked_by', 'checked_on', 'note', 'second_year', 'compared_value'], ...checks]));
writeFileSync('data/methods/benefit_laws.csv', csv([['method_id', 'title', 'explanation', 'formula', 'inputs'], ...methods]));
writeFileSync('data/sources/benefit_laws.csv', csv([['source_id', 'title', 'publisher', 'url', 'accessed', 'licence'], ...sources]));
for (const [iso, law] of Object.entries(LAWS)) {
  const { rate, months } = byRule(law.steps);
  console.log(iso, note4(rate), months, law.steps.map(([m, v]) => m + ':' + note4(v)).join(' '));
}
console.log(facts.length, 'records.', table.size, 'countries of the OECD,', same, 'with the same rate in month 2 as with social assistance');
