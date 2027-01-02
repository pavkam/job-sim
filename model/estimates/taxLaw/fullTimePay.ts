/** Average yearly pay of a full-time employee, in which the steps of taxes and contributions are measured. */
import { dollarsAYear, estimated, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'dollars a year',
  from.oecdTaxSteps,
  'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 108674 / PA.NUS.FCRF 1.552, {year}',
  { error: noneKnown, note: note.taxAveragePay, method: method.taxAveragePay },
);

export const fullTimePay = {
  AUS: list.of(70_022, 2025),
  AUT: list.of(71_250, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 63054 / PA.NUS.FCRF 0.885, 2025',
  }),
  BEL: list.of(70_452, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 62348 / PA.NUS.FCRF 0.885, 2025',
  }),
  CAN: list.of(66_090, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 92401 / PA.NUS.FCRF 1.3981, 2025',
  }),
  CHE: list.of(121_145, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 100715 / PA.NUS.FCRF 0.8314, 2025',
  }),
  CHL: list.of(14_928, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 14201852 / PA.NUS.FCRF 951.3295, 2025',
  }),
  COL: list.of(7782, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 31542293 / PA.NUS.FCRF 4053.1358, 2025',
  }),
  CRI: list.of(20_537, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 10340494 / PA.NUS.FCRF 503.4968, 2025',
  }),
  CYP: estimated(
    dollarsAYear(39_201),
    method.taxAveragePay,
    from.eurostatAverageWorker.at(
      'earn_nt_net, P1_NCH_AW100, GRS, NAC, CY, 2025, 34692 / PA.NUS.FCRF 0.8850',
      2025,
      'Average worker of Eurostat, a full-time employee in the private economy, as in the table of the OECD. Eurostat models this worker',
    ),
  ),
  CZE: list.of(26_723, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 584744 / PA.NUS.FCRF 21.882, 2025',
  }),
  DEU: list.of(75_370, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 66700 / PA.NUS.FCRF 0.885, 2025',
  }),
  DNK: list.of(81_106, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 537071 / PA.NUS.FCRF 6.6218, 2025',
  }),
  ESP: list.of(36_926, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 32678 / PA.NUS.FCRF 0.885, 2025',
  }),
  EST: list.of(28_931, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 25603 / PA.NUS.FCRF 0.885, 2025',
  }),
  FIN: list.of(62_671, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 55462 / PA.NUS.FCRF 0.885, 2025',
  }),
  FRA: list.of(51_939, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 45964 / PA.NUS.FCRF 0.885, 2025',
  }),
  GBR: list.of(73_712, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 55983 / PA.NUS.FCRF 0.7595, 2025',
  }),
  GRC: list.of(30_015, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 26563 / PA.NUS.FCRF 0.885, 2025',
  }),
  HUN: list.of(23_944, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 8455487 / PA.NUS.FCRF 353.14, 2025',
  }),
  IRL: list.of(68_090, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 60258 / PA.NUS.FCRF 0.885, 2025',
  }),
  ISL: list.of(96_803, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 12433527 / PA.NUS.FCRF 128.4415, 2025',
  }),
  ISR: list.of(60_760, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 209735 / PA.NUS.FCRF 3.4519, 2025',
  }),
  ITA: list.of(41_351, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 36594 / PA.NUS.FCRF 0.885, 2025',
  }),
  JPN: list.of(38_107, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 5703038 / PA.NUS.FCRF 149.6579, 2025',
  }),
  KOR: list.of(39_896, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 56749797 / PA.NUS.FCRF 1422.4408, 2025',
  }),
  LTU: list.of(32_175, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 28474 / PA.NUS.FCRF 0.885, 2025',
  }),
  LUX: list.of(87_963, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 77844 / PA.NUS.FCRF 0.885, 2025',
  }),
  LVA: list.of(24_092, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 21321 / PA.NUS.FCRF 0.885, 2025',
  }),
  MEX: list.of(11_416, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 219608 / PA.NUS.FCRF 19.2375, 2025',
  }),
  NLD: list.of(78_001, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 69028 / PA.NUS.FCRF 0.885, 2025',
  }),
  NOR: list.of(77_117, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 801695 / PA.NUS.FCRF 10.3958, 2025',
  }),
  NZL: list.of(48_295, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 83073 / PA.NUS.FCRF 1.7201, 2025',
  }),
  POL: list.of(28_118, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 105738 / PA.NUS.FCRF 3.7605, 2025',
  }),
  PRT: list.of(27_407, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 24254 / PA.NUS.FCRF 0.885, 2025',
  }),
  ROU: estimated(
    dollarsAYear(26_757),
    method.taxAveragePay,
    from.eurostatAverageWorker.at(
      'earn_nt_net, P1_NCH_AW100, GRS, NAC, RO, 2025, 119616 / PA.NUS.FCRF 4.4705',
      2025,
      'Average worker of Eurostat, a full-time employee in the private economy, as in the table of the OECD',
    ),
  ),
  SVK: list.of(22_137, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 19590 / PA.NUS.FCRF 0.885, 2025',
  }),
  SVN: list.of(34_053, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 30135 / PA.NUS.FCRF 0.885, 2025',
  }),
  SWE: list.of(56_722, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 557053 / PA.NUS.FCRF 9.8207, 2025',
  }),
  TUR: list.of(21_116, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 833120 / PA.NUS.FCRF 39.4548, 2025',
  }),
  USA: list.of(73_520, 2025, {
    at: 'DSD_TAX_PIT@DF_PIT_TOP_EARN_THRESH, WGE 73520 / PA.NUS.FCRF 1, 2025',
  }),
  ZAF: estimated(
    dollarsAYear(19_640),
    method.taxAveragePay,
    from.taxPayZaf.at(
      'P0277, table 10.1, February, May, August and November 2025. R351336 / PA.NUS.FCRF 17.88875',
      2025,
      'Our proxy for full-time pay uses three months at each reported level. Stats SA includes part-time jobs, bonuses and overtime in the formal non-agricultural sector. We use the World Bank annual exchange rate.',
    ),
  ),
} satisfies ByCountry;
