/** Average yearly pay before tax. */
import { dollarsAYear, estimated, noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'dollars a year',
  from.teamLabourGroups,
  'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, {year}) / employment (EMP_2EMP_SEX_AGE_NB_A, {year}) x median ratio 0.867 of 9 similar countries',
  { error: noneKnown, note: note.averagePay3, method: method.averagePayFromCostRatio },
);

export const averagePay = {
  AFG: list.of(678.955748, 2021, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2024) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  AGO: list.of(3145.43977, 2025),
  ARE: list.of(23820.37496, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.801 of 3 similar countries',
    note: note.averagePay2,
  }),
  ARM: list.of(7129.530378, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.682 of 7 similar countries',
  }),
  BDI: list.of(172.347885, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  BFA: list.of(994.614693, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  BHS: list.of(16144.251393, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.628 of 7 similar countries',
  }),
  BLR: list.of(7390.648231, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.682 of 7 similar countries',
    note: note.averagePay2,
  }),
  BOL: list.of(4526.105813, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.867 of 17 similar countries',
  }),
  BRN: list.of(15366.277317, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.694 of 6 similar countries',
    note: note.averagePay2,
  }),
  CIV: list.of(2129.752008, 2025),
  CMR: list.of(2057.271918, 2025, { note: note.averagePay2 }),
  COD: list.of(735.017593, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  COG: list.of(2843.978482, 2025, { note: note.averagePay2 }),
  COM: list.of(2234.917474, 2025),
  CUB: list.of(6485.42294, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2020) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.688 of 12 similar countries',
    note: note.averagePay2,
  }),
  CYP: list.of(23637.401541, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.828 of 28 similar countries',
  }),
  DZA: list.of(4748.676715, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.664 of 3 similar countries',
    note: note.averagePay2,
  }),
  EGY: list.of(3325.182061, 2025),
  ETH: list.of(692.265456, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  FIN: list.of(54884.826823, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.828 of 28 similar countries',
  }),
  FRA: list.of(56927.055049, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.828 of 28 similar countries',
  }),
  GAB: list.of(6586.148373, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.664 of 3 similar countries',
    note: note.averagePay2,
  }),
  GEO: list.of(7478.382464, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.682 of 7 similar countries',
  }),
  GNB: list.of(827.09263, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  GUY: list.of(31193.233963, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.628 of 7 similar countries',
  }),
  HKG: list.of(43698.588602, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.694 of 6 similar countries',
    note: note.averagePay2,
  }),
  HTI: list.of(3205.774808, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.867 of 17 similar countries',
    note: note.averagePay2,
  }),
  IDN: list.of(5404.669767, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.907 of 10 similar countries',
  }),
  IRN: list.of(5145.430252, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.907 of 10 similar countries',
    note: note.averagePay2,
  }),
  IRQ: list.of(6367.741317, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.710 of 33 similar countries',
    note: note.averagePay2,
  }),
  JAM: list.of(5620.498051, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.688 of 12 similar countries',
    note: note.averagePay2,
  }),
  KGZ: list.of(2286.366074, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.867 of 17 similar countries',
  }),
  KHM: list.of(1923.462328, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.812 of 6 similar countries',
  }),
  KOR: list.of(26330.427725, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.694 of 6 similar countries',
  }),
  LBN: list.of(7630.801273, 2023, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.867 of 17 similar countries',
  }),
  LBR: list.of(920.291733, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  LBY: list.of(6077.585452, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.664 of 3 similar countries',
    note: note.averagePay2,
  }),
  MAR: list.of(5666.567065, 2025, { note: note.averagePay2 }),
  MDG: list.of(387.380309, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  MKD: list.of(8945.61667, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.682 of 7 similar countries',
    note: note.averagePay2,
  }),
  MLI: list.of(1060.655764, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  MLT: list.of(37202.3592, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.828 of 28 similar countries',
  }),
  MNG: list.of(5410.607934, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.907 of 10 similar countries',
  }),
  MOZ: list.of(762.276171, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  MRT: list.of(3415.726241, 2025, { note: note.averagePay2 }),
  MWI: list.of(457.035513, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
    note: note.averagePay2,
  }),
  NER: list.of(381.103864, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  NGA: list.of(1700.803933, 2025),
  NIC: list.of(2473.516618, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.867 of 17 similar countries',
    note: note.averagePay2,
  }),
  OMN: list.of(10228.79349, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.801 of 3 similar countries',
    note: note.averagePay2,
  }),
  PAK: list.of(1984.829649, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.812 of 6 similar countries',
  }),
  PNG: list.of(2358.881069, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.812 of 6 similar countries',
    note: note.averagePay2,
  }),
  PRI: list.of(41183.487992, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.628 of 7 similar countries',
    note: note.averagePay2,
  }),
  PRT: list.of(33174.327578, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.828 of 28 similar countries',
  }),
  PSE: list.of(6085.909864, 2023, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.867 of 17 similar countries',
    note: note.averagePay2,
  }),
  PYF: list.of(23009.555411, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.694 of 6 similar countries',
    note: note.averagePay2,
  }),
  QAT: list.of(20586.012516, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.801 of 3 similar countries',
  }),
  SDN: list.of(1655.879773, 2022, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  SGP: list.of(53224.398555, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.694 of 6 similar countries',
    note: note.averagePay2,
  }),
  SLB: list.of(1508.630966, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.812 of 6 similar countries',
    note: note.averagePay2,
  }),
  SLE: list.of(594.514008, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
    note: note.averagePay2,
  }),
  SOM: list.of(1260.004255, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
    note: note.averagePay2,
  }),
  SRB: list.of(11838.752245, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.682 of 7 similar countries',
  }),
  STP: list.of(8408.468869, 2025, { note: note.averagePay2 }),
  SUR: list.of(6738.23723, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.688 of 12 similar countries',
  }),
  TCD: list.of(1108.375245, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  TGO: list.of(1066.33642, 2025),
  TJK: list.of(1138.875208, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.867 of 17 similar countries',
  }),
  TKM: list.of(6968.425765, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.682 of 7 similar countries',
    note: note.averagePay2,
  }),
  TLS: list.of(1541.617499, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.812 of 6 similar countries',
  }),
  TUN: list.of(6755.35148, 2025),
  TWN: estimated(
    dollarsAYear(38654.1),
    method.taiwanFromPeers,
    from.teamLabourGroups.at(
      'median of HKG 43698.6, JPN 33609.6, KOR 26330.4, SGP 53224.4',
      2025,
      'No free figure for Taiwan read here: the middle value of similar rich East Asian economies',
    ),
  ),
  TZA: list.of(1339.429881, 2025),
  UGA: list.of(796.502934, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
  }),
  UKR: list.of(3575.218647, 2021, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.682 of 7 similar countries',
  }),
  URY: list.of(17992.804165, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.628 of 7 similar countries',
  }),
  VCT: list.of(8964.067923, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.688 of 12 similar countries',
    note: note.averagePay2,
  }),
  VEN: list.of(690.573937, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.867 of 17 similar countries',
    note: note.averagePay2,
  }),
  VUT: list.of(4709.987998, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.812 of 6 similar countries',
    note: note.averagePay2,
  }),
  YEM: list.of(296.178097, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (imf_weo, 2024) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.768 of 96 similar countries',
    note: note.averagePay2,
  }),
  ZAF: list.of(8683.864086, 2025, {
    at: 'labour_share (ilo_lis_modelled) x gdp (wb_wdi_2, 2025) / employment (EMP_2EMP_SEX_AGE_NB_A, 2025) x median ratio 0.664 of 3 similar countries',
  }),
  ZMB: list.of(897.327428, 2025),
  ZWE: list.of(4439.397242, 2025, { note: note.averagePay2 }),
} satisfies ByCountry;
