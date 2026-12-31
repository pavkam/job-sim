/** What this kind of business adds to GDP: what it was in past crises. */
import { check, every, type Check } from '../kit/check';
import { past, type Then } from '../kit/past';
import * as method from '../methods';
import * as from from '../sources';

export const numbers: readonly Then[] = [
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC A, {year}').of({
    BRA: { '2014.agri': 0.043256 },
    USA: { '2007.agri': 0.010804 },
  }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC B, {year}').of({
    BRA: { '2014.mining': 0.031978 },
    USA: { '2007.mining': 0.020753 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC C10T12, {year}',
  ).of({ BRA: { '2014.mfg_food': 0.019758 }, USA: { '2007.mfg_food': 0.012294 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC C13T15 + C16T18 + C31_32, {year}',
  ).of({ BRA: { '2014.mfg_light': 0.02213 }, USA: { '2007.mfg_light': 0.018149 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC C19 + C20 + C21 + C22_23, {year}',
  ).of({ BRA: { '2014.mfg_process': 0.020171 }, USA: { '2007.mfg_process': 0.036981 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC C24_25 + C28 + C33, {year}',
  ).of({ BRA: { '2014.mfg_metal': 0.024558 }, USA: { '2007.mfg_metal': 0.024716 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC C26 + C27 + C29_30, {year}',
  ).of({ BRA: { '2014.mfg_elec_veh': 0.016755 }, USA: { '2007.mfg_elec_veh': 0.035254 } }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC D_E, {year}', {
    note: 'D_E is what is left of the whole it belongs to',
  }).of({ BRA: { '2014.utilities': 0.016262 } }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC F, {year}').of({
    BRA: { '2014.construction': 0.053114 },
    USA: { '2007.construction': 0.049348 },
  }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC G46, {year}').of({
    BRA: { '2014.wholesale': 0.10158 },
    USA: { '2007.wholesale': 0.044828 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC G45 + G47, {year}',
    { note: 'G47 is what is left of the whole it belongs to' },
  ).of({ BRA: { '2014.retail': 0.015492 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC H49 + H50 + H51, {year}',
  ).of({ BRA: { '2014.transport': 0.028462 }, USA: { '2007.transport': 0.018724 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC H52 + H53, {year}',
    { note: 'H53 is what is left of the whole it belongs to' },
  ).of({ BRA: { '2014.logistics': 0.010949 } }),
  ...past('estimated', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC I, {year}', {
    note: 'Published only together with another kind, split as today',
    method: method.crisisKinds,
  }).of({
    BRA: { '2014.hotels': 0.0025879, '2014.food_service': 0.019031 },
    USA: { '2007.hotels': 0.006251, '2007.food_service': 0.017744 },
  }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC J, {year}').of({
    BRA: { '2014.info_comms': 0.029177 },
    USA: { '2007.info_comms': 0.057776 },
  }),
  ...past('estimated', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC K, {year}', {
    note: 'Published only together with another kind, split as today',
    method: method.crisisKinds,
  }).of({ BRA: { '2014.banking': 0.04797, '2014.insurance': 0.0071747 } }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC L, {year}').of({
    BRA: { '2014.real_estate': 0.080253 },
    USA: { '2007.real_estate': 0.11701 },
  }),
  ...past('estimated', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC M, {year}', {
    note: 'Published only together with another kind, split as today',
    method: method.crisisKinds,
  }).of({
    BRA: { '2014.legal_account': 0.01655, '2014.prof_other': 0.017437 },
    USA: { '2007.legal_account': 0.017095, '2007.prof_other': 0.055088 },
  }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC N, {year}').of({
    BRA: { '2014.admin_support': 0.03554 },
    USA: { '2007.admin_support': 0.037809 },
  }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC O, {year}').of({
    BRA: { '2014.public_admin': 0.082156 },
    USA: { '2007.public_admin': 0.085521 },
  }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC P, {year}').of({
    BRA: { '2014.education': 0.052025 },
    USA: { '2007.education': 0.052988 },
  }),
  ...past('estimated', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC Q, {year}', {
    note: 'Published only together with another kind, split as today',
    method: method.crisisKinds,
  }).of({ BRA: { '2014.health': 0.033984, '2014.social_care': 0.00627 } }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC R, {year}').of({
    BRA: { '2014.arts_sport': 0.0034174 },
    USA: { '2007.arts_sport': 0.008797 },
  }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC S + T, {year}').of(
    { BRA: { '2014.personal_household': 0.022453 }, USA: { '2007.personal_household': 0.017604 } },
  ),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE A, {year}',
  ).of({ DEU: { '2008.agri': 0.0083703 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE B, {year}',
  ).of({ DEU: { '2008.mining': 0.0024408 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE C10-C12, {year}',
  ).of({ DEU: { '2008.mfg_food': 0.013954 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE C13-C15 + C16-C18 + C31_C32, {year}',
  ).of({ DEU: { '2008.mfg_light': 0.020063 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE C19 + C20 + C21 + C22_C23, {year}',
  ).of({ DEU: { '2008.mfg_process': 0.039192 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE C24_C25 + C28 + C33, {year}',
  ).of({ DEU: { '2008.mfg_metal': 0.065827 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE C26 + C27 + C29_C30, {year}',
  ).of({ DEU: { '2008.mfg_elec_veh': 0.058549 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE D + E, {year}',
  ).of({ DEU: { '2008.utilities': 0.026324 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE F, {year}',
  ).of({ DEU: { '2008.construction': 0.034083 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE G46, {year}',
  ).of({ DEU: { '2008.wholesale': 0.04588 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE G45 + G47, {year}',
  ).of({ DEU: { '2008.retail': 0.047443 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE H49 + H50 + H51, {year}',
  ).of({ DEU: { '2008.transport': 0.02169 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE H52 + H53, {year}',
  ).of({ DEU: { '2008.logistics': 0.021094 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE I, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({ DEU: { '2008.hotels': 0.0029906, '2008.food_service': 0.010273 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE J, {year}',
  ).of({ DEU: { '2008.info_comms': 0.041931 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE K64 + K66, {year}',
  ).of({ DEU: { '2008.banking': 0.029843 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE K65, {year}',
  ).of({ DEU: { '2008.insurance': 0.0080748 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE L, {year}',
  ).of({ DEU: { '2008.real_estate': 0.10336 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE M, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({ DEU: { '2008.legal_account': 0.0086561, '2008.prof_other': 0.052661 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE N, {year}',
  ).of({ DEU: { '2008.admin_support': 0.040091 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE O, {year}',
  ).of({ DEU: { '2008.public_admin': 0.05324 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE P, {year}',
  ).of({ DEU: { '2008.education': 0.039278 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE Q86, {year}',
  ).of({ DEU: { '2008.health': 0.042917 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE Q87_Q88, {year}',
  ).of({ DEU: { '2008.social_care': 0.01966 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE R, {year}',
  ).of({ DEU: { '2008.arts_sport': 0.010451 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, DE, NACE S + T, {year}',
  ).of({ DEU: { '2008.personal_household': 0.026462 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE A, {year}',
  ).of({ ESP: { '2007.agri': 0.024947 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE B, {year}',
  ).of({ ESP: { '2007.mining': 0.0031451 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE C10-C12, {year}',
  ).of({ ESP: { '2007.mfg_food': 0.021019 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE C13-C15 + C16-C18 + C31_C32, {year}',
  ).of({ ESP: { '2007.mfg_light': 0.024126 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE C19 + C20 + C21 + C22_C23, {year}',
  ).of({ ESP: { '2007.mfg_process': 0.03019 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE C24_C25 + C28 + C33, {year}',
  ).of({ ESP: { '2007.mfg_metal': 0.028853 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE C26 + C27 + C29_C30, {year}',
  ).of({ ESP: { '2007.mfg_elec_veh': 0.021879 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE D + E, {year}',
  ).of({ ESP: { '2007.utilities': 0.025375 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE F, {year}',
  ).of({ ESP: { '2007.construction': 0.10808 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE G46, {year}',
  ).of({ ESP: { '2007.wholesale': 0.045893 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE G45 + G47, {year}',
  ).of({ ESP: { '2007.retail': 0.059992 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE H49 + H50 + H51, {year}',
  ).of({ ESP: { '2007.transport': 0.022937 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE H52 + H53, {year}',
  ).of({ ESP: { '2007.logistics': 0.01453 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE I, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({ ESP: { '2007.hotels': 0.014302, '2007.food_service': 0.040906 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE J, {year}',
  ).of({ ESP: { '2007.info_comms': 0.037019 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE K64 + K66, {year}',
  ).of({ ESP: { '2007.banking': 0.038608 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE K65, {year}',
  ).of({ ESP: { '2007.insurance': 0.0058745 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE L, {year}',
  ).of({ ESP: { '2007.real_estate': 0.08571 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE M, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({ ESP: { '2007.legal_account': 0.0050022, '2007.prof_other': 0.030823 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE N, {year}',
  ).of({ ESP: { '2007.admin_support': 0.030644 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE O, {year}',
  ).of({ ESP: { '2007.public_admin': 0.051347 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE P, {year}',
  ).of({ ESP: { '2007.education': 0.04437 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE Q86, {year}',
  ).of({ ESP: { '2007.health': 0.039797 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE Q87_Q88, {year}',
  ).of({ ESP: { '2007.social_care': 0.0098159 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE R, {year}',
  ).of({ ESP: { '2007.arts_sport': 0.015251 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, ES, NACE S + T, {year}',
  ).of({ ESP: { '2007.personal_household': 0.020683 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE A, {year}',
  ).of({ GRC: { '2008.agri': 0.02895 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE B, {year}',
  ).of({ GRC: { '2008.mining': 0.0037359 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE C10-C12, {year}',
  ).of({ GRC: { '2008.mfg_food': 0.023358 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE C13-C15 + C16-C18 + C31_C32, {year}',
  ).of({ GRC: { '2008.mfg_light': 0.016193 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE C19 + C20 + C21 + C22_C23, {year}',
  ).of({ GRC: { '2008.mfg_process': 0.025174 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE C24_C25 + C28 + C33, {year}',
  ).of({ GRC: { '2008.mfg_metal': 0.018549 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE C26 + C27 + C29_C30, {year}',
  ).of({ GRC: { '2008.mfg_elec_veh': 0.0056024 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE D + E, {year}',
  ).of({ GRC: { '2008.utilities': 0.022911 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE F, {year}',
  ).of({ GRC: { '2008.construction': 0.051188 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE G46, {year}',
  ).of({ GRC: { '2008.wholesale': 0.05704 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE G45 + G47, {year}',
  ).of({ GRC: { '2008.retail': 0.057415 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE H49 + H50 + H51, {year}',
  ).of({ GRC: { '2008.transport': 0.063133 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE H52 + H53, {year}',
  ).of({ GRC: { '2008.logistics': 0.0084231 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE I, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({ GRC: { '2008.hotels': 0.013277, '2008.food_service': 0.034257 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE J, {year}',
  ).of({ GRC: { '2008.info_comms': 0.025525 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE K64 + K66, {year}',
  ).of({ GRC: { '2008.banking': 0.034458 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE K65, {year}',
  ).of({ GRC: { '2008.insurance': 0.0031663 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE L, {year}',
  ).of({ GRC: { '2008.real_estate': 0.1316 } }),
  ...past(
    'estimated',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE M, {year}',
    {
      note: 'Published only together with another kind, split as today',
      method: method.crisisKinds,
    },
  ).of({ GRC: { '2008.legal_account': 0.0073621, '2008.prof_other': 0.033401 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE N, {year}',
  ).of({ GRC: { '2008.admin_support': 0.018959 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE O, {year}',
  ).of({ GRC: { '2008.public_admin': 0.080241 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE P, {year}',
  ).of({ GRC: { '2008.education': 0.047418 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE Q86, {year}',
  ).of({ GRC: { '2008.health': 0.036969 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE Q87_Q88, {year}',
  ).of({ GRC: { '2008.social_care': 0.0039843 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE R, {year}',
  ).of({ GRC: { '2008.arts_sport': 0.012629 } }),
  ...past(
    'measured',
    from.eurostatCrisisAccounts,
    'nama_10_a64, B1G over GDP, EL, NACE S + T, {year}',
  ).of({ GRC: { '2008.personal_household': 0.017078 } }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC D + E, {year}').of(
    { USA: { '2007.utilities': 0.01644 } },
  ),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC G45 + G47, {year}',
  ).of({ USA: { '2007.retail': 0.055384 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC H52 + H53, {year}',
  ).of({ USA: { '2007.logistics': 0.012633 } }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC K64 + K66, {year}',
  ).of({ USA: { '2007.banking': 0.048427 } }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC K65, {year}').of({
    USA: { '2007.insurance': 0.021397 },
  }),
  ...past('measured', from.oecdCrisisAccounts, 'OECD Table 6, B1G over GDP, ISIC Q86, {year}').of({
    USA: { '2007.health': 0.051874 },
  }),
  ...past(
    'measured',
    from.oecdCrisisAccounts,
    'OECD Table 6, B1G over GDP, ISIC Q87_88, {year}',
  ).of({ USA: { '2007.social_care': 0.012526 } }),
];
export const checks: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'At most 40%; no second source for this year',
  )
    .own()
    .of({ 'BRA DEU ESP GRC USA': every(28) }),
];
