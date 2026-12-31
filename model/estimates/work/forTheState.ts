/** Share of workers employed by the state. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.workSurveys,
  'median of 9 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
  { error: noneKnown, note: note.publicSectorShare, method: method.fillClusterMedian },
);

const shared = list.of(0.198967, 2025, {
  at: 'median of 26 countries (income) of EMP_TEMP_SEX_AGE_INS_NB_A',
  note: note.publicSectorShare2,
});
const shared2 = list.of(0.152163, 2025, {
  at: 'median of 11 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
});
const shared3 = list.of(0.193753, 2025, {
  at: 'median of 5 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
});
const shared4 = list.of(0.187702, 2025, {
  at: 'median of 6 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
});
const shared5 = list.of(0.101899, 2025, {
  at: 'median of 10 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
});

export const forTheState = {
  AZE: list.of(0.189149, 2025),
  BEL: list.of(0.222439, 2025),
  BGR: list.of(0.222439, 2025),
  BHR: shared,
  BLR: list.of(0.189149, 2025),
  CHN: shared2,
  COG: list.of(0.084596, 2025, {
    at: 'median of 23 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
  }),
  CYP: list.of(0.222439, 2025),
  CZE: list.of(0.222439, 2025),
  DEU: list.of(0.222439, 2025),
  DNK: list.of(0.222439, 2025),
  DZA: shared3,
  EST: list.of(0.222439, 2025),
  FIN: list.of(0.222439, 2025),
  GUM: shared4,
  HKG: shared4,
  HRV: list.of(0.222439, 2025),
  HUN: list.of(0.222439, 2025),
  IND: shared5,
  IRL: list.of(0.222439, 2025),
  ISL: list.of(0.222439, 2025),
  ITA: list.of(0.222439, 2025),
  KAZ: list.of(0.189149, 2025),
  KWT: shared,
  LBY: shared3,
  LTU: list.of(0.222439, 2025),
  LUX: list.of(0.222439, 2025),
  LVA: list.of(0.222439, 2025),
  MAC: shared4,
  MLT: list.of(0.222439, 2025),
  MYS: shared2,
  NLD: list.of(0.222439, 2025),
  NOR: list.of(0.222439, 2025),
  NZL: shared4,
  OMN: shared,
  PNG: shared5,
  PRI: list.of(0.183355, 2025, {
    at: 'median of 10 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
  }),
  PRT: list.of(0.222439, 2025),
  PYF: shared4,
  QAT: shared,
  ROU: list.of(0.222439, 2025),
  RUS: list.of(0.222439, 2025),
  SAU: shared,
  SVN: list.of(0.222439, 2025),
  SWE: list.of(0.222439, 2025),
  TKM: list.of(0.189149, 2025),
  TWN: shared4,
  UKR: list.of(0.189149, 2021),
  UZB: list.of(0.094296, 2025, {
    at: 'median of 42 countries (income) of EMP_TEMP_SEX_AGE_INS_NB_A',
    note: note.publicSectorShare2,
  }),
  VCT: list.of(0.124799, 2025, {
    at: 'median of 15 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
  }),
} satisfies ByCountry;
