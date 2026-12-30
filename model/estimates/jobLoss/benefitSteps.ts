/** Unemployment benefits as a share of earlier pay, from each month in which that share changes. */
import { estimated, share } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const benefitSteps = {
  ARG: estimated(
    share({ m1: 0.4583, m5: 0.3896, m9: 0.3208 }),
    method.benefitLaws,
    from.benefitLawArg.at(
      '"ni superior al CIEN POR CIENTO (100%) del Salario Mínimo Vital y Móvil vigente"; "SETENTA Y CINCO POR CIENTO (75%) del importe neto"; benefit_law_arg_law: "Del quinto al octavo mes la prestación será equivalente al 85 por ciento de la de los primeros cuatro meses. Del noveno al duodécimo mes la prestación será equivalente al 70 por ciento"',
      2024,
      '75% of pay after deductions, but never more than the minimum wage, which decides at average pay. Minimum wage and average pay both of 2024. Twelve months from three years of work on, so the same at five years',
    ),
  ),
  BRA: estimated(
    share({ m1: 0.6965 }),
    method.benefitLaws,
    from.benefitLawBra.at(
      '"O que exceder a R$ 2.222,17 multiplica-se por 0,5 e soma-se com R$ 1.777,74"; benefit_law_bra_law: "5 (cinco) parcelas, se o trabalhador comprovar"',
      2026,
      'Bands of 2026 set against average pay of 2025. Five months from 24 months of work on, so the same at five years',
    ),
  ),
  CHN: estimated(
    share({ m1: 0.3195 }),
    method.benefitLaws,
    from.benefitLawChn.at(
      '"累计缴费十年以上的，领取失业保险金的期限最长为二十四个月"; "满五年不足十年的，领取失业保险金的期限最长为十八个月"; "失业保险金的标准，由省、自治区、直辖市人民政府确定"; benefit_law_chn_level: "逐步将失业保险金标准提高至最低工资标准的 90%"',
      2022,
      'Each province sets the sum. We take the 90% of the minimum wage that the state aims at, so many provinces may pay less. The minimum wage is the middle one of the regional ones, from the ILO. After ten years of insurance; after five years: 18 months',
    ),
  ),
  COL: estimated(
    share({ m1: 0.4049, m2: 0.3037, m3: 0.2024, m4: 0.1012 }),
    method.benefitLaws,
    from.benefitLawCol.at(
      '"40% de 1.5 salarios m"; "30% de 1.5 salarios m"; "20% de 1.5 salarios m"; "10% de 1.5 salarios m"',
      2024,
      'One and a half minimum wages in four falling parts, for members of the two lower classes of the family funds, as long as the fund has money. Minimum wage and average pay both of 2024. The same at five years',
    ),
  ),
  DZA: estimated(
    share({ m1: 0.692, m10: 0.5536, m19: 0.4152, m28: 0.346 }),
    method.benefitLaws,
    from.benefitLawDza.at(
      '"Salaire mensuel de référence = (Salaire mensuel moyen des 12 derniers mois + SNMG) / 2"; "1ère période 100 % 2 e période 80 % 3 e période 60 % 4 e période 50 %"; "être de nationalité algérienne et résider en Algérie"; "12 mois minimum et 36 mois maximum"',
      2026,
      'Algerians only, and only after layoffs for economic reasons. Counted on the mean of own pay and the minimum wage, so we set it against average pay (2025, ours) and the minimum wage of 2024. After five years: 12 months',
    ),
  ),
  RUS: estimated(
    share({ m1: 0.2235, m4: 0.0874 }),
    method.benefitLaws,
    from.benefitLawRus.at(
      '"в первые три месяца — 75 процентов от его размера; еще три месяца — 60 процентов"; "максимальная — 12 792 рубля"; "5000 рублей в месяц"',
      2023,
      'The paper of the Russian parliament. The limits of June 2023 decide, not the shares. Set against average pay of 2021, the newest at the ILO, so rather too high. The same at five years',
    ),
  ),
  THA: estimated(
    share({ m1: 0.539, m6: 0.4947 }),
    method.benefitLaws,
    from.benefitLawTha.at(
      '"ฐานเงินสมทบสูงสุดไม่เกิน 15,000 บาท"; "ไม่เกิน 180 วัน"',
      2025,
      'A public broadcaster on the regulation of June 2025. 60% of pay up to 15,000 baht, which is less than average pay. Newspapers report a higher limit from 2026 on, which we have not read in the law. The same at five years',
    ),
  ),
  TUN: estimated(
    share({ m1: 0.4373 }),
    method.benefitLaws,
    from.benefitLawTun.at(
      '"représente le montant du dernier salaire perçu dans la limite du SMIG, et est versée pendant 12 mois maximum"',
      2019,
      'The last pay, but never more than the minimum wage, which decides at average pay. Both of 2019, the newest pay at the ILO. Only when a company closes or cuts jobs for economic reasons. The same at five years',
    ),
  ),
  UKR: estimated(
    share({ m1: 0.4378 }),
    method.benefitLaws,
    from.benefitLawUkr.at(
      '"від 18 до 24 років - 70 відсотків"; "тривалість виплати допомоги по безробіттю не може перевищувати 90 календарних днів"; "максимальний розмір допомоги по безробіттю не може перевищувати розміру мінімальної заробітної плати"',
      2022,
      'The rule under martial law. The minimum wage is the most that is paid and decides at average pay. Before the war it was a year. The same at five years',
    ),
  ),
  ZAF: estimated(
    share({ m1: 0.4368, m8: 0.3953, m9: 0.2 }),
    method.benefitLaws,
    from.benefitLawZaf.at(
      '"The maximum IRR is fixed 40 at 60%. The minimum IRR is currently set at 38%"; "shall receive benefits payable at this threshold level"; "IRR = 29.2 + (99779.68 / (3239.6 + Yi))"; benefit_law_zaf_change: "the first 238 days of benefits is paid at the income replacement rate"; benefit_law_zaf_ceiling: "on remuneration not exceeding R 17 712 per month"',
      2021,
      'The share falls from 60% to 38% as pay rises to 17,712 rand, then 20% after 238 days. The curve of the act with this limit. Average pay of 2020, the newest that we have. A full year after five years of work, so the same at five years',
    ),
  ),
} satisfies ByCountry;
