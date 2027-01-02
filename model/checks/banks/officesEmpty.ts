import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const officesEmpty: readonly Check[] = [
  check(
    'range',
    'agrees',
    'reviewer-1',
    '2026-12-30',
    'inside the range of the study, 3.9% to 8.6%; no second source',
  ).of({
    'AFG AGO ALB ARE ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GRC GTM GUM GUY HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TZA UGA UKR URY UZB VCT VEN VNM VUT WSM YEM ZAF ZMB ZWE':
      'whole',
  }),
  check(
    'range',
    'agrees',
    'reviewer-1',
    '2026-12-30',
    'inside the range of the study, 3.9% to 8.6%; no second source',
  ).with(['saw'], { HKG: [0.0625], SGP: [0.0625] }),
  check(
    'total',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'Empty over all offices gives the 17.6% that the same table prints',
  )
    .own()
    .of({ HKG: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'lead',
    '2027-01-02',
    'Hong Kong Rating and Valuation Department, private offices by grade, end of 2025. 2385700 vacant square metres over 13545400 in stock. The grades add to both totals and the printed rate is 17.6%.',
    from.hkRvdOffices,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    HKG: [0.17612621258877553, 0.014885058929881012, 2025, 0.1761, 2025],
  }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'We read no second source. The authority counts all offices itself',
  )
    .own()
    .of({ SGP: 'whole' }),
  check(
    'source_reread',
    'agrees',
    'lead',
    '2027-01-02',
    'Urban Redevelopment Authority, office space, end of September 2026. The current quarter is 10.0%. The previous quarter was 11%.',
    from.uraRelease2026Q3,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { SGP: [0.1, 0, 2026, 0.1, 2026] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'From 4 places, between 0.0625 and 0.1761',
  )
    .own()
    .of({ TWN: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We took the middle of the four neighbours named again. It is floor space that stands empty, over all office space. Nobody has counted it in this country',
    from.shillingVacancy1992,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], { TWN: [0.08125, 0, 2026, 0.08125, 2026] }),
  check(
    'source_reread',
    'agrees',
    'developer-2',
    '2026-12-29',
    'The article read again: national rate 22.5% in the third quarter of 2025, quoting JLL. A second-hand quote; JLL itself was not read',
    from.allworkJll2025,
  ).with(['value', 'off'], { USA: [0.225, 0] }),
  check(
    'second_source',
    'differs_explained',
    'researcher-3',
    '2026-12-29',
    "Moody's national figure for Q2 2025, a quarter earlier and with its own count of buildings",
    from.credailyMoodys2025,
  )
    .own()
    .with(['value', 'off'], { USA: [0.206, 9.2] }),
  check(
    'range',
    'no_second_source',
    'researcher-1',
    '2026-12-30',
    'The same way of counting gave 0.1048 with the records from before, against 0.104729 in them',
  )
    .own()
    .of({ WLD: 'whole' }),
  check(
    'recalculated',
    'agrees',
    'dev-2',
    '2027-01-02',
    'We took the mean of 180 countries again, each weighted by its GDP. Only three of them are published, and the others are our estimates',
    from.shillingVacancy1992,
  ).with(['value', 'off', 'year', 'saw', 'sawYear'], {
    WLD: [0.10551621422091295, 0.015368929775316786, 2026, 0.1055, 2026],
  }),
];
