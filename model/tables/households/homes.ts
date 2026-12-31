/** The same shares among the households of each fifth of income, q1 being the poorest. */
import { HOME_TENURES } from '../../kit/names';
import { noneKnown, words } from '../../kit/number';
import { measures } from '../../kit/series';
import { grid } from '../../kit/table';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const columns = ['other', 'rent_market', 'own_mortgage', 'own_outright'] as const;
const columns2 = ['rent_market', 'own_mortgage', 'own_outright'] as const;
const columns3 = ['other', 'rent_market', 'own_outright', 'rent_reduced'] as const;
const columns4 = ['other', 'rent_market', 'own_outright'] as const;
const list = measures(
  'share',
  from.oecdHm13,
  words(
    'HM1.3, sheet HM1.3.A4, {country}, {year}, fifth ',
    { q1: '1', q2: '2', q3: '3', q4: '4', q5: '5' },
    ' of 5',
  ),
  { error: noneKnown, note: note.homeTenureByIncome },
);

export const homes = {
  AUS: list.of(
    grid(columns)({
      q1: [0.06681, 0.4023, 0.09358, 0.4373],
      q2: [0.05476, 0.3664, 0.2619, 0.317],
      q3: [0.04511, 0.3191, 0.4008, 0.235],
      q4: [0.05972, 0.2559, 0.4498, 0.2346],
      q5: [0.04954, 0.2024, 0.4572, 0.2908],
    }),
    2021,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
  AUT: list.of(
    {
      q1: {
        other: 0.1193,
        own_mortgage: 0.06026,
        own_outright: 0.2075,
        rent_market: 0.4754,
        rent_reduced: 0.1375,
      },
      q2: {
        other: 0.09941,
        own_mortgage: 0.1138,
        own_outright: 0.2817,
        rent_market: 0.3919,
        rent_reduced: 0.1131,
      },
      q3: {
        other: 0.08029,
        own_mortgage: 0.2176,
        own_outright: 0.2823,
        rent_market: 0.317,
        rent_reduced: 0.1028,
      },
      q4: { other: 0.06892, own_mortgage: 0.2359, own_outright: 0.3492, rent_market: 0.346 },
      q5: { other: 0.03422, own_mortgage: 0.2387, own_outright: 0.4954, rent_market: 0.232 },
    },
    2024,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
  BEL: list.of(
    grid(HOME_TENURES)({
      q1: [0.03788, 0.3363, 0.1028, 0.3316, 0.1914],
      q2: [0.01738, 0.283, 0.2262, 0.3865, 0.08699],
      q3: [0.01717, 0.2371, 0.4018, 0.2884, 0.05553],
      q4: [0.005225, 0.1506, 0.5749, 0.2446, 0.02466],
      q5: [0.005032, 0.1112, 0.5409, 0.3331, 0.009817],
    }),
    2024,
  ),
  BGR: list.of(
    grid(HOME_TENURES)({
      q1: [0.1356, 0.0158, 0.00805, 0.8199, 0.02061],
      q2: [0.1046, 0.02071, 0.007745, 0.8446, 0.02231],
      q3: [0.102, 0.02139, 0.01022, 0.8503, 0.01603],
      q4: [0.09145, 0.03195, 0.02254, 0.8447, 0.00934],
      q5: [0.09139, 0.04343, 0.0146, 0.8491, 0.001465],
    }),
    2024,
  ),
  CAN: list.of(
    grid(columns2)({
      q1: [0.5503, 0.1708, 0.2789],
      q2: [0.3899, 0.2884, 0.3218],
      q3: [0.2813, 0.4158, 0.303],
      q4: [0.1819, 0.5259, 0.2922],
      q5: [0.1119, 0.5589, 0.3293],
    }),
    2022,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
  CHE: list.of(
    grid(HOME_TENURES)({
      q1: [0.01132, 0.6073, 0.2372, 0.07448, 0.06969],
      q2: [0.005596, 0.6162, 0.2728, 0.04275, 0.06264],
      q3: [0.006279, 0.5898, 0.3044, 0.03731, 0.06223],
      q4: [0.005963, 0.5186, 0.4176, 0.03054, 0.02729],
      q5: [0.001328, 0.4634, 0.4729, 0.04367, 0.01875],
    }),
    2023,
  ),
  CHL: list.of(
    grid(columns)({
      q1: [0.2605, 0.1638, 0.04388, 0.5317],
      q2: [0.2015, 0.2237, 0.0629, 0.5119],
      q3: [0.166, 0.267, 0.09744, 0.4695],
      q4: [0.1273, 0.3166, 0.1409, 0.4153],
      q5: [0.06321, 0.3604, 0.2916, 0.2849],
    }),
    2022,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
  COL: list.of(
    grid(columns)({
      q1: [0.2548, 0.4374, 0.02537, 0.2824],
      q2: [0.2767, 0.3851, 0.02733, 0.3108],
      q3: [0.2476, 0.4149, 0.04294, 0.2946],
      q4: [0.2265, 0.4071, 0.05641, 0.31],
      q5: [0.1754, 0.3861, 0.08607, 0.3524],
    }),
    2024,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
  CRI: list.of(
    grid(columns)({
      q1: [0.1207, 0.1361, 0.0192, 0.724],
      q2: [0.1136, 0.2067, 0.04445, 0.6352],
      q3: [0.08383, 0.2033, 0.05249, 0.6604],
      q4: [0.05655, 0.2191, 0.07742, 0.6469],
      q5: [0.01903, 0.1837, 0.1496, 0.6477],
    }),
    2024,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
  CYP: list.of(
    grid(HOME_TENURES)({
      q1: [0.329, 0.1919, 0.05875, 0.4069, 0.01338],
      q2: [0.2057, 0.2365, 0.1318, 0.4152, 0.01087],
      q3: [0.1479, 0.1578, 0.1972, 0.4899, 0.007239],
      q4: [0.1218, 0.08791, 0.2005, 0.5856, 0.004197],
      q5: [0.09131, 0.1471, 0.2182, 0.5394, 0.004029],
    }),
    2024,
  ),
  CZE: list.of(
    grid(HOME_TENURES)({
      q1: [0.1136, 0.297, 0.0587, 0.5058, 0.02484],
      q2: [0.08816, 0.1794, 0.1122, 0.6153, 0.004978],
      q3: [0.06056, 0.1771, 0.166, 0.5943, 0.002064],
      q4: [0.03822, 0.1545, 0.2027, 0.5989, 0.005647],
      q5: [0.02415, 0.1625, 0.2525, 0.555, 0.005817],
    }),
    2024,
    {
      at: words(
        'HM1.3, sheet HM1.3.A4, Czechia, 2024, fifth ',
        { q1: '1', q2: '2', q3: '3', q4: '4', q5: '5' },
        ' of 5',
      ),
    },
  ),
  DEU: list.of(
    grid(HOME_TENURES)({
      q1: [0.05751, 0.6385, 0.05113, 0.1731, 0.07973],
      q2: [0.03946, 0.5806, 0.1112, 0.2334, 0.03536],
      q3: [0.03243, 0.5061, 0.1823, 0.2568, 0.02237],
      q4: [0.02334, 0.4451, 0.2513, 0.2687, 0.01153],
      q5: [0.01812, 0.361, 0.302, 0.313, 0.005964],
    }),
    2024,
  ),
  DNK: list.of(
    {
      q1: { own_mortgage: 0.2013, own_outright: 0.158, rent_market: 0.6407 },
      q2: { other: 0.005321, own_mortgage: 0.262, own_outright: 0.1201, rent_market: 0.6126 },
      q3: { other: 0.002917, own_mortgage: 0.4238, own_outright: 0.1264, rent_market: 0.4468 },
      q4: { other: 0.006839, own_mortgage: 0.5596, own_outright: 0.138, rent_market: 0.2956 },
      q5: { other: 0.000324, own_mortgage: 0.6529, own_outright: 0.1384, rent_market: 0.2084 },
    },
    2024,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
  ESP: list.of(
    grid(HOME_TENURES)({
      q1: [0.1049, 0.2245, 0.1501, 0.4599, 0.0607],
      q2: [0.07072, 0.2106, 0.2186, 0.4591, 0.04093],
      q3: [0.05549, 0.1595, 0.2752, 0.4866, 0.02323],
      q4: [0.04251, 0.1386, 0.2965, 0.5001, 0.02233],
      q5: [0.02556, 0.09828, 0.2995, 0.5587, 0.01802],
    }),
    2024,
  ),
  EST: list.of(
    grid(HOME_TENURES)({
      q1: [0.2328, 0.09044, 0.03839, 0.594, 0.04436],
      q2: [0.1181, 0.08048, 0.1235, 0.6283, 0.04963],
      q3: [0.07657, 0.09426, 0.212, 0.5802, 0.037],
      q4: [0.05971, 0.08263, 0.3145, 0.5146, 0.02856],
      q5: [0.03885, 0.09448, 0.4127, 0.433, 0.02089],
    }),
    2024,
  ),
  FIN: list.of(
    grid(HOME_TENURES)({
      q1: [0.01806, 0.4119, 0.07839, 0.2619, 0.2298],
      q2: [0.006846, 0.2753, 0.1953, 0.3698, 0.1527],
      q3: [0.006527, 0.1957, 0.3313, 0.3521, 0.1144],
      q4: [0.005582, 0.1656, 0.4549, 0.3047, 0.06934],
      q5: [0.004556, 0.07833, 0.5043, 0.3778, 0.03496],
    }),
    2024,
  ),
  FRA: list.of(
    grid(HOME_TENURES)({
      q1: [0.03019, 0.2573, 0.07603, 0.2415, 0.3949],
      q2: [0.02649, 0.2135, 0.1607, 0.3296, 0.2697],
      q3: [0.01882, 0.1867, 0.2737, 0.3674, 0.1534],
      q4: [0.01576, 0.1636, 0.3567, 0.3794, 0.08447],
      q5: [0.02032, 0.121, 0.3796, 0.4405, 0.03852],
    }),
    2024,
  ),
  GBR: list.of(
    grid(HOME_TENURES)({
      q1: [0.01165, 0.1318, 0.1561, 0.3892, 0.3112],
      q2: [0.00761, 0.1365, 0.203, 0.3708, 0.2821],
      q3: [0.007547, 0.1182, 0.2897, 0.4019, 0.1826],
      q4: [0.00993, 0.08416, 0.392, 0.4029, 0.111],
      q5: [0.007035, 0.06468, 0.4653, 0.4151, 0.04791],
    }),
    2022,
  ),
  GRC: list.of(
    grid(HOME_TENURES)({
      q1: [0.1048, 0.2316, 0.04711, 0.6011, 0.01543],
      q2: [0.06447, 0.2357, 0.04579, 0.6464, 0.007628],
      q3: [0.07958, 0.2522, 0.06258, 0.5972, 0.00847],
      q4: [0.06678, 0.246, 0.08757, 0.5918, 0.007828],
      q5: [0.041, 0.2116, 0.08686, 0.6512, 0.009319],
    }),
    2024,
  ),
  HRV: list.of(
    grid(HOME_TENURES)({
      q1: [0.0821, 0.01925, 0.01615, 0.8678, 0.01469],
      q2: [0.05787, 0.0133, 0.04037, 0.8743, 0.01415],
      q3: [0.0565, 0.03845, 0.0672, 0.8308, 0.00709],
      q4: [0.06085, 0.01146, 0.0992, 0.8172, 0.01132],
      q5: [0.05814, 0.01566, 0.1245, 0.791, 0.01073],
    }),
    2024,
  ),
  HUN: list.of(
    grid(HOME_TENURES)({
      q1: [0.09709, 0.05729, 0.05378, 0.7331, 0.05876],
      q2: [0.06497, 0.03792, 0.1012, 0.747, 0.04897],
      q3: [0.06104, 0.0418, 0.1267, 0.7352, 0.03528],
      q4: [0.03898, 0.05708, 0.1494, 0.7373, 0.01728],
      q5: [0.03849, 0.06755, 0.17, 0.707, 0.01699],
    }),
    2018,
  ),
  IRL: list.of(
    grid(HOME_TENURES)({
      q1: [0.03911, 0.1646, 0.09233, 0.429, 0.2749],
      q2: [0.02096, 0.1569, 0.2263, 0.4093, 0.1866],
      q3: [0.0133, 0.1847, 0.3239, 0.325, 0.1531],
      q4: [0.006652, 0.08697, 0.4459, 0.3736, 0.08685],
      q5: [0.004534, 0.06773, 0.4206, 0.4227, 0.08448],
    }),
    2024,
  ),
  ISL: list.of(
    grid(HOME_TENURES)({
      q1: [0.05585, 0.1708, 0.4317, 0.1942, 0.1475],
      q2: [0.01073, 0.1576, 0.5608, 0.19, 0.08086],
      q3: [0.01837, 0.1143, 0.648, 0.1819, 0.0375],
      q4: [0.01816, 0.0866, 0.746, 0.1327, 0.01659],
      q5: [0.01062, 0.08857, 0.6277, 0.2622, 0.011],
    }),
    2020,
  ),
  ITA: list.of(
    grid(HOME_TENURES)({
      q1: [0.1003, 0.2186, 0.04384, 0.6006, 0.03669],
      q2: [0.07771, 0.215, 0.0678, 0.6148, 0.0247],
      q3: [0.06063, 0.1706, 0.1129, 0.6351, 0.02078],
      q4: [0.0419, 0.1249, 0.1403, 0.6796, 0.01329],
      q5: [0.03344, 0.06501, 0.1495, 0.7453, 0.006737],
    }),
    2024,
  ),
  KOR: list.of(
    grid(columns3)({
      q1: [0.06744, 0.2919, 0.5442, 0.09644],
      q2: [0.03326, 0.3239, 0.5888, 0.054],
      q3: [0.02776, 0.3518, 0.5858, 0.03467],
      q4: [0.02192, 0.4007, 0.5496, 0.02776],
      q5: [0.01855, 0.3173, 0.6491, 0.01508],
    }),
    2023,
    {
      at: words(
        'HM1.3, sheet HM1.3.A4, Korea, 2023, fifth ',
        { q1: '1', q2: '2', q3: '3', q4: '4', q5: '5' },
        ' of 5',
      ),
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.own_outright q2.own_outright q3.own_outright q4.own_outright q5.own_outright':
          'poorest. Owners with a mortgage are in it too.',
        rest: 'poorest.',
      }),
    },
  ),
  LTU: list.of(
    grid(HOME_TENURES)({
      q1: [0.1248, 0.01213, 0.02433, 0.7999, 0.0389],
      q2: [0.06567, 0.03019, 0.05784, 0.8212, 0.02511],
      q3: [0.08129, 0.02509, 0.1138, 0.7699, 0.009999],
      q4: [0.06112, 0.03527, 0.1821, 0.7141, 0.007452],
      q5: [0.05485, 0.06304, 0.3025, 0.5761, 0.003516],
    }),
    2024,
  ),
  LUX: list.of(
    grid(HOME_TENURES)({
      q1: [0.02699, 0.4287, 0.1955, 0.218, 0.1307],
      q2: [0.01682, 0.3472, 0.3394, 0.2346, 0.06195],
      q3: [0.01502, 0.2547, 0.3472, 0.3409, 0.04214],
      q4: [0.01287, 0.2206, 0.4037, 0.3292, 0.03356],
      q5: [0.01439, 0.2316, 0.3404, 0.3692, 0.04438],
    }),
    2024,
  ),
  LVA: list.of(
    grid(HOME_TENURES)({
      q1: [0.1415, 0.05963, 0.01427, 0.7067, 0.0779],
      q2: [0.06982, 0.08506, 0.06454, 0.7292, 0.05136],
      q3: [0.05665, 0.07558, 0.093, 0.729, 0.04579],
      q4: [0.05232, 0.06505, 0.1881, 0.6662, 0.02837],
      q5: [0.02978, 0.05232, 0.2668, 0.6441, 0.006959],
    }),
    2024,
  ),
  MEX: list.of(
    grid(columns)({
      q1: [0.1943, 0.09297, 0.01821, 0.6945],
      q2: [0.1829, 0.1415, 0.04316, 0.6325],
      q3: [0.1725, 0.1556, 0.0751, 0.5969],
      q4: [0.1345, 0.1695, 0.1073, 0.5887],
      q5: [0.09284, 0.1876, 0.1401, 0.5794],
    }),
    2022,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
  MLT: list.of(
    grid(HOME_TENURES)({
      q1: [0.05438, 0.2762, 0.05648, 0.4929, 0.12],
      q2: [0.04839, 0.2295, 0.1167, 0.4919, 0.1136],
      q3: [0.03446, 0.2421, 0.2184, 0.4666, 0.03847],
      q4: [0.01049, 0.207, 0.3084, 0.4431, 0.03108],
      q5: [0.02343, 0.1655, 0.3319, 0.4783, 0.0008698],
    }),
    2024,
  ),
  NLD: list.of(
    grid(HOME_TENURES)({
      q1: [0.02941, 0.05465, 0.166, 0.1137, 0.6362],
      q2: [0.003585, 0.0544, 0.3423, 0.1078, 0.4918],
      q3: [0.001344, 0.07285, 0.55, 0.1125, 0.2633],
      q4: [0.001235, 0.09976, 0.7124, 0.09308, 0.09351],
      q5: [0.00003429, 0.05061, 0.7918, 0.1185, 0.03905],
    }),
    2024,
  ),
  NOR: list.of(
    grid(HOME_TENURES)({
      q1: [0.03119, 0.5424, 0.2468, 0.1568, 0.02274],
      q2: [0.02095, 0.2587, 0.4653, 0.2489, 0.006079],
      q3: [0.02117, 0.1485, 0.6326, 0.1959, 0.001827],
      q4: [0.006984, 0.09079, 0.6937, 0.2076, 0.0009669],
      q5: [0.006492, 0.04888, 0.7506, 0.1923, 0.001654],
    }),
    2024,
  ),
  POL: list.of(
    grid(HOME_TENURES)({
      q1: [0.1362, 0.05716, 0.04133, 0.7524, 0.0129],
      q2: [0.1, 0.05509, 0.07302, 0.7608, 0.01108],
      q3: [0.07644, 0.04768, 0.1295, 0.7342, 0.01216],
      q4: [0.05609, 0.0446, 0.125, 0.7672, 0.007124],
      q5: [0.05302, 0.05551, 0.1967, 0.6853, 0.009526],
    }),
    2024,
  ),
  PRT: list.of(
    grid(HOME_TENURES)({
      q1: [0.123, 0.1592, 0.1089, 0.526, 0.08291],
      q2: [0.1096, 0.1906, 0.2163, 0.4319, 0.05161],
      q3: [0.1036, 0.1678, 0.3126, 0.3857, 0.03023],
      q4: [0.06986, 0.1268, 0.3684, 0.4244, 0.01053],
      q5: [0.05121, 0.08008, 0.3572, 0.5053, 0.006248],
    }),
    2024,
  ),
  ROU: list.of(
    grid(HOME_TENURES)({
      q1: [0.04773, 0.01704, 0.0005737, 0.9248, 0.009822],
      q2: [0.03334, 0.02217, 0.001932, 0.9306, 0.01196],
      q3: [0.02871, 0.03098, 0.01559, 0.9093, 0.01538],
      q4: [0.01686, 0.04025, 0.01881, 0.9041, 0.01995],
      q5: [0.01492, 0.04389, 0.0245, 0.9083, 0.00844],
    }),
    2024,
  ),
  SVK: list.of(
    grid(HOME_TENURES)({
      q1: [0.0297, 0.06074, 0.1893, 0.6992, 0.02107],
      q2: [0.01929, 0.0567, 0.2106, 0.7001, 0.01329],
      q3: [0.01183, 0.02462, 0.235, 0.7156, 0.01296],
      q4: [0.00456, 0.02602, 0.2532, 0.7102, 0.006057],
      q5: [0.004258, 0.02477, 0.2803, 0.6892, 0.0015],
    }),
    2024,
    {
      at: words(
        'HM1.3, sheet HM1.3.A4, Slovak Republic, 2024, fifth ',
        { q1: '1', q2: '2', q3: '3', q4: '4', q5: '5' },
        ' of 5',
      ),
    },
  ),
  SVN: list.of(
    grid(HOME_TENURES)({
      q1: [0.1739, 0.1042, 0.04588, 0.6116, 0.06442],
      q2: [0.1541, 0.08758, 0.1085, 0.62, 0.02988],
      q3: [0.1746, 0.07165, 0.1611, 0.5543, 0.03835],
      q4: [0.146, 0.03974, 0.1987, 0.6018, 0.01372],
      q5: [0.1034, 0.02467, 0.1855, 0.6759, 0.01052],
    }),
    2024,
  ),
  SWE: list.of(
    grid(columns)({
      q1: [0.04212, 0.6261, 0.1311, 0.2007],
      q2: [0.02668, 0.4749, 0.305, 0.1934],
      q3: [0.02842, 0.365, 0.4468, 0.1599],
      q4: [0.02633, 0.223, 0.6015, 0.1491],
      q5: [0.01769, 0.1349, 0.6731, 0.1744],
    }),
    2024,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Homes of the towns are in it, as their rents are not reduced.',
        rest: 'poorest.',
      }),
    },
  ),
  TUR: list.of(
    grid(columns4)({
      q1: [0.1906, 0.3288, 0.4805],
      q2: [0.1864, 0.2896, 0.524],
      q3: [0.1661, 0.2763, 0.5576],
      q4: [0.1282, 0.2848, 0.587],
      q5: [0.1037, 0.2642, 0.6321],
    }),
    2020,
    {
      at: words(
        'HM1.3, sheet HM1.3.A4, Türkiye, 2020, fifth ',
        { q1: '1', q2: '2', q3: '3', q4: '4', q5: '5' },
        ' of 5',
      ),
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.own_outright q2.own_outright q3.own_outright q4.own_outright q5.own_outright':
          'poorest. Owners with a mortgage are in it too.',
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
  USA: list.of(
    grid(columns)({
      q1: [0.0337, 0.5166, 0.1797, 0.27],
      q2: [0.01869, 0.3867, 0.3055, 0.289],
      q3: [0.01276, 0.3091, 0.4172, 0.261],
      q4: [0.008415, 0.2391, 0.5151, 0.2373],
      q5: [0.005387, 0.1767, 0.5777, 0.2402],
    }),
    2023,
    {
      note: words('Share of the households in this fifth of income, the first being the ', {
        'q1.rent_market q2.rent_market q3.rent_market q4.rent_market q5.rent_market':
          'poorest. Tenants who pay a reduced rent are in it too, as this country does not tell them apart.',
        rest: 'poorest.',
      }),
    },
  ),
} satisfies ByCountry;
