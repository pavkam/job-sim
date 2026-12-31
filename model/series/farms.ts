/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { measures, models } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const workers = measures(
  'share',
  from.iloFarmStatus,
  'EMP_TEMP_SEX_STE_ECO_NB, BA:15715, ECO_AGGREGATE_AGR, {year}',
  { error: noneKnown, method: method.farmStatus },
);
export const eatenAtHome = models(
  'share',
  from.faoRulis,
  'Value of crop used for own consumption, share of total value of crop production, {country} - {year}, National',
  { error: noneKnown, note: note.farmEatenShare },
);
export const familiesMake = measures(
  'share',
  from.eurostatFarmForm,
  'ef_m_farmleg, standard output in euro, legal form, AT, {year}',
  { error: noneKnown, note: note.farmFamilyOutputShare, method: method.farmFamily },
);
