/** Share of workers in informal work. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.workSurveys,
  'median of 41 countries (income) of EMP_NIFL_SEX_RT_A',
  { error: noneKnown, note: note.informalShare3, method: method.fillClusterMedian },
);

const shared = list.of(0.26591, 2025, {
  at: 'median of 7 countries (income+region) of EMP_NIFL_SEX_RT_A',
});
const shared2 = list.of(0.56878, 2025, {
  at: 'median of 13 countries (income+region) of EMP_NIFL_SEX_RT_A',
});
const shared3 = list.of(0.8071, 2025, {
  at: 'median of 9 countries (income+region) of EMP_NIFL_SEX_RT_A',
});
const shared4 = list.of(0.59206, 2025, {
  at: 'median of 9 countries (income+region) of EMP_NIFL_SEX_RT_A',
});
const shared5 = list.of(0.889715, 2025, {
  at: 'median of 20 countries (income+region) of EMP_NIFL_SEX_RT_A',
});
const shared6 = list.of(0.60587, 2025, {
  at: 'median of 5 countries (income+region) of EMP_NIFL_SEX_RT_A',
});

export const informal = {
  ALB: shared,
  AUS: list.of(0.04435, 2025, { note: note.informalShare2 }),
  AZE: shared,
  BHR: list.of(0.04435, 2025, { note: note.informalShare2 }),
  BLR: shared,
  BLZ: shared2,
  BTN: shared3,
  CAN: list.of(0.04435, 2025, { note: note.informalShare2 }),
  CHN: shared4,
  COG: shared5,
  CUB: shared2,
  DZA: shared6,
  GIN: shared5,
  GUM: list.of(0.04435, 2025, { note: note.informalShare2 }),
  HKG: list.of(0.04435, 2025, { note: note.informalShare2 }),
  IRN: shared4,
  ISR: list.of(0.04435, 2025, { note: note.informalShare2 }),
  JPN: list.of(0.04435, 2025, { note: note.informalShare2 }),
  KAZ: shared,
  KWT: list.of(0.04435, 2025, { note: note.informalShare2 }),
  LBY: shared6,
  MAC: list.of(0.04435, 2025, { note: note.informalShare2 }),
  MAR: shared5,
  MLT: list.of(0.04435, 2025, { note: note.informalShare2 }),
  MNE: shared,
  MYS: shared4,
  NCL: list.of(0.04435, 2025, { note: note.informalShare2 }),
  NZL: list.of(0.04435, 2025, { note: note.informalShare2 }),
  OMN: list.of(0.04435, 2025, { note: note.informalShare2 }),
  PHL: shared4,
  PNG: shared3,
  PRI: list.of(0.04435, 2025, { note: note.informalShare2 }),
  PYF: list.of(0.04435, 2025, { note: note.informalShare2 }),
  QAT: list.of(0.04435, 2025, { note: note.informalShare2 }),
  SAU: list.of(0.04435, 2025, { note: note.informalShare2 }),
  SGP: list.of(0.04435, 2025, { note: note.informalShare2 }),
  SLB: shared3,
  STP: shared5,
  TKM: shared,
  TTO: list.of(0.04435, 2025, { note: note.informalShare2 }),
  TWN: list.of(0.04435, 2025, { note: note.informalShare2 }),
  UKR: list.of(0.26591, 2021, { at: 'median of 7 countries (income+region) of EMP_NIFL_SEX_RT_A' }),
  USA: list.of(0.04435, 2025, { note: note.informalShare2 }),
  UZB: list.of(0.841715, 2025, {
    at: 'median of 38 countries (income) of EMP_NIFL_SEX_RT_A',
    note: 'No published value for this country since 2012; median of countries with the same income level.',
  }),
  VCT: shared2,
} satisfies ByCountry;
