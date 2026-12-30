/** Share of the unemployed who have looked for a year or more. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.workSurveys,
  'median of 8 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
  { error: noneKnown, note: note.longTermUnemployedShare, method: method.fillClusterMedian },
);

const shared = list.of(0.588034, 2025, {
  at: 'median of 20 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
});
const shared2 = list.of(0.26691, 2025, {
  at: 'median of 52 countries (income) of UNE_TUNE_SEX_AGE_DUR_NB_A',
  note: note.longTermUnemployedShare2,
});
const shared3 = list.of(0.261046, 2025, {
  at: 'median of 14 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
});
const shared4 = list.of(0.218187, 2025, {
  at: 'median of 9 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
});

export const outForAYear = {
  BEN: shared,
  BHR: shared2,
  BRB: list.of(0.165894, 2025, {
    note: 'No usable value for this country since 2012: in the survey of 2024 the duration is unknown for 94% of the unemployed. Median of similar countries.',
  }),
  CHN: list.of(0.198096, 2025, {
    at: 'median of 12 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
  }),
  COG: shared,
  CUB: shared3,
  GIN: shared,
  GUM: shared4,
  HTI: list.of(0.198907, 2025, {
    at: 'median of 4 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
  }),
  IND: list.of(0.18204, 2025),
  KWT: shared2,
  LBY: list.of(0.603363, 2025, {
    at: 'median of 6 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
  }),
  MRT: list.of(0.588034, 2025, {
    at: 'median of 20 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
    note: 'No usable value for this country since 2012: in the survey of 2025 the duration is unknown for 56% of the unemployed. Median of similar countries.',
  }),
  OMN: shared2,
  PNG: list.of(0.18204, 2025),
  PRI: list.of(0.165894, 2025),
  PYF: shared4,
  SAU: shared2,
  SLB: list.of(0.18204, 2025),
  TJK: list.of(0.463356, 2025, {
    at: 'median of 35 countries (income) of UNE_TUNE_SEX_AGE_DUR_NB_A',
    note: 'No usable value for this country since 2012: in the survey of 2016 the number for 12 months or more is missing. Median of similar countries.',
  }),
  TKM: list.of(0.374601, 2025, {
    at: 'median of 13 countries (income+region) of UNE_TUNE_SEX_AGE_DUR_NB_A',
  }),
  TTO: list.of(0.165894, 2025),
  TWN: shared4,
  UZB: list.of(0.463356, 2025, {
    at: 'median of 35 countries (income) of UNE_TUNE_SEX_AGE_DUR_NB_A',
    note: note.longTermUnemployedShare2,
  }),
  VCT: shared3,
  VUT: list.of(0.18204, 2025),
  YEM: list.of(0.447632, 2025, {
    at: 'median of 19 countries (income) of UNE_TUNE_SEX_AGE_DUR_NB_A',
    note: 'No usable value for this country since 2012: in the survey of 2014 the duration is unknown for 53% of the unemployed. Median of similar countries.',
  }),
} satisfies ByCountry;
