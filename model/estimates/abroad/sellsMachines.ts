/** Share of all software, computers and machinery sold abroad in the world that comes from this country. */
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.oecdTivaExports,
  'TiVA 2026, EXGR, C26+C28+J62_63, counterpart W, {year}; scaled to the rest of the world in FIGARO, 15.4%',
  { error: noneKnown, note: note.machineExportShare, method: method.machineExportSplit },
);

export const sellsMachines = {
  AGO: list.of(0.00001, 2023),
  ARE: list.of(0.002309, 2023),
  BGD: list.of(0.0002, 2023),
  BLR: list.of(0.000804, 2023),
  BRN: list.of(0.000002, 2023),
  CHL: list.of(0.000166, 2023),
  CIV: list.of(0.000049, 2023),
  CMR: list.of(0.000036, 2023),
  COD: list.of(0.000008, 2023),
  COL: list.of(0.000156, 2023),
  CRI: list.of(0.000288, 2023),
  EGY: list.of(0.000254, 2023),
  HKG: list.of(0.001188, 2023),
  ISL: list.of(0.000129, 2023),
  ISR: list.of(0.009404, 2023),
  JOR: list.of(0.000073, 2023),
  KAZ: list.of(0.000244, 2023),
  KEN: list.of(0.000104, 2023),
  KHM: list.of(0.000052, 2023),
  LAO: list.of(0.000008, 2023),
  MAR: list.of(0.000322, 2023),
  MMR: list.of(0.000048, 2023),
  MUS: list.of(0.000023, 2023),
  MYS: list.of(0.010353, 2023),
  NGA: list.of(0.000062, 2023),
  NZL: list.of(0.000478, 2023),
  PAK: list.of(0.000208, 2023),
  PER: list.of(0.000043, 2023),
  PHL: list.of(0.005165, 2023),
  SEN: list.of(0.000007, 2023),
  SGP: list.of(0.036632, 2023),
  STP: list.of(0.000001, 2023),
  THA: list.of(0.011738, 2023),
  TUN: list.of(0.000291, 2023),
  TWN: list.of(0.044212, 2023),
  UKR: list.of(0.001453, 2023),
  VNM: list.of(0.027533, 2023),
  ZMB: list.of(0.000042, 2023),
} satisfies ByCountry;
