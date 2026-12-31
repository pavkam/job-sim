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
  'median of 8 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
  { error: noneKnown, note: note.publicSectorShare, method: method.fillClusterMedian },
);

const shared = list.of(0.189149, 2025, {
  at: 'median of 9 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
});
const shared2 = list.of(0.202396, 2025, {
  at: 'median of 25 countries (income) of EMP_TEMP_SEX_AGE_INS_NB_A',
  note: note.publicSectorShare2,
});
const shared3 = list.of(0.152163, 2025, {
  at: 'median of 11 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
});
const shared4 = list.of(0.193753, 2025, {
  at: 'median of 5 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
});
const shared5 = list.of(0.187702, 2025, {
  at: 'median of 6 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
});
const shared6 = list.of(0.101899, 2025, {
  at: 'median of 10 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
});

export const forTheState = {
  AZE: shared,
  BGR: list.of(0.230911, 2025),
  BHR: shared2,
  BLR: shared,
  CHN: shared3,
  COG: list.of(0.084596, 2025, {
    at: 'median of 23 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
  }),
  CYP: list.of(0.230911, 2025),
  DZA: shared4,
  GUM: shared5,
  HKG: shared5,
  IND: shared6,
  ISL: list.of(0.230911, 2025),
  KAZ: shared,
  KWT: shared2,
  LBY: shared4,
  MAC: shared5,
  MLT: list.of(0.230911, 2025),
  MYS: shared3,
  NOR: list.of(0.230911, 2025),
  NZL: shared5,
  OMN: shared2,
  PNG: shared6,
  PRI: list.of(0.183355, 2025, {
    at: 'median of 10 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
  }),
  PYF: shared5,
  QAT: shared2,
  RUS: list.of(0.230911, 2025),
  SAU: shared2,
  TKM: shared,
  TWN: shared5,
  UKR: list.of(0.189149, 2021, {
    at: 'median of 9 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
  }),
  UZB: list.of(0.094296, 2025, {
    at: 'median of 42 countries (income) of EMP_TEMP_SEX_AGE_INS_NB_A',
    note: note.publicSectorShare2,
  }),
  VCT: list.of(0.124799, 2025, {
    at: 'median of 15 countries (income+region) of EMP_TEMP_SEX_AGE_INS_NB_A',
  }),
} satisfies ByCountry;
