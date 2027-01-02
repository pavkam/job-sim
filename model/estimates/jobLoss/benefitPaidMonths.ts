/** Last month with any unemployment insurance payment, including reduced and partial months. */
import { estimated, months } from '../../kit/number';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const benefitPaidMonths = {
  ARG: estimated(
    months(12),
    method.lastPayment,
    from.benefitLawArg.at(
      'Complete schedule ends at month 13 with zero. 2024 minimum wage / pay binds before reductions to 85% and 70% in months 5 and 9.',
      2024,
      '75% of pay after deductions, but never more than the minimum wage, which decides at average pay. Minimum wage and average pay both of 2024. Twelve months from three years of work on, so the same at five years',
    ),
  ),
  BHR: estimated(
    months(9),
    method.lastPayment,
    from.benefitLawBhr.at(
      'Complete schedule ends at month 10 with zero. 2019 ordinary case. 60% of 2020 earnings falls between 200 and 1,000 dinars.',
      2019,
      'Between 200 and 1,000 dinars, which average pay does not touch. Workers from abroad may claim while they live there legally',
    ),
  ),
  BRA: estimated(
    months(5),
    method.lastPayment,
    from.benefitLawBra.at(
      'Complete schedule ends at month 6 with zero. Second 2026 band, 1,777.74 plus half the excess over 2,222.17 at 2025 earnings.',
      2026,
      'Bands of 2026 set against average pay of 2025. Five months from 24 months of work on, so the same at five years',
    ),
  ),
  CHL: estimated(
    months(5),
    method.lastPayment,
    from.benefitLawChl.at(
      'Complete schedule ends at month 6 with zero. March 2026 shared fund, five monthly bands against 2024 earnings. Month two uses 859,762 pesos.',
      2026,
      'The shared fund, for an open-ended contract. Each worker also has savings of their own for this, which are used first and can last longer for those who worked for long',
    ),
  ),
  CHN: estimated(
    months(24),
    method.lastPayment,
    from.benefitLawChn.at(
      'Complete schedule ends at month 25 with zero. 2022 provincial target at nine tenths of the ILO minimum, a proxy for the national payment.',
      2022,
      'Each province sets the sum. We take the 90% of the minimum wage that the state aims at, so many provinces may pay less. The minimum wage is the middle one of the regional ones, from the ILO. After ten years of insurance; after five years: 18 months',
    ),
  ),
  COL: estimated(
    months(4),
    method.lastPayment,
    from.benefitLawCol.at(
      'Complete schedule ends at month 5 with zero. 2024 earnings and minimum. Four declining pieces of 1.5 minima, 30% in month two.',
      2024,
      'One and a half minimum wages in four falling parts, for members of the two lower classes of the family funds, as long as the fund has money. Minimum wage and average pay both of 2024. The same at five years',
    ),
  ),
  CPV: estimated(
    months(4),
    method.lastPayment,
    from.benefitLawCpv.at(
      'Complete schedule ends at month 5 with zero. Age 35–49 after more than two insured years. The 2024 case assumes the ceiling does not bind.',
      2024,
      'Aged 35 to 49. Never more than 2.5 times the minimum wage; we have no recent average pay to test that. The same at five years',
    ),
  ),
  DZA: estimated(
    months(36),
    method.lastPayment,
    from.benefitLawDza.at(
      'Complete schedule ends at month 37 with zero. 2026 rule, mean of monthly 2025 pay at the WDI official exchange rate and the 2024 minimum.',
      2026,
      'Algerians only, and only after layoffs for economic reasons. Counted on the mean of own pay and the minimum wage, so we set it against average pay (2025, ours) and the minimum wage of 2024. After five years: 12 months',
    ),
  ),
  EGY: estimated(
    months(7),
    method.lastPayment,
    from.benefitLawEgy.at(
      'Complete schedule ends at month 8 with zero. 2019 law, first insured claim. Integrate 28, 28, 28 and 112 days at 75, 65, 55 and 45% over 365/12 day months.',
      2019,
      'A translation by a law firm. First claim after more than 36 months of insurance, so the same at five years; else 12 weeks. Weeks turned into the mean of each month. Counted on insured pay, whose upper limit we have not read',
    ),
  ),
  IDN: estimated(
    months(6),
    method.lastPayment,
    from.benefitLawIdn.at(
      'Complete schedule ends at month 7 with zero. 2025 rule, insured wage limited to five million rupiah using 2024 pay.',
      2025,
      'Citizens only. Counted on pay up to 5 million rupiah, more than average pay. The same at five years',
    ),
  ),
  IRN: estimated(
    months(36),
    method.lastPayment,
    from.benefitLawIrn.at(
      'Unemployment Insurance Law of 1990, article 7. ISSA country profile, page 16, October 2025 file. Single claimant under 55, at least 241 insured months. First payment in month 1. Zero from month 37.',
      1990,
      'An eligible registered worker needs six insured months. The rate is 55% of average covered daily earnings over the preceding 90 days. The unskilled minimum wage is a floor and 80% of reference pay a ceiling. We cannot test the floor at average pay. A single worker with five years gets up to 12 months. Dependants can raise the payment and maximum duration. At 55 or older, payment can extend to retirement.',
    ),
  ),
  LAO: estimated(
    months(12),
    method.lastPayment,
    from.benefitLawLao.at(
      'Complete schedule ends at month 13 with zero. Historical 2013 law, at least 145 insured months.',
      2013,
      'After 12 years of insurance. After one to three years: 3 months. Text of 2013',
    ),
  ),
  OMN: estimated(
    months(12),
    method.insuranceSchedule,
    from.omanSpf2026.at(
      'ILO and Social Protection Fund, June 2026, p. 72, notes 58 and 59. From January 2026 the three rates apply to the mean of the last 24 months. Social Protection Law arts. 115 and 119 for the earlier six months.',
      2026,
      'Omani national laid off by the employer, first claim after at least 12 insured months in 36. The monthly minimum of 115 rials cannot exceed usual pay. Even at 325 rials (2024 ILO minimum) the floor never binds. Six months pay 60%, three pay 50% and three pay 40%.',
    ),
  ),
  PHL: estimated(
    months(2),
    method.lastPayment,
    from.benefitLawPhl.at(
      'Complete schedule ends at month 3 with zero. 2025 earnings below the 35,000 peso credit ceiling, after at least 36 contributions.',
      2025,
      'From 36 months of contributions on, once in three years. The same at five years',
    ),
  ),
  RUS: estimated(
    months(6),
    method.insuranceSchedule,
    from.mintrud2026.at(
      'Ministry of Labour, regular claims from 1 February 2026, first and second three-month periods. Rosstat wages and earnings, August 2026, 103,014 roubles a month.',
      2026,
      'Under 50, employed at least 26 weeks in the prior year. At national average pay the maxima of 15,886 and 6,209 roubles bind at 75% and 60%. The minimum is 1,863. The national example uses a district coefficient of one. Regional coefficients raise both limits.',
    ),
  ),
  THA: estimated(
    months(6),
    method.insuranceSchedule,
    from.thaiSso2026.at(
      'SSO, unemployment, p. 18. July 2026 layoff at 15,853 baht a month (NSO Q2 Labour Force Survey, Table 18, whole kingdom). Section 57 uses the three highest insured months in the preceding 15 divided by 90.',
      2026,
      'Six contributions in 15 months. The ceiling rose from 15,000 to 17,500 baht in January 2026. All three highest months qualify at the new base. 60% of the daily base for 180 days, expressed in 30-day pays and averaged over months of 365 / 12 days.',
    ),
  ),
  TUN: estimated(
    months(12),
    method.lastPayment,
    from.benefitLawTun.at(
      'Complete schedule ends at month 13 with zero. 2019 minimum divided by 2019 earnings, after economic dismissal.',
      2019,
      'The last pay, but never more than the minimum wage, which decides at average pay. Both of 2019, the newest pay at the ILO. Only when a company closes or cuts jobs for economic reasons. The same at five years',
    ),
  ),
  UKR: estimated(
    months(3),
    method.lastPayment,
    from.benefitLawUkr.at(
      'Complete schedule ends at month 4 with zero. 2022 martial law example. The minimum wage cap binds for a 90-day claim, counted as three months.',
      2022,
      'The rule under martial law. The minimum wage is the most that is paid and decides at average pay. Before the war it was a year. The same at five years',
    ),
  ),
  UZB: estimated(
    months(3),
    method.lastPayment,
    from.benefitLawUzb.at(
      'Complete schedule ends at month 4 with zero. 2025 case. First month 75%, then two at 50%, both under 3,813,000 at 2022 earnings.',
      2025,
      'A business newspaper on the decree. Never more than three times the minimum wage, which average pay of 2022 does not reach. The same at five years',
    ),
  ),
  VNM: estimated(
    months(12),
    method.lastPayment,
    from.benefitLawVnm.at(
      'Employment Law 74/2025/QH15, articles 38–39, effective 1 January 2026. Eligible claimant with 144 contribution months. Government explanation of 16 January 2026. First payment in month 1. Zero from month 13.',
      2026,
      '60% of the average of the last six contribution months, capped at five times the regional monthly minimum. The example uses 2024 pay and minimum wage as a check on the cap. Ordinarily 12 contributions in 24 months are required, or in 36 for contracts of one to under twelve months. After 12 to 36 contributions the benefit lasts three months, then one more per full year up to 12. Five years gives five months.',
    ),
  ),
  ZAF: estimated(
    months(12),
    method.lastPayment,
    from.benefitLawZaf.at(
      'Complete schedule ends at month 13 with zero. 2020 earnings in the curve at a 2021 ceiling of 17,712. Weight the first 238 days and remaining 127 by overlap with 365/12 day months.',
      2021,
      'The share falls from 60% to 38% as pay rises to 17,712 rand, then 20% after 238 days. The curve of the act with this limit. Average pay of 2020, the newest that we have. A full year after five years of work, so the same at five years',
    ),
  ),
} satisfies ByCountry;
