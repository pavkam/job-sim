import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const eatOutCheaply: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-30', 'Between 0 and 1')
    .own()
    .of({
      'AFG AGO ALB ARE ARG ARM AUS AUT AZE BDI BEL BEN BFA BGD BGR BHR BHS BIH BLR BLZ BOL BRA BRB BRN BTN BWA CAN CHE CHL CHN CIV CMR COD COG COL COM CPV CRI CUB CYP CZE DEU DJI DNK DOM DZA ECU EGY ESP EST ETH FIN FJI FRA GAB GBR GEO GHA GIN GMB GNB GRC GTM GUM GUY HKG HND HRV HTI HUN IDN IND IRL IRN IRQ ISL ISR ITA JAM JOR JPN KAZ KEN KGZ KHM KOR KWT LAO LBN LBR LBY LCA LKA LSO LTU LUX LVA MAC MAR MDA MDG MDV MEX MKD MLI MLT MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NLD NOR NPL NZL OMN PAK PAN PER PHL PNG POL PRI PRT PRY PSE PYF QAT ROU RUS RWA SAU SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SVK SVN SWE SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TUR TWN TZA UGA UKR URY USA UZB VCT VEN VNM VUT WLD WSM YEM ZAF ZMB ZWE':
        every(10),
    }),
  check(
    'source_reread',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'The year before (2023) against the last year (2024), {a}. The two years agree.',
    from.onsFamilySpending,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      GBR: {
        d1: [0.445, 9.9, 2023, 0.405, 0.405],
        d2: [0.445, 9.9, 2023, 0.405, 0.405],
        d3: [0.46, 8.4, 2023, 0.424, 0.424],
        d4: [0.46, 8.4, 2023, 0.424, 0.424],
        d5: [0.389, 6, 2023, 0.367, 0.367],
        d6: [0.389, 6, 2023, 0.367, 0.367],
        d7: [0.363, 2.1, 2023, 0.371, 0.371],
        d8: [0.363, 2.1, 2023, 0.371, 0.371],
      },
    }),
  check(
    'source_reread',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'The year before (2023) against the last year (2024), 0.307. The two years differ by more than a tenth; a fifth holds only some hundreds of sampled households, so the value is their mean.',
    from.onsFamilySpending,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      GBR: { d9: [0.344, 12.2, 2023, 0.307], d10: [0.344, 12.2, 2023, 0.307] },
    }),
  check(
    'source_reread',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'The year before (2022) against the last year (2023), 0.605. The two years differ by more than a tenth; a fifth holds only some hundreds of sampled households, so the value is their mean.',
    from.blsCeSeries,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], {
      USA: { d1: [0.543, 10.3, 2022, 0.605], d2: [0.543, 10.3, 2022, 0.605] },
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-1',
    '2026-12-30',
    'The UK, same fifth. No second US survey splits eating out by kind of place. The US counts fast food, carry out, delivery and cafeterias as one; the UK counts take-away and snacks apart from café meals, so a café lunch is cheap in the US and full service in the UK. Both fall from the poorest to the richest fifth.',
    from.onsFamilySpending,
  )
    .own()
    .with(['value', 'off', 'year'], {
      USA: {
        d1: [0.425, 25.9, 2024],
        d2: [0.425, 25.9, 2024],
        d3: [0.442, 20.4, 2024],
        d4: [0.442, 20.4, 2024],
        d5: [0.378, 32.5, 2024],
        d6: [0.378, 32.5, 2024],
        d7: [0.367, 29.8, 2024],
        d8: [0.367, 29.8, 2024],
        d9: [0.325, 31.7, 2024],
        d10: [0.325, 31.7, 2024],
      },
    }),
  check(
    'source_reread',
    'agrees',
    'researcher-1',
    '2026-12-30',
    'The year before (2022) against the last year (2023), {a}. The two years agree.',
    from.blsCeSeries,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      USA: {
        d3: [0.554, 0.3, 2022, 0.556, 0.556],
        d4: [0.554, 0.3, 2022, 0.556, 0.556],
        d5: [0.534, 8.8, 2022, 0.586, 0.586],
        d6: [0.534, 8.8, 2022, 0.586, 0.586],
        d7: [0.513, 3.6, 2022, 0.532, 0.532],
        d8: [0.513, 3.6, 2022, 0.532, 0.532],
        d9: [0.454, 8.9, 2022, 0.498, 0.498],
        d10: [0.454, 8.9, 2022, 0.498, 0.498],
      },
    }),
];
