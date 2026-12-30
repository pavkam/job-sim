/** Pay of the middle person at work, against average pay. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIloLabourIncomeTenths = guesses(
  'ratio',
  from.iloLabourIncomeTenths,
  'LAP_2LID_QTL_RT_A; all ten tenths; status I',
  { error: noneKnown, note: note.payMedian2, method: method.payFromTenths },
);
const listOecdPayDeciles = guesses('ratio', from.oecdPayDeciles, 'DEC_I; D9_5; both sexes', {
  error: noneKnown,
  note: 'Worked out from full-time employees, as the OECD publishes the ninth decile over the median.',
  method: method.payMedianDecile,
});

export const payMedian = {
  ALB: listIloLabourIncomeTenths.of(0.8704, 2025, {
    at: 'LAP_2LID_QTL_RT_A; all ten tenths; status M',
  }),
  ARE: listIloLabourIncomeTenths.of(0.9317, 2025),
  AZE: listIloLabourIncomeTenths.of(0.6828, 2025),
  BHR: listIloLabourIncomeTenths.of(0.9228, 2025),
  BLR: listIloLabourIncomeTenths.of(0.8251, 2025),
  CHN: listIloLabourIncomeTenths.of(0.8319, 2025, {
    at: 'LAP_2LID_QTL_RT_A; all ten tenths; status M',
  }),
  CUB: listIloLabourIncomeTenths.of(0.7359, 2025),
  DZA: listIloLabourIncomeTenths.of(0.5949, 2025),
  GAB: listIloLabourIncomeTenths.of(0.6062, 2025),
  GUM: listIloLabourIncomeTenths.of(0.8468, 2025),
  HKG: listIloLabourIncomeTenths.of(0.8534, 2025),
  HTI: listIloLabourIncomeTenths.of(0.4598, 2025),
  IRN: listIloLabourIncomeTenths.of(0.695, 2025),
  IRQ: listIloLabourIncomeTenths.of(0.7782, 2025),
  ISR: listOecdPayDeciles.of(0.7731, 2023),
  JPN: listOecdPayDeciles.of(0.9041, 2025),
  KAZ: listIloLabourIncomeTenths.of(0.8127, 2025),
  KGZ: listIloLabourIncomeTenths.of(0.6802, 2025),
  KOR: listOecdPayDeciles.of(0.8238, 2025),
  KWT: listIloLabourIncomeTenths.of(0.9062, 2025),
  LBY: listIloLabourIncomeTenths.of(0.6076, 2025),
  MAC: listIloLabourIncomeTenths.of(0.8828, 2025),
  MAR: listIloLabourIncomeTenths.of(0.5436, 2025),
  MKD: listIloLabourIncomeTenths.of(0.7992, 2025),
  MNE: listIloLabourIncomeTenths.of(0.8041, 2025),
  MYS: listIloLabourIncomeTenths.of(0.7792, 2025),
  NZL: listOecdPayDeciles.of(0.8988, 2025),
  OMN: listIloLabourIncomeTenths.of(0.8922, 2025),
  PNG: listIloLabourIncomeTenths.of(0.4892, 2025),
  PYF: listIloLabourIncomeTenths.of(0.8054, 2025),
  QAT: listIloLabourIncomeTenths.of(0.963, 2025),
  RUS: listIloLabourIncomeTenths.of(0.8473, 2025),
  SAU: listIloLabourIncomeTenths.of(0.9159, 2025),
  SGP: listIloLabourIncomeTenths.of(0.8921, 2025),
  TKM: listIloLabourIncomeTenths.of(0.7471, 2025),
  TWN: listIloLabourIncomeTenths.of(0.8419, 2025),
  UZB: listIloLabourIncomeTenths.of(0.6866, 2025),
  VCT: listIloLabourIncomeTenths.of(0.7366, 2025),
} satisfies ByCountry;
