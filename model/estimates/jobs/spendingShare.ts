/** Share of household spending made by this group. */
import { GROUPS } from '../../kit/names';
import { noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const list = guesses(
  'share',
  from.teamLabourGroups,
  'pay_share_by_group x spending share of the income band at the group pay level (income_share_by_band, consumption_share_by_band)',
  { error: noneKnown, note: note.consumptionShareByGroup, method: method.consumptionShareByGroup },
);

export const spendingShare = {
  AFG: list.of(
    row(GROUPS)([0.426, 0.080176, 0.209367, 0.148956, 0.060451, 0.002771, 0.034475, 0.037805]),
    2025,
  ),
  AGO: list.of(
    row(GROUPS)([0.270108, 0.050208, 0.093829, 0.267675, 0.154399, 0.014308, 0.118411, 0.031061]),
    2025,
  ),
  ALB: list.of(
    row(GROUPS)([0.193508, 0.078018, 0.128163, 0.161718, 0.159085, 0.024183, 0.162979, 0.092345]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 17.9% to 19.4%, what the poorest 37% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  ARE: list.of(
    row(GROUPS)([0.005876, 0.038916, 0.122482, 0.131619, 0.080225, 0.05721, 0.314834, 0.248837]),
    2025,
  ),
  ARG: list.of(
    row(GROUPS)([0.048953, 0.097881, 0.131677, 0.182764, 0.137353, 0.127209, 0.163376, 0.110787]),
    2025,
  ),
  ARM: list.of(
    row(GROUPS)([0.136895, 0.091173, 0.141872, 0.162971, 0.133132, 0.034633, 0.186915, 0.112408]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 8.7% to 13.7%, what the poorest 26% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  AUS: list.of(
    row(GROUPS)([0.018587, 0.051781, 0.107604, 0.092869, 0.202236, 0.075511, 0.291322, 0.16009]),
    2025,
  ),
  AUT: list.of(
    row(GROUPS)([0.015296, 0.071503, 0.11626, 0.125051, 0.176246, 0.085738, 0.341491, 0.068415]),
    2025,
  ),
  AZE: list.of(
    row(GROUPS)([0.198555, 0.063183, 0.132666, 0.136426, 0.140291, 0.05557, 0.244693, 0.028616]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 7.0% to 19.9%, what the poorest 33% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  BDI: list.of(
    row(GROUPS)([0.626503, 0.031489, 0.070692, 0.104389, 0.099911, 0.01071, 0.036758, 0.019547]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 46.5% to 62.7%, what the poorest 85% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  BEL: list.of(
    row(GROUPS)([0.011833, 0.054772, 0.101443, 0.114548, 0.206565, 0.102621, 0.323243, 0.084976]),
    2025,
  ),
  BEN: list.of(
    row(GROUPS)([0.286272, 0.130322, 0.10016, 0.302735, 0.072862, 0.026716, 0.038136, 0.042797]),
    2025,
  ),
  BFA: list.of(
    row(GROUPS)([0.279883, 0.090919, 0.094579, 0.251841, 0.105794, 0.016071, 0.114045, 0.046867]),
    2025,
  ),
  BGD: list.of(
    row(GROUPS)([0.262678, 0.126602, 0.21503, 0.182086, 0.078088, 0.019126, 0.074047, 0.042342]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 15.0% to 26.3%, what the poorest 46% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  BGR: list.of(
    row(GROUPS)([0.021356, 0.111251, 0.151052, 0.138724, 0.16511, 0.062297, 0.266995, 0.083215]),
    2025,
  ),
  BHR: list.of(
    row(GROUPS)([0.004295, 0.106803, 0.184528, 0.132237, 0.09263, 0.036988, 0.165483, 0.277037]),
    2025,
  ),
  BHS: list.of(
    row(GROUPS)([0.016239, 0.039838, 0.178473, 0.258271, 0.156823, 0.093047, 0.168337, 0.088972]),
    2025,
  ),
  BIH: list.of(
    row(GROUPS)([0.047017, 0.14356, 0.197853, 0.177233, 0.141024, 0.070748, 0.192054, 0.030512]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 4.7% to 4.7%, what the poorest 13% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  BLR: list.of(
    row(GROUPS)([0.026366, 0.109116, 0.171459, 0.084692, 0.172155, 0.028085, 0.255704, 0.152423]),
    2025,
  ),
  BLZ: list.of(
    row(GROUPS)([0.076434, 0.061727, 0.128488, 0.16585, 0.173302, 0.063349, 0.202181, 0.128669]),
    2025,
  ),
  BOL: list.of(
    row(GROUPS)([0.10126, 0.168165, 0.210203, 0.236699, 0.116913, 0.034654, 0.104851, 0.027256]),
    2025,
  ),
  BRA: list.of(
    row(GROUPS)([0.045336, 0.084492, 0.142419, 0.185987, 0.186542, 0.074198, 0.206607, 0.074418]),
    2025,
  ),
  BRB: list.of(
    row(GROUPS)([0.025541, 0.039608, 0.124279, 0.166406, 0.125902, 0.109178, 0.212238, 0.196849]),
    2025,
  ),
  BRN: list.of(
    row(GROUPS)([0.013945, 0.049598, 0.10434, 0.131952, 0.206646, 0.085506, 0.233296, 0.174717]),
    2025,
  ),
  BTN: list.of(
    row(GROUPS)([0.237826, 0.046427, 0.135921, 0.071681, 0.126047, 0.027624, 0.144984, 0.20949]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 15.7% to 23.8%, what the poorest 42% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  BWA: list.of(
    row(GROUPS)([0.048659, 0.044373, 0.084845, 0.097788, 0.25707, 0.030602, 0.251598, 0.185065]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 2.2% to 4.9%, what the poorest 24% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  CAN: list.of(
    row(GROUPS)([0.008315, 0.05309, 0.113986, 0.10837, 0.184152, 0.109414, 0.307386, 0.115286]),
    2025,
  ),
  CHE: list.of(
    row(GROUPS)([0.009305, 0.058054, 0.079548, 0.088797, 0.182969, 0.1155, 0.353094, 0.112733]),
    2025,
  ),
  CHL: list.of(
    row(GROUPS)([0.048069, 0.077667, 0.15271, 0.204734, 0.15766, 0.048957, 0.239672, 0.070531]),
    2025,
  ),
  CHN: list.of(
    row(GROUPS)([0.084905, 0.105142, 0.288541, 0.20818, 0.105871, 0.053641, 0.103091, 0.050628]),
    2025,
  ),
  CIV: list.of(
    row(GROUPS)([0.219192, 0.098376, 0.078023, 0.362467, 0.094023, 0.053485, 0.086257, 0.008178]),
    2025,
  ),
  CMR: list.of(
    row(GROUPS)([0.231615, 0.053989, 0.073756, 0.074631, 0.088335, 0.029615, 0.072553, 0.375505]),
    2025,
  ),
  COD: list.of(
    row(GROUPS)([0.415328, 0.039798, 0.048332, 0.176491, 0.121981, 0.0117, 0.098358, 0.088011]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 19.6% to 41.5%, what the poorest 73% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  COG: list.of(
    row(GROUPS)([0.101813, 0.097381, 0.076476, 0.308534, 0.180608, 0.050408, 0.18255, 0.002229]),
    2025,
  ),
  COL: list.of(
    row(GROUPS)([0.090892, 0.081256, 0.142593, 0.212743, 0.120508, 0.058919, 0.201204, 0.091886]),
    2025,
  ),
  COM: list.of(
    row(GROUPS)([0.368024, 0.041311, 0.10569, 0.222045, 0.091713, 0.100647, 0.052119, 0.01845]),
    2025,
  ),
  CPV: list.of(
    row(GROUPS)([0.053535, 0.083667, 0.157596, 0.193437, 0.167125, 0.109012, 0.134244, 0.101384]),
    2025,
  ),
  CRI: list.of(
    row(GROUPS)([0.038057, 0.082151, 0.153496, 0.169074, 0.183726, 0.07626, 0.256651, 0.040585]),
    2025,
  ),
  CUB: list.of(
    row(GROUPS)([0.031431, 0.060371, 0.089104, 0.117117, 0.200818, 0.062183, 0.306452, 0.132523]),
    2025,
  ),
  CYP: list.of(
    row(GROUPS)([0.015381, 0.037342, 0.122758, 0.16697, 0.162131, 0.081423, 0.342295, 0.071701]),
    2025,
  ),
  CZE: list.of(
    row(GROUPS)([0.011157, 0.138527, 0.151546, 0.084923, 0.16319, 0.06881, 0.316326, 0.06552]),
    2025,
  ),
  DEU: list.of(
    row(GROUPS)([0.013387, 0.089384, 0.08817, 0.099429, 0.200252, 0.116597, 0.331916, 0.060865]),
    2025,
  ),
  DJI: list.of(
    row(GROUPS)([0.025469, 0.054894, 0.053146, 0.201341, 0.234266, 0.133275, 0.209121, 0.08849]),
    2025,
  ),
  DNK: list.of(
    row(GROUPS)([0.017727, 0.048494, 0.104565, 0.108586, 0.220338, 0.074079, 0.381483, 0.044728]),
    2025,
  ),
  DOM: list.of(
    row(GROUPS)([0.046362, 0.085473, 0.173978, 0.24509, 0.151098, 0.07593, 0.146566, 0.075502]),
    2025,
  ),
  DZA: list.of(
    row(GROUPS)([0.043935, 0.09997, 0.14329, 0.179097, 0.22985, 0.067349, 0.157176, 0.079333]),
    2025,
  ),
  ECU: list.of(
    row(GROUPS)([0.121975, 0.089439, 0.181222, 0.264535, 0.13169, 0.042852, 0.140197, 0.028089]),
    2025,
  ),
  EGY: list.of(
    row(GROUPS)([0.104446, 0.109832, 0.276306, 0.172656, 0.109821, 0.051247, 0.124572, 0.051121]),
    2025,
  ),
  ESP: list.of(
    row(GROUPS)([0.026023, 0.068967, 0.139792, 0.166189, 0.185606, 0.099093, 0.251221, 0.06311]),
    2025,
  ),
  EST: list.of(
    row(GROUPS)([0.012681, 0.099889, 0.144823, 0.096388, 0.157164, 0.062073, 0.338071, 0.088912]),
    2025,
  ),
  ETH: list.of(
    row(GROUPS)([0.485901, 0.043241, 0.121565, 0.17241, 0.064029, 0.011901, 0.079514, 0.02144]),
    2025,
  ),
  FIN: list.of(
    row(GROUPS)([0.021699, 0.069875, 0.109754, 0.110037, 0.20375, 0.04328, 0.38298, 0.058625]),
    2025,
  ),
  FJI: list.of(
    row(GROUPS)([0.150634, 0.047701, 0.156308, 0.201502, 0.100587, 0.071286, 0.173495, 0.098487]),
    2025,
  ),
  FRA: list.of(
    row(GROUPS)([0.019894, 0.070848, 0.09749, 0.101764, 0.18043, 0.069781, 0.367127, 0.092666]),
    2025,
  ),
  GAB: list.of(
    row(GROUPS)([0.064457, 0.078675, 0.134526, 0.272495, 0.189843, 0.066482, 0.094291, 0.099231]),
    2025,
  ),
  GBR: list.of(
    row(GROUPS)([0.0177, 0.034889, 0.087413, 0.079771, 0.194163, 0.074518, 0.313048, 0.198498]),
    2025,
  ),
  GEO: list.of(
    row(GROUPS)([0.147343, 0.066991, 0.156878, 0.117836, 0.179172, 0.045631, 0.163082, 0.123067]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 7.4% to 14.7%, what the poorest 33% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  GHA: list.of(
    row(GROUPS)([0.23581, 0.179135, 0.136765, 0.230491, 0.083167, 0.020589, 0.060599, 0.053444]),
    2025,
  ),
  GIN: list.of(
    row(GROUPS)([0.272808, 0.066146, 0.06913, 0.476422, 0.066885, 0.015157, 0.0242, 0.009252]),
    2025,
  ),
  GMB: list.of(
    row(GROUPS)([0.242008, 0.07321, 0.169434, 0.307491, 0.089074, 0.010298, 0.053063, 0.055423]),
    2025,
  ),
  GNB: list.of(
    row(GROUPS)([0.581615, 0.048633, 0.067716, 0.169391, 0.07932, 0.024522, 0.019617, 0.009187]),
    2025,
  ),
  GRC: list.of(
    row(GROUPS)([0.041285, 0.063608, 0.137497, 0.22646, 0.162241, 0.1169, 0.208472, 0.043537]),
    2025,
  ),
  GTM: list.of(
    row(GROUPS)([0.118826, 0.150282, 0.157927, 0.262963, 0.124435, 0.065516, 0.103942, 0.016109]),
    2025,
  ),
  GUM: list.of(
    row(GROUPS)([0.003033, 0.068449, 0.165147, 0.137836, 0.14122, 0.116901, 0.260346, 0.107069]),
    2025,
  ),
  GUY: list.of(
    row(GROUPS)([0.088072, 0.095127, 0.271963, 0.183524, 0.157638, 0.067258, 0.09365, 0.042768]),
    2025,
  ),
  HKG: list.of(
    row(GROUPS)([0.001449, 0.036714, 0.113291, 0.157335, 0.157389, 0.098843, 0.262431, 0.172547]),
    2025,
  ),
  HND: list.of(
    row(GROUPS)([0.130117, 0.131694, 0.159183, 0.262147, 0.112406, 0.045949, 0.115932, 0.042573]),
    2025,
  ),
  HRV: list.of(
    row(GROUPS)([0.022085, 0.087739, 0.108526, 0.125959, 0.167144, 0.089383, 0.308678, 0.090486]),
    2025,
  ),
  HTI: list.of(
    row(GROUPS)([0.198124, 0.084027, 0.109093, 0.304958, 0.144723, 0.021702, 0.123603, 0.013771]),
    2025,
  ),
  HUN: list.of(
    row(GROUPS)([0.025809, 0.130439, 0.132586, 0.10995, 0.14703, 0.06504, 0.32285, 0.066295]),
    2025,
  ),
  IDN: list.of(
    row(GROUPS)([0.137867, 0.126735, 0.156688, 0.274015, 0.105718, 0.063097, 0.064948, 0.070933]),
    2025,
  ),
  IND: list.of(
    row(GROUPS)([0.270965, 0.091732, 0.181304, 0.133668, 0.098327, 0.035374, 0.09953, 0.0891]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 20.3% to 27.1%, what the poorest 41% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  IRL: list.of(
    row(GROUPS)([0.013216, 0.060086, 0.089438, 0.104495, 0.201562, 0.077041, 0.354415, 0.099748]),
    2025,
  ),
  IRN: list.of(
    row(GROUPS)([0.092247, 0.143154, 0.238072, 0.143854, 0.109219, 0.035627, 0.170082, 0.067745]),
    2025,
  ),
  IRQ: list.of(
    row(GROUPS)([0.038885, 0.054962, 0.263657, 0.1337, 0.28505, 0.019819, 0.18455, 0.019378]),
    2025,
  ),
  ISL: list.of(
    row(GROUPS)([0.0244, 0.049102, 0.112462, 0.111773, 0.236005, 0.029636, 0.285021, 0.1516]),
    2025,
  ),
  ISR: list.of(
    row(GROUPS)([0.00684, 0.056319, 0.083116, 0.118356, 0.210391, 0.054478, 0.383118, 0.087382]),
    2025,
  ),
  ITA: list.of(
    row(GROUPS)([0.027007, 0.102897, 0.115984, 0.144362, 0.15733, 0.119708, 0.256195, 0.076516]),
    2025,
  ),
  JAM: list.of(
    row(GROUPS)([0.086422, 0.04174, 0.110252, 0.153572, 0.158073, 0.088535, 0.173833, 0.187573]),
    2025,
  ),
  JOR: list.of(
    row(GROUPS)([0.028053, 0.073153, 0.153991, 0.305874, 0.216107, 0.040329, 0.178834, 0.003659]),
    2025,
  ),
  JPN: list.of(
    row(GROUPS)([0.007729, 0.124401, 0.099157, 0.165716, 0.129575, 0.230889, 0.209655, 0.032878]),
    2025,
  ),
  KAZ: list.of(
    row(GROUPS)([0.04827, 0.094612, 0.15833, 0.144863, 0.148129, 0.042414, 0.232297, 0.131086]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 4.1% to 4.8%, what the poorest 11% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  KEN: list.of(
    row(GROUPS)([0.247989, 0.020611, 0.064705, 0.102923, 0.0643, 0.015481, 0.126878, 0.357113]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 16.9% to 24.8%, what the poorest 50% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  KGZ: list.of(
    row(GROUPS)([0.080676, 0.09887, 0.26413, 0.165288, 0.177808, 0.025041, 0.1364, 0.051786]),
    2025,
  ),
  KHM: list.of(
    row(GROUPS)([0.211933, 0.212316, 0.149562, 0.2224, 0.070619, 0.037272, 0.073279, 0.022619]),
    2025,
  ),
  KOR: list.of(
    row(GROUPS)([0.028389, 0.063616, 0.161204, 0.088307, 0.149197, 0.141447, 0.336007, 0.031832]),
    2025,
  ),
  KWT: list.of(
    row(GROUPS)([0.00745, 0.106363, 0.220502, 0.149181, 0.11265, 0.037401, 0.234439, 0.132014]),
    2025,
  ),
  LAO: list.of(
    row(GROUPS)([0.50439, 0.044276, 0.159581, 0.137438, 0.034935, 0.005877, 0.101591, 0.011912]),
    2025,
  ),
  LBN: list.of(
    row(GROUPS)([0.021186, 0.071622, 0.151025, 0.196119, 0.18491, 0.047303, 0.170262, 0.157573]),
    2025,
  ),
  LBR: list.of(
    row(GROUPS)([0.191842, 0.044483, 0.092741, 0.359445, 0.130204, 0.011777, 0.070214, 0.099293]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 15.8% to 19.2%, what the poorest 41% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  LBY: list.of(
    row(GROUPS)([0.03823, 0.096653, 0.16483, 0.120235, 0.163539, 0.063375, 0.178934, 0.174204]),
    2025,
  ),
  LCA: list.of(
    row(GROUPS)([0.017399, 0.069215, 0.115044, 0.221018, 0.152071, 0.073468, 0.181746, 0.170038]),
    2025,
  ),
  LKA: list.of(
    row(GROUPS)([0.096832, 0.12482, 0.182283, 0.147168, 0.13567, 0.041529, 0.163975, 0.107723]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 8.9% to 9.7%, what the poorest 24% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  LSO: list.of(
    row(GROUPS)([0.167217, 0.13869, 0.126519, 0.206639, 0.174424, 0.015818, 0.114558, 0.056134]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 9.1% to 16.7%, what the poorest 45% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  LTU: list.of(
    row(GROUPS)([0.021789, 0.08541, 0.138472, 0.099647, 0.144695, 0.043521, 0.353416, 0.11305]),
    2025,
  ),
  LUX: list.of(
    row(GROUPS)([0.008038, 0.01447, 0.045749, 0.079298, 0.146826, 0.054586, 0.596352, 0.054681]),
    2025,
  ),
  LVA: list.of(
    row(GROUPS)([0.032694, 0.084872, 0.155287, 0.10409, 0.140751, 0.050449, 0.310738, 0.121118]),
    2025,
  ),
  MAC: list.of(
    row(GROUPS)([0.006125, 0.03819, 0.110474, 0.152154, 0.103774, 0.268596, 0.168521, 0.152167]),
    2025,
  ),
  MAR: list.of(
    row(GROUPS)([0.13457, 0.160646, 0.179452, 0.23857, 0.125439, 0.035669, 0.090786, 0.034867]),
    2025,
  ),
  MDA: list.of(
    row(GROUPS)([0.3394, 0.077055, 0.116833, 0.100281, 0.098461, 0.022748, 0.144311, 0.100911]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 10.8% to 33.9%, what the poorest 52% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  MDG: list.of(
    row(GROUPS)([0.436536, 0.021172, 0.161659, 0.196679, 0.078489, 0.045935, 0.036875, 0.022655]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 36.6% to 43.7%, what the poorest 70% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  MDV: list.of(
    row(GROUPS)([0.001561, 0.033266, 0.161788, 0.144661, 0.14347, 0.072616, 0.292389, 0.150249]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 0.1% to 0.2%, what the poorest 0% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  MEX: list.of(
    row(GROUPS)([0.043361, 0.133707, 0.183781, 0.253542, 0.099293, 0.069548, 0.160453, 0.056315]),
    2025,
  ),
  MKD: list.of(
    row(GROUPS)([0.065271, 0.116885, 0.119951, 0.139977, 0.167095, 0.061414, 0.273814, 0.055594]),
    2025,
  ),
  MLI: list.of(
    row(GROUPS)([0.485112, 0.052888, 0.037705, 0.267788, 0.07298, 0.037859, 0.040645, 0.005022]),
    2025,
  ),
  MLT: list.of(
    row(GROUPS)([0.004816, 0.068102, 0.10777, 0.129561, 0.16171, 0.086911, 0.303263, 0.137866]),
    2025,
  ),
  MMR: list.of(
    row(GROUPS)([0.244793, 0.11428, 0.214796, 0.27726, 0.05962, 0.054403, 0.031958, 0.00289]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 23.5% to 24.5%, what the poorest 43% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  MNE: list.of(
    row(GROUPS)([0.028078, 0.05312, 0.121155, 0.164345, 0.136602, 0.090504, 0.304895, 0.1013]),
    2025,
  ),
  MNG: list.of(
    row(GROUPS)([0.101618, 0.085962, 0.242006, 0.137713, 0.123029, 0.026149, 0.160337, 0.123186]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 9.4% to 10.2%, what the poorest 23% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  MOZ: list.of(
    row(GROUPS)([0.379448, 0.081176, 0.091352, 0.180678, 0.152715, 0.012692, 0.06589, 0.03605]),
    2025,
  ),
  MRT: list.of(
    row(GROUPS)([0.216198, 0.101495, 0.145248, 0.207076, 0.10351, 0.080632, 0.087624, 0.058217]),
    2025,
  ),
  MUS: list.of(
    row(GROUPS)([0.032365, 0.056034, 0.134756, 0.164008, 0.149461, 0.081582, 0.25088, 0.130913]),
    2025,
  ),
  MWI: list.of(
    row(GROUPS)([0.159336, 0.047683, 0.105063, 0.167173, 0.060265, 0.012225, 0.078826, 0.36943]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 15.6% to 15.9%, what the poorest 37% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  MYS: list.of(
    row(GROUPS)([0.059389, 0.075639, 0.131461, 0.176841, 0.154657, 0.083, 0.211355, 0.107658]),
    2025,
  ),
  NAM: list.of(
    row(GROUPS)([0.072909, 0.067653, 0.111439, 0.172762, 0.159833, 0.060231, 0.181287, 0.173887]),
    2025,
  ),
  NCL: list.of(
    row(GROUPS)([0.022163, 0.047456, 0.139381, 0.115306, 0.153943, 0.058656, 0.37333, 0.089765]),
    2025,
  ),
  NER: list.of(
    row(GROUPS)([0.357322, 0.055827, 0.115375, 0.351287, 0.061949, 0.023554, 0.025498, 0.009188]),
    2025,
  ),
  NGA: list.of(
    row(GROUPS)([0.274196, 0.146327, 0.110481, 0.338466, 0.060332, 0.011359, 0.045129, 0.013711]),
    2025,
  ),
  NIC: list.of(
    row(GROUPS)([0.161801, 0.082503, 0.211745, 0.252104, 0.113363, 0.033965, 0.111785, 0.032735]),
    2025,
  ),
  NLD: list.of(
    row(GROUPS)([0.010807, 0.0336, 0.074518, 0.10018, 0.180457, 0.064258, 0.446836, 0.089344]),
    2025,
  ),
  NOR: list.of(
    row(GROUPS)([0.014752, 0.0493, 0.097342, 0.099106, 0.246079, 0.050893, 0.344364, 0.098164]),
    2025,
  ),
  NPL: list.of(
    row(GROUPS)([0.084378, 0.124483, 0.2513, 0.192363, 0.111006, 0.031811, 0.067988, 0.13667]),
    2025,
  ),
  NZL: list.of(
    row(GROUPS)([0.074749, 0.054927, 0.092694, 0.076967, 0.153032, 0.08314, 0.235783, 0.228707]),
    2025,
  ),
  OMN: list.of(
    row(GROUPS)([0.034003, 0.016017, 0.100861, 0.242425, 0.17731, 0.023756, 0.2611, 0.144528]),
    2025,
  ),
  PAK: list.of(
    row(GROUPS)([0.251886, 0.12925, 0.198351, 0.205792, 0.097512, 0.01729, 0.067471, 0.032447]),
    2025,
  ),
  PAN: list.of(
    row(GROUPS)([0.044211, 0.087236, 0.190815, 0.149107, 0.243467, 0.063197, 0.151986, 0.069981]),
    2025,
  ),
  PER: list.of(
    row(GROUPS)([0.080174, 0.080189, 0.1903, 0.209644, 0.144223, 0.074036, 0.192554, 0.028879]),
    2025,
  ),
  PHL: list.of(
    row(GROUPS)([0.094183, 0.054219, 0.197215, 0.24261, 0.12982, 0.102388, 0.092772, 0.086793]),
    2025,
  ),
  PNG: list.of(
    row(GROUPS)([0.229513, 0.055345, 0.078779, 0.302616, 0.180077, 0.025874, 0.080743, 0.047053]),
    2025,
  ),
  POL: list.of(
    row(GROUPS)([0.03238, 0.109135, 0.137089, 0.09392, 0.144039, 0.073963, 0.323978, 0.085496]),
    2025,
  ),
  PRI: list.of(
    row(GROUPS)([0.008123, 0.064899, 0.114061, 0.154758, 0.191609, 0.141757, 0.223332, 0.10146]),
    2025,
  ),
  PRT: list.of(
    row(GROUPS)([0.019262, 0.096864, 0.11612, 0.141505, 0.18958, 0.087125, 0.283038, 0.066506]),
    2025,
  ),
  PRY: list.of(
    row(GROUPS)([0.100537, 0.097322, 0.157439, 0.228276, 0.126581, 0.053007, 0.154794, 0.082044]),
    2025,
  ),
  PSE: list.of(
    row(GROUPS)([0.045067, 0.156728, 0.304938, 0.183365, 0.127955, 0.015284, 0.103626, 0.063037]),
    2025,
  ),
  PYF: list.of(
    row(GROUPS)([0.028171, 0.068381, 0.168118, 0.138413, 0.145809, 0.07431, 0.288583, 0.088213]),
    2025,
  ),
  QAT: list.of(
    row(GROUPS)([0.005834, 0.122036, 0.184866, 0.109841, 0.130377, 0.10643, 0.264561, 0.076055]),
    2025,
  ),
  ROU: list.of(
    row(GROUPS)([0.028848, 0.154978, 0.222703, 0.143678, 0.139812, 0.054949, 0.221565, 0.033466]),
    2025,
  ),
  RUS: list.of(
    row(GROUPS)([0.019762, 0.110145, 0.177359, 0.10069, 0.177419, 0.029774, 0.318005, 0.066846]),
    2025,
  ),
  RWA: list.of(
    row(GROUPS)([0.285606, 0.07589, 0.179792, 0.186645, 0.113707, 0.020808, 0.090983, 0.046568]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 23.3% to 28.6%, what the poorest 55% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  SAU: list.of(
    row(GROUPS)([0.013646, 0.066401, 0.143667, 0.150706, 0.17713, 0.060967, 0.300041, 0.087442]),
    2025,
  ),
  SDN: list.of(
    row(GROUPS)([0.230445, 0.055237, 0.198791, 0.416282, 0.062657, 0.003169, 0.026177, 0.007242]),
    2025,
  ),
  SEN: list.of(
    row(GROUPS)([0.168295, 0.159471, 0.173786, 0.136245, 0.154607, 0.09696, 0.093821, 0.016814]),
    2025,
  ),
  SGP: list.of(
    row(GROUPS)([0.000768, 0.012272, 0.058883, 0.095284, 0.09566, 0.060983, 0.430319, 0.245831]),
    2025,
  ),
  SLB: list.of(
    row(GROUPS)([0.325629, 0.045141, 0.077804, 0.244295, 0.151184, 0.022645, 0.10529, 0.028011]),
    2025,
  ),
  SLE: list.of(
    row(GROUPS)([0.386389, 0.06148, 0.108344, 0.324746, 0.057887, 0.008151, 0.021586, 0.031417]),
    2025,
  ),
  SLV: list.of(
    row(GROUPS)([0.048691, 0.120211, 0.169223, 0.294913, 0.124831, 0.075739, 0.1295, 0.036891]),
    2025,
  ),
  SOM: list.of(
    row(GROUPS)([0.060425, 0.035129, 0.268315, 0.07209, 0.185591, 0.019369, 0.140076, 0.219004]),
    2025,
  ),
  SRB: list.of(
    row(GROUPS)([0.06068, 0.134023, 0.116094, 0.122751, 0.159425, 0.073378, 0.266791, 0.066856]),
    2025,
  ),
  STP: list.of(
    row(GROUPS)([0.146048, 0.07324, 0.136192, 0.241406, 0.210522, 0.022224, 0.162369, 0.007998]),
    2025,
  ),
  SUR: list.of(
    row(GROUPS)([0.067467, 0.033952, 0.117345, 0.189865, 0.23271, 0.119534, 0.177804, 0.061323]),
    2025,
  ),
  SVK: list.of(
    row(GROUPS)([0.007282, 0.128367, 0.122598, 0.123911, 0.161295, 0.08774, 0.293719, 0.075088]),
    2025,
  ),
  SVN: list.of(
    row(GROUPS)([0.018062, 0.130178, 0.133033, 0.11316, 0.163688, 0.077903, 0.318914, 0.045061]),
    2025,
  ),
  SWE: list.of(
    row(GROUPS)([0.011926, 0.049106, 0.088817, 0.071768, 0.220743, 0.046698, 0.428583, 0.082358]),
    2025,
  ),
  SWZ: list.of(
    row(GROUPS)([0.085965, 0.105233, 0.142948, 0.236087, 0.213383, 0.04498, 0.083857, 0.087547]),
    2025,
  ),
  TCD: list.of(
    row(GROUPS)([0.386105, 0.056785, 0.090396, 0.299483, 0.075965, 0.037943, 0.040403, 0.012922]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 35.3% to 38.6%, what the poorest 65% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  TGO: list.of(
    row(GROUPS)([0.204825, 0.124681, 0.124664, 0.331521, 0.099752, 0.030056, 0.060886, 0.023615]),
    2025,
  ),
  THA: list.of(
    row(GROUPS)([0.12662, 0.12861, 0.146603, 0.231157, 0.096202, 0.060225, 0.134606, 0.075976]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 8.6% to 12.7%, what the poorest 29% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  TJK: list.of(
    row(GROUPS)([0.073014, 0.05793, 0.342594, 0.1208, 0.159853, 0.013802, 0.149441, 0.082567]),
    2025,
  ),
  TKM: list.of(
    row(GROUPS)([0.114769, 0.090549, 0.161871, 0.118284, 0.121935, 0.056624, 0.213156, 0.122812]),
    2025,
  ),
  TLS: list.of(
    row(GROUPS)([0.22225, 0.038772, 0.111579, 0.252091, 0.21086, 0.006664, 0.15672, 0.001064]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 17.6% to 22.2%, what the poorest 39% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  TON: list.of(
    row(GROUPS)([0.260307, 0.185802, 0.144283, 0.122422, 0.082443, 0.030113, 0.11286, 0.061771]),
    2025,
  ),
  TTO: list.of(
    row(GROUPS)([0.011404, 0.078924, 0.184404, 0.17432, 0.11144, 0.10522, 0.181704, 0.152584]),
    2025,
  ),
  TUN: list.of(
    row(GROUPS)([0.089139, 0.150224, 0.187298, 0.154532, 0.185064, 0.046982, 0.110704, 0.076057]),
    2025,
  ),
  TUR: list.of(
    row(GROUPS)([0.075747, 0.109215, 0.147018, 0.171815, 0.1621, 0.07408, 0.170014, 0.090011]),
    2025,
  ),
  TWN: list.of(
    row(GROUPS)([0.005443, 0.056779, 0.202439, 0.113104, 0.165541, 0.116542, 0.293633, 0.046517]),
    2025,
  ),
  TZA: list.of(
    row(GROUPS)([0.347508, 0.029388, 0.159079, 0.187113, 0.177178, 0.007731, 0.071983, 0.02002]),
    2025,
  ),
  UGA: list.of(
    row(GROUPS)([0.366445, 0.05785, 0.099275, 0.184401, 0.144621, 0.008599, 0.071122, 0.067688]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 30.1% to 36.6%, what the poorest 64% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  UKR: list.of(
    row(GROUPS)([0.072762, 0.115009, 0.157925, 0.099786, 0.146104, 0.024114, 0.239102, 0.145198]),
    2025,
  ),
  URY: list.of(
    row(GROUPS)([0.073855, 0.085605, 0.16518, 0.195761, 0.169525, 0.100138, 0.163226, 0.046709]),
    2025,
  ),
  USA: list.of(
    row(GROUPS)([0.009692, 0.051346, 0.132379, 0.11121, 0.189268, 0.07324, 0.300463, 0.132401]),
    2025,
  ),
  UZB: list.of(
    row(GROUPS)([0.160182, 0.114918, 0.192349, 0.113912, 0.133005, 0.076665, 0.111561, 0.097408]),
    2025,
  ),
  VCT: list.of(
    row(GROUPS)([0.037423, 0.080221, 0.146565, 0.163322, 0.144656, 0.096511, 0.172139, 0.159163]),
    2025,
  ),
  VEN: list.of(
    row(GROUPS)([0.046676, 0.097735, 0.245619, 0.290533, 0.11161, 0.071553, 0.065001, 0.071273]),
    2025,
  ),
  VNM: list.of(
    row(GROUPS)([0.148476, 0.217989, 0.190019, 0.211205, 0.067367, 0.031746, 0.111848, 0.02135]),
    2025,
  ),
  VUT: list.of(
    row(GROUPS)([0.357053, 0.067374, 0.120216, 0.195674, 0.101844, 0.016108, 0.093306, 0.048426]),
    2025,
  ),
  WSM: list.of(
    row(GROUPS)([0.144593, 0.076234, 0.125199, 0.134196, 0.165837, 0.04772, 0.175679, 0.130542]),
    2025,
  ),
  YEM: list.of(
    row(GROUPS)([0.192368, 0.076166, 0.165772, 0.26581, 0.131333, 0.083643, 0.082017, 0.002891]),
    2025,
  ),
  ZAF: list.of(
    row(GROUPS)([0.017538, 0.081673, 0.179521, 0.155361, 0.145951, 0.090761, 0.158096, 0.171098]),
    2025,
  ),
  ZMB: list.of(
    row(GROUPS)([0.228067, 0.052507, 0.120534, 0.26636, 0.178297, 0.026562, 0.096402, 0.031271]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 3.3% to 22.8%, what the poorest 60% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  ZWE: list.of(
    row(GROUPS)([0.224459, 0.091387, 0.098735, 0.182245, 0.175737, 0.026503, 0.088601, 0.112333]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 10.3% to 22.4%, what the poorest 57% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
} satisfies ByCountry;
