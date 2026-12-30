/** Months of income that people in this cohort have saved in money they can reach. */
import { COHORTS } from '../../kit/names';
import { estimated, months, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const savingsLast = {
  USA: estimated(
    months(
      row(COHORTS)([
        0.617, 0.617, 0.617, 0.617, 0.895, 0.895, 1.731, 1.731, 0.895, 1.731, 0.617, 0.617, 0.895,
        0.895, 0.895, 0.895, 0.895, 0.895, 1.731, 1.731, 1.731, 0.617, 0.617, 0.895, 1.731, 0.895,
        0.895,
      ]),
    ),
    method.cohortFromScfClass,
    from.scf2022.at(
      words(
        'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 ',
        {
          'farm_labour farm_sellers factory builders drivers labourers farm_workers builders_drivers':
            '"other (production, craft, repair, operators, labourers, farm work)",',
          'health teachers software business_pro knowledge_other managers health_teaching':
            '"managerial or professional",',
          rest: '"technical, sales or services",',
        },
        ' weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
      ),
      2022,
      words(
        'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), 90% interval ',
        {
          'farm_labour farm_sellers factory builders drivers labourers farm_workers builders_drivers':
            '0.56 to 0.71.',
          'health teachers software business_pro knowledge_other managers health_teaching':
            '1.61 to 1.85.',
          rest: '0.78 to 1.03.',
        },
        ' Same for every cohort of the class.',
      ),
    ),
  ),
} satisfies ByCountry;
