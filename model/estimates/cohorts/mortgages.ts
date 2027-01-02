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
        0.471, 0.471, 0.471, 0.471, 0.436, 0.436, 0.573, 0.573, 0.436, 0.573, 0.471, 0.471, 0.573,
        0.436, 0.436, 0.436, 0.436, 0.471, 0.471, 0.573, 0.436, 0.573, 0.573, 0.436, 0.436, 0.436,
        0.436,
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
        ' weight WGT over the five implicates; HNH_MORT',
      ),
      2025,
      words(
        'Share of families with a mortgage or home-equity loan on their home, roughly ',
        {
          'factory farm_labour drivers labourers builders_drivers builders farm_sellers farm_workers':
            '0.43 to 0.52',
          'teachers software health business_pro health_teaching knowledge_other managers':
            '0.54 to 0.61',
          rest: '0.39 to 0.48',
        },
        ' by drawing the families anew. Same for every cohort of the class.',
      ),
    ),
  ),
} satisfies ByCountry;
