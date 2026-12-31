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
        0.523, 0.523, 0.523, 0.523, 0.598, 0.598, 0.815, 0.815, 0.598, 0.815, 0.523, 0.523, 0.815,
        0.598, 0.598, 0.598, 0.598, 0.523, 0.523, 0.815, 0.598, 0.815, 0.815, 0.598, 0.598, 0.598,
        0.598,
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
        ' weight WGT over the five implicates; HEQUITY (direct stocks, stock funds, retirement and managed accounts in stock)',
      ),
      2022,
      words(
        'Share of families holding any shares, directly or through funds or retirement accounts, 90% interval ',
        {
          'factory farm_labour drivers labourers builders_drivers builders farm_sellers farm_workers':
            '0.47 to 0.56.',
          'teachers software health business_pro health_teaching knowledge_other managers':
            '0.80 to 0.84.',
          rest: '0.56 to 0.64.',
        },
        ' Same for every cohort of the class.',
      ),
    ),
  ),
} satisfies ByCountry;
