/** Share of people in this cohort who pay off a home loan. */
import { COHORTS } from '../../kit/names';
import { estimated, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const mortgages = {
  USA: estimated(
    share(
      row(COHORTS)([
        0.45, 0.45, 0.45, 0.45, 0.434, 0.434, 0.616, 0.616, 0.434, 0.616, 0.45, 0.45, 0.616, 0.434,
        0.434, 0.434, 0.434, 0.45, 0.45, 0.616, 0.434, 0.616, 0.616, 0.434, 0.434, 0.434, 0.434,
      ]),
    ),
    method.cohortFromScfClass,
    from.scf2022.at(
      words(
        'SCFP2022.csv, family heads aged 25-64 who work for someone else (OCCAT1 1), occupation class OCCAT2 ',
        {
          'factory farm_labour drivers labourers builders_drivers builders farm_sellers farm_workers':
            '"other (production, craft, repair, operators, labourers, farm work)",',
          'teachers software health business_pro health_teaching knowledge_other managers':
            '"managerial or professional",',
          rest: '"technical, sales or services",',
        },
        ' weight WGT over the five implicates; HNH_MORT',
      ),
      2022,
      words(
        'Share of families with a mortgage or home-equity loan on their home, 90% interval ',
        {
          'factory farm_labour drivers labourers builders_drivers builders farm_sellers farm_workers':
            '0.41 to 0.49.',
          'teachers software health business_pro health_teaching knowledge_other managers':
            '0.57 to 0.65.',
          rest: '0.40 to 0.48.',
        },
        ' Same for every cohort of the class.',
      ),
    ),
  ),
} satisfies ByCountry;
