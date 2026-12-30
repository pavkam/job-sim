/** Share of all workers in this labour group. */
import { GROUPS } from '../../kit/names';
import { noneKnown, words } from '../../kit/number';
import { guesses } from '../../kit/series';
import { row } from '../../kit/table';
import * as method from '../../methods';
import * as note from '../../notes';
import * as from from '../../sources';
import type { ByCountry } from '../../kit/estimate';

const listWorkSurveys = guesses(
  'share',
  from.workSurveys,
  'EMP_TEMP_SEX_OC2_NB_A (survey BA:453, {year}) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
  {
    error: noneKnown,
    note: "Major groups from the ILO model; split inside them from this country's own survey of {year}.",
    method: method.groupSplitOwn,
  },
);
const listIloModel = guesses(
  'share',
  from.iloModel,
  'EMP_2EMP_SEX_OCU_NB_A and EMP_2EMP_SEX_ECO_NB_A; split by cluster medians of EMP_TEMP_SEX_OC2_NB_A',
  { error: noneKnown, note: note.employmentByGroup6, method: method.groupSplitCluster },
);

export const groups = {
  USA: listWorkSurveys.of(
    row(GROUPS)([0.012535, 0.053115, 0.150559, 0.141048, 0.178887, 0.082726, 0.264152, 0.116979]),
    2025,
    {
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (1%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  AFG: listWorkSurveys.of(
    row(GROUPS)([0.520259, 0.081682, 0.1909, 0.120265, 0.042955, 0.001523, 0.024182, 0.018233]),
    2021,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:15715, 2021) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  AGO: listWorkSurveys.of(
    row(GROUPS)([0.474462, 0.043725, 0.082921, 0.265241, 0.074794, 0.008602, 0.039283, 0.010974]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13951, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  ALB: listWorkSurveys.of(
    row(GROUPS)([0.367662, 0.078596, 0.133459, 0.162167, 0.103967, 0.017071, 0.096459, 0.04062]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:480, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  ARE: listWorkSurveys.of(
    row(GROUPS)([0.020425, 0.071226, 0.220425, 0.237305, 0.068052, 0.058529, 0.229298, 0.094739]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:716, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (2%) differs from the ILO model's agriculture-sector share (1%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  ARG: listIloModel.of(
    row(GROUPS)([0.062987, 0.10644, 0.15055, 0.247523, 0.131334, 0.115783, 0.139435, 0.045946]),
    2025,
    { note: note.employmentByGroup5 },
  ),
  ARM: listIloModel.of(
    row(GROUPS)([0.263685, 0.076906, 0.130681, 0.161585, 0.112892, 0.034342, 0.157158, 0.06275]),
    2025,
    { note: note.employmentByGroup9 },
  ),
  AUS: listWorkSurveys.of(
    row(GROUPS)([0.024424, 0.057389, 0.131945, 0.130641, 0.196569, 0.084861, 0.259344, 0.114827]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:518, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (2%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  AUT: listWorkSurveys.of(
    row(GROUPS)([0.030192, 0.071923, 0.125043, 0.166404, 0.161128, 0.094099, 0.29627, 0.054941]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:103, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  AZE: listIloModel.of(
    row(GROUPS)([0.333683, 0.055057, 0.126396, 0.153043, 0.107697, 0.049017, 0.161912, 0.013195]),
    2025,
    { note: note.employmentByGroup9 },
  ),
  BDI: listWorkSurveys.of(
    row(GROUPS)([0.850628, 0.011661, 0.0375, 0.066873, 0.021368, 0.001954, 0.007187, 0.002829]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:7040, 2020) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2020.",
    },
  ),
  BEL: listWorkSurveys.of(
    row(GROUPS)([0.013996, 0.056049, 0.110807, 0.14641, 0.19683, 0.104099, 0.29055, 0.08126]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2257, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (1%) differs from the ILO model's agriculture-sector share (1%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  BEN: listWorkSurveys.of(
    row(GROUPS)([0.42505, 0.11212, 0.079748, 0.317567, 0.0323, 0.010353, 0.01616, 0.006701]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:426, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup2,
    },
  ),
  BFA: listWorkSurveys.of(
    row(GROUPS)([0.401823, 0.118182, 0.090309, 0.270001, 0.045136, 0.010757, 0.04515, 0.018642]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:904, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (40%) differs from the ILO model's agriculture-sector share (52%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  BGD: listWorkSurveys.of(
    row(GROUPS)([0.460386, 0.101315, 0.180956, 0.152182, 0.043666, 0.009924, 0.038352, 0.013219]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:673, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  BGR: listWorkSurveys.of(
    row(GROUPS)([0.03008, 0.117479, 0.170964, 0.159637, 0.144539, 0.062216, 0.237773, 0.077312]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2258, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (3%) differs from the ILO model's agriculture-sector share (5%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  BHR: listIloModel.of(
    row(GROUPS)([0.008741, 0.167016, 0.293399, 0.177244, 0.07786, 0.033234, 0.123331, 0.119176]),
    2025,
    { note: note.employmentByGroup8 },
  ),
  BHS: listWorkSurveys.of(
    row(GROUPS)([0.038244, 0.04005, 0.181248, 0.261482, 0.157483, 0.093526, 0.150865, 0.077102]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:17, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (4%) differs from the ILO model's agriculture-sector share (1%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  BIH: listWorkSurveys.of(
    row(GROUPS)([0.127936, 0.133356, 0.18692, 0.176946, 0.124108, 0.062961, 0.162268, 0.025505]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:493, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  BLR: listWorkSurveys.of(
    row(GROUPS)([0.038939, 0.121863, 0.209366, 0.121768, 0.169381, 0.031751, 0.216853, 0.090079]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13362, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (4%) differs from the ILO model's agriculture-sector share (10%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  BLZ: listWorkSurveys.of(
    row(GROUPS)([0.150079, 0.069256, 0.169972, 0.251711, 0.143264, 0.063594, 0.109069, 0.043056]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:934, 2016) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2016.",
    },
  ),
  BOL: listWorkSurveys.of(
    row(GROUPS)([0.221098, 0.145537, 0.175596, 0.27221, 0.076529, 0.028958, 0.069005, 0.011067]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:74, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  BRA: listWorkSurveys.of(
    row(GROUPS)([0.06747, 0.098877, 0.180403, 0.264729, 0.133047, 0.085091, 0.133678, 0.036706]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:6355, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  BRB: listWorkSurveys.of(
    row(GROUPS)([0.043744, 0.051424, 0.181781, 0.271567, 0.081466, 0.114205, 0.14966, 0.106152]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:338, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (4%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  BRN: listWorkSurveys.of(
    row(GROUPS)([0.021887, 0.065213, 0.155618, 0.195069, 0.171839, 0.104644, 0.198447, 0.087282]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:8230, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (2%) differs from the ILO model's agriculture-sector share (1%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  BTN: listWorkSurveys.of(
    row(GROUPS)([0.418246, 0.047856, 0.144288, 0.074814, 0.079668, 0.026541, 0.092128, 0.116459]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:625, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  BWA: listWorkSurveys.of(
    row(GROUPS)([0.240877, 0.053881, 0.172802, 0.20726, 0.1415, 0.037395, 0.089851, 0.056435]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:15710, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (24%) differs from the ILO model's agriculture-sector share (21%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  CAN: listIloModel.of(
    row(GROUPS)([0.011233, 0.060797, 0.136968, 0.146654, 0.182972, 0.114251, 0.262644, 0.084481]),
    2025,
    {
      note: 'major 2: median of 8 surveyed countries (income+region). major 3: median of 8 surveyed countries (income+region). major 5: median of 8 surveyed countries (income+region). major 7: median of 8 surveyed countries (income+region). major 8: median of 8 surveyed countries (income+region). major 96: farming = 1.034 x agriculture employment (median of 8, income+region); rest split services/trades by median',
    },
  ),
  CHE: listWorkSurveys.of(
    row(GROUPS)([0.025264, 0.061198, 0.08905, 0.127161, 0.17427, 0.118092, 0.315217, 0.089748]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:253, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (3%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  CHL: listWorkSurveys.of(
    row(GROUPS)([0.065262, 0.08099, 0.162379, 0.243225, 0.13789, 0.050899, 0.210977, 0.048378]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:138, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup2,
    },
  ),
  CHN: listIloModel.of(
    row(GROUPS)([0.217199, 0.093955, 0.282622, 0.21343, 0.065921, 0.044396, 0.062355, 0.020122]),
    2025,
    {
      note: 'major 2: median of 11 surveyed countries (income+region). major 3: median of 11 surveyed countries (income+region). major 5: median of 11 surveyed countries (income+region). major 7: median of 11 surveyed countries (income+region). major 8: median of 11 surveyed countries (income+region). major 96: farming = 1.002 x agriculture employment (median of 11, income+region); rest split services/trades by median',
    },
  ),
  CIV: listWorkSurveys.of(
    row(GROUPS)([0.426863, 0.072674, 0.065863, 0.33601, 0.04286, 0.025279, 0.028604, 0.001847]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14098, 2017) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2017.",
    },
  ),
  CMR: listIloModel.of(
    row(GROUPS)([0.419321, 0.074056, 0.089428, 0.09915, 0.058424, 0.026229, 0.048909, 0.184484]),
    2025,
    {
      note: words(
        'major 2: median of 16 surveyed countries (income+region). major 3: median of 16 surveyed countries (income+region). major 5: median of 16 surveyed countries (income+region). major 7: median of 16 surveyed countries (income+region). major 8: median of 16 surveyed countries (income+region). major 96: farming = 0.996 x agriculture employment (median of 16, income+region); rest split services/trades by ',
        {
          executive:
            'median High because ISCO major group 1 includes owner-managers of small shops, farms and firms in this country.',
          rest: 'median',
        },
      ),
    },
  ),
  COD: listWorkSurveys.of(
    row(GROUPS)([0.734102, 0.018349, 0.027366, 0.104855, 0.042076, 0.004383, 0.041972, 0.026897]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:7091, 2020) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2020. The farming share (73%) differs from the ILO model's agriculture-sector share (59%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2020.',
        },
      ),
    },
  ),
  COG: listIloModel.of(
    row(GROUPS)([0.327759, 0.078856, 0.066588, 0.30606, 0.105861, 0.031925, 0.082129, 0.000821]),
    2025,
  ),
  COL: listWorkSurveys.of(
    row(GROUPS)([0.129934, 0.093235, 0.171338, 0.260498, 0.093864, 0.059874, 0.133919, 0.057337]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:358, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  COM: listIloModel.of(
    row(GROUPS)([0.336036, 0.045282, 0.116779, 0.280766, 0.084857, 0.07698, 0.049312, 0.009988]),
    2025,
  ),
  CPV: listIloModel.of(
    row(GROUPS)([0.101047, 0.098437, 0.215396, 0.284518, 0.134134, 0.054401, 0.079966, 0.032101]),
    2025,
    {
      note: 'major 2: median of 3 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 3 surveyed countries (income+region). major 7: median of 3 surveyed countries (income+region). major 8: median of 3 surveyed countries (income+region). major 96: farming = 1.100 x agriculture employment (median of 3, income+region); rest split services/trades by median',
    },
  ),
  CRI: listWorkSurveys.of(
    row(GROUPS)([0.084448, 0.092249, 0.198832, 0.228198, 0.129751, 0.080049, 0.171801, 0.014672]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:12883, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (8%) differs from the ILO model's agriculture-sector share (11%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  CUB: listIloModel.of(
    row(GROUPS)([0.154689, 0.069372, 0.10955, 0.161716, 0.163138, 0.064172, 0.218202, 0.059161]),
    2025,
    { note: note.employmentByGroup5 },
  ),
  CYP: listWorkSurveys.of(
    row(GROUPS)([0.026115, 0.039478, 0.1386, 0.2269, 0.136685, 0.095944, 0.291353, 0.044925]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:36, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (3%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  CZE: listWorkSurveys.of(
    row(GROUPS)([0.016078, 0.140634, 0.165128, 0.121151, 0.155591, 0.071068, 0.27854, 0.05181]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:149, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (2%) differs from the ILO model's agriculture-sector share (3%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  DEU: listWorkSurveys.of(
    row(GROUPS)([0.016618, 0.094306, 0.103935, 0.143539, 0.185355, 0.124382, 0.287309, 0.044556]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2242, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (2%) differs from the ILO model's agriculture-sector share (1%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  DJI: listIloModel.of(
    row(GROUPS)([0.095303, 0.059048, 0.062792, 0.266452, 0.171512, 0.144548, 0.153677, 0.046667]),
    2025,
  ),
  DNK: listWorkSurveys.of(
    row(GROUPS)([0.020333, 0.049251, 0.116404, 0.148966, 0.220144, 0.076591, 0.33599, 0.032322]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2487, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (2%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  DOM: listWorkSurveys.of(
    row(GROUPS)([0.067399, 0.092332, 0.201413, 0.320327, 0.106961, 0.087263, 0.096285, 0.028019]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13413, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  DZA: listIloModel.of(
    row(GROUPS)([0.096353, 0.112697, 0.186194, 0.256909, 0.161475, 0.073449, 0.087742, 0.025181]),
    2025,
    {
      note: 'major 2: median of 3 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 3 surveyed countries (income+region). major 7: median of 3 surveyed countries (income+region). major 8: median of 3 surveyed countries (income+region). major 96: farming = 1.100 x agriculture employment (median of 3, income+region); rest split services/trades by median',
    },
  ),
  ECU: listWorkSurveys.of(
    row(GROUPS)([0.325672, 0.078828, 0.163588, 0.245141, 0.07454, 0.028912, 0.073541, 0.009777]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:19, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  EGY: listWorkSurveys.of(
    row(GROUPS)([0.172686, 0.097138, 0.248904, 0.187989, 0.100085, 0.046922, 0.109689, 0.036587]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:582, 2023) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2023.",
    },
  ),
  ESP: listWorkSurveys.of(
    row(GROUPS)([0.03446, 0.0715, 0.153513, 0.209489, 0.173017, 0.098482, 0.216954, 0.042586]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2244, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  EST: listWorkSurveys.of(
    row(GROUPS)([0.018477, 0.109926, 0.176673, 0.132281, 0.13671, 0.067054, 0.284608, 0.074271]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:42, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (2%) differs from the ILO model's agriculture-sector share (3%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  ETH: listWorkSurveys.of(
    row(GROUPS)([0.626618, 0.027297, 0.113092, 0.17209, 0.02418, 0.006126, 0.024747, 0.005849]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1126, 2021) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup,
    },
  ),
  FIN: listWorkSurveys.of(
    row(GROUPS)([0.029729, 0.076195, 0.1264, 0.143396, 0.200801, 0.049041, 0.338013, 0.036426]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2486, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  FJI: listWorkSurveys.of(
    row(GROUPS)([0.266032, 0.049749, 0.167425, 0.220643, 0.065218, 0.062932, 0.114757, 0.053244]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1135, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  FRA: listWorkSurveys.of(
    row(GROUPS)([0.030187, 0.074326, 0.111893, 0.127831, 0.177265, 0.079009, 0.323957, 0.075533]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:148, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (3%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  GAB: listWorkSurveys.of(
    row(GROUPS)([0.148226, 0.079993, 0.157663, 0.352551, 0.12029, 0.065393, 0.047475, 0.028408]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:583, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  GBR: listWorkSurveys.of(
    row(GROUPS)([0.020924, 0.036064, 0.104819, 0.109463, 0.197239, 0.088633, 0.279973, 0.162884]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:666, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (2%) differs from the ILO model's agriculture-sector share (1%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          executive:
            '2025. High because ISCO major group 1 includes owner-managers of small shops, farms and firms in this country.',
          rest: '2025.',
        },
      ),
    },
  ),
  GEO: listWorkSurveys.of(
    row(GROUPS)([0.327926, 0.053633, 0.144914, 0.12852, 0.140411, 0.03712, 0.120024, 0.047452]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13950, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  GHA: listWorkSurveys.of(
    row(GROUPS)([0.387172, 0.131667, 0.102951, 0.262847, 0.050919, 0.015404, 0.028478, 0.020561]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1163, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  GIN: listWorkSurveys.of(
    row(GROUPS)([0.397101, 0.086042, 0.079783, 0.345113, 0.054367, 0.012395, 0.01925, 0.005949]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:15631, 2019) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2019. The farming share (40%) differs from the ILO model's agriculture-sector share (48%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2019.',
        },
      ),
    },
  ),
  GMB: listWorkSurveys.of(
    row(GROUPS)([0.254671, 0.076464, 0.177381, 0.34142, 0.073539, 0.009527, 0.041874, 0.025125]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:7014, 2026) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2026.",
    },
  ),
  GNB: listWorkSurveys.of(
    row(GROUPS)([0.62665, 0.044644, 0.070042, 0.178205, 0.050656, 0.014109, 0.012396, 0.003297]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:15952, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup2,
    },
  ),
  GRC: listWorkSurveys.of(
    row(GROUPS)([0.091385, 0.061662, 0.134921, 0.232926, 0.148058, 0.115381, 0.185385, 0.030282]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:317, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  GTM: listWorkSurveys.of(
    row(GROUPS)([0.219678, 0.155997, 0.171773, 0.270859, 0.075467, 0.044147, 0.056376, 0.005703]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:660, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  GUM: listIloModel.of(
    row(GROUPS)([0.003747, 0.070685, 0.187818, 0.180572, 0.131733, 0.122055, 0.22283, 0.08056]),
    2025,
    {
      note: words(
        'major 2: median of 4 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 4 surveyed countries (income+region). major 7: median of 4 surveyed countries (income+region). major 8: median of 4 surveyed countries (income+region). major 96: farming = 1.633 x agriculture employment (median of 4, income+region); rest split services/trades by ',
        {
          farming:
            "median The farming share (0%) differs from the ILO model's agriculture-sector share (0%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: 'median',
        },
      ),
    },
  ),
  GUY: listWorkSurveys.of(
    row(GROUPS)([0.095126, 0.085662, 0.268316, 0.201598, 0.158927, 0.070671, 0.083247, 0.036453]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1214, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  HKG: listIloModel.of(
    row(GROUPS)([0.00282, 0.041859, 0.15455, 0.214844, 0.130263, 0.12083, 0.218717, 0.116117]),
    2025,
    {
      note: words(
        'major 2: median of 4 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 4 surveyed countries (income+region). major 7: median of 4 surveyed countries (income+region). major 8: median of 4 surveyed countries (income+region). major 96: farming = 1.633 x agriculture employment (median of 4, income+region); rest split services/trades by ',
        {
          farming:
            "median The farming share (0%) differs from the ILO model's agriculture-sector share (0%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: 'median',
        },
      ),
    },
  ),
  HND: listWorkSurveys.of(
    row(GROUPS)([0.219876, 0.122151, 0.174785, 0.282904, 0.07626, 0.032879, 0.06942, 0.021725]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:504, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  HRV: listWorkSurveys.of(
    row(GROUPS)([0.033283, 0.104487, 0.133484, 0.162361, 0.148149, 0.093303, 0.257315, 0.067619]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2251, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (3%) differs from the ILO model's agriculture-sector share (4%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  HTI: listIloModel.of(
    row(GROUPS)([0.440944, 0.059386, 0.081182, 0.26133, 0.077995, 0.01301, 0.061546, 0.004608]),
    2025,
    {
      note: 'major 2: median of 33 surveyed countries (income). major 3: median of 33 surveyed countries (income). major 5: median of 33 surveyed countries (income). major 7: median of 33 surveyed countries (income). major 8: median of 33 surveyed countries (income). major 96: farming = 0.995 x agriculture employment (median of 33, income); rest split services/trades by median',
    },
  ),
  HUN: listWorkSurveys.of(
    row(GROUPS)([0.036497, 0.137897, 0.150938, 0.139596, 0.135296, 0.071452, 0.277631, 0.050694]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:656, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (4%) differs from the ILO model's agriculture-sector share (4%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  IDN: listWorkSurveys.of(
    row(GROUPS)([0.271365, 0.113611, 0.159534, 0.280545, 0.073568, 0.042718, 0.036631, 0.022027]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:510, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  IND: listWorkSurveys.of(
    row(GROUPS)([0.414261, 0.086206, 0.207093, 0.142591, 0.05105, 0.023188, 0.047548, 0.028064]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14121, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  IRL: listWorkSurveys.of(
    row(GROUPS)([0.038075, 0.061631, 0.104247, 0.141035, 0.177599, 0.082695, 0.298682, 0.096036]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:772, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  IRN: listWorkSurveys.of(
    row(GROUPS)([0.13149, 0.150977, 0.275215, 0.174062, 0.080262, 0.034801, 0.121415, 0.031778]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:675, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  IRQ: listWorkSurveys.of(
    row(GROUPS)([0.09156, 0.057734, 0.307564, 0.172977, 0.215496, 0.019459, 0.126329, 0.008881]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:16073, 2021) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup,
    },
  ),
  ISL: listWorkSurveys.of(
    row(GROUPS)([0.034579, 0.048345, 0.12058, 0.153281, 0.227298, 0.031559, 0.2582, 0.126158]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2255, 2023) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2023. The farming share (3%) differs from the ILO model's agriculture-sector share (4%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          executive:
            '2023. High because ISCO major group 1 includes owner-managers of small shops, farms and firms in this country.',
          rest: '2023.',
        },
      ),
    },
  ),
  ISR: listIloModel.of(
    row(GROUPS)([0.007695, 0.058847, 0.092353, 0.162833, 0.200546, 0.064621, 0.340301, 0.072805]),
    2025,
    {
      note: 'major 2: median of 31 surveyed countries (income+region). major 3: median of 31 surveyed countries (income+region). major 5: median of 31 surveyed countries (income+region). major 7: median of 31 surveyed countries (income+region). major 8: median of 31 surveyed countries (income+region). major 96: farming = 0.977 x agriculture employment (median of 31, income+region); rest split services/trades by median',
    },
  ),
  ITA: listWorkSurveys.of(
    row(GROUPS)([0.038139, 0.108205, 0.130879, 0.180516, 0.153095, 0.119499, 0.229375, 0.040293]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2238, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  JAM: listWorkSurveys.of(
    row(GROUPS)([0.153289, 0.059408, 0.176612, 0.232808, 0.113382, 0.098036, 0.100191, 0.066274]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:65, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  JOR: listWorkSurveys.of(
    row(GROUPS)([0.029107, 0.077082, 0.168712, 0.354314, 0.196453, 0.035608, 0.136655, 0.002069]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:682, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  JPN: listWorkSurveys.of(
    row(GROUPS)([0.02021, 0.120712, 0.109355, 0.218518, 0.126028, 0.212068, 0.174803, 0.018307]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:259, 2023) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of 2023. Parts the survey does not cover come from cluster medians: major 3: median of 3 surveyed countries ",
        {
          farming:
            "(income+region). The farming share (2%) differs from the ILO model's agriculture-sector share (3%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '(income+region).',
        },
      ),
    },
  ),
  KAZ: listIloModel.of(
    row(GROUPS)([0.109616, 0.07268, 0.17856, 0.215099, 0.132651, 0.040432, 0.196457, 0.054506]),
    2025,
    { note: note.employmentByGroup9 },
  ),
  KEN: listWorkSurveys.of(
    row(GROUPS)([0.501137, 0.028121, 0.103287, 0.174382, 0.03024, 0.008909, 0.064927, 0.088998]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:3465, 2019) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2019.",
    },
  ),
  KGZ: listWorkSurveys.of(
    row(GROUPS)([0.150628, 0.098238, 0.276332, 0.199131, 0.134719, 0.021105, 0.095485, 0.024362]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:496, 2023) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2023.",
    },
  ),
  KHM: listWorkSurveys.of(
    row(GROUPS)([0.372615, 0.171877, 0.133054, 0.201196, 0.043434, 0.022786, 0.040101, 0.014937]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1321, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  KOR: listIloModel.of(
    row(GROUPS)([0.078207, 0.061868, 0.175583, 0.108492, 0.143965, 0.125265, 0.292191, 0.01443]),
    2025,
    {
      note: words(
        'major 2: median of 4 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 4 surveyed countries (income+region). major 7: median of 4 surveyed countries (income+region). major 8: median of 4 surveyed countries (income+region). major 96: farming = 1.633 x agriculture employment (median of 4, income+region); rest split services/trades by ',
        {
          farming:
            "median The farming share (8%) differs from the ILO model's agriculture-sector share (5%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: 'median',
        },
      ),
    },
  ),
  KWT: listIloModel.of(
    row(GROUPS)([0.019417, 0.145964, 0.307669, 0.203234, 0.087267, 0.03121, 0.155679, 0.049561]),
    2025,
    { note: note.employmentByGroup8 },
  ),
  LAO: listWorkSurveys.of(
    row(GROUPS)([0.642057, 0.03045, 0.100048, 0.120641, 0.027087, 0.003578, 0.068762, 0.007376]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:6651, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2022. The farming share (64%) differs from the ILO model's agriculture-sector share (39%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2022.',
        },
      ),
    },
  ),
  LBN: listWorkSurveys.of(
    row(GROUPS)([0.038305, 0.09598, 0.208365, 0.2649, 0.151161, 0.043015, 0.126251, 0.072024]),
    2023,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14074, 2019) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2019.",
    },
  ),
  LBR: listIloModel.of(
    row(GROUPS)([0.405185, 0.030632, 0.066671, 0.274934, 0.099485, 0.009575, 0.065275, 0.048242]),
    2025,
    {
      note: 'major 2: median of 15 surveyed countries (income+region). major 3: median of 15 surveyed countries (income+region). major 5: median of 15 surveyed countries (income+region). major 7: median of 15 surveyed countries (income+region). major 8: median of 15 surveyed countries (income+region). major 96: farming = 1.007 x agriculture employment (median of 15, income+region); rest split services/trades by median',
    },
  ),
  LBY: listIloModel.of(
    row(GROUPS)([0.091266, 0.118607, 0.233151, 0.187747, 0.125065, 0.075236, 0.108735, 0.060191]),
    2025,
    {
      note: 'major 2: median of 3 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 3 surveyed countries (income+region). major 7: median of 3 surveyed countries (income+region). major 8: median of 3 surveyed countries (income+region). major 96: farming = 1.100 x agriculture employment (median of 3, income+region); rest split services/trades by median',
    },
  ),
  LCA: listIloModel.of(
    row(GROUPS)([0.080932, 0.080579, 0.143607, 0.309136, 0.118475, 0.074081, 0.124053, 0.069136]),
    2025,
    { note: note.employmentByGroup5 },
  ),
  LKA: listWorkSurveys.of(
    row(GROUPS)([0.244614, 0.123976, 0.202821, 0.159758, 0.083377, 0.036182, 0.105945, 0.043327]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1359, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  LSO: listWorkSurveys.of(
    row(GROUPS)([0.451543, 0.0935, 0.105372, 0.221296, 0.069272, 0.00894, 0.03441, 0.015666]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  LTU: listWorkSurveys.of(
    row(GROUPS)([0.035134, 0.093607, 0.162902, 0.13005, 0.131563, 0.044785, 0.302638, 0.09932]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2245, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (4%) differs from the ILO model's agriculture-sector share (5%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  LUX: listWorkSurveys.of(
    row(GROUPS)([0.018445, 0.019724, 0.065892, 0.108574, 0.143009, 0.057129, 0.538312, 0.048916]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2261, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (2%) differs from the ILO model's agriculture-sector share (1%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  LVA: listWorkSurveys.of(
    row(GROUPS)([0.04054, 0.087023, 0.179326, 0.141265, 0.131319, 0.052783, 0.265454, 0.10229]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2246, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (4%) differs from the ILO model's agriculture-sector share (7%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  MAC: listIloModel.of(
    row(GROUPS)([0.007508, 0.039142, 0.124692, 0.197731, 0.095985, 0.278342, 0.14302, 0.11358]),
    2025,
    {
      note: words(
        'major 2: median of 4 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 4 surveyed countries (income+region). major 7: median of 4 surveyed countries (income+region). major 8: median of 4 surveyed countries (income+region). major 96: farming = 1.633 x agriculture employment (median of 4, income+region); rest split services/trades by ',
        {
          farming:
            "median The farming share (1%) differs from the ILO model's agriculture-sector share (0%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: 'median',
        },
      ),
    },
  ),
  MAR: listIloModel.of(
    row(GROUPS)([0.277963, 0.139607, 0.167686, 0.253979, 0.078906, 0.024244, 0.043834, 0.013782]),
    2025,
  ),
  MDA: listIloModel.of(
    row(GROUPS)([0.522658, 0.058724, 0.099835, 0.09962, 0.065216, 0.015717, 0.087835, 0.050395]),
    2025,
    { note: note.employmentByGroup9 },
  ),
  MDG: listWorkSurveys.of(
    row(GROUPS)([0.699203, 0.013161, 0.108326, 0.126293, 0.025425, 0.008913, 0.013393, 0.005286]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:220, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup2,
    },
  ),
  MDV: listWorkSurveys.of(
    row(GROUPS)([0.004129, 0.044762, 0.24745, 0.216182, 0.110096, 0.078184, 0.217572, 0.081625]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:17293, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (0%) differs from the ILO model's agriculture-sector share (11%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  MEX: listWorkSurveys.of(
    row(GROUPS)([0.106291, 0.125973, 0.190574, 0.277547, 0.078351, 0.062463, 0.125841, 0.03296]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:463, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  MKD: listWorkSurveys.of(
    row(GROUPS)([0.092475, 0.141032, 0.147382, 0.177091, 0.142162, 0.063251, 0.212317, 0.02429]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:501, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  MLI: listWorkSurveys.of(
    row(GROUPS)([0.552878, 0.066525, 0.052739, 0.239891, 0.038625, 0.026922, 0.020817, 0.001603]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16232, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup2,
    },
  ),
  MLT: listIloModel.of(
    row(GROUPS)([0.006701, 0.076022, 0.128026, 0.174504, 0.151917, 0.093676, 0.254582, 0.114572]),
    2025,
    {
      note: 'major 2: median of 31 surveyed countries (income+region). major 3: median of 31 surveyed countries (income+region). major 5: median of 31 surveyed countries (income+region). major 7: median of 31 surveyed countries (income+region). major 8: median of 31 surveyed countries (income+region). major 96: farming = 0.977 x agriculture employment (median of 31, income+region); rest split services/trades by median',
    },
  ),
  MMR: listWorkSurveys.of(
    row(GROUPS)([0.434219, 0.085807, 0.176891, 0.214107, 0.039898, 0.031057, 0.017031, 0.00099]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:7009, 2020) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2020.",
    },
  ),
  MNE: listWorkSurveys.of(
    row(GROUPS)([0.039483, 0.058566, 0.142148, 0.230225, 0.130718, 0.103723, 0.247752, 0.047386]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14129, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  MNG: listWorkSurveys.of(
    row(GROUPS)([0.233821, 0.069267, 0.200851, 0.155203, 0.103892, 0.027425, 0.128333, 0.081208]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:702, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  MOZ: listWorkSurveys.of(
    row(GROUPS)([0.735299, 0.034766, 0.046408, 0.11474, 0.043842, 0.004577, 0.016833, 0.003535]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:8363, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup2,
    },
  ),
  MRT: listIloModel.of(
    row(GROUPS)([0.31716, 0.095659, 0.147199, 0.239087, 0.070616, 0.059438, 0.045884, 0.024957]),
    2025,
  ),
  MUS: listWorkSurveys.of(
    row(GROUPS)([0.055002, 0.074709, 0.189331, 0.221748, 0.130991, 0.093004, 0.18763, 0.047584]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:82, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  MWI: listWorkSurveys.of(
    row(GROUPS)([0.36684, 0.041108, 0.131846, 0.238614, 0.040744, 0.006423, 0.051598, 0.122826]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1448, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (37%) differs from the ILO model's agriculture-sector share (49%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          executive:
            '2024. High because ISCO major group 1 includes owner-managers of small shops, farms and firms in this country.',
          rest: '2024.',
        },
      ),
    },
  ),
  MYS: listIloModel.of(
    row(GROUPS)([0.092007, 0.100257, 0.177032, 0.234384, 0.108904, 0.092236, 0.146717, 0.048463]),
    2025,
    {
      note: 'major 2: median of 11 surveyed countries (income+region). major 3: median of 11 surveyed countries (income+region). major 5: median of 11 surveyed countries (income+region). major 7: median of 11 surveyed countries (income+region). major 8: median of 11 surveyed countries (income+region). major 96: farming = 1.002 x agriculture employment (median of 11, income+region); rest split services/trades by median',
    },
  ),
  NAM: listIloModel.of(
    row(GROUPS)([0.201063, 0.072871, 0.129067, 0.227961, 0.124616, 0.050741, 0.10849, 0.085191]),
    2025,
  ),
  NCL: listIloModel.of(
    row(GROUPS)([0.027931, 0.049917, 0.161687, 0.154391, 0.147181, 0.062381, 0.3275, 0.069011]),
    2025,
    {
      note: words(
        'major 2: median of 4 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 4 surveyed countries (income+region). major 7: median of 4 surveyed countries (income+region). major 8: median of 4 surveyed countries (income+region). major 96: farming = 1.633 x agriculture employment (median of 4, income+region); rest split services/trades by ',
        {
          farming:
            "median The farming share (3%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: 'median',
        },
      ),
    },
  ),
  NER: listWorkSurveys.of(
    row(GROUPS)([0.58175, 0.031965, 0.105072, 0.247409, 0.019831, 0.005804, 0.007168, 0.001]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:14071, 2017) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2017. The farming share (58%) differs from the ILO model's agriculture-sector share (73%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2017.',
        },
      ),
    },
  ),
  NGA: listWorkSurveys.of(
    row(GROUPS)([0.382225, 0.110961, 0.081103, 0.332613, 0.046496, 0.008926, 0.030254, 0.007423]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:8313, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  NIC: listIloModel.of(
    row(GROUPS)([0.284521, 0.072059, 0.192576, 0.257039, 0.078899, 0.025872, 0.072877, 0.016158]),
    2025,
    {
      note: 'major 2: median of 33 surveyed countries (income). major 3: median of 33 surveyed countries (income). major 5: median of 33 surveyed countries (income). major 7: median of 33 surveyed countries (income). major 8: median of 33 surveyed countries (income). major 96: farming = 0.995 x agriculture employment (median of 33, income); rest split services/trades by median',
    },
  ),
  NLD: listWorkSurveys.of(
    row(GROUPS)([0.015784, 0.038349, 0.102209, 0.141725, 0.176838, 0.082224, 0.382494, 0.060376]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2236, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  NOR: listWorkSurveys.of(
    row(GROUPS)([0.0201, 0.050361, 0.102158, 0.138351, 0.247953, 0.060361, 0.304059, 0.076656]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2250, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (2%) differs from the ILO model's agriculture-sector share (3%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  NPL: listWorkSurveys.of(
    row(GROUPS)([0.115681, 0.107565, 0.266472, 0.249194, 0.097984, 0.03578, 0.052596, 0.074727]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:7344, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2022. The farming share (12%) differs from the ILO model's agriculture-sector share (23%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2022.',
        },
      ),
    },
  ),
  NZL: listIloModel.of(
    row(GROUPS)([0.090453, 0.057787, 0.10272, 0.099702, 0.142039, 0.087986, 0.215746, 0.203567]),
    2025,
    {
      note: words(
        'major 2: median of 4 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 4 surveyed countries (income+region). major 7: median of 4 surveyed countries (income+region). major 8: median of 4 surveyed countries (income+region). major 96: farming = 1.633 x agriculture employment (median of 4, income+region); rest split services/trades by ',
        {
          farming:
            "median The farming share (9%) differs from the ILO model's agriculture-sector share (6%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          executive:
            'median High because ISCO major group 1 includes owner-managers of small shops, farms and firms in this country.',
          rest: 'median',
        },
      ),
    },
  ),
  OMN: listIloModel.of(
    row(GROUPS)([0.062977, 0.025098, 0.160697, 0.325597, 0.147128, 0.021415, 0.19476, 0.062328]),
    2025,
    { note: note.employmentByGroup8 },
  ),
  PAK: listWorkSurveys.of(
    row(GROUPS)([0.344384, 0.120327, 0.198145, 0.175596, 0.073511, 0.017523, 0.047489, 0.023025]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:538, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  PAN: listWorkSurveys.of(
    row(GROUPS)([0.141529, 0.083516, 0.183473, 0.153551, 0.20243, 0.058756, 0.125899, 0.050846]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:511, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  PER: listWorkSurveys.of(
    row(GROUPS)([0.231928, 0.075097, 0.187082, 0.267218, 0.072853, 0.057296, 0.101779, 0.006748]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:16208, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  PHL: listWorkSurveys.of(
    row(GROUPS)([0.202801, 0.053665, 0.224925, 0.267535, 0.084428, 0.077929, 0.05303, 0.035685]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:629, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  PNG: listWorkSurveys.of(
    row(GROUPS)([0.414115, 0.044187, 0.067007, 0.277475, 0.112338, 0.018072, 0.044817, 0.021989]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:16221, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup2,
    },
  ),
  POL: listWorkSurveys.of(
    row(GROUPS)([0.064637, 0.110546, 0.141667, 0.121502, 0.127894, 0.079381, 0.279776, 0.074598]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:432, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  PRI: listIloModel.of(
    row(GROUPS)([0.011927, 0.073766, 0.126552, 0.17279, 0.174942, 0.168603, 0.194024, 0.077395]),
    2025,
    {
      note: 'major 2: median of 8 surveyed countries (income+region). major 3: median of 8 surveyed countries (income+region). major 5: median of 8 surveyed countries (income+region). major 7: median of 8 surveyed countries (income+region). major 8: median of 8 surveyed countries (income+region). major 96: farming = 1.034 x agriculture employment (median of 8, income+region); rest split services/trades by median',
    },
  ),
  PRT: listWorkSurveys.of(
    row(GROUPS)([0.022886, 0.102497, 0.129336, 0.169662, 0.173816, 0.092465, 0.248608, 0.06073]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:199, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  PRY: listIloModel.of(
    row(GROUPS)([0.12957, 0.103781, 0.18517, 0.28076, 0.097095, 0.052616, 0.110624, 0.040386]),
    2025,
    { note: note.employmentByGroup5 },
  ),
  PSE: listWorkSurveys.of(
    row(GROUPS)([0.064127, 0.127558, 0.279413, 0.223074, 0.133617, 0.018866, 0.107134, 0.046211]),
    2023,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:592, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup4,
    },
  ),
  PYF: listIloModel.of(
    row(GROUPS)([0.034652, 0.07034, 0.190436, 0.180434, 0.135229, 0.077284, 0.245574, 0.066051]),
    2025,
    {
      note: words(
        'major 2: median of 4 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 4 surveyed countries (income+region). major 7: median of 4 surveyed countries (income+region). major 8: median of 4 surveyed countries (income+region). major 96: farming = 1.633 x agriculture employment (median of 4, income+region); rest split services/trades by ',
        {
          farming:
            "median The farming share (3%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: 'median',
        },
      ),
    },
  ),
  QAT: listIloModel.of(
    row(GROUPS)([0.018026, 0.170471, 0.273688, 0.140388, 0.101219, 0.086346, 0.18135, 0.028513]),
    2025,
    { note: note.employmentByGroup8 },
  ),
  ROU: listWorkSurveys.of(
    row(GROUPS)([0.09463, 0.146552, 0.218736, 0.156516, 0.125308, 0.050811, 0.179972, 0.027474]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:436, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  RUS: listWorkSurveys.of(
    row(GROUPS)([0.02406, 0.109624, 0.183434, 0.129674, 0.174426, 0.036144, 0.295375, 0.047263]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:120, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (2%) differs from the ILO model's agriculture-sector share (5%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  RWA: listWorkSurveys.of(
    row(GROUPS)([0.546511, 0.035056, 0.151066, 0.181557, 0.044535, 0.007168, 0.026072, 0.008035]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1590, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  SAU: listIloModel.of(
    row(GROUPS)([0.025976, 0.08944, 0.204165, 0.202632, 0.144475, 0.056705, 0.230942, 0.045664]),
    2025,
    { note: note.employmentByGroup8 },
  ),
  SDN: listIloModel.of(
    row(GROUPS)([0.40049, 0.057981, 0.154895, 0.269232, 0.06467, 0.006547, 0.031977, 0.014207]),
    2022,
    {
      note: 'major 2: median of 15 surveyed countries (income+region). major 3: median of 15 surveyed countries (income+region). major 5: median of 15 surveyed countries (income+region). major 7: median of 15 surveyed countries (income+region). major 8: median of 15 surveyed countries (income+region). major 96: farming = 1.007 x agriculture employment (median of 15, income+region); rest split services/trades by median',
    },
  ),
  SEN: listIloModel.of(
    row(GROUPS)([0.271574, 0.178709, 0.196962, 0.142137, 0.089845, 0.056271, 0.05608, 0.008423]),
    2025,
  ),
  SGP: listWorkSurveys.of(
    row(GROUPS)([0.001404, 0.016107, 0.085472, 0.13227, 0.092082, 0.087134, 0.406543, 0.17899]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:5873, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (0%) differs from the ILO model's agriculture-sector share (0%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          executive:
            '2025. High because ISCO major group 1 includes owner-managers of small shops, farms and firms in this country.',
          rest: '2025.',
        },
      ),
    },
  ),
  SLB: listIloModel.of(
    row(GROUPS)([0.432304, 0.040285, 0.073972, 0.250381, 0.105421, 0.01768, 0.065325, 0.014632]),
    2025,
    {
      note: 'major 2: median of 11 surveyed countries (income+region). major 3: median of 11 surveyed countries (income+region). major 5: median of 11 surveyed countries (income+region). major 7: median of 11 surveyed countries (income+region). major 8: median of 11 surveyed countries (income+region). major 96: farming = 0.995 x agriculture employment (median of 11, income+region); rest split services/trades by median',
    },
  ),
  SLE: listWorkSurveys.of(
    row(GROUPS)([0.564355, 0.035566, 0.069524, 0.25529, 0.046068, 0.004829, 0.015842, 0.008527]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:15953, 2018) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2018.",
    },
  ),
  SLV: listWorkSurveys.of(
    row(GROUPS)([0.140389, 0.118785, 0.18528, 0.320316, 0.087061, 0.05687, 0.075956, 0.015344]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BX:461, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  SOM: listWorkSurveys.of(
    row(GROUPS)([0.12203, 0.042155, 0.359371, 0.10002, 0.142885, 0.015261, 0.10962, 0.108657]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:15656, 2019) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2019. The farming share (12%) differs from the ILO model's agriculture-sector share (28%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2019.',
        },
      ),
    },
  ),
  SRB: listWorkSurveys.of(
    row(GROUPS)([0.173354, 0.129887, 0.118706, 0.144857, 0.125202, 0.075102, 0.195316, 0.037574]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:467, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  STP: listWorkSurveys.of(
    row(GROUPS)([0.27126, 0.068513, 0.136989, 0.27664, 0.142547, 0.01626, 0.084388, 0.003403]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16233, 2017) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: "Major groups from the ILO model; split inside them from this country's own survey of 2017.",
    },
  ),
  SUR: listWorkSurveys.of(
    row(GROUPS)([0.128995, 0.032893, 0.127781, 0.241234, 0.200581, 0.113074, 0.119917, 0.035525]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:15691, 2016) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2016. The farming share (13%) differs from the ILO model's agriculture-sector share (8%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2016.',
        },
      ),
    },
  ),
  SVK: listWorkSurveys.of(
    row(GROUPS)([0.010502, 0.139187, 0.142667, 0.154037, 0.147587, 0.099285, 0.250215, 0.056519]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:398, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2024. The farming share (1%) differs from the ILO model's agriculture-sector share (2%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2024.',
        },
      ),
    },
  ),
  SVN: listWorkSurveys.of(
    row(GROUPS)([0.035969, 0.134743, 0.150064, 0.137909, 0.148112, 0.081275, 0.275483, 0.036445]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:446, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  SWE: listWorkSurveys.of(
    row(GROUPS)([0.017212, 0.053104, 0.100421, 0.10154, 0.218426, 0.055792, 0.389924, 0.063582]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2519, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  SWZ: listWorkSurveys.of(
    row(GROUPS)([0.162526, 0.091412, 0.13827, 0.319605, 0.153881, 0.037585, 0.060001, 0.03672]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1672, 2023) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2023. The farming share (16%) differs from the ILO model's agriculture-sector share (13%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2023.',
        },
      ),
    },
  ),
  TCD: listIloModel.of(
    row(GROUPS)([0.649594, 0.038349, 0.068518, 0.189521, 0.026919, 0.010936, 0.013529, 0.002633]),
    2025,
    {
      note: 'major 2: median of 15 surveyed countries (income+region). major 3: median of 15 surveyed countries (income+region). major 5: median of 15 surveyed countries (income+region). major 7: median of 15 surveyed countries (income+region). major 8: median of 15 surveyed countries (income+region). major 96: farming = 1.007 x agriculture employment (median of 15, income+region); rest split services/trades by median',
    },
  ),
  TGO: listWorkSurveys.of(
    row(GROUPS)([0.392802, 0.097263, 0.10118, 0.317753, 0.043519, 0.013106, 0.025934, 0.008443]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16196, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup2,
    },
  ),
  THA: listWorkSurveys.of(
    row(GROUPS)([0.285363, 0.121319, 0.15611, 0.233607, 0.055009, 0.046919, 0.06855, 0.033124]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:741, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  TJK: listWorkSurveys.of(
    row(GROUPS)([0.137291, 0.059277, 0.369113, 0.149875, 0.124728, 0.011979, 0.107735, 0.040001]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:498, 2016) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2016. The farming share (14%) differs from the ILO model's agriculture-sector share (42%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2016.',
        },
      ),
    },
  ),
  TKM: listIloModel.of(
    row(GROUPS)([0.203031, 0.088939, 0.173836, 0.149568, 0.105511, 0.056299, 0.158983, 0.063832]),
    2025,
    { note: note.employmentByGroup9 },
  ),
  TLS: listWorkSurveys.of(
    row(GROUPS)([0.391375, 0.02469, 0.090629, 0.245202, 0.145605, 0.004999, 0.096491, 0.00101]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:3050, 2021) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2021. The farming share (39%) differs from the ILO model's agriculture-sector share (51%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2021.',
        },
      ),
    },
  ),
  TON: listWorkSurveys.of(
    row(GROUPS)([0.289483, 0.162157, 0.126355, 0.143124, 0.090652, 0.038845, 0.113003, 0.036381]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16119, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2025. The farming share (29%) differs from the ILO model's agriculture-sector share (22%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2025.',
        },
      ),
    },
  ),
  TTO: listIloModel.of(
    row(GROUPS)([0.051557, 0.080696, 0.198973, 0.205983, 0.099125, 0.102698, 0.14949, 0.111478]),
    2025,
    {
      note: 'major 2: median of 8 surveyed countries (income+region). major 3: median of 8 surveyed countries (income+region). major 5: median of 8 surveyed countries (income+region). major 7: median of 8 surveyed countries (income+region). major 8: median of 8 surveyed countries (income+region). major 96: farming = 1.034 x agriculture employment (median of 8, income+region); rest split services/trades by median',
    },
  ),
  TUN: listWorkSurveys.of(
    row(GROUPS)([0.122565, 0.176539, 0.236919, 0.172879, 0.135406, 0.041229, 0.075297, 0.039165]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BB:16926, 2021) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup,
    },
  ),
  TUR: listWorkSurveys.of(
    row(GROUPS)([0.139831, 0.116939, 0.161222, 0.195492, 0.132154, 0.071799, 0.126037, 0.056527]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:622, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  TWN: listIloModel.of(
    row(GROUPS)([0.014905, 0.062892, 0.242836, 0.138429, 0.138924, 0.124699, 0.244449, 0.032865]),
    2025,
    {
      note: words(
        'major 2: median of 4 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 4 surveyed countries (income+region). major 7: median of 4 surveyed countries (income+region). major 8: median of 4 surveyed countries (income+region). major 96: farming = 1.633 x agriculture employment (median of 4, income+region); rest split services/trades by ',
        {
          farming:
            "median The farming share (1%) differs from the ILO model's agriculture-sector share (4%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: 'median',
        },
      ),
    },
  ),
  TZA: listWorkSurveys.of(
    row(GROUPS)([0.584871, 0.019652, 0.103255, 0.154794, 0.112825, 0.003825, 0.017707, 0.00307]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1743, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  UGA: listWorkSurveys.of(
    row(GROUPS)([0.639412, 0.044773, 0.076816, 0.168511, 0.042718, 0.004076, 0.017163, 0.00653]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:13047, 2021) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup,
    },
  ),
  UKR: listIloModel.of(
    row(GROUPS)([0.137155, 0.104459, 0.158426, 0.156477, 0.133613, 0.03137, 0.197825, 0.080674]),
    2021,
    { note: note.employmentByGroup9 },
  ),
  URY: listWorkSurveys.of(
    row(GROUPS)([0.07987, 0.086744, 0.169726, 0.240288, 0.153266, 0.100566, 0.141065, 0.028475]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:348, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  UZB: listIloModel.of(
    row(GROUPS)([0.235193, 0.100599, 0.194005, 0.181108, 0.101674, 0.065709, 0.085629, 0.036083]),
    2025,
    {
      note: 'major 2: median of 33 surveyed countries (income). major 3: median of 33 surveyed countries (income). major 5: median of 33 surveyed countries (income). major 7: median of 33 surveyed countries (income). major 8: median of 33 surveyed countries (income). major 96: farming = 0.995 x agriculture employment (median of 33, income); rest split services/trades by median',
    },
  ),
  VCT: listIloModel.of(
    row(GROUPS)([0.111458, 0.091177, 0.17554, 0.219607, 0.114638, 0.09818, 0.11948, 0.069922]),
    2025,
    { note: note.employmentByGroup5 },
  ),
  VEN: listIloModel.of(
    row(GROUPS)([0.076988, 0.096429, 0.252837, 0.336868, 0.088896, 0.062199, 0.048335, 0.037448]),
    2025,
    {
      note: 'major 2: median of 33 surveyed countries (income). major 3: median of 33 surveyed countries (income). major 5: median of 33 surveyed countries (income). major 7: median of 33 surveyed countries (income). major 8: median of 33 surveyed countries (income). major 96: farming = 0.995 x agriculture employment (median of 33, income); rest split services/trades by median',
    },
  ),
  VNM: listWorkSurveys.of(
    row(GROUPS)([0.291449, 0.179169, 0.17659, 0.204927, 0.043915, 0.024311, 0.069005, 0.010634]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1788, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  VUT: listWorkSurveys.of(
    row(GROUPS)([0.517665, 0.053532, 0.10176, 0.178555, 0.063228, 0.011197, 0.051541, 0.022522]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:16938, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
  WSM: listWorkSurveys.of(
    row(GROUPS)([0.306201, 0.083424, 0.130378, 0.162881, 0.116437, 0.039516, 0.112314, 0.048849]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1794, 2022) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: words(
        "Major groups from the ILO model; split inside them from this country's own survey of ",
        {
          farming:
            "2022. The farming share (31%) differs from the ILO model's agriculture-sector share (26%): the occupation and sector series of the model do not fully agree (ISCO 6 and 9 are published joined).",
          rest: '2022.',
        },
      ),
    },
  ),
  YEM: listIloModel.of(
    row(GROUPS)([0.284458, 0.071081, 0.168424, 0.280078, 0.086202, 0.055108, 0.053564, 0.001085]),
    2025,
    {
      note: 'major 2: median of 16 surveyed countries (income). major 3: median of 16 surveyed countries (income). major 5: median of 16 surveyed countries (income). major 7: median of 16 surveyed countries (income). major 8: median of 16 surveyed countries (income). major 96: farming = 1.007 x agriculture employment (median of 16, income); rest split services/trades by median',
    },
  ),
  ZAF: listIloModel.of(
    row(GROUPS)([0.058781, 0.08092, 0.22083, 0.247515, 0.102528, 0.10802, 0.09405, 0.087357]),
    2025,
    {
      note: 'major 2: median of 3 surveyed countries (income+region). major 3: median of 3 surveyed countries (income+region). major 5: median of 3 surveyed countries (income+region). major 7: median of 3 surveyed countries (income+region). major 8: median of 3 surveyed countries (income+region). major 96: farming = 1.100 x agriculture employment (median of 3, income+region); rest split services/trades by median',
    },
  ),
  ZMB: listWorkSurveys.of(
    row(GROUPS)([0.595622, 0.029435, 0.07809, 0.188516, 0.064847, 0.010995, 0.026939, 0.005557]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:2212, 2024) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
      note: note.employmentByGroup3,
    },
  ),
  ZWE: listWorkSurveys.of(
    row(GROUPS)([0.566303, 0.055108, 0.085597, 0.162706, 0.070999, 0.009125, 0.029317, 0.020843]),
    2025,
    {
      at: 'EMP_TEMP_SEX_OC2_NB_A (survey BA:1823, 2025) for the split; EMP_2EMP_SEX_OCU_NB_A for the major groups',
    },
  ),
} satisfies ByCountry;
