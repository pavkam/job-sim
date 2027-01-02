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
    'recalculated',
    'differs_explained',
    'job-shock-dev',
    '2027-01-02',
    'From pay by major group in the survey of 2009 and who is in each two-digit occupation in the survey of 2025. The record gives lawyers, artists, social and sports workers the pay of professionals. Here those who are associates (ISCO 34) get the pay of associates, as the method says.',
    from.ilostatEarningsOccupation,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    ARE: {
      farming: [0.17425303320716415, 0.5249898796975572, 2009, 0.173343, 2009],
      factory: [0.34796680311845024, 0.525440886109485, 2009, 0.346148, 2009],
      trades: [0.35593431494010586, 0.5222799441111148, 2009, 0.354085, 2009],
      services: [0.355024205965839, 0.5144875287972805, 2009, 0.353207, 2009],
      office: [0.9880459827746996, 0.5251873847472943, 2009, 0.982884, 2009],
      knowledge: [1.6508219644607325, -0.847722407303797, 2009, 1.664936, 2009],
      executive: [3.0477729985629787, 0.525157686277411, 2009, 3.031851, 2009],
      care: [1.232112450232018, 0.5251347201069345, 2009, 1.225676, 2009],
    },
  }),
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
    'recalculated',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'The middle of 51 rich countries with a survey of their own, Japan and Taiwan among them, taken again for each kind of work and divided by the average over who works here. A guess by its method. It is the sum that was checked.',
    from.ilostatEarningsOccupation,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    AUS: {
      farming: [0.6542545368503583, -0.00007079038627511025, 2025, 0.654255, 2025],
      factory: [0.815662294430709, 0.0000360971467383564, 2025, 0.815662, 2025],
      trades: [0.7223924374897757, 0.000060561270842640624, 2025, 0.722392, 2025],
      services: [0.6111587544687849, -0.00004017468696604354, 2025, 0.611159, 2025],
      office: [0.804408897381189, -0.000012757044121070038, 2025, 0.804409, 2025],
      knowledge: [1.1370489118652067, -0.000007751186914539687, 2025, 1.137049, 2025],
      executive: [1.6912427813365978, -0.000012929153425655926, 2025, 1.691243, 2025],
      care: [1.0413742323446993, 0.000022311359737514636, 2025, 1.041374, 2025],
    },
    GUM: {
      farming: [0.702650541712079, -0.00006522269534459113, 2025, 0.702651, 2025],
      factory: [0.8759978276878816, -0.000019670378070824057, 2025, 0.875998, 2025],
      trades: [0.7758286858421835, -0.00004049317782195416, 2025, 0.775829, 2025],
      services: [0.6563669118243974, -0.000013433887224856278, 2025, 0.656367, 2025],
      office: [0.8639120031538824, 3.6506986322848434e-7, 2025, 0.863912, 2025],
      knowledge: [1.221157804608321, -0.00001600052401684593, 2025, 1.221158, 2025],
      executive: [1.816346069518513, 0.000003827382721866002, 2025, 1.816346, 2025],
      care: [1.1184059525281724, -0.0000042445970072080286, 2025, 1.118406, 2025],
    },
    MAC: {
      farming: [0.7062870090503285, 0.0000012813953009782608, 2025, 0.706287, 2025],
      factory: [0.8805314291009005, 0.000048732060609069094, 2025, 0.880531, 2025],
      trades: [0.779843876194514, -0.000015875673331500195, 2025, 0.779844, 2025],
      services: [0.6597638448587636, -0.000023514656211087726, 2025, 0.659764, 2025],
      office: [0.8683830561113538, 0.000006461590551509744, 2025, 0.868383, 2025],
      knowledge: [1.2274777320938763, -0.00002182573730635795, 2025, 1.227478, 2025],
      executive: [1.8257463087052186, 0.000016908442823648784, 2025, 1.825746, 2025],
      care: [1.124194102505774, 0.000009118157007215189, 2025, 1.124194, 2025],
    },
    NCL: {
      farming: [0.6796055608273552, -0.00006462165501597283, 2025, 0.679606, 2025],
      factory: [0.8472675385957559, -0.00005445788630042969, 2025, 0.847268, 2025],
      trades: [0.7503836656312981, -0.00004455967903549407, 2025, 0.750384, 2025],
    },
    NZL: {
      farming: [0.6232542959778965, 0.000047489129073596814, 2025, 0.623254, 2025],
      factory: [0.777014144247961, 0.00001856439666436671, 2025, 0.777014, 2025],
      trades: [0.6881636499074436, -0.00005087341918841304, 2025, 0.688164, 2025],
      services: [0.5822005011702227, -0.00008567999321140718, 2025, 0.582201, 2025],
      office: [0.7662939617189669, -0.000004995606528446217, 2025, 0.766294, 2025],
      knowledge: [1.0831726478636101, -0.000032509708958183836, 2025, 1.083173, 2025],
      executive: [1.61110740490093, 0.00002513184598207374, 2025, 1.611107, 2025],
      care: [0.9920312775423171, 0.000027977181882299362, 2025, 0.992031, 2025],
    },
    PYF: {
      farming: [0.709743629042049, -0.000052266444106052745, 2025, 0.709744, 2025],
      factory: [0.884840813957435, -0.000021025536223184815, 2025, 0.884841, 2025],
      trades: [0.7836604888439515, 0.00006237959719879171, 2025, 0.78366, 2025],
      services: [0.6629927771012236, -0.000033620079920027024, 2025, 0.662993, 2025],
      office: [0.8726329859469061, -0.0000016104243050207856, 2025, 0.872633, 2025],
      knowledge: [1.2334850973912397, 0.000007895616049857779, 2025, 1.233485, 2025],
      executive: [1.834681643929586, -0.00001940774553288449, 2025, 1.834682, 2025],
      care: [1.129695990207943, -8.667868978129434e-7, 2025, 1.129696, 2025],
    },
  }),
  check(
    'recalculated',
    'differs_explained',
    'job-shock-dev',
    '2027-01-02',
    'The middle of Qatar, Saudi Arabia and the Emirates, taken again for each kind of work and divided by the average over who works here. A guess by its method. It is the sum that was checked. The last digit differs, since our shares of workers are rounded.',
    from.ilostatEarningsOccupation,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    BHR: {
      farming: [0.3181265994772409, 0.00018844019065156203, 2022, 0.318126, 2022],
      factory: [0.37838263161816305, 0.00016692605966373009, 2022, 0.378382, 2022],
      office: [1.1162081240490729, 0.00010070256439842495, 2022, 1.116207, 2022],
      knowledge: [1.748752564645418, 0.00008947216716403972, 2022, 1.748751, 2022],
      executive: [3.184481092289899, 0.00009710507968829774, 2022, 3.184478, 2022],
      care: [1.4631109491671737, 0.00006487326131843218, 2022, 1.46311, 2022],
    },
    KWT: {
      factory: [0.44066450072586844, 0.00011362985594676189, 2022, 0.440664, 2022],
      trades: [0.43312696494216224, 0.00022278555482646567, 2022, 0.433126, 2022],
      office: [1.299936240695653, 0.00009544289929497296, 2022, 1.299935, 2022],
      knowledge: [2.0365976432295745, 0.00008068510273240292, 2022, 2.036596, 2022],
      executive: [3.7086474202150885, 0.00009222279324649918, 2022, 3.708644, 2022],
      care: [1.70393935145504, 0.00007931362762114702, 2022, 1.703938, 2022],
    },
  }),
  check(
    'recalculated',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'The middle of Qatar, Saudi Arabia and the Emirates, taken again for each kind of work and divided by the average over who works here. A guess by its method. It is the sum that was checked.',
    from.ilostatEarningsOccupation,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    BHR: {
      trades: [0.37191042289461745, 0.00011370885897310501, 2022, 0.37191, 2022],
      services: [0.44403847308199135, 0.0001065408796963041, 2022, 0.444038, 2022],
    },
    KWT: {
      farming: [0.370490311689897, 0.00008412909848765082, 2022, 0.37049, 2022],
      services: [0.5171273089543155, 0.000059744379132808945, 2022, 0.517127, 2022],
    },
    OMN: {
      farming: [0.31431975915083415, -0.00007662546634978895, 2022, 0.31432, 2022],
      factory: [0.37385474157934545, -0.00006912323080587868, 2022, 0.373855, 2022],
      trades: [0.36745998210150954, -0.000004870867709172444, 2022, 0.36746, 2022],
      services: [0.43872491687957915, -0.000018945904800560243, 2022, 0.438725, 2022],
      office: [1.102851095412438, 0.000008651435057238643, 2022, 1.102851, 2022],
      knowledge: [1.7278262359607406, 0.000013656510589044046, 2022, 1.727826, 2022],
      executive: [3.146374215779951, 0.000006858051571079216, 2022, 3.146374, 2022],
      care: [1.4456027314562077, -0.00001857659345239071, 2022, 1.445603, 2022],
    },
  }),
  check(
    'recalculated',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    'Both tables of 2024 read again, full-time and part-time. Which job belongs to which occupation is taken as given.',
    from.japanWageStructure,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    JPN: {
      farming: [0.7684616338339209, -0.00004764921091027219, 2024, 0.768462, 2024],
      factory: [1.0746512821050083, 0.000026250848716991015, 2024, 1.074651, 2024],
      trades: [0.8266445527711386, -0.00005410168347763644, 2024, 0.826645, 2024],
      services: [0.4870291602372262, 0.0000329009619992604, 2024, 0.487029, 2024],
      office: [1.1300480167068345, 0.0000014784181434635002, 2024, 1.130048, 2024],
      knowledge: [1.384799386100379, 0.000027881330000312232, 2024, 1.384799, 2024],
      executive: [2.3947210315111307, 0.0000013158581113614787, 2024, 2.394721, 2024],
      care: [1.050317896740302, -0.000009831279490501998, 2024, 1.050318, 2024],
    },
  }),
  check(
    'recalculated',
    'differs_explained',
    'job-shock-dev',
    '2027-01-02',
    'The middle of 51 rich countries with a survey of their own, Japan and Taiwan among them, taken again for each kind of work and divided by the average over who works here. A guess by its method. It is the sum that was checked. The last digit differs, since our shares of workers are rounded.',
    from.ilostatEarningsOccupation,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    NCL: {
      services: [0.6348399050999701, -0.00017246838655005092, 2025, 0.634841, 2025],
      office: [0.8355780954474217, -0.0001082545849406813, 2025, 0.835579, 2025],
      knowledge: [1.1811072295445628, -0.00006523158231352966, 2025, 1.181108, 2025],
      executive: [1.756774976966436, -0.00011515596822775365, 2025, 1.756777, 2025],
      care: [1.0817253520484904, -0.000059899781423844445, 2025, 1.081726, 2025],
    },
  }),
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
    'recalculated',
    'agrees',
    'job-shock-dev',
    '2027-01-02',
    "Table 3 read again: pay for a year of full-time staff by seven groups. Farm work isn't in it and enters the average as recorded. An occupation that spans two groups has the pay of the first.",
    from.taiwanPayByOccupation,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    TWN: {
      factory: [0.7789098925075427, -0.000013800369391692158, 2024, 0.77891, 2024],
      trades: [0.7079527954366324, -0.00002889504920888797, 2024, 0.707953, 2024],
      services: [0.6911496219506467, -0.000054698597029556595, 2024, 0.69115, 2024],
      office: [0.8135281099523222, 0.00001351549328010293, 2024, 0.813528, 2024],
      knowledge: [1.3894914659982147, 0.00003353733235567091, 2024, 1.389491, 2024],
      executive: [1.899674682282285, -0.000016724845830484725, 2024, 1.899675, 2024],
      care: [1.216808805019773, -0.000016023897508876672, 2024, 1.216809, 2024],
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
