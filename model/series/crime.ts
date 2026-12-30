/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { measures } from '../kit/series';
import * as method from '../methods';
import * as note from '../notes';
import * as from from '../sources';

export const murders = measures(
  'per 100,000',
  from.wbWdiHomicide,
  'World Bank WDI indicator VC.IHR.PSRC.P5',
  { error: noneKnown, note: note.homicideRate3 },
);
export const police = measures(
  'per 100,000',
  from.eurostatCrimJustJob,
  'Eurostat crim_just_job, isco08=OC5412 (police officers), sex=T, unit=P_HTHAB',
  { error: noneKnown, note: note.policeOfficers },
);
export const thefts = measures(
  'per 100,000',
  from.eurostatCrimOffCat,
  'Eurostat crim_off_cat, unit=P_HTHAB, sum of ICCS0502 theft, ICCS0501 burglary and ICCS0401 robbery, latest year with all three',
  { error: noneKnown, note: note.theftRate15, method: method.theftSum },
);
