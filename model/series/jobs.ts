/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown, words } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const workers = measures(
  'share',
  from.worldBank,
  'SH.MED.PHYS.ZS Physicians per 1,000 people (World Bank WDI, from WHO and OECD), {year}, x SP.POP.TOTL',
  { error: noneKnown, note: note.employmentByOccupation2, method: method.detailPublishedCount },
);
export const byIsco = models(
  'people',
  from.iloModel,
  words('EMP_2EMP_SEX_OCU_NB_A; sex=SEX_T; ', {
    '1': 'classif1=OCU_ISCO08_1',
    '2': 'classif1=OCU_ISCO08_2',
    '3': 'classif1=OCU_ISCO08_3',
    '4': 'classif1=OCU_ISCO08_4',
    '5': 'classif1=OCU_ISCO08_5',
    '7': 'classif1=OCU_ISCO08_7',
    '8': 'classif1=OCU_ISCO08_8',
    '96': 'classif1=OCU_ISCO08_96',
  }),
  {
    error: noneKnown,
    note: { '96': 'ILO publishes ISCO major groups 6 and 9 together.', rest: '' },
  },
);
export const pay = measures(
  'ratio',
  from.oecdHealthRemun,
  words('OECD DF_REMUN, factor of average annual wage, employees: ', {
    doctors: 'mean of general practitioners and specialists',
    nurses: 'hospital nurses',
  }),
  {
    error: noneKnown,
    note: words(
      'Pay of ',
      { doctors: 'employed doctors', nurses: 'hospital nurses' },
      ' divided by the average wage of the country (OECD).',
    ),
    method: method.healthPayOecd,
  },
);
