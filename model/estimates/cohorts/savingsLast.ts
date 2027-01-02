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
        0.638, 0.638, 0.638, 0.638, 0.771, 0.771, 1.495, 1.495, 0.771, 1.495, 0.638, 0.638, 1.495,
        0.771, 0.771, 0.771, 0.771, 0.638, 0.638, 1.495, 0.771, 1.495, 1.495, 0.771, 0.771, 0.771,
        0.771,
      ]),
    ),
    method.cohortFromScfClass,
    from.fedScf2025.at(
      words(
        'SCFP2025.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 ',
        {
          'factory farm_labour drivers labourers builders_drivers builders farm_sellers farm_workers':
            '"other (production, craft, repair, operators, labourers, farm work)",',
          'teachers software health business_pro health_teaching knowledge_other managers':
            '"managerial or professional",',
          rest: '"technical, sales or services",',
        },
        ' weight WGT over the five implicates; median of LIQ / (WAGEINC / 12)',
      ),
      2025,
      words(
        'Median months of wages held in transaction accounts (checking, savings, money market, call, prepaid), roughly ',
        {
          'factory farm_labour drivers labourers builders_drivers builders farm_sellers farm_workers':
            '0.51 to 0.77',
          'teachers software health business_pro health_teaching knowledge_other managers':
            '1.30 to 1.69',
          rest: '0.70 to 0.97',
        },
        ' by drawing the families anew. Same for every cohort of the class.',
      ),
    ),
  ),
} satisfies ByCountry;
