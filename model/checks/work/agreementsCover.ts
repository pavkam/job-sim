import { check, type Check } from '../../kit/check';
import * as from from '../../sources';

export const agreementsCover: readonly Check[] = [
  check('range', 'no_second_source', 'researcher-2', '2026-12-30', 'From 0 to 1. No second source')
    .own()
    .of({
      'ALB ARG ARM BGD BGR BIH BLZ BRA BWA CHN CMR CUB CYP ETH GEO GHA HND HRV KAZ KEN KHM LKA MAR MDA MKD MLT MUS MWI MYS NAM NIC PAN PER PHL PRY ROU RUS RWA SEN SGP SLV SRB SWZ TGO THA TTO TUN UGA UKR URY VEN VNM ZAF ZMB':
        'whole',
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    '{a} points apart, other years',
    from.ilostatAgreements,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      AUS: [0.612, 2.2, 2018, 0.599, 1.3],
      AUT: [0.98, 0, 2019, 0.98, '0.0'],
      BEL: [0.96, -4, 2019, 1, '4.0'],
      CAN: [0.313, 2.3, 2020, 0.306, 0.7],
      CHL: [0.21, 8.8, 2018, 0.193, 1.7],
      CRI: [0.118, 13.5, 2020, 0.104, 1.4],
      DEU: [0.518, 6.4, 2019, 0.487, 3.1],
      DNK: [0.803, -1.6, 2018, 0.816, 1.3],
      EST: [0.15, -21.5, 2018, 0.191, 4.1],
      FIN: [0.892, 0.5, 2018, 0.888, 0.4],
      FRA: [0.98, 0, 2018, 0.98, '0.0'],
      GRC: [0.258, 4.5, 2018, 0.247, 1.1],
      HUN: [0.178, 20.3, 2019, 0.148, '3.0'],
      ISL: [0.9, 0, 2019, 0.9, '0.0'],
      ITA: [0.99, -1, 2019, 1, '1.0'],
      JPN: [0.168, 11.3, 2019, 0.151, 1.7],
      KOR: [0.156, -3.7, 2019, 0.162, 0.6],
      LUX: [0.55, -4, 2014, 0.573, 2.3],
      LVA: [0.273, -13.6, 2019, 0.316, 4.3],
      MEX: [0.104, -2.8, 2019, 0.107, 0.3],
      NLD: [0.756, 4.3, 2019, 0.725, 3.1],
      NOR: [0.69, -4.2, 2017, 0.72, '3.0'],
      NZL: [0.186, -1.6, 2020, 0.189, 0.3],
      SWE: [0.9, 2, 2019, 0.882, 1.8],
      USA: [0.121, 8, 2020, 0.112, 0.9],
    }),
  check(
    'second_source',
    'differs_open',
    'researcher-2',
    '2026-12-30',
    '{a} points apart, other years',
    from.ilostatAgreements,
  )
    .own()
    .with(['value', 'off', 'year', 'compared', 'a'], {
      CHE: [0.477, -10.7, 2018, 0.534, 5.7],
      CZE: [0.321, -23.8, 2019, 0.421, '10.0'],
      ESP: [0.801, -13.3, 2018, 0.924, 12.3],
      GBR: [0.269, -32.6, 2019, 0.399, '13.0'],
      IRL: [0.335, -16.3, 2014, 0.4, 6.5],
      ISR: [0.28, -35.6, 2016, 0.435, 15.5],
      LTU: [0.074, -71, 2019, 0.255, 18.1],
      POL: [0.172, 57.8, 2015, 0.109, 6.3],
      PRT: [0.765, -7.6, 2018, 0.828, 6.3],
      SVK: [0.224, -20, 2019, 0.28, 5.6],
      SVN: [0.709, 8.1, 2016, 0.656, 5.3],
      TUR: [0.074, -51.6, 2019, 0.153, 7.9],
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    '0.0 points apart',
    from.ilostatAgreements,
  )
    .own()
    .with(['value', 'off', 'year', 'compared'], { COL: [0.157, 0, 2016, 0.157] }),
];
