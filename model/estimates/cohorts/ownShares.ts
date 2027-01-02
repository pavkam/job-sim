/** Share of people in this cohort who own shares, directly or through funds. */
import { COHORTS } from '../../kit/names';
import { estimated, share, words } from '../../kit/number';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

export const ownShares = {
  USA: estimated(
    share(
      row(COHORTS)([
        0.557, 0.557, 0.557, 0.557, 0.599, 0.599, 0.751, 0.751, 0.599, 0.751, 0.557, 0.557, 0.751,
        0.599, 0.599, 0.599, 0.599, 0.557, 0.557, 0.751, 0.599, 0.751, 0.751, 0.599, 0.599, 0.599,
        0.599,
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
        ' weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
      ),
      2025,
      words(
        'Share of families holding any shares, directly or through funds or retirement accounts, roughly ',
        {
          'factory farm_labour drivers labourers builders_drivers builders farm_sellers farm_workers':
            '0.51 to 0.59',
          'teachers software health business_pro health_teaching knowledge_other managers':
            '0.72 to 0.78',
          rest: '0.55 to 0.65',
        },
        ' by drawing the families anew. Same for every cohort of the class.',
      ),
    ),
  ),
} satisfies ByCountry;
