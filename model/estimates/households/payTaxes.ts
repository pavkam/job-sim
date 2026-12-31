/** Share of all taxes paid, by band. */
import { TENTHS } from '../../kit/names';
import { noneKnown } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.ourFill,
  'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, all countries',
  { error: noneKnown, note: note.taxShareByBand2, method: method.taxProgressivity },
);

const upperMiddleIncome = list.of(
  row(TENTHS)([
    0.0076581, 0.012968, 0.017995, 0.021815, 0.040382, 0.048185, 0.079396, 0.10051, 0.21819,
    0.45291,
  ]),
  2025,
  {
    at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
  },
);
const highIncome = list.of(
  row(TENTHS)([
    0.011859, 0.019318, 0.025635, 0.030373, 0.05514, 0.063655, 0.094884, 0.11093, 0.22071, 0.3675,
  ]),
  2025,
  {
    at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
  },
);
const highIncome2 = list.of(
  row(TENTHS)([
    0.0083862, 0.013386, 0.018636, 0.023253, 0.044855, 0.054429, 0.085808, 0.1043, 0.22241, 0.42453,
  ]),
  2025,
  {
    at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
  },
);
const highIncome3 = list.of(
  row(TENTHS)([
    0.011295, 0.019005, 0.025188, 0.029635, 0.0538, 0.062338, 0.094778, 0.11236, 0.22375, 0.36785,
  ]),
  2025,
  {
    at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
  },
);

export const payTaxes = {
  AFG: list.of(
    row(TENTHS)([
      0.011531, 0.016747, 0.021881, 0.025732, 0.046525, 0.053855, 0.085067, 0.10348, 0.21557,
      0.41962,
    ]),
    2025,
  ),
  AGO: list.of(
    row(TENTHS)([
      0.0047429, 0.0086655, 0.012814, 0.0167, 0.033199, 0.041529, 0.071389, 0.093118, 0.20595,
      0.51189,
    ]),
    2025,
  ),
  ALB: list.of(
    row(TENTHS)([
      0.014173, 0.020845, 0.027234, 0.031795, 0.056074, 0.063749, 0.09877, 0.11635, 0.22928,
      0.34173,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  ARE: list.of(
    row(TENTHS)([
      0.012406, 0.023497, 0.03168, 0.036868, 0.065349, 0.072431, 0.10469, 0.11737, 0.22089, 0.31481,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  ARG: upperMiddleIncome,
  ARM: list.of(
    row(TENTHS)([
      0.01694, 0.023202, 0.029482, 0.033474, 0.057927, 0.064449, 0.097334, 0.11052, 0.21123,
      0.35544,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  AUT: list.of(
    row(TENTHS)([
      0.012402, 0.021474, 0.028922, 0.033499, 0.055453, 0.062884, 0.096623, 0.11074, 0.21137,
      0.36663,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  AZE: list.of(
    row(TENTHS)([
      0.020413, 0.024958, 0.030066, 0.033109, 0.055756, 0.061233, 0.092427, 0.10563, 0.20769,
      0.36872,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  BDI: list.of(
    row(TENTHS)([
      0.011243, 0.016318, 0.021442, 0.025613, 0.046245, 0.053671, 0.08529, 0.10326, 0.21457,
      0.42234,
    ]),
    2025,
  ),
  BEN: list.of(
    row(TENTHS)([
      0.012416, 0.018046, 0.023609, 0.027701, 0.049491, 0.057485, 0.091098, 0.10786, 0.21943,
      0.39286,
    ]),
    2025,
  ),
  BFA: list.of(
    row(TENTHS)([
      0.011818, 0.016538, 0.02176, 0.02538, 0.045684, 0.052712, 0.083454, 0.1022, 0.21396, 0.42649,
    ]),
    2025,
  ),
  BGD: list.of(
    row(TENTHS)([
      0.015248, 0.020726, 0.026379, 0.030084, 0.052722, 0.059952, 0.092725, 0.10868, 0.21624,
      0.37724,
    ]),
    2025,
  ),
  BGR: list.of(
    row(TENTHS)([
      0.0086647, 0.016051, 0.022788, 0.027364, 0.045215, 0.052402, 0.08376, 0.10062, 0.20918,
      0.43396,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  BHR: highIncome,
  BHS: highIncome2,
  BIH: list.of(
    row(TENTHS)([
      0.013719, 0.020228, 0.026584, 0.031163, 0.055262, 0.063304, 0.098187, 0.11436, 0.22449,
      0.3527,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  BLR: list.of(
    row(TENTHS)([
      0.019138, 0.025158, 0.031789, 0.035594, 0.060917, 0.06795, 0.10221, 0.11579, 0.21861, 0.32285,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  BLZ: list.of(
    row(TENTHS)([
      0.0085654, 0.013904, 0.019563, 0.023832, 0.043897, 0.053318, 0.086775, 0.10611, 0.22656,
      0.41748,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  BOL: list.of(
    row(TENTHS)([
      0.0072267, 0.013345, 0.019227, 0.023807, 0.044274, 0.053014, 0.086385, 0.10563, 0.22277,
      0.42433,
    ]),
    2025,
  ),
  BRA: list.of(
    row(TENTHS)([
      0.0048316, 0.0091621, 0.013749, 0.017533, 0.034036, 0.042277, 0.06979, 0.090386, 0.20825,
      0.50999,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  BRB: list.of(
    row(TENTHS)([
      0.010413, 0.01814, 0.024142, 0.029119, 0.054026, 0.062216, 0.093648, 0.11135, 0.22342,
      0.37352,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  BRN: highIncome3,
  BTN: list.of(
    row(TENTHS)([
      0.015122, 0.021639, 0.027993, 0.032726, 0.057778, 0.065236, 0.10003, 0.11464, 0.22127,
      0.34356,
    ]),
    2025,
  ),
  BWA: list.of(
    row(TENTHS)([
      0.0048807, 0.0077883, 0.011019, 0.01382, 0.026797, 0.034767, 0.061952, 0.087262, 0.21333,
      0.53839,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  CHE: list.of(
    row(TENTHS)([
      0.013027, 0.019563, 0.026199, 0.030921, 0.050892, 0.058646, 0.092803, 0.10937, 0.21594,
      0.38264,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  CHL: list.of(
    row(TENTHS)([
      0.0087651, 0.013785, 0.018277, 0.022112, 0.041161, 0.048685, 0.076091, 0.094819, 0.21203,
      0.46427,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  CHN: list.of(
    row(TENTHS)([
      0.012181, 0.016517, 0.022077, 0.026289, 0.047618, 0.055577, 0.088437, 0.10659, 0.21967,
      0.40505,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  CIV: list.of(
    row(TENTHS)([
      0.012476, 0.017466, 0.022907, 0.026839, 0.048039, 0.055506, 0.087868, 0.107, 0.22242, 0.39949,
    ]),
    2025,
  ),
  CMR: list.of(
    row(TENTHS)([
      0.0080543, 0.012403, 0.017219, 0.021748, 0.041639, 0.051102, 0.084831, 0.10676, 0.22948,
      0.42676,
    ]),
    2025,
  ),
  COD: list.of(
    row(TENTHS)([
      0.0079117, 0.01248, 0.017355, 0.021123, 0.038794, 0.045921, 0.07503, 0.093974, 0.20738,
      0.48003,
    ]),
    2025,
  ),
  COG: list.of(
    row(TENTHS)([
      0.0056441, 0.0095515, 0.013938, 0.018193, 0.035615, 0.043885, 0.073654, 0.09521, 0.20724,
      0.49707,
    ]),
    2025,
  ),
  COL: list.of(
    row(TENTHS)([
      0.0035887, 0.0075258, 0.011542, 0.015076, 0.02953, 0.037552, 0.06511, 0.086812, 0.20362,
      0.53965,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  COM: list.of(
    row(TENTHS)([
      0.015252, 0.020926, 0.026839, 0.030654, 0.053844, 0.060978, 0.094549, 0.11143, 0.21911,
      0.36642,
    ]),
    2025,
  ),
  CPV: list.of(
    row(TENTHS)([
      0.0083694, 0.012969, 0.017737, 0.021805, 0.040759, 0.04925, 0.081172, 0.10261, 0.22428,
      0.44104,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  CUB: upperMiddleIncome,
  CYP: list.of(
    row(TENTHS)([
      0.015497, 0.021791, 0.027666, 0.031545, 0.051449, 0.058809, 0.091411, 0.10658, 0.20951,
      0.38574,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  DEU: list.of(
    row(TENTHS)([
      0.0099517, 0.019861, 0.02718, 0.032189, 0.052854, 0.060225, 0.094079, 0.10868, 0.21361,
      0.38137,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  DJI: list.of(
    row(TENTHS)([
      0.007384, 0.013131, 0.019304, 0.023493, 0.04369, 0.051882, 0.083842, 0.10128, 0.21044,
      0.44556,
    ]),
    2025,
  ),
  DNK: list.of(
    row(TENTHS)([
      0.015774, 0.024145, 0.030359, 0.033822, 0.053852, 0.060304, 0.092506, 0.10633, 0.20403,
      0.37888,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  DOM: list.of(
    row(TENTHS)([
      0.0090198, 0.014633, 0.020427, 0.024395, 0.045534, 0.053995, 0.087632, 0.10746, 0.22287,
      0.41403,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  DZA: list.of(
    row(TENTHS)([
      0.016987, 0.022272, 0.028786, 0.033085, 0.057663, 0.064591, 0.098356, 0.11265, 0.21822,
      0.34739,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  ECU: list.of(
    row(TENTHS)([
      0.0062253, 0.011382, 0.015661, 0.019556, 0.037244, 0.046893, 0.078482, 0.097768, 0.21874,
      0.46804,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  EGY: list.of(
    row(TENTHS)([
      0.017351, 0.022968, 0.028601, 0.032148, 0.055537, 0.061507, 0.093158, 0.10743, 0.2109, 0.3704,
    ]),
    2025,
  ),
  ESP: list.of(
    row(TENTHS)([
      0.0096256, 0.018604, 0.026442, 0.032019, 0.053421, 0.061671, 0.097896, 0.11498, 0.22816,
      0.35718,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  EST: list.of(
    row(TENTHS)([
      0.013604, 0.022528, 0.028775, 0.032212, 0.052385, 0.060341, 0.095801, 0.11431, 0.23063,
      0.34941,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  ETH: list.of(
    row(TENTHS)([
      0.014149, 0.019914, 0.02599, 0.03027, 0.053557, 0.061062, 0.095153, 0.11158, 0.22135, 0.36698,
    ]),
    2025,
  ),
  FIN: list.of(
    row(TENTHS)([
      0.01657, 0.024698, 0.031762, 0.036065, 0.057582, 0.064296, 0.098722, 0.11385, 0.21552,
      0.34094,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  FJI: list.of(
    row(TENTHS)([
      0.014226, 0.02013, 0.026589, 0.03057, 0.053901, 0.061084, 0.0954, 0.1127, 0.22549, 0.35991,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  GAB: list.of(
    row(TENTHS)([
      0.0087287, 0.014847, 0.020394, 0.025187, 0.046875, 0.055458, 0.090938, 0.11143, 0.23479,
      0.39136,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  GEO: list.of(
    row(TENTHS)([
      0.011483, 0.017786, 0.024219, 0.028768, 0.051446, 0.059217, 0.093335, 0.11064, 0.22198,
      0.38112,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  GHA: list.of(
    row(TENTHS)([
      0.0060491, 0.011497, 0.017028, 0.021974, 0.041937, 0.050839, 0.083611, 0.10549, 0.22311,
      0.43846,
    ]),
    2025,
  ),
  GIN: list.of(
    row(TENTHS)([
      0.014404, 0.020778, 0.026932, 0.031354, 0.056005, 0.06374, 0.098928, 0.11546, 0.22629,
      0.34611,
    ]),
    2025,
  ),
  GMB: list.of(
    row(TENTHS)([
      0.010042, 0.01547, 0.020752, 0.02481, 0.045412, 0.052852, 0.085058, 0.10545, 0.21128, 0.42888,
    ]),
    2025,
  ),
  GNB: list.of(
    row(TENTHS)([
      0.013613, 0.018231, 0.023659, 0.027992, 0.050046, 0.058153, 0.092623, 0.11002, 0.22551,
      0.38016,
    ]),
    2025,
  ),
  GRC: list.of(
    row(TENTHS)([
      0.011553, 0.019313, 0.02664, 0.031838, 0.052489, 0.060064, 0.094139, 0.11021, 0.21549,
      0.37827,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  GTM: list.of(
    row(TENTHS)([
      0.0058186, 0.011267, 0.016517, 0.020676, 0.039265, 0.047551, 0.078961, 0.10037, 0.22156,
      0.45801,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  GUM: highIncome3,
  GUY: list.of(
    row(TENTHS)([
      0.0044082, 0.011921, 0.017658, 0.022113, 0.04201, 0.05063, 0.07979, 0.097798, 0.2113, 0.46238,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  HKG: highIncome3,
  HND: list.of(
    row(TENTHS)([
      0.0043667, 0.0092514, 0.015294, 0.020485, 0.040255, 0.049455, 0.08377, 0.10715, 0.23758,
      0.43239,
    ]),
    2025,
  ),
  HRV: list.of(
    row(TENTHS)([
      0.012587, 0.021642, 0.029243, 0.034616, 0.05684, 0.064192, 0.099703, 0.11477, 0.21884,
      0.34757,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  HTI: list.of(
    row(TENTHS)([
      0.0080139, 0.013128, 0.018737, 0.023472, 0.044187, 0.052337, 0.085095, 0.10396, 0.2197,
      0.43138,
    ]),
    2025,
  ),
  HUN: list.of(
    row(TENTHS)([
      0.013023, 0.021867, 0.028611, 0.034011, 0.055742, 0.063541, 0.097285, 0.1135, 0.21741,
      0.35501,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  IDN: list.of(
    row(TENTHS)([
      0.013976, 0.018873, 0.024018, 0.027283, 0.048029, 0.055138, 0.086629, 0.10271, 0.20961,
      0.41373,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  IND: list.of(
    row(TENTHS)([
      0.021124, 0.026893, 0.032905, 0.036415, 0.061731, 0.067738, 0.10142, 0.11415, 0.21515,
      0.32248,
    ]),
    2025,
  ),
  IRN: list.of(
    row(TENTHS)([
      0.010958, 0.016813, 0.022754, 0.027278, 0.048975, 0.0565, 0.089555, 0.10696, 0.21658, 0.40362,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  IRQ: list.of(
    row(TENTHS)([
      0.015192, 0.021385, 0.027308, 0.031183, 0.054482, 0.061715, 0.095783, 0.11171, 0.21913,
      0.36211,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  ISL: list.of(
    row(TENTHS)([
      0.016872, 0.025353, 0.032297, 0.03696, 0.05903, 0.065427, 0.098893, 0.11162, 0.21209, 0.34145,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  ISR: list.of(
    row(TENTHS)([
      0.0076369, 0.014231, 0.021206, 0.027272, 0.048239, 0.05866, 0.095526, 0.11424, 0.23228,
      0.3807,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  JAM: list.of(
    row(TENTHS)([
      0.0084263, 0.013582, 0.019182, 0.023749, 0.044743, 0.053795, 0.089357, 0.10829, 0.22695,
      0.41193,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  JOR: list.of(
    row(TENTHS)([
      0.013814, 0.018979, 0.024368, 0.027954, 0.049434, 0.056382, 0.088018, 0.10582, 0.21702,
      0.39821,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  JPN: list.of(
    row(TENTHS)([
      0.0095633, 0.019085, 0.026058, 0.031464, 0.057357, 0.065461, 0.097983, 0.11413, 0.22165,
      0.35725,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  KAZ: list.of(
    row(TENTHS)([
      0.017761, 0.022635, 0.027545, 0.030709, 0.052857, 0.059542, 0.092198, 0.10832, 0.2173,
      0.37113,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  KEN: list.of(
    row(TENTHS)([
      0.011137, 0.016241, 0.021072, 0.02441, 0.04342, 0.050452, 0.082125, 0.10289, 0.2159, 0.43235,
    ]),
    2025,
  ),
  KGZ: list.of(
    row(TENTHS)([
      0.01753, 0.022898, 0.028872, 0.032582, 0.056534, 0.063532, 0.097962, 0.1132, 0.2191, 0.34779,
    ]),
    2025,
  ),
  KHM: list.of(
    row(TENTHS)([
      0.014957, 0.020742, 0.026611, 0.030397, 0.054015, 0.060691, 0.093119, 0.10919, 0.2172,
      0.37308,
    ]),
    2025,
  ),
  KWT: highIncome,
  LAO: list.of(
    row(TENTHS)([
      0.013015, 0.018587, 0.023837, 0.02753, 0.048742, 0.055782, 0.087226, 0.10375, 0.21112,
      0.41041,
    ]),
    2025,
  ),
  LBN: list.of(
    row(TENTHS)([
      0.011023, 0.016098, 0.021436, 0.026357, 0.048426, 0.058746, 0.094145, 0.1158, 0.24078,
      0.36719,
    ]),
    2025,
  ),
  LBR: list.of(
    row(TENTHS)([
      0.011667, 0.016945, 0.022653, 0.026978, 0.049062, 0.05714, 0.090551, 0.10963, 0.22602,
      0.38935,
    ]),
    2025,
  ),
  LBY: list.of(
    row(TENTHS)([
      0.0086405, 0.014696, 0.019979, 0.024308, 0.044728, 0.053288, 0.083837, 0.1036, 0.22948,
      0.41745,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  LCA: list.of(
    row(TENTHS)([
      0.0076843, 0.012869, 0.017711, 0.021092, 0.039209, 0.046615, 0.07695, 0.097659, 0.22003,
      0.46018,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  LKA: list.of(
    row(TENTHS)([
      0.012107, 0.016662, 0.021592, 0.025163, 0.045141, 0.052286, 0.082766, 0.099986, 0.20931,
      0.43498,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  LSO: list.of(
    row(TENTHS)([
      0.0063927, 0.010853, 0.015641, 0.019852, 0.03888, 0.04905, 0.0838, 0.10561, 0.22704, 0.44289,
    ]),
    2025,
  ),
  LTU: list.of(
    row(TENTHS)([
      0.0093413, 0.018302, 0.024847, 0.029306, 0.048925, 0.056874, 0.090346, 0.10904, 0.22385,
      0.38917,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  LUX: list.of(
    row(TENTHS)([
      0.011952, 0.01853, 0.025319, 0.030364, 0.051619, 0.060765, 0.096331, 0.11353, 0.22827,
      0.36332,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  LVA: list.of(
    row(TENTHS)([
      0.011102, 0.019547, 0.026351, 0.03092, 0.050739, 0.058535, 0.092704, 0.10985, 0.2205, 0.37975,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  MAC: highIncome3,
  MAR: list.of(
    row(TENTHS)([
      0.010379, 0.015376, 0.020492, 0.0241, 0.043484, 0.050732, 0.081381, 0.099599, 0.21045,
      0.44401,
    ]),
    2025,
  ),
  MDA: list.of(
    row(TENTHS)([
      0.017965, 0.023574, 0.029625, 0.033219, 0.057695, 0.06459, 0.098034, 0.11288, 0.21544,
      0.34698,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  MDG: list.of(
    row(TENTHS)([
      0.011486, 0.016778, 0.022377, 0.026142, 0.046959, 0.054154, 0.084846, 0.10254, 0.21404,
      0.42068,
    ]),
    2025,
  ),
  MDV: list.of(
    row(TENTHS)([
      0.01564, 0.021101, 0.027324, 0.031565, 0.054811, 0.062681, 0.095997, 0.11299, 0.22891,
      0.34898,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  MKD: list.of(
    row(TENTHS)([
      0.0076246, 0.015979, 0.023895, 0.029978, 0.055756, 0.066042, 0.10462, 0.12274, 0.23702,
      0.33634,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  MLI: list.of(
    row(TENTHS)([
      0.012744, 0.01736, 0.022735, 0.026269, 0.046803, 0.054308, 0.086733, 0.10579, 0.22214,
      0.40512,
    ]),
    2025,
  ),
  MLT: list.of(
    row(TENTHS)([
      0.01232, 0.020897, 0.028122, 0.032856, 0.053477, 0.061463, 0.095161, 0.11019, 0.22218,
      0.36333,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  MMR: list.of(
    row(TENTHS)([
      0.015402, 0.020851, 0.026699, 0.030544, 0.053514, 0.060281, 0.092453, 0.10734, 0.21417,
      0.37875,
    ]),
    2025,
  ),
  MNE: list.of(
    row(TENTHS)([
      0.0086081, 0.016492, 0.02383, 0.028864, 0.053018, 0.062347, 0.10068, 0.11738, 0.22895,
      0.35982,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  MNG: list.of(
    row(TENTHS)([
      0.013835, 0.019589, 0.025674, 0.029814, 0.053178, 0.061349, 0.095701, 0.11237, 0.22401,
      0.36448,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  MOZ: list.of(
    row(TENTHS)([
      0.0062192, 0.010533, 0.014935, 0.018426, 0.034187, 0.040725, 0.06718, 0.08519, 0.19107,
      0.53153,
    ]),
    2025,
  ),
  MRT: list.of(
    row(TENTHS)([
      0.012732, 0.0192, 0.025196, 0.029673, 0.052938, 0.061151, 0.095941, 0.11393, 0.22682, 0.36241,
    ]),
    2025,
  ),
  MUS: list.of(
    row(TENTHS)([
      0.011458, 0.016912, 0.022569, 0.026506, 0.047202, 0.054208, 0.085285, 0.10122, 0.20998,
      0.42465,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  MWI: list.of(
    row(TENTHS)([
      0.011031, 0.015869, 0.020966, 0.024767, 0.044428, 0.051919, 0.08255, 0.10089, 0.21315,
      0.43443,
    ]),
    2025,
  ),
  MYS: list.of(
    row(TENTHS)([
      0.0089842, 0.01361, 0.01877, 0.023102, 0.043373, 0.052112, 0.085249, 0.10518, 0.22107,
      0.42855,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  NAM: list.of(
    row(TENTHS)([
      0.0032364, 0.0060345, 0.0090946, 0.012041, 0.024017, 0.031273, 0.056533, 0.079357, 0.20141,
      0.577,
    ]),
    2025,
  ),
  NCL: highIncome3,
  NER: list.of(
    row(TENTHS)([
      0.01521, 0.019959, 0.025098, 0.028571, 0.050083, 0.056327, 0.08664, 0.10244, 0.21023, 0.40544,
    ]),
    2025,
  ),
  NGA: list.of(
    row(TENTHS)([
      0.012035, 0.018052, 0.023895, 0.028094, 0.050666, 0.058899, 0.093165, 0.111, 0.22238, 0.38182,
    ]),
    2025,
  ),
  NIC: list.of(
    row(TENTHS)([
      0.0072936, 0.01164, 0.016218, 0.020192, 0.038289, 0.045848, 0.073743, 0.092115, 0.19806,
      0.4966,
    ]),
    2025,
  ),
  NOR: list.of(
    row(TENTHS)([
      0.0162, 0.025206, 0.03269, 0.03727, 0.059284, 0.066189, 0.10101, 0.11559, 0.21703, 0.32952,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  NPL: list.of(
    row(TENTHS)([
      0.015124, 0.02077, 0.026948, 0.031084, 0.054661, 0.062087, 0.095335, 0.11124, 0.22173,
      0.36103,
    ]),
    2025,
  ),
  OMN: highIncome,
  PAK: list.of(
    row(TENTHS)([
      0.013764, 0.019261, 0.024681, 0.028361, 0.049944, 0.056974, 0.088753, 0.1046, 0.21139,
      0.40227,
    ]),
    2025,
  ),
  PAN: list.of(
    row(TENTHS)([
      0.0045946, 0.0088187, 0.013506, 0.017852, 0.035425, 0.045053, 0.074227, 0.095664, 0.21698,
      0.48788,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  PER: list.of(
    row(TENTHS)([
      0.0078758, 0.013754, 0.019651, 0.024293, 0.045253, 0.053779, 0.086275, 0.10535, 0.22146,
      0.42231,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  PHL: list.of(
    row(TENTHS)([
      0.012726, 0.01776, 0.023143, 0.02695, 0.048085, 0.055559, 0.087773, 0.10522, 0.21689, 0.4059,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  PNG: list.of(
    row(TENTHS)([
      0.0071018, 0.012191, 0.018072, 0.022867, 0.043403, 0.052654, 0.085627, 0.10671, 0.22497,
      0.4264,
    ]),
    2025,
  ),
  POL: list.of(
    row(TENTHS)([
      0.01485, 0.023501, 0.030918, 0.035624, 0.057459, 0.064333, 0.098697, 0.11297, 0.21629,
      0.34536,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  PRI: highIncome2,
  PRY: list.of(
    row(TENTHS)([
      0.0073156, 0.012429, 0.01748, 0.021548, 0.040166, 0.047951, 0.078006, 0.096116, 0.20582,
      0.47317,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  PSE: list.of(
    row(TENTHS)([
      0.010059, 0.015858, 0.021667, 0.02635, 0.048244, 0.05759, 0.092773, 0.11245, 0.22711, 0.3879,
    ]),
    2025,
  ),
  PYF: highIncome3,
  QAT: list.of(
    row(TENTHS)([
      0.010488, 0.016223, 0.022594, 0.027831, 0.052268, 0.061479, 0.094541, 0.11325, 0.23114,
      0.37019,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  ROU: list.of(
    row(TENTHS)([
      0.010655, 0.020423, 0.029922, 0.036088, 0.059054, 0.066719, 0.10378, 0.11958, 0.22703,
      0.32675,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  RUS: list.of(
    row(TENTHS)([
      0.013463, 0.019528, 0.025655, 0.030471, 0.050649, 0.058538, 0.093477, 0.11259, 0.23099,
      0.36464,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  RWA: list.of(
    row(TENTHS)([
      0.011881, 0.016457, 0.020994, 0.02423, 0.042981, 0.049525, 0.078015, 0.093373, 0.19712,
      0.46542,
    ]),
    2025,
  ),
  SAU: highIncome,
  SDN: list.of(
    row(TENTHS)([
      0.012676, 0.018634, 0.024164, 0.027918, 0.049837, 0.057577, 0.08998, 0.1055, 0.21124, 0.40247,
    ]),
    2025,
  ),
  SEN: list.of(
    row(TENTHS)([
      0.011901, 0.016906, 0.022538, 0.02645, 0.047602, 0.054966, 0.087252, 0.1053, 0.21545, 0.41163,
    ]),
    2025,
  ),
  SGP: highIncome3,
  SLB: list.of(
    row(TENTHS)([
      0.01081, 0.016529, 0.021978, 0.026077, 0.047181, 0.054108, 0.086101, 0.10431, 0.21797,
      0.41493,
    ]),
    2025,
  ),
  SLE: list.of(
    row(TENTHS)([
      0.013221, 0.017957, 0.023082, 0.026616, 0.046815, 0.05373, 0.084885, 0.10198, 0.21148,
      0.42023,
    ]),
    2025,
  ),
  SLV: list.of(
    row(TENTHS)([
      0.0073189, 0.014137, 0.020077, 0.024607, 0.04518, 0.05405, 0.087547, 0.10719, 0.22595,
      0.41394,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  SOM: list.of(
    row(TENTHS)([
      0.011488, 0.016624, 0.021535, 0.025512, 0.046445, 0.053837, 0.084862, 0.10344, 0.2155,
      0.42076,
    ]),
    2025,
  ),
  SRB: list.of(
    row(TENTHS)([
      0.0099914, 0.018155, 0.025332, 0.030416, 0.05482, 0.062952, 0.097716, 0.11421, 0.2225,
      0.36391,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  STP: list.of(
    row(TENTHS)([
      0.0098015, 0.014759, 0.019548, 0.023211, 0.042632, 0.050141, 0.080395, 0.09778, 0.20851,
      0.45322,
    ]),
    2025,
  ),
  SUR: list.of(
    row(TENTHS)([
      0.0085541, 0.014437, 0.021009, 0.02552, 0.045722, 0.053148, 0.086048, 0.10623, 0.21765,
      0.42169,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  SVK: list.of(
    row(TENTHS)([
      0.015114, 0.026844, 0.035439, 0.040879, 0.065096, 0.072529, 0.10925, 0.12077, 0.21985,
      0.29423,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 10 measured countries, Europe and Central Asia, High income',
    },
  ),
  SWZ: list.of(
    row(TENTHS)([
      0.0048783, 0.0079229, 0.011238, 0.014037, 0.027188, 0.034692, 0.060751, 0.084175, 0.21962,
      0.5355,
    ]),
    2025,
  ),
  TCD: list.of(
    row(TENTHS)([
      0.010974, 0.015934, 0.021198, 0.025117, 0.048413, 0.05519, 0.085852, 0.10242, 0.21706,
      0.41784,
    ]),
    2025,
  ),
  TGO: list.of(
    row(TENTHS)([
      0.010858, 0.015683, 0.020997, 0.025196, 0.046164, 0.053696, 0.085285, 0.10425, 0.2201,
      0.41777,
    ]),
    2025,
  ),
  THA: list.of(
    row(TENTHS)([
      0.013549, 0.018414, 0.023948, 0.028026, 0.050242, 0.058224, 0.092464, 0.11106, 0.22462,
      0.37945,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  TJK: list.of(
    row(TENTHS)([
      0.011383, 0.016481, 0.022348, 0.026528, 0.048336, 0.056975, 0.090809, 0.10767, 0.21594,
      0.40353,
    ]),
    2025,
  ),
  TKM: list.of(
    row(TENTHS)([
      0.0091609, 0.014199, 0.019194, 0.023354, 0.042159, 0.05012, 0.08253, 0.10432, 0.21989,
      0.43507,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  TLS: list.of(
    row(TENTHS)([
      0.016798, 0.022369, 0.028221, 0.03199, 0.055496, 0.061809, 0.094403, 0.11045, 0.21723,
      0.36124,
    ]),
    2025,
  ),
  TON: list.of(
    row(TENTHS)([
      0.01669, 0.022674, 0.029197, 0.033744, 0.058503, 0.064902, 0.10045, 0.11528, 0.22248, 0.33608,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  TTO: list.of(
    row(TENTHS)([
      0.0084199, 0.01344, 0.01917, 0.02414, 0.046286, 0.055438, 0.086927, 0.10662, 0.22483, 0.41473,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  TUN: list.of(
    row(TENTHS)([
      0.012382, 0.018413, 0.02451, 0.028848, 0.051446, 0.058824, 0.091732, 0.10734, 0.21353,
      0.39298,
    ]),
    2025,
  ),
  TUR: list.of(
    row(TENTHS)([
      0.007943, 0.012701, 0.017587, 0.02163, 0.040382, 0.048196, 0.079065, 0.097836, 0.20729,
      0.46737,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  TWN: highIncome3,
  TZA: list.of(
    row(TENTHS)([
      0.010988, 0.015261, 0.019884, 0.023178, 0.041565, 0.048567, 0.078529, 0.097298, 0.20693,
      0.4578,
    ]),
    2025,
  ),
  UGA: list.of(
    row(TENTHS)([
      0.010102, 0.015502, 0.020963, 0.024987, 0.045441, 0.053349, 0.08576, 0.10636, 0.22495,
      0.41258,
    ]),
    2025,
  ),
  UKR: list.of(
    row(TENTHS)([
      0.018128, 0.024512, 0.031134, 0.034578, 0.059285, 0.065888, 0.099214, 0.11314, 0.21925,
      0.33488,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  URY: list.of(
    row(TENTHS)([
      0.0085511, 0.014014, 0.019575, 0.02426, 0.046157, 0.054927, 0.08628, 0.10643, 0.22364,
      0.41617,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  USA: list.of(
    row(TENTHS)([
      0.0068151, 0.013082, 0.018374, 0.023132, 0.044622, 0.054146, 0.086128, 0.10683, 0.22455,
      0.42232,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  UZB: list.of(
    row(TENTHS)([
      0.0098198, 0.018787, 0.025309, 0.030037, 0.053822, 0.06215, 0.097169, 0.11557, 0.23111,
      0.35622,
    ]),
    2025,
  ),
  VCT: upperMiddleIncome,
  VEN: list.of(
    row(TENTHS)([
      0.0046619, 0.0113, 0.016903, 0.021611, 0.041005, 0.049842, 0.082321, 0.10336, 0.22079, 0.4482,
    ]),
    2025,
  ),
  VNM: list.of(
    row(TENTHS)([
      0.010165, 0.01673, 0.023004, 0.027357, 0.049228, 0.057147, 0.089713, 0.10703, 0.21667,
      0.40296,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  VUT: list.of(
    row(TENTHS)([
      0.01236, 0.018336, 0.024612, 0.029569, 0.054062, 0.062813, 0.097265, 0.11369, 0.22316,
      0.36413,
    ]),
    2025,
  ),
  WSM: list.of(
    row(TENTHS)([
      0.010594, 0.01589, 0.021152, 0.024907, 0.044574, 0.051541, 0.082025, 0.099911, 0.2111,
      0.43831,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  YEM: list.of(
    row(TENTHS)([
      0.011801, 0.016819, 0.022295, 0.026229, 0.046507, 0.053571, 0.085033, 0.10282, 0.2169,
      0.41803,
    ]),
    2025,
  ),
  ZAF: list.of(
    row(TENTHS)([
      0.0048612, 0.0078821, 0.011316, 0.014351, 0.027866, 0.034876, 0.062146, 0.087536, 0.21915,
      0.53001,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  ZMB: list.of(
    row(TENTHS)([
      0.0052071, 0.0084306, 0.01227, 0.015748, 0.03085, 0.039597, 0.069634, 0.094176, 0.22241,
      0.50167,
    ]),
    2025,
  ),
  ZWE: list.of(
    row(TENTHS)([
      0.0069287, 0.010107, 0.013797, 0.016803, 0.03182, 0.039507, 0.066742, 0.087859, 0.20173,
      0.5247,
    ]),
    2025,
  ),
  CAF: list.of(
    row(TENTHS)([
      0.0080388, 0.012847, 0.017795, 0.021565, 0.039986, 0.048322, 0.080203, 0.10123, 0.21899,
      0.45103,
    ]),
    2025,
  ),
  FSM: list.of(
    row(TENTHS)([
      0.0071924, 0.014116, 0.01988, 0.024404, 0.044984, 0.05339, 0.086633, 0.10825, 0.22714,
      0.41401,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  GNQ: list.of(
    row(TENTHS)([
      0.01011, 0.014797, 0.020063, 0.02441, 0.044916, 0.053576, 0.087075, 0.10762, 0.22848, 0.40896,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  GRD: list.of(
    row(TENTHS)([
      0.0079396, 0.01245, 0.017859, 0.021117, 0.038434, 0.045772, 0.075799, 0.10011, 0.22581,
      0.45471,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  KIR: list.of(
    row(TENTHS)([
      0.018815, 0.024858, 0.031403, 0.035333, 0.060423, 0.067432, 0.10118, 0.1152, 0.22066, 0.32469,
    ]),
    2025,
  ),
  MHL: list.of(
    row(TENTHS)([
      0.011243, 0.017339, 0.022982, 0.026955, 0.048612, 0.055679, 0.089079, 0.10793, 0.22619,
      0.39399,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  NRU: list.of(
    row(TENTHS)([
      0.014175, 0.019052, 0.025239, 0.029776, 0.053259, 0.061314, 0.093308, 0.10963, 0.22381,
      0.37044,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  SSD: list.of(
    row(TENTHS)([
      0.0066921, 0.011627, 0.017146, 0.021502, 0.039796, 0.048653, 0.080497, 0.10387, 0.22309,
      0.44713,
    ]),
    2025,
  ),
  SYC: list.of(
    row(TENTHS)([
      0.011002, 0.018897, 0.025157, 0.030614, 0.057145, 0.066657, 0.09956, 0.11536, 0.22412,
      0.35149,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 15 measured countries, High income',
    },
  ),
  SYR: list.of(
    row(TENTHS)([
      0.016387, 0.023112, 0.029946, 0.034584, 0.059651, 0.067392, 0.10298, 0.12421, 0.2196, 0.32214,
    ]),
    2025,
  ),
  TUV: list.of(
    row(TENTHS)([
      0.010339, 0.015122, 0.020231, 0.024685, 0.044667, 0.051554, 0.084279, 0.10117, 0.2179,
      0.43006,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
  XKX: list.of(
    row(TENTHS)([
      0.0041937, 0.013287, 0.020301, 0.026475, 0.049305, 0.060749, 0.099692, 0.12348, 0.24538,
      0.35713,
    ]),
    2025,
    {
      at: 'Income share of this tenth times the median of (income tax share / income share) over 16 measured countries, Lower-middle income or Upper-middle income or High income',
    },
  ),
} satisfies ByCountry;
