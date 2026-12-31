/** People at work on farms, in forests and in fishing, by whether they are hired, hire others, work on their own or help their family. */
import { estimated, noneKnown, share, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.iloFarmStatus,
  'EMP_TEMP_SEX_STE_ECO_NB, BX:15732, ECO_AGGREGATE_AGR, {year}',
  {
    error: noneKnown,
    note: 'Employers are not told apart and stand among those on their own. 7% had no clear status and are spread like the rest. The newer survey of 2025 has too many people without a clear status, or is of another kind',
    method: method.farmStatus,
  },
);

export const workers = {
  DJI: list.of({ alone: 0.6217, employees: 0.255, helping: 0.1233 }, 2017),
  IND: estimated(
    share({ alone: 0.4804, employers: 0.03259 }),
    method.farmStatus,
    from.mospiPlfs2025.at(
      'Table (20), all-India rural+urban persons, 01-03 (agriculture), usual status (ps+ss)',
      2025,
      words(
        "The survey's table has employers and people on their own together. The employers are the ILO's share from the same ",
        { alone: 'survey, the rest is here', employers: 'survey' },
      ),
    ),
  ),
  NCL: list.of({ alone: 0.2933, employees: 0.7067 }, 2020, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:15961, ECO_AGGREGATE_AGR, 2020',
    note: 'Employers are not told apart and stand among those on their own. 11% had no clear status and are spread like the rest',
  }),
  NGA: list.of({ alone: 0.3569, employees: 0.01511, employers: 0.3468, helping: 0.2812 }, 2025, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:8313, ECO_AGGREGATE_AGR, 2025',
    note: '12% had no clear status and are spread like the rest',
  }),
  TJK: list.of({ alone: 0.2731, employees: 0.2987, employers: 0.1338, helping: 0.2943 }, 2016, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:498, ECO_AGGREGATE_AGR, 2016',
    note: '7% had no clear status and are spread like the rest',
  }),
  UZB: list.of({ alone: 0.5646, employees: 0.2222, employers: 0.07188, helping: 0.1414 }, 2020, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:15965, ECO_AGGREGATE_AGR, 2020',
    note: '5% had no clear status and are spread like the rest',
  }),
  ATG: list.of({ alone: 0.4768, employees: 0.3241, employers: 0.1991 }, 2018, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:16714, ECO_AGGREGATE_AGR, 2018',
    note: '9% had no clear status and are spread like the rest',
  }),
  MSR: list.of({ alone: 0.6923, employees: 0.3077 }, 2020, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB, BA:15746, ECO_AGGREGATE_AGR, 2020',
    note: 'Employers are not told apart and stand among those on their own. 22% had no clear status and are spread like the rest',
  }),
  NRU: list.of({ alone: 0.4571, employees: 0.5429 }, 2021, {
    at: 'EMP_TEMP_SEX_STE_ECO_NB, AA:1513, ECO_AGGREGATE_AGR, 2021',
    note: 'Employers are not told apart and stand among those on their own. 5% had no clear status and are spread like the rest',
  }),
} satisfies ByCountry;
