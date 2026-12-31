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
export const informalByIsco = measures(
  'share',
  from.ilostatInformalEmployees,
  'EES_TEES_SEX_IFL_OCU_NB_A, {code}, BA:15715, both sexes, informal over all, ISCO-08 major groups',
  { error: noneKnown, method: method.informalEmployees },
);
export const stateByIsic = measures(
  'share',
  from.ilostatStateEmploys,
  'EMP_TEMP_SEX_ECO_INS_NB_A, {code}, BA:15715, both sexes, public over all, ISIC rev. 4 sections',
  { error: noneKnown, method: method.stateEmploys },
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
export const trainingByLaw = {
  euRegulatedProfessions: measures(
    'years',
    from.euRegulatedProfessions,
    words(
      'Search by profession: ',
      {
        teachers: 'Primary school teacher; Secondary school teacher;',
        lawyers: 'Lawyer/Barrister/Solicitor;',
        primary_teach: 'Primary school teacher;',
      },
      ' column Qualification level',
    ),
    {
      error: noneKnown,
      note: {
        teachers: 'The shorter of the two ways in. Teachers at universities are not in the list',
        lawyers: '',
        primary_teach:
          'Teachers of the early years are listed apart. Nine countries let them begin with less',
      },
      method: method.trainingByLaw,
    },
  ),
  euDirective200536: measures(
    'years',
    from.euDirective200536,
    words(
      'Article ',
      {
        doctors: '24: at least five years and 5,500',
        nurses: '31: at least three years and 4,600',
      },
      ' hours',
    ),
    {
      error: noneKnown,
      note: {
        doctors:
          'Basic training. A family doctor needs three more years (Article 28), other specialists more',
        nurses: '',
      },
      method: method.trainingByLaw,
    },
  ),
};
