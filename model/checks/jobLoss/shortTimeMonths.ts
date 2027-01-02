import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const shortTimeMonths: readonly Check[] = [
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 36. Estimated, so no second source',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRB BRN BTN BWA CHL CHN CIV CMR COD COG COL COM CPV CRI CUB DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IDN IRN IRQ ISR JAM JOR KAZ KEN KGZ KHM KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MEX MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL NZL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WLD WSM YEM ZAF ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "Benefits are normally payable for maximum 3 months". Changed since',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { AUT: [3, 100] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'One project lasts six months. Several together may last 24',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { AUT: [6, 0, 2026, 6, 2026] }),
  check(
    'range',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'From 0 to 36. Read in one place, so no second source',
  )
    .own()
    .of({
      'BEL BGR BRA CAN CHE CYP CZE EST FRA GBR GRC HRV HUN IND IRL ISL JPN KOR LIE LTU LVA MLT NLD NOR POL ROU SVK SVN SWE TUR USA':
        'whole',
    }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Twelve months hold where part of the week is still worked. Where all work stops it is four weeks. The text is from 2010',
    from.ecShortTime,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BEL: [12, 0, 2026, 12, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The tables of the European Union say that there are none',
    from.missoc,
  ).with(['value', 'year', 'saw', 'sawYear'], {
    BGR: [0, 2026, 0, 2026],
    CYP: [0, 2026, 0, 2026],
    EST: [0, 2026, 0, 2026],
    HRV: [0, 2026, 0, 2026],
    HUN: [0, 2026, 0, 2026],
    LTU: [0, 2026, 0, 2026],
    LVA: [0, 2026, 0, 2026],
    MLT: [0, 2026, 0, 2026],
    POL: [0, 2026, 0, 2026],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Two to five months, once in sixteen. It can be made longer only if the company then pays the allowance itself',
    from.lawBra,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { BRA: [5, 0, 2026, 5, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    '26 weeks and 12 more. Until the end of March 2027 up to 76 weeks are allowed',
    from.lawCan,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    CAN: [8.745205479452054, 0.0023496792687760504, 2026, 8.745, 2026],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The ordinary rule. By a decree it is 24 months until 31 January 2027',
    from.lawChe,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { CHE: [12, 0, 2026, 12, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The law needs a decree of the government first, after a disaster or the like',
    from.lawCze,
  ).with(['value', 'year', 'saw', 'sawYear'], { CZE: [0, 2026, 0, 2026] }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "6 months at most in non-recession periods". The law says twelve months today',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { DEU: [6, 100] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Section 104 of the third social code. By a decree it is 24 months until the end of 2026',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { DEU: [12, 0, 2026, 12, 2026] }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "Maximum 13 weeks, as 1 week at work and 1 week receiving UB". Changed since',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { DNK: [2.991780821917808, 130.8] }),
  check('recalculated', 'agrees', 'dev-2', '2027-01-02', '30 weeks, in months', from.missoc).with(
    ['value', 'off', 'year', 'saw', 'sawYear'],
    { DNK: [6.904109589041095, 0.0015873267829480397, 2026, 6.904, 2026] },
  ),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "Maximum 2 years"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { ESP: [24, -1.4] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The longest unemployment benefit, for people who paid in for six years. Most get less',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    ESP: [23.671232876712327, 0.00520860461481476, 2026, 23.67, 2026],
  }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "and paid for maximum 36 months". Changed since',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { FIN: [36, -48.9] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    '400 working days, in months. 300 for people with less than three years at work',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    FIN: [18.410958904109588, 0.00520860461481476, 2026, 18.41, 2026],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Three months and three more, in any twelve',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { FRA: [6, 0, 2026, 6, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The page names only a small sum from the company, and nothing from the state to the company',
    from.lawGbr,
  ).with(['value', 'year', 'saw', 'sawYear'], { GBR: [0, 2026, 0, 2026] }),
  check('source_reread', 'agrees', 'dev-2', '2027-01-02', 'Three months a year', from.missoc).with(
    ['value', 'off', 'year', 'saw', 'sawYear'],
    { GRC: [3, 0, 2026, 3, 2026] },
  ),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'After 45 days nothing is due only if the worker has agreed to that, so it may last longer. We read the bill of 2020, not the act',
    from.lawInd,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    IND: [1.4794520547945205, 0.03056489482895497, 2026, 1.479, 2026],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    '234 days at six a week, in months. 156 days for people who paid in less',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { IRL: [9, 0, 2026, 9, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'As long as the unemployment benefit',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ISL: [30, 0, 2026, 30, 2026] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "CIGO: 3 consecutive months, renewable up to 12 months"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { ITA: [12, 0] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The ordinary scheme. The extraordinary one lasts up to 36 months',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { ITA: [12, 0, 2026, 12, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    '100 working days in a year and 150 in three years',
    from.lawJpn,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    JPN: [4.602739726027397, -0.0056544421595194905, 2026, 4.603, 2026],
  }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    '180 days a year, in months',
    from.lawKor,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    KOR: [5.917808219178082, -0.0032406357201475444, 2026, 5.918, 2026],
  }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Eighteen months in two years',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { LIE: [18, 0, 2026, 18, 2026] }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "allowance payable for up to 6 months within a 12 month reference period"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { LUX: [6, -2] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    '1,022 hours at 40 a week, if nobody works at all. With shorter hours it lasts longer',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { LUX: [5.88, 0, 2026, 5.88, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The tables of the European Union name none',
    from.missoc,
  ).with(['value', 'year', 'saw', 'sawYear'], { NLD: [0, 2026, 0, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    '15 working days with pay and then 26 weeks without',
    from.lawNor,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    NOR: [6.673972602739726, -0.00041050734603809147, 2026, 6.674, 2026],
  }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Rules before the crisis of 2008: "STW: maximum 6 months in case of market"',
    from.ecShortTime,
  )
    .own()
    .with(['value', 'off'], { PRT: [6, 0] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'A year after a disaster',
    from.missoc,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { PRT: [6, 0, 2026, 6, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Nothing outside an emergency that the state has declared',
    from.missoc,
  ).with(['value', 'year', 'saw', 'sawYear'], { ROU: [0, 2026, 0, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Only while something from outside keeps a company from working. The tables of the European Union name no benefit for the country',
    from.lawSvk,
  ).with(['value', 'year', 'saw', 'sawYear'], { SVK: [0, 2026, 0, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'The window of this decree has closed',
    from.lawSvn,
  ).with(['value', 'year', 'saw', 'sawYear'], { SVN: [0, 2026, 0, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Six months in a row and three more, for a company alone in trouble. A decree for a deep slump allows a year and another',
    from.lawSwe,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { SWE: [9, 0, 2026, 9, 2026] }),
  check(
    'source_reread',
    'agrees',
    'dev-2',
    '2027-01-02',
    'Three months at the most',
    from.lawTur,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { TUR: [3, 0, 2026, 3, 2026] }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    '26 weeks, in months. Some states pay for no more than 12',
    from.lawUsaWeeks,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    USA: [5.983561643835616, -0.007325470661501132, 2026, 5.984, 2026],
  }),
];
