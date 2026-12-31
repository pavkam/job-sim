/** Share of this band’s spending that goes to one kind of spending: food for home, eating out, travel, leisure, paid care, housing, energy at home, home repairs, everyday goods, goods that can wait or everything else. */
import { SPENDINGS } from '../../kit/names';
import { estimated, noneKnown, share, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { grid } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = ['care', 'other'] as const;
const list = guesses(
  'share',
  from.eurostatHbs,
  words('Median of the 5 measured countries of upper-middle income for fifth ', {
    'd1 d2': '1, scaled so that the kinds add up to 1 (they added up to 1.025)',
    'd3 d4': '2, scaled so that the kinds add up to 1 (they added up to 0.956)',
    'd5 d6': '3, scaled so that the kinds add up to 1 (they added up to 0.97)',
    'd7 d8': '4, scaled so that the kinds add up to 1 (they added up to 0.976)',
    'd9 d10': '5, scaled so that the kinds add up to 1 (they added up to 0.958)',
  }),
  { error: noneKnown, note: note.spendingShareByBand2, method: method.spendingShareFill },
);

const shared = list.of(
  grid(SPENDINGS)({
    d1: [0, 0.391, 0.011, 0.003, 0.191, 0.116, 0.007, 0.11, 0.011, 0.15, 0.01],
    d2: [0, 0.391, 0.011, 0.003, 0.191, 0.116, 0.007, 0.11, 0.011, 0.15, 0.01],
    d3: [0, 0.342, 0.019, 0.005, 0.192, 0.097, 0.017, 0.121, 0.02, 0.169, 0.017],
    d4: [0, 0.342, 0.019, 0.005, 0.192, 0.097, 0.017, 0.121, 0.02, 0.169, 0.017],
    d5: [0, 0.332, 0.013, 0.006, 0.175, 0.091, 0.013, 0.126, 0.027, 0.197, 0.02],
    d6: [0, 0.332, 0.013, 0.006, 0.175, 0.091, 0.013, 0.126, 0.027, 0.197, 0.02],
    d7: [0.001, 0.303, 0.024, 0.005, 0.161, 0.085, 0.01, 0.137, 0.029, 0.216, 0.029],
    d8: [0.001, 0.303, 0.024, 0.005, 0.161, 0.085, 0.01, 0.137, 0.029, 0.216, 0.029],
    d9: [0.001, 0.281, 0.018, 0.006, 0.135, 0.072, 0.015, 0.156, 0.047, 0.231, 0.04],
    d10: [0.001, 0.281, 0.018, 0.006, 0.135, 0.072, 0.015, 0.156, 0.047, 0.231, 0.04],
  }),
  2020,
  { note: note.spendingShareByBand3 },
);
const shared2 = list.of(
  grid(SPENDINGS)({
    d1: [0, 0.391, 0.011, 0.003, 0.191, 0.116, 0.007, 0.11, 0.011, 0.15, 0.01],
    d2: [0, 0.391, 0.011, 0.003, 0.191, 0.116, 0.007, 0.11, 0.011, 0.15, 0.01],
    d3: [0, 0.342, 0.019, 0.005, 0.192, 0.097, 0.017, 0.121, 0.02, 0.169, 0.017],
    d4: [0, 0.342, 0.019, 0.005, 0.192, 0.097, 0.017, 0.121, 0.02, 0.169, 0.017],
    d5: [0, 0.332, 0.013, 0.006, 0.175, 0.091, 0.013, 0.126, 0.027, 0.197, 0.02],
    d6: [0, 0.332, 0.013, 0.006, 0.175, 0.091, 0.013, 0.126, 0.027, 0.197, 0.02],
    d7: [0.001, 0.303, 0.024, 0.005, 0.161, 0.085, 0.01, 0.137, 0.029, 0.216, 0.029],
    d8: [0.001, 0.303, 0.024, 0.005, 0.161, 0.085, 0.01, 0.137, 0.029, 0.216, 0.029],
    d9: [0.001, 0.281, 0.018, 0.006, 0.135, 0.072, 0.015, 0.156, 0.047, 0.231, 0.04],
    d10: [0.001, 0.281, 0.018, 0.006, 0.135, 0.072, 0.015, 0.156, 0.047, 0.231, 0.04],
  }),
  2020,
);
const shared3 = list.of(
  grid(SPENDINGS)({
    d1: [0.002, 0.189, 0.018, 0.017, 0.271, 0.08, 0.009, 0.117, 0.054, 0.207, 0.035],
    d2: [0.002, 0.189, 0.018, 0.017, 0.271, 0.08, 0.009, 0.117, 0.054, 0.207, 0.035],
    d3: [0.002, 0.173, 0.021, 0.015, 0.257, 0.072, 0.011, 0.12, 0.073, 0.222, 0.034],
    d4: [0.002, 0.173, 0.021, 0.015, 0.257, 0.072, 0.011, 0.12, 0.073, 0.222, 0.034],
    d5: [0.002, 0.163, 0.025, 0.016, 0.234, 0.058, 0.01, 0.124, 0.085, 0.244, 0.038],
    d6: [0.002, 0.163, 0.025, 0.016, 0.234, 0.058, 0.01, 0.124, 0.085, 0.244, 0.038],
    d7: [0.003, 0.15, 0.028, 0.018, 0.214, 0.053, 0.011, 0.124, 0.109, 0.246, 0.043],
    d8: [0.003, 0.15, 0.028, 0.018, 0.214, 0.053, 0.011, 0.124, 0.109, 0.246, 0.043],
    d9: [0.003, 0.131, 0.039, 0.023, 0.196, 0.041, 0.013, 0.123, 0.126, 0.25, 0.055],
    d10: [0.003, 0.131, 0.039, 0.023, 0.196, 0.041, 0.013, 0.123, 0.126, 0.25, 0.055],
  }),
  2020,
  {
    at: words('Median of the 29 measured countries of high income for fifth ', {
      'd1 d2': '1, scaled so that the kinds add up to 1 (they added up to 0.962)',
      'd3 d4': '2, scaled so that the kinds add up to 1 (they added up to 0.973)',
      'd5 d6': '3, scaled so that the kinds add up to 1 (they added up to 0.981)',
      'd7 d8': '4, scaled so that the kinds add up to 1 (they added up to 0.994)',
      'd9 d10': '5, scaled so that the kinds add up to 1 (they added up to 0.984)',
    }),
  },
);

export const spending = {
  AFG: shared,
  AGO: shared,
  ALB: shared2,
  ARE: shared3,
  ARG: shared2,
  ARM: shared2,
  AUS: shared3,
  AZE: shared2,
  BDI: shared,
  BEN: shared,
  BFA: shared,
  BGD: shared,
  BHR: shared3,
  BHS: shared3,
  BIH: shared2,
  BLR: shared2,
  BLZ: shared2,
  BOL: shared,
  BRA: estimated(
    share(
      grid(SPENDINGS)({
        d1: [0, 0.189, 0.03, 0.003, 0.222, 0.071, 0.021, 0.108, 0.085, 0.222, 0.049],
        d2: [0, 0.189, 0.03, 0.003, 0.222, 0.071, 0.021, 0.108, 0.085, 0.222, 0.049],
        d3: [0, 0.163, 0.032, 0.003, 0.217, 0.061, 0.023, 0.109, 0.089, 0.249, 0.054],
        d4: [0, 0.163, 0.032, 0.003, 0.217, 0.061, 0.023, 0.109, 0.089, 0.249, 0.054],
        d5: [0, 0.14, 0.033, 0.004, 0.197, 0.05, 0.022, 0.105, 0.101, 0.289, 0.059],
        d6: [0, 0.14, 0.033, 0.004, 0.197, 0.05, 0.022, 0.105, 0.101, 0.289, 0.059],
        d7: [0.001, 0.125, 0.033, 0.005, 0.186, 0.044, 0.023, 0.1, 0.111, 0.313, 0.059],
        d8: [0.001, 0.125, 0.033, 0.005, 0.186, 0.044, 0.023, 0.1, 0.111, 0.313, 0.059],
        d9: [0.001, 0.084, 0.037, 0.007, 0.169, 0.027, 0.045, 0.079, 0.129, 0.363, 0.058],
        d10: [0.001, 0.084, 0.037, 0.007, 0.169, 0.027, 0.045, 0.079, 0.129, 0.363, 0.058],
      }),
    ),
    method.spendingShareSurveyEstimate,
    from.ibgePof.at(
      words(
        'IBGE POF 2017-2018, tables 6715, 6972 and 6977: seven classes of family income weighted to fifth ',
        {
          'd1.travel d2.travel':
            '1 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1),',
          'd1.leisure d2.leisure':
            '1 of families by their number: recreation and sports (2.1.8.4),',
          'd1.care d2.care':
            '1 of families by their number: not shown apart: the median of the measured upper-middle income countries,',
          'd1.rent d2.rent':
            '1 of families by their number: rent, paid or that owners save (2.1.2.1),',
          'd1.energy d2.energy':
            '1 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5),',
          'd1.home_repair d2.home_repair':
            '1 of families by their number: upkeep of the home (2.1.2.4),',
          'd1.goods_everyday d2.goods_everyday':
            '1 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines,',
          'd1.goods_durable d2.goods_durable':
            '1 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories,',
          'd1.other d2.other': '1 of families by their number: the rest,',
          'd1.eat_out d2.eat_out':
            '1 of families by their number: food (2.1.1) times the share eaten out (table 6972),',
          'd3.food_home d4.food_home':
            '2 of families by their number: food (2.1.1) times the share eaten at home (table 6972),',
          'd3.travel d4.travel':
            '2 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1),',
          'd3.leisure d4.leisure':
            '2 of families by their number: recreation and sports (2.1.8.4),',
          'd3.care d4.care':
            '2 of families by their number: not shown apart: the median of the measured upper-middle income countries,',
          'd3.rent d4.rent':
            '2 of families by their number: rent, paid or that owners save (2.1.2.1),',
          'd3.energy d4.energy':
            '2 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5),',
          'd3.home_repair d4.home_repair':
            '2 of families by their number: upkeep of the home (2.1.2.4),',
          'd3.goods_everyday d4.goods_everyday':
            '2 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines,',
          'd3.goods_durable d4.goods_durable':
            '2 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories,',
          'd3.other d4.other': '2 of families by their number: the rest,',
          'd3.eat_out d4.eat_out':
            '2 of families by their number: food (2.1.1) times the share eaten out (table 6972),',
          'd5.food_home d6.food_home':
            '3 of families by their number: food (2.1.1) times the share eaten at home (table 6972),',
          'd5.travel d6.travel':
            '3 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1),',
          'd5.leisure d6.leisure':
            '3 of families by their number: recreation and sports (2.1.8.4),',
          'd5.care d6.care':
            '3 of families by their number: not shown apart: the median of the measured upper-middle income countries,',
          'd5.rent d6.rent':
            '3 of families by their number: rent, paid or that owners save (2.1.2.1),',
          'd5.energy d6.energy':
            '3 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5),',
          'd5.home_repair d6.home_repair':
            '3 of families by their number: upkeep of the home (2.1.2.4),',
          'd5.goods_everyday d6.goods_everyday':
            '3 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines,',
          'd5.goods_durable d6.goods_durable':
            '3 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories,',
          'd5.other d6.other': '3 of families by their number: the rest,',
          'd5.eat_out d6.eat_out':
            '3 of families by their number: food (2.1.1) times the share eaten out (table 6972),',
          'd7.food_home d8.food_home':
            '4 of families by their number: food (2.1.1) times the share eaten at home (table 6972),',
          'd7.travel d8.travel':
            '4 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1),',
          'd7.leisure d8.leisure':
            '4 of families by their number: recreation and sports (2.1.8.4),',
          'd7.care d8.care':
            '4 of families by their number: not shown apart: the median of the measured upper-middle income countries,',
          'd7.rent d8.rent':
            '4 of families by their number: rent, paid or that owners save (2.1.2.1),',
          'd7.energy d8.energy':
            '4 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5),',
          'd7.home_repair d8.home_repair':
            '4 of families by their number: upkeep of the home (2.1.2.4),',
          'd7.goods_everyday d8.goods_everyday':
            '4 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines,',
          'd7.goods_durable d8.goods_durable':
            '4 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories,',
          'd7.other d8.other': '4 of families by their number: the rest,',
          'd7.eat_out d8.eat_out':
            '4 of families by their number: food (2.1.1) times the share eaten out (table 6972),',
          'd9.food_home d10.food_home':
            '5 of families by their number: food (2.1.1) times the share eaten at home (table 6972),',
          'd9.travel d10.travel':
            '5 of families by their number: occasional trips (2.1.4.6) and urban transport (2.1.4.1),',
          'd9.leisure d10.leisure':
            '5 of families by their number: recreation and sports (2.1.8.4),',
          'd9.care d10.care':
            '5 of families by their number: not shown apart: the median of the measured upper-middle income countries,',
          'd9.rent d10.rent':
            '5 of families by their number: rent, paid or that owners save (2.1.2.1),',
          'd9.energy d10.energy':
            '5 of families by their number: electricity and household gas (2.1.2.3.1, 2.1.2.3.5),',
          'd9.home_repair d10.home_repair':
            '5 of families by their number: upkeep of the home (2.1.2.4),',
          'd9.goods_everyday d10.goods_everyday':
            '5 of families by their number: clothing (2.1.3), cleaning goods, medicines, tobacco, toys and games, books and magazines,',
          'd9.goods_durable d10.goods_durable':
            '5 of families by their number: furniture and household articles, appliances, vehicles bought, phones and accessories,',
          'd9.other d10.other': '5 of families by their number: the rest,',
          'd9.eat_out d10.eat_out':
            '5 of families by their number: food (2.1.1) times the share eaten out (table 6972),',
          rest: '1 of families by their number: food (2.1.1) times the share eaten at home (table 6972),',
        },
        ' over consumption spending (2.1)',
      ),
      2018,
      note.spendingShareByBand,
    ),
  ),
  BRB: shared3,
  BRN: shared3,
  BTN: shared,
  BWA: shared2,
  CAN: shared3,
  CHE: shared3,
  CHL: shared3,
  CHN: shared2,
  CIV: shared,
  CMR: shared,
  COD: shared,
  COG: shared,
  COL: shared2,
  COM: shared,
  CPV: shared2,
  CRI: shared3,
  CUB: shared2,
  DJI: shared,
  DOM: shared2,
  DZA: shared2,
  ECU: shared2,
  EGY: shared,
  ETH: shared,
  FJI: shared2,
  GAB: shared2,
  GEO: shared2,
  GHA: shared,
  GIN: shared,
  GMB: shared,
  GNB: shared,
  GTM: shared2,
  GUM: shared3,
  GUY: shared3,
  HKG: shared3,
  HND: shared,
  HTI: shared,
  IDN: shared2,
  IND: shared,
  IRN: shared2,
  IRQ: shared2,
  ISL: shared3,
  ISR: shared3,
  ITA: shared3,
  JAM: shared2,
  JOR: shared2,
  JPN: estimated(
    share(
      grid(columns)({
        d1: [0.002, 0.329],
        d2: [0.002, 0.329],
        d3: [0.002, 0.347],
        d4: [0.002, 0.347],
        d5: [0.002, 0.372],
        d6: [0.002, 0.372],
        d7: [0.003, 0.39],
        d8: [0.003, 0.39],
        d9: [0.003, 0.395],
        d10: [0.003, 0.395],
      }),
    ),
    method.spendingShareSurveyEstimate,
    from.statJapanFies.at(
      words(
        'Japan Statistical Yearbook 2025, table 22-2 (Family Income and Expenditure Survey, two-or-more-person households, 2023), yearly income fifth ',
        {
          'd1.other d2.other': 'I: the rest,',
          'd3.care d4.care':
            'II: not shown apart: the median of the measured high-income countries,',
          'd3.other d4.other': 'II: the rest,',
          'd5.care d6.care':
            'III: not shown apart: the median of the measured high-income countries,',
          'd5.other d6.other': 'III: the rest,',
          'd7.care d8.care':
            'IV: not shown apart: the median of the measured high-income countries,',
          'd7.other d8.other': 'IV: the rest,',
          'd9.care d10.care':
            'V: not shown apart: the median of the measured high-income countries,',
          'd9.other d10.other': 'V: the rest,',
          rest: 'I: not shown apart: the median of the measured high-income countries,',
        },
        ' over consumption expenditures less money gifts and remittances',
      ),
      2023,
      note.spendingShareByBand,
    ),
  ),
  KAZ: shared2,
  KEN: shared,
  KGZ: shared,
  KHM: shared,
  KOR: shared3,
  KWT: shared3,
  LAO: shared,
  LBN: shared,
  LBR: shared,
  LBY: shared2,
  LCA: shared2,
  LKA: shared2,
  LSO: shared,
  MAC: shared3,
  MAR: shared,
  MDA: shared2,
  MDG: shared,
  MDV: shared2,
  MEX: shared2,
  MLI: shared,
  MMR: shared,
  MNG: shared2,
  MOZ: shared,
  MRT: shared,
  MUS: shared2,
  MWI: shared,
  MYS: shared2,
  NAM: shared,
  NCL: shared3,
  NER: shared,
  NGA: shared,
  NIC: shared,
  NPL: shared,
  NZL: shared3,
  OMN: shared3,
  PAK: shared,
  PAN: shared3,
  PER: shared2,
  PHL: shared2,
  PNG: shared,
  PRI: shared3,
  PRY: shared2,
  PSE: shared,
  PYF: shared3,
  QAT: shared3,
  RUS: shared3,
  RWA: shared,
  SAU: shared3,
  SDN: shared,
  SEN: shared,
  SGP: shared3,
  SLB: shared,
  SLE: shared,
  SLV: shared2,
  SOM: shared,
  STP: shared,
  SUR: shared2,
  SWZ: shared,
  TCD: shared,
  TGO: shared,
  THA: shared2,
  TJK: shared,
  TKM: shared2,
  TLS: shared,
  TON: shared2,
  TTO: shared3,
  TUN: shared,
  TWN: shared3,
  TZA: shared,
  UGA: shared,
  UKR: shared2,
  URY: shared3,
  UZB: shared,
  VCT: shared2,
  VEN: shared,
  VNM: shared2,
  VUT: shared,
  WSM: shared2,
  YEM: shared,
  ZAF: shared2,
  ZMB: shared,
  ZWE: shared,
} satisfies ByCountry;
