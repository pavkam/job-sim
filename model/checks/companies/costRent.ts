import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const costRent: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The same tables a year before. Not an independent source',
    from.irsCorporations,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        agri: [0.054, 0.864, 2022],
        mfg_food: [0.0102, 12.9, 2022],
        mfg_light: [0.0152, 9.3, 2022],
        mfg_metal: [0.0105, 12, 2022],
        mfg_elec_veh: [0.00605, 5.73, 2022],
        utilities: [0.00851, 2, 2022],
        construction: [0.0158, 1.82, 2022],
        wholesale: [0.00777, 9.3, 2022],
        retail: [0.0186, 2.39, 2022],
        transport: [0.041, 9.86, 2022],
        hotels: [0.105, -0.379, 2022],
        food_service: [0.0668, -2.02, 2022],
        info_comms: [0.0202, 0.913, 2022],
        insurance: [0.0055, -6.64, 2022],
        real_estate: [0.0765, -5.56, 2022],
        legal_account: [0.0348, -9.65, 2022],
        prof_other: [0.0229, -1.15, 2022],
        admin_support: [0.0209, 2.03, 2022],
        education: [0.0555, 3.71, 2022],
        health: [0.0266, -2.09, 2022],
        arts_sport: [0.0619, -5.65, 2022],
        personal_household: [0.061, -1.81, 2022],
      },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'What the kind buys from real estate in the national accounts, as a part of what it makes. That counts all owners, not only companies, and fees of agents, but no rented machines. In 7 of 10 kinds the rent of people who own a business alone is nearer to the tax returns of companies than to the accounts',
    from.oecdNasuUse,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        agri: [0.00476, 1040, 2024],
        mining: [0.00571, 106, 2024],
        mfg_food: [0.00537, 116, 2024],
        mfg_light: [0.0124, 34, 2024],
        mfg_process: [0.00576, 33.4, 2024],
        mfg_metal: [0.0102, 15.5, 2024],
        mfg_elec_veh: [0.00759, -15.7, 2024],
        utilities: [0.0164, -47, 2024],
        transport: [0.0172, 162, 2024],
        hotels: [0.0135, 678, 2024],
        food_service: [0.0792, -17.4, 2024],
        info_comms: [0.0295, -30.8, 2024],
        insurance: [0.0222, -76.9, 2024],
        legal_account: [0.0501, -37.2, 2024],
        prof_other: [0.0465, -51.3, 2024],
        admin_support: [0.0309, -30.9, 2024],
        education: [0.0333, 73.2, 2024],
        health: [0.0693, -62.4, 2024],
        arts_sport: [0.0998, -41.5, 2024],
        personal_household: [0.137, -56.4, 2024],
      },
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We divided the same line of costs by business receipts, for the same kinds of business, with a program of our own',
    from.irsCorporations,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: {
      agri: [0.054496812449679015, -0.0058487161852971425, 2023, 0.0545, 2023],
      mining: [0.011737864475183905, 0.32362799302483314, 2023, 0.0117, 2023],
      mfg_food: [0.011568668829241964, -0.2700962996382339, 2023, 0.0116, 2023],
      mfg_light: [0.016648612954505055, 0.29284912352443015, 2023, 0.0166, 2023],
      mfg_process: [0.007683674292974487, 0.04784235643864321, 2023, 0.00768, 2023],
      mfg_metal: [0.01173106977622508, 0.265553642949401, 2023, 0.0117, 2023],
      mfg_elec_veh: [0.006400850213335486, 0.013284583366957037, 2023, 0.0064, 2023],
      utilities: [0.008679101208605435, -0.010354739568729787, 2023, 0.00868, 2023],
      construction: [0.016068446687331112, -0.19598330850240098, 2023, 0.0161, 2023],
      wholesale: [0.008495146714947888, -0.057097471201328354, 2023, 0.0085, 2023],
      retail: [0.019067659954908025, -0.1693196078113801, 2023, 0.0191, 2023],
      transport: [0.04502339514990161, 0.05198922200357892, 2023, 0.045, 2023],
      logistics: [0.0355496620189663, 0.13989301117269815, 2023, 0.0355, 2023],
      hotels: [0.1049511630173657, -0.04651141203265707, 2023, 0.105, 2023],
      food_service: [0.06540595189404504, 0.009100755420554663, 2023, 0.0654, 2023],
      info_comms: [0.020367330728095427, -0.16014348972830383, 2023, 0.0204, 2023],
      insurance: [0.005137038197574764, -0.05762261527696433, 2023, 0.00514, 2023],
      real_estate: [0.07221959440819145, 0.02713906951723466, 2023, 0.0722, 2023],
      legal_account: [0.03145807963813828, -0.13308051384673947, 2023, 0.0315, 2023],
      prof_other: [0.022663576499274543, -0.16045595033241655, 2023, 0.0227, 2023],
      admin_support: [0.021355967086972707, -0.20576127582846437, 2023, 0.0214, 2023],
      education: [0.057607190517077037, 0.01248353659208945, 2023, 0.0576, 2023],
      health: [0.026042253659286654, 0.16251407417944286, 2023, 0.026, 2023],
      arts_sport: [0.058377025281811566, -0.039340270870602545, 2023, 0.0584, 2023],
      personal_household: [0.05988121088459979, -0.03136747145277008, 2023, 0.0599, 2023],
    },
  }),
  check(
    'range',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'The same tables a year before. Not an independent source',
    from.irsCorporations,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        mining: [0.00948, 23.8, 2022],
        mfg_process: [0.00623, 23.3, 2022],
        logistics: [0.0307, 16, 2022],
      },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'What the kind buys from real estate in the national accounts, as a part of what it makes. That counts all owners, not only companies, and fees of agents, but no rented machines. In 7 of 10 kinds the rent of people who own a business alone is nearer to the tax returns of companies than to the accounts',
    from.oecdNasuUse,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: { construction: [0.0149, 7.63, 2024], logistics: [0.0343, 3.52, 2024] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Rent of rooms and of machines that people who own a business alone pay, as a part of their sales. Other and far smaller businesses, counted by the same office',
    from.irsSoleOwners,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        construction: [0.0147, 9.27, 2023],
        food_service: [0.0628, 4.15, 2023],
        legal_account: [0.0366, -14.1, 2023],
      },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-31',
    'Rent that partnerships pay, as a part of their sales. Other businesses, counted by the same office',
    from.irsPartnerships,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        construction: [0.00584, 175, 2023],
        wholesale: [0.00693, 22.5, 2023],
        arts_sport: [0.0453, 29, 2023],
      },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'What the kind buys from real estate in the national accounts, as a part of what it makes. That counts all owners, not only companies, and fees of agents, but no rented machines. In 7 of 10 kinds the rent of people who own a business alone is nearer to the tax returns of companies than to the accounts. Trade makes its margin there, so our rent is taken as a part of sales less goods',
    from.oecdNasuUse,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      USA: { wholesale: [0.0499, -6.77, 2024, 0.0465] },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-31',
    'Rent of rooms and of machines that people who own a business alone pay, as a part of their sales. Other and far smaller businesses, counted by the same office',
    from.irsSoleOwners,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        wholesale: [0.0187, -54.7, 2023],
        retail: [0.0383, -50.2, 2023],
        hotels: [0.0456, 130, 2023],
        education: [0.0747, -22.9, 2023],
        health: [0.0479, -45.7, 2023],
        arts_sport: [0.0492, 18.7, 2023],
        personal_household: [0.0886, -32.4, 2023],
      },
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    'What the kind buys from real estate in the national accounts, as a part of what it makes. That counts all owners, not only companies, and fees of agents, but no rented machines. In 7 of 10 kinds the rent of people who own a business alone is nearer to the tax returns of companies than to the accounts. Trade makes its margin there, so our rent is taken as a part of sales less goods',
    from.oecdNasuUse,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { USA: { retail: [0.0951, -30.1, 2024, 0.0664] } }),
  check('second_source', 'no_second_source', 'researcher-2', '2026-12-31', 'Lent from one country')
    .own()
    .of({
      WLD: 'agri mining mfg_food mfg_light mfg_process mfg_metal mfg_elec_veh utilities construction wholesale retail transport logistics info_comms insurance real_estate prof_other admin_support education health social_care arts_sport personal_household',
    }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We worked the American share out again from the tax returns. That it holds elsewhere is a guess that nothing here tests',
    from.irsCorporations,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    WLD: {
      agri: [0.054496812449679015, -0.0058487161852971425, 2023, 0.0545, 2023],
      mining: [0.011737864475183905, 0.32362799302483314, 2023, 0.0117, 2023],
      mfg_food: [0.011568668829241964, -0.2700962996382339, 2023, 0.0116, 2023],
      mfg_light: [0.016648612954505055, 0.29284912352443015, 2023, 0.0166, 2023],
      mfg_process: [0.007683674292974487, 0.04784235643864321, 2023, 0.00768, 2023],
      mfg_metal: [0.01173106977622508, 0.265553642949401, 2023, 0.0117, 2023],
      mfg_elec_veh: [0.006400850213335486, 0.013284583366957037, 2023, 0.0064, 2023],
      utilities: [0.008679101208605435, -0.010354739568729787, 2023, 0.00868, 2023],
      construction: [0.016068446687331112, -0.19598330850240098, 2023, 0.0161, 2023],
      wholesale: [0.008495146714947888, -0.057097471201328354, 2023, 0.0085, 2023],
      retail: [0.019067659954908025, -0.1693196078113801, 2023, 0.0191, 2023],
      transport: [0.04502339514990161, 0.05198922200357892, 2023, 0.045, 2023],
      logistics: [0.0355496620189663, 0.13989301117269815, 2023, 0.0355, 2023],
      food_service: [0.06540595189404504, 0.009100755420554663, 2023, 0.0654, 2023],
      info_comms: [0.020367330728095427, -0.16014348972830383, 2023, 0.0204, 2023],
      insurance: [0.005137038197574764, -0.05762261527696433, 2023, 0.00514, 2023],
      real_estate: [0.07221959440819145, 0.02713906951723466, 2023, 0.0722, 2023],
      legal_account: [0.03145807963813828, -0.13308051384673947, 2023, 0.0315, 2023],
      prof_other: [0.022663576499274543, -0.16045595033241655, 2023, 0.0227, 2023],
      admin_support: [0.021355967086972707, -0.20576127582846437, 2023, 0.0214, 2023],
      education: [0.057607190517077037, 0.01248353659208945, 2023, 0.0576, 2023],
      health: [0.026042253659286654, 0.16251407417944286, 2023, 0.026, 2023],
      arts_sport: [0.058377025281811566, -0.039340270870602545, 2023, 0.0584, 2023],
      personal_household: [0.05988121088459979, -0.03136747145277008, 2023, 0.0599, 2023],
    },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Canada: rent of rooms and machines as a part of all running costs, not of sales. Accommodation services',
    from.statcanServiceCosts,
  )
    .own()
    .with(['value', 'off', 'year'], { WLD: { hotels: [0.039, 17, 2025] } }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We worked out the rent of people who own a hotel alone and of hotels in the national accounts again, and the first is the middle of the three. That it holds elsewhere is a guess',
    from.irsCorporations,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    WLD: { hotels: [0.045633779589767935, 0.07407804773669202, 2023, 0.0456, 2023] },
  }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'Canada: rent of rooms and machines as a part of all running costs, not of sales. Food services and drinking places',
    from.statcanServiceCosts,
  )
    .own()
    .with(['value', 'off', 'year'], { WLD: { food_service: [0.081, -19, 2024] } }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'Canada: rent of rooms and machines as a part of all running costs, not of sales. Accounting, tax preparation, bookkeeping and payroll services',
    from.statcanServiceCosts,
  )
    .own()
    .with(['value', 'off', 'year'], { WLD: { legal_account: [0.043, -27, 2025] } }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We divided what care homes and social work buy from real estate by what they make, in the American national accounts of 2024. That it holds elsewhere is a guess',
    from.oecdNasuUse,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    WLD: { social_care: [0.08895508218497176, -0.05046945508789813, 2023, 0.089, 2023] },
  }),
];
