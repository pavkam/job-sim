import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const payOfGroups: readonly Check[] = [
  check(
    'recalculated',
    'agrees',
    'model-architect-1',
    '2026-12-29',
    '8 numbers worked out again from the words of the method and what it starts from, with a script of its own. All agree within half a percent or rounding.',
  ).of({
    'AFG AGO ALB ARG ARM AUT AZE BDI BEL BEN BFA BGD BGR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GRC GTM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR KAZ KEN KGZ KHM LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NER NGA NIC NLD NOR NPL PAK PAN PER PHL PNG POL PRI PRT PRY PSE QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TZA UGA UKR URY USA UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
      'whole',
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-28',
    'Built from one ILO earnings series: no second source read.',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GRC GTM GUM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY USA UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'The eight groups, weighed by how many work in each, give the average back',
  )
    .own()
    .of({ 'ARE AUS BHR GUM JPN KOR KWT MAC NCL NZL OMN PYF TWN': 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Only this survey was read',
  )
    .own()
    .of({ 'ARE JPN KOR': 'whole' }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-31',
    'Lent from other countries. The office of this one could not be read by a program, or was not read yet',
  )
    .own()
    .of({ 'AUS BHR GUM KWT MAC NCL NZL OMN PYF': 'whole' }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-31',
    'A survey of households asks for regular pay without bonuses. It has part-timers, farms and the state, and one number for craft, machine and simple work',
    from.taiwanIncomeMainJob,
  )
    .own()
    .with(['value', 'off', 'year'], {
      TWN: {
        farming: [0.7825, 7.6, 2023],
        factory: [0.8382, 7.6, 2023],
        trades: [0.8382, 18.4, 2023],
        services: [0.7983, 15.5, 2023],
        knowledge: [1.2302, -11.5, 2023],
        care: [1.1126, -8.6, 2023],
      },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-31',
    'A survey of households asks for regular pay without bonuses. It has part-timers, farms and the state, and one number for craft, machine and simple work',
    from.taiwanIncomeMainJob,
  )
    .own()
    .with(['value', 'off', 'year'], {
      TWN: { office: [0.8272, 1.7, 2023], executive: [1.9204, 1.1, 2023] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'OEWS pay by group from the occupation figures agrees within 15% with the ILO earnings by ISCO major.',
    from.blsOews2025,
  )
    .own()
    .with(['value', 'off'], {
      USA: {
        farming: [0.621, 10.8],
        factory: [0.7701, -5.6],
        trades: [0.7675, 10.1],
        services: [0.5696, -1.6],
        office: [0.6713, -4.8],
        knowledge: [1.3062, 8.4],
        care: [1.0882, -0.8],
      },
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-29',
    'ILO earnings are by ISCO major group and include the self-employed and different working hours; our groups also differ from ISCO majors (care and trades take pieces of several majors).',
    from.blsOews2025,
  )
    .own()
    .with(['value', 'off'], { USA: { executive: [2.0897, 28.6] } }),
  check(
    'recalculated',
    'agrees',
    'developer-2',
    '2026-12-29',
    '8 numbers worked out again from the words of the method by someone who did not enter them, largest difference 0.00%',
  ).with(['off', 'saw'], {
    WLD: {
      farming: [0, 0.725533],
      factory: [0, 0.991864],
      trades: [0, 0.880235],
      office: [0, 1.19501],
      knowledge: [0, 1.6275],
      care: [0, 1.48044],
    },
  }),
  check(
    'range',
    'no_second_source',
    'researcher-3',
    '2026-12-30',
    'between the lowest ({a}) and highest ({b}) country; no published world figure read',
  )
    .own()
    .with(['a', 'b'], {
      WLD: {
        farming: [0.248548, 1.50066],
        factory: [0.360247, 2.66704],
        trades: [0.341335, 1.86184],
        services: [0.386599, 1.68296],
        office: [0.466881, 5.41312],
        knowledge: [0.789606, 5.05136],
        executive: [0.491673, 10.0175],
        care: [0.853704, 4.61797],
      },
    }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-31',
    'between the lowest ({a}) and highest ({b}) country; no published world figure read',
  )
    .own()
    .with(['a', 'b'], {
      WLD: {
        farming: [0.173343, 1.50066],
        factory: [0.346148, 2.66704],
        trades: [0.341335, 1.86184],
        services: [0.353207, 1.68296],
        office: [0.466881, 5.41312],
        knowledge: [0.789606, 5.05136],
        executive: [0.491673, 10.0175],
        care: [0.853704, 4.61797],
      },
    }),
  check(
    'recalculated',
    'agrees',
    'lead',
    '2027-01-02',
    'Rebuilt the world mean from 180 countries with positive employment weights. Divided the weighted total by the sum of those weights. Includes estimates. Compared the 1 January and current calculations separately.',
    from.ilostatEarnings,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    WLD: {
      farming: [0.7336194819720551, 0.00006569786974441882, 2025, 0.733619, 2025],
      factory: [1.0034520486058107, 0.00020415624204517258, 2025, 1.00345, 2025],
      trades: [0.8895381428675743, 0.000016060873653245267, 2025, 0.889538, 2025],
      office: [1.2034881605707208, -0.00015284125992609532, 2025, 1.20349, 2025],
      knowledge: [1.6182849933529977, 0.0003085592726659314, 2025, 1.61828, 2025],
      care: [1.4659078047742584, -0.00014975174066345076, 2025, 1.46591, 2025],
    },
  }),
  check(
    'recalculated',
    'agrees',
    'developer-2',
    '2026-12-29',
    '8 numbers worked out again from the words of the method by someone who did not enter them, largest difference 0.00%',
  ).with(['off'], { WLD: { services: [0], executive: [0] } }),
];
