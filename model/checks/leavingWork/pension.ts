import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const pension: readonly Check[] = [
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-29',
    'Against the net rate of the same table (NPRR100): pensioners pay less tax and contributions than workers, so the net rate is the same or higher. Both are the OECD model of the rules, not payments seen.',
    from.oecdPagPrr,
  )
    .own()
    .with(['value', 'off'], {
      ARG: [0.786, 14.4],
      AUS: [0.53, 29.9],
      AUT: [0.868, 17.1],
      BEL: [0.611, 40.5],
      BGR: [0.753, 28.7],
      BRA: [0.975, 10.3],
      CAN: [0.451, 21.6],
      CHE: [0.475, 12],
      CHL: [0.613, 23.3],
      CHN: [1.036, 28.5],
      COL: [0.731, -2.3],
      CRI: [0.695, 5.8],
      CYP: [0.758, 17.9],
      CZE: [0.559, 26.5],
      DEU: [0.533, 26.6],
      DNK: [0.771, 6.1],
      ESP: [0.863, 7.3],
      EST: [0.378, 29],
      FIN: [0.657, 13.7],
      FRA: [0.7, 23.7],
      GBR: [0.542, 21.3],
      GRC: [0.885, 11.2],
      HRV: [0.505, 41.5],
      HUN: [0.78, 50.3],
      IDN: [0.556, 4.1],
      IND: [0.446, 13.8],
      IRL: [0.337, 38.7],
      ISL: [0.533, 21.4],
      ISR: [0.544, 27.1],
      ITA: [0.79, 11.9],
      JPN: [0.424, 16.2],
      KOR: [0.389, 16.5],
      LTU: [0.282, 62.1],
      LUX: [0.877, 16],
      LVA: [0.522, 34.9],
      MEX: [0.796, 14.4],
      MLT: [0.723, 24.4],
      NLD: [0.96, 28.5],
      NOR: [0.549, 19.1],
      NZL: [0.438, 10.9],
      POL: [0.406, 42],
      PRT: [0.927, 28],
      ROU: [0.867, 66.1],
      SAU: [0.796, 13.4],
      SVK: [0.763, 31.6],
      SVN: [0.713, 55.3],
      SWE: [0.663, 4.1],
      TUR: [0.964, 39.5],
      USA: [0.513, 29.2],
      ZAF: [0.089, 14.1],
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'A guess from other countries: there is nothing to compare it with',
  )
    .own()
    .of({
      'AFG AGO ALB ARE ARM AZE BDI BEN BFA BGD BHR BHS BIH BLR BLZ BOL BRB BRN BTN BWA CIV CMR COD COG COM CPV CUB DJI DOM DZA ECU EGY ETH FJI GAB GEO GHA GIN GMB GNB GTM GUM GUY HKG HND HTI IRN IRQ JAM JOR KAZ KEN KGZ KHM KWT LAO LBN LBR LBY LCA LKA LSO MAC MAR MDA MDG MDV MKD MLI MMR MNE MNG MOZ MRT MUS MWI MYS NAM NCL NER NGA NIC NPL OMN PAK PAN PER PHL PNG PRI PRY PSE PYF QAT RUS RWA SDN SEN SGP SLB SLE SLV SOM SRB STP SUR SWZ TCD TGO THA TJK TKM TLS TON TTO TUN TWN TZA UGA UKR URY UZB VCT VEN VNM VUT WSM YEM ZMB ZWE':
        'whole',
    }),
  check(
    'second_source',
    'no_second_source',
    'researcher-2',
    '2026-12-30',
    'Nothing to compare it with',
  )
    .own()
    .of({ WLD: 'whole' }),
];
