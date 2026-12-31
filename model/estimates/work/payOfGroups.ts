/** Average pay in this group divided by average pay of all workers. */
import { GROUPS } from '../../kit/names';
import { estimated, noneKnown, ratio, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listIlostatEarnings = guesses(
  'ratio',
  from.ilostatEarnings,
  'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:15715, {year}',
  { error: noneKnown, note: note.payByGroup10, method: method.payByGroup },
);
const listIlostatEarningsOccupation = guesses(
  'ratio',
  from.ilostatEarningsOccupation,
  'EAR_EMTA_SEX_OCU_NB_A, middle of 51 rich countries with a survey of their own',
  {
    error: noneKnown,
    note: words('Half of the lenders lie between ', {
      farming: '0.60 and 0.73',
      factory: '0.78 and 0.92',
      trades: '0.71 and 0.83',
      services: '0.58 and 0.70',
      office: '0.80 and 0.94',
      knowledge: '1.16 and 1.30',
      executive: '1.63 and 2.11',
      care: '1.03 and 1.15',
    }),
    method: method.payByGroupRich,
  },
);
const listIlostatEarningsPayByGroupCluster = guesses(
  'ratio',
  from.ilostatEarnings,
  'median of the pay ratios of similar countries, EAR_EMTA_SEX_OCU_CUR_NB_A',
  { error: noneKnown, note: note.payByGroup9, method: method.payByGroupCluster },
);
const listIlostatEarningsOccupationPayByGroupGulf = guesses(
  'ratio',
  from.ilostatEarningsOccupation,
  'EAR_EMTA_SEX_OCU_NB_A, middle of Qatar ({year}), Saudi Arabia ({year}) and the United Arab Emirates (2009)',
  {
    error: noneKnown,
    note: words('The lenders lie between ', {
      farming: '0.17 and 0.32',
      factory: '0.35 and 0.43',
      trades: '0.34 and 0.41',
      services: '0.35 and 0.54',
      office: '0.98 and 1.65',
      knowledge: '1.65 and 1.97',
      executive: '2.58 and 3.67',
      care: '1.23 and 1.73',
    }),
    method: method.payByGroupGulf,
  },
);

export const payOfGroups = {
  AFG: listIlostatEarnings.of(
    row(GROUPS)([1.00224, 0.818383, 0.914407, 1.032654, 1.173351, 1.5167, 1.188627, 1.728744]),
    2020,
  ),
  AGO: listIlostatEarnings.of(
    row(GROUPS)([0.640634, 1.095015, 1.07908, 0.962381, 1.968603, 1.586232, 2.87453, 2.699189]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:13951, 2024' },
  ),
  ALB: listIlostatEarnings.of(
    row(GROUPS)([0.781177, 0.877319, 0.848747, 0.881372, 1.352376, 1.252045, 1.493316, 2.009261]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey FA:13364, 2022' },
  ),
  ARE: estimated(
    ratio(
      row(GROUPS)([0.173343, 0.346148, 0.354085, 0.353207, 1.225676, 0.982884, 1.664936, 3.031851]),
    ),
    method.payByGroup,
    from.ilostatEarningsOccupation.at(
      'EAR_EMTA_SEX_OCU_NB_A, ISCO-08 major groups; survey BA:716, 2009',
      2009,
      'An old survey. The newer ones of Qatar and Saudi Arabia look alike',
    ),
  ),
  ARG: listIlostatEarnings.of(
    row(GROUPS)([0.741089, 0.915618, 0.856009, 0.704797, 1.052108, 1.107447, 1.184077, 2.634219]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:150, 2025' },
  ),
  ARM: listIlostatEarnings.of(
    row(GROUPS)([0.800325, 1.083679, 0.992385, 0.921944, 1.077989, 0.921833, 1.087184, 1.637482]),
    2017,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:867, 2017' },
  ),
  AUS: listIlostatEarningsOccupation.of(
    row(GROUPS)([0.654255, 0.815662, 0.722392, 0.611159, 1.041374, 0.804409, 1.137049, 1.691243]),
    2025,
  ),
  AUT: listIlostatEarnings.of(
    row(GROUPS)([0.726669, 0.925451, 0.852976, 0.664248, 1.106089, 0.832278, 1.170311, 1.657062]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:275, 2025' },
  ),
  AZE: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.795426, 1.051848, 0.962037, 0.81705, 1.193968, 1.039101, 1.385188, 1.987759]),
    2025,
  ),
  BDI: listIlostatEarnings.of(
    row(GROUPS)([0.741948, 2.667045, 1.861845, 1.541717, 4.617971, 5.413123, 5.051361, 6.823951]),
    2020,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:7040, 2020' },
  ),
  BEL: listIlostatEarnings.of(
    row(GROUPS)([0.733259, 0.91076, 0.839694, 0.678558, 1.04065, 0.918761, 1.103425, 1.54106]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:276, 2025' },
  ),
  BEN: listIlostatEarnings.of(
    row(GROUPS)([0.673499, 1.16234, 1.255958, 0.953293, 2.255777, 2.58046, 2.359924, 6.386662]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:426, 2022' },
  ),
  BFA: listIlostatEarnings.of(
    row(GROUPS)([1.500662, 0.424121, 0.577368, 0.514219, 1.29219, 0.82363, 1.392537, 1.385998]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:904, 2025' },
  ),
  BGD: listIlostatEarnings.of(
    row(GROUPS)([0.884427, 1.004692, 0.955421, 0.962012, 1.437828, 1.549544, 1.552354, 2.575355]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:673, 2024' },
  ),
  BGR: listIlostatEarnings.of(
    row(GROUPS)([0.549922, 0.79786, 0.722739, 0.706387, 1.174119, 0.936243, 1.307757, 1.480939]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3058, 2025' },
  ),
  BHR: listIlostatEarningsOccupationPayByGroupGulf.of(
    row(GROUPS)([0.318126, 0.378382, 0.37191, 0.444038, 1.46311, 1.116207, 1.748751, 3.184478]),
    2022,
  ),
  BHS: listIlostatEarnings.of(
    row(GROUPS)([0.965453, 0.961054, 0.861454, 0.882558, 1.002163, 0.964801, 1.147022, 1.511948]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:17, 2024' },
  ),
  BIH: listIlostatEarnings.of(
    row(GROUPS)([0.94136, 0.993578, 0.976946, 0.924458, 1.048763, 1.037112, 1.092381, 1.104129]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:493, 2025' },
  ),
  BLR: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.677115, 0.895397, 0.818944, 0.695522, 1.016378, 0.884546, 1.179156, 1.692101]),
    2025,
  ),
  BLZ: listIlostatEarnings.of(
    row(GROUPS)([0.664393, 0.868821, 0.736884, 0.642286, 1.179185, 0.971036, 1.806981, 2.913107]),
    2020,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:934, 2020' },
  ),
  BOL: listIlostatEarnings.of(
    row(GROUPS)([0.922005, 1.0243, 1.066777, 0.732762, 1.403503, 1.066372, 1.395193, 2.324215]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:74, 2025' },
  ),
  BRA: listIlostatEarnings.of(
    row(GROUPS)([0.602756, 0.817478, 0.734582, 0.635908, 1.468116, 0.840265, 1.656945, 2.433233]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:6355, 2025' },
  ),
  BRB: listIlostatEarnings.of(
    row(GROUPS)([0.583866, 0.770216, 0.683672, 0.612761, 1.545448, 0.955986, 1.418136, 1.854404]),
    2016,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:15690, 2016' },
  ),
  BRN: listIlostatEarnings.of(
    row(GROUPS)([0.37425, 0.462572, 0.396009, 0.399904, 1.240529, 0.699302, 1.466078, 2.803781]),
    2014,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:8230, 2014' },
  ),
  BTN: listIlostatEarnings.of(
    row(GROUPS)([0.652079, 0.92572, 0.898875, 0.914244, 1.5097, 0.993132, 1.501654, 1.71645]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:625, 2024' },
  ),
  BWA: listIlostatEarnings.of(
    row(GROUPS)([0.248548, 0.813838, 0.485212, 0.466254, 1.795345, 0.808699, 2.767177, 3.240627]),
    2024,
    {
      at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:15710, 2024',
      note: 'Pay of employees by ISCO major group, spread over our groups with their make-up. Employees only: self-employed incomes are not in it. Skilled farm workers (ISCO 6) not published: elementary workers (9) used.',
    },
  ),
  CAN: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.586392, 0.740793, 0.681804, 0.587892, 1.045995, 0.854493, 1.227451, 1.862856]),
    2025,
  ),
  CHE: listIlostatEarnings.of(
    row(GROUPS)([0.639321, 0.821526, 0.757614, 0.57151, 1.035268, 0.856759, 1.125863, 1.748772]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:253, 2025' },
  ),
  CHL: listIlostatEarnings.of(
    row(GROUPS)([0.645739, 0.812281, 0.746217, 0.636498, 1.2041, 0.837858, 1.351677, 2.526694]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:16207, 2024' },
  ),
  CHN: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.756197, 1.022044, 0.932426, 0.890832, 1.466786, 1.103494, 1.509955, 2.297899]),
    2025,
  ),
  CIV: listIlostatEarnings.of(
    row(GROUPS)([0.770186, 1.163704, 1.01838, 0.927358, 1.885866, 1.818875, 2.592388, 3.80615]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:16197, 2022' },
  ),
  CMR: listIlostatEarnings.of(
    row(GROUPS)([0.929522, 0.578976, 0.655002, 0.597786, 1.200763, 0.896698, 1.178109, 1.616493]),
    2014,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:7419, 2014' },
  ),
  COD: listIlostatEarnings.of(
    row(GROUPS)([0.565875, 2.168635, 1.765908, 1.682964, 2.898665, 2.669068, 2.343082, 3.271706]),
    2016,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:16939, 2016' },
  ),
  COG: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.685016, 1.066212, 0.991593, 0.870361, 1.473007, 1.36323, 1.919062, 2.344142]),
    2025,
  ),
  COL: listIlostatEarnings.of(
    row(GROUPS)([0.697469, 0.826954, 0.763735, 0.739679, 1.347702, 0.96444, 1.647556, 1.811174]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:358, 2025' },
  ),
  COM: listIlostatEarnings.of(
    row(GROUPS)([1.219272, 0.852112, 0.845334, 0.738678, 1.009487, 1.221181, 0.987193, 1.725364]),
    2021,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:14125, 2021' },
  ),
  CPV: listIlostatEarnings.of(
    row(GROUPS)([0.555667, 0.847605, 0.729636, 0.678001, 1.242517, 1.99833, 1.674128, 3.149577]),
    2015,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:7395, 2015' },
  ),
  CRI: listIlostatEarnings.of(
    row(GROUPS)([0.783218, 0.801275, 0.687465, 0.659786, 1.429691, 0.872581, 1.589677, 3.014551]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:12883, 2025' },
  ),
  CUB: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.592046, 0.77937, 0.726869, 0.648703, 1.164628, 0.899824, 1.329304, 2.231564]),
    2025,
  ),
  CYP: listIlostatEarnings.of(
    row(GROUPS)([0.995548, 0.809004, 0.745492, 0.619855, 1.191617, 0.709033, 1.243206, 2.33672]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:459, 2025' },
  ),
  CZE: listIlostatEarnings.of(
    row(GROUPS)([0.725938, 0.89523, 0.850454, 0.733342, 1.068254, 0.879957, 1.156672, 1.587002]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:301, 2025' },
  ),
  DEU: listIlostatEarnings.of(
    row(GROUPS)([0.708067, 0.867121, 0.75473, 0.599182, 1.104979, 0.855111, 1.192774, 1.978222]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:5863, 2022' },
  ),
  DJI: listIlostatEarnings.of(
    row(GROUPS)([0.444738, 0.913505, 0.831683, 0.742519, 1.342175, 0.906004, 1.337162, 1.863282]),
    2017,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:15732, 2017' },
  ),
  DNK: listIlostatEarnings.of(
    row(GROUPS)([0.794092, 0.938237, 0.820501, 0.680521, 0.98543, 0.892179, 1.166966, 1.961622]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3070, 2025' },
  ),
  DOM: listIlostatEarnings.of(
    row(GROUPS)([0.695546, 0.9497, 0.87185, 0.769831, 1.398345, 0.879752, 1.489713, 2.621682]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:13413, 2025' },
  ),
  DZA: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.455982, 0.887067, 0.769576, 0.697124, 1.423438, 0.916954, 1.791339, 3.150506]),
    2025,
  ),
  ECU: listIlostatEarnings.of(
    row(GROUPS)([0.659187, 1.000401, 0.97749, 0.952957, 1.591799, 1.312723, 1.741247, 2.893189]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:19, 2025' },
  ),
  EGY: listIlostatEarnings.of(
    row(GROUPS)([0.967021, 1.05171, 1.032562, 0.854294, 1.020644, 1.01589, 1.056372, 1.299651]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:582, 2024' },
  ),
  ESP: listIlostatEarnings.of(
    row(GROUPS)([0.637154, 0.885311, 0.81737, 0.677203, 1.12398, 0.956672, 1.238712, 2.11278]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3071, 2025' },
  ),
  EST: listIlostatEarnings.of(
    row(GROUPS)([0.727926, 0.773692, 0.687446, 0.570976, 1.176243, 0.792833, 1.288953, 1.665601]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:44, 2025' },
  ),
  ETH: listIlostatEarnings.of(
    row(GROUPS)([0.992857, 1.164288, 0.790053, 0.736355, 1.946247, 1.427815, 2.361564, 2.694107]),
    2021,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1126, 2021' },
  ),
  FIN: listIlostatEarnings.of(
    row(GROUPS)([0.691847, 0.854741, 0.808368, 0.720828, 0.992204, 0.821376, 1.160264, 2.11562]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:6210, 2025' },
  ),
  FJI: listIlostatEarnings.of(
    row(GROUPS)([0.760393, 0.900516, 0.87682, 0.857708, 1.448528, 1.06386, 1.419906, 1.737245]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1135, 2024' },
  ),
  FRA: listIlostatEarnings.of(
    row(GROUPS)([0.664081, 0.878257, 0.795671, 0.646275, 1.02402, 0.813754, 1.15553, 1.626755]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:148, 2025' },
  ),
  GAB: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.500317, 0.973316, 0.844401, 0.764905, 1.561838, 1.006109, 1.96551, 3.456828]),
    2025,
  ),
  GBR: listIlostatEarnings.of(
    row(GROUPS)([0.687924, 0.927984, 0.7639, 0.566202, 0.957943, 0.729059, 1.136583, 1.463088]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:666, 2025' },
  ),
  GEO: listIlostatEarnings.of(
    row(GROUPS)([0.751362, 1.103958, 0.956808, 0.810362, 1.127825, 1.086497, 1.200904, 2.292238]),
    2021,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey DA:181, 2021' },
  ),
  GHA: listIlostatEarnings.of(
    row(GROUPS)([0.754703, 1.260116, 1.23042, 0.812191, 1.5128, 1.237998, 1.970904, 2.407468]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1163, 2025' },
  ),
  GIN: listIlostatEarnings.of(
    row(GROUPS)([0.752422, 0.7413, 0.835517, 1.331161, 1.186299, 1.179173, 1.212245, 1.499609]),
    2019,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:15631, 2019' },
  ),
  GMB: listIlostatEarnings.of(
    row(GROUPS)([1.002055, 0.940787, 0.938582, 0.884957, 1.190178, 1.062126, 1.245166, 2.167522]),
    2018,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:7014, 2018' },
  ),
  GNB: listIlostatEarnings.of(
    row(GROUPS)([1.030122, 0.922937, 0.819101, 0.805336, 1.326657, 1.472518, 1.340759, 2.36084]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:15952, 2022' },
  ),
  GRC: listIlostatEarnings.of(
    row(GROUPS)([0.711662, 0.991044, 0.950122, 0.867386, 1.10121, 0.932047, 1.137288, 2.054268]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:319, 2025' },
  ),
  GTM: listIlostatEarnings.of(
    row(GROUPS)([0.691818, 0.913541, 0.85583, 0.923512, 1.623708, 1.453283, 1.848105, 3.064939]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:660, 2025' },
  ),
  GUM: listIlostatEarningsOccupation.of(
    row(GROUPS)([0.702651, 0.875998, 0.775829, 0.656367, 1.118406, 0.863912, 1.221158, 1.816346]),
    2025,
  ),
  GUY: listIlostatEarnings.of(
    row(GROUPS)([0.849139, 1.155074, 1.033054, 0.75758, 1.00615, 0.940973, 1.18648, 1.788419]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1214, 2024' },
  ),
  HKG: listIlostatEarnings.of(
    row(GROUPS)([0.732703, 0.757969, 0.515892, 0.516934, 1.245387, 0.697331, 1.345242, 2.02125]),
    2016,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:231, 2016' },
  ),
  HND: listIlostatEarnings.of(
    row(GROUPS)([0.754941, 1.010227, 0.806093, 0.824788, 1.54438, 1.440891, 1.806635, 2.108713]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:504, 2025' },
  ),
  HRV: listIlostatEarnings.of(
    row(GROUPS)([0.624365, 0.743555, 0.71611, 0.680484, 1.143844, 0.872969, 1.267681, 1.750275]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:5862, 2025' },
  ),
  HTI: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.81891, 1.127365, 1.070697, 0.929783, 1.478434, 1.329091, 1.600147, 2.381108]),
    2025,
  ),
  HUN: listIlostatEarnings.of(
    row(GROUPS)([0.664871, 0.87813, 0.800412, 0.702327, 1.113071, 0.836448, 1.208859, 1.771658]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3062, 2025' },
  ),
  IDN: listIlostatEarnings.of(
    row(GROUPS)([0.7111, 1.044216, 0.919385, 0.914299, 1.345167, 1.382645, 1.659699, 3.01446]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:510, 2024' },
  ),
  IND: listIlostatEarnings.of(
    row(GROUPS)([0.771636, 0.993031, 0.816999, 0.874816, 1.797446, 1.423638, 1.953457, 2.96283]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:14121, 2025' },
  ),
  IRL: listIlostatEarnings.of(
    row(GROUPS)([0.587925, 0.812094, 0.7233, 0.554997, 1.070467, 0.778459, 1.247569, 1.528318]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3073, 2025' },
  ),
  IRN: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.701548, 0.948182, 0.865041, 0.826452, 1.360783, 1.023745, 1.400831, 2.131832]),
    2025,
  ),
  IRQ: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.683231, 0.928533, 0.836129, 0.753898, 1.290181, 0.993419, 1.424883, 2.128223]),
    2025,
  ),
  ISL: listIlostatEarnings.of(
    row(GROUPS)([1.4926, 0.922913, 0.847836, 0.646833, 0.946905, 0.853602, 1.0653, 1.46769]),
    2020,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3061, 2020' },
  ),
  ISR: listIlostatEarnings.of(
    row(GROUPS)([0.715436, 0.822757, 0.733095, 0.503752, 1.079507, 0.646646, 1.198475, 1.788722]),
    2021,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:711, 2021' },
  ),
  ITA: listIlostatEarnings.of(
    row(GROUPS)([0.586009, 0.862529, 0.778564, 0.67275, 1.052971, 0.953859, 1.176497, 2.877261]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3069, 2025' },
  ),
  JAM: listIlostatEarnings.of(
    row(GROUPS)([0.645503, 0.692963, 0.615703, 0.650607, 1.375044, 0.890698, 1.711225, 2.791457]),
    2014,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:65, 2014' },
  ),
  JOR: listIlostatEarnings.of(
    row(GROUPS)([0.963804, 0.949023, 0.912743, 0.863284, 1.100045, 1.132593, 1.308653, 1.768543]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:682, 2025' },
  ),
  JPN: estimated(
    ratio(
      row(GROUPS)([0.768462, 1.074651, 0.826645, 0.487029, 1.050318, 1.130048, 1.384799, 2.394721]),
    ),
    method.payByGroupJapan,
    from.japanWageStructure.at(
      'Table 1 by small occupation group, full-time (statInfId 000040247854) and part-time (000040247973), all firms from 10 workers',
      2024,
      words(
        '',
        {
          farming: '26%',
          factory: '13%',
          trades: '25%',
          services: '69%',
          office: '19%',
          knowledge: '6%',
          executive: '1%',
          care: '31%',
        },
        ' of the workers in this kind of work are part-time',
      ),
    ),
  ),
  KAZ: listIlostatEarnings.of(
    row(GROUPS)([0.715176, 1.260565, 0.858636, 0.652151, 1.081336, 1.015812, 1.145009, 2.328855]),
    2017,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey FK:613, 2017' },
  ),
  KEN: listIlostatEarnings.of(
    row(GROUPS)([0.337618, 0.809754, 0.692101, 0.652059, 2.349104, 1.91972, 2.158923, 4.433053]),
    2019,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:3465, 2019' },
  ),
  KGZ: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.710157, 0.977648, 0.928506, 0.806306, 1.282094, 1.152584, 1.387643, 2.064891]),
    2025,
  ),
  KHM: listIlostatEarnings.of(
    row(GROUPS)([1.011138, 0.976909, 0.88896, 0.874186, 1.285823, 1.293593, 1.445149, 1.197574]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1321, 2025' },
  ),
  KOR: estimated(
    ratio(
      row(GROUPS)([0.704573, 0.940248, 0.791993, 0.675917, 1.007905, 1.149314, 1.170252, 3.002444]),
    ),
    method.payByGroup,
    from.ilostatEarningsOccupation.at(
      'EAR_EMTA_SEX_OCU_NB_A, ISCO-08 major groups; survey DA:224, 2022',
      2022,
      'The survey puts technicians with professionals, so both have the same pay here',
    ),
  ),
  KWT: listIlostatEarningsOccupationPayByGroupGulf.of(
    row(GROUPS)([0.37049, 0.440664, 0.433126, 0.517127, 1.703938, 1.299935, 2.036596, 3.708644]),
    2022,
  ),
  LAO: listIlostatEarnings.of(
    row(GROUPS)([1.017753, 1.016721, 1.1153, 0.796582, 0.901807, 1.148414, 1.033056, 1.129236]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:6651, 2022' },
  ),
  LBN: listIlostatEarnings.of(
    row(GROUPS)([0.55309, 0.746219, 0.724811, 0.74035, 1.223268, 1.099689, 1.348596, 2.187785]),
    2019,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:14074, 2019' },
  ),
  LBR: listIlostatEarnings.of(
    row(GROUPS)([0.389385, 1.513379, 1.449668, 1.362501, 1.363951, 1.281793, 1.121011, 2.144998]),
    2017,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:16, 2017' },
  ),
  LBY: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.418884, 0.814897, 0.706965, 0.640407, 1.307631, 0.842353, 1.6456, 2.894189]),
    2025,
  ),
  LCA: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.630196, 0.82959, 0.773707, 0.690503, 1.239674, 0.957806, 1.414961, 2.37536]),
    2025,
  ),
  LKA: listIlostatEarnings.of(
    row(GROUPS)([0.750027, 0.910225, 0.812529, 0.832831, 1.471095, 1.037685, 1.399274, 2.247784]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1359, 2025' },
  ),
  LSO: listIlostatEarnings.of(
    row(GROUPS)([0.703521, 1.215337, 0.983767, 0.765069, 2.063055, 1.449704, 2.727728, 2.935834]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:13, 2024' },
  ),
  LTU: listIlostatEarnings.of(
    row(GROUPS)([0.740436, 0.765359, 0.693167, 0.61035, 1.103758, 0.838819, 1.207216, 1.63026]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3065, 2025' },
  ),
  LUX: listIlostatEarnings.of(
    row(GROUPS)([0.484596, 0.587935, 0.540918, 0.4831, 1.014532, 0.855448, 1.156893, 1.525972]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:6341, 2025' },
  ),
  LVA: listIlostatEarnings.of(
    row(GROUPS)([0.689838, 0.862741, 0.73591, 0.613751, 1.076948, 0.838895, 1.212367, 1.669332]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3074, 2025' },
  ),
  MAC: listIlostatEarningsOccupation.of(
    row(GROUPS)([0.706287, 0.880531, 0.779844, 0.659764, 1.124194, 0.868383, 1.227478, 1.825746]),
    2025,
  ),
  MAR: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.690335, 1.074491, 0.999292, 0.877119, 1.484445, 1.373816, 1.933963, 2.362345]),
    2025,
  ),
  MDA: listIlostatEarnings.of(
    row(GROUPS)([0.776046, 1.180649, 1.05298, 0.905743, 1.358458, 1.302292, 1.478312, 1.801718]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:571, 2025' },
  ),
  MDG: listIlostatEarnings.of(
    row(GROUPS)([0.869794, 1.118682, 1.03778, 1.082974, 2.146784, 3.583966, 1.914697, 2.980327]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:220, 2022' },
  ),
  MDV: listIlostatEarnings.of(
    row(GROUPS)([0.577637, 0.742558, 0.653285, 0.668608, 1.302056, 0.928026, 1.342763, 1.839198]),
    2025,
    {
      at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:17293, 2025',
      note: 'Pay of employees by ISCO major group, spread over our groups with their make-up. Employees only: self-employed incomes are not in it. Skilled farm workers (ISCO 6) not published: elementary workers (9) used.',
    },
  ),
  MEX: listIlostatEarnings.of(
    row(GROUPS)([0.699645, 1.021588, 0.877479, 0.762108, 1.368227, 1.071673, 1.40555, 2.038182]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:463, 2025' },
  ),
  MKD: listIlostatEarnings.of(
    row(GROUPS)([0.713755, 0.784276, 0.761538, 0.726588, 1.2433, 0.975161, 1.373673, 2.157035]),
    2014,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey DA:2601, 2014' },
  ),
  MLI: listIlostatEarnings.of(
    row(GROUPS)([1.235229, 0.489572, 0.44026, 0.687415, 1.163528, 0.865973, 1.202348, 1.929226]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:219, 2024' },
  ),
  MLT: listIlostatEarnings.of(
    row(GROUPS)([0.618572, 0.782895, 0.728595, 0.639101, 1.054984, 0.818215, 1.202382, 1.64535]),
    2020,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:342, 2020' },
  ),
  MMR: listIlostatEarnings.of(
    row(GROUPS)([0.783236, 1.163767, 1.061048, 1.131544, 1.305739, 1.530645, 1.639674, 2.550873]),
    2020,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:7009, 2020' },
  ),
  MNE: listIlostatEarnings.of(
    row(GROUPS)([0.630567, 0.888775, 0.821878, 0.634217, 1.095127, 0.846476, 1.308452, 2.21771]),
    2014,
    {
      at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey DA:13001, 2014',
      note: 'Pay of employees by ISCO major group, spread over our groups with their make-up. Employees only: self-employed incomes are not in it. Skilled farm workers (ISCO 6) not published: elementary workers (9) used.',
    },
  ),
  MNG: listIlostatEarnings.of(
    row(GROUPS)([0.649389, 1.171652, 1.137544, 0.837706, 1.117998, 0.90015, 1.179535, 1.432122]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:702, 2025' },
  ),
  MOZ: listIlostatEarnings.of(
    row(GROUPS)([0.781169, 1.601397, 1.350063, 1.079984, 2.389024, 1.901779, 2.684635, 6.994229]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:8363, 2022' },
  ),
  MRT: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.681669, 1.061003, 0.986748, 0.866109, 1.465811, 1.35657, 1.909686, 2.33269]),
    2025,
  ),
  MUS: listIlostatEarnings.of(
    row(GROUPS)([0.588436, 0.750033, 0.71175, 0.739615, 1.141005, 0.877191, 1.337094, 2.751199]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:82, 2024' },
  ),
  MWI: listIlostatEarnings.of(
    row(GROUPS)([0.424937, 1.16471, 0.800131, 0.703473, 1.485172, 1.911117, 1.533966, 3.020097]),
    2013,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1448, 2013' },
  ),
  MYS: listIlostatEarnings.of(
    row(GROUPS)([0.57889, 0.711019, 0.69627, 0.711083, 1.496661, 0.886858, 1.521541, 2.424454]),
    2020,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey DA:7341, 2020' },
  ),
  NAM: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.569684, 0.8867, 0.824644, 0.723824, 1.225006, 1.133712, 1.595961, 1.949474]),
    2025,
  ),
  NCL: listIlostatEarningsOccupation.of(
    row(GROUPS)([0.679606, 0.847268, 0.750384, 0.634841, 1.081726, 0.835579, 1.181108, 1.756777]),
    2025,
  ),
  NER: listIlostatEarnings.of(
    row(GROUPS)([0.614219, 1.746503, 1.098058, 1.419861, 3.123829, 4.058307, 3.557168, 9.187593]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:13367, 2022' },
  ),
  NGA: listIlostatEarnings.of(
    row(GROUPS)([0.863713, 1.217091, 1.257245, 0.939173, 1.197566, 1.174517, 1.376715, 1.704752]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:7338, 2024' },
  ),
  NIC: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.768544, 1.058027, 1.004845, 0.872598, 1.387504, 1.247347, 1.501732, 2.23466]),
    2025,
  ),
  NLD: listIlostatEarnings.of(
    row(GROUPS)([0.644866, 0.873044, 0.756357, 0.600647, 1.012235, 0.800847, 1.154329, 1.781038]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3060, 2025' },
  ),
  NOR: listIlostatEarnings.of(
    row(GROUPS)([0.594581, 0.930831, 0.904421, 0.627739, 0.944538, 0.799877, 1.164125, 1.636961]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3054, 2025' },
  ),
  NPL: listIlostatEarnings.of(
    row(GROUPS)([0.729405, 1.157284, 0.94306, 0.771941, 1.1329, 0.889074, 1.292653, 1.828915]),
    2017,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1510, 2017' },
  ),
  NZL: listIlostatEarningsOccupation.of(
    row(GROUPS)([0.623254, 0.777014, 0.688164, 0.582201, 0.992031, 0.766294, 1.083173, 1.611107]),
    2025,
  ),
  OMN: listIlostatEarningsOccupationPayByGroupGulf.of(
    row(GROUPS)([0.31432, 0.373855, 0.36746, 0.438725, 1.445603, 1.102851, 1.727826, 3.146374]),
    2022,
  ),
  PAK: listIlostatEarnings.of(
    row(GROUPS)([0.921446, 0.980191, 0.913467, 1.06944, 1.210454, 0.900404, 1.296487, 1.285929]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:538, 2025' },
  ),
  PAN: listIlostatEarnings.of(
    row(GROUPS)([0.610935, 0.855889, 0.801178, 0.64739, 1.140606, 0.962163, 1.586569, 2.133478]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:511, 2025' },
  ),
  PER: listIlostatEarnings.of(
    row(GROUPS)([1.020342, 0.90258, 0.853316, 0.661728, 1.597403, 1.092802, 1.533097, 3.568821]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:16208, 2025' },
  ),
  PHL: listIlostatEarnings.of(
    row(GROUPS)([0.682059, 0.961093, 0.834074, 0.862644, 1.462715, 1.249833, 1.664164, 2.313674]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:629, 2025' },
  ),
  PNG: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.898542, 1.020726, 0.958111, 0.888778, 1.306345, 1.166742, 1.468213, 1.743844]),
    2025,
  ),
  POL: listIlostatEarnings.of(
    row(GROUPS)([0.692064, 0.905901, 0.886303, 0.702365, 1.123082, 0.850378, 1.156915, 1.466652]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:13355, 2025' },
  ),
  PRI: listIlostatEarnings.of(
    row(GROUPS)([0.420714, 0.721588, 0.750807, 0.743054, 1.151856, 0.669084, 1.264067, 2.051388]),
    2020,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey AA:1553, 2020' },
  ),
  PRT: listIlostatEarnings.of(
    row(GROUPS)([0.737454, 0.849546, 0.798492, 0.729142, 1.103457, 0.846512, 1.230651, 1.532101]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:199, 2025' },
  ),
  PRY: listIlostatEarnings.of(
    row(GROUPS)([0.759951, 0.950776, 0.84889, 0.802738, 1.293012, 1.015594, 1.383166, 2.186518]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:14043, 2025' },
  ),
  PSE: listIlostatEarnings.of(
    row(GROUPS)([0.702773, 1.228677, 1.091353, 0.821993, 0.957625, 0.810153, 0.967254, 1.364112]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:592, 2025' },
  ),
  PYF: listIlostatEarningsOccupation.of(
    row(GROUPS)([0.709744, 0.884841, 0.78366, 0.662993, 1.129696, 0.872633, 1.233485, 1.834682]),
    2025,
  ),
  QAT: listIlostatEarnings.of(
    row(GROUPS)([0.321526, 0.360247, 0.341335, 0.422756, 1.728031, 1.648593, 1.974193, 3.673705]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:696, 2022' },
  ),
  ROU: listIlostatEarnings.of(
    row(GROUPS)([0.864405, 0.955035, 0.913185, 0.807052, 1.095853, 0.989452, 1.234322, 1.544649]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:439, 2025' },
  ),
  RUS: listIlostatEarnings.of(
    row(GROUPS)([0.693411, 0.972553, 0.867886, 0.645643, 1.026044, 0.696063, 1.119146, 2.096423]),
    2021,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey DA:122, 2021' },
  ),
  RWA: listIlostatEarnings.of(
    row(GROUPS)([0.601038, 2.034917, 1.11874, 0.966337, 2.399999, 2.728734, 3.280304, 5.447845]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1590, 2024' },
  ),
  SAU: listIlostatEarnings.of(
    row(GROUPS)([0.302879, 0.433652, 0.4102, 0.539266, 1.392985, 1.062709, 1.650397, 2.576773]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:627, 2022' },
  ),
  SDN: listIlostatEarnings.of(
    row(GROUPS)([0.643486, 0.918926, 1.237921, 1.491403, 0.934539, 0.466881, 0.789606, 0.491673]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1603, 2022' },
  ),
  SEN: listIlostatEarnings.of(
    row(GROUPS)([0.619702, 0.892352, 0.882335, 0.958547, 1.720821, 1.723097, 1.672989, 1.996181]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:13368, 2025' },
  ),
  SGP: listIlostatEarnings.of(
    row(GROUPS)([0.308883, 0.490381, 0.398912, 0.419152, 1.020046, 0.573639, 1.066358, 1.814073]),
    2021,
    {
      at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:5873, 2021',
      note: 'Pay of employees by ISCO major group, spread over our groups with their make-up. Employees only: self-employed incomes are not in it. Skilled farm workers (ISCO 6) not published: elementary workers (9) used.',
    },
  ),
  SLB: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.896086, 1.017936, 0.955492, 0.886348, 1.302774, 1.163553, 1.4642, 1.739077]),
    2025,
  ),
  SLE: listIlostatEarnings.of(
    row(GROUPS)([0.838426, 1.48414, 1.337982, 1.092168, 1.078847, 1.449204, 1.169856, 3.16338]),
    2018,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:15953, 2018' },
  ),
  SLV: listIlostatEarnings.of(
    row(GROUPS)([0.790551, 0.967963, 0.85394, 0.862334, 1.336188, 1.250355, 1.561691, 2.185991]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BX:461, 2025' },
  ),
  SOM: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.495161, 0.833332, 0.746624, 0.720759, 1.298885, 1.269208, 1.277829, 2.015551]),
    2025,
  ),
  SRB: listIlostatEarnings.of(
    row(GROUPS)([0.640013, 0.966561, 0.908742, 0.771787, 1.225666, 0.907801, 1.31819, 1.722911]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:6644, 2025' },
  ),
  STP: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.66023, 1.027633, 0.955713, 0.838868, 1.419709, 1.313904, 1.849623, 2.259323]),
    2025,
  ),
  SUR: listIlostatEarnings.of(
    row(GROUPS)([0.523023, 1.032198, 0.918327, 0.787057, 1.160182, 1.05713, 1.482724, 1.726191]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:15691, 2022' },
  ),
  SVK: listIlostatEarnings.of(
    row(GROUPS)([0.721577, 0.886135, 0.828129, 0.778907, 1.112842, 0.850629, 1.18209, 1.530154]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:560, 2025' },
  ),
  SVN: listIlostatEarnings.of(
    row(GROUPS)([0.809105, 0.875269, 0.797902, 0.735683, 1.135252, 0.868379, 1.189155, 1.795949]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:445, 2025' },
  ),
  SWE: listIlostatEarnings.of(
    row(GROUPS)([0.672039, 0.868266, 0.831954, 0.685525, 0.954904, 0.79613, 1.100841, 1.681825]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:3063, 2025' },
  ),
  SWZ: listIlostatEarnings.of(
    row(GROUPS)([0.643603, 1.127724, 1.012755, 0.723623, 1.358399, 1.172351, 1.369093, 2.335559]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1672, 2025' },
  ),
  TCD: listIlostatEarnings.of(
    row(GROUPS)([0.543293, 1.560759, 1.390608, 1.665621, 2.974492, 3.65712, 3.147841, 5.172841]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:15712, 2022' },
  ),
  TGO: listIlostatEarnings.of(
    row(GROUPS)([0.54626, 1.266179, 1.217002, 1.030541, 2.264061, 2.265178, 2.318933, 2.762682]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:16196, 2022' },
  ),
  THA: listIlostatEarnings.of(
    row(GROUPS)([0.620953, 0.998713, 0.884719, 0.932213, 1.647572, 1.209261, 1.849914, 2.160861]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:741, 2025' },
  ),
  TJK: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.692947, 0.953955, 0.906005, 0.786766, 1.251024, 1.124653, 1.354015, 2.01485]),
    2025,
  ),
  TKM: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.739196, 0.97749, 0.894028, 0.75929, 1.109564, 0.965645, 1.287266, 1.84724]),
    2025,
  ),
  TLS: listIlostatEarnings.of(
    row(GROUPS)([1.000561, 1.228436, 0.963091, 0.804245, 1.132849, 1.042717, 1.270549, 0.824058]),
    2021,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:3050, 2021' },
  ),
  TON: listIlostatEarnings.of(
    row(GROUPS)([1.055836, 1.075582, 1.071892, 0.802925, 0.853704, 0.727681, 0.937521, 1.593807]),
    2023,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1712, 2023' },
  ),
  TTO: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.630959, 0.797095, 0.733622, 0.632573, 1.125493, 0.919436, 1.32074, 2.004436]),
    2025,
  ),
  TUN: listIlostatEarnings.of(
    row(GROUPS)([0.727281, 0.85094, 0.790554, 0.893873, 1.366734, 1.139531, 1.47023, 1.94195]),
    2019,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:743, 2019' },
  ),
  TUR: listIlostatEarnings.of(
    row(GROUPS)([0.696179, 0.835132, 0.802539, 0.757707, 1.266113, 0.981537, 1.456309, 1.877642]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:622, 2025' },
  ),
  TWN: estimated(
    ratio(
      row(GROUPS)([0.727174, 0.77891, 0.707953, 0.69115, 1.216809, 0.813528, 1.389491, 1.899675]),
    ),
    method.payByGroupTaiwan,
    from.taiwanPayByOccupation.at(
      'Table 3, yearly pay of full-time employees in 2024, industry and services',
      2024,
      {
        farming:
          'Farm work is not in this survey. It stands to craft work as in the survey of households, May 2023',
        rest: 'Full-time staff only',
      },
    ),
  ),
  TZA: listIlostatEarnings.of(
    row(GROUPS)([0.937019, 1.035833, 1.067162, 0.837294, 1.08776, 1.400058, 2.815873, 4.516936]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1743, 2025' },
  ),
  UGA: listIlostatEarnings.of(
    row(GROUPS)([0.606371, 1.248662, 1.24896, 1.057539, 3.271755, 2.038657, 4.004723, 10.017466]),
    2021,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:13047, 2021' },
  ),
  UKR: listIlostatEarnings.of(
    row(GROUPS)([0.765753, 1.062688, 0.962148, 0.615512, 1.055437, 0.741959, 1.166595, 1.737186]),
    2016,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey DA:7342, 2016' },
  ),
  URY: listIlostatEarnings.of(
    row(GROUPS)([0.77394, 0.979451, 0.844341, 0.636796, 1.155845, 1.012759, 1.416798, 2.74067]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:16753, 2024' },
  ),
  USA: listIlostatEarnings.of(
    row(GROUPS)([0.560274, 0.815766, 0.697276, 0.578823, 1.097185, 0.705136, 1.20495, 1.625333]),
    2025,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:453, 2025' },
  ),
  UZB: listIlostatEarnings.of(
    row(GROUPS)([0.726995, 1.143854, 1.00254, 0.65118, 1.303361, 1.168075, 1.298675, 2.245912]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey EA:1769, 2022' },
  ),
  VCT: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.627288, 0.825763, 0.770138, 0.687318, 1.233955, 0.953387, 1.408433, 2.364402]),
    2025,
  ),
  VEN: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.720689, 0.992147, 0.942276, 0.818264, 1.301108, 1.169678, 1.408223, 2.095514]),
    2025,
  ),
  VNM: listIlostatEarnings.of(
    row(GROUPS)([0.804128, 1.09395, 0.967515, 0.926684, 1.379312, 1.174128, 1.457382, 1.805196]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1788, 2024' },
  ),
  VUT: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.910757, 1.034602, 0.971136, 0.90086, 1.324104, 1.182603, 1.488173, 1.76755]),
    2025,
  ),
  WSM: listIlostatEarnings.of(
    row(GROUPS)([1.001621, 0.740642, 0.7783, 0.667757, 1.154355, 0.978763, 1.267756, 2.165934]),
    2022,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1794, 2022' },
  ),
  YEM: listIlostatEarningsPayByGroupCluster.of(
    row(GROUPS)([0.676262, 1.071534, 0.984255, 0.949057, 1.523545, 1.5178, 1.531201, 2.66418]),
    2025,
  ),
  ZAF: listIlostatEarnings.of(
    row(GROUPS)([0.29837, 1.009301, 0.812938, 0.627685, 1.423527, 0.840229, 1.680982, 1.958611]),
    2020,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BB:16198, 2020' },
  ),
  ZMB: listIlostatEarnings.of(
    row(GROUPS)([0.583239, 1.508093, 1.304939, 1.19453, 2.324508, 2.04244, 3.025364, 4.757481]),
    2024,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:2212, 2024' },
  ),
  ZWE: listIlostatEarnings.of(
    row(GROUPS)([0.485018, 1.550956, 1.078811, 1.047565, 2.314942, 2.716416, 2.82649, 5.040555]),
    2014,
    { at: 'EAR_EMTA_SEX_OCU_CUR_NB_A; ISCO-08 major groups; CUR_TYPE_LCU; survey BA:1823, 2014' },
  ),
} satisfies ByCountry;
