/** What the worker pays into pensions, health and other insurance on each further unit of pay. A last step at 0 is a ceiling. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.oecdTaxSteps,
  'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, {code}, {year}, over the average wage 63054',
  { error: noneKnown, note: note.workerContributionRate2, method: method.taxStepsPaid },
);

export const workerPays = {
  AUT: list.of({ s1: 0.1793, s2: 0.0538 }, 2025),
  BEL: list.of({ s1: 0.1366, s2: 0.1468, s3: 0.1382, s4: 0.1307 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, BEL, 2025, over the average wage 62348',
  }),
  CAN: list.of({ s1: 0.0822, s2: 0.0383, s3: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, CAN, 2025, over the average wage 92401',
  }),
  FIN: list.of({ s1: 0.0953, s2: 0.0955 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, FIN, 2025, over the average wage 55462',
  }),
  IRL: list.of({ s1: 0.041 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, IRL, 2025, over the average wage 60258',
  }),
  ISL: list.of({ s1: 0.0017, s2: 0 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, ISL, 2025, over the average wage 12433527',
  }),
  LTU: list.of({ s1: 0.195, s2: 0.1396 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, LTU, 2025, over the average wage 28474',
  }),
  NLD: list.of({ s1: 0.1037, s2: 0.093, s3: 0.0707, s4: 0.0471 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, NLD, 2025, over the average wage 69028',
  }),
  NOR: list.of({ s1: 0.077 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, NOR, 2025, over the average wage 801695',
  }),
  SVK: list.of({ s1: 0.134, s2: 0.04 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, SVK, 2025, over the average wage 19590',
  }),
  SVN: list.of({ s1: 0.2479, s2: 0.226 }, 2025, {
    at: 'DSD_TAX_SSC@DF_SSC_EMPLOYEE and DF_PIT_AV, SVN, 2025, over the average wage 30135',
  }),
} satisfies ByCountry;
