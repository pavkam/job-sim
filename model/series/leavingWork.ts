/** Whose numbers the countries give here, where they stand, and what holds for all of them. */
import { noneKnown } from '../kit/number';
import { measures, models } from '../kit/series';
import * as note from '../notes';
import * as from from '../sources';

export const pensionReaches = measures(
  'share',
  from.iloSiq,
  'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_PENSION, sex=SEX_T, Social Security Inquiry Database',
  { error: noneKnown, note: note.pensionCoverage },
);
export const disabilityReaches = measures(
  'share',
  from.iloSiq,
  'ILOSTAT SDG_0131_SEX_SOC_RT_A, classif1=SOC_CONTIG_DISAB, sex=SEX_T, Social Security Inquiry Database',
  { error: noneKnown, note: note.disabilityCoverage2 },
);
export const pensionAge = models(
  'years',
  from.oecdPagDps,
  'OECD Pensions at a Glance, DSD_PAG@DF_DPS, MEASURE=CRPLF22, mean of SEX=M and SEX=F',
  { error: noneKnown, note: note.pensionAge2 },
);
export const pension = models(
  'share',
  from.oecdPagPrr,
  'OECD Pensions at a Glance, DSD_PAG@DF_PRR, MEASURE=GPRR100, SEX=M, OPTIONALITY=M',
  { error: noneKnown, note: note.pensionReplacement2 },
);
