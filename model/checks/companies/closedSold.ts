import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const closedSold: readonly Check[] = [
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same question five years earlier, in the survey before this one, by the same office. Not an independent source. We don’t know what part of the gap is the years and what part the new survey',
    from.censusSbo2012,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        mining: [0.17, 65.8, 2012],
        mfg_food: [0.232, 44.8, 2012],
        mfg_light: [0.232, 44.8, 2012],
        mfg_process: [0.232, 44.8, 2012],
        mfg_metal: [0.232, 44.8, 2012],
        mfg_elec_veh: [0.232, 44.8, 2012],
        construction: [0.0357, 170, 2012],
        retail: [0.254, 35.2, 2012],
        hotels: [0.294, 46, 2012],
        food_service: [0.294, 46, 2012],
        info_comms: [0.207, 52.3, 2012],
        banking: [0.218, 50, 2012],
        insurance: [0.218, 50, 2012],
        real_estate: [0.197, 50.2, 2012],
        legal_account: [0.0879, 66.4, 2012],
        prof_other: [0.0879, 66.4, 2012],
        admin_support: [0.142, 69, 2012],
        education: [0.152, 82.3, 2012],
        health: [0.188, 36.9, 2012],
        social_care: [0.188, 36.9, 2012],
        arts_sport: [0.161, 110, 2012],
        personal_household: [0.186, 63, 2012],
      },
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We divided companies whose owner named this reason by all that had stopped. Owners could name several, so the reasons add up to more than one and can’t be added',
    from.censusAbs2017,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      mining: [0.2824858757062147, 0.17229634972153463, 2017, 0.282, 2017],
      mfg_food: [0.3365927040240692, -0.12085934003881471, 2017, 0.337, 2017],
      mfg_light: [0.3365927040240692, -0.12085934003881471, 2017, 0.337, 2017],
      mfg_process: [0.3365927040240692, -0.12085934003881471, 2017, 0.337, 2017],
      mfg_metal: [0.3365927040240692, -0.12085934003881471, 2017, 0.337, 2017],
      mfg_elec_veh: [0.3365927040240692, -0.12085934003881471, 2017, 0.337, 2017],
      construction: [0.09666182873730043, -0.03947390144731777, 2017, 0.0967, 2017],
      wholesale: [0.2542906628877342, 0.11443420776937607, 2017, 0.254, 2017],
      retail: [0.343585237258348, -0.1205705644337085, 2017, 0.344, 2017],
      transport: [0.1646610509426394, -0.20542367112764692, 2017, 0.165, 2017],
      logistics: [0.1646610509426394, -0.20542367112764692, 2017, 0.165, 2017],
      hotels: [0.4293042061432623, 0.07091052290497668, 2017, 0.429, 2017],
      food_service: [0.4293042061432623, 0.07091052290497668, 2017, 0.429, 2017],
      info_comms: [0.31492063492063493, -0.02519526329050059, 2017, 0.315, 2017],
      banking: [0.3274762867361219, 0.1456534361228945, 2017, 0.327, 2017],
      insurance: [0.3274762867361219, 0.1456534361228945, 2017, 0.327, 2017],
      real_estate: [0.2954168967421314, 0.14132092953607067, 2017, 0.295, 2017],
      legal_account: [0.146335849751427, 0.23003407631987383, 2017, 0.146, 2017],
      prof_other: [0.146335849751427, 0.23003407631987383, 2017, 0.146, 2017],
      admin_support: [0.23992368232768901, -0.031799030129575634, 2017, 0.24, 2017],
      education: [0.27653471026965004, -0.1679746318952957, 2017, 0.277, 2017],
      health: [0.2566300562550228, -0.14394698248141324, 2017, 0.257, 2017],
      social_care: [0.2566300562550228, -0.14394698248141324, 2017, 0.257, 2017],
      arts_sport: [0.33753446238676643, -0.13773302166674162, 2017, 0.338, 2017],
      personal_household: [0.30374774392186005, -0.08297897307234514, 2017, 0.304, 2017],
    },
  }),
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same question five years earlier, in the survey before this one, by the same office. Not an independent source',
    from.censusSbo2012,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        wholesale: [0.209, 21.5, 2012],
        transport: [0.16, 2.97, 2012],
        logistics: [0.16, 2.97, 2012],
      },
    }),
];
