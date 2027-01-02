import { check, every, type Check } from '../../kit/check';
import * as from from '../../sources';

export const workplaces: readonly Check[] = [
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The three sizes add up to 1. We found no second source',
  )
    .own()
    .of({
      'AFG AGO ARG ARM ATG AUS BEL BFA BGD BGR BHS BOL BRA CAN CHE CHL CIV COL CRI CYP CZE DEU DJI DNK DOM ECU ESP EST FIN FJI FRA GBR GEO GHA GMB GNB GRC GTM GUY HND HRV HUN IRL IRN ISL ISR ITA JAM JOR JPN KGZ KHM LAO LBN LBR LTU LUX LVA MDA MDG MDV MKD MLI MLT MMR MNG MRT MWI NAM NCL NER NGA NLD NOR PAK PAN PER PRT PRY PSE ROU RWA SDN SLV SOM SUR SVN SWE SWZ SYC TGO TON TUN TUR UGA UKR URY USA VEN VNM VUT WSM XKX ZAF ZMB ZWE':
        every(3),
      LSO: 'large',
    }),
  check(
    'second_source',
    'differs_explained',
    'researcher-2',
    '2026-12-30',
    'The survey asks workers for the size of the place where they work, company statistics count the whole company',
    from.iloWorkplaceSize,
  )
    .own()
    .with(['value', 'off', 'year'], {
      ALB: { large: [0.1867, 178, 2024], small: [0.491, -57.9, 2024] },
      BIH: { large: [0.2779, 86.8, 2025], middle: [0.42, -48.1, 2025] },
      SRB: { large: [0.2572, 108, 2020], middle: [0.398, -55.3, 2020] },
      SVK: { middle: [0.3791, -64.8, 2020], small: [0.2474, 87.5, 2020] },
    }),
  check(
    'second_source',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The survey asks workers for the size of the place where they work, company statistics count the whole company',
    from.iloWorkplaceSize,
  )
    .own()
    .with(['value', 'off', 'year'], {
      ALB: { middle: [0.3223, -14.7, 2024] },
      AUT: {
        large: [0.4524, 13.9, 2025],
        middle: [0.295, -31.8, 2025],
        small: [0.2526, 12.1, 2025],
      },
      BIH: { small: [0.3021, -12.9, 2025] },
      KOR: {
        large: [0.3737, -10.7, 2019],
        middle: [0.2494, -9.06, 2019],
        small: [0.3769, 16.6, 2019],
      },
      POL: {
        large: [0.4531, 3.11, 2025],
        middle: [0.2411, -35.2, 2025],
        small: [0.3058, 23.2, 2025],
      },
      SRB: { small: [0.3448, -16.4, 2020] },
      SVK: { large: [0.3734, 7.79, 2020] },
    }),
  check(
    'total',
    'agrees',
    'researcher-2',
    '2026-12-30',
    'The three sizes add up to 1. We found no second source',
  )
    .own()
    .with(['saw'], { LSO: { middle: [0.1939], small: [0.7113] } }),
  check(
    'total',
    'agrees',
    'lead',
    '2027-01-02',
    'Known sizes total 204,651. The three shares add to one before rounding. BA:13 omits 5–9 in all four activities. We used the split observed in the middle survey of 77. No independent survey of this split was available.',
  )
    .own()
    .of({ LSO: 'middle small' }),
];
