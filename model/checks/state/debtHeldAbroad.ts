import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const debtHeldAbroad: readonly Check[] = [
  check('range', 'agrees', 'researcher-1', '2026-12-29', 'Between 0 and 1').own().of({
    'ALB ARG ARM AUS AUT BEL BGD BGR BIH BRA BRB CAN CHE CHN CIV COD CYP CZE DEU DNK DOM ESP EST FIN FJI FRA GBR GEO GRC GTM HND HRV HUN IDN IRL ISL ISR ITA JPN KAZ KEN KGZ KOR LBN LCA LKA LTU LUX LVA MAR MDA MDG MEX MKD MLT MNG MUS NGA NIC NLD NOR PAK PER PNG POL PRT PRY ROU RWA SEN SLB SLV SUR SVK SVN SWE THA TJK TON TUR UGA URY USA XKX ZAF ZMB':
      'whole',
  }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-29',
    'Outside the EU; no second open source by holder was found',
  )
    .own()
    .of({
      'ALB ARG ARM AUS BGD BIH BRA BRB CAN CHE CHN CIV COD DOM FJI GBR GEO GTM HND IDN ISL ISR JPN KAZ KEN KGZ KOR LBN LCA LKA MAR MDA MDG MEX MKD MNG MUS NGA NIC PAK PER PNG PRY RWA SEN SLB SLV SUR THA TJK TON TUR UGA URY USA XKX ZAF ZMB':
        'whole',
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-1',
    '2026-12-29',
    'Eurostat 2025 (face value, holders by sector) against the World Bank at the end of 2025 ({a}, nominal value, creditors by residence); agrees means within 3 percentage points; gap {b} points, not traced',
    from.eurostatGov10ddGgd,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      AUT: [0.661394, 9.08, 0.606317, 5.5],
      BGR: [0.502857, 12.53, 0.44687, 5.6],
      ESP: [0.489305, 6.88, 0.457827, 3.1],
      FIN: [0.616696, 6.11, 0.581164, 3.6],
      IRL: [0.550254, 24, 0.443749, 10.7],
      LVA: [0.742639, 13.33, 0.655318, 8.7],
      NLD: [0.491975, 12.49, 0.437346, 5.5],
      ROU: [0.500089, 17.36, 0.426112, 7.4],
      SWE: [0.228731, 60.48, 0.142532, 8.6],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-1',
    '2026-12-29',
    'The World Bank has no figure for this country',
  )
    .own()
    .of({ 'BEL CYP CZE DEU DNK EST FRA GRC LUX NOR POL SVN': 'whole' }),
  check(
    'second_source',
    'agrees',
    'researcher-1',
    '2026-12-29',
    'Eurostat 2025 (face value, holders by sector) against the World Bank at the end of 2025 ({a}, nominal value, creditors by residence); agrees means within 3 percentage points; gap {b} points',
    from.eurostatGov10ddGgd,
  )
    .own()
    .with(['value', 'off', 'a', 'b'], {
      HRV: [0.293607, 0, 0.293606, '0.0'],
      HUN: [0.36403, 2.16, 0.356346, 0.8],
      ITA: [0.343303, 0, 0.343303, '0.0'],
      LTU: [0.721379, 4.1, 0.692991, 2.8],
      MLT: [0.215844, -4.95, 0.227086, -1.1],
      PRT: [0.471648, 5.83, 0.445655, 2.6],
      SVK: [0.598055, 4.79, 0.570742, 2.7],
    }),
];
