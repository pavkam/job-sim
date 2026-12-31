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
    row(GROUPS)([0.402199, 0.083501, 0.218048, 0.155132, 0.062958, 0.002885, 0.035904, 0.039373]),
    2025,
  ),
  AGO: list.of(
    row(GROUPS)([0.15585, 0.058067, 0.108518, 0.309578, 0.178569, 0.016548, 0.136947, 0.035924]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 11.5% to 15.6%, what the poorest 47% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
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
    row(GROUPS)([0.136895, 0.091173, 0.141873, 0.162971, 0.133132, 0.034633, 0.186915, 0.112408]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 8.3% to 13.7%, what the poorest 26% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  AUS: list.of(
    row(GROUPS)([0.018565, 0.051871, 0.107721, 0.093031, 0.202586, 0.075642, 0.290879, 0.159706]),
    2025,
  ),
  AUT: list.of(
    row(GROUPS)([0.015296, 0.071503, 0.11626, 0.125051, 0.176246, 0.085738, 0.341491, 0.068415]),
    2025,
  ),
  AZE: list.of(
    row(GROUPS)([0.198555, 0.063183, 0.132666, 0.136426, 0.140291, 0.05557, 0.244694, 0.028616]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 7.2% to 19.9%, what the poorest 33% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  BDI: list.of(
    row(GROUPS)([0.626503, 0.03149, 0.070693, 0.104389, 0.099911, 0.01071, 0.036759, 0.019546]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 47.7% to 62.7%, what the poorest 85% of people spend in the country's own spending survey.",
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
    row(GROUPS)([0.255376, 0.135963, 0.104496, 0.31584, 0.076016, 0.027872, 0.039787, 0.04465]),
    2025,
  ),
  BFA: list.of(
    row(GROUPS)([0.274323, 0.091621, 0.09531, 0.253786, 0.106611, 0.016195, 0.114926, 0.047229]),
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
    row(GROUPS)([0.015506, 0.039867, 0.178606, 0.258464, 0.15694, 0.093116, 0.168463, 0.089038]),
    2025,
  ),
  BIH: list.of(
    row(GROUPS)([0.047505, 0.143486, 0.197752, 0.177142, 0.140952, 0.070712, 0.191956, 0.030496]),
    2025,
  ),
  BLR: list.of(
    row(GROUPS)([0.026366, 0.109116, 0.171459, 0.084692, 0.172155, 0.028085, 0.255704, 0.152423]),
    2025,
  ),
  BLZ: list.of(
    row(GROUPS)([0.07974, 0.061506, 0.128028, 0.165256, 0.172682, 0.063122, 0.201457, 0.128209]),
    2025,
  ),
  BOL: list.of(
    row(GROUPS)([0.097811, 0.168809, 0.21101, 0.237607, 0.117361, 0.034787, 0.105254, 0.027361]),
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
    row(GROUPS)([0.237826, 0.046428, 0.135921, 0.071681, 0.126048, 0.027624, 0.144984, 0.20949]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 13.8% to 23.8%, what the poorest 42% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  BWA: list.of(
    row(GROUPS)([0.048659, 0.044373, 0.084845, 0.097788, 0.25707, 0.030602, 0.251599, 0.185065]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 2.1% to 4.9%, what the poorest 24% of people spend in the country's own spending survey.",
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
    row(GROUPS)([0.009018, 0.058071, 0.079571, 0.088824, 0.183021, 0.115533, 0.353197, 0.112766]),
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
    row(GROUPS)([0.415328, 0.039798, 0.048332, 0.176491, 0.121981, 0.0117, 0.098357, 0.088012]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 14.3% to 41.5%, what the poorest 73% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  COG: list.of(
    row(GROUPS)([0.098408, 0.09775, 0.076766, 0.309704, 0.181293, 0.050599, 0.183242, 0.002238]),
    2025,
  ),
  COL: list.of(
    row(GROUPS)([0.090892, 0.081256, 0.142593, 0.212743, 0.120508, 0.058919, 0.201204, 0.091886]),
    2025,
  ),
  COM: list.of(
    row(GROUPS)([0.359609, 0.041861, 0.107098, 0.225002, 0.092934, 0.101987, 0.052813, 0.018696]),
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
    row(GROUPS)([0.012558, 0.061547, 0.09084, 0.119399, 0.204731, 0.063395, 0.312423, 0.135106]),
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
    row(GROUPS)([0.025531, 0.05489, 0.053142, 0.201328, 0.234251, 0.133266, 0.209108, 0.088484]),
    2025,
  ),
  DNK: list.of(
    row(GROUPS)([0.017727, 0.048494, 0.104565, 0.108586, 0.220338, 0.074079, 0.381483, 0.044728]),
    2025,
  ),
  DOM: list.of(
    row(GROUPS)([0.044995, 0.085595, 0.174228, 0.245442, 0.151314, 0.076039, 0.146776, 0.075611]),
    2025,
  ),
  DZA: list.of(
    row(GROUPS)([0.043935, 0.09997, 0.14329, 0.179097, 0.22985, 0.067349, 0.157176, 0.079333]),
    2025,
  ),
  ECU: list.of(
    row(GROUPS)([0.119154, 0.089726, 0.181804, 0.265385, 0.132114, 0.04299, 0.140647, 0.028179]),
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
    row(GROUPS)([0.451549, 0.04613, 0.129688, 0.183931, 0.068307, 0.012696, 0.084827, 0.022872]),
    2025,
  ),
  FIN: list.of(
    row(GROUPS)([0.021699, 0.069875, 0.109754, 0.110037, 0.20375, 0.04328, 0.38298, 0.058625]),
    2025,
  ),
  FJI: list.of(
    row(GROUPS)([0.158436, 0.047263, 0.154872, 0.199651, 0.099663, 0.070631, 0.171902, 0.097583]),
    2025,
  ),
  FRA: list.of(
    row(GROUPS)([0.019894, 0.070848, 0.09749, 0.101764, 0.18043, 0.069781, 0.367127, 0.092666]),
    2025,
  ),
  GAB: list.of(
    row(GROUPS)([0.064789, 0.078647, 0.134479, 0.272398, 0.189776, 0.066459, 0.094257, 0.099196]),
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
    row(GROUPS)([0.226004, 0.181433, 0.13852, 0.233448, 0.084235, 0.020854, 0.061377, 0.054129]),
    2025,
  ),
  GIN: list.of(
    row(GROUPS)([0.264334, 0.066917, 0.069935, 0.481974, 0.067665, 0.015334, 0.024482, 0.00936]),
    2025,
  ),
  GMB: list.of(
    row(GROUPS)([0.232786, 0.0741, 0.171495, 0.311232, 0.090158, 0.010423, 0.053709, 0.056097]),
    2025,
  ),
  GNB: list.of(
    row(GROUPS)([0.518377, 0.055983, 0.077951, 0.194994, 0.091309, 0.028228, 0.022582, 0.010576]),
    2025,
  ),
  GRC: list.of(
    row(GROUPS)([0.041285, 0.063608, 0.137497, 0.22646, 0.162241, 0.1169, 0.208472, 0.043537]),
    2025,
  ),
  GTM: list.of(
    row(GROUPS)([0.114841, 0.150962, 0.158641, 0.264152, 0.124998, 0.065813, 0.104412, 0.016182]),
    2025,
  ),
  GUM: list.of(
    row(GROUPS)([0.003029, 0.068522, 0.165332, 0.138005, 0.141411, 0.117026, 0.259868, 0.106807]),
    2025,
  ),
  GUY: list.of(
    row(GROUPS)([0.081756, 0.095787, 0.273846, 0.184795, 0.15873, 0.067724, 0.094299, 0.043064]),
    2025,
  ),
  HKG: list.of(
    row(GROUPS)([0.001449, 0.036714, 0.113291, 0.157335, 0.157389, 0.098843, 0.262431, 0.172547]),
    2025,
  ),
  HND: list.of(
    row(GROUPS)([0.142264, 0.129855, 0.156961, 0.258486, 0.110836, 0.045307, 0.114312, 0.041979]),
    2025,
  ),
  HRV: list.of(
    row(GROUPS)([0.022085, 0.087739, 0.108526, 0.125959, 0.167144, 0.089383, 0.308678, 0.090486]),
    2025,
  ),
  HTI: list.of(
    row(GROUPS)([0.186315, 0.085264, 0.110699, 0.309448, 0.146855, 0.022022, 0.125423, 0.013974]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 18.5% to 18.6%, what the poorest 44% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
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
    row(GROUPS)([0.015037, 0.059974, 0.089274, 0.104303, 0.20119, 0.076898, 0.35376, 0.099564]),
    2025,
  ),
  IRN: list.of(
    row(GROUPS)([0.092247, 0.143154, 0.238072, 0.143854, 0.109219, 0.035627, 0.170082, 0.067745]),
    2025,
  ),
  IRQ: list.of(
    row(GROUPS)([0.035178, 0.055174, 0.264674, 0.134216, 0.286149, 0.019896, 0.185261, 0.019453]),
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
    row(GROUPS)([0.098949, 0.041168, 0.108741, 0.151467, 0.155905, 0.087321, 0.171449, 0.185001]),
    2025,
  ),
  JOR: list.of(
    row(GROUPS)([0.028053, 0.073153, 0.153991, 0.305874, 0.216107, 0.040329, 0.178834, 0.003659]),
    2025,
  ),
  JPN: list.of(
    row(GROUPS)([0.007661, 0.121419, 0.100082, 0.174225, 0.147426, 0.212825, 0.209173, 0.02719]),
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
    row(GROUPS)([0.083938, 0.098519, 0.263193, 0.164701, 0.177177, 0.024953, 0.135916, 0.051602]),
    2025,
  ),
  KHM: list.of(
    row(GROUPS)([0.198112, 0.21604, 0.152185, 0.2263, 0.071858, 0.037925, 0.074564, 0.023016]),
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
    row(GROUPS)([0.442411, 0.049813, 0.179538, 0.154626, 0.039303, 0.006611, 0.114295, 0.013402]),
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
    row(GROUPS)([0.022496, 0.098234, 0.167526, 0.122202, 0.166214, 0.064412, 0.181862, 0.177054]),
    2025,
  ),
  LCA: list.of(
    row(GROUPS)([0.018467, 0.069139, 0.114919, 0.220778, 0.151906, 0.073388, 0.181548, 0.169853]),
    2025,
  ),
  LKA: list.of(
    row(GROUPS)([0.096832, 0.12482, 0.182283, 0.147168, 0.135669, 0.041529, 0.163976, 0.107723]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 9.1% to 9.7%, what the poorest 24% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  LSO: list.of(
    row(GROUPS)([0.167217, 0.138691, 0.126519, 0.206639, 0.174424, 0.015818, 0.114557, 0.056134]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 9.3% to 16.7%, what the poorest 45% of people spend in the country's own spending survey.",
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
    row(GROUPS)([0.008187, 0.014468, 0.045742, 0.079285, 0.146805, 0.054578, 0.596263, 0.054672]),
    2025,
  ),
  LVA: list.of(
    row(GROUPS)([0.032694, 0.084872, 0.155287, 0.10409, 0.140751, 0.050449, 0.310738, 0.121118]),
    2025,
  ),
  MAC: list.of(
    row(GROUPS)([0.006116, 0.038228, 0.110585, 0.152327, 0.103905, 0.268862, 0.168197, 0.151781]),
    2025,
  ),
  MAR: list.of(
    row(GROUPS)([0.13457, 0.160646, 0.179452, 0.23857, 0.125439, 0.035669, 0.090786, 0.034867]),
    2025,
  ),
  MDA: list.of(
    row(GROUPS)([0.3394, 0.077055, 0.116834, 0.100281, 0.098461, 0.022748, 0.14431, 0.100912]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 11.2% to 33.9%, what the poorest 52% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  MDG: list.of(
    row(GROUPS)([0.436536, 0.021171, 0.161659, 0.196679, 0.078489, 0.045936, 0.036876, 0.022655]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 34.9% to 43.7%, what the poorest 70% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  MDV: list.of(
    row(GROUPS)([0.001761, 0.033259, 0.161757, 0.144631, 0.143441, 0.072602, 0.29233, 0.150218]),
    2025,
  ),
  MEX: list.of(
    row(GROUPS)([0.04248, 0.13383, 0.18395, 0.253776, 0.099385, 0.069612, 0.160601, 0.056367]),
    2025,
  ),
  MKD: list.of(
    row(GROUPS)([0.065271, 0.116885, 0.119951, 0.139977, 0.167095, 0.061414, 0.273814, 0.055594]),
    2025,
  ),
  MLI: list.of(
    row(GROUPS)([0.497486, 0.051617, 0.036799, 0.261353, 0.071226, 0.036949, 0.039668, 0.004901]),
    2025,
  ),
  MLT: list.of(
    row(GROUPS)([0.004816, 0.068102, 0.10777, 0.129561, 0.16171, 0.086911, 0.303263, 0.137866]),
    2025,
  ),
  MMR: list.of(
    row(GROUPS)([0.246549, 0.114015, 0.214296, 0.276615, 0.059481, 0.054276, 0.031884, 0.002883]),
    2025,
  ),
  MNE: list.of(
    row(GROUPS)([0.028078, 0.05312, 0.121155, 0.164345, 0.136602, 0.090504, 0.304895, 0.1013]),
    2025,
  ),
  MNG: list.of(
    row(GROUPS)([0.101618, 0.085962, 0.242006, 0.137713, 0.123029, 0.026148, 0.160337, 0.123186]),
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
    row(GROUPS)([0.378727, 0.08127, 0.091458, 0.180887, 0.152893, 0.012706, 0.065966, 0.036092]),
    2025,
  ),
  MRT: list.of(
    row(GROUPS)([0.199128, 0.103705, 0.148412, 0.211586, 0.105764, 0.082388, 0.089533, 0.059485]),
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
    row(GROUPS)([0.072163, 0.067707, 0.111528, 0.172901, 0.159962, 0.060279, 0.181433, 0.174026]),
    2025,
  ),
  NCL: list.of(
    row(GROUPS)([0.02214, 0.04752, 0.139579, 0.115482, 0.154202, 0.058735, 0.372768, 0.089572]),
    2025,
  ),
  NER: list.of(
    row(GROUPS)([0.354188, 0.056099, 0.115938, 0.353, 0.062251, 0.02367, 0.025622, 0.009233]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 33.6% to 35.4%, what the poorest 58% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  NGA: list.of(
    row(GROUPS)([0.238103, 0.153603, 0.115975, 0.355297, 0.063332, 0.011924, 0.047373, 0.014393]),
    2025,
  ),
  NIC: list.of(
    row(GROUPS)([0.163913, 0.082295, 0.211211, 0.251469, 0.113078, 0.033879, 0.111504, 0.032652]),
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
    row(GROUPS)([0.074728, 0.055071, 0.092819, 0.077168, 0.152979, 0.083246, 0.235631, 0.228359]),
    2025,
  ),
  OMN: list.of(
    row(GROUPS)([0.034003, 0.016017, 0.100861, 0.242425, 0.17731, 0.023756, 0.2611, 0.144528]),
    2025,
  ),
  PAK: list.of(
    row(GROUPS)([0.206186, 0.137146, 0.210467, 0.218363, 0.103469, 0.018347, 0.071593, 0.034429]),
    2025,
  ),
  PAN: list.of(
    row(GROUPS)([0.041689, 0.087466, 0.191319, 0.149502, 0.244109, 0.063363, 0.152387, 0.070165]),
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
    row(GROUPS)([0.213931, 0.056464, 0.080372, 0.308736, 0.183719, 0.026397, 0.082376, 0.048005]),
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
    row(GROUPS)([0.028137, 0.06846, 0.168313, 0.138595, 0.146019, 0.074395, 0.288078, 0.088003]),
    2025,
  ),
  QAT: list.of(
    row(GROUPS)([0.005348, 0.122095, 0.184958, 0.109895, 0.130441, 0.106482, 0.26469, 0.076092]),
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
    row(GROUPS)([0.285606, 0.07589, 0.179792, 0.186645, 0.113707, 0.020808, 0.090984, 0.046568]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 22.1% to 28.6%, what the poorest 55% of people spend in the country's own spending survey.",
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
    row(GROUPS)([0.25771, 0.05328, 0.191748, 0.401534, 0.060437, 0.003057, 0.025249, 0.006985]),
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
    row(GROUPS)([0.302749, 0.046673, 0.080444, 0.252583, 0.156313, 0.023414, 0.108863, 0.028962]),
    2025,
  ),
  SLE: list.of(
    row(GROUPS)([0.34975, 0.065151, 0.114814, 0.344137, 0.061343, 0.008638, 0.022874, 0.033293]),
    2025,
  ),
  SLV: list.of(
    row(GROUPS)([0.049832, 0.120067, 0.16902, 0.294559, 0.124681, 0.075648, 0.129345, 0.036847]),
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
    row(GROUPS)([0.084954, 0.10535, 0.143106, 0.236348, 0.213619, 0.04503, 0.08395, 0.087644]),
    2025,
  ),
  TCD: list.of(
    row(GROUPS)([0.386105, 0.056784, 0.090396, 0.299483, 0.075964, 0.037944, 0.040403, 0.012922]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 35.2% to 38.6%, what the poorest 65% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  TGO: list.of(
    row(GROUPS)([0.210477, 0.123795, 0.123778, 0.329165, 0.099043, 0.029842, 0.060453, 0.023447]),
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
    row(GROUPS)([0.07383, 0.057879, 0.342293, 0.120693, 0.159712, 0.013789, 0.14931, 0.082494]),
    2025,
  ),
  TKM: list.of(
    row(GROUPS)([0.115566, 0.090467, 0.161726, 0.118177, 0.121825, 0.056573, 0.212964, 0.122701]),
    2025,
  ),
  TLS: list.of(
    row(GROUPS)([0.22225, 0.038772, 0.111579, 0.252092, 0.21086, 0.006663, 0.15672, 0.001064]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 17.8% to 22.2%, what the poorest 39% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
  TON: list.of(
    row(GROUPS)([0.270212, 0.183314, 0.142351, 0.120782, 0.081339, 0.029709, 0.111349, 0.060943]),
    2025,
  ),
  TTO: list.of(
    row(GROUPS)([0.010213, 0.079019, 0.184626, 0.17453, 0.111574, 0.105347, 0.181922, 0.152768]),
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
    row(GROUPS)([0.005275, 0.061776, 0.217825, 0.108122, 0.152921, 0.121815, 0.287729, 0.044538]),
    2025,
  ),
  TZA: list.of(
    row(GROUPS)([0.339509, 0.029748, 0.161029, 0.189407, 0.17935, 0.007826, 0.072865, 0.020265]),
    2025,
  ),
  UGA: list.of(
    row(GROUPS)([0.366445, 0.057849, 0.099275, 0.184402, 0.144621, 0.008598, 0.071123, 0.067688]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 29.1% to 36.6%, what the poorest 64% of people spend in the country's own spending survey.",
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
    row(GROUPS)([0.150901, 0.116188, 0.194475, 0.115171, 0.134475, 0.077512, 0.112794, 0.098485]),
    2025,
  ),
  VCT: list.of(
    row(GROUPS)([0.041098, 0.079915, 0.146005, 0.162698, 0.144104, 0.096142, 0.171482, 0.158556]),
    2025,
  ),
  VEN: list.of(
    row(GROUPS)([0.044161, 0.097993, 0.246266, 0.2913, 0.111905, 0.071742, 0.065173, 0.071461]),
    2025,
  ),
  VNM: list.of(
    row(GROUPS)([0.145556, 0.218736, 0.190671, 0.211929, 0.067598, 0.031855, 0.112231, 0.021423]),
    2025,
  ),
  VUT: list.of(
    row(GROUPS)([0.344353, 0.068704, 0.12259, 0.199539, 0.103856, 0.016426, 0.095149, 0.049383]),
    2025,
  ),
  WSM: list.of(
    row(GROUPS)([0.128496, 0.077669, 0.127555, 0.136721, 0.168957, 0.048618, 0.178985, 0.132999]),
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
    row(GROUPS)([0.224459, 0.091387, 0.098735, 0.182244, 0.175736, 0.026503, 0.088601, 0.112334]),
    2025,
    {
      note: words(
        'Share of all household spending made by workers of this group, assuming they spend like households of equal ',
        {
          farming:
            "income. Lifted from 12.2% to 22.4%, what the poorest 57% of people spend in the country's own spending survey.",
          rest: 'income.',
        },
      ),
    },
  ),
} satisfies ByCountry;
