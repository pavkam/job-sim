/** Share of all workers in this kind of business: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past(
    'modelled',
    from.iloModel,
    'EMP_2EMP_SEX_ECO_NB_A; ECO_SECTOR_AGR over ECO_SECTOR_TOTAL',
    {
      note: 'Share of all workers who work in farming, forestry and fishing.',
      method: method.agriShareCrises,
    },
  ).of({
    BRA: { '2013.agri': 0.100261, '2017.agri': 0.091914, '2018.agri': 0.090569 },
    DEU: { '2007.agri': 0.022778, '2010.agri': 0.016183, '2011.agri': 0.017213 },
    NGA: {
      '2014.agri': 0.451679,
      '2015.agri': 0.448032,
      '2016.agri': 0.448232,
      '2017.agri': 0.446333,
      '2018.agri': 0.442351,
    },
    SAU: {
      '2014.agri': 0.047538,
      '2015.agri': 0.044395,
      '2016.agri': 0.041829,
      '2017.agri': 0.039058,
      '2018.agri': 0.030523,
    },
    THA: {
      '1996.agri': 0.448227,
      '1997.agri': 0.453056,
      '1998.agri': 0.464202,
      '1999.agri': 0.442879,
      '2000.agri': 0.442281,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC A, {year}',
  ).of({
    BRA: { '2014.agri': 0.13435, '2015.agri': 0.12886, '2016.agri': 0.13059 },
    USA: { '2007.agri': 0.014121, '2008.agri': 0.014684, '2009.agri': 0.014791 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC B, {year}',
  ).of({
    BRA: { '2014.mining': 0.002863, '2015.mining': 0.0028204, '2016.mining': 0.0024265 },
    USA: { '2007.mining': 0.0049631, '2008.mining': 0.0055404, '2009.mining': 0.0049795 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC C10T12, {year}',
  ).of({
    BRA: { '2014.mfg_food': 0.022324, '2015.mfg_food': 0.023204, '2016.mfg_food': 0.022842 },
    USA: { '2007.mfg_food': 0.012428, '2008.mfg_food': 0.012408, '2009.mfg_food': 0.012906 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC C13T15 + C16T18 + C31_32, {year}',
  ).of({
    BRA: { '2014.mfg_light': 0.04385, '2015.mfg_light': 0.042877, '2016.mfg_light': 0.041119 },
    USA: { '2007.mfg_light': 0.029583, '2008.mfg_light': 0.028047, '2009.mfg_light': 0.025727 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC C19 + C20 + C21 + C22_23, {year}',
  ).of({
    BRA: {
      '2014.mfg_process': 0.016879,
      '2015.mfg_process': 0.016372,
      '2016.mfg_process': 0.015607,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC C24_25 + C28 + C33, {year}',
  ).of({
    BRA: { '2014.mfg_metal': 0.01973, '2015.mfg_metal': 0.018327, '2016.mfg_metal': 0.017363 },
    USA: { '2007.mfg_metal': 0.021936, '2008.mfg_metal': 0.021328, '2009.mfg_metal': 0.019503 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC C26 + C27 + C29_30, {year}',
  ).of({
    BRA: {
      '2014.mfg_elec_veh': 0.010193,
      '2015.mfg_elec_veh': 0.0092045,
      '2016.mfg_elec_veh': 0.0086033,
    },
    USA: {
      '2007.mfg_elec_veh': 0.028221,
      '2008.mfg_elec_veh': 0.02907,
      '2009.mfg_elec_veh': 0.025439,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC D_E, {year}',
    { note: 'D_E is what is left of the whole it belongs to' },
  ).of({
    BRA: { '2014.utilities': 0.0064936, '2015.utilities': 0.0066443, '2016.utilities': 0.0066618 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC F, {year}',
  ).of({
    BRA: {
      '2014.construction': 0.086744,
      '2015.construction': 0.084742,
      '2016.construction': 0.080049,
    },
    USA: {
      '2007.construction': 0.079949,
      '2008.construction': 0.074328,
      '2009.construction': 0.068236,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC G46, {year}',
  ).of({
    BRA: { '2014.wholesale': 0.15553, '2015.wholesale': 0.15662, '2016.wholesale': 0.15629 },
    USA: { '2007.wholesale': 0.029448, '2008.wholesale': 0.027445, '2009.wholesale': 0.026782 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC G45 + G47, {year}',
    { note: 'G47 is what is left of the whole it belongs to' },
  ).of({ BRA: { '2014.retail': 0.028058, '2015.retail': 0.028498, '2016.retail': 0.028281 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC H49 + H50 + H51, {year}',
  ).of({
    BRA: { '2014.transport': 0.037086, '2015.transport': 0.038306, '2016.transport': 0.039117 },
    USA: { '2007.transport': 0.025301, '2008.transport': 0.025785, '2009.transport': 0.024391 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC H52 + H53, {year}',
    { note: 'H53 is what is left of the whole it belongs to' },
  ).of({
    BRA: { '2014.logistics': 0.0078792, '2015.logistics': 0.0079997, '2016.logistics': 0.0078957 },
  }),
  ...past(
    'estimated',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC I, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    BRA: {
      '2014.hotels': 0.0041404,
      '2015.hotels': 0.0042976,
      '2016.hotels': 0.0043661,
      '2014.food_service': 0.046754,
      '2015.food_service': 0.048529,
      '2016.food_service': 0.049303,
    },
    USA: {
      '2007.hotels': 0.0041287,
      '2008.hotels': 0.0042396,
      '2009.hotels': 0.0043674,
      '2007.food_service': 0.060479,
      '2008.food_service': 0.062103,
      '2009.food_service': 0.063974,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC J, {year}',
  ).of({
    BRA: { '2014.info_comms': 0.013232, '2015.info_comms': 0.013239, '2016.info_comms': 0.013044 },
    USA: { '2007.info_comms': 0.036245, '2008.info_comms': 0.036758, '2009.info_comms': 0.035869 },
  }),
  ...past(
    'estimated',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC K, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    BRA: {
      '2014.banking': 0.010059,
      '2015.banking': 0.010237,
      '2016.banking': 0.010481,
      '2014.insurance': 0.0015044,
      '2015.insurance': 0.0015312,
      '2016.insurance': 0.0015676,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC L, {year}',
  ).of({
    BRA: {
      '2014.real_estate': 0.0038392,
      '2015.real_estate': 0.0040906,
      '2016.real_estate': 0.0043419,
    },
    USA: {
      '2007.real_estate': 0.018099,
      '2008.real_estate': 0.016763,
      '2009.real_estate': 0.016528,
    },
  }),
  ...past(
    'estimated',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC M, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    BRA: {
      '2014.legal_account': 0.013132,
      '2015.legal_account': 0.013365,
      '2016.legal_account': 0.013738,
      '2014.prof_other': 0.013835,
      '2015.prof_other': 0.014081,
      '2016.prof_other': 0.014474,
    },
    USA: {
      '2007.legal_account': 0.0163,
      '2008.legal_account': 0.01621,
      '2009.legal_account': 0.016551,
      '2007.prof_other': 0.034679,
      '2008.prof_other': 0.034487,
      '2009.prof_other': 0.035213,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC N, {year}',
  ).of({
    BRA: {
      '2014.admin_support': 0.051031,
      '2015.admin_support': 0.052239,
      '2016.admin_support': 0.05141,
    },
    USA: {
      '2007.admin_support': 0.042658,
      '2008.admin_support': 0.041655,
      '2009.admin_support': 0.040778,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC O, {year}',
  ).of({
    BRA: {
      '2014.public_admin': 0.049774,
      '2015.public_admin': 0.049957,
      '2016.public_admin': 0.049647,
    },
    USA: {
      '2007.public_admin': 0.060649,
      '2008.public_admin': 0.061256,
      '2009.public_admin': 0.064572,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC P, {year}',
  ).of({
    BRA: { '2014.education': 0.064812, '2015.education': 0.065276, '2016.education': 0.06574 },
    USA: { '2007.education': 0.086503, '2008.education': 0.089195, '2009.education': 0.092754 },
  }),
  ...past(
    'estimated',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC Q, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    BRA: {
      '2014.health': 0.036677,
      '2015.health': 0.039844,
      '2016.health': 0.04286,
      '2014.social_care': 0.0067668,
      '2015.social_care': 0.007351,
      '2016.social_care': 0.0079076,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC R, {year}',
  ).of({
    BRA: {
      '2014.arts_sport': 0.0098086,
      '2015.arts_sport': 0.009672,
      '2016.arts_sport': 0.0099009,
    },
    USA: { '2007.arts_sport': 0.019104, '2008.arts_sport': 0.02013, '2009.arts_sport': 0.021226 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC S + T, {year}',
  ).of({
    BRA: {
      '2014.personal_household': 0.10266,
      '2015.personal_household': 0.10182,
      '2016.personal_household': 0.10437,
    },
    USA: {
      '2007.personal_household': 0.037162,
      '2008.personal_household': 0.037774,
      '2009.personal_household': 0.038591,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE A, {year}',
  ).of({ DEU: { '2008.agri': 0.016132, '2009.agri': 0.015965 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE B, {year}',
  ).of({ DEU: { '2008.mining': 0.0018604, '2009.mining': 0.0018092 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE C10-C12, {year}',
  ).of({ DEU: { '2008.mfg_food': 0.022398, '2009.mfg_food': 0.022419 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE C13-C15 + C16-C18 + C31_C32, {year}',
  ).of({ DEU: { '2008.mfg_light': 0.026878, '2009.mfg_light': 0.025842 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE C19 + C20 + C21 + C22_C23, {year}',
  ).of({ DEU: { '2008.mfg_process': 0.0282, '2009.mfg_process': 0.027357 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE C24_C25 + C28 + C33, {year}',
  ).of({ DEU: { '2008.mfg_metal': 0.06088, '2009.mfg_metal': 0.059556 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE C26 + C27 + C29_C30, {year}',
  ).of({ DEU: { '2008.mfg_elec_veh': 0.044185, '2009.mfg_elec_veh': 0.04276 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE D + E, {year}',
  ).of({ DEU: { '2008.utilities': 0.011995, '2009.utilities': 0.012151 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE F, {year}',
  ).of({ DEU: { '2008.construction': 0.05618, '2009.construction': 0.056475 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE G46, {year}',
  ).of({ DEU: { '2008.wholesale': 0.046339, '2009.wholesale': 0.045791 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE G45 + G47, {year}',
  ).of({ DEU: { '2008.retail': 0.09706, '2009.retail': 0.096863 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE H49 + H50 + H51, {year}',
  ).of({ DEU: { '2008.transport': 0.022496, '2009.transport': 0.022541 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE H52 + H53, {year}',
  ).of({ DEU: { '2008.logistics': 0.026438, '2009.logistics': 0.026013 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE I, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    DEU: {
      '2008.hotels': 0.008743,
      '2009.hotels': 0.0090847,
      '2008.food_service': 0.030032,
      '2009.food_service': 0.031206,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE J, {year}',
  ).of({ DEU: { '2008.info_comms': 0.029473, '2009.info_comms': 0.02902 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE K64 + K66, {year}',
  ).of({ DEU: { '2008.banking': 0.025067, '2009.banking': 0.025157 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE K65, {year}',
  ).of({ DEU: { '2008.insurance': 0.0048714, '2009.insurance': 0.0048163 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE L, {year}',
  ).of({ DEU: { '2008.real_estate': 0.011677, '2009.real_estate': 0.011344 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE M, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    DEU: {
      '2008.legal_account': 0.016619,
      '2009.legal_account': 0.016752,
      '2008.prof_other': 0.04147,
      '2009.prof_other': 0.041801,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE N, {year}',
  ).of({ DEU: { '2008.admin_support': 0.065017, '2009.admin_support': 0.063834 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE O, {year}',
  ).of({ DEU: { '2008.public_admin': 0.066951, '2009.public_admin': 0.067452 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE P, {year}',
  ).of({ DEU: { '2008.education': 0.053781, '2009.education': 0.05513 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE Q86, {year}',
  ).of({ DEU: { '2008.health': 0.065506, '2009.health': 0.066694 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE Q87_Q88, {year}',
  ).of({ DEU: { '2008.social_care': 0.047539, '2009.social_care': 0.049679 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE R, {year}',
  ).of({ DEU: { '2008.arts_sport': 0.014859, '2009.arts_sport': 0.015084 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, DE, NACE S + T, {year}',
  ).of({ DEU: { '2008.personal_household': 0.057355, '2009.personal_household': 0.057404 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE A, {year}',
  ).of({
    ESP: {
      '2007.agri': 0.041739,
      '2008.agri': 0.040207,
      '2009.agri': 0.040856,
      '2010.agri': 0.042135,
      '2011.agri': 0.041996,
      '2012.agri': 0.042541,
      '2013.agri': 0.043011,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE B, {year}',
  ).of({
    ESP: {
      '2007.mining': 0.0021318,
      '2008.mining': 0.0020176,
      '2009.mining': 0.0018179,
      '2010.mining': 0.001775,
      '2011.mining': 0.0015943,
      '2012.mining': 0.0014091,
      '2013.mining': 0.0012733,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE C10-C12, {year}',
  ).of({
    ESP: {
      '2007.mfg_food': 0.020787,
      '2008.mfg_food': 0.02156,
      '2009.mfg_food': 0.02172,
      '2010.mfg_food': 0.021682,
      '2011.mfg_food': 0.022216,
      '2012.mfg_food': 0.022447,
      '2013.mfg_food': 0.022165,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE C13-C15 + C16-C18 + C31_C32, {year}',
  ).of({
    ESP: {
      '2007.mfg_light': 0.03285,
      '2008.mfg_light': 0.031968,
      '2009.mfg_light': 0.028586,
      '2010.mfg_light': 0.026711,
      '2011.mfg_light': 0.025264,
      '2012.mfg_light': 0.023704,
      '2013.mfg_light': 0.022678,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE C19 + C20 + C21 + C22_C23, {year}',
  ).of({
    ESP: {
      '2007.mfg_process': 0.022769,
      '2008.mfg_process': 0.022184,
      '2009.mfg_process': 0.020157,
      '2010.mfg_process': 0.019561,
      '2011.mfg_process': 0.018782,
      '2012.mfg_process': 0.018264,
      '2013.mfg_process': 0.017814,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE C24_C25 + C28 + C33, {year}',
  ).of({
    ESP: {
      '2007.mfg_metal': 0.033648,
      '2008.mfg_metal': 0.03338,
      '2009.mfg_metal': 0.030664,
      '2010.mfg_metal': 0.029782,
      '2011.mfg_metal': 0.029602,
      '2012.mfg_metal': 0.028177,
      '2013.mfg_metal': 0.027101,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE C26 + C27 + C29_C30, {year}',
  ).of({
    ESP: {
      '2007.mfg_elec_veh': 0.018083,
      '2008.mfg_elec_veh': 0.017474,
      '2009.mfg_elec_veh': 0.016707,
      '2010.mfg_elec_veh': 0.016597,
      '2011.mfg_elec_veh': 0.016503,
      '2012.mfg_elec_veh': 0.016194,
      '2013.mfg_elec_veh': 0.015871,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE D + E, {year}',
  ).of({
    ESP: {
      '2007.utilities': 0.0087197,
      '2008.utilities': 0.0086992,
      '2009.utilities': 0.0095654,
      '2010.utilities': 0.010701,
      '2011.utilities': 0.011349,
      '2012.utilities': 0.011928,
      '2013.utilities': 0.012113,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE F, {year}',
  ).of({
    ESP: {
      '2007.construction': 0.13058,
      '2008.construction': 0.11537,
      '2009.construction': 0.095724,
      '2010.construction': 0.085398,
      '2011.construction': 0.074542,
      '2012.construction': 0.06507,
      '2013.construction': 0.058737,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE G46, {year}',
  ).of({
    ESP: {
      '2007.wholesale': 0.056276,
      '2008.wholesale': 0.057953,
      '2009.wholesale': 0.057948,
      '2010.wholesale': 0.058457,
      '2011.wholesale': 0.059179,
      '2012.wholesale': 0.059778,
      '2013.wholesale': 0.059156,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE G45 + G47, {year}',
  ).of({
    ESP: {
      '2007.retail': 0.1174,
      '2008.retail': 0.11798,
      '2009.retail': 0.11776,
      '2010.retail': 0.11873,
      '2011.retail': 0.12057,
      '2012.retail': 0.12307,
      '2013.retail': 0.12308,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE H49 + H50 + H51, {year}',
  ).of({
    ESP: {
      '2007.transport': 0.029991,
      '2008.transport': 0.030504,
      '2009.transport': 0.031611,
      '2010.transport': 0.031317,
      '2011.transport': 0.030941,
      '2012.transport': 0.030711,
      '2013.transport': 0.030044,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE H52 + H53, {year}',
  ).of({
    ESP: {
      '2007.logistics': 0.01481,
      '2008.logistics': 0.015371,
      '2009.logistics': 0.01547,
      '2010.logistics': 0.016419,
      '2011.logistics': 0.016351,
      '2012.logistics': 0.016019,
      '2013.logistics': 0.015017,
    },
  }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE I, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    ESP: {
      '2007.hotels': 0.017143,
      '2008.hotels': 0.017368,
      '2009.hotels': 0.018051,
      '2010.hotels': 0.017792,
      '2011.hotels': 0.018279,
      '2012.hotels': 0.018013,
      '2013.hotels': 0.018192,
      '2007.food_service': 0.049031,
      '2008.food_service': 0.049674,
      '2009.food_service': 0.051626,
      '2010.food_service': 0.050887,
      '2011.food_service': 0.05228,
      '2012.food_service': 0.051519,
      '2013.food_service': 0.052032,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE J, {year}',
  ).of({
    ESP: {
      '2007.info_comms': 0.020646,
      '2008.info_comms': 0.021218,
      '2009.info_comms': 0.022336,
      '2010.info_comms': 0.022284,
      '2011.info_comms': 0.023136,
      '2012.info_comms': 0.023196,
      '2013.info_comms': 0.02308,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE K64 + K66, {year}',
  ).of({
    ESP: {
      '2007.banking': 0.016223,
      '2008.banking': 0.016681,
      '2009.banking': 0.017533,
      '2010.banking': 0.017627,
      '2011.banking': 0.017365,
      '2012.banking': 0.017745,
      '2013.banking': 0.017479,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE K65, {year}',
  ).of({
    ESP: {
      '2007.insurance': 0.0027986,
      '2008.insurance': 0.0027261,
      '2009.insurance': 0.0028546,
      '2010.insurance': 0.002892,
      '2011.insurance': 0.0029691,
      '2012.insurance': 0.003064,
      '2013.insurance': 0.0031273,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE L, {year}',
  ).of({
    ESP: {
      '2007.real_estate': 0.0096776,
      '2008.real_estate': 0.010215,
      '2009.real_estate': 0.0096055,
      '2010.real_estate': 0.009283,
      '2011.real_estate': 0.0090694,
      '2012.real_estate': 0.0091537,
      '2013.real_estate': 0.0088402,
    },
  }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE M, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    ESP: {
      '2007.legal_account': 0.013421,
      '2008.legal_account': 0.013994,
      '2009.legal_account': 0.014615,
      '2010.legal_account': 0.014568,
      '2011.legal_account': 0.014526,
      '2012.legal_account': 0.014648,
      '2013.legal_account': 0.014659,
      '2007.prof_other': 0.032018,
      '2008.prof_other': 0.033383,
      '2009.prof_other': 0.034865,
      '2010.prof_other': 0.034754,
      '2011.prof_other': 0.034653,
      '2012.prof_other': 0.034944,
      '2013.prof_other': 0.03497,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE N, {year}',
  ).of({
    ESP: {
      '2007.admin_support': 0.054393,
      '2008.admin_support': 0.060003,
      '2009.admin_support': 0.060452,
      '2010.admin_support': 0.062272,
      '2011.admin_support': 0.062911,
      '2012.admin_support': 0.06471,
      '2013.admin_support': 0.066164,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE O, {year}',
  ).of({
    ESP: {
      '2007.public_admin': 0.063273,
      '2008.public_admin': 0.065174,
      '2009.public_admin': 0.070323,
      '2010.public_admin': 0.073728,
      '2011.public_admin': 0.078091,
      '2012.public_admin': 0.079833,
      '2013.public_admin': 0.083772,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE P, {year}',
  ).of({
    ESP: {
      '2007.education': 0.056192,
      '2008.education': 0.057516,
      '2009.education': 0.062716,
      '2010.education': 0.063573,
      '2011.education': 0.064406,
      '2012.education': 0.066348,
      '2013.education': 0.068683,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE Q86, {year}',
  ).of({
    ESP: {
      '2007.health': 0.040696,
      '2008.health': 0.041399,
      '2009.health': 0.044141,
      '2010.health': 0.044752,
      '2011.health': 0.046644,
      '2012.health': 0.04632,
      '2013.health': 0.047423,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE Q87_Q88, {year}',
  ).of({
    ESP: {
      '2007.social_care': 0.015777,
      '2008.social_care': 0.016596,
      '2009.social_care': 0.018715,
      '2010.social_care': 0.021463,
      '2011.social_care': 0.022363,
      '2012.social_care': 0.022507,
      '2013.social_care': 0.022785,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE R, {year}',
  ).of({
    ESP: {
      '2007.arts_sport': 0.016453,
      '2008.arts_sport': 0.017272,
      '2009.arts_sport': 0.018124,
      '2010.arts_sport': 0.019724,
      '2011.arts_sport': 0.019503,
      '2012.arts_sport': 0.020022,
      '2013.arts_sport': 0.01997,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, ES, NACE S + T, {year}',
  ).of({
    ESP: {
      '2007.personal_household': 0.06247,
      '2008.personal_household': 0.062115,
      '2009.personal_household': 0.06545,
      '2010.personal_household': 0.065134,
      '2011.personal_household': 0.064918,
      '2012.personal_household': 0.068664,
      '2013.personal_household': 0.07076,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE A, {year}',
  ).of({
    GRC: {
      '2008.agri': 0.1105,
      '2009.agri': 0.11404,
      '2010.agri': 0.11563,
      '2011.agri': 0.11822,
      '2012.agri': 0.12252,
      '2013.agri': 0.12268,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE B, {year}',
  ).of({
    GRC: {
      '2008.mining': 0.0023833,
      '2009.mining': 0.0026055,
      '2010.mining': 0.0025922,
      '2011.mining': 0.0024195,
      '2012.mining': 0.0022655,
      '2013.mining': 0.0024182,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE C10-C12, {year}',
  ).of({
    GRC: {
      '2008.mfg_food': 0.023607,
      '2009.mfg_food': 0.024007,
      '2010.mfg_food': 0.023245,
      '2011.mfg_food': 0.024417,
      '2012.mfg_food': 0.025521,
      '2013.mfg_food': 0.026391,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE C13-C15 + C16-C18 + C31_C32, {year}',
  ).of({
    GRC: {
      '2008.mfg_light': 0.030963,
      '2009.mfg_light': 0.02897,
      '2010.mfg_light': 0.024605,
      '2011.mfg_light': 0.023107,
      '2012.mfg_light': 0.020875,
      '2013.mfg_light': 0.018764,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE C19 + C20 + C21 + C22_C23, {year}',
  ).of({
    GRC: {
      '2008.mfg_process': 0.016396,
      '2009.mfg_process': 0.015902,
      '2010.mfg_process': 0.01481,
      '2011.mfg_process': 0.013696,
      '2012.mfg_process': 0.012992,
      '2013.mfg_process': 0.012812,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE C24_C25 + C28 + C33, {year}',
  ).of({
    GRC: {
      '2008.mfg_metal': 0.019272,
      '2009.mfg_metal': 0.01859,
      '2010.mfg_metal': 0.018507,
      '2011.mfg_metal': 0.017713,
      '2012.mfg_metal': 0.01676,
      '2013.mfg_metal': 0.016393,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE C26 + C27 + C29_C30, {year}',
  ).of({
    GRC: {
      '2008.mfg_elec_veh': 0.0057735,
      '2009.mfg_elec_veh': 0.0052316,
      '2010.mfg_elec_veh': 0.0054606,
      '2011.mfg_elec_veh': 0.0049943,
      '2012.mfg_elec_veh': 0.0047621,
      '2013.mfg_elec_veh': 0.0040924,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE D + E, {year}',
  ).of({
    GRC: {
      '2008.utilities': 0.011239,
      '2009.utilities': 0.011166,
      '2010.utilities': 0.011707,
      '2011.utilities': 0.012319,
      '2012.utilities': 0.012368,
      '2013.utilities': 0.012789,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE F, {year}',
  ).of({
    GRC: {
      '2008.construction': 0.069549,
      '2009.construction': 0.066894,
      '2010.construction': 0.059005,
      '2011.construction': 0.053539,
      '2012.construction': 0.047806,
      '2013.construction': 0.047178,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE G46, {year}',
  ).of({
    GRC: {
      '2008.wholesale': 0.071829,
      '2009.wholesale': 0.071795,
      '2010.wholesale': 0.070457,
      '2011.wholesale': 0.068389,
      '2012.wholesale': 0.066346,
      '2013.wholesale': 0.060967,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE G45 + G47, {year}',
  ).of({
    GRC: {
      '2008.retail': 0.12963,
      '2009.retail': 0.1287,
      '2010.retail': 0.13191,
      '2011.retail': 0.12819,
      '2012.retail': 0.12497,
      '2013.retail': 0.12086,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE H49 + H50 + H51, {year}',
  ).of({
    GRC: {
      '2008.transport': 0.035257,
      '2009.transport': 0.035484,
      '2010.transport': 0.03627,
      '2011.transport': 0.037979,
      '2012.transport': 0.038952,
      '2013.transport': 0.039412,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE H52 + H53, {year}',
  ).of({
    GRC: {
      '2008.logistics': 0.012389,
      '2009.logistics': 0.013648,
      '2010.logistics': 0.013046,
      '2011.logistics': 0.012874,
      '2012.logistics': 0.013547,
      '2013.logistics': 0.013672,
    },
  }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE I, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    GRC: {
      '2008.hotels': 0.021332,
      '2009.hotels': 0.021527,
      '2010.hotels': 0.021229,
      '2011.hotels': 0.02193,
      '2012.hotels': 0.022535,
      '2013.hotels': 0.024596,
      '2008.food_service': 0.055038,
      '2009.food_service': 0.055541,
      '2010.food_service': 0.054774,
      '2011.food_service': 0.056581,
      '2012.food_service': 0.058143,
      '2013.food_service': 0.06346,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE J, {year}',
  ).of({
    GRC: {
      '2008.info_comms': 0.020608,
      '2009.info_comms': 0.020037,
      '2010.info_comms': 0.021099,
      '2011.info_comms': 0.021176,
      '2012.info_comms': 0.020852,
      '2013.info_comms': 0.021392,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE K64 + K66, {year}',
  ).of({
    GRC: {
      '2008.banking': 0.021224,
      '2009.banking': 0.020533,
      '2010.banking': 0.020058,
      '2011.banking': 0.020199,
      '2012.banking': 0.020528,
      '2013.banking': 0.019694,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE K65, {year}',
  ).of({
    GRC: {
      '2008.insurance': 0.0018081,
      '2009.insurance': 0.0017163,
      '2010.insurance': 0.0015723,
      '2011.insurance': 0.0016648,
      '2012.insurance': 0.001572,
      '2013.insurance': 0.0016276,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE L, {year}',
  ).of({
    GRC: {
      '2008.real_estate': 0.0021984,
      '2009.real_estate': 0.0022333,
      '2010.real_estate': 0.0026135,
      '2011.real_estate': 0.0026636,
      '2012.real_estate': 0.0030746,
      '2013.real_estate': 0.003232,
    },
  }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE M, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({
    GRC: {
      '2008.legal_account': 0.021316,
      '2009.legal_account': 0.021637,
      '2010.legal_account': 0.021641,
      '2011.legal_account': 0.02247,
      '2012.legal_account': 0.024564,
      '2013.legal_account': 0.025472,
      '2008.prof_other': 0.033789,
      '2009.prof_other': 0.034298,
      '2010.prof_other': 0.034304,
      '2011.prof_other': 0.035619,
      '2012.prof_other': 0.038938,
      '2013.prof_other': 0.040378,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE N, {year}',
  ).of({
    GRC: {
      '2008.admin_support': 0.02221,
      '2009.admin_support': 0.022498,
      '2010.admin_support': 0.0235,
      '2011.admin_support': 0.023751,
      '2012.admin_support': 0.024851,
      '2013.admin_support': 0.026298,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE O, {year}',
  ).of({
    GRC: {
      '2008.public_admin': 0.08802,
      '2009.public_admin': 0.086993,
      '2010.public_admin': 0.090345,
      '2011.public_admin': 0.090764,
      '2012.public_admin': 0.088793,
      '2013.public_admin': 0.088869,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE P, {year}',
  ).of({
    GRC: {
      '2008.education': 0.071932,
      '2009.education': 0.073304,
      '2010.education': 0.074473,
      '2011.education': 0.07729,
      '2012.education': 0.078806,
      '2013.education': 0.077755,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE Q86, {year}',
  ).of({
    GRC: {
      '2008.health': 0.042017,
      '2009.health': 0.041419,
      '2010.health': 0.043558,
      '2011.health': 0.045393,
      '2012.health': 0.048014,
      '2013.health': 0.050271,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE Q87_Q88, {year}',
  ).of({
    GRC: {
      '2008.social_care': 0.0063898,
      '2009.social_care': 0.0070306,
      '2010.social_care': 0.0074154,
      '2011.social_care': 0.0074804,
      '2012.social_care': 0.007305,
      '2013.social_care': 0.0066268,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE R, {year}',
  ).of({
    GRC: {
      '2008.arts_sport': 0.013643,
      '2009.arts_sport': 0.012614,
      '2010.arts_sport': 0.011899,
      '2011.arts_sport': 0.011986,
      '2012.arts_sport': 0.013223,
      '2013.arts_sport': 0.014695,
    },
  }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64_e, EMP_DC over all kinds, EL, NACE S + T, {year}',
  ).of({
    GRC: {
      '2008.personal_household': 0.039695,
      '2009.personal_household': 0.041646,
      '2010.personal_household': 0.044323,
      '2011.personal_household': 0.04324,
      '2012.personal_household': 0.039137,
      '2013.personal_household': 0.037203,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC C19 + C20 + C21 + C22_23, {year}',
    { note: 'C21 is what is left of the whole it belongs to' },
  ).of({
    USA: {
      '2007.mfg_process': 0.018052,
      '2008.mfg_process': 0.017156,
      '2009.mfg_process': 0.016619,
    },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC D + E, {year}',
  ).of({
    USA: { '2007.utilities': 0.010904, '2008.utilities': 0.011257, '2009.utilities': 0.011724 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC G45 + G47, {year}',
  ).of({ USA: { '2007.retail': 0.12128, '2008.retail': 0.12135, '2009.retail': 0.12154 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC H52 + H53, {year}',
  ).of({
    USA: { '2007.logistics': 0.018234, '2008.logistics': 0.01824, '2009.logistics': 0.017899 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC K64 + K66, {year}',
  ).of({ USA: { '2007.banking': 0.031943, '2008.banking': 0.032044, '2009.banking': 0.030876 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC K65, {year}',
  ).of({
    USA: { '2007.insurance': 0.017324, '2008.insurance': 0.017258, '2009.insurance': 0.017133 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC Q86, {year}',
  ).of({ USA: { '2007.health': 0.082599, '2008.health': 0.08572, '2009.health': 0.090798 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 7, people at work over all, ISIC Q87_88, {year}',
  ).of({
    USA: {
      '2007.social_care': 0.037655,
      '2008.social_care': 0.037787,
      '2009.social_care': 0.040237,
    },
  }),
];
export const checks: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0 and 1')
    .own()
    .of({
      BRA: '2013.agri 2017.agri 2018.agri',
      DEU: '2007.agri 2010.agri 2011.agri',
      'NGA SAU THA': every(5),
    }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'At most 40%; no second source for this year',
  )
    .own()
    .of({
      BRA: '2014.agri 2015.agri 2016.agri 2014.mining 2015.mining 2016.mining 2014.mfg_food 2015.mfg_food 2016.mfg_food 2014.mfg_light 2015.mfg_light 2016.mfg_light 2014.mfg_process 2015.mfg_process 2016.mfg_process 2014.mfg_metal 2015.mfg_metal 2016.mfg_metal 2014.mfg_elec_veh 2015.mfg_elec_veh 2016.mfg_elec_veh 2014.utilities 2015.utilities 2016.utilities 2014.construction 2015.construction 2016.construction 2014.wholesale 2015.wholesale 2016.wholesale 2014.retail 2015.retail 2016.retail 2014.transport 2015.transport 2016.transport 2014.logistics 2015.logistics 2016.logistics 2014.hotels 2015.hotels 2016.hotels 2014.food_service 2015.food_service 2016.food_service 2014.info_comms 2015.info_comms 2016.info_comms 2014.banking 2015.banking 2016.banking 2014.insurance 2015.insurance 2016.insurance 2014.real_estate 2015.real_estate 2016.real_estate 2014.legal_account 2015.legal_account 2016.legal_account 2014.prof_other 2015.prof_other 2016.prof_other 2014.admin_support 2015.admin_support 2016.admin_support 2014.public_admin 2015.public_admin 2016.public_admin 2014.education 2015.education 2016.education 2014.health 2015.health 2016.health 2014.social_care 2015.social_care 2016.social_care 2014.arts_sport 2015.arts_sport 2016.arts_sport 2014.personal_household 2015.personal_household 2016.personal_household',
      DEU: '2008.agri 2009.agri 2008.mining 2009.mining 2008.mfg_food 2009.mfg_food 2008.mfg_light 2009.mfg_light 2008.mfg_process 2009.mfg_process 2008.mfg_metal 2009.mfg_metal 2008.mfg_elec_veh 2009.mfg_elec_veh 2008.utilities 2009.utilities 2008.construction 2009.construction 2008.wholesale 2009.wholesale 2008.retail 2009.retail 2008.transport 2009.transport 2008.logistics 2009.logistics 2008.hotels 2009.hotels 2008.food_service 2009.food_service 2008.info_comms 2009.info_comms 2008.banking 2009.banking 2008.insurance 2009.insurance 2008.real_estate 2009.real_estate 2008.legal_account 2009.legal_account 2008.prof_other 2009.prof_other 2008.admin_support 2009.admin_support 2008.public_admin 2009.public_admin 2008.education 2009.education 2008.health 2009.health 2008.social_care 2009.social_care 2008.arts_sport 2009.arts_sport 2008.personal_household 2009.personal_household',
      ESP: every(196),
      GRC: every(168),
      USA: every(84),
    }),
];
